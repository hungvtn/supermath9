// SuperApp Auth & Progress Manager (Supabase Free RPC Proxy + Debounce + Offline Fallback)

const SESSION_KEY = 'supermath_session';
const LOCAL_USERS_KEY = 'supermath_local_users';
const APP_ID_CACHE_KEY = 'supermath_app_id';
const FRESH_DEPLOY_KEY = 'superapp_fresh_deploy_v2';
const SYNC_DEBOUNCE_MS = 2500;

function clearLocalAppHistory(keepSession = false) {
    try {
        const exactKeys = [
            'supermath_local_users',
            'supermath_guest_progress',
            'supermath_adaptive_history',
            'history_exams',
            'units',
            'units_12',
            'sm12_exam_progress_v1',
            'sm9_exam_progress_v1'
        ];
        if (!keepSession) exactKeys.push(SESSION_KEY);
        exactKeys.forEach((k) => {
            try { localStorage.removeItem(k); } catch {}
        });

        const prefixes = [
            'superapp_streak_',
            'superapp_ui_',
            'superapp_resume_',
            'exam-done-',
            'exam-high-',
            'exam-answers-',
            'exam-result-',
            'exam-start-',
            'repeat-exam-',
            'examApp.'
        ];
        const toDelete = [];
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (!k || k === 'supermath_theme' || k === FRESH_DEPLOY_KEY) continue;
            if (prefixes.some((p) => k.startsWith(p))) toDelete.push(k);
        }
        toDelete.forEach((k) => {
            try { localStorage.removeItem(k); } catch {}
        });

        try {
            for (let i = sessionStorage.length - 1; i >= 0; i--) {
                const sk = sessionStorage.key(i);
                if (sk && sk.startsWith('superapp_route_')) sessionStorage.removeItem(sk);
            }
        } catch {}
    } catch {}
}

if (typeof window !== 'undefined') {
    try {
        if (localStorage.getItem(FRESH_DEPLOY_KEY) !== '1') {
            clearLocalAppHistory(false);
            localStorage.setItem(FRESH_DEPLOY_KEY, '1');
        }
    } catch {}
}

let syncTimer = null;
let pendingSyncSession = null;

function detectAppId(fallbackSession = null) {
    const meta = document.querySelector('meta[name="app-id"]')?.content?.trim();
    if (meta) {
        try { localStorage.setItem(APP_ID_CACHE_KEY, meta); } catch {}
        return meta;
    }
    if (fallbackSession?.appId) return fallbackSession.appId;
    const t = (document.title || '').toLowerCase();
    if (t.includes('hóa') || t.includes('smartchem') || t.includes('chem')) return 'chem12';
    if (t.includes('toán 12') || t.includes('supermath 12') || t.includes('supermath12')) return 'toan12';
    try { return localStorage.getItem(APP_ID_CACHE_KEY) || 'toan9'; } catch { return 'toan9'; }
}

function compactExamHistory(list) {
    if (!Array.isArray(list)) return [];
    const recent = list.slice(-120);
    return recent.map((item) => {
        if (!item || typeof item !== 'object') return item;
        const slim = {};
        ['id', 'examId', 'examCode', 'scope', 'listIdx', 'ord', 'title', 'origin', 'name', 'date', 'timestamp', 'point', 'score', 'totalScore', 'correct', 'total', 'duration', 'time', 'mode', 'docState', 'grading'].forEach((k) => {
            if (item[k] !== undefined) slim[k] = item[k];
        });
        return Object.keys(slim).length ? slim : item;
    });
}

function compactLessonProgress(progress) {
    if (!progress || typeof progress !== 'object') return {};
    const clone = { ...progress };
    if (clone.__streak && typeof clone.__streak === 'object') {
        const streakCopy = {};
        for (const [k, v] of Object.entries(clone.__streak)) {
            if (!v || typeof v !== 'object') continue;
            streakCopy[k] = {
                ...v,
                activeDays: Array.isArray(v.activeDays) ? v.activeDays.slice(-365) : [],
                frozenDays: Array.isArray(v.frozenDays) ? v.frozenDays.slice(-180) : []
            };
        }
        clone.__streak = streakCopy;
    }
    return clone;
}

