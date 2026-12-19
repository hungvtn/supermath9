import { mountThemeSwitcher } from "../../scripts/theme-manager.js";
import { saveLessonResult } from "../../scripts/auth-manager.js";
import { recordDailyActivity } from "../../scripts/streak-manager.js";
import { createGeometryCard } from "./geometry-drawer.js";
import { serializeMathForAI } from "../../scripts/math-formatter.js";

const ANSWER_SOUNDS = {
    true: new URL('../assets/sounds/true.mp3', import.meta.url).href,
    false: new URL('../assets/sounds/false.mp3', import.meta.url).href
};
const _audioCache = {};
export function playAnswerSound(isCorrect) {
    try {
        const key = isCorrect ? 'true' : 'false';
        if (!_audioCache[key]) {
            _audioCache[key] = new Audio(ANSWER_SOUNDS[key]);
            _audioCache[key].preload = 'auto';
        }
        const a = _audioCache[key];
        a.currentTime = 0;
        a.play().catch(() => {});
    } catch {}
}

export function updateProgressBar(point, maxPoint) {
    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
        progressBar.style.width = (point / maxPoint) * 100 + '%';
    }
}

export function setContinueBtn() {
    const continueBtn = document.querySelector('.continue-btn');
    if (continueBtn) {
        continueBtn.addEventListener('click', () => {
            if (typeof window.displayQuestion === 'function') {
                window.displayQuestion();
            }
        });
    }
}

export function fraction(up, down) {
    return `
        <math xmlns="http://www.w3.org/1998/Math/MathML">
            <mfrac>
                <mi style="font-weight: 600;">${up}</mi>
                <mi style="font-weight: 600;">${down}</mi>
            </mfrac>
        </math>
    `;
}

export function sqrt(expression) {
    return `
        <math xmlns="http://www.w3.org/1998/Math/MathML">
            <msqrt>
                <mn>${expression}</mn>
            </msqrt>
        </math>
    `;
}

// Show correct answer & explanation even when user answers wrong
export function showWrongAnswerFeedback(optionsContainer, correctAnswer, explainElement, explainHtml) {
    const normalize = (s) => (s || '').replace(/\s+/g, ' ').trim();
    const tmp = document.createElement('div');
    tmp.innerHTML = correctAnswer;
    const correctText = normalize(tmp.textContent);

    if (optionsContainer) {
        optionsContainer.querySelectorAll('.option').forEach(opt => {
            if (normalize(opt.textContent) === correctText || normalize(opt.innerHTML) === normalize(correctAnswer)) {
                opt.classList.add('correct');
            }
        });
    }

    if (explainElement) {
        const qEl = document.querySelector('.question');
        const qText = serializeMathForAI(qEl?.dataset?.rawQuestion || qEl, 700);
        const aiUrl = `../ai-tutor/?q=${encodeURIComponent(qText)}`;
        const body = (explainHtml && explainHtml.trim())
            ? explainHtml
            : `<p>Hãy ghi nhớ đáp án đúng được tô xanh ở trên nhé!</p>`;
        explainElement.innerHTML = `
            <p class="highlight red" style="margin-bottom:8px;">Chưa chính xác! Xem đáp án đúng và giải thích:</p>
            ${body}
            <div style="margin-top:10px;"><a href="${aiUrl}" style="display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:8px;background:var(--primary-soft,rgba(16,185,129,0.12));color:var(--primary,#10b981);font-weight:700;font-size:0.86rem;text-decoration:none;border:1px solid var(--primary,#10b981);">🤖 Hỏi Gia sư AI giải thích thêm →</a></div>
        `;
    }
}

// Record unit lesson completion & score to active user profile + Streak
export function finishUnitLesson(correctFirstTry, maxPoint, explicitUnitId, explicitLevelId) {
    const params = new URLSearchParams(window.location.search);
    const match = window.location.pathname.match(/unit\/(\d+)\/level\/(\d+)/i);
    const unitId = explicitUnitId || params.get('unit') || (match ? match[1] : '1');
    const levelId = explicitLevelId || params.get('level') || (match ? match[2] : '1');
    const total = Math.max(1, maxPoint);
    const score10 = Math.max(0, Math.min(10, (correctFirstTry / total) * 10));
    saveLessonResult(unitId, levelId, score10, correctFirstTry, total);
    recordDailyActivity('toan9', { xp: score10 >= 8 ? 40 : 30, source: 'lesson' });

    alert(`🎉 Hoàn thành bài học!\nĐiểm số: ${score10.toFixed(1)} / 10 (${correctFirstTry}/${total} câu đúng ngay lần đầu).`);
    document.location.href = './';
}

// ============================================================
// Auto-Enhancer for all 92 Unit Lessons (Theme + 2-Phase Geometry)
// ============================================================
function initUnitEnhancer() {
    const questionEl = document.querySelector('.question');
    const explainEl = document.querySelector('.explain');
    if (!questionEl || !explainEl) return;

    const topSection = document.querySelector('.top-section');
    if (topSection && !topSection.querySelector('.theme-switcher-wrap')) {
        const rightSlot = document.createElement('div');
        rightSlot.className = 'top-right-slot';
        topSection.appendChild(rightSlot);
        mountThemeSwitcher(rightSlot);
    }

    let currentQuestionHtml = '';

    const attachQuestionDiagram = () => {
        const content = document.querySelector('.content');
        if (!content) return;
        const old = content.querySelector('.geometry-card.initial-diagram');
        if (old) old.remove();

        currentQuestionHtml = questionEl.innerHTML;
        if (!currentQuestionHtml.trim()) return;

        let figSpec = null;
        try {
            figSpec = questionEl.dataset.figureSpec ? JSON.parse(questionEl.dataset.figureSpec) : null;
        } catch (e) {}

        const card = createGeometryCard(currentQuestionHtml, '', false, figSpec);
        if (card) {
            card.classList.add('initial-diagram');
            questionEl.insertAdjacentElement('afterend', card);
        }
    };

    const attachSolutionDiagram = () => {
        const old = explainEl.querySelector('.geometry-card.solution-diagram');
        if (old) old.remove();

        const exHtml = explainEl.innerHTML;
        if (!exHtml.trim()) {
            explainEl.classList.remove('has-content');
            return;
        }
        explainEl.classList.add('has-content');

        let figSpec = null;
        try {
            figSpec = questionEl.dataset.figureSpec ? JSON.parse(questionEl.dataset.figureSpec) : null;
        } catch (e) {}

        const card = createGeometryCard(currentQuestionHtml || questionEl.innerHTML, exHtml, true, figSpec);
        if (card) {
            explainEl.appendChild(card);
        }
    };

    let qTimer = null;
    const qObserver = new MutationObserver(() => {
        clearTimeout(qTimer);
        qTimer = setTimeout(attachQuestionDiagram, 10);
    });
    qObserver.observe(questionEl, { childList: true, subtree: true, characterData: true });

    let exTimer = null;
    const exObserver = new MutationObserver((mutations) => {
        const onlyGeo = mutations.every(m =>
            Array.from(m.addedNodes).every(n => n.nodeType === 1 && n.classList.contains('geometry-card'))
        );
        if (onlyGeo) return;
        clearTimeout(exTimer);
        exTimer = setTimeout(attachSolutionDiagram, 10);
    });
    exObserver.observe(explainEl, { childList: true, subtree: true, characterData: true });

    if (questionEl.innerHTML.trim()) attachQuestionDiagram();
    if (explainEl.innerHTML.trim()) attachSolutionDiagram();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUnitEnhancer);
} else {
    initUnitEnhancer();
}
