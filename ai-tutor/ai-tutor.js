import { mountThemeSwitcher } from "../scripts/theme-manager.js";
import { mountStreakWidget, recordDailyActivity } from "../scripts/streak-manager.js";
import { formatMathText } from "../scripts/math-formatter.js";

const APP_ID = document.querySelector('meta[name="app-id"]')?.content || "toan9";

const SAMPLES = {
    toan9: [
        "Giải hệ phương trình: 2x + y = 5 và x - 3y = -1 theo phương pháp thế.",
        "Tìm m để đường thẳng y = 2x + m cắt parabol y = x² tại hai điểm phân biệt.",
        "Một hình nón có bán kính đáy r = 3 cm, chiều cao h = 4 cm. Tính diện tích xung quanh và thể tích.",
        "Cho tam giác vuông ABC vuông tại A, đường cao AH. Nêu các hệ thức lượng quan trọng cần nhớ."
    ],
    toan12: [
        "Tìm các khoảng đơn điệu và cực trị của hàm số y = x³ - 3x² + 2.",
        "Tính tích phân xác định từ 0 đến 1 của hàm số f(x) = (2x + 1)·eˣ.",
        "Trong không gian Oxyz, viết phương trình mặt phẳng (P) đi qua A(1; 2; -1) và vuông góc với AB biết B(3; 0; 2).",
        "Giải thích công thức xác suất toàn phần và định lý Bayes bằng ví dụ thực tế."
    ],
    chem12: [
        "Viết phương trình thủy phân ethyl acetate (CH₃COOC₂H₅) trong môi trường NaOH đun nóng và gọi tên sản phẩm.",
        "Vì sao cả glucose và fructose đều tham gia phản ứng tráng bạc với thuốc thử Tollens?",
        "Tính sức điện động chuẩn của pin Galvani tạo bởi cặp Zn²⁺/Zn (E° = -0,763V) và Cu²⁺/Cu (E° = +0,340V).",
        "Giải thích cấu tạo bát diện và màu sắc của phức chất [Cu(NH₃)₄(H₂O)₂]²⁺."
    ]
};

mountThemeSwitcher("#ai-theme-slot");
mountStreakWidget("#ai-streak-slot", APP_ID);

let currentMode = "steps";
let pendingImage = null;
let activeStream = null;

const chatLog = document.getElementById("chat-log");
const statusBadge = document.getElementById("ai-status-badge");
const inputEl = document.getElementById("ai-question-input");
const sendBtn = document.getElementById("ai-send-btn");
const chipsHost = document.getElementById("sample-chips");

const cameraBtn = document.getElementById("ai-camera-btn");
const uploadBtn = document.getElementById("ai-upload-btn");
const fileInput = document.getElementById("ai-file-input");
const cameraFallbackInput = document.getElementById("ai-camera-fallback");
const previewBox = document.getElementById("attach-preview");
const previewThumb = document.getElementById("attach-thumb");
const previewName = document.getElementById("attach-name");
const previewInfo = document.getElementById("attach-info");
const clearAttachBtn = document.getElementById("attach-clear-btn");

const camNotice = document.getElementById("cam-notice");
const camNoticeText = document.getElementById("cam-notice-text");
const camNoticePick = document.getElementById("cam-notice-pick");
const camNoticeClose = document.getElementById("cam-notice-close");

const camModal = document.getElementById("cam-modal");
const camVideo = document.getElementById("cam-video");
const camSnapBtn = document.getElementById("cam-snap-btn");
const camCloseBtn = document.getElementById("cam-close-btn");
const camFallbackBtn = document.getElementById("cam-fallback-btn");

function renderSamples() {
    if (!chipsHost) return;
    chipsHost.innerHTML = "";
    (SAMPLES[APP_ID] || SAMPLES.toan9).forEach((q) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sample-chip";
        btn.textContent = q;
        btn.addEventListener("click", () => {
            inputEl.value = q;
            inputEl.focus();
        });
        chipsHost.appendChild(btn);
    });
}

