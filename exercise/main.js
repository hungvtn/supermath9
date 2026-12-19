import { mountThemeSwitcher } from "../scripts/theme-manager.js";
import { mountAuthBadge, getExamHistory, deleteExamRecord, getExamProgress } from "../scripts/auth-manager.js";
import { saveUiState, getUiState, getResumeExam, clearResumeExam } from "../scripts/session-state.js";
import { EXAM_CATEGORIES, EXAM_CATALOG } from "./contest/scripts/exam-catalog.js";

const APP_ID = 'toan9';
mountAuthBadge('#exercise-auth-slot', '..');
mountThemeSwitcher('#exercise-theme-slot');

const savedUi = getUiState(APP_ID, 'exercise');
let activeCategory = savedUi.category || 'ts10';
let statusFilter = savedUi.statusFilter || 'all';
let searchQuery = savedUi.search || '';

function renderResumeExamBanner() {
    const slot = document.getElementById('resume-exam-slot');
    if (!slot) return;
    const saved = getResumeExam(APP_ID);
    if (!saved || !saved.examId) {
        slot.innerHTML = '';
        return;
    }
    const mins = Math.floor((saved.timeLeft || 0) / 60);
    slot.innerHTML = `
        <div class="resume-banner">
            <div class="resume-banner-info">
                <div class="resume-banner-title">⏳ Bạn có đề thi đang làm dở: ${saved.title || saved.examId}</div>
                <div class="resume-banner-sub">Thời gian còn lại khoảng ${mins} phút. Nhấn để tiếp tục làm bài!</div>
            </div>
            <div class="resume-banner-actions">
                <a class="resume-btn" href="${saved.url}">Tiếp tục làm đề →</a>
                <button type="button" class="resume-dismiss-btn" id="dismiss-resume-exam">Bỏ qua</button>
            </div>
        </div>
    `;
    document.getElementById('dismiss-resume-exam')?.addEventListener('click', () => {
        clearResumeExam(APP_ID);
        slot.innerHTML = '';
    });
}

const timeInput = document.querySelector('.timeInput');
timeInput.addEventListener('keypress', (e) => {
    if (!/[0-9]/.test(e.key)) e.preventDefault();
});
timeInput.addEventListener('input', () => {
    const val = Number(timeInput.value.trim());
    if (timeInput.value.trim() !== '' && (!Number.isInteger(val) || val < 1 || val > 359)) {
        timeInput.value = '';
    }
});

function renderProgressDashboard() {
    const progress = getExamProgress();
    const totalExams = EXAM_CATALOG.length; // 60
    const completedEntries = EXAM_CATALOG.map(e => progress[e.id]).filter(p => p && p.completed);
    const doneCount = completedEntries.length;
    const avg = doneCount
        ? (completedEntries.reduce((s, p) => s + (p.bestScore || 0), 0) / doneCount).toFixed(2)
        : '0.0';
    const best = doneCount
        ? Math.max(...completedEntries.map(p => p.bestScore || 0)).toFixed(2)
        : '0.0';

    document.getElementById('kpi-done').textContent = `${doneCount} / ${totalExams}`;
    document.getElementById('kpi-avg').textContent = avg;
    document.getElementById('kpi-best').textContent = best;

    let rating = 'Chưa bắt đầu luyện đề';
    let subtitle = 'Chọn một đề thi bên dưới để bắt đầu đánh giá năng lực của bạn.';
    if (doneCount > 0) {
        const avgNum = Number(avg);
        if (avgNum >= 8.5 && doneCount >= 10) {
            rating = 'Xuất sắc — Sẵn sàng thi vào 10!';
            subtitle = 'Phong độ ổn định ở mức điểm cao, tiếp tục duy trì luyện đề tổng hợp 2026.';
        } else if (avgNum >= 7.0) {
            rating = 'Khá tốt — Đang tiến bộ vững chắc';
            subtitle = 'Hãy luyện thêm các câu vận dụng hình học & bài toán thực tế để bứt phá 8.5+.';
        } else if (avgNum >= 5.0) {
            rating = 'Trung bình khá — Cần củng cố thêm';
            subtitle = 'Xem kỹ phần giải thích và hình vẽ 2 giai đoạn ở các câu làm sai nhé.';
        } else {
            rating = 'Đang khởi động';
            subtitle = 'Ôn lại lý thuyết từng chương trong mục Học bài rồi quay lại làm đề.';
        }
    }
    document.getElementById('dash-rating').textContent = rating;
    document.getElementById('dash-subtitle').textContent = subtitle;

    const barsHtml = EXAM_CATEGORIES.map(cat => {
        const list = EXAM_CATALOG.filter(e => e.category === cat.id);
        const catDone = list.filter(e => progress[e.id]?.completed).length;
        const pct = Math.round((catDone / list.length) * 100);
        return `
            <div class="cat-bar-item">
                <div class="cat-bar-top">
                    <span>${cat.label.split(' (')[0]}</span>
                    <span>${catDone}/${list.length}</span>
                </div>
                <div class="cat-bar-track">
                    <div class="cat-bar-fill" style="width:${pct}%"></div>
                </div>
            </div>
        `;
    }).join('');
    document.getElementById('dash-category-bars').innerHTML = barsHtml;
}

