import { mountThemeSwitcher } from "../../scripts/theme-manager.js";
import { getExamHistory, updateExamRecord, saveExamProgress } from "../../scripts/auth-manager.js";
import { EXAM_CATALOG } from "../contest/scripts/exam-catalog.js";

mountThemeSwitcher('#history-theme-slot');

const TF_SCORE_MAP = [0, 0.1, 0.25, 0.5, 1.0];
const normNum = (s) => String(s || '').trim().replace(/\s+/g, '').replace(/\./g, ',');

const esc = (s) => String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const params = new URLSearchParams(window.location.search);
const rawIdx = params.get('index');
const historyIdx = rawIdx !== null ? Number(rawIdx) : -1;

const exams = getExamHistory();
const record = Number.isInteger(historyIdx) && historyIdx >= 0 ? exams[historyIdx] : null;
const examMain = document.querySelector('main.exam');

function findExamMeta(rec) {
    if (!rec) return null;
    if (rec.examId) {
        const direct = EXAM_CATALOG.find(e => e.id === rec.examId);
        if (direct) return direct;
    }
    const hay = `${rec.title || ''} ${rec.origin || ''} ${rec.part1 || ''}`.toLowerCase();
    for (const item of EXAM_CATALOG) {
        if (item.desc && item.desc.length > 6 && hay.includes(item.desc.toLowerCase())) {
            return item;
        }
    }
    if (rec.scope) {
        for (const item of EXAM_CATALOG) {
            if (item.category !== rec.scope) continue;
            const tokens = (item.desc || '').toLowerCase().split(/[-—•,()]+/).map(x => x.trim()).filter(x => x.length >= 6);
            if (tokens.some(t => hay.includes(t))) return item;
        }
    }
    return null;
}