function escapeHtml(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function findBalancedBraces(str, openIdx) {
    if (str[openIdx] !== "{") return -1;
    let depth = 1;
    let i = openIdx + 1;
    while (i < str.length && depth > 0) {
        if (str[i] === "{") depth++;
        else if (str[i] === "}") depth--;
        i++;
    }
    return depth === 0 ? i - 1 : -1;
}

function replaceLatexMacro2Args(str, macroName, replFn) {
    let out = "";
    let i = 0;
    const token = `\\${macroName}`;
    while (i < str.length) {
        const idx = str.indexOf(token, i);
        if (idx === -1) { out += str.slice(i); break; }
        const afterToken = idx + token.length;
        if (afterToken < str.length && /[a-zA-Z]/.test(str[afterToken])) {
            out += str.slice(i, afterToken);
            i = afterToken;
            continue;
        }
        let pos = afterToken;
        while (pos < str.length && /\s/.test(str[pos])) pos++;
        if (str[pos] === "{") {
            const end1 = findBalancedBraces(str, pos);
            if (end1 !== -1) {
                let pos2 = end1 + 1;
                while (pos2 < str.length && /\s/.test(str[pos2])) pos2++;
                if (str[pos2] === "{") {
                    const end2 = findBalancedBraces(str, pos2);
                    if (end2 !== -1) {
                        out += str.slice(i, idx);
                        out += replFn(str.slice(pos + 1, end1), str.slice(pos2 + 1, end2));
                        i = end2 + 1;
                        continue;
                    }
                }
            }
        }
        out += str.slice(i, afterToken);
        i = afterToken;
    }
    return out;
}

function replaceLatexSqrt(str) {
    let out = "";
    let i = 0;
    while (i < str.length) {
        const idx = str.indexOf("\\sqrt", i);
        if (idx === -1) { out += str.slice(i); break; }
        let pos = idx + 5;
        while (pos < str.length && /\s/.test(str[pos])) pos++;
        let deg = "";
        if (str[pos] === "[") {
            const closeB = str.indexOf("]", pos);
            if (closeB !== -1) {
                deg = str.slice(pos + 1, closeB).trim();
                pos = closeB + 1;
                while (pos < str.length && /\s/.test(str[pos])) pos++;
            }
        }
        if (str[pos] === "{") {
            const end = findBalancedBraces(str, pos);
            if (end !== -1) {
                const inner = replaceLatexSqrt(str.slice(pos + 1, end));
                out += str.slice(i, idx);
                out += deg ? `√[${deg}](${inner})` : `√(${inner})`;
                i = end + 1;
                continue;
            }
        }
        out += str.slice(i, pos);
        i = pos;
    }
    return out;
}

function unwrapLatexCommand(str, cmdName) {
    let out = "";
    let i = 0;
    const token = `\\${cmdName}`;
    while (i < str.length) {
        const idx = str.indexOf(token, i);
        if (idx === -1) { out += str.slice(i); break; }
        let pos = idx + token.length;
        while (pos < str.length && /\s/.test(str[pos])) pos++;
        if (str[pos] === "{") {
            const end = findBalancedBraces(str, pos);
            if (end !== -1) {
                out += str.slice(i, idx) + str.slice(pos + 1, end);
                i = end + 1;
                continue;
            }
        }
        out += str.slice(i, pos);
        i = pos;
    }
    return out;
}

function convertLatexExpr(rawExpr) {
    let s = String(rawExpr || "").trim();
    if (!s) return "";

    s = s.replace(/\\(?:left|right|displaystyle|big|Big|bigg|Bigg)\b/g, "");
    ["text", "mathrm", "mathbf", "textbf", "textit", "operatorname"].forEach(cmd => {
        s = unwrapLatexCommand(s, cmd);
    });

    // Replace common LaTeX operator & symbol macros (use (?![A-Za-z]) instead of \b so _/^ work right after macros like \int_0^4, \Delta_Q)
    const symMap = [
        [/\\int(?![A-Za-z])/g, "∫"],
        [/\\cdot(?![A-Za-z])/g, "·"],
        [/\\times(?![A-Za-z])/g, "×"],
        [/\\div(?![A-Za-z])/g, ":"],
        [/\\pm(?![A-Za-z])/g, "±"],
        [/\\mp(?![A-Za-z])/g, "∓"],
        [/\\leq?(?![A-Za-z])/g, "≤"],
        [/\\geq?(?![A-Za-z])/g, "≥"],
        [/\\neq?(?![A-Za-z])/g, "≠"],
        [/\\approx(?![A-Za-z])/g, "≈"],
        [/\\equiv(?![A-Za-z])/g, "≡"],
        [/\\Rightarrow(?![A-Za-z])/g, "⇒"],
        [/\\Leftarrow(?![A-Za-z])/g, "⇐"],
        [/\\Leftrightarrow(?![A-Za-z])/g, "⇔"],
        [/\\rightarrow(?![A-Za-z])|\\to(?![A-Za-z])/g, "→"],
        [/\\leftarrow(?![A-Za-z])/g, "←"],
        [/\\infty(?![A-Za-z])/g, "∞"],
        [/\\pi(?![A-Za-z])/g, "π"],
        [/\\Delta(?![A-Za-z])/g, "Δ"],
        [/\\alpha(?![A-Za-z])/g, "α"],
        [/\\beta(?![A-Za-z])/g, "β"],
        [/\\gamma(?![A-Za-z])/g, "γ"],
        [/\\delta(?![A-Za-z])/g, "δ"],
        [/\\in(?![A-Za-z])/g, "∈"],
        [/\\notin(?![A-Za-z])/g, "∉"],
        [/\\subset(?![A-Za-z])/g, "⊂"],
        [/\\cup(?![A-Za-z])/g, "∪"],
        [/\\cap(?![A-Za-z])/g, "∩"],
        [/\\emptyset(?![A-Za-z])|\\varnothing(?![A-Za-z])/g, "∅"],
        [/\\forall(?![A-Za-z])/g, "∀"],
        [/\\exists(?![A-Za-z])/g, "∃"],
        [/\\degree(?![A-Za-z])|\^\{\\circ\}|\^\\circ/g, "°"],
        [/\\,|\\;|\\:|\\quad|\\qquad/g, " "],
        [/\\ /g, " "]
    ];
    symMap.forEach(([re, rep]) => { s = s.replace(re, rep); });

    // Replace \sqrt and balanced \frac
    s = replaceLatexSqrt(s);
    const wrapTextInsideMrow = (htmlFrag) => {
        // Parse with HTML template so nested MathML tags (<msqrt><mrow><msup>...) stay intact!
        const tpl = document.createElement("template");
        tpl.innerHTML = htmlFrag;
        let out = "";
        tpl.content.childNodes.forEach((node) => {
            if (node.nodeType === 3) {
                const txt = node.textContent;
                if (txt) out += `<mtext>${escapeHtml(txt)}</mtext>`;
            } else if (node.nodeType === 1) {
                const tag = node.tagName.toLowerCase();
                if (tag === "math") {
                    out += node.innerHTML;
                } else if (tag === "sup" || tag === "sub" || tag === "span" || tag === "strong" || tag === "em" || tag === "code") {
                    const mTag = tag === "sup" ? "msup" : tag === "sub" ? "msub" : "mtext";
                    out += tag === "sup" || tag === "sub"
                        ? `<${mTag}><mrow></mrow><mtext>${escapeHtml(node.textContent)}</mtext></${mTag}>`
                        : `<mtext>${escapeHtml(node.textContent)}</mtext>`;
                } else {
                    out += node.outerHTML;
                }
            }
        });
        return out || "<mtext></mtext>";
    };
    const renderFracPart = (partStr) => {
        const inner = convertLatexExpr(partStr);
        const formatted = formatMathText(inner);
        return wrapTextInsideMrow(formatted);
    };
    s = replaceLatexMacro2Args(s, "frac", (num, den) =>
        `<math xmlns="http://www.w3.org/1998/Math/MathML" class="math-ml"><mfrac><mrow>${renderFracPart(num)}</mrow><mrow>${renderFracPart(den)}</mrow></mfrac></math>`
    );

    return s.replace(/\s{2,}/g, " ").trim();
}

function formatAnswerHtml(raw) {
    let html = escapeHtml(raw || "");

    // Protect escaped currency \$ as placeholder
    html = html.replace(/\\\$/g, "__DOLLAR_SIGN__");

    // 1. Display math blocks: $$...$$ and \[...\]
    html = html.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) =>
        `<div style="text-align:center;margin:8px 0;padding:8px 12px;background:var(--bg-surface-2);border-radius:10px;overflow-x:auto;">${convertLatexExpr(expr)}</div>`
    );
    html = html.replace(/\\\[([\s\S]+?)\\\]/g, (_, expr) =>
        `<div style="text-align:center;margin:8px 0;padding:8px 12px;background:var(--bg-surface-2);border-radius:10px;overflow-x:auto;">${convertLatexExpr(expr)}</div>`
    );

    // 2. Inline math: \(...\) and $...$
    html = html.replace(/\\\(([\s\S]+?)\\\)/g, (_, expr) => convertLatexExpr(expr));
    html = html.replace(/\$([^$\r\n]+?)\$/g, (_, expr) => convertLatexExpr(expr));

    // Restore literal escaped dollars
    html = html.replace(/__DOLLAR_SIGN__/g, "$");

    // 3. Markdown bold / italic / code / line breaks
    html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/(^|[\s(])\*([^*\r\n]+?)\*(?=[\s).,;:!?]|$)/g, "$1<em>$2</em>");
    html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
    html = html.replace(/\n/g, "<br>");
    return formatMathText(html);
}