async function sha256(text) {
    const data = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function getLocalUsers() {
    try { return JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || '{}'); }
    catch { return {}; }
}

function saveLocalUsers(users) {
    localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

export function getSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); }
    catch { return null; }
}

function saveSession(session) {
    if (!session) localStorage.removeItem(SESSION_KEY);
    else localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function isLoggedIn() {
    return Boolean(getSession());
}

export function getCurrentUser() {
    return getSession();
}

export function resolveApiUrl(path) {
    const clean = path.startsWith('/') ? path : `/${path}`;
    if (typeof window === 'undefined') return clean;
    const p = window.location.pathname || '';
    const idx = p.indexOf('/supermath/');
    if (idx > 0) return `${p.slice(0, idx)}${clean}`;
    if (p === '/~/+' || p.startsWith('/~/+/')) return `/~/+${clean}`;
    return clean;
}

export async function getServerStatus() {
    try {
        const res = await fetch(resolveApiUrl('/api/status'));
        if (!res.ok) return { cloudEnabled: false, aiEnabled: false };
        return await res.json();
    } catch {
        return { cloudEnabled: false, aiEnabled: false };
    }
}

async function apiJson(path, opts = {}) {
    const res = await fetch(resolveApiUrl(path), opts);
    const text = await res.text();
    let json = null;
    try { json = text ? JSON.parse(text) : null; } catch { json = null; }
    if (!res.ok) {
        const msg = (json && (json.error_description || json.msg || json.message || json.error)) || `Lỗi HTTP ${res.status}`;
        const err = new Error(msg);
        err.status = res.status;
        err.code = (json && json.code) || '';
        throw err;
    }
    return json;
}

function buildCloudSyncBody(session) {
    return JSON.stringify({
        user_id: session.id,
        app_id: detectAppId(session),
        display_name: session.displayName,
        theme: localStorage.getItem('supermath_theme') || 'emerald-light',
        lesson_progress: compactLessonProgress(session.lessonProgress || {}),
        exam_history: compactExamHistory(session.examHistory || []),
        updated_at: new Date().toISOString()
    });
}

async function syncProfileToCloud(session) {
    if (!session || session.mode !== 'cloud' || !session.accessToken || session.expired) return false;
    try {
        await apiJson('/api/progress', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${session.accessToken}`,
                'Content-Type': 'application/json'
            },
            body: buildCloudSyncBody(session)
        });
        return true;
    } catch (e) {
        if (e.status === 401 || e.code === 'SESSION_EXPIRED') {
            session.expired = true;
            session.accessToken = '';
            saveSession(session);
        }
        console.warn('Cloud sync skipped, kept local cache:', e.message);
        return false;
    }
}

export function flushPendingSync() {
    if (syncTimer) {
        clearTimeout(syncTimer);
        syncTimer = null;
    }
    const session = pendingSyncSession || getSession();
    pendingSyncSession = null;
    if (!session || session.mode !== 'cloud' || !session.accessToken || session.expired) return false;
    try {
        fetch(resolveApiUrl('/api/progress'), {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${session.accessToken}`,
                'Content-Type': 'application/json'
            },
            body: buildCloudSyncBody(session),
            keepalive: true
        }).catch(() => {});
        return true;
    } catch {
        return false;
    }
}

function scheduleCloudSync(session, immediate = false) {
    pendingSyncSession = session;
    if (syncTimer) {
        clearTimeout(syncTimer);
        syncTimer = null;
    }
    if (immediate) {
        pendingSyncSession = null;
        return syncProfileToCloud(session);
    }
    syncTimer = setTimeout(() => {
        const target = pendingSyncSession;
        pendingSyncSession = null;
        syncTimer = null;
        if (target) syncProfileToCloud(target);
    }, SYNC_DEBOUNCE_MS);
    return Promise.resolve(true);
}

