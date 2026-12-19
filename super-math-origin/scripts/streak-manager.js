// Duolingo-inspired Daily Learning Streak Manager (Synced across all 3 projects)
import { saveStreakToCloud, getCloudStreak } from './auth-manager.js';

const DAILY_GOALS = [20, 50, 100];
const MILESTONES = [3, 7, 14, 30, 50, 100];

function dateKey(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

function parseDateKey(k) {
    const [y, m, d] = String(k || '').split('-').map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
}

function daysBetween(k1, k2) {
    const d1 = parseDateKey(k1);
    const d2 = parseDateKey(k2);
    if (!d1 || !d2) return 9999;
    return Math.round((d2.getTime() - d1.getTime()) / 86400000);
}

function getStorageKey(appId) {
    return `superapp_streak_${appId || 'default'}`;
}

function getBadgeInfo(days) {
    if (days >= 30) return { icon: '💎', label: 'Huyền thoại Streak', tier: 'diamond' };
    if (days >= 14) return { icon: '🏆', label: 'Chiến binh 14+ ngày', tier: 'gold' };
    if (days >= 7)  return { icon: '⚡', label: 'Bền bỉ 7+ ngày', tier: 'silver' };
    if (days >= 3)  return { icon: '🔥', label: 'Đang vào nhịp', tier: 'bronze' };
    return { icon: '🌱', label: 'Khởi đầu mới', tier: 'starter' };
}

function defaultState() {
    return {
        currentStreak: 0,
        bestStreak: 0,
        lastActiveDate: '',
        todayActions: 0,
        dailyXp: 0,
        dailyGoal: 50,
        totalXp: 0,
        freezes: 1, // Starter Streak Freeze like Duolingo
        activeDays: [],
        frozenDays: [],
        freezeUsedNotice: '',
        pendingCelebration: null
    };
}

function readRaw(appId) {
    try {
        const local = JSON.parse(localStorage.getItem(getStorageKey(appId)) || 'null');
        const cloud = typeof getCloudStreak === 'function' ? getCloudStreak(appId) : null;
        if (!local && !cloud) return defaultState();
        if (local && cloud) {
            // Merge preferring newer activity / higher bestStreak & totalXp
            const localXp = local.totalXp || 0;
            const cloudXp = cloud.totalXp || 0;
            const pick = (local.lastActiveDate > cloud.lastActiveDate || localXp >= cloudXp) ? local : cloud;
            return { ...defaultState(), ...pick };
        }
        return { ...defaultState(), ...(local || cloud) };
    } catch {
        return defaultState();
    }
}

function writeRaw(appId, obj) {
    try { localStorage.setItem(getStorageKey(appId), JSON.stringify(obj)); } catch {}
    try { if (typeof saveStreakToCloud === 'function') saveStreakToCloud(appId, obj); } catch {}
}

/**
 * Evaluate streak continuity including automatic Streak Freeze consumption for missed days.
 */
function normalizeWithFreeze(raw, persistIfChanged = true, appId = 'default') {
    const today = dateKey();
    const state = { ...defaultState(), ...raw };
    state.activeDays = Array.isArray(state.activeDays) ? [...new Set(state.activeDays)] : [];
    state.frozenDays = Array.isArray(state.frozenDays) ? [...new Set(state.frozenDays)] : [];

    if (state.lastActiveDate !== today) {
        state.todayActions = 0;
        state.dailyXp = 0;
    }

    if (!state.lastActiveDate || state.currentStreak <= 0) {
        return state;
    }

    const gap = daysBetween(state.lastActiveDate, today);
    if (gap <= 1) {
        return state;
    }

    // Missed (gap - 1) full days between lastActiveDate and today
    const missedDaysCount = gap - 1;
    let freezes = Number(state.freezes ?? 0);

    // Check how many missed days are not already frozen
    const lastDt = parseDateKey(state.lastActiveDate);
    const neededDates = [];
    for (let i = 1; i <= missedDaysCount; i++) {
        const md = new Date(lastDt);
        md.setDate(md.getDate() + i);
        const mk = dateKey(md);
        if (!state.frozenDays.includes(mk) && !state.activeDays.includes(mk)) {
            neededDates.push(mk);
        }
    }

    if (neededDates.length === 0) {
        return state;
    }

    if (freezes >= neededDates.length) {
        freezes -= neededDates.length;
        neededDates.forEach(d => state.frozenDays.push(d));
        state.freezes = freezes;
        state.frozenDays = state.frozenDays.sort().slice(-30);
        // Shift lastActiveDate to yesterday so today remains alive cleanly
        const yest = new Date();
        yest.setDate(yest.getDate() - 1);
        state.lastActiveDate = dateKey(yest);
        state.freezeUsedNotice = `❄️ Đã dùng ${neededDates.length} Băng bảo vệ để cứu chuỗi ${state.currentStreak} ngày!`;
        if (persistIfChanged) writeRaw(appId, state);
    } else {
        // Not enough Streak Freezes -> streak resets to 0 (preserve bestStreak)
        state.currentStreak = 0;
        state.freezeUsedNotice = '';
        if (persistIfChanged) writeRaw(appId, state);
    }

    return state;
}

export function getStreakData(appId) {
    const raw = readRaw(appId);
    return normalizeWithFreeze(raw, true, appId);
}

export function setDailyGoal(appId, xpGoal) {
    const goal = DAILY_GOALS.includes(Number(xpGoal)) ? Number(xpGoal) : 50;
    const state = getStreakData(appId);
    state.dailyGoal = goal;
    writeRaw(appId, state);
    return state;
}

export function clearPendingCelebration(appId) {
    const state = readRaw(appId);
    if (state.pendingCelebration) {
        state.pendingCelebration = null;
        writeRaw(appId, state);
    }
}

export function recordDailyActivity(appId, opts = {}) {
    const xpGain = Math.max(5, Number(opts.xp ?? 20));
    const source = String(opts.source || 'study');
    const today = dateKey();

    // First evaluate freezes before adding today's activity
    const state = normalizeWithFreeze(readRaw(appId), false, appId);
    const wasDoneToday = state.activeDays.includes(today);
    const prevGoalMet = state.dailyXp >= state.dailyGoal;

    let earnedFreeze = 0;
    let streakExtended = false;

    if (!wasDoneToday) {
        state.currentStreak = (state.currentStreak || 0) + 1;
        state.activeDays.push(today);
        state.activeDays = state.activeDays.sort().slice(-30);
        streakExtended = true;

        // Every 7 consecutive days -> award +1 Streak Freeze (max 2)
        if (state.currentStreak > 0 && state.currentStreak % 7 === 0 && state.freezes < 2) {
            state.freezes = Math.min(2, (state.freezes || 0) + 1);
            earnedFreeze = 1;
        }
    }

    state.lastActiveDate = today;
    state.todayActions = (state.todayActions || 0) + 1;
    state.dailyXp = (state.dailyXp || 0) + xpGain;
    state.totalXp = (state.totalXp || 0) + xpGain;
    state.bestStreak = Math.max(state.bestStreak || 0, state.currentStreak);
    state.freezeUsedNotice = '';

    const goalJustMet = !prevGoalMet && state.dailyXp >= state.dailyGoal;
    const isMilestone = MILESTONES.includes(state.currentStreak);

    if (streakExtended || goalJustMet) {
        state.pendingCelebration = {
            currentStreak: state.currentStreak,
            xpGain,
            dailyXp: state.dailyXp,
            dailyGoal: state.dailyGoal,
            earnedFreeze,
            isMilestone,
            goalJustMet,
            source,
            badge: getBadgeInfo(state.currentStreak),
            at: Date.now()
        };
    }

    writeRaw(appId, state);

    // If a streak card is currently mounted on this page, re-render + pop celebration immediately
    const activeHost = document.querySelector(`[data-streak-host="${appId}"]`);
    if (activeHost) {
        mountStreakWidget(activeHost, appId);
    }

    return state;
}

function getCountdownText() {
    const now = new Date();
    const end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
    const diffMs = Math.max(0, end.getTime() - now.getTime());
    const h = Math.floor(diffMs / 3600000);
    const m = Math.floor((diffMs % 3600000) / 60000);
    return `${h}g ${String(m).padStart(2, '0')}p`;
}

function showCelebrationModal(cel, appId) {
    if (!cel || typeof document === 'undefined' || document.querySelector('.streak-modal-overlay')) return;
    const overlay = document.createElement('div');
    overlay.className = 'streak-modal-overlay';
    const title = cel.isMilestone
        ? `🎉 Chúc mừng cột mốc ${cel.currentStreak} ngày!`
        : (cel.goalJustMet ? `⚡ Đạt mục tiêu ${cel.dailyGoal} XP hôm nay!` : `🔥 Đã thắp lửa chuỗi ${cel.currentStreak} ngày!`);

    overlay.innerHTML = `
        <div class="streak-celebration-card" role="dialog" aria-modal="true" aria-label="Chúc mừng chuỗi Streak">
            <div class="cel-confetti" aria-hidden="true">✨ 🎊 🔥 ✨</div>
            <div class="cel-flame-ring">🔥</div>
            <div class="cel-num">${cel.currentStreak} ngày</div>
            <h3>${title}</h3>
            <p class="cel-sub">Bạn vừa nhận <strong>+${cel.xpGain} XP</strong> (${cel.dailyXp}/${cel.dailyGoal} XP hôm nay) • ${cel.badge?.icon || '🔥'} ${cel.badge?.label || ''}</p>
            ${cel.earnedFreeze > 0 ? `<div class="cel-freeze-reward">❄️ Thưởng cột mốc 7 ngày: +1 Băng bảo vệ chuỗi!</div>` : ''}
            <button type="button" class="cel-close-btn">Tiếp tục chinh phục →</button>
        </div>
    `;
    const dismiss = () => {
        clearPendingCelebration(appId);
        overlay.remove();
    };
    overlay.querySelector('.cel-close-btn')?.addEventListener('click', dismiss);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) dismiss();
    });
    document.body.appendChild(overlay);
}

