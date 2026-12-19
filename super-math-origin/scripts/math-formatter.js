// SuperApp — Bộ Phân Giải & Định Dạng Toán/Hóa Chuẩn Sách Giáo Khoa (MathML + OLM Typography)
// Chuyển đổi phân số, dấu căn bao trùm biểu thức (√(...), √[...], ∛(...)), tích phân cận, vectơ, chỉ số dưới & hệ phương trình ngoặc nhọn { 100% offline

const M_NS = 'xmlns="http://www.w3.org/1998/Math/MathML"';
const SUB_CHARS = '₀₁₂₃₄₅₆₇₈₉₋₊ᵢⱼₙₐₑₒₓ';
const SUP_CHARS = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣʸ';
const SUB_MAP = {
    '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4',
    '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9',
    '₋': '-', '₊': '+', 'ᵢ': 'i', 'ⱼ': 'j', 'ₙ': 'n',
    'ₐ': 'a', 'ₑ': 'e', 'ₒ': 'o', 'ₓ': 'x'
};
const SUP_MAP = {
    '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
    '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
    '⁻': '-', '⁺': '+', 'ⁿ': 'n', 'ˣ': 'x', 'ʸ': 'y'
};

const SUB_RE = new RegExp(`[${SUB_CHARS}]`, 'g');
const SUP_RE = new RegExp(`[${SUP_CHARS}]`, 'g');
const VEC_RE = new RegExp(
    `([A-Z](?:['${SUB_CHARS}])?[A-Z](?:['${SUB_CHARS}])?|[A-Za-z](?:_[A-Za-z0-9À-ỹĐđ]+|[${SUB_CHARS}]+)|[A-Za-z0])\\u20D7+`,
    'g'
);

function _normalizeSubChars(s) {
    return String(s || '').replace(SUB_RE, ch => SUB_MAP[ch] || ch);
}

function _normalizeSupChars(s) {
    return String(s || '').replace(SUP_RE, ch => SUP_MAP[ch] || ch);
}

function _toMathToken(raw) {
    const clean = String(raw || '').trim();
    if (!clean) return '<mtext></mtext>';
    if (clean.includes('/')) {
        const [n, d] = clean.split('/');
        return `<mfrac>${_toMathToken(n)}${_toMathToken(d)}</mfrac>`;
    }
    if (/^-?\d+([.,]\d+)?$/.test(clean)) return `<mn>${clean}</mn>`;
    if (/^[A-Za-zπΔΩα-ωΑ-Ω]$/.test(clean)) return `<mi>${clean}</mi>`;
    return `<mtext>${clean}</mtext>`;
}

