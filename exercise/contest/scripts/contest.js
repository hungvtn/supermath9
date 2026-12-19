import { EXAM_CATALOG } from './exam-catalog.js';
import { mountThemeSwitcher } from '../../../scripts/theme-manager.js';
import { saveExamRecord, updateExamRecord, saveExamProgress, getExamHistory } from '../../../scripts/auth-manager.js';
import { recordDailyActivity } from '../../../scripts/streak-manager.js';
import { saveResumeExam, getResumeExam, clearResumeExam } from '../../../scripts/session-state.js';
import { createGeometryCard } from '../../../learn/utils/geometry-drawer.js';
import { formatMathText } from '../../../scripts/math-formatter.js';

const EXAM_SOUNDS = {
    true: new URL('../../../learn/assets/sounds/true.mp3', import.meta.url).href,
    false: new URL('../../../learn/assets/sounds/false.mp3', import.meta.url).href
};
function playExamSound(isPass) {
    try {
        const a = new Audio(EXAM_SOUNDS[isPass ? 'true' : 'false']);
        a.play().catch(() => {});
    } catch {}
}

const urlParams = new URLSearchParams(window.location.search);
const activeExamId = urlParams.get('examId') || '';
const urlMode = urlParams.get('mode') || '';
const catalogEntry = EXAM_CATALOG.find(e => e.id === activeExamId) || null;
const useDocMode = Boolean(catalogEntry?.docPreviewUrl && urlMode !== 'native');
const activeScope = urlParams.get('scope') || catalogEntry?.category || 'ts10';
const activeSeed = urlParams.get('seed') || '';
const generatedExam = null;

const NUM_MC = 12;
const NUM_CR = 9;
const plusPoint = [0.5, 0.5, 0.75, 0.75, 0.75, 0.75, 1, 1, 1];
const diffLabels = ['Dễ', 'Dễ', 'Trung bình', 'Trung bình', 'Trung bình', 'Trung bình', 'Khá - Khó', 'Khá - Khó', 'Khá - Khó'];

const userAnswers = {};
for (let i = 1; i <= NUM_MC; i++) userAnswers[`q${i}`] = null;

let time = 0, time2 = 0, totalPoint = 0;
const intervalIds = [];
const correctAnswers = [];
const correctAnswers2 = [];
let questions1Data = [];
let questions2Data = [];

window.userSelect = userSelect;
window.submitExam = submitExam;
window.showAskForSubmit = showAskForSubmit;
window.hideAskForSubmit = hideAskForSubmit;
window.showCancelExam = showCancelExam;
window.hideCancelExam = hideCancelExam;

mountThemeSwitcher('#contest-theme-slot');

const turnBack = document.querySelector('.turn-back');
turnBack.addEventListener('click', showCancelExam);

if (!useDocMode && catalogEntry) {
    const examEl = document.querySelector('.exam');
    if (examEl) {
        const banner = document.createElement('div');
        banner.style.cssText = 'background:var(--bg-surface);border:1px solid var(--border-color);border-radius:var(--radius-md);padding:12px 18px;margin-bottom:14px;font-weight:700;color:var(--text-secondary);display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;';
        banner.innerHTML = `<span>📘 ${catalogEntry.title}: ${catalogEntry.desc}</span><span>⏱ ${catalogEntry.duration} phút</span>`;
        examEl.prepend(banner);
    }
}

if (useDocMode) {
    initDocSplitMode(catalogEntry);
} else {
    createMultipleChoices();
    createConstructedResponse();
    restoreHalfwayExam();
    setupTime();
}

function persistHalfwayExam() {
    if (!activeExamId) return;
    const crVals = Array.from(document.querySelectorAll('.constructed-response .your-answer')).map(el => el.value);
    saveResumeExam('toan9', {
        examId: activeExamId,
        title: catalogEntry ? catalogEntry.title : activeExamId,
        url: `contest/index.html${window.location.search}`,
        mc: userAnswers,
        cr: crVals,
        timeLeft: time2
    });
}

function restoreHalfwayExam() {
    const saved = getResumeExam('toan9');
    if (!saved || saved.examId !== activeExamId) return;
    if (saved.mc) {
        Object.entries(saved.mc).forEach(([q, ans]) => {
            if (ans) userSelect(q, ans);
        });
    }
    if (Array.isArray(saved.cr)) {
        const inputs = document.querySelectorAll('.constructed-response .your-answer');
        saved.cr.forEach((v, i) => { if (inputs[i] && v) inputs[i].value = v; });
    }
}

document.querySelectorAll('.constructed-response .your-answer').forEach(inp => {
    inp.addEventListener('input', persistHalfwayExam);
});

function timeRunOut() {
    document.querySelectorAll('div, input, button').forEach((el) => {
        el.style.pointerEvents = 'none';
    });
    const modal = document.querySelector('.time-run-out');
    modal.classList.remove('hide');
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
        modal.classList.add('hide');
        document.body.style.overflow = 'auto';
        submitExam();
    }, 2000);
}

function showCancelExam() {
    document.querySelector('.cancel-exam').classList.remove('hide');
    document.body.style.overflow = 'hidden';
}

function hideCancelExam() {
    document.querySelector('.cancel-exam').classList.add('hide');
    document.body.style.overflow = 'auto';
}

function showAskForSubmit() {
    document.querySelector('.ask-for-submit').classList.remove('hide');
    document.body.style.overflow = 'hidden';
}

function hideAskForSubmit() {
    document.querySelector('.ask-for-submit').classList.add('hide');
    document.body.style.overflow = 'auto';
}

