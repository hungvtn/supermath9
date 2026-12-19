// SuperMath9 Geometry Auto-Drawer Engine (2-Phase SVG: Initial Figure & Solution Figure)

const NS = 'http://www.w3.org/2000/svg';
const W = 380;
const H = 240;

function el(tag, attrs = {}, text = '') {
    const node = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
        node.setAttribute(k, v);
    }
    if (text) node.textContent = text;
    return node;
}

function createSvg() {
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Hình minh họa hình học' });
    // Subtle coordinate grid background
    const defs = el('defs');
    const pattern = el('pattern', { id: 'geoGrid', width: 20, height: 20, patternUnits: 'userSpaceOnUse' });
    pattern.appendChild(el('path', {
        d: 'M 20 0 L 0 0 0 20',
        fill: 'none',
        stroke: 'var(--geo-grid)',
        'stroke-width': '1'
    }));
    defs.appendChild(pattern);
    svg.appendChild(defs);
    svg.appendChild(el('rect', { width: W, height: H, fill: 'url(#geoGrid)', rx: 8 }));
    return svg;
}

function drawLine(svg, p1, p2, opts = {}) {
    const { color = 'var(--geo-stroke)', width = 2.2, dashed = false } = opts;
    const attrs = {
        x1: p1.x.toFixed(1), y1: p1.y.toFixed(1),
        x2: p2.x.toFixed(1), y2: p2.y.toFixed(1),
        stroke: color, 'stroke-width': width, 'stroke-linecap': 'round'
    };
    if (dashed) attrs['stroke-dasharray'] = '6 4';
    svg.appendChild(el('line', attrs));
}

function drawPoint(svg, p, name = '', offset = { x: 0, y: -10 }, color = 'var(--geo-stroke)') {
    svg.appendChild(el('circle', { cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: 3.5, fill: color }));
    if (name) {
        drawLabel(svg, { x: p.x + offset.x, y: p.y + offset.y }, name, { bold: true, size: 13, color: 'var(--geo-text)' });
    }
}

const FONT_VI_9 = "'Be Vietnam Pro', 'Segoe UI', system-ui, sans-serif";
const FONT_MATH_9 = "'Times New Roman', 'Noto Serif', 'Cambria Math', Georgia, serif";

function drawLabel(svg, p, text, opts = {}) {
    const { size = 12, bold = false, color = 'var(--geo-text)', anchor = 'middle', math = null } = opts;
    const str = String(text ?? '');
    const isMath = math !== null ? math : /^[A-Za-z][A-Za-z0-9'₀-₉]*$/.test(str.trim()) && str.trim().length <= 3;
    const attrs = {
        x: p.x.toFixed(1), y: p.y.toFixed(1),
        fill: color,
        'font-size': size,
        'font-weight': bold ? '700' : '600',
        'text-anchor': anchor,
        'dominant-baseline': 'middle',
        'font-family': isMath ? FONT_MATH_9 : FONT_VI_9
    };
    if (isMath) attrs['font-style'] = 'italic';
    const t = el('text', attrs, str);
    svg.appendChild(t);
}

function drawMidLabel(svg, p1, p2, text, offset = 14, color = 'var(--geo-accent)') {
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    drawLabel(svg, { x: mx + nx * offset, y: my + ny * offset }, text, { size: 11.5, bold: true, color });
}

function drawRightAngle(svg, vertex, p1, p2, size = 12, color = 'var(--geo-accent)') {
    const v1 = normVec(vertex, p1, size);
    const v2 = normVec(vertex, p2, size);
    const corner = { x: vertex.x + v1.x + v2.x, y: vertex.y + v1.y + v2.y };
    const a = { x: vertex.x + v1.x, y: vertex.y + v1.y };
    const b = { x: vertex.x + v2.x, y: vertex.y + v2.y };
    svg.appendChild(el('polyline', {
        points: `${a.x.toFixed(1)},${a.y.toFixed(1)} ${corner.x.toFixed(1)},${corner.y.toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}`,
        fill: 'none', stroke: color, 'stroke-width': 1.8
    }));
}

function normVec(from, to, len) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const d = Math.hypot(dx, dy) || 1;
    return { x: (dx / d) * len, y: (dy / d) * len };
}