if (typeof window !== 'undefined') {
    window.addEventListener('pagehide', () => {
        if (pendingSyncSession) flushPendingSync();
    });
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden' && pendingSyncSession) flushPendingSync();
    });
}

async function fetchProfileFromCloud(session) {
    if (!session || !session.accessToken) return null;
    try {
        const appId = encodeURIComponent(detectAppId(session));
        const rows = await apiJson(`/api/progress?user_id=${encodeURIComponent(session.id)}&app_id=${appId}`, {
            method: 'GET',
            headers: { 'Authorization': `Bearer ${session.accessToken}` }
        });
        return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
    } catch {
        return null;
    }
}

// ============================================================
// AUTH ACTIONS (Register / Login / Logout)
// ============================================================
export async function registerUser({ username, email, password, displayName }) {
    const cleanIdent = (username || email || '').trim().toLowerCase();
    const cleanName = (displayName || '').trim() || cleanIdent.split('@')[0];
    if (!cleanIdent || cleanIdent.length < 3 || /\s/.test(cleanIdent) || !password || password.length < 6) {
        throw new Error('Tên đăng nhập/Email tối thiểu 3 ký tự (không dấu cách) và mật khẩu tối thiểu 6 ký tự.');
    }

    const appId = detectAppId();
    const status = await getServerStatus();
    if (status.cloudEnabled) {
        const data = await apiJson('/api/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: cleanIdent,
                email: cleanIdent,
                password,
                displayName: cleanName,
                appId,
                data: { display_name: cleanName }
            })
        });
        const user = data.user || {};
        const session = {
            id: user.id || cleanIdent,
            username: user.username || cleanIdent,
            email: cleanIdent,
            displayName: user.display_name || cleanName,
            appId,
            mode: 'cloud',
            authMode: data.authMode || 'rpc',
            accessToken: data.access_token || '',
            expiresAt: data.expires_at || '',
            expired: false,
            lessonProgress: JSON.parse(localStorage.getItem('supermath_guest_progress') || '{}'),
            examHistory: JSON.parse(localStorage.getItem('history_exams') || '[]')
        };
        saveSession(session);
        if (session.accessToken) await scheduleCloudSync(session, true);
        return session;
    }

    const users = getLocalUsers();
    if (users[cleanIdent]) throw new Error('Tên đăng nhập hoặc Email này đã được đăng ký.');
    const passwordHash = await sha256(password);
    const newUser = {
        id: cleanIdent,
        username: cleanIdent,
        email: cleanIdent,
        displayName: cleanName,
        appId,
        passwordHash,
        mode: 'local',
        lessonProgress: JSON.parse(localStorage.getItem('supermath_guest_progress') || '{}'),
        examHistory: JSON.parse(localStorage.getItem('history_exams') || '[]'),
        createdAt: new Date().toISOString()
    };
    users[cleanIdent] = newUser;
    saveLocalUsers(users);
    saveSession(newUser);
    return newUser;
}