function renderCategoryTabs() {
    const tabsEl = document.getElementById('category-tabs');
    tabsEl.innerHTML = EXAM_CATEGORIES.map(cat => `
        <button type="button" class="cat-tab ${cat.id === activeCategory ? 'active' : ''}" data-cat="${cat.id}">
            ${cat.label}
        </button>
    `).join('');

    tabsEl.querySelectorAll('.cat-tab').forEach(btn => {
        btn.addEventListener('click', () => {
            activeCategory = btn.dataset.cat;
            saveUiState(APP_ID, 'exercise', { category: activeCategory });
            renderCategoryTabs();
            renderExamList();
        });
    });
}

function renderExamList() {
    const progress = getExamProgress();
    const q = searchQuery.trim().toLowerCase();
    const items = EXAM_CATALOG.filter(e => e.category === activeCategory).filter(e => {
        const isDone = Boolean(progress[e.id]?.completed);
        if (statusFilter === 'done' && !isDone) return false;
        if (statusFilter === 'todo' && isDone) return false;
        if (!q) return true;
        return e.title.toLowerCase().includes(q) || e.desc.toLowerCase().includes(q);
    });

    const grid = document.getElementById('exam-list-grid');
    if (items.length === 0) {
        grid.innerHTML = `<div class="empty-list">Không có đề thi nào phù hợp với bộ lọc hiện tại.</div>`;
        return;
    }

    grid.innerHTML = items.map(exam => {
        const rec = progress[exam.id];
        const statusBadge = rec && rec.completed
            ? `<span class="exam-done-badge">✓ Đã làm (${rec.bestScore}đ)</span>`
            : `<span class="exam-todo-badge">Chưa làm</span>`;
        const btnText = rec && rec.completed ? 'Làm lại đề này →' : 'Bắt đầu làm đề →';
        return `
            <article class="exam-card">
                <div>
                    <div class="exam-card-head">
                        <span class="exam-dur-tag">⏱ ${exam.duration} phút</span>
                        ${exam.docPreviewUrl ? `<span class="exam-dur-tag">📄 Đề gốc PDF</span>` : ''}
                        ${statusBadge}
                    </div>
                    <h3 style="margin-top:10px;">${exam.title}</h3>
                    ${exam.desc ? `<p style="margin-top:6px;">${exam.desc}</p>` : ''}
                </div>
                <div class="exam-card-actions">
                    ${exam.driveUrl ? `<a class="drive-word-btn" href="${exam.driveUrl}" target="_blank" rel="noopener noreferrer" title="${exam.driveFileName || 'Mở file Word đề gốc trên Google Drive'}">📄 File Word</a>` : ''}
                    <button type="button" class="start-exam-btn" data-exam-id="${exam.id}">${btnText}</button>
                </div>
            </article>
        `;
    }).join('');

    grid.querySelectorAll('.start-exam-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const exam = EXAM_CATALOG.find(e => e.id === btn.dataset.examId);
            if (!exam) return;
            const customTime = Number(timeInput.value.trim());
            const finalTime = (Number.isInteger(customTime) && customTime >= 1 && customTime <= 359) ? customTime : exam.duration;
            window.location.href = `contest/index.html?examId=${encodeURIComponent(exam.id)}&scope=${encodeURIComponent(exam.category)}&time=${finalTime}${exam.docPreviewUrl ? '&mode=doc' : ''}`;
        });
    });
}

function renderHistoryExams() {
    const exams = getExamHistory();
    const reversed = [...exams].reverse();
    let html = '';

    reversed.forEach((exam) => {
        const scoreText = exam.point !== undefined ? `Điểm: ${exam.point}/10` : 'Đã hoàn thành';
        const label = exam.title ? `${exam.title} • ${exam.name}` : exam.name;
        html += `
            <div class="exam-container">
                <div class="exam-meta">
                    <div class="exam-name">${label}</div>
                    <div class="exam-score-badge">${scoreText}</div>
                </div>
                <div class="exam-actions">
                    <button type="button" class="access-exam">Xem lại</button>
                    <button type="button" class="delete-exam">Xóa</button>
                </div>
            </div>
        `;
    });

    document.querySelector('.storage-exams').innerHTML = html || `<div class="empty-list">Chưa có bài thi nào được lưu.</div>`;

    document.querySelectorAll('.delete-exam').forEach((btn, idx) => {
        btn.addEventListener('click', () => {
            deleteExamRecord(exams.length - idx - 1);
            renderHistoryExams();
        });
    });

    document.querySelectorAll('.access-exam').forEach((btn, idx) => {
        btn.addEventListener('click', () => {
            const histIdx = exams.length - idx - 1;
            const rec = exams[histIdx];
            const directMeta = rec?.examId ? EXAM_CATALOG.find(e => e.id === rec.examId) : null;
            if (directMeta?.docPreviewUrl) {
                window.location.href = `contest/index.html?examId=${encodeURIComponent(directMeta.id)}&scope=${encodeURIComponent(directMeta.category || rec.scope || 'ts10')}&time=${encodeURIComponent(directMeta.duration || 90)}&mode=doc&review=${encodeURIComponent(histIdx)}`;
                return;
            }
            window.location.href = `history-exams/index.html?index=${encodeURIComponent(histIdx)}`;
        });
    });
}

const searchEl = document.getElementById('exam-search');
searchEl.value = searchQuery;
searchEl.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    saveUiState(APP_ID, 'exercise', { search: searchQuery });
    renderExamList();
});

document.querySelectorAll('.status-pill').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.status === statusFilter);
    btn.addEventListener('click', () => {
        document.querySelectorAll('.status-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        statusFilter = btn.dataset.status;
        saveUiState(APP_ID, 'exercise', { statusFilter });
        renderExamList();
    });
});

renderResumeExamBanner();
renderProgressDashboard();
renderCategoryTabs();
renderExamList();
renderHistoryExams();