function renderSplitReview(rec, meta) {
    document.body.classList.add('review-doc-mode');
    const pointNum = rec.point !== undefined ? Number(rec.point) : 0;
    const durSec = Math.max(0, Number(rec.time || 0));
    const pointEl = document.querySelector('.point');
    if (pointEl) pointEl.textContent = `Điểm: ${pointNum} / 10`;

    const ak = meta?.answerKey || null;
    const sections = meta?.sheetConfig?.sections || [];
    const ds = rec.docState || null;
    const gr = rec.grading || {};
    const titleStr = esc(rec.title || (meta ? `${meta.title}${meta.desc ? ` - ${meta.desc}` : ''}` : 'Xem lại bài thi'));
    const retryUrl = meta
        ? `../contest/index.html?examId=${encodeURIComponent(meta.id)}&scope=${encodeURIComponent(meta.category)}&time=${encodeURIComponent(meta.duration || 90)}&mode=doc`
        : '../';

    const docUrl = meta?.docPreviewUrl || '';
    const solUrl = meta?.solutionPreviewUrl || '';
    const docxUrl = meta?.solutionDocxUrl || '';
    const viewQ = meta?.docViewUrl || docUrl;
    const viewSol = meta?.solutionViewUrl || solUrl;
    const startWithSol = Boolean(solUrl && (!docUrl || ds));

    examMain.innerHTML = `
        <div class="doc-mobile-tabs">
            <button type="button" class="doc-mobile-tab-btn" data-pane="doc">📄 Xem Đề / Đáp án</button>
            <button type="button" class="doc-mobile-tab-btn active" data-pane="sheet">📝 Phiếu bài làm</button>
        </div>
        <div class="doc-split-grid">
            <div class="doc-pane doc-mobile-hide" id="rev-doc-pane">
                <div class="doc-pane-bar">
                    <div class="doc-pane-tabs">
                        ${docUrl ? `<button type="button" class="doc-tab-btn ${!startWithSol ? 'active' : ''}" id="rev-tab-q">📄 Đề bài gốc</button>` : ''}
                        ${solUrl ? `<button type="button" class="doc-tab-btn ${startWithSol ? 'active' : ''}" id="rev-tab-sol">📖 Đáp án &amp; Giải thích</button>` : ''}
                    </div>
                    <div class="doc-pane-actions">
                        ${(viewSol || viewQ) ? `<a class="doc-link-btn" id="rev-open-full" href="${esc(startWithSol && viewSol ? viewSol : viewQ)}" target="_blank" rel="noopener noreferrer">↗ Mở toàn màn hình</a>` : ''}
                        ${docxUrl ? `<a class="doc-link-btn" href="${esc(docxUrl)}" target="_blank" rel="noopener noreferrer">📄 File Word đáp án (.docx)</a>` : ''}
                    </div>
                </div>
                <div class="doc-iframe-wrap">
                    ${(startWithSol ? solUrl : docUrl)
                        ? `<iframe class="doc-preview-frame" id="rev-frame" src="${esc(startWithSol ? solUrl : docUrl)}" allow="autoplay" title="Xem lại đề và lời giải"></iframe>`
                        : `<div class="review-empty-box">Không tìm thấy đường dẫn PDF xem trước cho bản ghi này.</div>`}
                </div>
            </div>
            <div class="doc-sheet-pane" id="rev-sheet-pane">
                <div class="review-summary-card">
                    <div class="review-summary-title">${titleStr}</div>
                    <div class="review-summary-meta">
                        <div><strong>Thời điểm nộp:</strong> ${esc(rec.name || '')}</div>
                        <div><strong>Thời gian làm bài:</strong> ${Math.floor(durSec / 60)} phút ${durSec % 60} giây</div>
                    </div>
                    <div class="review-badges" id="rev-badges"></div>
                    <div class="review-actions-row">
                        <a class="review-retry-btn" href="${esc(retryUrl)}">🔄 Làm lại đề này</a>
                    </div>
                </div>
                <div id="rev-sections-host"></div>
            </div>
        </div>
    `;

    const docPane = document.getElementById('rev-doc-pane');
    const sheetPane = document.getElementById('rev-sheet-pane');
    examMain.querySelectorAll('.doc-mobile-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            examMain.querySelectorAll('.doc-mobile-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const showDoc = btn.dataset.pane === 'doc';
            docPane?.classList.toggle('doc-mobile-hide', !showDoc);
            sheetPane?.classList.toggle('doc-mobile-hide', showDoc);
        });
    });

    const frame = document.getElementById('rev-frame');
    const tabQ = document.getElementById('rev-tab-q');
    const tabSol = document.getElementById('rev-tab-sol');
    const fullLink = document.getElementById('rev-open-full');
    tabQ?.addEventListener('click', () => {
        tabQ.classList.add('active');
        tabSol?.classList.remove('active');
        if (frame && docUrl) frame.src = docUrl;
        if (fullLink && viewQ) fullLink.href = viewQ;
    });
    tabSol?.addEventListener('click', () => {
        tabSol.classList.add('active');
        tabQ?.classList.remove('active');
        if (frame && solUrl) frame.src = solUrl;
        if (fullLink && viewSol) fullLink.href = viewSol;
    });

    const secHost = document.getElementById('rev-sections-host');
    const badgesEl = document.getElementById('rev-badges');
    let mcqRight = 0, mcqTot = 0, tfRightIdeas = 0, tfTotIdeas = 0, shortRight = 0, shortTot = 0;

    if (!ds) {
        const notice = document.createElement('div');
        notice.className = 'review-legacy-banner';
        notice.innerHTML = '<strong>Lưu ý bản ghi cũ:</strong> Bài thi này được nộp trước đợt nâng cấp lưu chi tiết từng lựa chọn. Hệ thống vẫn mở đầy đủ Đề gốc, Lời giải PDF/DOCX bên trái và bảng đáp án chuẩn bên dưới.';
        secHost.appendChild(notice);

        if (ak) {
            if (Array.isArray(ak.mcq) && ak.mcq.length) {
                const h = document.createElement('div');
                h.className = 'sheet-sec-title';
                h.textContent = `Đáp án Phần I · Trắc nghiệm (${ak.mcq.length} câu)`;
                secHost.appendChild(h);
                const grid = document.createElement('div');
                grid.className = 'review-key-grid';
                ak.mcq.forEach((ans, i) => {
                    const chip = document.createElement('div');
                    chip.className = 'review-key-chip';
                    chip.textContent = `C${i + 1}: ${ans}`;
                    grid.appendChild(chip);
                });
                secHost.appendChild(grid);
            }
            if (Array.isArray(ak.tf) && ak.tf.length) {
                const h = document.createElement('div');
                h.className = 'sheet-sec-title';
                h.textContent = `Đáp án Phần II · Đúng / Sai (${ak.tf.length} câu)`;
                secHost.appendChild(h);
                ak.tf.forEach((sub, qi) => {
                    const c = document.createElement('div');
                    c.className = 'review-key-chip';
                    c.style.marginBottom = '6px';
                    c.style.textAlign = 'left';
                    c.textContent = `Câu ${qi + 1}: ` + (sub || []).map((v, si) => `${'abcd'[si]}) ${v}`).join(' · ');
                    secHost.appendChild(c);
                });
            }
            if (Array.isArray(ak.short) && ak.short.length) {
                const h = document.createElement('div');
                h.className = 'sheet-sec-title';
                h.textContent = `Đáp án Phần III · Trả lời ngắn (${ak.short.length} câu)`;
                secHost.appendChild(h);
                const grid = document.createElement('div');
                grid.className = 'review-key-grid';
                ak.short.forEach((ans, i) => {
                    const chip = document.createElement('div');
                    chip.className = 'review-key-chip';
                    chip.textContent = `C${i + 1}: ${ans}`;
                    grid.appendChild(chip);
                });
                secHost.appendChild(grid);
            }
        }
        badgesEl.innerHTML = `<span class="review-pill score-pill">Điểm: ${pointNum} / 10</span>`;
        return;
    }

    let autoEarned = 0, autoMax = 0;
    const hasEssay = sections.some(s => s.type === 'essay' && (s.items || []).length > 0);

    sections.forEach(sec => {
        const h = document.createElement('div');
        h.className = 'sheet-sec-title';
        h.textContent = sec.title;
        secHost.appendChild(h);

        if (sec.type === 'mcq') {
            const count = sec.count || 0;
            const pts = sec.pointsPerQ || 0.25;
            const hasKey = Array.isArray(ak?.mcq) && ak.mcq.length === count;
            if (hasKey) { autoMax += count * pts; mcqTot += count; }
            for (let i = 0; i < count; i++) {
                const usr = ds.mcq?.[i] ? String(ds.mcq[i]).trim().toUpperCase() : null;
                const corr = hasKey ? String(ak.mcq[i] || '').trim().toUpperCase() : null;
                const ok = Boolean(hasKey && usr && usr === corr);
                if (ok) { mcqRight++; autoEarned += pts; }
                const row = document.createElement('div');
                row.className = 'sheet-mcq-row';
                const statusHtml = hasKey
                    ? (ok
                        ? `<span class="review-q-status ok">✓ Đúng</span>`
                        : (usr ? `<span class="review-q-status bad">✗ Sai · ĐA: ${esc(corr)}</span>` : `<span class="review-q-status miss">Chưa chọn · ĐA: ${esc(corr)}</span>`))
                    : (usr ? `<span class="review-q-status ok">Chọn ${esc(usr)}</span>` : `<span class="review-q-status miss">Chưa chọn</span>`);
                row.innerHTML = `<span class="sheet-q-lbl">Câu ${i + 1}</span>` +
                    ['A', 'B', 'C', 'D'].map(ch => {
                        let cls = 'sheet-bubble';
                        if (hasKey) {
                            if (ch === corr) cls += ' correct';
                            else if (ch === usr) cls += ' wrong';
                        } else if (ch === usr) {
                            cls += ' selected';
                        }
                        return `<button type="button" class="${cls}" disabled>${ch}</button>`;
                    }).join('') + statusHtml;
                secHost.appendChild(row);
            }
        } else if (sec.type === 'tf') {
            const count = sec.count || 0;
            const hasKey = Array.isArray(ak?.tf) && ak.tf.length === count;
            if (hasKey) autoMax += count * 1.0;
            for (let q = 0; q < count; q++) {
                const subKey = hasKey ? (ak.tf[q] || []) : ['Đ', 'Đ', 'Đ', 'Đ'];
                let cntRight = 0;
                const card = document.createElement('div');
                card.className = 'sheet-tf-card';
                const rowsHtml = ['a', 'b', 'c', 'd'].map((ch, si) => {
                    const usrVal = ds.tf?.[q]?.[si] || null;
                    const corrVal = hasKey ? subKey[si] : null;
                    if (hasKey) {
                        tfTotIdeas++;
                        if (usrVal === corrVal) { cntRight++; tfRightIdeas++; }
                    }
                    const dCls = ['sheet-tf-btn'];
                    const sCls = ['sheet-tf-btn'];
                    if (hasKey) {
                        if (corrVal === 'Đ') dCls.push('correct');
                        else if (usrVal === 'Đ') dCls.push('wrong');
                        if (corrVal === 'S') sCls.push('correct');
                        else if (usrVal === 'S') sCls.push('wrong');
                    } else {
                        if (usrVal === 'Đ') dCls.push('selected');
                        if (usrVal === 'S') sCls.push('selected');
                    }
                    return `
                        <div class="sheet-tf-row">
                            <span>Ý ${ch})${hasKey ? ` <small style="color:var(--text-secondary);">(${usrVal === corrVal ? '✓' : `ĐA: ${corrVal}`})</small>` : ''}</span>
                            <span class="sheet-tf-btns">
                                <button type="button" class="${dCls.join(' ')}" disabled>Đúng</button>
                                <button type="button" class="${sCls.join(' ')}" disabled>Sai</button>
                            </span>
                        </div>
                    `;
                }).join('');
                const qScore = hasKey ? (TF_SCORE_MAP[cntRight] || 0) : null;
                if (hasKey) autoEarned += qScore;
                card.innerHTML = `<div style="display:flex;align-items:center;gap:8px;"><span class="sheet-q-lbl">Câu ${q + 1}</span>${hasKey ? `<span class="review-q-status ${cntRight >= 3 ? 'ok' : cntRight === 0 ? 'bad' : 'miss'}">${cntRight}/4 ý · +${qScore}đ</span>` : ''}</div>${rowsHtml}`;
                secHost.appendChild(card);
            }
        } else if (sec.type === 'short') {
            const count = sec.count || 0;
            const pts = sec.pointsPerQ || 0.5;
            const hasKey = Array.isArray(ak?.short) && ak.short.length === count;
            if (hasKey) { autoMax += count * pts; shortTot += count; }
            for (let i = 0; i < count; i++) {
                const usrRaw = String(ds.short?.[i] || '');
                const corRaw = hasKey ? String(ak.short[i] || '') : '';
                const ok = Boolean(hasKey && usrRaw && normNum(usrRaw) === normNum(corRaw));
                if (ok) { shortRight++; autoEarned += pts; }
                const card = document.createElement('div');
                card.className = 'sheet-short-card';
                card.innerHTML = `
                    <div style="display:flex;align-items:center;gap:8px;">
                        <span class="sheet-q-lbl">Câu ${i + 1}</span>
                        ${hasKey ? `<span class="review-q-status ${ok ? 'ok' : (usrRaw ? 'bad' : 'miss')}">${ok ? '✓ Đúng' : `Đáp án: ${esc(corRaw)}`}</span>` : ''}
                    </div>
                    <input type="text" class="sheet-short-input ${hasKey ? (ok ? 'correct' : 'wrong') : ''}" value="${esc(usrRaw)}" readonly placeholder="(Chưa nhập đáp số)">
                `;
                secHost.appendChild(card);
            }
        } else if (sec.type === 'essay') {
            (sec.items || []).forEach((it, idx) => {
                const card = document.createElement('div');
                card.className = 'sheet-essay-card';
                const essText = ds.essay?.[idx] || '';
                const selfVal = ds.selfScores?.[idx] ?? '';
                card.innerHTML = `
                    <div style="display:flex;justify-content:space-between;font-weight:800;font-size:0.86rem;">
                        <span>${esc(it.label)}</span>
                        <span style="color:var(--primary);">${it.points}đ</span>
                    </div>
                    <textarea rows="2" class="sheet-essay-input" readonly placeholder="(Không có ghi chú tự luận)">${esc(essText)}</textarea>
                    <div class="sheet-self-row" data-ess-idx="${idx}" data-max="${it.points}">
                        <span>Điểm tự chấm (tối đa ${it.points}đ):</span>
                        <input type="number" class="sheet-self-input rev-ess-inp" min="0" max="${it.points}" step="0.25" value="${esc(selfVal)}">
                    </div>
                `;
                secHost.appendChild(card);
            });
        }
    });

    if (!hasEssay && autoMax > 0 && Math.abs(autoMax - 10) > 0.01) {
        autoEarned = Math.round((autoEarned / autoMax) * 10 * 100) / 100;
        autoMax = 10;
    } else {
        autoEarned = Math.round(autoEarned * 100) / 100;
    }

    const pills = [`<span class="review-pill score-pill" id="rev-score-pill">Điểm: ${pointNum} / 10</span>`];
    const mC = gr.mcqTotal ? `${gr.mcqCorrect}/${gr.mcqTotal}` : (mcqTot ? `${mcqRight}/${mcqTot}` : '');
    const tC = gr.tfTotalIdeas ? `${gr.tfCorrectIdeas}/${gr.tfTotalIdeas}` : (tfTotIdeas ? `${tfRightIdeas}/${tfTotIdeas}` : '');
    const sC = gr.shortTotal ? `${gr.shortCorrect}/${gr.shortTotal}` : (shortTot ? `${shortRight}/${shortTot}` : '');
    if (mC) pills.push(`<span class="review-pill">Trắc nghiệm: ${mC} câu</span>`);
    if (tC) pills.push(`<span class="review-pill">Đúng/Sai: ${tC} ý</span>`);
    if (sC) pills.push(`<span class="review-pill">Trả lời ngắn: ${sC} câu</span>`);
    badgesEl.innerHTML = pills.join('');

    if (hasEssay) {
        const updateBox = document.createElement('div');
        updateBox.className = 'doc-result-box';
        updateBox.style.marginTop = '10px';
        updateBox.innerHTML = `
            <div class="sheet-self-row">
                <span><strong>Cập nhật điểm tự chấm (0–10):</strong></span>
                <span style="display:inline-flex;gap:6px;align-items:center;">
                    <input type="number" class="sheet-self-input" id="rev-self-total" min="0" max="10" step="0.25" value="${esc(pointNum)}">
                    <button type="button" class="doc-unlock-btn" style="margin-top:0;" id="rev-save-btn">Lưu điểm</button>
                </span>
            </div>
        `;
        secHost.appendChild(updateBox);

        secHost.querySelectorAll('.rev-ess-inp').forEach(inp => {
            inp.addEventListener('input', () => {
                let sumE = 0;
                secHost.querySelectorAll('.rev-ess-inp').forEach(i2 => {
                    const row = i2.closest('.sheet-self-row');
                    const mx = Number(row?.dataset.max || 10);
                    const ei = Number(row?.dataset.essIdx);
                    const v = Number(String(i2.value || '').replace(',', '.'));
                    if (!Number.isNaN(v) && v >= 0) {
                        const cl = Math.min(mx, v);
                        sumE += cl;
                        if (ds.selfScores && !Number.isNaN(ei)) ds.selfScores[ei] = cl;
                    }
                });
                const totInp = document.getElementById('rev-self-total');
                if (totInp) totInp.value = String(Math.min(10, Math.round((autoEarned + sumE) * 100) / 100));
            });
        });

        document.getElementById('rev-save-btn')?.addEventListener('click', () => {
            const val = Number(String(document.getElementById('rev-self-total')?.value || '').replace(',', '.'));
            if (Number.isNaN(val) || val < 0 || val > 10) return;
            const rounded = Math.min(10, Math.round(val * 100) / 100);
            updateExamRecord(historyIdx, { point: rounded, docState: ds });
            if (meta?.id) saveExamProgress(meta.id, rounded);
            const sp = document.getElementById('rev-score-pill');
            if (sp) sp.textContent = `Điểm: ${rounded} / 10`;
            if (pointEl) pointEl.textContent = `Điểm: ${rounded} / 10`;
        });
    }
}

