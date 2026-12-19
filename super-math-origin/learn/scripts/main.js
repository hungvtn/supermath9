import { mountThemeSwitcher } from "../../scripts/theme-manager.js";
import { mountAuthBadge, getLessonProgress } from "../../scripts/auth-manager.js";
import { mountStreakWidget } from "../../scripts/streak-manager.js";
import { saveUiState, getUiState, getResumeLesson, clearResumeLesson } from "../../scripts/session-state.js";

const APP_ID = 'toan9';

const CHAPTERS = [
    { id: 1, vol: 1, title: "Chương I. Phương trình và hệ hai phương trình bậc nhất hai ẩn", unitIds: [1, 2, 3] },
    { id: 2, vol: 1, title: "Chương II. Phương trình và bất phương trình bậc nhất một ẩn", unitIds: [4, 5, 6] },
    { id: 3, vol: 1, title: "Chương III. Căn bậc hai và căn bậc ba", unitIds: [7, 8, 9, 10] },
    { id: 4, vol: 1, title: "Chương IV. Hệ thức lượng trong tam giác vuông", unitIds: [11, 12] },
    { id: 5, vol: 1, title: "Chương V. Đường tròn", unitIds: [13, 14, 15, 16, 17] },
    { id: 6, vol: 2, title: "Chương VI. Hàm số y = ax² (a ≠ 0). Phương trình bậc hai một ẩn", unitIds: [18, 19, 20, 21] },
    { id: 7, vol: 2, title: "Chương VII. Tần số và tần số tương đối", unitIds: [22, 23, 24] },
    { id: 8, vol: 2, title: "Chương VIII. Xác suất của biến cố", unitIds: [25, 26] },
    { id: 9, vol: 2, title: "Chương IX. Đường tròn ngoại tiếp và đường tròn nội tiếp", unitIds: [27, 28, 29, 30] },
    { id: 10, vol: 2, title: "Chương X. Một số hình khối trong thực tiễn", unitIds: [31, 32] }
];