function drawAngleArc(svg, vertex, p1, p2, r = 24, color = 'var(--geo-accent)', labelText = '') {
    let a1 = Math.atan2(p1.y - vertex.y, p1.x - vertex.x);
    let a2 = Math.atan2(p2.y - vertex.y, p2.x - vertex.x);
    let diff = a2 - a1;
    while (diff <= -Math.PI) diff += 2 * Math.PI;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    const sweep = diff >= 0 ? 1 : 0;
    const sx = vertex.x + r * Math.cos(a1);
    const sy = vertex.y + r * Math.sin(a1);
    const ex = vertex.x + r * Math.cos(a2);
    const ey = vertex.y + r * Math.sin(a2);
    svg.appendChild(el('path', {
        d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${ex.toFixed(1)} ${ey.toFixed(1)}`,
        fill: 'none', stroke: color, 'stroke-width': 2
    }));
    if (labelText) {
        const midA = a1 + diff / 2;
        drawLabel(svg, { x: vertex.x + (r + 16) * Math.cos(midA), y: vertex.y + (r + 16) * Math.sin(midA) }, labelText, {
            size: 11, bold: true, color
        });
    }
}

function circumcircle(A, B, C) {
    const D = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
    if (Math.abs(D) < 1e-6) return null;
    const a2 = A.x * A.x + A.y * A.y;
    const b2 = B.x * B.x + B.y * B.y;
    const c2 = C.x * C.x + C.y * C.y;
    const ux = (a2 * (B.y - C.y) + b2 * (C.y - A.y) + c2 * (A.y - B.y)) / D;
    const uy = (a2 * (C.x - B.x) + b2 * (A.x - C.x) + c2 * (B.x - A.x)) / D;
    return { x: ux, y: uy, r: Math.hypot(A.x - ux, A.y - uy) };
}

function footOfPerpendicular(P, A, B) {
    const dx = B.x - A.x;
    const dy = B.y - A.y;
    const t = ((P.x - A.x) * dx + (P.y - A.y) * dy) / (dx * dx + dy * dy || 1);
    return { x: A.x + t * dx, y: A.y + t * dy };
}

function cleanText(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html || '';
    return tmp.textContent.replace(/\s+/g, ' ').trim();
}

function extractNumber(text, regex) {
    const m = text.match(regex);
    return m ? parseFloat(m[1].replace(',', '.')) : null;
}

// ============================================================
// SHAPE DETECTORS & RENDERERS
// ============================================================

function detectAndRender(questionText, explainText, isSolution) {
    const q = questionText;
    const ex = explainText || '';
    const full = isSolution ? `${q} ${ex}` : q;

    // 1. 3D Solids: Hình cầu, Hình nón, Hình trụ
    if (/hình cầu|mặt cầu/i.test(q)) {
        return renderSphere(q, ex, isSolution);
    }
    if (/hình nón/i.test(q)) {
        return renderCone(q, ex, isSolution);
    }
    if (/hình trụ/i.test(q)) {
        return renderCylinder(q, ex, isSolution);
    }

    // 2. Hai đường tròn & vị trí tương đối
    if (/hai đường tròn|vị trí tương đối.*đường tròn|OO'/i.test(q)) {
        return renderTwoCircles(q, ex, isSolution);
    }

    // 3. Tiếp tuyến / Hai tiếp tuyến cắt nhau
    if (/tiếp tuyến/i.test(q)) {
        return renderTangentCircle(q, ex, isSolution);
    }

    // 4. Hình vành khuyên
    if (/vành khuyên/i.test(q)) {
        return renderAnnulus(q, ex, isSolution);
    }

    // 5. Hình quạt tròn / Cung tròn / Góc ở tâm / Dây cung / Góc nội tiếp
    if (/hình quạt|cung tròn|góc ở tâm|góc nội tiếp|dây.*đường tròn|đường tròn.*dây|độ dài.*cung/i.test(q)) {
        return renderCircleArcSector(q, ex, isSolution);
    }

    // 6. Đa giác đều
    if (/đa giác đều|lục giác đều|ngũ giác đều|hình vuông nội tiếp/i.test(q)) {
        return renderRegularPolygon(q, ex, isSolution);
    }

    // 7. Tam giác vuông & Hệ thức lượng
    if (/tam giác.*vuông|vuông tại|sin\(|cos\(|tan\(|cot\(|hệ thức.*tam giác vuông/i.test(q)) {
        return renderRightTriangle(q, ex, isSolution);
    }

    // 8. Tứ giác nội tiếp / Tam giác có đường cao / Đường tròn ngoại tiếp-nội tiếp
    if (/tứ giác.*nội tiếp|nội tiếp|ngoại tiếp|đường cao|tam giác\s+[A-Z]{3}/i.test(q)) {
        return renderGeneralTriangleOrCyclic(q, ex, isSolution, full);
    }

    // 9. Đường tròn mở đầu
    if (/đường tròn/i.test(q)) {
        return renderCircleArcSector(q, ex, isSolution);
    }

    return null;
}

// --- 1. Right Triangle ---
function renderRightTriangle(q, ex, isSolution) {
    const svg = createSvg();
    // Detect vertices & right angle vertex
    const nameMatch = q.match(/tam giác\s+(?:vuông\s+)?([A-Z])([A-Z])([A-Z])/i);
    const v1 = nameMatch ? nameMatch[1].toUpperCase() : 'A';
    const v2 = nameMatch ? nameMatch[2].toUpperCase() : 'B';
    const v3 = nameMatch ? nameMatch[3].toUpperCase() : 'C';

    const rightMatch = q.match(/vuông tại\s+([A-Z])/i);
    const rightV = rightMatch ? rightMatch[1].toUpperCase() : v1;
    const others = [v1, v2, v3].filter(v => v !== rightV);
    const topV = others[0] || 'B';
    const sideV = others[1] || 'C';

    // Extract side lengths
    const pairAB = new RegExp(`\\b(${rightV}${topV}|${topV}${rightV})\\s*=\\s*([\\d.,]+)`, 'i');
    const pairAC = new RegExp(`\\b(${rightV}${sideV}|${sideV}${rightV})\\s*=\\s*([\\d.,]+)`, 'i');
    const pairBC = new RegExp(`\\b(${topV}${sideV}|${sideV}${topV})\\s*=\\s*([\\d.,]+)`, 'i');

    let legV = extractNumber(q, pairAB) || 4;
    let legH = extractNumber(q, pairAC) || 5.5;
    const hyp = extractNumber(q, pairBC);
    if (hyp && !extractNumber(q, pairAB) && extractNumber(q, pairAC)) {
        legV = Math.sqrt(Math.max(1, hyp * hyp - legH * legH));
    } else if (hyp && extractNumber(q, pairAB) && !extractNumber(q, pairAC)) {
        legH = Math.sqrt(Math.max(1, hyp * hyp - legV * legV));
    }

    const scale = Math.min(180 / Math.max(legH, 1), 130 / Math.max(legV, 1));
    const pxW = Math.max(110, Math.min(220, legH * scale));
    const pxH = Math.max(90, Math.min(150, legV * scale));

    const P_R = { x: (W - pxW) / 2, y: (H + pxH) / 2 + 10 };
    const P_T = { x: P_R.x, y: P_R.y - pxH };
    const P_S = { x: P_R.x + pxW, y: P_R.y };

    // Fill triangle
    svg.appendChild(el('polygon', {
        points: `${P_R.x},${P_R.y} ${P_T.x},${P_T.y} ${P_S.x},${P_S.y}`,
        fill: 'var(--geo-fill)', stroke: 'none'
    }));

    drawLine(svg, P_R, P_T);
    drawLine(svg, P_R, P_S);

    const hypSolved = isSolution && /Pythagoras|cạnh huyền|√/i.test(ex) && !hyp;
    drawLine(svg, P_T, P_S, hypSolved ? { color: 'var(--geo-solution)', width: 2.6, dashed: false } : {});

    drawRightAngle(svg, P_R, P_T, P_S);

    // Angle labels from question
    const angTop = extractNumber(q, new RegExp(`(?:∠|góc\\s*)${topV}\\s*=\\s*([\\d.,]+)`, 'i'));
    const angSide = extractNumber(q, new RegExp(`(?:∠|góc\\s*)${sideV}\\s*=\\s*([\\d.,]+)`, 'i'));
    if (angTop) drawAngleArc(svg, P_T, P_R, P_S, 24, 'var(--geo-accent)', `${angTop}°`);
    if (angSide) drawAngleArc(svg, P_S, P_T, P_R, 26, 'var(--geo-accent)', `${angSide}°`);

    // Highlight target angle in question (e.g. sin(B), góc C)
    if (!angTop && new RegExp(`(?:sin|cos|tan|cot)\\(${topV}\\)|góc ${topV}`, 'i').test(q)) {
        drawAngleArc(svg, P_T, P_R, P_S, 22, isSolution ? 'var(--geo-solution)' : 'var(--geo-accent)', topV);
    }
    if (!angSide && new RegExp(`(?:sin|cos|tan|cot)\\(${sideV}\\)|góc ${sideV}`, 'i').test(q)) {
        drawAngleArc(svg, P_S, P_T, P_R, 24, isSolution ? 'var(--geo-solution)' : 'var(--geo-accent)', sideV);
    }

    // Side labels
    const rawV = extractNumber(q, pairAB);
    const rawH = extractNumber(q, pairAC);
    if (rawV) drawMidLabel(svg, P_R, P_T, `${rawV}`, -18);
    if (rawH) drawMidLabel(svg, P_R, P_S, `${rawH}`, 16);
    if (hyp) drawMidLabel(svg, P_T, P_S, `${hyp}`, -16);

    // Solution additions: altitude AH or computed hypotenuse
    if (isSolution) {
        if (/đường cao\s*([A-Z])([A-Z])/i.test(`${q} ${ex}`)) {
            const Hpt = footOfPerpendicular(P_R, P_T, P_S);
            drawLine(svg, P_R, Hpt, { color: 'var(--geo-solution)', width: 2.2, dashed: true });
            drawRightAngle(svg, Hpt, P_R, P_S, 10, 'var(--geo-solution)');
            drawPoint(svg, Hpt, 'H', { x: 10, y: -8 }, 'var(--geo-solution)');
        }
        if (hypSolved) {
            const calcHyp = Math.round(Math.hypot(rawV || legV, rawH || legH) * 100) / 100;
            drawMidLabel(svg, P_T, P_S, `${sideV}${topV} ≈ ${calcHyp}`, -18, 'var(--geo-solution)');
        }
    }

    drawPoint(svg, P_R, rightV, { x: -14, y: 12 });
    drawPoint(svg, P_T, topV, { x: -12, y: -12 });
    drawPoint(svg, P_S, sideV, { x: 14, y: 12 });

    return { svg, title: `Tam giác ${v1}${v2}${v3} vuông tại ${rightV}`, hasAddedLines: isSolution };
}

// --- 2. General Triangle / Altitudes / Cyclic Quad ---
function renderGeneralTriangleOrCyclic(q, ex, isSolution, full) {
    const svg = createSvg();

    // Check if explicitly "tứ giác ABCD nội tiếp" without triangle
    if (/tứ giác\s+([A-Z])([A-Z])([A-Z])([A-Z])/i.test(q) && !/tam giác/i.test(q)) {
        const m = q.match(/tứ giác\s+([A-Z])([A-Z])([A-Z])([A-Z])/i);
        const [A_n, B_n, C_n, D_n] = [m[1], m[2], m[3], m[4]].map(s => s.toUpperCase());
        const cx = W / 2, cy = H / 2, r = 82;
        const pts = [215, 315, 35, 130].map(deg => ({
            x: cx + r * Math.cos((deg * Math.PI) / 180),
            y: cy + r * Math.sin((deg * Math.PI) / 180)
        }));

        if (!isSolution) {
            svg.appendChild(el('circle', { cx, cy, r, fill: 'none', stroke: 'var(--geo-stroke)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4', opacity: 0.5 }));
        } else {
            svg.appendChild(el('circle', { cx, cy, r, fill: 'none', stroke: 'var(--geo-solution)', 'stroke-width': 2 }));
            drawPoint(svg, { x: cx, y: cy }, 'O', { x: 10, y: -8 }, 'var(--geo-solution)');
        }

        svg.appendChild(el('polygon', {
            points: pts.map(p => `${p.x},${p.y}`).join(' '),
            fill: 'var(--geo-fill)', stroke: 'var(--geo-stroke)', 'stroke-width': 2.2
        }));

        if (isSolution) {
            drawLine(svg, pts[0], pts[2], { color: 'var(--geo-solution)', dashed: true, width: 2 });
            drawLine(svg, pts[1], pts[3], { color: 'var(--geo-solution)', dashed: true, width: 2 });
        }

        const offsets = [{ x: -12, y: -10 }, { x: 12, y: -10 }, { x: 12, y: 10 }, { x: -12, y: 10 }];
        [A_n, B_n, C_n, D_n].forEach((n, i) => drawPoint(svg, pts[i], n, offsets[i]));
        return { svg, title: `Tứ giác ${A_n}${B_n}${C_n}${D_n} nội tiếp`, hasAddedLines: isSolution };
    }

    // Triangle ABC with optional angles & altitudes BE, CF
    const angB = extractNumber(q, /(?:∠|góc\s*)B\s*=\s*([\d.,]+)/i) || 60;
    const angC = extractNumber(q, /(?:∠|góc\s*)C\s*=\s*([\d.,]+)/i) || 72;
    const radB = (Math.min(80, Math.max(30, angB)) * Math.PI) / 180;
    const radC = (Math.min(85, Math.max(30, angC)) * Math.PI) / 180;

    const baseLen = 200;
    const B = { x: (W - baseLen) / 2, y: H - 45 };
    const C = { x: B.x + baseLen, y: B.y };
    const tB = Math.tan(radB), tC = Math.tan(radC);
    const ax = (B.x * tB + C.x * tC) / (tB + tC);
    const ay = B.y - (ax - B.x) * tB;
    const A = { x: ax, y: Math.max(35, ay) };

    svg.appendChild(el('polygon', {
        points: `${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`,
        fill: 'var(--geo-fill)', stroke: 'none'
    }));
    drawLine(svg, A, B);
    drawLine(svg, B, C);
    drawLine(svg, C, A);

    const hasAltitudes = /đường cao\s*BE,\s*CF|BE\s*⊥\s*AC/i.test(full);
    if (hasAltitudes) {
        const E = footOfPerpendicular(B, A, C);
        const F = footOfPerpendicular(C, A, B);
        drawLine(svg, B, E, { color: 'var(--geo-accent)', width: 1.8 });
        drawLine(svg, C, F, { color: 'var(--geo-accent)', width: 1.8 });
        drawRightAngle(svg, E, B, C, 9);
        drawRightAngle(svg, F, C, B, 9);
        drawPoint(svg, E, 'E', { x: 12, y: -4 });
        drawPoint(svg, F, 'F', { x: -12, y: -4 });

        if (isSolution && /nội tiếp|BFEC/i.test(full)) {
            drawLine(svg, F, E, { color: 'var(--geo-solution)', width: 2.2, dashed: true });
            const circ = circumcircle(B, F, C);
            if (circ) {
                svg.appendChild(el('circle', {
                    cx: circ.x.toFixed(1), cy: circ.y.toFixed(1), r: circ.r.toFixed(1),
                    fill: 'var(--geo-solution-fill)', stroke: 'var(--geo-solution)',
                    'stroke-width': 1.8, 'stroke-dasharray': '5 4'
                }));
            }
        }
    }

    if (isSolution && /ngoại tiếp/i.test(q) && !hasAltitudes) {
        const circ = circumcircle(A, B, C);
        if (circ && circ.r < 120) {
            svg.appendChild(el('circle', {
                cx: circ.x.toFixed(1), cy: circ.y.toFixed(1), r: circ.r.toFixed(1),
                fill: 'none', stroke: 'var(--geo-solution)', 'stroke-width': 2, 'stroke-dasharray': '5 4'
            }));
            drawPoint(svg, { x: circ.x, y: circ.y }, 'O', { x: 10, y: -8 }, 'var(--geo-solution)');
        }
    }

    drawPoint(svg, A, 'A', { x: 0, y: -13 });
    drawPoint(svg, B, 'B', { x: -13, y: 10 });
    drawPoint(svg, C, 'C', { x: 13, y: 10 });

    return { svg, title: 'Hình minh họa Tam giác & Đường tròn', hasAddedLines: isSolution };
}

// --- 3. Circle, Arc, Sector, Inscribed Angle ---
function renderCircleArcSector(q, ex, isSolution) {
    const svg = createSvg();
    const cx = W / 2, cy = H / 2, r = 82;
    const O = { x: cx, y: cy };

    svg.appendChild(el('circle', {
        cx, cy, r, fill: 'var(--geo-fill)', stroke: 'var(--geo-stroke)', 'stroke-width': 2.2
    }));

    const deg = extractNumber(q, /(\d+)\s*(?:°|⁰|độ)/) || 75;
    const rad = (Math.min(300, Math.max(25, deg)) * Math.PI) / 180;
    const a1 = -Math.PI / 2 - rad / 2;
    const a2 = -Math.PI / 2 + rad / 2;
    const A = { x: cx + r * Math.cos(a1), y: cy + r * Math.sin(a1) };
    const B = { x: cx + r * Math.cos(a2), y: cy + r * Math.sin(a2) };

    if (/quạt|cung|góc ở tâm/i.test(q)) {
        const largeArc = rad > Math.PI ? 1 : 0;
        svg.appendChild(el('path', {
            d: `M ${cx} ${cy} L ${A.x.toFixed(1)} ${A.y.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${B.x.toFixed(1)} ${B.y.toFixed(1)} Z`,
            fill: 'var(--geo-solution-fill)', stroke: 'var(--geo-accent)', 'stroke-width': 2
        }));
        drawAngleArc(svg, O, A, B, 26, 'var(--geo-accent)', `${deg}°`);
        if (isSolution) {
            drawLine(svg, A, B, { color: 'var(--geo-solution)', dashed: true, width: 2 });
        }
        drawPoint(svg, A, 'A', { x: -12, y: -10 });
        drawPoint(svg, B, 'B', { x: 12, y: -10 });
    } else if (/góc nội tiếp/i.test(q)) {
        const C = { x: cx, y: cy + r };
        drawLine(svg, C, A);
        drawLine(svg, C, B);
        drawAngleArc(svg, C, A, B, 24, 'var(--geo-accent)');
        if (isSolution) {
            drawLine(svg, O, A, { color: 'var(--geo-solution)', dashed: true, width: 2 });
            drawLine(svg, O, B, { color: 'var(--geo-solution)', dashed: true, width: 2 });
            drawAngleArc(svg, O, A, B, 20, 'var(--geo-solution)');
        }
        drawPoint(svg, A, 'A', { x: -12, y: -10 });
        drawPoint(svg, B, 'B', { x: 12, y: -10 });
        drawPoint(svg, C, 'C', { x: 0, y: 14 });
    } else {
        drawLine(svg, A, B, { color: 'var(--geo-accent)', width: 2.2 });
        if (isSolution) {
            const Hpt = footOfPerpendicular(O, A, B);
            drawLine(svg, O, A, { color: 'var(--geo-solution)', dashed: true, width: 2 });
            drawLine(svg, O, Hpt, { color: 'var(--geo-solution)', dashed: true, width: 2 });
            drawRightAngle(svg, Hpt, O, B, 9, 'var(--geo-solution)');
            drawPoint(svg, Hpt, 'H', { x: 10, y: -10 }, 'var(--geo-solution)');
        }
        drawPoint(svg, A, 'A', { x: -12, y: -10 });
        drawPoint(svg, B, 'B', { x: 12, y: -10 });
    }

    drawPoint(svg, O, 'O', { x: -12, y: 12 });
    return { svg, title: 'Đường tròn & Cung tròn', hasAddedLines: isSolution };
}

// --- 4. Annulus (Hình vành khuyên) ---
function renderAnnulus(q, ex, isSolution) {
    const svg = createSvg();
    const cx = W / 2, cy = H / 2;
    const R = 88, r = 50;
    svg.appendChild(el('circle', { cx, cy, r: R, fill: 'var(--geo-solution-fill)', stroke: 'var(--geo-stroke)', 'stroke-width': 2.2 }));
    svg.appendChild(el('circle', { cx, cy, r, fill: 'var(--geo-bg)', stroke: 'var(--geo-stroke)', 'stroke-width': 2.2 }));

    if (isSolution) {
        drawLine(svg, { x: cx, y: cy }, { x: cx + r, y: cy }, { color: 'var(--geo-accent)', width: 2 });
        drawLine(svg, { x: cx, y: cy }, { x: cx + R * 0.707, y: cy - R * 0.707 }, { color: 'var(--geo-solution)', dashed: true, width: 2.2 });
        drawMidLabel(svg, { x: cx, y: cy }, { x: cx + r, y: cy }, 'r', 12, 'var(--geo-accent)');
        drawMidLabel(svg, { x: cx, y: cy }, { x: cx + R * 0.707, y: cy - R * 0.707 }, 'R', -12, 'var(--geo-solution)');
    }
    drawPoint(svg, { x: cx, y: cy }, 'O', { x: -12, y: 10 });
    return { svg, title: 'Hình vành khuyên', hasAddedLines: isSolution };
}

// --- 5. Tangent Circle ---
function renderTangentCircle(q, ex, isSolution) {
    const svg = createSvg();
    const O = { x: 135, y: H / 2 };
    const r = 64;
    const M = { x: 300, y: H / 2 };
    const d = M.x - O.x;
    const cosA = r / d;
    const sinA = Math.sqrt(1 - cosA * cosA);
    const A = { x: O.x + r * cosA, y: O.y - r * sinA };
    const B = { x: O.x + r * cosA, y: O.y + r * sinA };

    svg.appendChild(el('circle', { cx: O.x, cy: O.y, r, fill: 'var(--geo-fill)', stroke: 'var(--geo-stroke)', 'stroke-width': 2.2 }));
    drawLine(svg, M, A, { color: 'var(--geo-accent)', width: 2.2 });
    if (/hai tiếp tuyến/i.test(q) || isSolution) {
        drawLine(svg, M, B, { color: 'var(--geo-accent)', width: 2.2 });
        drawPoint(svg, B, 'B', { x: 4, y: 14 });
    }

    if (isSolution) {
        drawLine(svg, O, A, { color: 'var(--geo-solution)', dashed: true, width: 2 });
        drawLine(svg, O, B, { color: 'var(--geo-solution)', dashed: true, width: 2 });
        drawLine(svg, O, M, { color: 'var(--geo-solution)', dashed: true, width: 2 });
        drawLine(svg, A, B, { color: 'var(--geo-solution)', width: 1.8 });
        drawRightAngle(svg, A, O, M, 10, 'var(--geo-solution)');
        drawRightAngle(svg, B, O, M, 10, 'var(--geo-solution)');
    }

    drawPoint(svg, O, 'O', { x: -12, y: 4 });
    drawPoint(svg, A, 'A', { x: 4, y: -14 });
    drawPoint(svg, M, 'M', { x: 14, y: 0 });
    return { svg, title: 'Tiếp tuyến của đường tròn', hasAddedLines: isSolution };
}

// --- 6. Two Circles ---
function renderTwoCircles(q, ex, isSolution) {
    const svg = createSvg();
    let mode = 'intersect';
    if (/tiếp xúc ngoài/i.test(`${q} ${ex}`)) mode = 'ext_tangent';
    else if (/tiếp xúc trong/i.test(`${q} ${ex}`)) mode = 'int_tangent';
    else if (/ngoài nhau|không giao/i.test(`${q} ${ex}`)) mode = 'separate';
    else if (/đựng nhau/i.test(`${q} ${ex}`)) mode = 'inside';

    const R = 64, r = 40;
    let dist = 80;
    if (mode === 'ext_tangent') dist = R + r;
    else if (mode === 'int_tangent') dist = R - r;
    else if (mode === 'separate') dist = R + r + 28;
    else if (mode === 'inside') dist = 14;

    const O1 = { x: W / 2 - dist / 2, y: H / 2 };
    const O2 = { x: O1.x + dist, y: H / 2 };

    svg.appendChild(el('circle', { cx: O1.x, cy: O1.y, r: R, fill: 'var(--geo-fill)', stroke: 'var(--geo-stroke)', 'stroke-width': 2.2 }));
    svg.appendChild(el('circle', { cx: O2.x, cy: O2.y, r, fill: 'var(--geo-fill)', stroke: 'var(--geo-accent)', 'stroke-width': 2.2 }));

    if (isSolution) {
        drawLine(svg, O1, O2, { color: 'var(--geo-solution)', dashed: true, width: 2.2 });
        drawMidLabel(svg, O1, O2, "OO'", -12, 'var(--geo-solution)');
    }
    drawPoint(svg, O1, 'O', { x: -12, y: 12 });
    drawPoint(svg, O2, "O'", { x: 12, y: 12 });
    return { svg, title: 'Vị trí tương đối hai đường tròn', hasAddedLines: isSolution };
}

// --- 7. Regular Polygon ---
function renderRegularPolygon(q, ex, isSolution) {
    const svg = createSvg();
    let n = 6;
    if (/ngũ giác/i.test(q)) n = 5;
    else if (/hình vuông|tứ giác đều/i.test(q)) n = 4;
    else if (/tam giác đều/i.test(q)) n = 3;

    const cx = W / 2, cy = H / 2, r = 82;
    svg.appendChild(el('circle', { cx, cy, r, fill: 'none', stroke: 'var(--geo-stroke)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4', opacity: 0.6 }));

    const pts = [];
    for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
        pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) });
    }
    svg.appendChild(el('polygon', {
        points: pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '),
        fill: 'var(--geo-fill)', stroke: 'var(--geo-stroke)', 'stroke-width': 2.2
    }));

    if (isSolution) {
        pts.forEach(p => drawLine(svg, { x: cx, y: cy }, p, { color: 'var(--geo-solution)', dashed: true, width: 1.6 }));
        drawPoint(svg, { x: cx, y: cy }, 'O', { x: 0, y: 14 }, 'var(--geo-solution)');
    }
    return { svg, title: `Đa giác đều (${n} cạnh)`, hasAddedLines: isSolution };
}

// --- 8. 3D Cylinder ---
function renderCylinder(q, ex, isSolution) {
    const svg = createSvg();
    const cx = W / 2, topY = 55, botY = 185, rx = 64, ry = 18;

    // Side edges
    drawLine(svg, { x: cx - rx, y: topY }, { x: cx - rx, y: botY });
    drawLine(svg, { x: cx + rx, y: topY }, { x: cx + rx, y: botY });
    // Top ellipse
    svg.appendChild(el('ellipse', { cx, cy: topY, rx, ry, fill: 'var(--geo-fill)', stroke: 'var(--geo-stroke)', 'stroke-width': 2.2 }));
    // Bottom front arc (solid) & back arc (dashed)
    svg.appendChild(el('path', {
        d: `M ${cx - rx} ${botY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${botY}`,
        fill: 'none', stroke: 'var(--geo-stroke)', 'stroke-width': 2.2
    }));
    svg.appendChild(el('path', {
        d: `M ${cx - rx} ${botY} A ${rx} ${ry} 0 0 1 ${cx + rx} ${botY}`,
        fill: 'none', stroke: 'var(--geo-stroke)', 'stroke-width': 1.8, 'stroke-dasharray': '5 4'
    }));

    if (isSolution) {
        // Axial cross-section highlight
        svg.appendChild(el('rect', {
            x: cx - rx, y: topY, width: rx * 2, height: botY - topY,
            fill: 'var(--geo-solution-fill)', stroke: 'var(--geo-solution)', 'stroke-width': 1.5, 'stroke-dasharray': '5 4'
        }));
        drawLine(svg, { x: cx, y: topY }, { x: cx, y: botY }, { color: 'var(--geo-solution)', dashed: true, width: 2.2 });
        drawLine(svg, { x: cx, y: botY }, { x: cx + rx, y: botY }, { color: 'var(--geo-accent)', width: 2.2 });
        drawLabel(svg, { x: cx + 10, y: (topY + botY) / 2 }, 'h', { color: 'var(--geo-solution)', bold: true });
        drawLabel(svg, { x: cx + rx / 2, y: botY - 10 }, 'r', { color: 'var(--geo-accent)', bold: true });
    } else {
        drawLabel(svg, { x: cx + rx + 14, y: (topY + botY) / 2 }, 'h', { color: 'var(--geo-accent)', bold: true });
    }
    return { svg, title: 'Hình trụ (3D)', hasAddedLines: isSolution };
}

// --- 9. 3D Cone ---
function renderCone(q, ex, isSolution) {
    const svg = createSvg();
    const cx = W / 2, apexY = 42, botY = 185, rx = 70, ry = 20;
    const S = { x: cx, y: apexY };
    const L = { x: cx - rx, y: botY };
    const R = { x: cx + rx, y: botY };
    const O = { x: cx, y: botY };

    drawLine(svg, S, L);
    drawLine(svg, S, R);
    svg.appendChild(el('path', {
        d: `M ${L.x} ${botY} A ${rx} ${ry} 0 0 0 ${R.x} ${botY}`,
        fill: 'none', stroke: 'var(--geo-stroke)', 'stroke-width': 2.2
    }));
    svg.appendChild(el('path', {
        d: `M ${L.x} ${botY} A ${rx} ${ry} 0 0 1 ${R.x} ${botY}`,
        fill: 'none', stroke: 'var(--geo-stroke)', 'stroke-width': 1.8, 'stroke-dasharray': '5 4'
    }));

    if (isSolution) {
        svg.appendChild(el('polygon', {
            points: `${S.x},${S.y} ${O.x},${O.y} ${R.x},${R.y}`,
            fill: 'var(--geo-solution-fill)', stroke: 'none'
        }));
        drawLine(svg, S, O, { color: 'var(--geo-solution)', dashed: true, width: 2.2 });
        drawLine(svg, O, R, { color: 'var(--geo-accent)', width: 2.2 });
        drawRightAngle(svg, O, S, R, 10, 'var(--geo-solution)');
        drawLabel(svg, { x: cx - 12, y: (apexY + botY) / 2 }, 'h', { color: 'var(--geo-solution)', bold: true });
        drawLabel(svg, { x: cx + rx / 2, y: botY + 12 }, 'r', { color: 'var(--geo-accent)', bold: true });
        drawMidLabel(svg, S, R, 'l', -14, 'var(--geo-text)');
    }
    drawPoint(svg, S, 'S', { x: 0, y: -12 });
    return { svg, title: 'Hình nón (3D)', hasAddedLines: isSolution };
}

// --- 10. 3D Sphere ---
function renderSphere(q, ex, isSolution) {
    const svg = createSvg();
    const cx = W / 2, cy = H / 2, r = 78;
    svg.appendChild(el('circle', { cx, cy, r, fill: 'var(--geo-fill)', stroke: 'var(--geo-stroke)', 'stroke-width': 2.2 }));
    svg.appendChild(el('path', {
        d: `M ${cx - r} ${cy} A ${r} 22 0 0 0 ${cx + r} ${cy}`,
        fill: 'none', stroke: 'var(--geo-stroke)', 'stroke-width': 1.8
    }));
    svg.appendChild(el('path', {
        d: `M ${cx - r} ${cy} A ${r} 22 0 0 1 ${cx + r} ${cy}`,
        fill: 'none', stroke: 'var(--geo-stroke)', 'stroke-width': 1.6, 'stroke-dasharray': '5 4'
    }));
    if (isSolution) {
        drawLine(svg, { x: cx, y: cy }, { x: cx + r * 0.78, y: cy - r * 0.52 }, { color: 'var(--geo-solution)', dashed: true, width: 2.4 });
        drawMidLabel(svg, { x: cx, y: cy }, { x: cx + r * 0.78, y: cy - r * 0.52 }, 'R', -12, 'var(--geo-solution)');
    }
    drawPoint(svg, { x: cx, y: cy }, 'O', { x: -12, y: 12 });
    return { svg, title: 'Hình cầu (3D)', hasAddedLines: isSolution };
}

// ============================================================
// CARD BUILDER & PUBLIC API
// ============================================================

let _m9Uid = 0;
function _nextM9Uid() { return `m9_${++_m9Uid}`; }
function _m9InjectStyle(svg) {
    svg.appendChild(el('style', {}, `.m9-vi{font-family:${FONT_VI_9};} .m9-math{font-family:${FONT_MATH_9};font-style:italic;}`));
}
function _m9PlainSvg(w = 400, h = 240, aria = 'Hình dữ liệu Toán 9') {
    const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': aria, style: 'background:#ffffff;border-radius:8px;display:block;width:100%;height:auto;' });
    _m9InjectStyle(svg);
    svg.appendChild(el('rect', { width: w, height: h, fill: '#ffffff', rx: 8 }));
    return { svg, w, h };
}
function _m9Svg(w = 400, h = 245) {
    const uid = _nextM9Uid();
    const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': 'Hình dữ liệu Toán 9', style: 'background:#ffffff;border-radius:8px;display:block;width:100%;height:auto;' });
    _m9InjectStyle(svg);
    const defs = el('defs');
    const pat = el('pattern', { id: `grid_${uid}`, width: 20, height: 20, patternUnits: 'userSpaceOnUse' });
    pat.appendChild(el('path', { d: 'M 20 0 L 0 0 0 20', fill: 'none', stroke: '#e2e8f0', 'stroke-width': '0.9' }));
    defs.appendChild(pat);
    svg.appendChild(defs);
    svg.appendChild(el('rect', { width: w, height: h, fill: '#ffffff', rx: 8 }));
    svg.appendChild(el('rect', { width: w, height: h, fill: `url(#grid_${uid})`, rx: 8 }));
    return { svg, w, h };
}
function _m9Txt(svg, x, y, text, opts = {}) {
    const { size = 11.5, bold = true, color = '#0f172a', anchor = 'middle', math = false } = opts;
    const attrs = {
        x: Number(x).toFixed(1), y: Number(y).toFixed(1),
        fill: color, 'font-size': size, 'font-weight': bold ? '700' : '600',
        'text-anchor': anchor, 'dominant-baseline': 'middle',
        class: math ? 'm9-math' : 'm9-vi',
        'font-family': math ? FONT_MATH_9 : FONT_VI_9
    };
    if (math) attrs['font-style'] = 'italic';
    svg.appendChild(el('text', attrs, String(text)));
}
function _m9Arrow(svg, x1, y1, x2, y2, color = '#334155', width = 1.7) {
    svg.appendChild(el('line', { x1, y1, x2, y2, stroke: color, 'stroke-width': width }));
    const ang = Math.atan2(y2 - y1, x2 - x1), sz = 6.5;
    svg.appendChild(el('polygon', {
        points: `${x2},${y2} ${(x2 + sz * Math.cos(ang + 2.6)).toFixed(1)},${(y2 + sz * Math.sin(ang + 2.6)).toFixed(1)} ${(x2 + sz * Math.cos(ang - 2.6)).toFixed(1)},${(y2 + sz * Math.sin(ang - 2.6)).toFixed(1)}`,
        fill: color
    }));
}
function _m9RightSq(svg, V, P1, P2, sz = 10, color = '#0284c7') {
    const l1 = Math.hypot(P1.x - V.x, P1.y - V.y) || 1;
    const l2 = Math.hypot(P2.x - V.x, P2.y - V.y) || 1;
    const u1 = { x: ((P1.x - V.x) / l1) * sz, y: ((P1.y - V.y) / l1) * sz };
    const u2 = { x: ((P2.x - V.x) / l2) * sz, y: ((P2.y - V.y) / l2) * sz };
    svg.appendChild(el('polyline', {
        points: `${(V.x + u1.x).toFixed(1)},${(V.y + u1.y).toFixed(1)} ${(V.x + u1.x + u2.x).toFixed(1)},${(V.y + u1.y + u2.y).toFixed(1)} ${(V.x + u2.x).toFixed(1)},${(V.y + u2.y).toFixed(1)}`,
        fill: 'none', stroke: color, 'stroke-width': 1.6
    }));
}

function renderDataTrigRightTriangle(p = {}) {
    const { svg } = _m9PlainSvg(400, 235, 'Tam giác vuông gắn số đo');
    const A = { x: 98, y: 184 }, B = { x: 98, y: 52 }, C = { x: 302, y: 184 };
    svg.appendChild(el('polygon', { points: `${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`, fill: 'rgba(14,165,233,0.08)', stroke: '#0f172a', 'stroke-width': 2.2 }));
    _m9RightSq(svg, A, B, C, 12, '#0284c7');

    if (p.mode === 'height') {
        svg.appendChild(el('line', { x1: 68, y1: 52, x2: 68, y2: 184, stroke: '#94a3b8', 'stroke-dasharray': '4 3', 'stroke-width': 1.4 }));
        _m9Txt(svg, 98, 34, p.topLabel || 'Đỉnh tháp', { size: 11.5, color: '#0369a1' });
        _m9Txt(svg, 60, 118, p.abLabel || '?', { size: 13.5, color: p.abLabel === '?' ? '#dc2626' : '#0f172a', anchor: 'end' });
        _m9Txt(svg, 200, 204, p.acLabel || `${p.base} m`, { size: 12.5, color: '#0284c7' });
        if (p.bcLabel) _m9Txt(svg, 214, 108, p.bcLabel, { size: 12.5, color: '#059669' });
        if (p.angleC) {
            svg.appendChild(el('path', { d: `M ${C.x - 34} ${C.y} A 34 34 0 0 1 ${C.x - 28} ${C.y - 20}`, fill: 'none', stroke: '#d97706', 'stroke-width': 2 }));
            _m9Txt(svg, C.x - 52, C.y - 14, `${p.angleC}°`, { size: 12, color: '#b45309' });
        }
    } else {
        _m9Txt(svg, A.x - 14, A.y + 8, p.lblA || 'A', { size: 13, math: true });
        _m9Txt(svg, B.x - 14, B.y - 6, p.lblB || 'B', { size: 13, math: true });
        _m9Txt(svg, C.x + 14, C.y + 8, p.lblC || 'C', { size: 13, math: true });
        if (p.abLabel) _m9Txt(svg, A.x - 14, (A.y + B.y) / 2, p.abLabel, { size: 12.5, color: p.abLabel === '?' ? '#dc2626' : '#0284c7', anchor: 'end' });
        if (p.acLabel) _m9Txt(svg, (A.x + C.x) / 2, A.y + 18, p.acLabel, { size: 12.5, color: p.acLabel === '?' ? '#dc2626' : '#059669' });
        if (p.bcLabel) _m9Txt(svg, (B.x + C.x) / 2 + 18, (B.y + C.y) / 2 - 10, p.bcLabel, { size: 12.5, color: p.bcLabel === '?' ? '#dc2626' : '#7c3aed' });
        if (p.altH) {
            const dx = C.x - B.x, dy = C.y - B.y, t = ((A.x - B.x) * dx + (A.y - B.y) * dy) / (dx * dx + dy * dy);
            const H = { x: B.x + t * dx, y: B.y + t * dy };
            svg.appendChild(el('line', { x1: A.x, y1: A.y, x2: H.x, y2: H.y, stroke: '#dc2626', 'stroke-width': 2.1 }));
            _m9RightSq(svg, H, A, C, 9, '#dc2626');
            _m9Txt(svg, H.x + 12, H.y - 10, 'H', { size: 12.5, color: '#dc2626', math: true });
            _m9Txt(svg, (A.x + H.x) / 2 - 12, (A.y + H.y) / 2 - 6, p.altLabel || '?', { size: 13.5, color: '#dc2626' });
        }
    }
    return { svg, title: p.tag || 'Tam giác vuông & Tỉ số lượng giác' };
}

function renderDataCircleAngleChord(p = {}) {
    const { svg } = _m9PlainSvg(395, 240, 'Đường tròn gắn số đo góc và cạnh');
    const mode = p.mode || 'central';

    if (mode === 'tangent') {
        const O = { x: 128, y: 122 }, R = 68, M = { x: 306, y: 122 };
        svg.appendChild(el('circle', { cx: O.x, cy: O.y, r: R, fill: 'rgba(14,165,233,0.08)', stroke: '#0f172a', 'stroke-width': 2.2 }));
        const cosA = R / (M.x - O.x), sinA = Math.sqrt(1 - cosA * cosA);
        const A = { x: O.x + R * cosA, y: O.y - R * sinA };
        const B = { x: O.x + R * cosA, y: O.y + R * sinA };
        svg.appendChild(el('line', { x1: M.x, y1: M.y, x2: A.x, y2: A.y, stroke: '#0284c7', 'stroke-width': 2.3 }));
        svg.appendChild(el('line', { x1: M.x, y1: M.y, x2: B.x, y2: B.y, stroke: '#0284c7', 'stroke-width': 2.3 }));
        svg.appendChild(el('line', { x1: O.x, y1: O.y, x2: A.x, y2: A.y, stroke: '#0f172a', 'stroke-width': 1.9 }));
        svg.appendChild(el('line', { x1: O.x, y1: O.y, x2: M.x, y2: M.y, stroke: '#64748b', 'stroke-dasharray': '4 3', 'stroke-width': 1.7 }));
        _m9RightSq(svg, A, O, M, 9, '#059669');
        [['O', O, -14, 10], ['A', A, 0, -14], ['B', B, 0, 14], ['M', M, 14, 0]].forEach(([t, pt, dx, dy]) => {
            svg.appendChild(el('circle', { cx: pt.x, cy: pt.y, r: 3.6, fill: '#0f172a' }));
            _m9Txt(svg, pt.x + dx, pt.y + dy, t, { size: 12.5, math: true });
        });
        _m9Txt(svg, (O.x + A.x) / 2 - 14, (O.y + A.y) / 2 - 6, `${p.R} cm`, { size: 11.5, color: '#059669' });
        _m9Txt(svg, O.x + R + 46, M.y - 11, `OM = ${p.OM} cm`, { size: 11.5, color: '#7c3aed' });
        _m9Txt(svg, (M.x + A.x) / 2 + 12, (M.y + A.y) / 2 - 14, p.maLabel || 'MA = ?', { size: 12.5, color: '#dc2626' });
        return { svg, title: p.tag || 'Hai tiếp tuyến & Đường tròn' };
    }

    const O = { x: 198, y: 122 }, R = 82;
    svg.appendChild(el('circle', { cx: O.x, cy: O.y, r: R, fill: 'rgba(14,165,233,0.06)', stroke: '#0f172a', 'stroke-width': 2.2 }));

    if (mode === 'cyclic') {
        const pts = [
            { x: O.x - R * 0.72, y: O.y - R * 0.69, n: 'A' },
            { x: O.x + R * 0.76, y: O.y - R * 0.65, n: 'B' },
            { x: O.x + R * 0.65, y: O.y + R * 0.76, n: 'C' },
            { x: O.x - R * 0.85, y: O.y + R * 0.52, n: 'D' }
        ];
        svg.appendChild(el('polygon', { points: pts.map(t => `${t.x},${t.y}`).join(' '), fill: 'rgba(37,99,235,0.09)', stroke: '#2563eb', 'stroke-width': 2.2 }));
        pts.forEach((pt, idx) => {
            svg.appendChild(el('circle', { cx: pt.x, cy: pt.y, r: 3.6, fill: '#0f172a' }));
            _m9Txt(svg, pt.x + [-14, 14, 14, -14][idx], pt.y + [-10, -10, 12, 10][idx], pt.n, { size: 12.5, math: true });
        });
        _m9Txt(svg, pts[0].x + 22, pts[0].y + 20, `${p.angA}°`, { size: 12, color: '#059669' });
        _m9Txt(svg, pts[2].x - 24, pts[2].y - 18, p.angCLbl || '?°', { size: 13, color: '#dc2626' });
        return { svg, title: p.tag || 'Tứ giác nội tiếp đường tròn (O)' };
    }

    const A = { x: O.x - R * 0.82, y: O.y + R * 0.57 };
    const B = { x: O.x + R * 0.82, y: O.y + R * 0.57 };
    const C = { x: O.x + R * 0.15, y: O.y - R * 0.98 };
    svg.appendChild(el('line', { x1: O.x, y1: O.y, x2: A.x, y2: A.y, stroke: '#0284c7', 'stroke-width': 2.1 }));
    svg.appendChild(el('line', { x1: O.x, y1: O.y, x2: B.x, y2: B.y, stroke: '#0284c7', 'stroke-width': 2.1 }));
    svg.appendChild(el('line', { x1: C.x, y1: C.y, x2: A.x, y2: A.y, stroke: '#0f172a', 'stroke-width': 2 }));
    svg.appendChild(el('line', { x1: C.x, y1: C.y, x2: B.x, y2: B.y, stroke: '#0f172a', 'stroke-width': 2 }));
    svg.appendChild(el('path', { d: `M ${O.x - 16} ${O.y + 11} A 20 20 0 0 0 ${O.x + 16} ${O.y + 11}`, fill: 'none', stroke: '#0284c7', 'stroke-width': 1.7 }));
    [[O, 'O', -13, -6], [A, 'A', -14, 10], [B, 'B', 14, 10], [C, 'C', 10, -12]].forEach(([pt, t, dx, dy]) => {
        svg.appendChild(el('circle', { cx: pt.x, cy: pt.y, r: 3.6, fill: '#0f172a' }));
        _m9Txt(svg, pt.x + dx, pt.y + dy, t, { size: 12.5, math: true });
    });
    _m9Txt(svg, O.x, O.y + 28, p.lblO || `${p.central}°`, { size: 12, color: p.lblO === '?' ? '#dc2626' : '#0284c7' });
    _m9Txt(svg, C.x - 4, C.y + 30, p.lblC || '?', { size: 12.5, color: (p.lblC || '?') === '?' ? '#dc2626' : '#059669' });
    return { svg, title: p.tag || 'Góc ở tâm & Góc nội tiếp' };
}

function renderDataParabolaGrid(p = {}) {
    const a = p.a ?? 1;
    const yNeg = a < 0;
    const ymin = yNeg ? -6 : -1, ymax = yNeg ? 1 : 6;
    const { svg, w, h } = _m9Svg(400, 245);
    const padL = 36, padR = 26, padT = 20, padB = 22;
    const xmin = -3.2, xmax = 3.2;
    const xPx = (x) => padL + ((x - xmin) / (xmax - xmin)) * (w - padL - padR);
    const yPx = (y) => padT + ((ymax - y) / (ymax - ymin)) * (h - padT - padB);
    const ox = xPx(0), oy = yPx(0);

    for (let gx = -3; gx <= 3; gx++) {
        svg.appendChild(el('line', { x1: xPx(gx), y1: padT, x2: xPx(gx), y2: h - padB, stroke: gx === 0 ? '#334155' : '#e2e8f0', 'stroke-width': gx === 0 ? 1.7 : 1 }));
        if (gx !== 0) _m9Txt(svg, xPx(gx), oy + (yNeg ? -12 : 12), gx, { size: 10.5, bold: false, color: '#475569' });
    }
    for (let gy = ymin; gy <= ymax; gy++) {
        svg.appendChild(el('line', { x1: padL, y1: yPx(gy), x2: w - padR, y2: yPx(gy), stroke: gy === 0 ? '#334155' : '#e2e8f0', 'stroke-width': gy === 0 ? 1.7 : 1 }));
        if (gy !== 0) _m9Txt(svg, ox - 12, yPx(gy), gy, { size: 10.5, bold: false, color: '#475569', anchor: 'end' });
    }
    _m9Arrow(svg, padL - 6, oy, w - padR + 8, oy);
    _m9Arrow(svg, ox, h - padB + 4, ox, padT - 8);
    _m9Txt(svg, w - padR + 12, oy + 11, 'x', { size: 12, math: true });
    _m9Txt(svg, ox + 11, padT - 6, 'y', { size: 12, math: true });
    _m9Txt(svg, ox - 10, oy + (yNeg ? -10 : 12), 'O', { size: 11, math: true });

    const pts = [];
    for (let i = -30; i <= 30; i++) {
        const x = i * 0.1, y = a * x * x;
        if (y >= ymin - 0.3 && y <= ymax + 0.3) pts.push(`${xPx(x).toFixed(1)},${yPx(y).toFixed(1)}`);
    }
    svg.appendChild(el('polyline', { points: pts.join(' '), fill: 'none', stroke: '#2563eb', 'stroke-width': 2.7 }));

    if (p.lineK !== undefined) {
        const lk = p.lineK, lb = p.lineB ?? 0;
        svg.appendChild(el('line', { x1: xPx(-2.8), y1: yPx(lk * (-2.8) + lb), x2: xPx(2.8), y2: yPx(lk * 2.8 + lb), stroke: '#059669', 'stroke-width': 2.1 }));
    }

    const mx = p.ptX ?? 2, my = +(a * mx * mx).toFixed(1);
    const px = xPx(mx), py = yPx(my);
    svg.appendChild(el('line', { x1: px, y1: py, x2: px, y2: oy, stroke: '#dc2626', 'stroke-dasharray': '4 3', 'stroke-width': 1.5 }));
    svg.appendChild(el('line', { x1: px, y1: py, x2: ox, y2: py, stroke: '#dc2626', 'stroke-dasharray': '4 3', 'stroke-width': 1.5 }));
    svg.appendChild(el('circle', { cx: px, cy: py, r: 4.5, fill: '#dc2626', stroke: '#ffffff', 'stroke-width': 1.5 }));
    const lx = px + (mx >= 0 ? 27 : -27), ly = py + (yNeg ? 10 : -8);
    svg.appendChild(el('rect', { x: lx - 20, y: ly - 9, width: 40, height: 17, rx: 3, fill: 'rgba(255,255,255,0.92)' }));
    _m9Txt(svg, lx, ly, `(${mx}; ${my})`, { size: 11, color: '#dc2626' });
    _m9Txt(svg, xPx(-2.3), yPx(yNeg ? -4.5 : 4.8), '(P)', { size: 12, color: '#2563eb', math: true });
    return { svg, title: p.tag || 'Đồ thị Parabol (P): y = ax² trên lưới Oxy' };
}

function renderDataLinearSystemGraph(p = {}) {
    const { svg, w, h } = _m9Svg(400, 245);
    const xmin = -1.5, xmax = 5.5, ymin = -1.5, ymax = 5.5;
    const padL = 36, padR = 24, padT = 18, padB = 24;
    const xPx = (x) => padL + ((x - xmin) / (xmax - xmin)) * (w - padL - padR);
    const yPx = (y) => padT + ((ymax - y) / (ymax - ymin)) * (h - padT - padB);
    const ox = xPx(0), oy = yPx(0);

    for (let g = 0; g <= 5; g++) {
        svg.appendChild(el('line', { x1: xPx(g), y1: padT, x2: xPx(g), y2: h - padB, stroke: g === 0 ? '#334155' : '#e2e8f0', 'stroke-width': g === 0 ? 1.7 : 1 }));
        svg.appendChild(el('line', { x1: padL, y1: yPx(g), x2: w - padR, y2: yPx(g), stroke: g === 0 ? '#334155' : '#e2e8f0', 'stroke-width': g === 0 ? 1.7 : 1 }));
        if (g > 0) {
            _m9Txt(svg, xPx(g), oy + 12, g, { size: 10.5, bold: false, color: '#475569' });
            _m9Txt(svg, ox - 11, yPx(g), g, { size: 10.5, bold: false, color: '#475569', anchor: 'end' });
        }
    }
    _m9Arrow(svg, padL - 6, oy, w - padR + 8, oy);
    _m9Arrow(svg, ox, h - padB + 4, ox, padT - 8);
    _m9Txt(svg, w - padR + 12, oy + 11, 'x', { size: 12, math: true });
    _m9Txt(svg, ox + 11, padT - 6, 'y', { size: 12, math: true });
    _m9Txt(svg, ox - 10, oy + 12, 'O', { size: 11, math: true });

    const x0 = p.x0 ?? 2, y0 = p.y0 ?? 1;
    const d1y = (x) => y0 - (x - x0);
    const d2y = (x) => y0 + (x - x0);
    svg.appendChild(el('line', { x1: xPx(-0.8), y1: yPx(d1y(-0.8)), x2: xPx(4.8), y2: yPx(d1y(4.8)), stroke: '#2563eb', 'stroke-width': 2.5 }));
    svg.appendChild(el('line', { x1: xPx(-0.8), y1: yPx(d2y(-0.8)), x2: xPx(4.8), y2: yPx(d2y(4.8)), stroke: '#059669', 'stroke-width': 2.5 }));

    const px = xPx(x0), py = yPx(y0);
    svg.appendChild(el('line', { x1: px, y1: py, x2: px, y2: oy, stroke: '#dc2626', 'stroke-dasharray': '4 3', 'stroke-width': 1.7 }));
    svg.appendChild(el('line', { x1: px, y1: py, x2: ox, y2: py, stroke: '#dc2626', 'stroke-dasharray': '4 3', 'stroke-width': 1.7 }));
    svg.appendChild(el('circle', { cx: px, cy: py, r: 5, fill: '#dc2626', stroke: '#ffffff', 'stroke-width': 1.5 }));
    _m9Txt(svg, px + 14, py - 14, 'M', { size: 12.5, color: '#dc2626', math: true });
    _m9Txt(svg, xPx(4.3), yPx(d1y(4.3)) - 13, 'd₁', { size: 12, color: '#2563eb', math: true });
    _m9Txt(svg, xPx(4.3), yPx(d2y(4.3)) - 13, 'd₂', { size: 12, color: '#059669', math: true });
    return { svg, title: p.tag || 'Nghiệm hệ phương trình qua giao điểm M trên Oxy' };
}

function renderDataSolid3DDims(p = {}) {
    const { svg } = _m9PlainSvg(390, 235, 'Hình khối 3D gắn kích thước');
    const kind = p.kind || 'cylinder';

    if (kind === 'cone') {
        const cx = 180, apexY = 38, botY = 188, rx = 68, ry = 19;
        svg.appendChild(el('line', { x1: cx, y1: apexY, x2: cx - rx, y2: botY, stroke: '#0f172a', 'stroke-width': 2.2 }));
        svg.appendChild(el('line', { x1: cx, y1: apexY, x2: cx + rx, y2: botY, stroke: '#0f172a', 'stroke-width': 2.2 }));
        svg.appendChild(el('path', { d: `M ${cx - rx} ${botY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${botY}`, fill: 'none', stroke: '#0f172a', 'stroke-width': 2.2 }));
        svg.appendChild(el('path', { d: `M ${cx - rx} ${botY} A ${rx} ${ry} 0 0 1 ${cx + rx} ${botY}`, fill: 'none', stroke: '#64748b', 'stroke-dasharray': '4 3', 'stroke-width': 1.7 }));
        svg.appendChild(el('line', { x1: cx, y1: apexY, x2: cx, y2: botY, stroke: '#dc2626', 'stroke-dasharray': '4 3', 'stroke-width': 1.8 }));
        svg.appendChild(el('line', { x1: cx, y1: botY, x2: cx + rx, y2: botY, stroke: '#0284c7', 'stroke-width': 2 }));
        _m9RightSq(svg, { x: cx, y: botY }, { x: cx, y: apexY }, { x: cx + rx, y: botY }, 10, '#64748b');
        _m9Txt(svg, cx - 8, apexY - 11, 'S', { size: 12.5, math: true });
        _m9Txt(svg, cx - 10, botY - 10, 'O', { size: 12, math: true });
        if (p.h) {
            svg.appendChild(el('rect', { x: cx - 64, y: (apexY + botY) / 2 + 4, width: 58, height: 18, rx: 3, fill: 'rgba(255,255,255,0.9)' }));
            _m9Txt(svg, cx - 8, (apexY + botY) / 2 + 13, `h = ${p.h} cm`, { size: 11.5, color: '#dc2626', anchor: 'end' });
        }
        if (p.r) _m9Txt(svg, cx + rx / 2, botY + ry + 13, `r = ${p.r} cm`, { size: 11.5, color: '#0284c7' });
        if (p.l) _m9Txt(svg, cx + rx * 0.56 + 14, (apexY + botY) / 2 - 8, `l = ${p.l} cm`, { size: 11.5, color: '#059669', anchor: 'start' });
        return { svg, title: p.tag || 'Hình nón với các kích thước trực tiếp' };
    }

    if (kind === 'sphere') {
        const cx = 190, cy = 118, r = 74;
        svg.appendChild(el('circle', { cx, cy, r, fill: 'rgba(14,165,233,0.1)', stroke: '#0f172a', 'stroke-width': 2.2 }));
        svg.appendChild(el('path', { d: `M ${cx - r} ${cy} A ${r} 20 0 0 0 ${cx + r} ${cy}`, fill: 'none', stroke: '#334155', 'stroke-width': 1.6 }));
        svg.appendChild(el('path', { d: `M ${cx - r} ${cy} A ${r} 20 0 0 1 ${cx + r} ${cy}`, fill: 'none', stroke: '#64748b', 'stroke-dasharray': '4 3', 'stroke-width': 1.5 }));
        svg.appendChild(el('line', { x1: cx, y1: cy, x2: cx + r * 0.78, y2: cy - r * 0.52, stroke: '#dc2626', 'stroke-width': 2.2 }));
        svg.appendChild(el('circle', { cx, cy, r: 3.5, fill: '#0f172a' }));
        _m9Txt(svg, cx - 11, cy + 12, 'O', { size: 12, math: true });
        _m9Txt(svg, cx + 34, cy - 32, `R = ${p.r} cm`, { size: 12.5, color: '#dc2626' });
        return { svg, title: p.tag || 'Hình cầu có bán kính R' };
    }

    const cx = 175, topY = 48, botY = 182, rx = 62, ry = 18;
    svg.appendChild(el('line', { x1: cx - rx, y1: topY, x2: cx - rx, y2: botY, stroke: '#0f172a', 'stroke-width': 2.2 }));
    svg.appendChild(el('line', { x1: cx + rx, y1: topY, x2: cx + rx, y2: botY, stroke: '#0f172a', 'stroke-width': 2.2 }));
    svg.appendChild(el('ellipse', { cx, cy: topY, rx, ry, fill: 'rgba(14,165,233,0.12)', stroke: '#0f172a', 'stroke-width': 2.2 }));
    svg.appendChild(el('path', { d: `M ${cx - rx} ${botY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${botY}`, fill: 'none', stroke: '#0f172a', 'stroke-width': 2.2 }));
    svg.appendChild(el('path', { d: `M ${cx - rx} ${botY} A ${rx} ${ry} 0 0 1 ${cx + rx} ${botY}`, fill: 'none', stroke: '#64748b', 'stroke-dasharray': '4 3', 'stroke-width': 1.7 }));
    svg.appendChild(el('line', { x1: cx, y1: topY, x2: cx, y2: botY, stroke: '#94a3b8', 'stroke-dasharray': '4 3', 'stroke-width': 1.4 }));
    svg.appendChild(el('line', { x1: cx, y1: topY, x2: cx + rx, y2: topY, stroke: '#0284c7', 'stroke-width': 2 }));
    svg.appendChild(el('circle', { cx, cy: topY, r: 2.8, fill: '#0284c7' }));
    _m9Txt(svg, cx + rx / 2, topY - 14, `r = ${p.r} cm`, { size: 11.5, color: '#0284c7' });
    _m9Txt(svg, cx + rx + 14, (topY + botY) / 2, `h = ${p.h} cm`, { size: 11.5, color: '#dc2626', anchor: 'start' });
    return { svg, title: p.tag || 'Hình trụ có kích thước trực tiếp' };
}

function renderDataStatChart(p = {}) {
    if (p.mode === 'pie') {
        const { svg } = _m9PlainSvg(410, 235, 'Biểu đồ hình quạt tròn thống kê');
        const labels = p.labels || ['Giỏi', 'Khá', 'Đạt', 'Cần cố gắng'];
        const values = p.values || [25, 45, 22, 8];
        const total = values.reduce((s, v) => s + v, 0) || 100;
        const cx = 122, cy = 120, R = 82;
        const cols = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
        let acc = -Math.PI / 2;
        values.forEach((v, i) => {
            const ang = (v / total) * 2 * Math.PI;
            const end = acc + ang;
            const x1 = cx + R * Math.cos(acc), y1 = cy + R * Math.sin(acc);
            const x2 = cx + R * Math.cos(end), y2 = cy + R * Math.sin(end);
            const large = ang > Math.PI ? 1 : 0;
            svg.appendChild(el('path', {
                d: `M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`,
                fill: cols[i % cols.length], stroke: '#ffffff', 'stroke-width': 2
            }));
            const mid = acc + ang / 2;
            const pct = Math.round((v / total) * 100);
            if (pct >= 8) _m9Txt(svg, cx + R * 0.62 * Math.cos(mid), cy + R * 0.62 * Math.sin(mid), `${pct}%`, { size: 11, color: '#ffffff' });
            acc = end;
        });
        labels.forEach((lb, i) => {
            const ly = 56 + i * 32;
            svg.appendChild(el('rect', { x: 236, y: ly - 7, width: 14, height: 14, rx: 3, fill: cols[i % cols.length] }));
            _m9Txt(svg, 258, ly, `${lb}: ${values[i]}%`, { size: 11.5, anchor: 'start', bold: false, color: '#1e293b' });
        });
        return { svg, title: p.tag || 'Biểu đồ hình quạt tròn tỉ lệ' };
    }

    const { svg, w, h } = _m9Svg(410, 235);
    const labels = p.labels || ['Tốt', 'Khá', 'Đạt', 'Chưa đạt'];
    const values = p.values || [12, 18, 8, 2];
    const maxV = Math.max(...values, 10) * 1.25;
    const padL = 48, padR = 22, padT = 26, padB = 38;
    const plotW = w - padL - padR, plotH = h - padT - padB;
    svg.appendChild(el('line', { x1: padL, y1: padT, x2: padL, y2: h - padB, stroke: '#334155', 'stroke-width': 1.8 }));
    svg.appendChild(el('line', { x1: padL, y1: h - padB, x2: w - padR, y2: h - padB, stroke: '#334155', 'stroke-width': 1.8 }));
    const step = plotW / values.length;
    const bw = p.histogram ? step - 2 : step * 0.56;
    const cols = ['#10b981', '#2563eb', '#f59e0b', '#ef4444', '#8b5cf6'];
    values.forEach((val, i) => {
        const bh = (val / maxV) * plotH;
        const bx = padL + i * step + (step - bw) / 2;
        const by = h - padB - bh;
        svg.appendChild(el('rect', { x: bx, y: by, width: bw, height: bh, fill: cols[i % cols.length], opacity: 0.85, rx: p.histogram ? 1 : 4, stroke: p.histogram ? '#1e293b' : 'none', 'stroke-width': 1 }));
        _m9Txt(svg, bx + bw / 2, by - 10, val, { size: 12, color: '#0f172a' });
        _m9Txt(svg, bx + bw / 2, h - padB + 16, labels[i], { size: 10.5, color: '#334155' });
    });
    _m9Txt(svg, 22, 118, p.yAxisLabel || 'Số HS', { size: 10.5, color: '#475569' });
    return { svg, title: p.tag || 'Biểu đồ cột thống kê số liệu' };
}

function renderDataCircleSector(p = {}) {
    const { svg } = _m9PlainSvg(390, 230, 'Hình quạt tròn / vành khuyên');
    const cx = 195, cy = 122;
    if (p.mode === 'annulus') {
        const R = 82, r = Math.max(26, Math.min(62, Math.round(R * ((p.r || 3) / (p.R || 6)))));
        svg.appendChild(el('circle', { cx, cy, r: R, fill: 'rgba(16,185,129,0.24)', stroke: '#059669', 'stroke-width': 2.2 }));
        svg.appendChild(el('circle', { cx, cy, r, fill: '#ffffff', stroke: '#0f172a', 'stroke-width': 2 }));
        svg.appendChild(el('line', { x1: cx, y1: cy, x2: cx + r, y2: cy, stroke: '#2563eb', 'stroke-width': 2 }));
        svg.appendChild(el('line', { x1: cx, y1: cy, x2: cx - R * 0.85, y2: cy - R * 0.52, stroke: '#dc2626', 'stroke-width': 2 }));
        svg.appendChild(el('circle', { cx, cy, r: 3.4, fill: '#0f172a' }));
        _m9Txt(svg, cx - 10, cy + 12, 'O', { size: 12, math: true });
        svg.appendChild(el('rect', { x: cx + r / 2 - 28, y: cy - 21, width: 56, height: 17, rx: 3, fill: 'rgba(255,255,255,0.9)' }));
        _m9Txt(svg, cx + r / 2, cy - 12, `r = ${p.r} cm`, { size: 11, color: '#2563eb' });
        const rxL = cx - R * 0.64, ryL = cy - R * 0.44;
        svg.appendChild(el('rect', { x: rxL - 29, y: ryL - 9, width: 58, height: 17, rx: 3, fill: 'rgba(255,255,255,0.9)' }));
        _m9Txt(svg, rxL, ryL, `R = ${p.R} cm`, { size: 11.5, color: '#dc2626' });
        return { svg, title: p.tag || 'Hình vành khuyên gắn hai bán kính' };
    }

    const R = 82, deg = p.deg ?? 120;
    const rad = (deg * Math.PI) / 180;
    const x2 = cx + R * Math.cos(rad), y2 = cy - R * Math.sin(rad);
    const large = deg > 180 ? 1 : 0;
    svg.appendChild(el('circle', { cx, cy, r: R, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.6 }));
    svg.appendChild(el('path', {
        d: `M ${cx} ${cy} L ${cx + R} ${cy} A ${R} ${R} 0 ${large} 0 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`,
        fill: 'rgba(16,185,129,0.28)', stroke: '#059669', 'stroke-width': 2.2
    }));
    _m9Txt(svg, cx - 12, cy + 12, 'O', { size: 12, math: true });
    _m9Txt(svg, cx + 26, cy - 18, `${deg}°`, { size: 12.5, color: '#dc2626' });
    _m9Txt(svg, cx + R / 2 + 4, cy + 16, `R = ${p.R} cm`, { size: 12, color: '#0284c7' });
    return { svg, title: p.tag || 'Hình quạt tròn gắn góc & bán kính' };
}

function renderDataTheodoliteReal(p = {}) {
    const { svg } = _m9PlainSvg(420, 240, 'Đo chiều cao bằng giác kế');
    const gy = 202;
    svg.appendChild(el('line', { x1: 24, y1: gy, x2: 396, y2: gy, stroke: '#475569', 'stroke-width': 2 }));
    for (let hx = 34; hx < 392; hx += 18) {
        svg.appendChild(el('line', { x1: hx, y1: gy, x2: hx - 6, y2: gy + 7, stroke: '#cbd5e1', 'stroke-width': 1.2 }));
    }

    if (p.twoPoints) {
        const A = { x: 318, y: gy }, B = { x: 318, y: 46 };
        const C = { x: 184, y: gy }, D = { x: 64, y: gy };
        // Building/tower body at right
        svg.appendChild(el('rect', { x: 312, y: 58, width: 20, height: gy - 58, fill: '#e2e8f0', stroke: '#334155', 'stroke-width': 1.6 }));
        svg.appendChild(el('line', { x1: 318, y1: 46, x2: 318, y2: 58, stroke: '#dc2626', 'stroke-width': 2.2 }));
        svg.appendChild(el('line', { x1: D.x, y1: D.y, x2: B.x, y2: B.y, stroke: '#0284c7', 'stroke-width': 2 }));
        svg.appendChild(el('line', { x1: C.x, y1: C.y, x2: B.x, y2: B.y, stroke: '#059669', 'stroke-width': 2 }));
        _m9RightSq(svg, A, B, C, 10, '#334155');
        svg.appendChild(el('path', { d: `M ${D.x + 34} ${D.y} A 34 34 0 0 0 ${D.x + 30} ${D.y - 16}`, fill: 'none', stroke: '#0284c7', 'stroke-width': 1.8 }));
        svg.appendChild(el('path', { d: `M ${C.x + 28} ${C.y} A 28 28 0 0 0 ${C.x + 21} ${C.y - 19}`, fill: 'none', stroke: '#059669', 'stroke-width': 1.8 }));
        _m9Txt(svg, D.x - 10, D.y + 13, 'D', { size: 12, math: true });
        _m9Txt(svg, C.x, C.y + 13, 'C', { size: 12, math: true });
        _m9Txt(svg, A.x - 10, A.y + 13, 'A', { size: 12, math: true });
        _m9Txt(svg, B.x - 10, B.y - 8, 'B', { size: 12, math: true });
        _m9Txt(svg, D.x + 48, D.y - 11, `${p.angD || 30}°`, { size: 11, color: '#0284c7' });
        _m9Txt(svg, C.x + 42, C.y - 14, `${p.angC || 45}°`, { size: 11, color: '#059669' });
        _m9Txt(svg, (D.x + C.x) / 2, gy + 18, `CD = ${p.cdDist || 20} m`, { size: 11.5, color: '#7c3aed' });
        _m9Txt(svg, 354, 126, 'h = ?', { size: 13, color: '#dc2626', anchor: 'start' });
        return { svg, title: p.tag || 'Đo chiều cao công trình từ hai điểm C, D' };
    }

    // Theodolite with eye height
    const mx = 84, my = 168, ax = 304, by = 44;
    svg.appendChild(el('line', { x1: mx - 12, y1: gy, x2: mx, y2: my, stroke: '#334155', 'stroke-width': 2 }));
    svg.appendChild(el('line', { x1: mx + 12, y1: gy, x2: mx, y2: my, stroke: '#334155', 'stroke-width': 2 }));
    svg.appendChild(el('line', { x1: mx, y1: gy, x2: mx, y2: my, stroke: '#64748b', 'stroke-dasharray': '3 2', 'stroke-width': 1.5 }));
    svg.appendChild(el('rect', { x: mx - 7, y: my - 5, width: 16, height: 8, rx: 2, fill: '#0284c7' }));
    svg.appendChild(el('rect', { x: ax - 9, y: 54, width: 18, height: gy - 54, fill: '#e2e8f0', stroke: '#334155', 'stroke-width': 1.6 }));
    svg.appendChild(el('line', { x1: ax, y1: by, x2: ax, y2: 54, stroke: '#dc2626', 'stroke-width': 2.2 }));
    svg.appendChild(el('line', { x1: mx, y1: my, x2: ax, y2: my, stroke: '#64748b', 'stroke-dasharray': '5 3', 'stroke-width': 1.6 }));
    svg.appendChild(el('line', { x1: mx, y1: my, x2: ax, y2: by, stroke: '#0284c7', 'stroke-width': 2.2 }));
    _m9RightSq(svg, { x: ax, y: my }, { x: ax, y: by }, { x: mx, y: my }, 10, '#0284c7');
    svg.appendChild(el('path', { d: `M ${mx + 38} ${my} A 38 38 0 0 0 ${mx + 32} ${my - 20}`, fill: 'none', stroke: '#d97706', 'stroke-width': 2 }));
    _m9Txt(svg, 56, (my + gy) / 2, p.eyeHLabel || '1,5 m', { size: 11, color: '#0369a1', anchor: 'end' });
    _m9Txt(svg, mx + 54, my - 13, `${p.angle || 35}°`, { size: 11.5, color: '#b45309' });
    _m9Txt(svg, (mx + ax) / 2, gy + 17, `${p.dist || 24} m`, { size: 12, color: '#059669' });
    // Full height bracket on right
    svg.appendChild(el('line', { x1: 342, y1: by, x2: 342, y2: gy, stroke: '#dc2626', 'stroke-width': 1.6 }));
    svg.appendChild(el('line', { x1: 336, y1: by, x2: 348, y2: by, stroke: '#dc2626', 'stroke-width': 1.6 }));
    svg.appendChild(el('line', { x1: 336, y1: gy, x2: 348, y2: gy, stroke: '#dc2626', 'stroke-width': 1.6 }));
    _m9Txt(svg, 354, (by + gy) / 2, 'h = ?', { size: 13, color: '#dc2626', anchor: 'start' });
    return { svg, title: p.tag || 'Đo chiều cao bằng giác kế (có chiều cao mắt)' };
}

function renderDataTangentSecant(p = {}) {
    const { svg } = _m9PlainSvg(410, 235, 'Tiếp tuyến và cát tuyến đường tròn');
    const O = { x: 132, y: 126 }, R = 64, M = { x: 338, y: 126 };
    svg.appendChild(el('circle', { cx: O.x, cy: O.y, r: R, fill: 'rgba(14,165,233,0.06)', stroke: '#0f172a', 'stroke-width': 2.2 }));
    const cosA = R / (M.x - O.x), sinA = Math.sqrt(1 - cosA * cosA);
    const A = { x: O.x + R * cosA, y: O.y - R * sinA };
    svg.appendChild(el('line', { x1: M.x, y1: M.y, x2: A.x, y2: A.y, stroke: '#0284c7', 'stroke-width': 2.3 }));
    if (p.showRadius !== false) {
        svg.appendChild(el('line', { x1: O.x, y1: O.y, x2: A.x, y2: A.y, stroke: '#94a3b8', 'stroke-dasharray': '4 3', 'stroke-width': 1.5 }));
        _m9RightSq(svg, A, O, M, 9, '#0284c7');
    }
    const th = 16 * Math.PI / 180;
    const ux = -Math.cos(th), uy = Math.sin(th);
    const dx = M.x - O.x; // M.y === O.y
    const bHalf = dx * ux; // dot((M-O), u)
    const cTerm = dx * dx - R * R;
    const disc = Math.sqrt(Math.max(1, bHalf * bHalf - cTerm));
    const tC = -bHalf - disc, tD = -bHalf + disc;
    const C = { x: M.x + tC * ux, y: M.y + tC * uy };
    const D = { x: M.x + tD * ux, y: M.y + tD * uy };
    svg.appendChild(el('line', { x1: M.x, y1: M.y, x2: D.x, y2: D.y, stroke: '#0f172a', 'stroke-width': 2.1 }));

    [['O', O, -12, -8], ['A', A, -2, -13], ['C', C, -6, -13], ['D', D, -15, 2], ['M', M, 14, 0]].forEach(([lbl, pt, ox, oy]) => {
        svg.appendChild(el('circle', { cx: pt.x, cy: pt.y, r: 3.6, fill: '#0f172a' }));
        _m9Txt(svg, pt.x + ox, pt.y + oy, lbl, { size: 12.5, math: true });
    });
    _m9Txt(svg, (M.x + A.x) / 2 + 12, (M.y + A.y) / 2 - 14, p.maLabel || 'MA = ?', { size: 12.5, color: (p.maLabel || '?').includes('?') ? '#dc2626' : '#0284c7' });
    _m9Txt(svg, (M.x + C.x) / 2 + 4, (M.y + C.y) / 2 + 16, p.mcLabel || `MC = ${p.mc || 4} cm`, { size: 11.5, color: '#059669' });
    _m9Txt(svg, (C.x + D.x) / 2 + 10, (C.y + D.y) / 2 + 21, p.cdLabel || `CD = ${p.cd || 5} cm`, { size: 11.5, color: '#7c3aed' });
    return { svg, title: p.tag || 'Tiếp tuyến và cát tuyến đường tròn (O)' };
}

function renderDataAltitudeOrthocenter(p = {}) {
    const { svg } = _m9PlainSvg(400, 240, 'Đường cao tam giác & trực tâm');
    const A = { x: 185, y: 36 }, B = { x: 80, y: 196 }, C = { x: 318, y: 196 };
    const proj = (P, U, V) => {
        const vx = V.x - U.x, vy = V.y - U.y;
        const t = ((P.x - U.x) * vx + (P.y - U.y) * vy) / (vx * vx + vy * vy);
        return { x: U.x + t * vx, y: U.y + t * vy };
    };
    const E = proj(B, A, C), F = proj(C, A, B);
    const a1 = E.y - B.y, b1 = B.x - E.x, c1 = a1 * B.x + b1 * B.y;
    const a2 = F.y - C.y, b2 = C.x - F.x, c2 = a2 * C.x + b2 * C.y;
    const det = a1 * b2 - a2 * b1;
    const H = { x: (c1 * b2 - c2 * b1) / det, y: (a1 * c2 - a2 * c1) / det };

    if (p.showCircle) {
        const dd = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
        const ox = ((A.x ** 2 + A.y ** 2) * (B.y - C.y) + (B.x ** 2 + B.y ** 2) * (C.y - A.y) + (C.x ** 2 + C.y ** 2) * (A.y - B.y)) / dd;
        const oy = ((A.x ** 2 + A.y ** 2) * (C.x - B.x) + (B.x ** 2 + B.y ** 2) * (A.x - C.x) + (C.x ** 2 + C.y ** 2) * (B.x - A.x)) / dd;
        const r = Math.hypot(A.x - ox, A.y - oy);
        svg.appendChild(el('circle', { cx: ox, cy: oy, r, fill: 'none', stroke: '#cbd5e1', 'stroke-dasharray': '5 4', 'stroke-width': 1.5 }));
    }

    svg.appendChild(el('polygon', { points: `${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`, fill: 'rgba(14,165,233,0.06)', stroke: '#0f172a', 'stroke-width': 2.2 }));
    svg.appendChild(el('line', { x1: B.x, y1: B.y, x2: E.x, y2: E.y, stroke: '#0284c7', 'stroke-width': 1.9 }));
    svg.appendChild(el('line', { x1: C.x, y1: C.y, x2: F.x, y2: F.y, stroke: '#0284c7', 'stroke-width': 1.9 }));
    _m9RightSq(svg, E, B, C, 9, '#0284c7');
    _m9RightSq(svg, F, C, B, 9, '#0284c7');

    [['A', A, 0, -13], ['B', B, -13, 8], ['C', C, 13, 8], ['E', E, 13, -6], ['F', F, -13, -6], ['H', H, 0, -14]].forEach(([lbl, pt, ox, oy]) => {
        svg.appendChild(el('circle', { cx: pt.x, cy: pt.y, r: 3.3, fill: lbl === 'H' ? '#dc2626' : '#0f172a' }));
        _m9Txt(svg, pt.x + ox, pt.y + oy, lbl, { size: 12, color: lbl === 'H' ? '#dc2626' : '#0f172a', math: true });
    });
    _m9Txt(svg, A.x, A.y + 32, `${p.angA || 64}°`, { size: 11.5, color: '#059669' });
    svg.appendChild(el('path', { d: `M ${(H.x - 16).toFixed(1)} ${(H.y + 10).toFixed(1)} A 19 19 0 0 0 ${(H.x + 16).toFixed(1)} ${(H.y + 10).toFixed(1)}`, fill: 'none', stroke: '#dc2626', 'stroke-width': 1.8 }));
    svg.appendChild(el('rect', { x: H.x - 36, y: H.y + 15, width: 72, height: 20, rx: 4, fill: 'rgba(255,255,255,0.9)' }));
    _m9Txt(svg, H.x, H.y + 25, p.qLabel || '?', { size: 12.5, color: '#dc2626' });
    return { svg, title: p.tag || 'Hai đường cao BE, CF và trực tâm H' };
}

function renderDataSolidCompositeReal(p = {}) {
    const { svg } = _m9PlainSvg(410, 240, 'Hình khối tổng hợp thực tế');
    const kind = p.kind || 'tennis_tube';

    if (kind === 'tennis_tube') {
        const cx = 148, rx = 31, topY = 30, botY = 216;
        svg.appendChild(el('ellipse', { cx, cy: botY, rx, ry: 9, fill: 'rgba(148,163,184,0.2)', stroke: '#334155', 'stroke-width': 1.8 }));
        [62, 124, 186].forEach((cy) => {
            svg.appendChild(el('circle', { cx, cy, r: 29.5, fill: 'rgba(163,230,53,0.45)', stroke: '#65a30d', 'stroke-width': 1.8 }));
            svg.appendChild(el('path', { d: `M ${cx - 21} ${cy - 18} A 26 26 0 0 1 ${cx + 12} ${cy + 23}`, fill: 'none', stroke: '#ffffff', 'stroke-width': 1.8 }));
        });
        svg.appendChild(el('line', { x1: cx - rx, y1: topY, x2: cx - rx, y2: botY, stroke: '#0f172a', 'stroke-width': 2 }));
        svg.appendChild(el('line', { x1: cx + rx, y1: topY, x2: cx + rx, y2: botY, stroke: '#0f172a', 'stroke-width': 2 }));
        svg.appendChild(el('ellipse', { cx, cy: topY, rx, ry: 9, fill: 'rgba(14,165,233,0.12)', stroke: '#0f172a', 'stroke-width': 1.8 }));
        svg.appendChild(el('line', { x1: 212, y1: topY, x2: 212, y2: botY, stroke: '#dc2626', 'stroke-width': 1.6 }));
        _m9Txt(svg, 224, 122, `3 bóng khít R = ${p.r || 3.2} cm`, { size: 11.5, color: '#0f172a', anchor: 'start' });
        _m9Txt(svg, 224, 146, 'V_trống = ?', { size: 13, color: '#dc2626', anchor: 'start' });
        return { svg, title: p.tag || 'Ống trụ đựng 3 quả bóng tiếp xúc khít' };
    }

    if (kind === 'water_rise') {
        const cx = 148, rx = 62, topY = 36, botY = 204, y1 = 152, y2 = 118;
        svg.appendChild(el('rect', { x: cx - rx, y: y2, width: rx * 2, height: botY - y2, fill: 'rgba(56,189,248,0.22)' }));
        svg.appendChild(el('rect', { x: cx - rx, y: y1, width: rx * 2, height: botY - y1, fill: 'rgba(14,165,233,0.28)' }));
        svg.appendChild(el('circle', { cx, cy: 178, r: 22, fill: '#94a3b8', stroke: '#334155', 'stroke-width': 1.8 }));
        svg.appendChild(el('line', { x1: cx - rx, y1: topY, x2: cx - rx, y2: botY, stroke: '#0f172a', 'stroke-width': 2.2 }));
        svg.appendChild(el('line', { x1: cx + rx, y1: topY, x2: cx + rx, y2: botY, stroke: '#0f172a', 'stroke-width': 2.2 }));
        svg.appendChild(el('ellipse', { cx, cy: topY, rx, ry: 14, fill: 'none', stroke: '#0f172a', 'stroke-width': 1.8 }));
        svg.appendChild(el('ellipse', { cx, cy: botY, rx, ry: 14, fill: 'none', stroke: '#0f172a', 'stroke-width': 2 }));
        svg.appendChild(el('line', { x1: cx - rx, y1: y1, x2: cx + rx, y2: y1, stroke: '#0284c7', 'stroke-dasharray': '4 3', 'stroke-width': 1.5 }));
        svg.appendChild(el('line', { x1: cx - rx, y1: y2, x2: cx + rx, y2: y2, stroke: '#0284c7', 'stroke-width': 1.9 }));
        svg.appendChild(el('line', { x1: cx + rx + 12, y1: y2, x2: cx + rx + 12, y2: y1, stroke: '#dc2626', 'stroke-width': 2 }));
        _m9Txt(svg, cx + rx + 22, (y1 + y2) / 2, p.dhLabel || 'Δh = ?', { size: 12.5, color: '#dc2626', anchor: 'start' });
        _m9Txt(svg, cx + rx + 22, 66, `r_trụ = ${p.Rc || 6} cm`, { size: 11.5, color: '#0284c7', anchor: 'start' });
        _m9Txt(svg, cx + rx + 22, 182, `R_bi = ${p.rb || 3} cm`, { size: 11.5, color: '#334155', anchor: 'start' });
        return { svg, title: p.tag || 'Mực nước dâng khi thả chìm khối cầu' };
    }

    // silo_cone_cyl
    const cx = 160, rx = 58, apexY = 38, midY = 102, botY = 200;
    svg.appendChild(el('polygon', { points: `${cx},${apexY} ${cx - rx},${midY} ${cx + rx},${midY}`, fill: 'rgba(245,158,11,0.16)', stroke: '#0f172a', 'stroke-width': 2 }));
    svg.appendChild(el('line', { x1: cx - rx, y1: midY, x2: cx - rx, y2: botY, stroke: '#0f172a', 'stroke-width': 2.1 }));
    svg.appendChild(el('line', { x1: cx + rx, y1: midY, x2: cx + rx, y2: botY, stroke: '#0f172a', 'stroke-width': 2.1 }));
    svg.appendChild(el('path', { d: `M ${cx - rx} ${botY} A ${rx} 15 0 0 0 ${cx + rx} ${botY}`, fill: 'none', stroke: '#0f172a', 'stroke-width': 2.1 }));
    svg.appendChild(el('line', { x1: cx, y1: apexY, x2: cx, y2: botY, stroke: '#64748b', 'stroke-dasharray': '4 3', 'stroke-width': 1.5 }));
    svg.appendChild(el('line', { x1: cx, y1: midY, x2: cx + rx, y2: midY, stroke: '#0284c7', 'stroke-width': 1.9 }));
    _m9Txt(svg, cx + rx * 0.56, midY + 13, `r = ${p.r || 3} m`, { size: 11.5, color: '#0284c7' });
    _m9Txt(svg, cx + rx + 16, (midY + botY) / 2, `h₁ = ${p.h1 || 6} m`, { size: 12, color: '#059669', anchor: 'start' });
    _m9Txt(svg, cx + rx + 16, (apexY + midY) / 2, `h₂ = ${p.h2 || 4} m`, { size: 12, color: '#dc2626', anchor: 'start' });
    return { svg, title: p.tag || 'Tháp chứa gồm hình trụ & mái hình nón' };
}

function renderDataProbSpinnerUrn(p = {}) {
    const { svg } = _m9PlainSvg(415, 235, 'Mô hình xác suất vòng quay / hộp bi');
    if (p.mode === 'urn') {
        const boxes = [
            { title: p.title1 || 'Hộp I', items: p.box1 || [1, 2, 3, 4], x: 30 },
            { title: p.title2 || 'Hộp II', items: p.box2 || [2, 3, 5, 6], x: 222 }
        ];
        const bCols = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
        boxes.forEach((bx) => {
            svg.appendChild(el('rect', { x: bx.x, y: 42, width: 162, height: 158, rx: 10, fill: '#f8fafc', stroke: '#334155', 'stroke-width': 2 }));
            _m9Txt(svg, bx.x + 81, 26, bx.title, { size: 12.5, color: '#0f172a' });
            bx.items.forEach((val, i) => {
                const col = i % 3, row = Math.floor(i / 3);
                const cx = bx.x + 36 + col * 45, cy = 88 + row * 56;
                svg.appendChild(el('circle', { cx, cy, r: 17, fill: bCols[i % bCols.length], opacity: 0.9 }));
                _m9Txt(svg, cx, cy, String(val), { size: 13, color: '#ffffff' });
            });
        });
        return { svg, title: p.tag || 'Hai hộp chứa các quả cầu đánh số' };
    }

    const n = p.n || 8;
    const labels = p.labels || Array.from({ length: n }, (_, i) => i + 1);
    const cx = 140, cy = 124, R = 82;
    const cols = ['#dbeafe', '#dcfce7', '#fef3c7', '#fce7f3', '#ede9fe', '#ffedd5', '#cffafe', '#fee2e2'];
    for (let i = 0; i < n; i++) {
        const a1 = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        const a2 = -Math.PI / 2 + ((i + 1) * 2 * Math.PI) / n;
        const x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
        const x2 = cx + R * Math.cos(a2), y2 = cy + R * Math.sin(a2);
        svg.appendChild(el('path', {
            d: `M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`,
            fill: cols[i % cols.length], stroke: '#334155', 'stroke-width': 1.5
        }));
        const mid = (a1 + a2) / 2;
        _m9Txt(svg, cx + R * 0.65 * Math.cos(mid), cy + R * 0.65 * Math.sin(mid), labels[i], { size: 12.5, color: '#0f172a' });
    }
    svg.appendChild(el('circle', { cx, cy, r: 8, fill: '#0f172a' }));
    svg.appendChild(el('polygon', { points: `${cx},36 ${cx - 8},18 ${cx + 8},18`, fill: '#dc2626' }));
    svg.appendChild(el('rect', { x: 244, y: 74, width: 154, height: 92, rx: 8, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.4 }));
    _m9Txt(svg, 321, 98, `Đĩa quay ${n} phần`, { size: 12, color: '#0f172a' });
    _m9Txt(svg, 321, 122, 'đồng khả năng', { size: 11.5, bold: false, color: '#475569' });
    _m9Txt(svg, 321, 146, p.eventHint || 'Tính P(A) = ?', { size: 12, color: '#dc2626' });
    return { svg, title: p.tag || 'Vòng quay may mắn xác suất' };
}

export function renderMath9FigureSvg(figureSpec) {
    if (!figureSpec || !figureSpec.type) return null;
    const p = figureSpec.params || {};
    switch (figureSpec.type) {
        case 'trig_right_triangle': return renderDataTrigRightTriangle(p);
        case 'circle_angle_chord': return renderDataCircleAngleChord(p);
        case 'parabola_line_grid': return renderDataParabolaGrid(p);
        case 'linear_system_graph': return renderDataLinearSystemGraph(p);
        case 'solid_3d_dims': return renderDataSolid3DDims(p);
        case 'stat_bar_pie_chart': return renderDataStatChart(p);
        case 'circle_sector_shaded': return renderDataCircleSector(p);
        case 'trig_theodolite_real': return renderDataTheodoliteReal(p);
        case 'circle_tangent_secant': return renderDataTangentSecant(p);
        case 'circle_altitude_orthocenter': return renderDataAltitudeOrthocenter(p);
        case 'solid_composite_real': return renderDataSolidCompositeReal(p);
        case 'prob_spinner_urn': return renderDataProbSpinnerUrn(p);
        case 'vietjack_svg': return renderCustomVietJackSvg(p);
        default: return null;
    }
}

function renderCustomVietJackSvg(p = {}) {
    if (!p.svg || typeof DOMParser === 'undefined') return null;
    const doc = new DOMParser().parseFromString(String(p.svg), 'image/svg+xml');
    const svgEl = doc.querySelector('svg');
    if (!svgEl || doc.querySelector('parsererror')) return null;
    if (!svgEl.getAttribute('class')) svgEl.setAttribute('class', 'geometry-svg');
    return { title: p.tag || p.caption || 'Hình vẽ bài tập', svg: svgEl };
}

if (typeof window !== 'undefined') {
    window.renderMath9FigureSvg = renderMath9FigureSvg;
}

export function createGeometryCard(questionHtml, explainHtml = '', isSolution = false, figureSpec = null) {
    let result = null;
    let isExplicitData = false;
    if (figureSpec) {
        if (isSolution) return null;
        result = renderMath9FigureSvg(figureSpec);
        isExplicitData = true;
    } else {
        if (!isSolution) return null;
        const qText = cleanText(questionHtml);
        const exText = cleanText(explainHtml);
        result = detectAndRender(qText, exText, true);
    }
    if (!result) return null;

    const card = document.createElement('div');
    card.className = `geometry-card${isSolution ? ' solution-diagram' : ''}`;

    const header = document.createElement('div');
    header.className = 'geometry-header';
    const titleStr = (isExplicitData && figureSpec.caption) ? figureSpec.caption : result.title;
    header.innerHTML = `
        <span class="geometry-badge">
            ${isExplicitData ? '📊 Hình bài tập' : (isSolution ? '✨ Hình lời giải (vẽ thêm)' : '📐 Hình minh họa bài tập')} · ${titleStr}
        </span>
        <div class="geometry-actions">
            <button type="button" class="geometry-action-btn geo-zoom-btn">Phóng to</button>
            <button type="button" class="geometry-action-btn geo-toggle-btn">Ẩn hình</button>
        </div>
    `;

    const svgWrap = document.createElement('div');
    svgWrap.className = 'geometry-svg-wrap';
    svgWrap.appendChild(result.svg);

    card.appendChild(header);
    card.appendChild(svgWrap);

    if (isSolution) {
        const legend = document.createElement('div');
        legend.className = 'geometry-legend';
        legend.innerHTML = `
            <span class="legend-item"><span class="legend-line"></span>Đề bài cho trước</span>
            <span class="legend-item"><span class="legend-line added"></span>Đường vẽ thêm / Kết quả</span>
        `;
        card.appendChild(legend);
    }

    const zoomBtn = header.querySelector('.geo-zoom-btn');
    const toggleBtn = header.querySelector('.geo-toggle-btn');

    zoomBtn.addEventListener('click', () => {
        const expanded = card.classList.toggle('expanded');
        zoomBtn.textContent = expanded ? 'Thu nhỏ' : 'Phóng to';
    });

    toggleBtn.addEventListener('click', () => {
        const hidden = svgWrap.classList.toggle('hidden');
        toggleBtn.textContent = hidden ? 'Hiện hình' : 'Ẩn hình';
    });

    return card;
}