if (!record) {
    if (examMain) {
        examMain.innerHTML = `
            <div class="review-empty-box">
                <h3>Không tìm thấy dữ liệu bài thi</h3>
                <p style="margin:8px 0 16px;color:var(--text-secondary);">Lịch sử làm bài này có thể đã bị xóa hoặc đường dẫn không hợp lệ.</p>
                <a class="review-retry-btn" href="../">← Quay lại danh sách đề</a>
            </div>
        `;
    }
} else {
    const meta = findExamMeta(record);
    if (meta?.docPreviewUrl) {
        window.location.replace(`../contest/index.html?examId=${encodeURIComponent(meta.id)}&scope=${encodeURIComponent(meta.category || record.scope || 'ts10')}&time=${encodeURIComponent(meta.duration || 90)}&mode=doc&review=${encodeURIComponent(historyIdx)}`);
    } else if (record.mode === 'doc' || record.docState || meta?.docPreviewUrl) {
        renderSplitReview(record, meta);
    } else {
        const { name, point, time, part1, part2 } = record;
        document.querySelector('.point').innerHTML = `Điểm: ${point} / 10`;
        document.querySelector('.name-exam').innerHTML = `<strong>Thời điểm nộp bài:</strong> ${esc(name)}`;
        document.querySelector('.time-exam').innerHTML = `<strong>Thời gian làm bài:</strong> ${Math.floor((time || 0) / 60)} phút ${(time || 0) % 60} giây`;
        document.querySelector('.multiple-choice').innerHTML = part1 || '';
        document.querySelector('.constructed-response').innerHTML = part2 || '';
    }
}
