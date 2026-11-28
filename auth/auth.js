import { mountThemeSwitcher } from '../scripts/theme-manager.js';
import { mountStreakWidget } from '../scripts/streak-manager.js';
import {
    getCurrentUser, registerUser, loginUser, logoutUser,
    getLessonProgress, getExamHistory, resetAllAppHistory
} from '../scripts/auth-manager.js';

const APP_ID = document.querySelector('meta[name="app-id"]')?.content || 'toan9';
const TOTAL_LESSONS = Number(document.querySelector('meta[name="total-lessons"]')?.content || 94);

mountThemeSwitcher('#auth-theme-slot');
mountStreakWidget('#auth-streak-slot', APP_ID);

const guestView = document.getElementById('auth-guest-view');
const profileView = document.getElementById('auth-profile-view');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const authMsg = document.getElementById('auth-msg');

function renderView() {
    const user = getCurrentUser();
    const progress = getLessonProgress();
    const completedList = Object.entries(progress)
        .filter(([k, p]) => k !== '__exams' && p && p.completed)
        .map(([, p]) => p);
    const avg = completedList.length
        ? (completedList.reduce((s, p) => s + (p.bestScore || 0), 0) / completedList.length).toFixed(1)
        : '0.0';
    const examCount = String(getExamHistory().length);

    const gc = document.getElementById('guest-stat-completed');
    const ga = document.getElementById('guest-stat-avg-score');
    const ge = document.getElementById('guest-stat-exams');
    if (gc) gc.textContent = `${completedList.length} / ${TOTAL_LESSONS}`;
    if (ga) ga.textContent = avg;
    if (ge) ge.textContent = examCount;

    if (user) {
        guestView.classList.add('hide');
        profileView.classList.remove('hide');
        document.getElementById('profile-name').textContent = user.displayName || 'Học sinh';
        const ident = user.username || user.email || '';
        const modeTxt = user.mode === 'cloud'
            ? (user.expired ? '⚠️ Phiên cloud cần đăng nhập lại' : '☁️ Đã đồng bộ Cloud')
            : '💾 Lưu cục bộ';
        document.getElementById('profile-email').textContent = `${ident} • ${modeTxt}`;
        document.getElementById('stat-completed').textContent = `${completedList.length} / ${TOTAL_LESSONS}`;
        document.getElementById('stat-avg-score').textContent = avg;
        document.getElementById('stat-exams').textContent = examCount;
    } else {
        guestView.classList.remove('hide');
        profileView.classList.add('hide');
    }
}

document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        authMsg.textContent = '';
        if (tab.dataset.tab === 'login') {
            loginForm.classList.remove('hide');
            registerForm.classList.add('hide');
        } else {
            loginForm.classList.add('hide');
            registerForm.classList.remove('hide');
        }
    });
});

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    authMsg.className = 'auth-msg';
    authMsg.textContent = 'Đang đăng nhập...';
    try {
        await loginUser({
            email: document.getElementById('login-email').value,
            password: document.getElementById('login-password').value
        });
        authMsg.className = 'auth-msg success';
        authMsg.textContent = 'Đăng nhập thành công!';
        renderView();
    } catch (err) {
        authMsg.className = 'auth-msg error';
        authMsg.textContent = err.message;
    }
});

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    authMsg.className = 'auth-msg';
    authMsg.textContent = 'Đang tạo tài khoản...';
    try {
        await registerUser({
            displayName: document.getElementById('reg-name').value,
            email: document.getElementById('reg-email').value,
            password: document.getElementById('reg-password').value
        });
        authMsg.className = 'auth-msg success';
        authMsg.textContent = 'Đăng ký thành công!';
        renderView();
    } catch (err) {
        authMsg.className = 'auth-msg error';
        authMsg.textContent = err.message;
    }
});

document.getElementById('logout-btn').addEventListener('click', () => {
    logoutUser();
    renderView();
});

document.getElementById('export-btn').addEventListener('click', () => {
    const payload = {
        user: getCurrentUser()?.username || getCurrentUser()?.email || 'guest',
        lessonProgress: getLessonProgress(),
        examHistory: getExamHistory(),
        exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `superapp-backup-${Date.now()}.json`;
    a.click();
});

document.getElementById('import-file').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const data = JSON.parse(reader.result);
            if (data.lessonProgress) localStorage.setItem('supermath_guest_progress', JSON.stringify(data.lessonProgress));
            if (Array.isArray(data.examHistory)) localStorage.setItem('history_exams', JSON.stringify(data.examHistory));
            alert('Khôi phục dữ liệu thành công!');
            renderView();
        } catch {
            alert('File sao lưu không hợp lệ.');
        }
    };
    reader.readAsText(file);
});

document.getElementById('reset-all-history-btn')?.addEventListener('click', async () => {
    if (!confirm('Bạn có chắc muốn xóa toàn bộ lịch sử học tập, đề thi và chuỗi ngày về 0 để bắt đầu lại?')) return;
    await resetAllAppHistory();
    mountStreakWidget('#auth-streak-slot', APP_ID);
    authMsg.className = 'auth-msg success';
    authMsg.textContent = 'Đã xóa toàn bộ lịch sử sử dụng và đặt lại từ đầu!';
    renderView();
});

renderView();