function appendBubble(role, htmlText, meta = "") {
    if (!chatLog) return null;
    const empty = chatLog.querySelector(".chat-empty");
    if (empty) empty.remove();
    const div = document.createElement("div");
    div.className = `msg-bubble ${role}`;
    div.innerHTML = `
        <div class="msg-head">
            <span>${role === "user" ? "👩‍🎓 Học sinh" : "🤖 Gia sư AI"}</span>
            ${meta ? `<small>${escapeHtml(meta)}</small>` : ""}
        </div>
        <div class="msg-body">${htmlText}</div>
    `;
    chatLog.appendChild(div);
    chatLog.scrollTop = chatLog.scrollHeight;
    return div;
}

async function checkAiStatus() {
    if (!statusBadge) return;
    try {
        const res = await fetch("/api/status");
        if (!res.ok) throw new Error("offline");
        const data = await res.json();
        if (data.aiEnabled) {
            statusBadge.textContent = "🟢 Gia sư AI sẵn sàng";
            statusBadge.className = "ai-status ok";
        } else {
            statusBadge.textContent = "🟡 Gia sư AI đang bảo trì";
            statusBadge.className = "ai-status warn";
        }
    } catch {
        statusBadge.textContent = "⚪ Tạm thời chưa kết nối được AI";
        statusBadge.className = "ai-status warn";
    }
}