function _renderVectorBody(vRaw) {
    const v = String(vRaw || '');
    // Two uppercase points with optional primes/subscripts, e.g. AB, AA', A'C, B'D', M₁M₂
    const twoPt = v.match(new RegExp(`^([A-Z])(['${SUB_CHARS}]*)([A-Z])(['${SUB_CHARS}]*)$`));
    if (twoPt) {
        const mkPt = (ch, mod) => {
            if (!mod) return `<mi>${ch}</mi>`;
            const normSub = _normalizeSubChars(mod.replace(/'/g, ''));
            let base = mod.includes("'") ? `<msup><mi>${ch}</mi><mo>′</mo></msup>` : `<mi>${ch}</mi>`;
            if (normSub) base = `<msub>${base}<mn>${normSub}</mn></msub>`;
            return base;
        };
        return `<mrow>${mkPt(twoPt[1], twoPt[2])}${mkPt(twoPt[3], twoPt[4])}</mrow>`;
    }
    // Single base with subscript n_P, n₁, u₁, u₂
    const subMatch = v.match(new RegExp(`^([A-Za-z])(?:_([A-Za-z0-9À-ỹĐđ]+)|([${SUB_CHARS}]+))$`));
    if (subMatch) {
        const base = subMatch[1];
        const sub = subMatch[2] || _normalizeSubChars(subMatch[3]);
        return `<msub><mi>${base}</mi>${/^\d+$/.test(sub) ? `<mn>${sub}</mn>` : `<mi>${sub}</mi>`}</msub>`;
    }
    if (v === '0') return '<mn>0</mn>';
    return `<mi>${v}</mi>`;
}

function _preprocessForMathML(expr) {
    let s = String(expr || '').trim();
    s = s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    s = s.replace(/<sup>([\s\S]*?)<\/sup>/gi, (_, inner) => `^{${inner}}`);
    s = s.replace(/<sub>([\s\S]*?)<\/sub>/gi, (_, inner) => `_{${inner}}`);
    s = s.replace(/<(?!\/?(?:mfrac|mrow|mtext|msup|msub|msubsup|msqrt|mroot|mover|mn|mi|mo)\b)[^>]+>/g, '');
    // Normalize Unicode subscripts/superscripts into explicit _{...} / ^{...} EXCEPT before \u20D7 (vector handles its own)
    s = s.replace(new RegExp(`([${SUB_CHARS}]+)(?!\\u20D7)`, 'g'), (_, m) => `_{${_normalizeSubChars(m)}}`);
    s = s.replace(new RegExp(`([${SUP_CHARS}]+)`, 'g'), (_, m) => `^{${_normalizeSupChars(m)}}`);
    return s;
}

function _findMatchingParen(str, openIdx, openCh, closeCh) {
    let depth = 1;
    let j = openIdx + 1;
    while (j < str.length && depth > 0) {
        if (str[j] === openCh) depth++;
        else if (str[j] === closeCh) depth--;
        j++;
    }
    return depth === 0 ? j - 1 : -1;
}

function _parseSubOrSupGroup(str, startIdx) {
    if (startIdx >= str.length) return null;
    if (str[startIdx] === '{') {
        const closeIdx = _findMatchingParen(str, startIdx, '{', '}');
        if (closeIdx !== -1) {
            return { raw: str.slice(startIdx + 1, closeIdx), nextIdx: closeIdx + 1 };
        }
    }
    if (str[startIdx] === '(') {
        const closeIdx = _findMatchingParen(str, startIdx, '(', ')');
        if (closeIdx !== -1) {
            return { raw: str.slice(startIdx, closeIdx + 1), nextIdx: closeIdx + 1 };
        }
    }
    const m = str.slice(startIdx).match(/^([A-Za-z0-9À-ỹĐđ]+)/);
    if (m) return { raw: m[1], nextIdx: startIdx + m[1].length };
    return null;
}

function _parseMathMLNodes(input) {
    const s = String(input || '').trim();
    if (!s) return '';
    let out = '';
    let i = 0;

    while (i < s.length) {
        const ch = s[i];
        if (/\s/.test(ch)) {
            i++;
            continue;
        }

        let atom = null;

        // Nested square/cube roots inside MathML
        if (ch === '√' || ch === '∛') {
            const isCube = ch === '∛';
            let inner = null;
            if (s[i + 1] === '(') {
                const close = _findMatchingParen(s, i + 1, '(', ')');
                if (close !== -1) {
                    inner = s.slice(i + 2, close);
                    i = close + 1;
                }
            } else if (!isCube && s[i + 1] === '[') {
                const close = _findMatchingParen(s, i + 1, '[', ']');
                if (close !== -1) {
                    inner = s.slice(i + 2, close);
                    i = close + 1;
                }
            } else {
                const tok = s.slice(i + 1).match(/^([A-Za-z0-9Δπ]+(?:_\{[^}]+\}|\^\{[^}]+\})*)/);
                if (tok) {
                    inner = tok[1];
                    i += 1 + tok[1].length;
                }
            }
            if (inner !== null) {
                const body = `<mrow>${_parseMathMLNodes(inner)}</mrow>`;
                out += isCube ? `<mroot>${body}<mn>3</mn></mroot>` : `<msqrt>${body}</msqrt>`;
                continue;
            }
        }

        // Vector with combining arrow U+20D7
        const vecSlice = s.slice(i);
        const vecM = vecSlice.match(new RegExp(`^(${VEC_RE.source.slice(0, -1)})`));
        if (vecM) {
            atom = `<mover accent="true">${_renderVectorBody(vecM[1])}<mo stretchy="true">→</mo></mover>`;
            i += vecM[0].length;
        } else if (ch === '(' || ch === '[') {
            const closeCh = ch === '(' ? ')' : ']';
            const closeIdx = _findMatchingParen(s, i, ch, closeCh);
            if (closeIdx !== -1) {
                const inner = s.slice(i + 1, closeIdx);
                atom = `<mrow><mo>${ch}</mo>${_parseMathMLNodes(inner)}<mo>${closeCh}</mo></mrow>`;
                i = closeIdx + 1;
            }
        }

        if (!atom) {
            const numM = s.slice(i).match(/^\d+(?:[.,]\d+)?/);
            if (numM) {
                atom = `<mn>${numM[0]}</mn>`;
                i += numM[0].length;
            }
        }

        if (!atom) {
            const fnM = s.slice(i).match(/^(sin|cos|tan|cot|log|ln)\b/);
            if (fnM) {
                atom = `<mi>${fnM[1]}</mi>`;
                i += fnM[1].length;
            } else {
                const viM = s.slice(i).match(/^(?:[A-Za-z]*[À-ỹĐđ][A-Za-zÀ-ỹĐđ]*)/);
                if (viM) {
                    atom = `<mtext>${viM[0]}</mtext>`;
                    i += viM[0].length;
                }
            }
        }

        if (!atom && /[A-Za-zπΔΩℝℕℤα-ωΑ-Ω]/.test(ch)) {
            atom = `<mi>${ch}</mi>`;
            i++;
            if (s[i] === "'") {
                atom = `<msup>${atom}<mo>′</mo></msup>`;
                i++;
            }
        }

        if (atom) {
            let subRaw = null;
            let supRaw = null;
            if (s[i] === '_') {
                const parsed = _parseSubOrSupGroup(s, i + 1);
                if (parsed) {
                    subRaw = parsed.raw;
                    i = parsed.nextIdx;
                }
            }
            if (s[i] === '^') {
                const parsed = _parseSubOrSupGroup(s, i + 1);
                if (parsed) {
                    supRaw = parsed.raw;
                    i = parsed.nextIdx;
                }
            }
            // Handle edge case where ^ appears before _
            if (subRaw === null && s[i] === '_') {
                const parsed = _parseSubOrSupGroup(s, i + 1);
                if (parsed) {
                    subRaw = parsed.raw;
                    i = parsed.nextIdx;
                }
            }

            const wrapScript = (raw) => {
                const clean = String(raw || '').trim();
                if (/^\d+$/.test(clean)) return `<mn>${clean}</mn>`;
                if (/^[A-Za-zπΔΩα-ω]$/.test(clean)) return `<mi>${clean}</mi>`;
                return `<mrow>${_parseMathMLNodes(clean)}</mrow>`;
            };

            if (subRaw !== null && supRaw !== null) {
                out += `<msubsup>${atom}${wrapScript(subRaw)}${wrapScript(supRaw)}</msubsup>`;
            } else if (subRaw !== null) {
                out += `<msub>${atom}${wrapScript(subRaw)}</msub>`;
            } else if (supRaw !== null) {
                out += `<msup>${atom}${wrapScript(supRaw)}</msup>`;
            } else {
                out += atom;
            }
            continue;
        }

        // Fractions or operators
        if (ch === '-' || ch === '−') {
            out += '<mo>−</mo>';
            i++;
        } else if (ch === '*') {
            out += '<mo>·</mo>';
            i++;
        } else if (ch === '.' && (i === 0 || !/\d/.test(s[i - 1]) || !/\d/.test(s[i + 1] || ''))) {
            out += '<mo>·</mo>';
            i++;
        } else if (ch === '<') {
            out += '<mo>&lt;</mo>';
            i++;
        } else if (ch === '>') {
            out += '<mo>&gt;</mo>';
            i++;
        } else if (/^[+·×=≤≥≠∈±,|;:!]$/.test(ch)) {
            out += `<mo>${ch}</mo>`;
            i++;
        } else if (ch === '/') {
            out += '<mo>/</mo>';
            i++;
        } else {
            out += `<mtext>${ch}</mtext>`;
            i++;
        }
    }
    return out;
}

