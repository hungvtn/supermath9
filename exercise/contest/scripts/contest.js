import { generateScopedExam } from './question-bank-2026.js';
import { EXAM_CATALOG } from './exam-catalog.js';
import { installSeededMathRandom, generateRandomSeed } from './seed-prng.js';
import { mountThemeSwitcher } from '../../../scripts/theme-manager.js';
import { saveExamRecord, saveExamProgress } from '../../../scripts/auth-manager.js';
import { recordDailyActivity } from '../../../scripts/streak-manager.js';
import { saveResumeExam, getResumeExam, clearResumeExam } from '../../../scripts/session-state.js';
import { createGeometryCard } from '../../../learn/utils/geometry-drawer.js';
import { formatMathText } from '../../../scripts/math-formatter.js';

const urlParams = new URLSearchParams(window.location.search);
const activeExamId = urlParams.get('examId') || '';
const catalogEntry = EXAM_CATALOG.find(e => e.id === activeExamId) || null;
const activeScope = urlParams.get('scope') || catalogEntry?.category || 'ts10';
const activeSeed = installSeededMathRandom(urlParams.get('seed') || catalogEntry?.seed || generateRandomSeed());
const generatedExam = generateScopedExam(activeScope);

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

if (catalogEntry) {
    const examEl = document.querySelector('.exam');
    if (examEl) {
        const banner = document.createElement('div');
        banner.style.cssText = 'background:var(--bg-surface);border:1px solid var(--border-color);border-radius:var(--radius-md);padding:12px 18px;margin-bottom:14px;font-weight:700;color:var(--text-secondary);display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;';
        banner.innerHTML = `<span>📘 ${catalogEntry.title}: ${catalogEntry.desc}</span><span>⏱ ${catalogEntry.duration} phút</span>`;
        examEl.prepend(banner);
    }
}

createMultipleChoices();
createConstructedResponse();
restoreHalfwayExam();
setupTime();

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
    const pointEl = document.querySelector('.point');
    pointEl.innerHTML = `Điểm: ${totalPoint} / 10`;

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