function showCamNotice(msg) {
    if (!camNotice || !camNoticeText) return;
    camNoticeText.textContent = msg;
    camNotice.classList.add("show");
}

function hideCamNotice() {
    camNotice?.classList.remove("show");
}

function clearPendingImage() {
    pendingImage = null;
    if (fileInput) fileInput.value = "";
    if (cameraFallbackInput) cameraFallbackInput.value = "";
    if (previewThumb) previewThumb.removeAttribute("src");
    previewBox?.classList.remove("show");
}

function compressCanvasSource(source, width, height, label) {
    const maxSide = 1400;
    const scale = Math.min(1, maxSide / Math.max(width || 1, height || 1));
    const targetW = Math.max(1, Math.round(width * scale));
    const targetH = Math.max(1, Math.round(height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(source, 0, 0, targetW, targetH);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.84);
    const base64 = dataUrl.split(",")[1] || "";
    const approxKb = Math.max(1, Math.round((base64.length * 3) / 4 / 1024));
    pendingImage = {
        base64,
        mimeType: "image/jpeg",
        dataUrl,
        name: label || "Ảnh đề bài",
        kb: approxKb,
        width: targetW,
        height: targetH
    };
    if (previewThumb) previewThumb.src = dataUrl;
    if (previewName) previewName.textContent = pendingImage.name;
    if (previewInfo) previewInfo.textContent = `${targetW}×${targetH} px • ~${approxKb} KB (JPEG đã nén)`;
    previewBox?.classList.add("show");
    hideCamNotice();
}

function attachImageBlob(blob, label) {
    if (!blob || !blob.type?.startsWith("image/")) {
        showCamNotice("Tệp đã chọn không phải là hình ảnh hợp lệ (PNG, JPG, WEBP).");
        return;
    }
    const reader = new FileReader();
    reader.onload = () => {
        const img = new Image();
        img.onload = () => compressCanvasSource(img, img.naturalWidth || img.width, img.naturalHeight || img.height, label || blob.name || "Ảnh đề bài");
        img.onerror = () => showCamNotice("Không thể đọc ảnh này. Vui lòng thử ảnh JPEG/PNG khác.");
        img.src = String(reader.result || "");
    };
    reader.readAsDataURL(blob);
}

function stopCameraModal() {
    if (activeStream) {
        activeStream.getTracks().forEach((t) => t.stop());
        activeStream = null;
    }
    if (camVideo) camVideo.srcObject = null;
    camModal?.classList.remove("open");
    camModal?.setAttribute("aria-hidden", "true");
}

async function openCameraCapture() {
    hideCamNotice();
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function") {
        if (window.matchMedia?.("(pointer: coarse)")?.matches && cameraFallbackInput) {
            cameraFallbackInput.click();
        } else {
            showCamNotice("Trình duyệt chưa hỗ trợ mở camera trực tiếp tại đây. Bạn có thể chọn ảnh từ máy hoặc dán Ctrl+V.");
        }
        return;
    }
    try {
        activeStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } },
            audio: false
        });
        if (camVideo) {
            camVideo.srcObject = activeStream;
            await camVideo.play().catch(() => {});
        }
        camModal?.classList.add("open");
        camModal?.setAttribute("aria-hidden", "false");
    } catch {
        stopCameraModal();
        if (window.matchMedia?.("(pointer: coarse)")?.matches && cameraFallbackInput) {
            cameraFallbackInput.click();
        } else {
            showCamNotice("Không truy cập được camera (hoặc bị chặn quyền). Hãy chọn ảnh đề bài có sẵn hoặc dán Ctrl+V.");
        }
    }
}