const DEFAULT_UNITS = [
    { id: 1, name: "Khái niệm phương trình và hệ hai phương trình bậc nhất hai ẩn", levels: [{ name: "Phương trình bậc nhất hai ẩn" }, { name: "Hệ hai phương trình bậc nhất hai ẩn" }, { name: "Vận dụng" }] },
    { id: 2, name: "Giải hệ hai phương trình bậc nhất hai ẩn", levels: [{ name: "Phương pháp thế" }, { name: "Phương pháp cộng đại số" }, { name: "Vận dụng" }, { name: "Luyện tập chung" }] },
    { id: 3, name: "Giải bài toán bằng cách lập hệ phương trình", levels: [{ name: "Luyện tập" }, { name: "Bài tập cuối chương I" }] },
    { id: 4, name: "Phương trình quy về phương trình bậc nhất một ẩn", levels: [{ name: "Phương trình tích" }, { name: "Phương trình chứa ẩn ở mẫu" }, { name: "Bài tập" }] },
    { id: 5, name: "Bất đẳng thức và tính chất", levels: [{ name: "Bất đẳng thức" }, { name: "Liên hệ giữa thứ tự và phép cộng" }, { name: "Liên hệ giữa thứ tự và phép nhân" }, { name: "Vận dụng" }, { name: "Luyện tập chung" }] },
    { id: 6, name: "Bất phương trình bậc nhất một ẩn", levels: [{ name: "Khái niệm bất phương trình bậc nhất một ẩn" }, { name: "Cách giải bất phương trình bậc nhất một ẩn" }, { name: "Vận dụng" }, { name: "Bài tập cuối chương II" }] },
    { id: 7, name: "Căn bậc hai và căn thức bậc hai", levels: [{ name: "Căn bậc hai" }, { name: "Căn thức bậc hai" }, { name: "Vận dụng" }] },
    { id: 8, name: "Khai căn bậc hai với phép nhân và phép chia", levels: [{ name: "Khai căn bậc hai và phép nhân" }, { name: "Khai căn bậc hai và phép chia" }, { name: "Vận dụng" }] },
    { id: 9, name: "Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai", levels: [{ name: "Đưa thừa số ra ngoài dấu căn" }, { name: "Đưa thừa số vào trong dấu căn" }, { name: "Trục căn thức ở mẫu" }, { name: "Rút gọn biểu thức chứa căn thức bậc hai" }, { name: "Vận dụng" }] },
    { id: 10, name: "Căn bậc ba và căn thức bậc ba", levels: [{ name: "Căn bậc ba" }, { name: "Căn thức bậc ba" }, { name: "Vận dụng" }, { name: "Luyện tập chung" }, { name: "Bài tập cuối chương III" }] },
    { id: 11, name: "Tỉ số lượng giác của góc nhọn", levels: [{ name: "Khái niệm tỉ số lượng giác của một góc nhọn" }, { name: "Tỉ số lượng giác của hai góc phụ nhau" }, { name: "Vận dụng" }] },
    { id: 12, name: "Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng", levels: [{ name: "Hệ thức giữa cạnh huyền và cạnh góc vuông" }, { name: "Hệ thức giữa hai cạnh góc vuông" }, { name: "Giải tam giác vuông" }, { name: "Vận dụng" }, { name: "Luyện tập chung" }, { name: "Bài tập cuối chương IV" }] },
    { id: 13, name: "Mở đầu về đường tròn", levels: [{ name: "Đường tròn" }] },
    { id: 14, name: "Cung và dây của một đường tròn", levels: [{ name: "Dây và đường kính của đường tròn" }, { name: "Góc ở tâm, cung và số đo của một cung" }, { name: "Vận dụng" }] },
    { id: 15, name: "Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên", levels: [{ name: "Độ dài của cung tròn" }, { name: "Hình quạt tròn và hình vành khuyên" }, { name: "Vận dụng" }, { name: "Luyện tập chung" }] },
    { id: 16, name: "Vị trí tương đối của đường thẳng và đường tròn", levels: [{ name: "Vị trí tương đối của đường thẳng và đường tròn" }, { name: "Hai tiếp tuyến cắt nhau của một đường tròn" }, { name: "Vận dụng" }] },
    { id: 17, name: "Vị trí tương đối của hai đường tròn", levels: [{ name: "Vận dụng" }, { name: "Bài tập cuối chương V" }] },
    { id: 18, name: "Hàm số y = ax² (a ≠ 0)", levels: [{ name: "Hàm số y = ax² (a ≠ 0)" }, { name: "Vận dụng" }] },
    { id: 19, name: "Phương trình bậc hai một ẩn", levels: [{ name: "Định nghĩa phương trình bậc hai một ẩn" }, { name: "Cách giải phương trình bậc hai một ẩn có dạng đặc biệt" }, { name: "Công thức nghiệm của phương trình bậc hai" }, { name: "Vận dụng" }, { name: "Luyện tập chung" }] },
    { id: 20, name: "Định lí Viète và ứng dụng", levels: [{ name: "Định lí Viète" }, { name: "Áp dụng định lí Viète" }, { name: "Tìm hai số khi biết tổng và tích của chúng" }, { name: "Vận dụng" }] },
    { id: 21, name: "Giải bài toán bằng cách lập phương trình", levels: [{ name: "Bài tập" }, { name: "Bài tập cuối chương VI" }] },
    { id: 22, name: "Bảng tần số và biểu đồ tần số", levels: [{ name: "Vận dụng" }] },
    { id: 23, name: "Bảng tần số tương đối và biểu đồ tần số tương đối", levels: [{ name: "Bảng tần số tương đối" }, { name: "Vận dụng" }] },
    { id: 24, name: "Bảng tần số, tần số tương đối ghép nhóm và biểu đồ", levels: [{ name: "Bảng tần số, tần số tương đối ghép nhóm" }, { name: "Bài tập cuối chương VII" }] },
    { id: 25, name: "Phép thử ngẫu nhiên và không gian mẫu", levels: [{ name: "Vận dụng" }] },
    { id: 26, name: "Xác suất của biến cố có liên quan tới phép thử", levels: [{ name: "Vận dụng" }, { name: "Bài tập cuối chương VIII" }] },
    { id: 27, name: "Góc nội tiếp", levels: [{ name: "Vận dụng" }] },
    { id: 28, name: "Đường tròn ngoại tiếp và đường tròn nội tiếp của một tam giác", levels: [{ name: "Đường tròn ngoại tiếp một tam giác" }, { name: "Đường tròn nội tiếp một tam giác" }, { name: "Vận dụng" }] },
    { id: 29, name: "Tứ giác nội tiếp", levels: [{ name: "Đường tròn ngoại tiếp một tứ giác" }, { name: "Đường tròn ngoại tiếp hình chữ nhật và hình vuông" }, { name: "Vận dụng" }] },
    { id: 30, name: "Đa giác đều", levels: [{ name: "Đa giác đều" }, { name: "Bài tập cuối chương IX" }] },
    { id: 31, name: "Hình trụ và hình nón", levels: [{ name: "Hình trụ" }, { name: "Hình nón" }, { name: "Vận dụng" }] },
    { id: 32, name: "Hình cầu", levels: [{ name: "Diện tích mặt cầu và thể tích hình cầu" }, { name: "Vận dụng" }, { name: "Bài tập cuối chương X" }] }
];