function _exprToMathML(expr) {
    const pre = _preprocessForMathML(expr);
    // Split top-level simple fraction if equation has no = or split each side of = around a/b
    const renderTerm = (term) => {
        const t = term.trim();
        // Match standalone fraction a/b or (a)/(b)
        const fracM = t.match(/^(-?)\s*(?:\(([^()]+)\)|([A-Za-z0-9_{}^Δπ]+))\s*\/\s*(?:\(([^()]+)\)|([A-Za-z0-9_{}^Δπ]+))$/);
        if (fracM) {
            const sign = fracM[1] ? '<mo>−</mo>' : '';
            const num = _parseMathMLNodes(fracM[2] || fracM[3]);
            const den = _parseMathMLNodes(fracM[4] || fracM[5]);
            return `${sign}<mfrac><mrow>${num}</mrow><mrow>${den}</mrow></mfrac>`;
        }
        return _parseMathMLNodes(t);
    };

    const fracMatch = pre.match(/^(.*?)(\(([^()]+)\)\/\(([^()]+)\)|([A-Za-z0-9_{}^Δπ]+)\/([A-Za-z0-9_{}^Δπ]+))(.*)$/);
    if (fracMatch) {
        const prefix = fracMatch[1] ? _parseMathMLNodes(fracMatch[1]) : '';
        const num = _parseMathMLNodes(fracMatch[3] || fracMatch[5]);
        const den = _parseMathMLNodes(fracMatch[4] || fracMatch[6]);
        const suffix = fracMatch[7] ? renderTerm(fracMatch[7]) : '';
        return `${prefix}<mfrac><mrow>${num}</mrow><mrow>${den}</mrow></mfrac>${suffix}`;
    }
    return _parseMathMLNodes(pre);
}