export function mountStreakWidget(targetSelector, appId) {
    const el = typeof targetSelector === 'string' ? document.querySelector(targetSelector) : targetSelector;
    if (!el) return;
    el.setAttribute('data-streak-host', appId || 'default');

    const data = getStreakData(appId);
    const today = dateKey();
    const doneToday = data.activeDays.includes(today);
    const atRisk = !doneToday && data.currentStreak > 0;
    const badge = getBadgeInfo(data.currentStreak);
    const xpPct = Math.min(100, Math.round(((data.dailyXp || 0) / Math.max(1, data.dailyGoal || 50)) * 100));

    // Last 7 days mini indicators (Active 🔥 / Frozen 🧊 / Today pending ⏳)
    const daysHtml = [];
    const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const k = dateKey(d);
        const isAct = data.activeDays.includes(k);
        const isFrozen = !isAct && data.frozenDays.includes(k);
        const cls = isAct ? 'active' : (isFrozen ? 'frozen' : '');
        const dot = isAct ? '🔥' : (isFrozen ? '🧊' : (i === 0 ? '⏳' : '•'));
        daysHtml.push(`
            <div class="streak-day ${cls} ${i === 0 ? 'today' : ''}" title="${k}${isFrozen ? ' (Đã đóng băng)' : ''}">
                <span class="streak-day-dot">${dot}</span>
                <span class="streak-day-lbl">${dayNames[d.getDay()]}</span>
            </div>
        `);
    }

    const freezePills = [0, 1].map(idx =>
        `<span class="freeze-slot ${idx < (data.freezes || 0) ? 'filled' : 'empty'}" title="Băng bảo vệ chuỗi (giữ chuỗi khi nghỉ 1 ngày)">${idx < (data.freezes || 0) ? '❄️' : '◇'}</span>`
    ).join('');

    const cardStateCls = doneToday ? 'streak-lit' : (atRisk ? 'streak-at-risk' : '');

    el.innerHTML = `
        <div class="streak-card ${cardStateCls}">
            <div class="streak-top">
                <div class="streak-flame">${doneToday ? '🔥' : (atRisk ? '⏳' : '🕯️')}</div>
                <div class="streak-info">
                    <div class="streak-title-row">
                        <span class="streak-count">${data.currentStreak} ngày</span>
                        <span class="streak-society-pill ${badge.tier}">${badge.icon} ${badge.label}</span>
                    </div>
                    <div class="streak-sub">Kỷ lục: <strong>${data.bestStreak}</strong> ngày • Tổng <strong>${data.totalXp || 0} XP</strong></div>
                </div>
            </div>

            ${atRisk ? `<div class="streak-countdown">⚠️ Còn <strong>${getCountdownText()}</strong> để giữ chuỗi ${data.currentStreak} ngày!</div>` : ''}
            ${data.freezeUsedNotice ? `<div class="streak-freeze-notice">${data.freezeUsedNotice}</div>` : ''}

            <div class="streak-xp-row">
                <div class="streak-xp-head">
                    <span>⚡ Hôm nay: <strong>${data.dailyXp || 0}/${data.dailyGoal || 50} XP</strong> ${xpPct >= 100 ? '✓' : ''}</span>
                    <select class="streak-goal-select" title="Mục tiêu XP hằng ngày" aria-label="Mục tiêu XP hằng ngày">
                        ${DAILY_GOALS.map(g => `<option value="${g}" ${g === (data.dailyGoal || 50) ? 'selected' : ''}>${g} XP</option>`).join('')}
                    </select>
                </div>
                <div class="streak-xp-bar"><div class="streak-xp-fill" style="width:${xpPct}%"></div></div>
            </div>

            <div class="streak-week">${daysHtml.join('')}</div>

            <div class="streak-footer-bar">
                <span class="freeze-label">Băng bảo vệ (${data.freezes || 0}/2):</span>
                <div class="streak-freeze-pills">${freezePills}</div>
            </div>
        </div>
    `;

    el.querySelector('.streak-goal-select')?.addEventListener('change', (e) => {
        setDailyGoal(appId, e.target.value);
        mountStreakWidget(el, appId);
    });

    if (data.pendingCelebration) {
        // Trigger modal once on visible learn/hub pages
        setTimeout(() => showCelebrationModal(data.pendingCelebration, appId), 120);
    }
}