const units = DEFAULT_UNITS.map(u => ({
    ...u,
    levels: u.levels.map(lv => ({ ...lv, state: "unlock" }))
}));
localStorage.setItem('units', JSON.stringify(units));

const savedUi = getUiState(APP_ID, 'learn');
let currentVol = savedUi.vol || 'all';
let searchQuery = savedUi.search || '';

function renderResumeBanner() {
    const slot = document.getElementById('resume-lesson-slot');
    if (!slot) return;
    const saved = getResumeLesson(APP_ID);
    if (!saved || !saved.unitId || !saved.remainingIndices?.length) {
        slot.innerHTML = '';
        return;
    }
    const unitObj = units.find(u => u.id === Number(saved.unitId));
    const levelObj = unitObj?.levels?.[Number(saved.levelId) - 1];
    slot.innerHTML = `
        <div class="resume-banner">
            <div class="resume-banner-info">
                <div class="resume-banner-title">⏳ Bạn có bài học đang làm dở: Bài ${saved.unitId} — ${levelObj?.name || 'Luyện tập'}</div>
                <div class="resume-banner-sub">Đã hoàn thành ${saved.point || 0}/${saved.maxPoint || '?'} câu. Nhấn để tiếp tục ngay!</div>
            </div>
            <div class="resume-banner-actions">
                <a class="resume-btn" href="lesson.html?unit=${saved.unitId}&level=${saved.levelId}">Tiếp tục học →</a>
                <button type="button" class="resume-dismiss-btn" id="dismiss-resume-btn">Bỏ qua</button>
            </div>
        </div>
    `;
    document.getElementById('dismiss-resume-btn')?.addEventListener('click', () => {
        clearResumeLesson(APP_ID);
        slot.innerHTML = '';
    });
}

function updateOverallProgress() {
    const progress = getLessonProgress();
    let totalLevels = 0, doneCount = 0, scoreSum = 0;

    units.forEach(u => {
        u.levels.forEach((_, idx) => {
            totalLevels++;
            const rec = progress[`${u.id}-${idx + 1}`];
            if (rec && rec.completed) {
                doneCount++;
                scoreSum += rec.bestScore || 0;
            }
        });
    });

    const avg = doneCount ? (scoreSum / doneCount).toFixed(1) : '0.0';
    const pct = totalLevels ? Math.round((doneCount / totalLevels) * 100) : 0;
    const txt = document.getElementById('progress-summary-text');
    const fill = document.getElementById('overall-progress-fill');
    if (txt) txt.textContent = `Đã làm: ${doneCount} / ${totalLevels} • Điểm TB: ${avg}`;
    if (fill) fill.style.width = `${pct}%`;
}