export async function loginUser({ username, email, password }) {
    const cleanIdent = (username || email || '').trim().toLowerCase();
    if (!cleanIdent || !password) throw new Error('Vui lòng nhập đầy đủ Tên đăng nhập/Email và mật khẩu.');

    const appId = detectAppId();
    const status = await getServerStatus();
    if (status.cloudEnabled) {
        const data = await apiJson('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: cleanIdent, email: cleanIdent, password, appId })
        });
        const user = data.user || {};
        const tempSession = {
            id: user.id || cleanIdent,
            username: user.username || cleanIdent,
            email: cleanIdent,
            displayName: user.display_name || (user.user_metadata && user.user_metadata.display_name) || cleanIdent.split('@')[0],
            appId,
            mode: 'cloud',
            authMode: data.authMode || 'rpc',
            accessToken: data.access_token || '',
            expiresAt: data.expires_at || '',
            expired: false,
            lessonProgress: {},
            examHistory: []
        };
        const cloudRow = data.profile || await fetchProfileFromCloud(tempSession);
        if (cloudRow) {
            tempSession.displayName = cloudRow.display_name || tempSession.displayName;
            tempSession.lessonProgress = cloudRow.lesson_progress || {};
            tempSession.examHistory = cloudRow.exam_history || [];
            if (cloudRow.theme) localStorage.setItem('supermath_theme', cloudRow.theme);
        }
        saveSession(tempSession);
        localStorage.setItem('history_exams', JSON.stringify(tempSession.examHistory));
        return tempSession;
    }

    const users = getLocalUsers();
    const found = users[cleanIdent];
    if (!found) throw new Error('Tài khoản không tồn tại.');
    const hash = await sha256(password);
    if (found.passwordHash !== hash) throw new Error('Mật khẩu không chính xác.');
    saveSession(found);
    localStorage.setItem('history_exams', JSON.stringify(found.examHistory || []));
    return found;
}

export function logoutUser() {
    if (syncTimer) {
        clearTimeout(syncTimer);
        syncTimer = null;
    }
    pendingSyncSession = null;
    saveSession(null);
}

// ============================================================
// PROGRESS & EXAM HISTORY SYNC
// ============================================================
function persistSession(session) {
    saveSession(session);
    if (session.mode === 'local') {
        const users = getLocalUsers();
        users[session.username || session.email] = session;
        saveLocalUsers(users);
    } else if (session.mode === 'cloud') {
        scheduleCloudSync(session, false);
    }
}

export function getLessonProgress() {
    const session = getSession();
    if (session && session.lessonProgress) return session.lessonProgress;
    try { return JSON.parse(localStorage.getItem('supermath_guest_progress') || '{}'); }
    catch { return {}; }
}

export async function resetAllAppHistory() {
    const session = getSession();
    if (session && session.mode === 'cloud' && session.accessToken && !session.expired) {
        session.lessonProgress = {};
        session.examHistory = [];
        await scheduleCloudSync(session, true);
    }
    clearLocalAppHistory(false);
    try { localStorage.setItem(FRESH_DEPLOY_KEY, '1'); } catch {}
}

export function resetLessonProgress() {
    const prev = getLessonProgress();
    const cleaned = {};
    if (prev.__exams) cleaned.__exams = prev.__exams;
    if (prev.__streak) cleaned.__streak = prev.__streak;
    const session = getSession();
    if (session) {
        session.lessonProgress = cleaned;
        persistSession(session);
    } else {
        localStorage.setItem('supermath_guest_progress', JSON.stringify(cleaned));
    }
    return cleaned;
}

export function saveLessonResult(unitId, levelId, score10, correctCount, totalCount) {
    const key = `${unitId}-${levelId}`;
    const rounded = Math.round(score10 * 10) / 10;
    const progress = getLessonProgress();
    const prev = progress[key] || { attempts: 0, bestScore: 0 };

    progress[key] = {
        completed: true,
        lastScore: rounded,
        bestScore: Math.max(prev.bestScore || 0, rounded),
        correctCount,
        totalCount,
        attempts: (prev.attempts || 0) + 1,
        updatedAt: new Date().toISOString()
    };

    const session = getSession();
    if (session) {
        session.lessonProgress = progress;
        persistSession(session);
    } else {
        localStorage.setItem('supermath_guest_progress', JSON.stringify(progress));
    }
    return progress[key];
}

export function getExamHistory() {
    const session = getSession();
    if (session && Array.isArray(session.examHistory)) return session.examHistory;
    try { return JSON.parse(localStorage.getItem('history_exams') || '[]'); }
    catch { return []; }
}