function submitExam() {
    intervalIds.forEach((id) => clearInterval(id));

    document.querySelectorAll('.choice, .your-answer, .submit-btn').forEach((el) => {
        el.style.pointerEvents = 'none';
    });
    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) submitBtn.disabled = true;

    turnBack.style.pointerEvents = 'auto';
    turnBack.removeEventListener('click', showCancelExam);
    turnBack.addEventListener('click', () => {
        document.location.href = '../';
    });

    let point1 = 0;
    let point2 = 0;

    for (let i = 1; i <= NUM_MC; i++) {
        if (userAnswers[`q${i}`] === correctAnswers[i - 1]) {
            point1 += 0.25;
        }
    }

    // Show explain & render 2nd-phase solution geometry diagrams
    document.querySelectorAll('.explain').forEach((explainEl) => {
        explainEl.classList.remove('hide-explain');
    });

    document.querySelectorAll('.mc-question-card').forEach((card, idx) => {
        const qData = questions1Data[idx];
        const exEl = card.querySelector('.explain');
        if (qData && exEl) {
            const solCard = createGeometryCard(qData.question, qData.explain || '', true, qData.figure || null);
            if (solCard) exEl.appendChild(solCard);
        }
    });

    document.querySelectorAll('.cr-question-card').forEach((card, idx) => {
        const qData = questions2Data[idx];
        const exEl = card.querySelector('.explain');
        if (qData && exEl) {
            const solCard = createGeometryCard(qData.question, qData.explain || '', true, qData.figure || null);
            if (solCard) exEl.appendChild(solCard);
        }
    });

    // Mark Part 1 results
    for (let i = 1; i <= NUM_MC; i++) {
        const correctChoice = document.querySelector(`.choice.q${i}.${correctAnswers[i - 1]}`);
        if (!correctChoice) continue;

        if (userAnswers[`q${i}`] === null) {
            const icon = correctChoice.querySelector('.result-icon');
            icon.innerHTML = '?';
            icon.classList.add('not-selected');
            correctChoice.querySelector('.select-circle').classList.add('true-selected');
        } else if (userAnswers[`q${i}`] === correctAnswers[i - 1]) {
            const icon = correctChoice.querySelector('.result-icon');
            icon.innerHTML = '✓';
            icon.classList.add('true-selected');
            correctChoice.querySelector('.select-circle').classList.add('true-selected');
        } else {
            const icon = correctChoice.querySelector('.result-icon');
            icon.innerHTML = '✓';
            icon.classList.add('true-selected');
            correctChoice.querySelector('.select-circle').classList.add('true-selected');

            const myChoice = document.querySelector(`.choice.q${i}.${userAnswers[`q${i}`]}`);
            if (myChoice) {
                const myIcon = myChoice.querySelector('.result-icon');
                myIcon.innerHTML = '✕';
                myIcon.classList.add('false-selected');
                myChoice.querySelector('.select-circle').classList.add('false-selected');
            }
        }
    }

    // Mark Part 2 results
    const part2El = document.querySelector('.constructed-response');
    const myInputs = part2El.querySelectorAll('.your-answer');
    const resultIcons = part2El.querySelectorAll('.result-icon');
    const results = part2El.querySelectorAll('.result');

    myInputs.forEach((input, index) => {
        const val = input.value.trim();
        if (val === '') {
            resultIcons[index].classList.add('not-selected');
            resultIcons[index].innerHTML = '?';
        } else if (val === correctAnswers2[index] || val.replace(',', '.') === correctAnswers2[index]) {
            resultIcons[index].classList.add('true-selected');
            resultIcons[index].innerHTML = '✓';
            point2 += plusPoint[index];
        } else {
            resultIcons[index].classList.add('false-selected');
            resultIcons[index].innerHTML = '✕';
        }
        results[index].innerHTML = `Đáp án đúng: <strong>${correctAnswers2[index]}</strong>`;
    });

    totalPoint = Math.round((point1 + point2) * 100) / 100;
    playExamSound(totalPoint >= 5);
    const pointEl = document.querySelector('.point');
    pointEl.innerHTML = `Điểm: ${totalPoint} / 10`;

    const examEl = document.querySelector('.exam');
    if (examEl) {
        document.getElementById('native-result-banner')?.remove();
        const resBanner = document.createElement('div');
        resBanner.className = 'native-result-banner';
        resBanner.id = 'native-result-banner';
        resBanner.innerHTML = `
            <div>
                <div class="doc-result-score">Kết quả chấm bài: ${totalPoint} / 10 điểm</div>
                <div style="font-size:0.85rem;color:var(--text-secondary);margin-top:3px;">Giải thích đáp án chi tiết đã mở khóa bên dưới từng câu hỏi.</div>
            </div>
            ${catalogEntry?.solutionDocxUrl ? `<a class="doc-unlock-btn" id="native-sol-docx-btn" style="margin-top:0;text-decoration:none;display:inline-flex;align-items:center;gap:6px;" href="${catalogEntry.solutionDocxUrl}" target="_blank" rel="noopener noreferrer">📄 Mở / Tải File Word Đáp án &amp; Giải thích (.docx)</a>` : ''}
        `;
        const topBanner = examEl.firstElementChild;
        if (topBanner && !topBanner.classList.contains('part-title')) topBanner.insertAdjacentElement('afterend', resBanner);
        else examEl.prepend(resBanner);
    }

    saveExam();
}

function userSelect(question, answer) {
    userAnswers[question] = answer;
    document.querySelectorAll(`.${question}-choices`).forEach((btn) => {
        btn.classList.remove('selected');
    });
    const selectedBtn = document.querySelector(`.${question}-choices.${answer}`);
    if (selectedBtn) selectedBtn.classList.add('selected');
    persistHalfwayExam();
}