function _renderRadicandHtml(expr) {
    return `<mrow>${_exprToMathML(expr)}</mrow>`;
}

function _replaceBalancedRoots(segment) {
    let out = '';
    let i = 0;
    while (i < segment.length) {
        // 1. Nth root: √[3](...) or sqrt[3](...)
        const nthMatch = segment.slice(i).match(/^(?:√|sqrt)\[(\d+)\]\(/i);
        if (nthMatch) {
            const deg = nthMatch[1];
            const start = i + nthMatch[0].length;
            const close = _findMatchingParen(segment, start - 1, '(', ')');
            if (close !== -1) {
                const inner = segment.slice(start, close);
                out += `<math ${M_NS} class="math-ml"><mroot>${_renderRadicandHtml(inner)}<mn>${deg}</mn></mroot></math>`;
                i = close + 1;
                continue;
            }
        }

        // 2. Cube root: ∛(...)
        if (segment[i] === '∛' && segment[i + 1] === '(') {
            const start = i + 2;
            const close = _findMatchingParen(segment, i + 1, '(', ')');
            if (close !== -1) {
                const inner = segment.slice(start, close);
                out += `<math ${M_NS} class="math-ml"><mroot>${_renderRadicandHtml(inner)}<mn>3</mn></mroot></math>`;
                i = close + 1;
                continue;
            }
        }
        if (segment[i] === '∛') {
            const cubeTok = segment.slice(i + 1).match(/^([A-Za-z0-9Δπ²³₁₂₃]+)/);
            if (cubeTok) {
                out += `<math ${M_NS} class="math-ml"><mroot>${_renderRadicandHtml(cubeTok[1])}<mn>3</mn></mroot></math>`;
                i += 1 + cubeTok[1].length;
                continue;
            }
        }

        // 3. Square root with parens: √(...) or sqrt(...)
        const sqMatch = segment.slice(i).match(/^(?:√|sqrt)\(/i);
        if (sqMatch) {
            const start = i + sqMatch[0].length;
            const close = _findMatchingParen(segment, start - 1, '(', ')');
            if (close !== -1) {
                const inner = segment.slice(start, close);
                out += `<math ${M_NS} class="math-ml"><msqrt>${_renderRadicandHtml(inner)}</msqrt></math>`;
                i = close + 1;
                continue;
            }
        }

        // 4. Square root with square brackets: √[...] or sqrt[...], e.g. √[(x_B−x_A)² + ...]
        const sqBrMatch = segment.slice(i).match(/^(?:√|sqrt)\[/i);
        if (sqBrMatch) {
            const start = i + sqBrMatch[0].length;
            const close = _findMatchingParen(segment, start - 1, '[', ']');
            if (close !== -1) {
                const inner = segment.slice(start, close);
                out += `<math ${M_NS} class="math-ml"><msqrt>${_renderRadicandHtml(inner)}</msqrt></math>`;
                i = close + 1;
                continue;
            }
        }

        out += segment[i];
        i++;
    }

    // Simple single-token square root: √2, √3, √x, √45
    out = out.replace(/√([A-Za-z0-9Δπ²³₁₂₃]+)/g, (_, v) =>
        `<math ${M_NS} class="math-ml"><msqrt>${_renderRadicandHtml(v)}</msqrt></math>`
    );
    return out;
}

export function renderMathSystem(lines, brace = '{') {
    const cleanLines = (lines || []).map(l => String(l || '').trim()).filter(Boolean);
    if (!cleanLines.length) return '';
    const rowsHtml = cleanLines
        .map(line => `<mtr><mtd>${_exprToMathML(line)}</mtd></mtr>`)
        .join('');
    return `<math ${M_NS} class="math-ml math-system"><mrow><mo stretchy="true" fence="true" symmetric="true" minsize="2.2em">${brace}</mo><mtable columnalign="left">${rowsHtml}</mtable></mrow></math>`;
}

function _formatPlainMathSegment(part) {
    let s = _replaceBalancedRoots(part);

    // 1. Vector arrows: \vec{u} and u⃗, ku⃗, xi⃗, AB⃗, AA'⃗, M₁M₂⃗, u₁⃗, n_P⃗, 0⃗
    s = s.replace(/\\vec\{([A-Za-z0-9'₀₁₂₃₄₅₆₇₈₉_]+)\}/g, (_, v) =>
        `<math ${M_NS} class="math-ml math-vec"><mover accent="true">${_renderVectorBody(v)}<mo stretchy="true">→</mo></mover></math>`
    );
    s = s.replace(VEC_RE, (_, v) =>
        `<math ${M_NS} class="math-ml math-vec"><mover accent="true">${_renderVectorBody(v)}<mo stretchy="true">→</mo></mover></math>`
    );

    // 2. Definite integrals: mixed ASCII/Unicode ∫_a^b, ∫_{-1}^2, ∫₀^(π/2), ∫₀^4, ∫₀⁴
    s = s.replace(/∫(?:_\{([^}]+)\}|_\(([^)]+)\)|_([^\s^_{}()]+)|([₀₁₂₃₄₅₆₇₈₉₋₊ᵢⱼₙ]+))\^(?:\{([^}]+)\}|\(([^)]+)\)|([A-Za-z0-9π∞+\-−]+))/g, (_, a1, a2, a3, a4, b1, b2, b3) => {
        const a = a1 || a2 || a3 || a4 || '';
        const b = b1 || b2 || b3 || '';
        return `<math ${M_NS} class="math-ml math-int"><msubsup><mo>∫</mo>${_toMathToken(_normalizeSubChars(a))}${_toMathToken(_normalizeSupChars(b))}</msubsup></math>`;
    });
    s = s.replace(/∫([₀₁₂₃₄₅₆₇₈₉₋₊ᵢⱼₙ]+)([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿ]+)/g, (_, a, b) =>
        `<math ${M_NS} class="math-ml math-int"><msubsup><mo>∫</mo>${_toMathToken(_normalizeSubChars(a))}${_toMathToken(_normalizeSupChars(b))}</msubsup></math>`
    );

    // 2b. Evaluation bracket bounds: [2x³]₀^3 or [F(x)]₀^(π/2)
    s = s.replace(/\]([₀₁₂₃₄₅₆₇₈₉₋₊ᵢⱼₙ]+)\^(?:\{([^}]+)\}|\(([^)]+)\)|([A-Za-z0-9π∞+\-−]+))/g, (_, a, b1, b2, b3) =>
        `<math ${M_NS} class="math-ml math-eval"><msubsup><mo>]</mo>${_toMathToken(_normalizeSubChars(a))}${_toMathToken(_normalizeSupChars(b1 || b2 || b3))}</msubsup></math>`
    );

    // 3. Combinations & Permutations: C_n^k, A_n^k
    s = s.replace(/\b([CA])_\{?([A-Za-z0-9]+)\}?\^\{?([A-Za-z0-9]+)\}?/g, (_, sym, sub, sup) =>
        `<math ${M_NS} class="math-ml"><msubsup><mi>${sym}</mi>${_toMathToken(sub)}${_toMathToken(sup)}</msubsup></math>`
    );

    // 4. Subscripts with underscore: Δ_Q, Q_1, Q_3, y_CĐ, y_CT, S_đáy, V_nón, x_0, x_A, x_B
    s = s.replace(/([A-Za-zΔΣΠΩα-ωΑ-Ω]+)_\{([A-Za-z0-9À-ỹĐđ,]+)\}/g, (_, base, sub) =>
        `<math ${M_NS} class="math-ml"><msub>${_toMathToken(base)}${_toMathToken(sub)}</msub></math>`
    );
    s = s.replace(/([A-Za-zΔΣΠΩα-ωΑ-Ω]+)_([A-Za-z0-9À-ỹĐđ]{1,6})(?=[\s,;:.=+\-−/*)<>²³]|$)/g, (_, base, sub) =>
        `<math ${M_NS} class="math-ml"><msub>${_toMathToken(base)}${_toMathToken(sub)}</msub></math>`
    );

    // 5. Remaining caret superscripts: e^{2x}, x^{n+1}, e^3ˣ, (x-1)^2, 9x^2
    s = s.replace(/([A-Za-z0-9π)\]])\^\{([^}]+)\}/g, (_, b, p) => `${b}<sup>${_normalizeSupChars(p)}</sup>`);
    s = s.replace(/([A-Za-z0-9π)\]])\^(-?[0-9A-Za-z⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˣʸ]+)(?![A-Za-z0-9_])/g, (_, b, p) => `${b}<sup>${_normalizeSupChars(p)}</sup>`);

    // 6. Standardize spaced minus
    s = s.replace(/ - /g, ' − ');
    return s;
}

/**
 * Định dạng chuỗi văn bản toán/hóa thành HTML + MathML chuẩn SGK & OLM.vn
 * @param {string} rawText Chuỗi văn bản thô
 * @returns {string} Chuỗi HTML đã được định dạng
 */
export function formatMathText(rawText) {
    if (rawText === undefined || rawText === null) return '';
    let text = String(rawText);

    // Huy hiệu nguồn SGK/Sở
    text = text.replace(
        /\[(SGK [^\]]+|Đề [^\]]+|Sở [^\]]+|Chuyên [^\]]+|Bộ [^\]]+)\]/g,
        '<span class="badge-source">📚 $1</span>'
    );

    // Hệ phương trình / đường thẳng tham số ({{SYS: eq1 ;; eq2 [;; eq3]}}) & hoặc ({{OR: eq1 ;; eq2}})
    text = text.replace(/\{\{(SYS|OR):([\s\S]*?)\}\}/g, (_, kind, inner) => {
        const brace = kind === 'OR' ? '[' : '{';
        const lines = inner.split(/\s*(?:;;|<br\s*\/?>|\n)\s*/i).filter(Boolean);
        return renderMathSystem(lines, brace);
    });

    // Chỉ xử lý phần ngoài các thẻ <math> / <...> đã có
    const parts = text.split(/(<math[\s\S]*?<\/math>|<[^>]+>)/gi);
    text = parts.map((part) => {
        if (!part || part.startsWith('<')) return part;
        return _formatPlainMathSegment(part);
    }).join('');

    // Phân số dạng ngoặc hoặc a/b (ngoài thẻ HTML/MathML)
    const fracParts = text.split(/(<math[\s\S]*?<\/math>|<[^>]+>)/gi);
    text = fracParts.map((part) => {
        if (!part || part.startsWith('<')) return part;
        let s = part;
        s = s.replace(
            /\(([^()]+)\)\/\(([^()]+)\)/g,
            '<span class="frac"><span>$1</span><span>$2</span></span>'
        );
        s = s.replace(
            /\(([^()]+)\)\/([a-zA-Z0-9²³⁺⁻π]+)/g,
            '<span class="frac"><span>$1</span><span>$2</span></span>'
        );
        s = s.replace(
            /(?<=[(\s=+\-−*]|^)([a-zA-Z0-9²³⁺⁻π]+)\/\(([^()]+)\)/g,
            '<span class="frac"><span>$1</span><span>$2</span></span>'
        );
        s = s.replace(
            /(?<=[(\s=+\-−*]|^)([a-zA-Z0-9²³⁺⁻π]+)\/([a-zA-Z0-9²³⁺⁻π]+)(?=[\s)+−\-.,;:]|$)/g,
            (match, num, den) => {
                if (/^\d{4}$/.test(num) && /^\d{4}$/.test(den)) return match;
                // Keep chemical redox couples / reagent pairs (e.g., Zn²⁺/Zn, Fe³⁺/Fe²⁺, AgNO₃/NH₃) inline
                if (/[⁺⁻]/.test(num) || /[⁺⁻]/.test(den)) return match;
                return `<span class="frac"><span>${num}</span><span>${den}</span></span>`;
            }
        );
        return s;
    }).join('');

    return text;
}