async function askTutor() {
    const question = (inputEl?.value || "").trim();
    const attached = pendingImage ? { ...pendingImage } : null;
    if (!question && !attached) {
        inputEl?.focus();
        return;
    }

    const imgHtml = attached
        ? `<img class="msg-img" src="${attached.dataUrl}" alt="${escapeHtml(attached.name)}">`
        : "";
    const textHtml = question
        ? formatAnswerHtml(question)
        : "<em>(Giải bài tập từ ảnh đề bài đính kèm)</em>";

    appendBubble("user", `${imgHtml}${textHtml}`, attached ? "📷 Đính kèm ảnh" : "");
    inputEl.value = "";
    clearPendingImage();
    sendBtn.disabled = true;
    sendBtn.textContent = "Đang suy nghĩ...";

    const loadingBubble = appendBubble(
        "ai",
        attached
            ? "<em>Đang đọc đề bài từ ảnh và tổng hợp lời giải...</em>"
            : "<em>Đang phân tích bài toán và tổng hợp lời giải...</em>"
    );

    try {
        const res = await fetch("/api/ai/ask", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                question,
                mode: currentMode,
                subject: APP_ID,
                imageBase64: attached ? attached.base64 : "",
                imageMimeType: attached ? attached.mimeType : ""
            })
        });
        const data = await res.json().catch(() => ({}));
        if (loadingBubble) loadingBubble.remove();

        if (!res.ok) {
            appendBubble(
                "ai",
                `<div style="color:var(--danger);font-weight:700;">⚠️ ${escapeHtml(data.error || "Gia sư AI đang bận, vui lòng thử lại sau.")}</div>
                 <div style="margin-top:6px;font-size:0.86rem;">Hệ thống chưa thể xử lý câu hỏi lúc này. Bạn hãy thử gửi lại sau ít phút nhé!</div>`
            );
        } else {
            appendBubble("ai", formatAnswerHtml(data.answer), data.model || "Gemini");
            recordDailyActivity(APP_ID, { xp: 15, source: 'ai' });
            mountStreakWidget("#ai-streak-slot", APP_ID);
        }
    } catch {
        if (loadingBubble) loadingBubble.remove();
        appendBubble(
            "ai",
            `<div style="color:var(--danger);font-weight:700;">⚠️ Không kết nối được tới dịch vụ Gia sư AI.</div>
             <div style="margin-top:6px;font-size:0.86rem;">Vui lòng kiểm tra lại kết nối mạng và thử hỏi lại sau giây lát.</div>`
        );
    } finally {
        sendBtn.disabled = false;
        sendBtn.textContent = "Hỏi Gia sư AI →";
    }
}