function createMultipleChoices() {
    questions1Data = part1();
    const container = document.querySelector('.multiple-choice');
    if (!container) return;
    container.innerHTML = '';

    questions1Data.forEach((questionGroup, index) => {
        let { question, answerChoices, explain } = questionGroup;
        const correctAns = answerChoices[0];
        answerChoices = [...answerChoices];
        for (let i = answerChoices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [answerChoices[i], answerChoices[j]] = [answerChoices[j], answerChoices[i]];
        }
        for (let i = 0; i < 4; i++) {
            if (answerChoices[i] === correctAns) {
                correctAnswers.push(['A', 'B', 'C', 'D'][i]);
                break;
            }
        }

        const card = document.createElement('div');
        card.className = 'question-card mc-question-card';
        card.innerHTML = `
            <div class="question-head">
                <span class="question-id">Câu ${index + 1}</span>
                <span class="question-pts">0,25đ</span>
            </div>
            <div class="question-name">${formatMathText(question)}</div>
            <div class="geo-slot"></div>
            <div class="btn-group">
                ${['A', 'B', 'C', 'D'].map((opt, idx) => `
                    <div class="choice q${index + 1} ${opt}" onclick="userSelect('q${index + 1}', '${opt}');">
                        <div class="select-circle q${index + 1}-choices ${opt}">${opt}</div>
                        <div class="answer">${formatMathText(answerChoices[idx])}</div>
                        <div class="result-icon"></div>
                    </div>
                `).join('')}
            </div>
            <div class="explain hide-explain">${explain ? ('<strong>Giải thích:</strong><br>' + formatMathText(explain)) : ''}</div>
        `;

        const geoCard = createGeometryCard(question, '', false, questionGroup.figure || null);
        if (geoCard) card.querySelector('.geo-slot').appendChild(geoCard);
        container.appendChild(card);
    });
}

function createConstructedResponse() {
    questions2Data = part2();
    const container = document.querySelector('.constructed-response');
    if (!container) return;
    container.innerHTML = '';

    questions2Data.forEach((questionGroup, index) => {
        const { question, answer, explain } = questionGroup;
        correctAnswers2.push(String(answer));

        const card = document.createElement('div');
        card.className = 'question-card cr-question-card';
        card.innerHTML = `
            <div class="question-head">
                <span class="question-id">Câu ${index + 1}</span>
                <span class="question-pts">${plusPoint[index]}đ • ${diffLabels[index]}</span>
            </div>
            <div class="question-name">${formatMathText(question)}</div>
            <div class="geo-slot"></div>
            <div class="answer-area">
                <input type="text" class="your-answer" placeholder="Nhập đáp án số...">
                <div class="result-icon"></div>
            </div>
            <div class="result"></div>
            <div class="explain hide-explain">${explain ? ('<strong>Giải thích:</strong><br>' + formatMathText(explain)) : ''}</div>
        `;

        const geoCard = createGeometryCard(question, '', false, questionGroup.figure || null);
        if (geoCard) card.querySelector('.geo-slot').appendChild(geoCard);
        container.appendChild(card);
    });
}

function part1() {
    return generatedExam.multipleChoice;
}

function part2() {
    return generatedExam.constructedResponse;
}

function setupTime() {
    const params = new URLSearchParams(window.location.search);
    time = Number(params.get('time')) || 120;
    const saved = getResumeExam('toan9');
    time2 = (saved && saved.examId === activeExamId && saved.timeLeft > 0) ? saved.timeLeft : time * 60;
    displayTime(Math.floor(time2 / 3600), Math.floor(time2 / 60) % 60, time2 % 60);
    let tick = 0;
    intervalIds.push(setInterval(() => {
        time2--;
        tick++;
        if (tick % 5 === 0) persistHalfwayExam();
        if (time2 <= 0) {
            time2 = 0;
            timeRunOut();
            intervalIds.forEach((id) => clearInterval(id));
        }
        const hour = Math.floor(time2 / 3600);
        const minute = Math.floor(time2 / 60) % 60;
        const second = time2 % 60;
        displayTime(hour, minute, second);
    }, 1000));
}

function displayTime(hour, minute, second) {
    const hStr = hour < 10 ? '0' + hour : String(hour);
    const mStr = minute < 10 ? '0' + minute : String(minute);
    const sStr = second < 10 ? '0' + second : String(second);
    const timeEl = document.querySelector('.time');
    if (timeEl) {
        timeEl.innerHTML = `${hStr}:${mStr}:${sStr}`;
        if (hour === 0 && minute === 0) timeEl.classList.add('running-out');
    }
}

function saveExam() {
    const html1 = document.querySelector('.multiple-choice').innerHTML;
    const html2 = document.querySelector('.constructed-response').innerHTML;
    const now = new Date();
    const pad = (n) => (n < 10 ? '0' + n : String(n));
    const exam = {
        name: `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())} - ${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`,
        title: catalogEntry ? catalogEntry.title : `Đề ${activeScope.toUpperCase()}`,
        examId: activeExamId,
        scope: activeScope,
        point: totalPoint,
        seed: activeSeed,
        time: (time * 60 - time2),
        part1: html1,
        part2: html2
    };
    saveExamRecord(exam);
    if (activeExamId) {
        saveExamProgress(activeExamId, totalPoint);
    }
    clearResumeExam('toan9');
    recordDailyActivity('toan9', { xp: totalPoint >= 8 ? 70 : 50, source: 'exam' });
}

