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

function drawLabel(svg, p, text, opts = {}) {
    const { size = 12, bold = false, color = 'var(--geo-text)', anchor = 'middle' } = opts;
    const t = el('text', {
        x: p.x.toFixed(1), y: p.y.toFixed(1),
        fill: color,
        'font-size': size,
        'font-weight': bold ? '700' : '600',
        'text-anchor': anchor,
        'dominant-baseline': 'middle',
        'font-family': 'var(--font-sans)'
    }, text);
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

export function createGeometryCard(questionHtml, explainHtml = '', isSolution = false) {
    const qText = cleanText(questionHtml);
    const exText = cleanText(explainHtml);
    const result = detectAndRender(qText, exText, isSolution);
    if (!result) return null;

    const card = document.createElement('div');
    card.className = `geometry-card${isSolution ? ' solution-diagram' : ''}`;

    const header = document.createElement('div');
    header.className = 'geometry-header';
    header.innerHTML = `
        <span class="geometry-badge">
            ${isSolution ? '✨ Hình lời giải (vẽ thêm)' : '📐 Hình minh họa đề bài'} — ${result.title}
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