function renderUnits() {
    const container = document.getElementById('units-container');
    if (!container) return;

    const progress = getLessonProgress();
    const q = searchQuery.trim().toLowerCase();
    let html = '';

    CHAPTERS.forEach(chap => {
        if ((currentVol === '1' || currentVol === '2') && String(chap.vol) !== currentVol) return;

        const chapUnits = units.filter(u => chap.unitIds.includes(u.id)).filter(u => {
            if (currentVol === 'done') {
                if (!u.levels.some((_, idx) => progress[`${u.id}-${idx + 1}`]?.completed)) return false;
            } else if (currentVol === 'todo') {
                if (!u.levels.some((_, idx) => !progress[`${u.id}-${idx + 1}`]?.completed)) return false;
            }
            if (!q) return true;
            return u.name.toLowerCase().includes(q) || `bài ${u.id}`.includes(q) ||
                u.levels.some(l => l.name.toLowerCase().includes(q)) || chap.title.toLowerCase().includes(q);
        });

        if (chapUnits.length === 0) return;

        html += `
            <section class="chapter-block">
                <div class="chapter-header">
                    <h2 class="chapter-title">${chap.title}</h2>
                    <span class="chapter-vol">Tập ${chap.vol}</span>
                </div>
                <div class="chapter-units-grid">
        `;

        chapUnits.forEach(unit => {
            const levelsHtml = unit.levels.map((lv, idx) => {
                const rec = progress[`${unit.id}-${idx + 1}`];
                const badge = rec && rec.completed
                    ? `<span class="level-status-badge done">✓ ${rec.bestScore}đ</span>`
                    : `<span class="level-status-badge">Chưa làm →</span>`;
                return `
                    <a class="level-link-pill" href="lesson.html?unit=${unit.id}&level=${idx + 1}">
                        <span>${lv.name}</span>
                        ${badge}
                    </a>
                `;
            }).join('');

            html += `
                <article class="unit-card">
                    <div class="unit-card-top">
                        <span class="unit-num">Bài ${unit.id}</span>
                        <h3 class="unit-title">${unit.name}</h3>
                    </div>
                    <div class="unit-levels-list">${levelsHtml}</div>
                </article>
            `;
        });

        html += `</div></section>`;
    });

    container.innerHTML = html || `<div class="empty-search">Không tìm thấy bài học phù hợp với "${searchQuery}".</div>`;
}