export function saveExamRecord(exam) {
    const list = getExamHistory();
    list.push(exam);
    localStorage.setItem('history_exams', JSON.stringify(list));
    const session = getSession();
    if (session) {
        session.examHistory = list;
        persistSession(session);
    }
    return list.length - 1;
}

export function updateExamRecord(index, patch) {
    const list = getExamHistory();
    const idx = Number(index);
    if (!Number.isInteger(idx) || idx < 0 || idx >= list.length || !list[idx]) return null;
    list[idx] = { ...list[idx], ...patch };
    localStorage.setItem('history_exams', JSON.stringify(list));
    const session = getSession();
    if (session) {
        session.examHistory = list;
        persistSession(session);
    }
    return list[idx];
}

export function deleteExamRecord(index) {
    const list = getExamHistory();
    list.splice(index, 1);
    localStorage.setItem('history_exams', JSON.stringify(list));
    const session = getSession();
    if (session) {
        session.examHistory = list;
        persistSession(session);
    }
}

export function getExamProgress() {
    const progress = getLessonProgress();
    return progress.__exams || {};
}

export function saveExamProgress(examId, score10) {
    if (!examId) return null;
    const rounded = Math.round(score10 * 100) / 100;
    const progress = getLessonProgress();
    const examsMap = progress.__exams || {};
    const prev = examsMap[examId] || { attempts: 0, bestScore: 0 };

    examsMap[examId] = {
        completed: true,
        lastScore: rounded,
        bestScore: Math.max(prev.bestScore || 0, rounded),
        attempts: (prev.attempts || 0) + 1,
        updatedAt: new Date().toISOString()
    };
    progress.__exams = examsMap;

    const session = getSession();
    if (session) {
        session.lessonProgress = progress;
        persistSession(session);
    } else {
        localStorage.setItem('supermath_guest_progress', JSON.stringify(progress));
    }
    return examsMap[examId];
}

export function getCloudStreak(appId) {
    const progress = getLessonProgress();
    const map = progress.__streak || {};
    return map[appId || 'default'] || null;
}

export function saveStreakToCloud(appId, streakObj) {
    if (!streakObj) return;
    const progress = getLessonProgress();
    const map = progress.__streak || {};
    map[appId || 'default'] = {
        currentStreak: streakObj.currentStreak || 0,
        bestStreak: streakObj.bestStreak || 0,
        lastActiveDate: streakObj.lastActiveDate || '',
        todayActions: streakObj.todayActions || 0,
        dailyXp: streakObj.dailyXp || 0,
        dailyGoal: streakObj.dailyGoal || 50,
        totalXp: streakObj.totalXp || 0,
        freezes: streakObj.freezes ?? 1,
        activeDays: Array.isArray(streakObj.activeDays) ? streakObj.activeDays : [],
        frozenDays: Array.isArray(streakObj.frozenDays) ? streakObj.frozenDays : []
    };
    progress.__streak = map;
    const session = getSession();
    if (session) {
        session.lessonProgress = progress;
        persistSession(session);
    } else {
        localStorage.setItem('supermath_guest_progress', JSON.stringify(progress));
    }
}

export function mountAuthBadge(targetSelector, relativeRoot = '..') {
    const el = typeof targetSelector === 'string' ? document.querySelector(targetSelector) : targetSelector;
    if (!el) return;
    const user = getSession();
    const cloudIcon = user?.mode === 'cloud' ? '☁️' : '👤';

    if (user) {
        el.innerHTML = `
            <a class="auth-pill logged-in" href="${relativeRoot}/auth/" title="Quản lý tài khoản & Tiến trình">
                <span>${cloudIcon}</span>
                <span class="auth-name">${user.displayName}</span>
            </a>
        `;
    } else {
        el.innerHTML = `
            <a class="auth-pill" href="${relativeRoot}/auth/" title="Đăng nhập / Đăng ký để lưu tiến trình">
                <span>🔐</span>
                <span>Đăng nhập</span>
            </a>
        `;
    }
}