document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        currentMode = btn.dataset.mode || "steps";
        document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b === btn));
    });
});

sendBtn?.addEventListener("click", askTutor);
inputEl?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        askTutor();
    }
});

uploadBtn?.addEventListener("click", () => fileInput?.click());
cameraBtn?.addEventListener("click", openCameraCapture);
clearAttachBtn?.addEventListener("click", clearPendingImage);
camNoticeClose?.addEventListener("click", hideCamNotice);
camNoticePick?.addEventListener("click", () => {
    hideCamNotice();
    cameraFallbackInput?.click();
});
camCloseBtn?.addEventListener("click", stopCameraModal);
camFallbackBtn?.addEventListener("click", () => {
    stopCameraModal();
    fileInput?.click();
});
camSnapBtn?.addEventListener("click", () => {
    if (!camVideo || !camVideo.videoWidth) return;
    compressCanvasSource(camVideo, camVideo.videoWidth, camVideo.videoHeight, "Ảnh chụp từ camera");
    stopCameraModal();
});
camModal?.addEventListener("click", (e) => {
    if (e.target === camModal) stopCameraModal();
});

fileInput?.addEventListener("change", () => {
    const f = fileInput.files?.[0];
    if (f) attachImageBlob(f, f.name);
});
cameraFallbackInput?.addEventListener("change", () => {
    const f = cameraFallbackInput.files?.[0];
    if (f) attachImageBlob(f, f.name || "Ảnh chụp đề bài");
});

document.addEventListener("paste", (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
        if (item.type && item.type.startsWith("image/")) {
            const blob = item.getAsFile();
            if (blob) {
                e.preventDefault();
                attachImageBlob(blob, "Ảnh dán từ clipboard");
                break;
            }
        }
    }
});

// Prefill from ?q=... when navigated from a lesson
const preQ = new URLSearchParams(window.location.search).get("q");
if (preQ && inputEl) {
    inputEl.value = preQ;
}

renderSamples();
checkAiStatus();