function sanitizeShort4(raw) {
    const s = String(raw || '').replace(/\s+/g, '').replace(/\./g, ',');
    let out = '';
    let hasComma = false;
    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch === '-' && out.length === 0) out += ch;
        else if (ch >= '0' && ch <= '9') out += ch;
        else if (ch === ',' && !hasComma && out.length > 0 && out !== '-') {
            out += ch;
            hasComma = true;
        }
        if (out.length >= 4) break;
    }
    return out;
}

function shortValuesMatch(userRaw, keyRaw) {
    const u = String(userRaw || '').trim().replace(/\s+/g, '').replace(/\./g, ',');
    const k = String(keyRaw || '').trim().replace(/\s+/g, '').replace(/\./g, ',');
    if (!u || !k) return false;
    if (u === k) return true;
    const nu = Number(u.replace(',', '.'));
    const nk = Number(k.replace(',', '.'));
    return Number.isFinite(nu) && Number.isFinite(nk) && Math.abs(nu - nk) < 1e-9;
}

function escHtml(s) {
    return String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function initDocSplitMode(meta) {
    const screen = document.querySelector('.screen');
    const examContainer = document.querySelector('.exam');
    screen?.classList.add('doc-split-mode');
    document.title = `${meta.title}: ${meta.desc} — SuperMath9`;

    const sections = meta.sheetConfig?.sections || [];
    const TF_SCORE_MAP = [0, 0.1, 0.25, 0.5, 1.0];

    const reviewParam = urlParams.get('review');
    const isReviewMode = reviewParam !== null && reviewParam !== '';
    let reviewRecord = null;
    if (isReviewMode) {
        const hist = getExamHistory();
        if (/^\d+$/.test(reviewParam) && hist[Number(reviewParam)]) {
            reviewRecord = hist[Number(reviewParam)];
        } else if (reviewParam === 'latest') {
            for (let hi = hist.length - 1; hi >= 0; hi--) {
                if (hist[hi]?.examId === meta.id) {
                    reviewRecord = hist[hi];
                    break;
                }
            }
        }
    }

    const saved = isReviewMode ? null : getResumeExam('toan9');
    const baseState = (isReviewMode && reviewRecord?.docState)
        ? reviewRecord.docState
        : (saved && saved.examId === activeExamId && saved.docState)
            ? saved.docState
            : { mcq: {}, tf: {}, short: {}, essay: {}, selfScores: {} };
    const docState = {
        mcq: { ...(baseState.mcq || {}) },
        tf: { ...(baseState.tf || {}) },
        short: { ...(baseState.short || {}) },
        essay: { ...(baseState.essay || {}) },
        selfScores: { ...(baseState.selfScores || {}) }
    };
    let submitted = false;
    const startWithSol = Boolean(isReviewMode && meta.solutionPreviewUrl);
    const retryHref = `index.html?examId=${encodeURIComponent(meta.id)}&scope=${encodeURIComponent(activeScope)}&time=${encodeURIComponent(Number(urlParams.get('time')) || meta.duration || 90)}&mode=doc`;

    examContainer.innerHTML = `
        <div class="doc-mobile-tabs">
            <button type="button" class="doc-mobile-tab-btn active" data-pane="doc">📄 Xem Đề bài</button>
            <button type="button" class="doc-mobile-tab-btn" data-pane="sheet">📝 Phiếu làm bài</button>
        </div>
        <div class="doc-workspace">
            <section class="doc-viewer-pane">
                <div class="doc-toolbar">
                    <div class="doc-toolbar-group">
                        <button type="button" class="doc-tab-btn ${!startWithSol ? 'active' : ''}" id="doc-tab-q">📄 Đề bài gốc</button>
                        ${meta.solutionPreviewUrl ? `<button type="button" class="doc-tab-btn ${startWithSol ? 'active' : ''}" id="doc-tab-sol" ${isReviewMode ? '' : 'disabled'}>${isReviewMode ? '📖 Đáp án &amp; Giải thích' : '🔒 Đáp án &amp; Giải thích (Nộp để mở)'}</button>` : ''}
                    </div>
                    <div class="doc-toolbar-group">
                        <a class="doc-ext-link" id="doc-open-ext" href="${escHtml(startWithSol ? (meta.solutionViewUrl || meta.solutionPreviewUrl) : (meta.docViewUrl || meta.docPreviewUrl))}" target="_blank" rel="noopener noreferrer">↗ Mở toàn màn hình</a>
                        ${meta.solutionDocxUrl ? `<a class="doc-ext-link ${isReviewMode ? '' : 'hide'}" id="doc-open-sol-docx" href="${escHtml(meta.solutionDocxUrl)}" target="_blank" rel="noopener noreferrer">📄 File Word đáp án (.docx)</a>` : ''}
                        ${meta.driveUrl ? `<a class="doc-ext-link ${meta.hasSolution && !isReviewMode ? 'hide' : ''}" id="doc-open-word" href="${escHtml(meta.driveUrl)}" target="_blank" rel="noopener noreferrer">📝 Đề gốc Word</a>` : ''}
                    </div>
                </div>
                <iframe class="doc-preview-frame" id="doc-preview-frame" src="${escHtml(startWithSol ? meta.solutionPreviewUrl : meta.docPreviewUrl)}" allow="autoplay" title="${escHtml(meta.desc)}"></iframe>
            </section>
            <aside class="doc-sheet-pane doc-mobile-hide">
                <div class="exam-meta-banner" style="background:var(--bg-surface-2);border:1px solid var(--border-color);border-radius:var(--radius-md);padding:10px 12px;font-weight:700;font-size:0.84rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;">
                    <span>📘 ${escHtml(meta.title)}: ${escHtml(meta.desc)}</span>
                    <span>⏱ ${Number(urlParams.get('time')) || meta.duration || 120} phút</span>
                </div>
                <div class="sheet-sticky-top ${isReviewMode ? 'hide' : ''}">
                    <div class="sheet-progress-label">
                        <span id="doc-prog-text">Đã làm: 0 / 0</span>
                        <span id="doc-prog-pct">0%</span>
                    </div>
                    <div class="sheet-bar-track"><div class="sheet-bar-fill" id="doc-prog-fill" style="width:0%"></div></div>
                </div>
                <div id="doc-result-slot"></div>
                <div id="doc-sheet-sections" style="display:flex;flex-direction:column;gap:10px;"></div>
            </aside>
        </div>
    `;

    const viewerPane = examContainer.querySelector('.doc-viewer-pane');
    const sheetPane = examContainer.querySelector('.doc-sheet-pane');
    examContainer.querySelectorAll('.doc-mobile-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            examContainer.querySelectorAll('.doc-mobile-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const showDoc = btn.dataset.pane === 'doc';
            viewerPane.classList.toggle('doc-mobile-hide', !showDoc);
            sheetPane.classList.toggle('doc-mobile-hide', showDoc);
        });
    });

    const frame = document.getElementById('doc-preview-frame');
    const tabQ = document.getElementById('doc-tab-q');
    const tabSol = document.getElementById('doc-tab-sol');
    const extLink = document.getElementById('doc-open-ext');
    const switchDocTab = (mode) => {
        if (mode === 'sol' && (!submitted || !meta.solutionPreviewUrl)) return;
        tabQ?.classList.toggle('active', mode === 'q');
        tabSol?.classList.toggle('active', mode === 'sol');
        frame.src = mode === 'sol' ? meta.solutionPreviewUrl : meta.docPreviewUrl;
        if (extLink) extLink.href = mode === 'sol' ? (meta.solutionViewUrl || meta.solutionPreviewUrl) : (meta.docViewUrl || meta.docPreviewUrl);
    };
    tabQ?.addEventListener('click', () => switchDocTab('q'));
    tabSol?.addEventListener('click', () => switchDocTab('sol'));

    const secHost = document.getElementById('doc-sheet-sections');
    const getShortCount = (s) => (Array.isArray(s.items) && s.items.length) ? s.items.length : Number(s.count || 0);

    const updateProg = () => {
        let total = 0, done = 0, sCursor = 0;
        sections.forEach(s => {
            if (s.type === 'mcq') {
                total += s.count;
                for (let i = 0; i < s.count; i++) if (docState.mcq[i]) done++;
            } else if (s.type === 'tf') {
                total += s.count;
                for (let i = 0; i < s.count; i++) if (Array.isArray(docState.tf[i]) && docState.tf[i].some(Boolean)) done++;
            } else if (s.type === 'short') {
                const cnt = getShortCount(s);
                total += cnt;
                for (let i = 0; i < cnt; i++) {
                    if (String(docState.short[sCursor + i] || '').trim()) done++;
                }
                sCursor += cnt;
            } else if (s.type === 'essay') {
                const items = s.items || [];
                total += items.length;
                items.forEach((_, idx) => { if (String(docState.essay[idx] || '').trim()) done++; });
            }
        });
        const pct = total ? Math.round((done / total) * 100) : 0;
        const pTxt = document.getElementById('doc-prog-text');
        const pPct = document.getElementById('doc-prog-pct');
        const pFill = document.getElementById('doc-prog-fill');
        if (pTxt) pTxt.textContent = `Đã làm: ${done} / ${total}`;
        if (pPct) pPct.textContent = `${pct}%`;
        if (pFill) pFill.style.width = `${pct}%`;
    };

    const persistDoc = () => {
        if (!activeExamId || isReviewMode) return;
        saveResumeExam('toan9', {
            examId: activeExamId,
            title: `${meta.title}: ${meta.desc}`,
            url: `contest/index.html${window.location.search}`,
            docState,
            timeLeft: time2
        });
    };

    let renderShortCursor = 0;
    sections.forEach(sec => {
        const h = document.createElement('div');
        h.className = 'sheet-sec-title';
        h.textContent = sec.title;
        secHost.appendChild(h);

        if (sec.type === 'mcq') {
            for (let i = 0; i < sec.count; i++) {
                const row = document.createElement('div');
                row.className = 'sheet-mcq-row';
                row.dataset.mcqIdx = String(i);
                row.innerHTML = `<span class="sheet-q-lbl">Câu ${i + 1}</span>` +
                    ['A', 'B', 'C', 'D'].map(ch =>
                        `<button type="button" class="sheet-bubble ${docState.mcq[i] === ch ? 'selected' : ''}" data-ch="${ch}">${ch}</button>`
                    ).join('');
                row.querySelectorAll('.sheet-bubble').forEach(btn => {
                    btn.addEventListener('click', () => {
                        if (submitted) return;
                        docState.mcq[i] = btn.dataset.ch;
                        row.querySelectorAll('.sheet-bubble').forEach(b => b.classList.toggle('selected', b === btn));
                        updateProg();
                        persistDoc();
                    });
                });
                secHost.appendChild(row);
            }
        } else if (sec.type === 'tf') {
            for (let q = 0; q < sec.count; q++) {
                if (!Array.isArray(docState.tf[q])) docState.tf[q] = [null, null, null, null];
                const card = document.createElement('div');
                card.className = 'sheet-tf-card';
                card.dataset.tfIdx = String(q);
                card.innerHTML = `<div class="sheet-q-lbl">Câu ${q + 1}</div>` +
                    ['a', 'b', 'c', 'd'].map((ch, si) => `
                        <div class="sheet-tf-row" data-si="${si}">
                            <span>Ý ${ch})</span>
                            <span class="sheet-tf-btns">
                                <button type="button" class="sheet-tf-btn ${docState.tf[q][si] === 'Đ' ? 'selected' : ''}" data-val="Đ">Đúng</button>
                                <button type="button" class="sheet-tf-btn ${docState.tf[q][si] === 'S' ? 'selected' : ''}" data-val="S">Sai</button>
                            </span>
                        </div>
                    `).join('');
                card.querySelectorAll('.sheet-tf-row').forEach(r => {
                    const si = Number(r.dataset.si);
                    r.querySelectorAll('.sheet-tf-btn').forEach(btn => {
                        btn.addEventListener('click', () => {
                            if (submitted) return;
                            docState.tf[q][si] = btn.dataset.val;
                            r.querySelectorAll('.sheet-tf-btn').forEach(b => b.classList.toggle('selected', b === btn));
                            updateProg();
                            persistDoc();
                        });
                    });
                });
                secHost.appendChild(card);
            }
        } else if (sec.type === 'short') {
            if (Array.isArray(sec.items) && sec.items.length) {
                sec.items.forEach((it, k) => {
                    const idx = renderShortCursor++;
                    const card = document.createElement('div');
                    card.className = 'sheet-short-card';
                    card.dataset.shortIdx = String(idx);
                    const valStr = sanitizeShort4(docState.short[idx] || '');
                    card.innerHTML = `<div class="sheet-short-head"><span class="sheet-q-lbl">${escHtml(it.label || `Câu ${k + 1}`)}</span>${it.points ? `<span class="sheet-q-pts">${it.points}đ</span>` : ''}</div>` +
                        (it.prompt ? `<div class="sheet-short-prompt">${escHtml(it.prompt)}</div>` : '') +
                        `<input type="text" class="sheet-short-input" inputmode="decimal" autocomplete="off" placeholder="Tối đa 4 kí tự số..." value="${escHtml(valStr)}">` +
                        `<div class="short-key-note" style="display:none;"></div>`;
                    const inp = card.querySelector('.sheet-short-input');
                    inp.addEventListener('input', () => {
                        if (submitted) return;
                        const clean = sanitizeShort4(inp.value);
                        if (inp.value !== clean) inp.value = clean;
                        docState.short[idx] = clean;
                        updateProg();
                        persistDoc();
                    });
                    secHost.appendChild(card);
                });
            } else {
                for (let i = 0; i < (sec.count || 0); i++) {
                    const idx = renderShortCursor++;
                    const card = document.createElement('div');
                    card.className = 'sheet-short-card';
                    card.dataset.shortIdx = String(idx);
                    const promptTxt = Array.isArray(sec.prompts) ? (sec.prompts[i] || '') : '';
                    const valStr = sanitizeShort4(docState.short[idx] || '');
                    card.innerHTML = `<div class="sheet-short-head"><span class="sheet-q-lbl">Câu ${i + 1}</span>${sec.pointsPerQ ? `<span class="sheet-q-pts">${sec.pointsPerQ}đ</span>` : ''}</div>` +
                        (promptTxt ? `<div class="sheet-short-prompt">${escHtml(promptTxt)}</div>` : '') +
                        `<input type="text" class="sheet-short-input" inputmode="decimal" autocomplete="off" placeholder="Tối đa 4 kí tự số..." value="${escHtml(valStr)}">` +
                        `<div class="short-key-note" style="display:none;"></div>`;
                    const inp = card.querySelector('.sheet-short-input');
                    inp.addEventListener('input', () => {
                        if (submitted) return;
                        const clean = sanitizeShort4(inp.value);
                        if (inp.value !== clean) inp.value = clean;
                        docState.short[idx] = clean;
                        updateProg();
                        persistDoc();
                    });
                    secHost.appendChild(card);
                }
            }
        } else if (sec.type === 'essay') {
            (sec.items || []).forEach((it, idx) => {
                const card = document.createElement('div');
                card.className = 'sheet-essay-card';
                card.innerHTML = `<div style="display:flex;justify-content:space-between;font-weight:800;font-size:0.86rem;"><span>${escHtml(it.label)}</span><span style="color:var(--primary);">${it.points}đ</span></div>
                    <textarea rows="2" class="sheet-essay-input" placeholder="Ghi tóm tắt hướng giải / đáp số để đối chiếu biểu điểm...">${escHtml(docState.essay[idx] || '')}</textarea>
                    <div class="sheet-self-row hide" data-ess-idx="${idx}" data-max="${it.points}"><span>Tự chấm (tối đa ${it.points}đ):</span><input type="number" class="sheet-self-input" min="0" max="${it.points}" step="0.25" value="${docState.selfScores[idx] ?? ''}"></div>`;
                const ta = card.querySelector('.sheet-essay-input');
                ta.addEventListener('input', () => {
                    if (submitted) return;
                    docState.essay[idx] = ta.value;
                    updateProg();
                    persistDoc();
                });
                secHost.appendChild(card);
            });
        }
    });
    updateProg();

    time = Number(urlParams.get('time')) || meta.duration || 120;
    time2 = (saved && saved.examId === activeExamId && saved.timeLeft > 0) ? saved.timeLeft : time * 60;

    const finalizeAndRender = ({ reviewMode }) => {
        if (submitted) return;
        submitted = true;
        intervalIds.forEach(clearInterval);

        const submitBtn = document.querySelector('.submit-btn');
        if (reviewMode && submitBtn) {
            submitBtn.innerHTML = '<span>🔄 Làm lại đề này</span>';
            submitBtn.removeAttribute('onclick');
            submitBtn.disabled = false;
            submitBtn.addEventListener('click', () => { window.location.href = retryHref; });
        } else {
            submitBtn?.setAttribute('disabled', 'true');
        }

        secHost.querySelectorAll('button, input.sheet-short-input, textarea').forEach(el => {
            if (el.tagName === 'BUTTON') el.disabled = true;
            else el.readOnly = true;
        });

        turnBack.removeEventListener('click', showCancelExam);
        turnBack.addEventListener('click', () => { document.location.href = '../'; });

        const ak = meta.answerKey || null;
        let autoEarned = 0, autoMax = 0;
        let mcqCorrect = 0, mcqTotal = 0, tfCorrectIdeas = 0, tfTotalIdeas = 0, shortCorrect = 0, shortTotal = 0;
        const hasEssay = sections.some(s => s.type === 'essay' && (s.items || []).length > 0);
        let gradeShortCursor = 0;

        sections.forEach(s => {
            if (s.type === 'mcq' && Array.isArray(ak?.mcq) && ak.mcq.length === s.count) {
                const pts = s.pointsPerQ || 0.25;
                autoMax += s.count * pts;
                mcqTotal += s.count;
                for (let i = 0; i < s.count; i++) {
                    const corr = String(ak.mcq[i] || '').trim().toUpperCase();
                    const usr = docState.mcq[i] || null;
                    if (usr === corr) { autoEarned += pts; mcqCorrect++; }
                    const row = secHost.querySelector(`.sheet-mcq-row[data-mcq-idx="${i}"]`);
                    row?.querySelectorAll('.sheet-bubble').forEach(b => {
                        if (b.dataset.ch === corr) b.classList.add('correct');
                        else if (b.dataset.ch === usr) b.classList.add('wrong');
                    });
                }
            } else if (s.type === 'tf' && Array.isArray(ak?.tf) && ak.tf.length === s.count) {
                autoMax += s.count * 1.0;
                for (let q = 0; q < s.count; q++) {
                    const sub = ak.tf[q] || [];
                    let cnt = 0;
                    const card = secHost.querySelector(`.sheet-tf-card[data-tf-idx="${q}"]`);
                    sub.forEach((corrVal, si) => {
                        tfTotalIdeas++;
                        const usrVal = docState.tf?.[q]?.[si] || null;
                        if (usrVal === corrVal) { cnt++; tfCorrectIdeas++; }
                        const r = card?.querySelector(`.sheet-tf-row[data-si="${si}"]`);
                        r?.querySelectorAll('.sheet-tf-btn').forEach(b => {
                            if (b.dataset.val === corrVal) b.classList.add('correct');
                            else if (b.dataset.val === usrVal) b.classList.add('wrong');
                        });
                    });
                    autoEarned += TF_SCORE_MAP[cnt] || 0;
                }
            } else if (s.type === 'short') {
                const cnt = getShortCount(s);
                const akArr = Array.isArray(ak?.short) ? ak.short : [];
                if (akArr.length >= gradeShortCursor + cnt) {
                    shortTotal += cnt;
                    for (let i = 0; i < cnt; i++) {
                        const idx = gradeShortCursor++;
                        const pts = Array.isArray(s.items) && s.items[i]?.points ? Number(s.items[i].points) : (s.pointsPerQ || 0.5);
                        autoMax += pts;
                        const corRaw = akArr[idx];
                        const usrRaw = docState.short[idx] || '';
                        const card = secHost.querySelector(`.sheet-short-card[data-short-idx="${idx}"]`);
                        const inp = card?.querySelector('.sheet-short-input');
                        const note = card?.querySelector('.short-key-note');
                        const ok = shortValuesMatch(usrRaw, corRaw);
                        if (ok) { autoEarned += pts; shortCorrect++; }
                        inp?.classList.add(ok ? 'correct' : 'wrong');
                        if (note) {
                            note.style.display = 'block';
                            note.classList.toggle('wrong', !ok);
                            note.textContent = `${ok ? '✓ Đúng' : '✗ Đáp án chuẩn'}: ${corRaw}`;
                        }
                    }
                } else {
                    gradeShortCursor += cnt;
                }
            }
        });

        if (!hasEssay && autoMax > 0 && Math.abs(autoMax - 10) > 0.01) {
            autoEarned = Math.round((autoEarned / autoMax) * 10 * 100) / 100;
            autoMax = 10;
        } else {
            autoEarned = Math.round(autoEarned * 100) / 100;
        }
        const fullAuto = !hasEssay && autoMax >= 9.5;
        const displayScore = (reviewMode && reviewRecord?.point !== undefined && reviewRecord?.point !== null)
            ? Number(reviewRecord.point)
            : autoEarned;
        totalPoint = displayScore;
        if (!reviewMode) {
            playExamSound(autoMax > 0 ? autoEarned >= autoMax * 0.5 : true);
        }

        if (tabSol && meta.solutionPreviewUrl) {
            tabSol.disabled = false;
            tabSol.textContent = '📖 Đáp án & Giải thích';
            if (reviewMode) switchDocTab('sol');
        }
        document.getElementById('doc-open-word')?.classList.remove('hide');
        document.getElementById('doc-open-sol-docx')?.classList.remove('hide');

        const pointEl = document.querySelector('.point');
        if (pointEl) pointEl.textContent = fullAuto || reviewMode ? `Điểm: ${displayScore} / 10` : (autoMax > 0 ? `TN: ${autoEarned}/${Math.round(autoMax * 100) / 100}đ` : 'Đã nộp bài');

        const badges = [];
        if (mcqTotal) badges.push(`<span class="review-badge-chip">Trắc nghiệm: ${mcqCorrect}/${mcqTotal}</span>`);
        if (tfTotalIdeas) badges.push(`<span class="review-badge-chip">Đúng/Sai: ${tfCorrectIdeas}/${tfTotalIdeas} ý</span>`);
        if (shortTotal) badges.push(`<span class="review-badge-chip">Trả lời ngắn: ${shortCorrect}/${shortTotal}</span>`);

        const durSec = reviewMode
            ? Math.max(0, Number(reviewRecord?.time || 0))
            : Math.max(0, time * 60 - time2);
        const submitTimeLabel = reviewMode ? (reviewRecord?.name || '') : (() => {
            const d = new Date();
            const p2 = (n) => (n < 10 ? '0' + n : String(n));
            return `${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())} - ${p2(d.getDate())}/${p2(d.getMonth() + 1)}/${d.getFullYear()}`;
        })();

        const resSlot = document.getElementById('doc-result-slot');
        resSlot.innerHTML = `
            <div class="doc-result-box">
                <div class="doc-result-score" id="doc-res-score">
                    ${fullAuto || reviewMode ? `Điểm số: ${displayScore} / 10` : (autoMax > 0 ? `Trắc nghiệm: ${autoEarned} / ${Math.round(autoMax * 100) / 100} đ` : '✓ Đã nộp phiếu làm bài')}
                </div>
                <div class="review-meta-line">
                    ${submitTimeLabel ? `<div><strong>Thời điểm nộp:</strong> ${escHtml(submitTimeLabel)}</div>` : ''}
                    <div><strong>Thời gian làm bài:</strong> ${Math.floor(durSec / 60)} phút ${durSec % 60} giây</div>
                </div>
                ${badges.length ? `<div class="review-badges-row">${badges.join('')}</div>` : ''}
                <div style="margin-top:6px;font-size:0.84rem;color:var(--text-secondary);">
                    ${meta.solutionPreviewUrl ? 'Đã mở khóa Đáp án &amp; Giải thích chi tiết bên trái và file Word (.docx).' : 'Đã mở khóa file Đáp án &amp; Giải thích.'}
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
                    ${meta.solutionPreviewUrl ? `<button type="button" class="doc-unlock-btn" style="margin-top:0;" id="doc-quick-sol-btn">📖 Xem Đáp án &amp; Giải thích</button>` : ''}
                    ${meta.solutionDocxUrl ? `<a class="doc-unlock-btn doc-unlock-secondary" id="doc-result-docx-btn" style="margin-top:0;text-decoration:none;display:inline-flex;align-items:center;gap:6px;" href="${escHtml(meta.solutionDocxUrl)}" target="_blank" rel="noopener noreferrer">📄 File Word đáp án (.docx)</a>` : ''}
                    <a class="doc-unlock-btn doc-unlock-secondary" style="margin-top:0;text-decoration:none;display:inline-flex;align-items:center;gap:6px;" href="${escHtml(retryHref)}">🔄 Làm lại đề này</a>
                </div>
            </div>
        `;

        document.getElementById('doc-quick-sol-btn')?.addEventListener('click', () => {
            switchDocTab('sol');
            examContainer.querySelector('.doc-mobile-tab-btn[data-pane="doc"]')?.click();
        });

        if (!reviewMode) {
            saveExamRecord({
                name: submitTimeLabel,
                title: meta.desc ? `${meta.title} - ${meta.desc}` : meta.title,
                origin: meta.desc || '',
                examId: activeExamId,
                scope: activeScope,
                point: totalPoint,
                seed: activeSeed,
                time: durSec,
                mode: 'doc',
                docState: JSON.parse(JSON.stringify(docState)),
                grading: {
                    autoEarned,
                    autoMax: Math.round(autoMax * 100) / 100,
                    fullAuto,
                    hasEssay,
                    mcqCorrect,
                    mcqTotal,
                    tfCorrectIdeas,
                    tfTotalIdeas,
                    shortCorrect,
                    shortTotal
                },
                part1: meta.desc ? `<p><strong>Đề gốc PDF:</strong> ${meta.desc}</p>` : '',
                part2: ''
            });
            if (activeExamId) saveExamProgress(activeExamId, totalPoint);
            clearResumeExam('toan9');
            recordDailyActivity('toan9', { xp: totalPoint >= 8 ? 70 : 50, source: 'exam' });
        }
    };

    if (isReviewMode) {
        finalizeAndRender({ reviewMode: true });
        return;
    }

    displayTime(Math.floor(time2 / 3600), Math.floor(time2 / 60) % 60, time2 % 60);
    let tick = 0;
    const docInterval = setInterval(() => {
        if (submitted) return;
        time2--;
        tick++;
        if (tick % 5 === 0) persistDoc();
        if (time2 <= 0) {
            time2 = 0;
            clearInterval(docInterval);
            finalizeAndRender({ reviewMode: false });
        }
        displayTime(Math.floor(time2 / 3600), Math.floor(time2 / 60) % 60, time2 % 60);
    }, 1000);
    intervalIds.push(docInterval);

    window.submitExam = () => finalizeAndRender({ reviewMode: false });
}