function renderFormulas() {
    const M = 'xmlns="http://www.w3.org/1998/Math/MathML" class="math-ml"';
    const groups = [
        {
            title: "Căn thức & Phương trình bậc hai",
            items: [
                {
                    name: "Hằng đẳng thức căn bậc hai",
                    expr: `<math ${M}><msqrt><msup><mi>A</mi><mn>2</mn></msup></msqrt><mo>=</mo><mrow><mo>|</mo><mi>A</mi><mo>|</mo></mrow><mtext>&nbsp;;&nbsp;</mtext><msqrt><mi>A</mi><mo>·</mo><mi>B</mi></msqrt><mo>=</mo><msqrt><mi>A</mi></msqrt><mo>·</mo><msqrt><mi>B</mi></msqrt></math>`
                },
                {
                    name: "Công thức nghiệm ax² + bx + c = 0 (Δ = b² − 4ac ≥ 0)",
                    expr: `<math ${M}><msub><mi>x</mi><mrow><mn>1</mn><mo>,</mo><mn>2</mn></mrow></msub><mo>=</mo><mfrac><mrow><mo>−</mo><mi>b</mi><mo>±</mo><msqrt><msup><mi>b</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>a</mi><mi>c</mi></msqrt></mrow><mrow><mn>2</mn><mi>a</mi></mrow></mfrac></math>`
                },
                {
                    name: "Định lí Viète (Δ ≥ 0)",
                    expr: `<math ${M}><msub><mi>x</mi><mn>1</mn></msub><mo>+</mo><msub><mi>x</mi><mn>2</mn></msub><mo>=</mo><mfrac><mrow><mo>−</mo><mi>b</mi></mrow><mi>a</mi></mfrac><mtext>&nbsp;;&nbsp;</mtext><msub><mi>x</mi><mn>1</mn></msub><msub><mi>x</mi><mn>2</mn></msub><mo>=</mo><mfrac><mi>c</mi><mi>a</mi></mfrac></math>`
                }
            ]
        },
        {
            title: "Hằng đẳng thức & Hình khối 3D",
            items: [
                {
                    name: "Bình phương của một tổng / hiệu",
                    expr: `<math ${M}><msup><mrow><mo>(</mo><mi>a</mi><mo>±</mo><mi>b</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>=</mo><msup><mi>a</mi><mn>2</mn></msup><mo>±</mo><mn>2</mn><mi>a</mi><mi>b</mi><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup></math>`
                },
                {
                    name: "Hiệu hai bình phương & Lập phương",
                    expr: `<math ${M}><msup><mi>a</mi><mn>2</mn></msup><mo>−</mo><msup><mi>b</mi><mn>2</mn></msup><mo>=</mo><mrow><mo>(</mo><mi>a</mi><mo>−</mo><mi>b</mi><mo>)</mo></mrow><mrow><mo>(</mo><mi>a</mi><mo>+</mo><mi>b</mi><mo>)</mo></mrow></math>`
                },
                {
                    name: "Hình trụ & Hình nón (bán kính r, cao h, đường sinh l)",
                    expr: `<math ${M}><msub><mi>V</mi><mtext>trụ</mtext></msub><mo>=</mo><mi>π</mi><msup><mi>r</mi><mn>2</mn></msup><mi>h</mi><mtext>&nbsp;;&nbsp;</mtext><msub><mi>V</mi><mtext>nón</mtext></msub><mo>=</mo><mfrac><mn>1</mn><mn>3</mn></mfrac><mi>π</mi><msup><mi>r</mi><mn>2</mn></msup><mi>h</mi></math><br><math ${M}><mi>l</mi><mo>=</mo><msqrt><msup><mi>r</mi><mn>2</mn></msup><mo>+</mo><msup><mi>h</mi><mn>2</mn></msup></msqrt></math>`
                },
                {
                    name: "Mặt cầu (bán kính R)",
                    expr: `<math ${M}><mi>S</mi><mo>=</mo><mn>4</mn><mi>π</mi><msup><mi>R</mi><mn>2</mn></msup><mtext>&nbsp;;&nbsp;</mtext><mi>V</mi><mo>=</mo><mfrac><mn>4</mn><mn>3</mn></mfrac><mi>π</mi><msup><mi>R</mi><mn>3</mn></msup></math>`
                }
            ]
        }
    ];

    const el = document.getElementById('identity-container');
    if (!el) return;
    el.innerHTML = `<h2>Công thức Toán 9 cốt lõi</h2>` + groups.map(g => `
        <div class="formula-group-title">${g.title}</div>
        ${g.items.map(it => `
            <div class="formula-pretty-card">
                <div class="formula-pretty-name">${it.name}</div>
                <div class="formula-pretty-math">${it.expr}</div>
            </div>
        `).join('')}
    `).join('');
}

function bindEvents() {
    const searchInput = document.getElementById('unit-search');
    if (searchInput) {
        searchInput.value = searchQuery;
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            saveUiState(APP_ID, 'learn', { search: searchQuery });
            renderUnits();
        });
    }

    document.querySelectorAll('.filter-pill').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.vol === currentVol);
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentVol = btn.dataset.vol;
            saveUiState(APP_ID, 'learn', { vol: currentVol });
            renderUnits();
        });
    });
}

mountAuthBadge('#learn-auth-slot', '..');
mountThemeSwitcher('#learn-theme-slot');
mountStreakWidget('#learn-streak-slot', APP_ID);
renderResumeBanner();
updateOverallProgress();
renderUnits();
renderFormulas();
bindEvents();

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('../sw.js').catch(() => {});
}