/**
 * Xóa bỏ các thẻ HTML để so sánh văn bản thuần túy khi chấm điểm
 * @param {string} html Chuỗi HTML
 * @returns {string} Chuỗi văn bản thuần túy được chuẩn hóa
 */
export function normalizeMathText(html) {
    if (!html) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return (tmp.textContent || tmp.innerText || '')
        .replace(/\s+/g, ' ')
        .trim();
}

/**
 * Chuyển đổi câu hỏi toán/hóa (chuỗi thô hoặc DOM đã render MathML) thành văn bản mạch lạc để gửi Gia sư AI.
 */
export function serializeMathForAI(rawOrEl, maxLen = 800) {
    if (!rawOrEl) return '';
    let out = '';

    if (typeof rawOrEl !== 'string' && typeof rawOrEl === 'object') {
        const rawDataset = rawOrEl.dataset?.rawQuestion;
        if (rawDataset) return serializeMathForAI(rawDataset, maxLen);

        const clone = rawOrEl.cloneNode(true);
        clone.querySelectorAll('svg, style, script, .q-num-badge, .question-header-bar').forEach(el => el.remove());

        clone.querySelectorAll('math.math-system').forEach(m => {
            const fence = m.querySelector('mrow > mo')?.textContent?.trim() || '{';
            const closeFence = fence === '[' ? ']' : '}';
            const rows = [...m.querySelectorAll('mtable > mtr')].map(r =>
                r.textContent.replace(/\s+/g, ' ').trim()
            ).filter(Boolean);
            m.replaceWith(document.createTextNode(rows.length ? ` ${fence} ${rows.join(' ; ')} ${closeFence} ` : ' '));
        });

        clone.querySelectorAll('mfrac').forEach(f => {
            const kids = f.children;
            if (kids.length >= 2) {
                const n = kids[0].textContent.replace(/\s+/g, '').trim();
                const d = kids[1].textContent.replace(/\s+/g, '').trim();
                const wrap = s => /[+\-−*/\s]/.test(s) ? `(${s})` : s;
                f.replaceWith(document.createTextNode(`${wrap(n)}/${wrap(d)}`));
            }
        });

        clone.querySelectorAll('.frac').forEach(f => {
            const kids = f.children;
            if (kids.length >= 2) {
                const n = kids[0].textContent.replace(/\s+/g, '').trim();
                const d = kids[1].textContent.replace(/\s+/g, '').trim();
                const wrap = s => /[+\-−*/\s]/.test(s) ? `(${s})` : s;
                f.replaceWith(document.createTextNode(`${wrap(n)}/${wrap(d)}`));
            }
        });

        clone.querySelectorAll('br').forEach(br => br.replaceWith(document.createTextNode(' ')));
        out = (clone.textContent || '').replace(/\s+/g, ' ').trim();
        return out.slice(0, maxLen);
    }

    let s = String(rawOrEl);
    s = s.replace(/\{\{(SYS|OR):([\s\S]*?)\}\}/gi, (_, kind, inner) => {
        const lines = inner.split(/\s*(?:;;|<br\s*\/?>|\n)\s*/i).map(x => x.trim()).filter(Boolean);
        if (!lines.length) return '';
        return kind.toUpperCase() === 'OR' ? `[ ${lines.join(' hoặc ')} ]` : `{ ${lines.join(' ; ')} }`;
    });
    s = s.replace(/<svg[\s\S]*?<\/svg>/gi, ' ');
    s = s.replace(/<br\s*\/?>/gi, ' ');
    s = s.replace(/<sup[^>]*>([\s\S]*?)<\/sup>/gi, (_, p) => (p.length === 1 ? `^${p}` : `^(${p})`));
    s = s.replace(/<sub[^>]*>([\s\S]*?)<\/sub>/gi, (_, p) => `_${p}`);
    s = s.replace(/<[^>]+>/g, ' ');
    s = s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ');
    out = s.replace(/\s+/g, ' ').trim();
    return out.slice(0, maxLen);
}
