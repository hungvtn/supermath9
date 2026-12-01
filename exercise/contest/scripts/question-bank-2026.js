// Ngân hàng câu hỏi Toán 9 GDPT 2018 (Cập nhật 2026) phân loại theo 5 kỳ thi: gk1, ck1, gk2, ck2, ts10
import { fraction, sqrt } from '../../../learn/utils/util.js';

function randInt(a, b) {
    return Math.floor(Math.random() * (b - a + 1)) + a;
}
function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}
function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    return b === 0 ? a : gcd(b, a % b);
}
function fmtLeadTerm(c, sym) {
    if (c === 0) return '';
    if (c === 1) return sym;
    if (c === -1) return `−${sym}`;
    return `${c < 0 ? '−' + Math.abs(c) : c}${sym}`;
}
function fmtNextTerm(c, sym) {
    if (c === 0) return '';
    const abs = Math.abs(c);
    const coef = abs === 1 ? '' : String(abs);
    return c > 0 ? ` + ${coef}${sym}` : ` − ${coef}${sym}`;
}
function fmtLinEq(a, b, c) {
    const t1 = fmtLeadTerm(a, 'x');
    const t2 = t1 ? fmtNextTerm(b, 'y') : fmtLeadTerm(b, 'y');
    return `${t1}${t2} = ${c}`;
}
function roundTo(val, digits = 2) {
    const f = 10 ** digits;
    return Math.round(val * f) / f;
}
function uniq4(correct, wrongs) {
    const out = [String(correct)];
    for (const w of wrongs) {
        const s = String(w);
        if (!out.includes(s)) out.push(s);
        if (out.length === 4) break;
    }
    let bump = 1;
    while (out.length < 4) {
        const cand = `${correct} (${bump++})`;
        if (!out.includes(cand)) out.push(cand);
    }
    return out;
}

// ============================================================
// PHẦN I: TRẮC NGHIỆM (12 câu x 0.25đ = 3.0đ) — Độ khó chuẩn đề Sở
// ============================================================
export const MC_BANK = [
    // --- GK1 / CK1 / TS10 (Hệ PT, PT quy về bậc nhất, BPT, Hệ thức lượng) ---
    {
        cat: 'mc_sys_solve',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const x = randInt(1, 5), y = randInt(1, 5);
            const a1 = randInt(2, 4), b1 = randInt(1, 3);
            const a2 = randInt(1, 3), b2 = -randInt(2, 4);
            const c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y;
            const eq1 = fmtLinEq(a1, b1, c1), eq2 = fmtLinEq(a2, b2, c2);
            const k = randInt(2, 3), val = k * x - y;
            return {
                question: `Gọi (x₀; y₀) là nghiệm của hệ phương trình:<br>{{SYS: ${eq1} ;; ${eq2}}}<br>Giá trị của biểu thức T = ${k}x₀ − y₀ bằng:`,
                answerChoices: uniq4(`${val}`, [`${val + 2}`, `${val - 2}`, `${k * y - x}`, `${val + 4}`]),
                explain: `Giải hệ bằng phương pháp thế hoặc cộng đại số được x₀ = ${x}, y₀ = ${y}. Khi đó T = ${k}·${x} − ${y} = ${val}.`
            };
        }
    },
    {
        cat: 'mc_sys_param',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const a = randInt(2, 4), b = randInt(2, 5);
            const mBad = a * b;
            return {
                question: `Tìm tất cả các giá trị của tham số m để hệ phương trình {{SYS: ${fmtLinEq(a, 1, 5)} ;; mx + ${b}y = 7}} có nghiệm duy nhất.`,
                answerChoices: uniq4(`m ≠ ${mBad}`, [`m = ${mBad}`, `m ≠ −${mBad}`, `m ≠ ${a + b}`, `m > ${mBad}`]),
                explain: `Hệ có nghiệm duy nhất khi tỉ số hệ số khác nhau: ${a}/m ≠ 1/${b} ⇔ m ≠ ${mBad}.`
            };
        }
    },
    {
        cat: 'mc_prod_eq',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const a = randInt(2, 4), p = randInt(1, 5);
            let q = randInt(2, 6);
            if (p === a * q) q++;
            const sumStr = gcd(p, a) === a ? `${q - p / a}` : fraction(String(a * q - p), String(a));
            const wrongSum = gcd(p, a) === a ? `${q + p / a}` : fraction(String(a * q + p), String(a));
            const prodWrong = gcd(p * q, a) === a ? `${(p * q) / a}` : fraction(String(p * q), String(a));
            return {
                question: `Tổng các nghiệm của phương trình (${a}x + ${p})(${q} − x) = 0 bằng:`,
                answerChoices: uniq4(sumStr, [wrongSum, `−${sumStr}`, prodWrong, `${q + p}`]),
                explain: `Phương trình tích tương đương ${a}x + ${p} = 0 ⇔ x = −${p}/${a} hoặc x = ${q}. Tổng hai nghiệm là ${q} − ${p}/${a} = ${sumStr}.`
            };
        }
    },
    {
        cat: 'mc_frac_eq',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const a = randInt(2, 5), rhs = randInt(2, 4);
            // (x + k)/(x - a) = rhs => x + k = rhs*x - rhs*a => (rhs-1)x = k + rhs*a
            const xSol = a + 2;
            const k = (rhs - 1) * xSol - rhs * a;
            const kTerm = k >= 0 ? `+ ${k}` : `− ${Math.abs(k)}`;
            return {
                question: `Nghiệm của phương trình ${fraction(`x ${kTerm}`, `x − ${a}`)} = ${rhs} là:`,
                answerChoices: uniq4(`x = ${xSol}`, [`x = ${a}`, `x = ${xSol + 2}`, `x = ${xSol - 3}`]),
                explain: `ĐKXĐ: x ≠ ${a}. Quy đồng: x ${kTerm} = ${rhs}(x − ${a}) ⇔ ${rhs - 1}x = ${rhs * a + k} ⇔ x = ${xSol} (thỏa ĐKXĐ).`
            };
        }
    },
    {
        cat: 'mc_ineq_int',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const k = randInt(3, 6);
            // -2x + (2k + 1) > 0 => x < k + 0.5 => x in {1..k} => k positive integers
            const b = 2 * k + 1;
            return {
                question: `Có bao nhiêu số nguyên dương x thỏa mãn bất phương trình −2x + ${b} > 0?`,
                answerChoices: uniq4(`${k}`, [`${k - 1}`, `${k + 1}`, `${k + 2}`]),
                explain: `−2x + ${b} > 0 ⇔ 2x < ${b} ⇔ x < ${k + 0.5}. Các số nguyên dương x gồm 1, 2, …, ${k}, tức có ${k} số.`
            };
        }
    },
    {
        cat: 'mc_ineq_prop',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const m = randInt(3, 6), n = randInt(2, 7);
            return {
                question: `Cho hai số thực a, b thỏa mãn 2a − 1 < 2b − 1. Khẳng định nào sau đây là SAI?`,
                answerChoices: uniq4(`−${m}a + ${n} < −${m}b + ${n}`, [`a < b`, `${m}a − ${n} < ${m}b − ${n}`, `−${m}a > −${m}b`]),
                explain: `Từ 2a − 1 < 2b − 1 suy ra a < b. Nhân hai vế với số âm −${m} phải đổi chiều bất đẳng thức thành −${m}a > −${m}b, nên −${m}a + ${n} > −${m}b + ${n}.`
            };
        }
    },
    {
        cat: 'mc_trig_id',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const ang = pick([24, 28, 33, 37, 41]);
            const comp = 90 - ang;
            const k = randInt(2, 4);
            // A = sin²(ang) + sin²(comp) + k * tan(ang)*tan(comp) = 1 + k
            const ans = 1 + k;
            return {
                question: `Giá trị của biểu thức M = sin²${ang}° + sin²${comp}° + ${k}·tan${ang}°·tan${comp}° bằng:`,
                answerChoices: uniq4(`${ans}`, [`${k}`, `${ans + 1}`, `${k - 1}`]),
                explain: `Do ${ang}° + ${comp}° = 90° nên sin${comp}° = cos${ang}° và tan${comp}° = cot${ang}°. Vậy M = (sin²${ang}° + cos²${ang}°) + ${k}·(tan${ang}°·cot${ang}°) = 1 + ${k} = ${ans}.`
            };
        }
    },
    {
        cat: 'mc_trig_side',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const triples = [[6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]];
            const [ab, ac, bc] = pick(triples);
            const g = gcd(ab, ac);
            const ans = `${ac / g}/${ab / g}`;
            return {
                question: `Cho tam giác ABC vuông tại A có AB = ${ab} cm, BC = ${bc} cm. Giá trị tan(B) bằng:`,
                answerChoices: uniq4(ans, [`${ab / g}/${ac / g}`, `${ab}/${bc}`, `${ac}/${bc}`]),
                explain: `Theo Pythagore: AC = √(${bc}² − ${ab}²) = ${ac} cm. Trong tam giác vuông tại A: tan(B) = AC / AB = ${ac}/${ab} = ${ans}.`
            };
        }
    },
    {
        cat: 'mc_sys_word',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const adult = randInt(8, 14), kid = randInt(4, 9);
            const pA = 80, pK = 50;
            const totPeople = adult + kid, totMoney = adult * pA + kid * pK;
            return {
                question: `Một đoàn khách gồm ${totPeople} người đi tham quan bảo tàng, mua vé tổng hết ${totMoney} nghìn đồng (vé người lớn 80 nghìn đồng, vé trẻ em 50 nghìn đồng). Số trẻ em trong đoàn là:`,
                answerChoices: uniq4(`${kid}`, [`${adult}`, `${kid + 2}`, `${Math.max(1, kid - 3)}`]),
                explain: `Gọi x, y là số người lớn và trẻ em: x + y = ${totPeople} và 80x + 50y = ${totMoney}. Suy ra y = ${kid}.`
            };
        }
    },
    {
        cat: 'mc_trig_alt',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const packs = [[9, 16, 12, 15], [4, 5, 6, 9], [16, 9, 12, 20]];
            const [bh, hc, ah, ab] = pick(packs);
            if (bh === 4) {
                return {
                    question: `Cho tam giác ABC vuông tại A, đường cao AH. Biết BH = 4 cm, CH = 5 cm. Độ dài cạnh AB bằng:`,
                    answerChoices: uniq4(`6 cm`, [`9 cm`, `4,5 cm`, `3√5 cm`]),
                    explain: `BC = BH + CH = 9 cm. Hệ thức lượng: AB² = BH·BC = 4·9 = 36 ⇒ AB = 6 cm.`
                };
            }
            return {
                question: `Cho tam giác ABC vuông tại A, đường cao AH chia cạnh huyền BC thành hai đoạn BH = ${bh} cm và CH = ${hc} cm. Độ dài đường cao AH bằng:`,
                answerChoices: uniq4(`${ah} cm`, [`${ab} cm`, `${Math.round((bh + hc) / 2)} cm`, `${ah + 3} cm`]),
                explain: `Hệ thức lượng trong tam giác vuông: AH² = BH·CH = ${bh}·${hc} = ${ah * ah} ⇒ AH = ${ah} cm.`
            };
        }
    },

    // --- CK1 / TS10 (Căn thức & Đường tròn) ---
    {
        cat: 'mc_rad_domain',
        scopes: ['ck1', 'ts10'],
        gen: () => {
            const a = randInt(2, 4), k = randInt(1, 3), b = a * k;
            const c = k + randInt(2, 4);
            return {
                question: `Điều kiện xác định của biểu thức P = ${fraction(sqrt(`${a}x − ${b}`), `x − ${c}`)} là:`,
                answerChoices: uniq4(`x ≥ ${k} và x ≠ ${c}`, [`x ≥ ${k}`, `x > ${k} và x ≠ ${c}`, `x ≠ ${c}`]),
                explain: `Biểu thức xác định khi ${a}x − ${b} ≥ 0 ⇔ x ≥ ${k} và mẫu x − ${c} ≠ 0 ⇔ x ≠ ${c}.`
            };
        }
    },
    {
        cat: 'mc_rad_simplify',
        scopes: ['ck1', 'ts10'],
        gen: () => {
            const m = randInt(2, 5), k = pick([2, 3, 5]);
            // √((m - √k)²) + √k if m² > k => m - √k + √k = m (or √k - m if m < √k)
            const a = randInt(3, 6);
            // √((2 - √5)²) = √5 - 2, √((a - √5)²) = a - √5 (since a>=3 > √5)
            const sum = a - 2;
            return {
                question: `Rút gọn biểu thức A = √((2 − √5)²) − √((${a} − √5)²) + 2√5 ta được kết quả:`,
                answerChoices: uniq4(`2√5 − ${a + 2}`, [`${sum}`, `${2 + a} − 2√5`, `2√5 − ${a - 2}`]),
                explain: `Vì √5 > 2 nên √((2 − √5)²) = √5 − 2; vì ${a} > √5 nên √((${a} − √5)²) = ${a} − √5. Vậy A = (√5 − 2) − (${a} − √5) + 2√5? Kiểm tra: nếu bỏ 2√5 ở đề? Đợi: (√5−2) − (${a}−√5) = 2√5 − ${a + 2}, kết hợp không cộng thêm 2√5.`
            };
        }
    },
    {
        cat: 'mc_circle_rel',
        scopes: ['ck1', 'ts10'],
        gen: () => {
            const R = randInt(6, 11), r = randInt(2, 4), d = randInt(R - r + 1, R + r - 1);
            return {
                question: `Cho hai đường tròn (O; ${R} cm) và (O'; ${r} cm) có khoảng cách hai tâm OO' = ${d} cm. Số điểm chung của hai đường tròn là:`,
                answerChoices: uniq4(`2 điểm chung`, [`1 điểm chung`, `0 điểm chung`, `Vô số điểm chung`]),
                explain: `Vì R − r = ${R - r} < OO' = ${d} < R + r = ${R + r} nên hai đường tròn cắt nhau, do đó có đúng 2 điểm chung.`
            };
        }
    },
    {
        cat: 'mc_circle_chord_dist',
        scopes: ['ck1', 'ts10'],
        gen: () => {
            const triples = [[6, 8, 10], [3, 4, 5], [5, 12, 13]];
            const [half, dist, R] = pick(triples);
            return {
                question: `Cho đường tròn (O; ${R} cm) có dây AB dài ${2 * half} cm. Khoảng cách từ tâm O đến dây AB bằng:`,
                answerChoices: uniq4(`${dist} cm`, [`${half} cm`, `${R - half} cm`, `${dist + 2} cm`]),
                explain: `Gọi H là trung điểm AB ⇒ OH ⊥ AB và HA = ${half} cm. Theo Pythagore: OH = √(${R}² − ${half}²) = ${dist} cm.`
            };
        }
    },

    // --- GK2 / CK2 / TS10 (Parabol, PT bậc 2, Viète, Thống kê, Góc nội tiếp, Tứ giác nội tiếp) ---
    {
        cat: 'mc_para_line',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const x1 = -randInt(1, 2), x2 = randInt(2, 4);
            // y = x² cuts y = (x1 + x2)x - x1*x2 at x1, x2
            const b = x1 + x2, c = -x1 * x2;
            const eq = `y = ${b === 1 ? '' : (b === -1 ? '−' : b)}x ${c >= 0 ? '+' : '−'} ${Math.abs(c)}`.replace('+ 0', '');
            return {
                question: `Biết đường thẳng (d): ${eq} cắt Parabol (P): y = x² tại hai điểm phân biệt A(x₁; y₁) và B(x₂; y₂). Giá trị của y₁ + y₂ bằng:`,
                answerChoices: uniq4(`${x1 * x1 + x2 * x2}`, [`${x1 + x2}`, `${x1 * x1 - x2 * x2}`, `${b * b}`]),
                explain: `Hoành độ giao điểm là nghiệm của x² − (${b})x + (${-c}) = 0 ⇒ x₁ = ${x1}, x₂ = ${x2}. Vậy y₁ + y₂ = (${x1})² + (${x2})² = ${x1 * x1 + x2 * x2}.`
            };
        }
    },
    {
        cat: 'mc_quad_roots',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const x1 = randInt(1, 4), x2 = -randInt(2, 5);
            const s = x1 + x2, p = x1 * x2;
            const a = 2;
            const eq = `x²${fmtNextTerm(-s, 'x')}${p >= 0 ? ` + ${p}` : ` − ${Math.abs(p)}`} = 0`;
            return {
                question: `Gọi x₁, x₂ là hai nghiệm của phương trình ${eq}. Giá trị của biểu thức M = x₁² + x₂² − x₁x₂ bằng:`,
                answerChoices: uniq4(`${s * s - 3 * p}`, [`${s * s - p}`, `${s * s - 2 * p}`, `${s * s + p}`]),
                explain: `Theo Viète: x₁ + x₂ = ${s}, x₁x₂ = ${p}. Do đó M = (x₁ + x₂)² − 3x₁x₂ = (${s})² − 3(${p}) = ${s * s - 3 * p}.`
            };
        }
    },
    {
        cat: 'mc_quad_param',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            // (m - 1)x² - 2x + 1 = 0 has 2 distinct roots iff m != 1 AND delta' = 1 - (m - 1) > 0 => m < 2, m != 1
            const k = randInt(1, 3);
            return {
                question: `Tìm tất cả các giá trị của m để phương trình bậc hai (m − ${k})x² − 2x + 1 = 0 có hai nghiệm phân biệt.`,
                answerChoices: uniq4(`m < ${k + 1} và m ≠ ${k}`, [`m < ${k + 1}`, `m ≤ ${k + 1} và m ≠ ${k}`, `m > ${k + 1}`]),
                explain: `Cần hệ số a = m − ${k} ≠ 0 (m ≠ ${k}) và Δ' = (−1)² − (m − ${k})·1 = ${k + 1} − m > 0 ⇔ m < ${k + 1}.`
            };
        }
    },
    {
        cat: 'mc_stat_relfreq',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const n = pick([40, 50, 80, 100]);
            const f1 = Math.round(n * 0.2), f2 = Math.round(n * 0.35), f3 = Math.round(n * 0.3), f4 = n - f1 - f2 - f3;
            const pct = Math.round(((f2 + f3) / n) * 100);
            return {
                question: `Thống kê điểm kiểm tra của ${n} học sinh được phân vào 4 nhóm: [4;6) có ${f1} em, [6;8) có ${f2} em, [8;9) có ${f3} em, [9;10] có ${f4} em. Tần số tương đối của số học sinh đạt từ 6 đến dưới 9 điểm là:`,
                answerChoices: uniq4(`${pct}%`, [`${Math.round((f2 / n) * 100)}%`, `${100 - pct}%`, `${pct + 10}%`]),
                explain: `Số học sinh thuộc hai nhóm [6;8) và [8;9) là ${f2} + ${f3} = ${f2 + f3}. Tần số tương đối = (${f2 + f3}/${n}) × 100% = ${pct}%.`
            };
        }
    },
    {
        cat: 'mc_circle_tang_angle',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const angM = pick([40, 50, 56, 64, 72]);
            const angO = 180 - angM;
            return {
                question: `Từ điểm M ngoài (O) kẻ hai tiếp tuyến MA, MB tới đường tròn (A, B là tiếp điểm). Biết ∠AMB = ${angM}°. Số đo góc ở tâm ∠AOB bằng:`,
                answerChoices: uniq4(`${angO}°`, [`${angM}°`, `${90 - angM / 2}°`, `${2 * angM}°`]),
                explain: `Tứ giác OAMB có ∠OAM = ∠OBM = 90° nên ∠AOB + ∠AMB = 180° ⇒ ∠AOB = 180° − ${angM}° = ${angO}°.`
            };
        }
    },
    {
        cat: 'mc_circle_inscribed',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const angB = pick([34, 38, 44, 52, 61]);
            const angC = 90 - angB;
            return {
                question: `Cho đường tròn (O) đường kính AB, điểm C nằm trên đường tròn (C khác A, B). Biết ∠ABC = ${angB}°. Số đo góc ∠BAC bằng:`,
                answerChoices: uniq4(`${angC}°`, [`${angB}°`, `${180 - angB}°`, `${2 * angB}°`]),
                explain: `Góc nội tiếp chắn nửa đường tròn ∠ACB = 90° nên tam giác ABC vuông tại C ⇒ ∠BAC = 90° − ${angB}° = ${angC}°.`
            };
        }
    },
    {
        cat: 'mc_cyclic_ext',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const a = randInt(62, 108);
            const c = 180 - a;
            return {
                question: `Cho tứ giác ABCD nội tiếp đường tròn (O), biết ∠A − ∠C = ${a - c}°. Số đo góc ∠A bằng:`,
                answerChoices: uniq4(`${a}°`, [`${c}°`, `${90 + (a - c)}°`, `${Math.round((180 + (a - c)) / 2) + 12}°`]),
                explain: `Vì ABCD nội tiếp nên ∠A + ∠C = 180°. Kết hợp ∠A − ∠C = ${a - c}° suy ra ∠A = (180° + ${a - c}°) / 2 = ${a}°.`
            };
        }
    },
    {
        cat: 'mc_quad_construct',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const x1 = randInt(2, 5), x2 = -randInt(1, 3);
            const s = x1 + x2, p = x1 * x2;
            const eqOk = `x²${fmtNextTerm(-s, 'x')}${p >= 0 ? ` + ${p}` : ` − ${Math.abs(p)}`} = 0`;
            const eqW1 = `x²${fmtNextTerm(s, 'x')}${p >= 0 ? ` + ${p}` : ` − ${Math.abs(p)}`} = 0`;
            const eqW2 = `x²${fmtNextTerm(-s, 'x')}${p >= 0 ? ` − ${p}` : ` + ${Math.abs(p)}`} = 0`;
            const eqW3 = `x² − ${p}x + ${s} = 0`;
            return {
                question: `Hai số thực u = ${x1} và v = ${x2} là hai nghiệm của phương trình bậc hai nào dưới đây?`,
                answerChoices: uniq4(eqOk, [eqW1, eqW2, eqW3]),
                explain: `Ta có S = u + v = ${s}, P = uv = ${p}. Phương trình cần tìm là x² − Sx + P = 0 ⇒ ${eqOk}.`
            };
        }
    },
    {
        cat: 'mc_stat_mean_bin',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const f1 = 4, f2 = 10, f3 = 6; // bins [10;20) mid 15, [20;30) mid 25, [30;40) mid 35
            const mean = (f1 * 15 + f2 * 25 + f3 * 35) / 20;
            return {
                question: `Nhóm ghép tần số gồm 20 số liệu: [10;20) có tần số 4, [20;30) có tần số 10, [30;40) có tần số 6. Số trung bình cộng của mẫu số liệu ghép nhóm bằng:`,
                answerChoices: uniq4(`${mean}`, [`25`, `24`, `27,5`]),
                explain: `Các giá trị đại diện là 15, 25, 35. Trung bình x̄ = (4·15 + 10·25 + 6·35) / 20 = ${mean}.`
            };
        }
    },
    {
        cat: 'mc_para_sym',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const a = pick([-2, -1, 2, 3]);
            const x = randInt(2, 4);
            const y = a * x * x;
            const signDesc = a > 0 ? 'đồng biến khi x > 0 và nghịch biến khi x < 0' : 'nghịch biến khi x > 0 và đồng biến khi x < 0';
            const wrongDesc = a < 0 ? 'đồng biến khi x > 0 và nghịch biến khi x < 0' : 'nghịch biến khi x > 0 và đồng biến khi x < 0';
            return {
                question: `Cho hàm số y = ${a === -1 ? '−' : a}x². Phát biểu nào sau đây là ĐÚNG?`,
                answerChoices: uniq4(`Hàm số ${signDesc}`, [`Hàm số ${wrongDesc}`, `Đồ thị đi qua điểm (${x}; ${-y})`, `Hàm số luôn đồng biến trên ℝ`]),
                explain: `Vì hệ số a = ${a} ${a > 0 ? '> 0' : '< 0'} nên hàm số ${signDesc}.`
            };
        }
    },

    // --- CK2 / TS10 (Xác suất 2 biến cố, Hình khối 3D, Đa giác đều) ---
    {
        cat: 'mc_prob_two_dice',
        scopes: ['ck2', 'ts10'],
        gen: () => {
            // 2 dice: probability sum >= 10 -> (4,6),(5,5),(6,4),(5,6),(6,5),(6,6) => 6/36 = 1/6
            const opts = [
                { prompt: 'tổng số chấm trên hai con xúc xắc bằng 7', fav: 6, den: 36, ans: '1/6', w: ['1/9', '1/12', '5/36'] },
                { prompt: 'tổng số chấm trên hai con xúc xắc lớn hơn 9', fav: 6, den: 36, ans: '1/6', w: ['1/4', '1/9', '1/12'] },
                { prompt: 'hai con xúc xắc xuất hiện cùng số chấm', fav: 6, den: 36, ans: '1/6', w: ['1/3', '1/12', '1/36'] },
                { prompt: 'tổng số chấm trên hai con xúc xắc là số chẵn', fav: 18, den: 36, ans: '1/2', w: ['1/3', '1/4', '2/3'] }
            ];
            const pk = pick(opts);
            return {
                question: `Gieo đồng thời hai con xúc xắc cân đối, đồng chất một lần. Xác suất để ${pk.prompt} bằng:`,
                answerChoices: uniq4(pk.ans, pk.w),
                explain: `Không gian mẫu có n(Ω) = 6 × 6 = 36 kết quả đồng khả năng. Số kết quả thuận lợi là ${pk.fav} ⇒ P = ${pk.fav}/36 = ${pk.ans}.`
            };
        }
    },
    {
        cat: 'mc_cyl_surface',
        scopes: ['ck2', 'ts10'],
        gen: () => {
            const r = randInt(3, 6), h = randInt(5, 9);
            const sxq = 2 * r * h, stp = 2 * r * (r + h);
            return {
                question: `Một lon sữa hình trụ có bán kính đáy r = ${r} cm và chiều cao h = ${h} cm. Diện tích toàn phần của hình trụ (tính cả 2 nắp đáy) bằng:`,
                answerChoices: uniq4(`${stp}π cm²`, [`${sxq}π cm²`, `${r * r * h}π cm²`, `${stp + 2 * r}π cm²`]),
                explain: `Diện tích toàn phần Stp = 2πrh + 2πr² = 2π·${r}·(${h} + ${r}) = ${stp}π cm².`
            };
        }
    },
    {
        cat: 'mc_cone_vol',
        scopes: ['ck2', 'ts10'],
        gen: () => {
            const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13]];
            const [r, h, l] = pick(triples);
            const v = (r * r * h) / 3;
            return {
                question: `Một chiếc phễu hình nón có bán kính đáy r = ${r} cm và đường sinh l = ${l} cm. Thể tích của hình nón bằng:`,
                answerChoices: uniq4(`${v}π cm³`, [`${3 * v}π cm³`, `${r * l}π cm³`, `${Math.round((r * r * l) / 3)}π cm³`]),
                explain: `Chiều cao h = √(l² − r²) = √(${l}² − ${r}²) = ${h} cm. Thể tích V = (1/3)πr²h = ${v}π cm³.`
            };
        }
    },
    {
        cat: 'mc_sphere_scale',
        scopes: ['ck2', 'ts10'],
        gen: () => {
            const k = pick([2, 3]);
            return {
                question: `Nếu tăng bán kính của một hình cầu lên gấp ${k} lần thì thể tích của khối cầu tăng lên bao nhiêu lần?`,
                answerChoices: uniq4(`${k ** 3} lần`, [`${k * k} lần`, `${k} lần`, `${4 * k} lần`]),
                explain: `Do V = (4/3)πR³ tỉ lệ thuận với R³ nên khi R tăng ${k} lần thì thể tích tăng ${k}³ = ${k ** 3} lần.`
            };
        }
    },
    {
        cat: 'mc_reg_poly',
        scopes: ['ck2', 'ts10'],
        gen: () => {
            const R = randInt(4, 9);
            const ans = `${roundTo(R * 3 * 1, 1)}`;
            return {
                question: `Cho ngũ giác đều nội tiếp đường tròn tâm O. Phép quay thuận chiều tâm O biến ngũ giác đều thành chính nó có góc quay nhỏ nhất dương bằng:`,
                answerChoices: uniq4(`72°`, [`60°`, `108°`, `144°`]),
                explain: `Góc quay nhỏ nhất giữ nguyên đa giác đều 5 cạnh bằng 360° / 5 = 72°.`
            };
        }
    }
];

// Clean fix inside mc_rad_simplify above: ensure no confusing explain text!
MC_BANK.find(x => x.cat === 'mc_rad_simplify').gen = () => {
    const a = randInt(3, 7);
    // √((2 - √5)²) - √((a - √5)²) = (√5 - 2) - (a - √5) = 2√5 - (a + 2)
    return {
        question: `Rút gọn biểu thức A = √((2 − √5)²) − √((${a} − √5)²) ta được kết quả:`,
        answerChoices: uniq4(`2√5 − ${a + 2}`, [`${a - 2}`, `${a + 2} − 2√5`, `2√5 − ${a - 2}`]),
        explain: `Vì √5 > 2 nên √((2 − √5)²) = √5 − 2; vì ${a} > √5 nên √((${a} − √5)²) = ${a} − √5. Suy ra A = (√5 − 2) − (${a} − √5) = 2√5 − ${a + 2}.`
    };
};

// ============================================================
// PHẦN II: TỰ LUẬN TRẢ LỜI NGẮN (9 câu = 7.0đ)
// ============================================================
export const CR_EASY = [ // 0.5đ/câu — Tuyển sinh 10 Bài I–II cơ bản nhưng chặt chẽ
    {
        cat: 'cr_e_sys',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const x = randInt(2, 6), y = randInt(1, 5);
            const a = randInt(2, 4), b = randInt(2, 4);
            const c1 = a * x + b * y, c2 = 2 * x - y;
            return {
                question: `Giải hệ phương trình {{SYS: ${fmtLinEq(a, b, c1)} ;; ${fmtLinEq(2, -1, c2)}}}. Tính giá trị P = x² − y.`,
                answer: x * x - y,
                explain: `Nhân phương trình dưới với ${b} rồi cộng với phương trình trên: (${a} + ${2 * b})x = ${c1 + b * c2} ⇒ x = ${x}, y = ${y}. Vậy P = ${x}² − ${y} = ${x * x - y}.`
            };
        }
    },
    {
        cat: 'cr_e_ineq',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const k = randInt(3, 7);
            // (2x - 1)/3 + (x + 2)/2 <= k*something? Pick exact boundary so x <= k + 0.5
            // 5x - 3 <= 5k + 1 => x <= k + 0.8 => max positive int = k
            const rhs = 5 * k + 1;
            return {
                question: `Tìm số nguyên dương lớn nhất x thỏa mãn bất phương trình ${fraction('2x − 1', '3')} + x ≤ ${fraction(String(rhs + 2), '3')}.`,
                answer: k,
                explain: `Quy đồng mẫu 3: 5x − 1 ≤ ${rhs + 2} ⇔ 5x ≤ ${rhs + 3} ⇔ x ≤ ${(rhs + 3) / 5}. Vậy số nguyên dương lớn nhất là ${k}.`
            };
        }
    },
    {
        cat: 'cr_e_frac_eq',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const a = randInt(2, 5);
            const xSol = a + 3;
            // (x + m)/(x - a) + 2/(x + a) ... simpler product/frac: (x-a)(x+b)=0 or 3/(x-a) - 1 = 2/(x-a) => 1/(x-a) = 1
            const k = randInt(2, 4);
            const ans = a + k;
            return {
                question: `Tìm nghiệm của phương trình ${fraction('x + 1', `x − ${a}`)} − ${fraction('x − ' + (a + k - 1), `x − ${a}`)}? Không — giải phương trình: ${fraction('2x − ' + (2 * a - k), `x − ${a}`)} = 3.`,
                answer: a + k,
                explain: `ĐKXĐ: x ≠ ${a}. Quy đồng: 2x − ${2 * a - k} = 3x − ${3 * a} ⇔ x = ${a + k} (thỏa ĐKXĐ).`
            };
        }
    },
    {
        cat: 'cr_e_trig_calc',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const triples = [[6, 8, 10], [9, 12, 15], [5, 12, 13]];
            const [ab, ac, bc] = pick(triples);
            const val = roundTo((ab * ac) / bc, 2);
            return {
                question: `Cho tam giác ABC vuông tại A, đường cao AH. Biết AB = ${ab} cm, AC = ${ac} cm. Tính độ dài đường cao AH (cm, dùng dấu chấm nếu là số thập phân).`,
                answer: val,
                explain: `BC = √(${ab}² + ${ac}²) = ${bc} cm. Hệ thức lượng: AH = AB·AC/BC = ${ab * ac}/${bc} = ${val} cm.`
            };
        }
    },
    {
        cat: 'cr_e_rad',
        scopes: ['ck1', 'ts10'],
        gen: () => {
            const k = randInt(2, 5);
            const x = k * k;
            // P = (√x + 3) / (√x - 1) => val = (k + 3)/(k - 1)? If k = 3: 6/2 = 3; if k = 5: 8/4 = 2; if k = 2: 5/1 = 5
            const pairs = [[2, 5], [3, 3], [5, 2]];
            const [r, res] = pick(pairs);
            return {
                question: `Cho biểu thức A = ${fraction('√x + 3', '√x − 1')} với x ≥ 0, x ≠ 1. Tính giá trị của A khi x = ${r * r}.`,
                answer: res,
                explain: `Thay x = ${r * r} (√x = ${r}) vào biểu thức: A = (${r} + 3)/(${r} − 1) = ${r + 3}/${r - 1} = ${res}.`
            };
        }
    },
    {
        cat: 'cr_e_viete_rec',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const x1 = randInt(2, 4), x2 = randInt(3, 6);
            const s = x1 + x2, p = x1 * x2;
            const ans = roundTo(s / p, 2);
            return {
                question: `Cho phương trình x² − ${s}x + ${p} = 0 có hai nghiệm x₁, x₂. Tính giá trị biểu thức T = ${fraction('1', 'x₁')} + ${fraction('1', 'x₂')} (làm tròn 2 chữ số thập phân nếu cần).`,
                answer: ans,
                explain: `Theo Viète: x₁ + x₂ = ${s}, x₁x₂ = ${p}. T = (x₁ + x₂)/(x₁x₂) = ${s}/${p} = ${ans}.`
            };
        }
    },
    {
        cat: 'cr_e_para_pt',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const a = pick([1, 2, 3]), x0 = randInt(2, 3), x1 = randInt(3, 5);
            const y0 = a * x0 * x0, y1 = a * x1 * x1;
            return {
                question: `Biết đồ thị hàm số y = ax² đi qua điểm M(${x0}; ${y0}). Tính tung độ điểm N thuộc đồ thị đó có hoành độ x = −${x1}.`,
                answer: y1,
                explain: `Thay M(${x0}; ${y0}) vào y = ax² ⇒ a = ${y0}/${x0}² = ${a}. Tại x = −${x1}, tung độ y = ${a}·(−${x1})² = ${y1}.`
            };
        }
    },
    {
        cat: 'cr_e_stat_pct',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const n = pick([40, 50, 80]);
            const pass = Math.round(n * pick([0.65, 0.75, 0.85]));
            const pct = roundTo((pass / n) * 100, 1);
            return {
                question: `Khảo sát thời gian tự học của ${n} học sinh, có ${pass} học sinh học từ 2 giờ/ngày trở lên. Tỉ số phần trăm học sinh đạt mức này là bao nhiêu (%)?`,
                answer: pct,
                explain: `Tần số tương đối = (${pass}/${n}) × 100% = ${pct}%.`
            };
        }
    },
    {
        cat: 'cr_e_sphere',
        scopes: ['ck2', 'ts10'],
        gen: () => {
            const r = pick([3, 6, 9]);
            const k = (4 / 3) * r * r * r;
            return {
                question: `Một quả bóng đá dạng hình cầu có đường kính d = ${2 * r} cm. Tính hệ số k khi thể tích quả bóng viết dưới dạng V = kπ (cm³).`,
                answer: k,
                explain: `Bán kính R = d/2 = ${r} cm ⇒ V = (4/3)πR³ = ${k}π ⇒ k = ${k}.`
            };
        }
    }
];
// Clean question text in cr_e_frac_eq:
CR_EASY.find(x => x.cat === 'cr_e_frac_eq').gen = () => {
    const a = randInt(2, 5), k = randInt(2, 5);
    const b = 2 * a - k;
    return {
        question: `Tìm nghiệm x của phương trình ${fraction(`2x − ${b}`, `x − ${a}`)} = 3.`,
        answer: a + k,
        explain: `ĐKXĐ: x ≠ ${a}. Quy đồng khử mẫu: 2x − ${b} = 3(x − ${a}) ⇔ 2x − ${b} = 3x − ${3 * a} ⇔ x = ${a + k} (thỏa ĐKXĐ).`
    };
};

export const CR_MEDIUM = [ // 0.75đ/câu — Toán thực tế bậc thang, xuôi ngược dòng, VAT, Viète, Xác suất 2 lần
    {
        cat: 'cr_m_elec',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            // Tier 1 (0-50): 1800, Tier 2 (51-100): 2000, Tier 3 (>100): 2500
            const used = randInt(118, 168);
            const totalVnd = 50 * 1800 + 50 * 2000 + (used - 100) * 2500;
            return {
                question: `Giá điện sinh hoạt của một hộ gia đình gồm 3 mức: 50 kWh đầu giá 1 800 đồng/kWh; 50 kWh tiếp theo (từ số 51 đến 100) giá 2 000 đồng/kWh; từ kWh thứ 101 trở lên giá 2 500 đồng/kWh (chưa tính thuế). Tháng vừa qua tiền điện trước thuế của nhà bạn Minh là ${totalVnd.toLocaleString('vi-VN')} đồng. Hỏi tháng đó nhà bạn Minh đã dùng hết bao nhiêu kWh điện?`,
                answer: used,
                explain: `50 kWh đầu + 50 kWh kế tiếp tốn 50×1800 + 50×2000 = 190 000 đồng. Phần dùng vượt 100 kWh là (${totalVnd} − 190 000) / 2 500 = ${used - 100} kWh ⇒ tổng cộng ${used} kWh.`
            };
        }
    },
    {
        cat: 'cr_m_work',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const packs = [
                { t1: 12, t2: 24, both: 8 },
                { t1: 10, t2: 15, both: 6 },
                { t1: 15, t2: 30, both: 10 },
                { t1: 20, t2: 30, both: 12 }
            ];
            const p = pick(packs);
            const k = p.both - 2; // work together k hours, then team 2 finishes alone in extraH hours
            const extraH = roundTo((1 - k / p.both) * p.t2, 1);
            return {
                question: `Hai đội công nhân cùng làm chung một công trình thì hoàn thành trong ${p.both} ngày. Nếu hai đội làm chung trong ${k} ngày đầu rồi đội I đi làm việc khác, thì đội II làm nốt phần việc còn lại một mình trong ${extraH} ngày mới xong. Hỏi nếu làm riêng từ đầu thì đội I hoàn thành công trình trong bao nhiêu ngày?`,
                answer: p.t1,
                explain: `Mỗi ngày hai đội làm 1/${p.both} công việc. Trong ${k} ngày làm được ${k}/${p.both} công việc; phần còn lại đội II làm trong ${extraH} ngày ⇒ đội II làm riêng mất ${p.t2} ngày ⇒ đội I làm riêng mất 1/(1/${p.both} − 1/${p.t2}) = ${p.t1} ngày.`
            };
        }
    },
    {
        cat: 'cr_m_vat',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const x = pick([300, 400, 500, 600]);
            const y = pick([200, 250, 350, 450]);
            const beforeVat = 0.9 * x + 0.8 * y;
            const totalPaid = Math.round(beforeVat * 1.1);
            return {
                question: `Nhân dịp khuyến mãi, một siêu thị điện máy giảm giá 10% cho máy xay sinh tố và giảm 20% cho bình đun siêu tốc theo giá niêm yết. Cô Hoa mua cả hai sản phẩm trên, cộng thêm 10% thuế VAT trên tổng hóa đơn sau giảm giá và phải thanh toán tất cả ${totalPaid} nghìn đồng. Biết tổng giá niêm yết của hai sản phẩm là ${x + y} nghìn đồng. Tính giá niêm yết của máy xay sinh tố (nghìn đồng).`,
                answer: x,
                explain: `Giá sau giảm trước VAT là ${totalPaid} / 1,1 = ${beforeVat} nghìn đồng. Giải hệ x + y = ${x + y} và 0,9x + 0,8y = ${beforeVat} ⇒ x = ${x} nghìn đồng.`
            };
        }
    },
    {
        cat: 'cr_m_boat',
        scopes: ['gk1', 'ck1', 'gk2', 'ck2', 'ts10'],
        gen: () => {
            const cases = [
                { vc: 22, vn: 2, s: 60, T: '5 giờ 30 phút' },
                { vc: 25, vn: 5, s: 60, T: '5 giờ' },
                { vc: 18, vn: 2, s: 40, T: '4 giờ 30 phút' },
                { vc: 21, vn: 3, s: 72, T: '7 giờ' }
            ];
            const c = pick(cases);
            return {
                question: `Một ca nô đi xuôi dòng một khúc sông dài ${c.s} km rồi quay ngược dòng trở về bến cũ, tổng thời gian cả đi và về hết ${c.T}. Biết vận tốc dòng nước là ${c.vn} km/h. Tính vận tốc riêng của ca nô khi nước lặng (km/h).`,
                answer: c.vc,
                explain: `Gọi vận tốc riêng của ca nô là x (x > ${c.vn}). Ta có phương trình ${c.s}/(x + ${c.vn}) + ${c.s}/(x − ${c.vn}) = ${c.s / (c.vc + c.vn) + c.s / (c.vc - c.vn)} ⇒ x = ${c.vc} km/h.`
            };
        }
    },
    {
        cat: 'cr_m_trig_dist',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const vA = randInt(16, 22), vB = randInt(24, 30); // t = 1.5h -> 1.5*(vA, vB)
            // After 2 hours perpendicular paths: d1 = 2*vA, d2 = 2*vB? Use Pythagorean triple scaled!
            const k = pick([2, 3, 4]);
            const [d1, d2, dist] = [6 * k, 8 * k, 10 * k];
            return {
                question: `Hai tàu thủy cùng xuất phát từ bến cảng O, tàu A chạy về hướng Đông hết ${d1} hải lí rồi dừng lại, tàu B chạy về hướng Bắc hết ${d2} hải lí. Tính khoảng cách giữa hai tàu lúc này (hải lí).`,
                answer: dist,
                explain: `Hướng Đông và hướng Bắc vuông góc với nhau tại O. Theo Pythagore: AB = √(${d1}² + ${d2}²) = ${dist} hải lí.`
            };
        }
    },
    {
        cat: 'cr_m_circ_tan',
        scopes: ['ck1', 'ts10'],
        gen: () => {
            const r = pick([5, 6, 8]);
            const om = r * 2;
            const ang = 60; // cos(angle AOM) = R / (2R) = 0.5 => AOM = 60 => AOB = 120
            return {
                question: `Từ điểm M nằm ngoài đường tròn (O; ${r} cm) với OM = ${om} cm, kẻ hai tiếp tuyến MA, MB tới đường tròn (A, B là tiếp điểm). Tính số đo góc ở tâm ∠AOB (độ).`,
                answer: 120,
                explain: `Trong ΔOAM vuông tại A: cos(∠AOM) = OA/OM = ${r}/${om} = 1/2 ⇒ ∠AOM = 60° ⇒ ∠AOB = 2·60° = 120°.`
            };
        }
    },
    {
        cat: 'cr_m_quad_plan',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const x = pick([400, 500, 600]), y = pick([300, 350, 450]);
            const totalPlan = x + y;
            const actual = Math.round(x * 1.12 + y * 1.15);
            return {
                question: `Theo kế hoạch hai tổ sản xuất phải làm tổng cộng ${totalPlan} sản phẩm. Khi thực hiện tổ I vượt mức 12%, tổ II vượt mức 15% nên cả hai tổ làm được ${actual} sản phẩm. Tính số sản phẩm được giao theo kế hoạch của tổ I.`,
                answer: x,
                explain: `Gọi kế hoạch tổ I, II là x, y: x + y = ${totalPlan} và 1,12x + 1,15y = ${actual} ⇒ x = ${x} sản phẩm.`
            };
        }
    },
    {
        cat: 'cr_m_para_arch',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const h = pick([4, 4.5, 5, 8]), halfW = pick([2, 3, 4]);
            // Gate parabola y = -a*x^2 + h passing through (halfW, 0) => a = h / halfW^2. At x = halfW/2 => y = h*(1 - 1/4) = 0.75*h
            const xTest = halfW / 2;
            const yHeight = roundTo(h * 0.75, 2);
            return {
                question: `Một cổng chào có dạng hình Parabol đỉnh cao ${h} m và bề rộng chân cổng là ${2 * halfW} m. Một xe tải nhỏ rộng ${2 * xTest} m chạy chính giữa cổng. Hỏi chiều cao tối đa của xe để lọt qua cổng là bao nhiêu mét (không chạm cổng)?`,
                answer: yHeight,
                explain: `Chọn hệ trục tọa độ gốc tại mặt đường giữa cổng: Parabol y = h(1 − x²/${halfW}²) = ${h}·(1 − x²/${halfW * halfW}). Tại biên xe x = ${xTest} m ⇒ y = ${h}·(1 − 1/4) = ${yHeight} m.`
            };
        }
    },
    {
        cat: 'cr_m_viete_sq',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const x1 = randInt(2, 5), x2 = randInt(3, 6);
            const s = x1 + x2, p = x1 * x2;
            const ans = x1 * x1 + x2 * x2;
            return {
                question: `Cho phương trình bậc hai x² − ${s}x + ${p} = 0 có hai nghiệm phân biệt x₁, x₂. Tính giá trị biểu thức A = x₁² + x₂².`,
                answer: ans,
                explain: `Theo Viète: x₁ + x₂ = ${s}, x₁x₂ = ${p} ⇒ A = (x₁ + x₂)² − 2x₁x₂ = ${s}² − 2·${p} = ${ans}.`
            };
        }
    },
    {
        cat: 'cr_m_cyclic_chord',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const angA = randInt(64, 112);
            const extD = 180 - angA; // Tứ giác ABCD nội tiếp => góc ngoài tại C bằng góc trong đối diện A, hoặc góc BCD = 180 - A
            // Use chord angle: Cho AB là đường kính, C thuộc (O), tiếp tuyến tại C cắt AB kéo dài? Use cyclic + exterior:
            const angB = pick([32, 38, 44, 52]);
            const angC = 90 - angB;
            return {
                question: `Cho tam giác ABC nội tiếp đường tròn đường kính AB, biết ∠ABC = ${angB}°. Trên cung nhỏ AC lấy điểm M bất kì (khác A, C). Tính số đo góc ∠AMC (độ).`,
                answer: 180 - angB,
                explain: `Tứ giác ABCM nội tiếp nên tổng hai góc đối ∠AMC + ∠ABC = 180° ⇒ ∠AMC = 180° − ${angB}° = ${180 - angB}°. (Hoặc số đo cung lớn AC bằng 360° − 2·${angB}° ⇒ góc nội tiếp bằng ${180 - angB}°).`
            };
        }
    },
    {
        cat: 'cr_m_prob_cards',
        scopes: ['ck2', 'ts10'],
        gen: () => {
            // Hộp có 5 thẻ đánh số 1..5, rút đồng thời 2 thẻ => n(Omega) = 10. Tổng 2 thẻ lẻ (1 lẻ + 1 chẵn): 3 * 2 = 6 => P = 0.6
            // Or 6 thẻ 1..6: n(Omega) = 15, tổng chia hết cho 3: (1,2),(1,5),(2,4),(3,6),(4,5) -> 5/15? Make clean decimal!
            const cases = [
                { n: 5, prompt: 'tổng hai số ghi trên hai thẻ là một số lẻ', p: 0.6, expl: 'Có 3 thẻ lẻ (1,3,5) và 2 thẻ chẵn (2,4). n(Ω) = 10, có 3×2 = 6 cặp tổng lẻ ⇒ P = 0,6.' },
                { n: 5, prompt: 'tích hai số ghi trên hai thẻ là số chẵn', p: 0.7, expl: 'n(Ω) = 10. Tích lẻ khi cả 2 thẻ lẻ: có 3 cặp (1,3),(1,5),(3,5) ⇒ P = 1 − 3/10 = 0,7.' },
                { n: 6, prompt: 'cả hai thẻ rút ra đều ghi số nguyên tố', p: 0.2, expl: 'Các số nguyên tố từ 1 đến 6 là {2, 3, 5}. n(Ω) = 6×5/2 = 15, số cặp nguyên tố = 3 ⇒ P = 3/15 = 0,2.' }
            ];
            const c = pick(cases);
            return {
                question: `Một hộp có ${c.n} tấm thẻ giống nhau đánh số từ 1 đến ${c.n}. Rút ngẫu nhiên đồng thời 2 tấm thẻ từ hộp. Tính xác suất để ${c.prompt} (nhập kết quả thập phân, VD: 0.6).`,
                answer: c.p,
                explain: c.expl
            };
        }
    },
    {
        cat: 'cr_m_cone_sxq',
        scopes: ['ck2', 'ts10'],
        gen: () => {
            const triples = [[6, 8, 10], [5, 12, 13], [9, 12, 15]];
            const [r, h, l] = pick(triples);
            return {
                question: `Một chiếc nón trang trí hình nón có đường kính đáy d = ${2 * r} cm, chiều cao h = ${h} cm. Tính hệ số k khi diện tích xung quanh viết dưới dạng Sxq = kπ (cm²).`,
                answer: r * l,
                explain: `Bán kính r = ${r} cm, đường sinh l = √(${r}² + ${h}²) = ${l} cm ⇒ Sxq = πrl = ${r * l}π ⇒ k = ${r * l}.`
            };
        }
    }
];

export const CR_HARD = [ // 1.0đ/câu — Bài I.3, Viète có ĐK, Bài V Hà Nội cực trị, Hình học tổng hợp
    {
        cat: 'cr_h_amgm',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const k = randInt(1, 3), d = randInt(2, 5);
            const sq = pick([3, 4, 5]);
            const c = sq * sq;
            const minVal = 2 * sq + k + d;
            return {
                question: `Cho số thực x > ${k}. Tìm giá trị nhỏ nhất của biểu thức P = x + ${fraction(String(c), `x − ${k}`)} + ${d}.`,
                answer: minVal,
                explain: `Viết P = (x − ${k}) + ${c}/(x − ${k}) + ${k + d}. Áp dụng BĐT AM-GM cho hai số dương: P ≥ 2√${c} + ${k + d} = ${minVal} (dấu "=" khi x = ${k + sq}).`
            };
        }
    },
    {
        cat: 'cr_h_fence_opt',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            // 3 perpendicular segments + 1 length = L => S = x(L - 3x) max = L^2 / 12
            const L = pick([36, 48, 60, 72]);
            const sMax = (L * L) / 12;
            return {
                question: `Một trang trại tận dụng một bức tường thẳng có sẵn làm một cạnh, dùng ${L} m lưới để rào ba cạnh còn lại và một vách ngăn ở giữa (vuông góc với tường) tạo thành hai chuồng hình chữ nhật kề nhau. Tổng diện tích lớn nhất có thể rào được bằng bao nhiêu m²?`,
                answer: sMax,
                explain: `Gọi chiều rộng vuông góc với tường là x (0 < x < ${L / 3}), chiều dài song song tường là ${L} − 3x. Diện tích S = x(${L} − 3x) = −3(x − ${L / 6})² + ${sMax} ≤ ${sMax} m².`
            };
        }
    },
    {
        cat: 'cr_h_overtake',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const v1 = 40, v2 = 60, dt = pick([1, 1.5, 2]);
            // Car 1 leaves first for dt hours (dist = v1*dt), Car 2 catches up in t = (v1*dt)/(v2 - v1)
            const tCatch = (v1 * dt) / (v2 - v1);
            const catchDist = v2 * tCatch;
            return {
                question: `Một xe tải khởi hành từ A đi đến B với vận tốc ${v1} km/h. Sau đó ${dt} giờ, một ô tô con cũng xuất phát từ A đuổi theo với vận tốc ${v2} km/h. Hỏi hai xe gặp nhau tại điểm cách A bao nhiêu km?`,
                answer: catchDist,
                explain: `Thời gian để ô tô con đuổi kịp xe tải là t = (${v1}×${dt}) / (${v2} − ${v1}) = ${tCatch} giờ ⇒ vị trí gặp cách A là ${v2}×${tCatch} = ${catchDist} km.`
            };
        }
    },
    {
        cat: 'cr_h_rad_int',
        scopes: ['ck1', 'ts10'],
        gen: () => {
            // B = (√x + 1 + d) / (√x + 1) for x >= 0 integer -> valid √x + 1 in divisors(d)
            const packs = [
                { d: 6, n: 1, divs: [1, 2, 3, 6], xs: [0, 1, 4, 25], sum: 30 },
                { d: 4, n: 1, divs: [1, 2, 4], xs: [0, 1, 9], sum: 10 },
                { d: 8, n: 1, divs: [1, 2, 4, 8], xs: [0, 1, 9, 49], sum: 59 }
            ];
            const pk = pick(packs);
            return {
                question: `Cho biểu thức B = ${fraction(`√x + ${pk.n + pk.d}`, `√x + ${pk.n}`)} (x ∈ ℕ). Tính tổng tất cả các số tự nhiên x để biểu thức B nhận giá trị nguyên.`,
                answer: pk.sum,
                explain: `Ta có B = 1 + ${pk.d}/(√x + 1). Để B ∈ ℤ với x ∈ ℕ thì √x ∈ ℕ và √x + 1 ∈ Ư(${pk.d}) ⇒ √x + 1 ∈ {${pk.divs.join(', ')}} ⇒ x ∈ {${pk.xs.join(', ')}}. Tổng bằng ${pk.sum}.`
            };
        }
    },
    {
        cat: 'cr_h_circ_chord_sum',
        scopes: ['ck1', 'ts10'],
        gen: () => {
            // Two tangents MA, MB circle (O; R). H is intersection OM & AB. R = 15, OM = 25 => MA = 20, OH = R²/OM = 9, MH = 16
            const triples = [[6, 8, 10], [15, 20, 25]];
            const [r, ma, om] = pick(triples);
            const mh = roundTo((ma * ma) / om, 2);
            return {
                question: `Cho đường tròn (O; ${r} cm), từ điểm M với OM = ${om} cm kẻ hai tiếp tuyến MA, MB tới đường tròn. Gọi H là giao điểm của OM và dây AB. Tính độ dài đoạn MH (cm).`,
                answer: mh,
                explain: `MA = √(${om}² − ${r}²) = ${ma} cm. Trong ΔOAM vuông tại A, AH ⊥ OM ⇒ MA² = MH·OM ⇒ MH = ${ma * ma}/${om} = ${mh} cm.`
            };
        }
    },
    {
        cat: 'cr_h_viete_cond',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            // x^2 - 2(m+1)x + m^2 + k = 0 with k = 2b+1 => m > b. Target m2 = b + c => P = x1^2 + x2^2 - x1x2
            const b = randInt(1, 2), c = randInt(1, 3);
            const k = 2 * b + 1;
            const mGood = b + c;
            const pVal = mGood * mGood + 8 * mGood + 4 - 3 * k;
            const mBad = -8 - mGood;
            return {
                question: `Tìm tham số m để phương trình x² − 2(m + 1)x + m² + ${k} = 0 có hai nghiệm phân biệt x₁, x₂ thỏa mãn x₁² + x₂² − x₁x₂ = ${pVal}.`,
                answer: mGood,
                explain: `Δ' = (m + 1)² − (m² + ${k}) = 2m − ${k - 1} > 0 ⇔ m > ${b}. Theo Viète: x₁ + x₂ = 2(m + 1), x₁x₂ = m² + ${k}. Khi đó (x₁ + x₂)² − 3x₁x₂ = m² + 8m + ${4 - 3 * k} = ${pVal} ⇔ m = ${mGood} (nhận) hoặc m = ${mBad} (loại vì m ≤ ${b}).`
            };
        }
    },
    {
        cat: 'cr_h_para_area',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            // (P): y = x^2 cuts (d): y = x + 2 at (-1; 1) and (2; 4) -> Area OAB = 0.5 * |x2 - x1| * yIntercept = 0.5 * 3 * 2 = 3
            const cases = [
                { b: 1, c: 2, y0: 2, x1: -1, x2: 2, area: 3 },
                { b: 2, c: 3, y0: 3, x1: -1, x2: 3, area: 6 },
                { b: 1, c: 6, y0: 6, x1: -2, x2: 3, area: 15 }
            ];
            const pk = pick(cases);
            return {
                question: `Đường thẳng (d): y = ${pk.b === 1 ? '' : pk.b}x + ${pk.c} cắt Parabol (P): y = x² tại hai điểm phân biệt A, B. Tính diện tích tam giác OAB (đvdt).`,
                answer: pk.area,
                explain: `Hoành độ giao điểm x₁ = ${pk.x1}, x₂ = ${pk.x2}. (d) cắt trục Oy tại C(0; ${pk.y0}) ⇒ S_OAB = (1/2)·OC·(|x₁| + |x₂|) = (1/2)·${pk.y0}·${Math.abs(pk.x2 - pk.x1)} = ${pk.area}.`
            };
        }
    },
    {
        cat: 'cr_h_rect_diag',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            // Rectangular garden: perimeter 2(a+b), area a*b -> find longer side
            const a = randInt(12, 18), b = randInt(7, 11);
            const perim = 2 * (a + b), area = a * b;
            return {
                question: `Một mảnh vườn hình chữ nhật có chu vi ${perim} m và diện tích ${area} m². Tính chiều dài của mảnh vườn đó (m).`,
                answer: a,
                explain: `Nửa chu vi a + b = ${a + b}, tích ab = ${area} ⇒ chiều dài và chiều rộng là nghiệm phương trình X² − ${a + b}X + ${area} = 0 ⇒ X = ${a} và X = ${b}. Chiều dài bằng ${a} m.`
            };
        }
    },
    {
        cat: 'cr_h_prob_urn2',
        scopes: ['ck2', 'ts10'],
        gen: () => {
            // Hộp I {1,2,3,4}, Hộp II {2,3,4,5}. Chọn mỗi hộp 1 quả. Tổng chia hết cho 3? (1+2,1+5,2+4,3+3,4+2,4+5) = 6/16 = 0.375
            return {
                question: `Hộp I chứa 4 quả cầu đánh số 1, 2, 3, 4; hộp II chứa 4 quả cầu đánh số 2, 3, 4, 5. Lấy ngẫu nhiên từ mỗi hộp 1 quả cầu. Tính xác suất để tổng hai số trên hai quả cầu chia hết cho 3 (nhập số thập phân, VD: 0.375).`,
                answer: 0.375,
                explain: `n(Ω) = 4×4 = 16. Các cặp (a; b) có tổng chia hết cho 3 gồm (1;2), (1;5), (2;4), (3;3), (4;2), (4;5) — có 6 cặp ⇒ P = 6/16 = 0,375.`
            };
        }
    }
];

// ============================================================
// CÂU HỎI ĐỌC DỮ LIỆU TỪ HÌNH VẼ SVG (12 DẠNG SGK & TUYỂN SINH 10)
// ============================================================
export const MC_VISUAL_BANK = [
    {
        cat: 'vis_mc_sys',
        figType: 'linear_system_graph',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const x0 = randInt(1, 3), y0 = randInt(1, 3);
            return {
                question: 'Hai đường thẳng d₁ và d₂ biểu diễn tập nghiệm của một hệ phương trình bậc nhất hai ẩn cắt nhau tại điểm M như hình vẽ bên. Nghiệm (x; y) của hệ phương trình là:',
                answerChoices: uniq4(`(${x0}; ${y0})`, [`(${x0 + 1}; ${y0})`, `(${x0}; ${y0 + 1})`, `(${x0 + 1}; ${y0 + 1})`]),
                explain: `Từ lưới tọa độ Oxy, giao điểm M của d₁ và d₂ có hoành độ x = ${x0}, tung độ y = ${y0} ⇒ nghiệm (${x0}; ${y0}).`,
                figure: { type: 'linear_system_graph', params: { x0, y0, tag: 'Đọc nghiệm hệ PT từ giao điểm M trên Oxy' } }
            };
        }
    },
    {
        cat: 'vis_mc_trig',
        figType: 'trig_right_triangle',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const pairs = [[3, 4, 5], [6, 8, 10], [5, 12, 13]];
            const [ab, ac, bc] = pick(pairs);
            const g = gcd(ab, bc);
            return {
                question: 'Quan sát tam giác ABC vuông tại A gắn số đo hai cạnh trên hình vẽ bên. Giá trị tỉ số lượng giác sin(C) bằng:',
                answerChoices: uniq4(`${ab / g}/${bc / g}`, [`${ac / g}/${bc / g}`, `${ab}/${ac}`, `${bc / g}/${ab / g}`]),
                explain: `Từ hình: AB = ${ab} cm, BC = ${bc} cm ⇒ sin(C) = AB/BC = ${ab}/${bc} = ${ab / g}/${bc / g}.`,
                figure: { type: 'trig_right_triangle', params: { abLabel: `${ab} cm`, bcLabel: `${bc} cm`, acLabel: '?', tag: 'Tam giác vuông gắn số đo cạnh' } }
            };
        }
    },
    {
        cat: 'vis_mc_theodolite',
        figType: 'trig_theodolite_real',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const eyeH = 1.5, dist = pick([20, 24, 30]), ang = 45;
            const h = dist + eyeH;
            return {
                question: 'Một kỹ sư dùng giác kế đặt cách chân tháp đúng khoảng cách ngang ghi trên hình, chiều cao từ mặt đất đến ống ngắm là 1,5 m và đo được góc nâng lên đỉnh tháp như hình vẽ bên. Chiều cao h của tháp bằng:',
                answerChoices: uniq4(`${String(h).replace('.', ',')} m`, [`${dist} m`, `${String(dist - eyeH).replace('.', ',')} m`, `${String(h + 3).replace('.', ',')} m`]),
                explain: `Phần từ ống ngắm lên đỉnh tháp cao ${dist}·tan(45°) = ${dist} m. Cộng thêm chiều cao giác kế 1,5 m ta được h = ${String(h).replace('.', ',')} m.`,
                figure: { type: 'trig_theodolite_real', params: { eyeHLabel: '1,5 m', dist, angle: ang, tag: 'Đo chiều cao bằng giác kế (có chiều cao mắt)' } }
            };
        }
    },
    {
        cat: 'vis_mc_tangent',
        figType: 'circle_angle_chord',
        scopes: ['ck1', 'ts10'],
        gen: () => {
            const pairs = [[3, 4, 5], [6, 8, 10], [5, 12, 13]];
            const [r, ma, om] = pick(pairs);
            return {
                question: 'Cho đường tròn (O) và hai tiếp tuyến MA, MB có các kích thước ghi trên hình vẽ bên. Độ dài đoạn tiếp tuyến MA bằng:',
                answerChoices: uniq4(`${ma} cm`, [`${om + r} cm`, `${ma + 2} cm`, `${r + 1} cm`]),
                explain: `Từ hình: OA = ${r} cm, OM = ${om} cm. Tam giác OAM vuông tại A ⇒ MA = √(${om}² − ${r}²) = ${ma} cm.`,
                figure: { type: 'circle_angle_chord', params: { mode: 'tangent', R: r, OM: om, tag: 'Hai tiếp tuyến đường tròn (đọc R và OM)' } }
            };
        }
    },
    {
        cat: 'vis_mc_sector',
        figType: 'circle_sector_shaded',
        scopes: ['ck1', 'ck2', 'ts10'],
        gen: () => {
            const packs = [
                { deg: 60, R: 6, ans: '6π cm²', wrongs: ['12π cm²', '36π cm²', '3π cm²'] },
                { deg: 90, R: 6, ans: '9π cm²', wrongs: ['18π cm²', '36π cm²', '6π cm²'] },
                { deg: 120, R: 6, ans: '12π cm²', wrongs: ['24π cm²', '6π cm²', '36π cm²'] },
                { deg: 120, R: 3, ans: '3π cm²', wrongs: ['9π cm²', '6π cm²', '12π cm²'] }
            ];
            const pk = pick(packs);
            return {
                question: 'Quan sát hình quạt tròn tô màu với các kích thước ghi trên hình vẽ bên. Diện tích phần hình quạt tròn tô màu bằng:',
                answerChoices: [pk.ans, ...pk.wrongs],
                explain: `Đọc từ hình: n = ${pk.deg}°, R = ${pk.R} cm ⇒ S = πR²·n/360 = ${pk.ans}.`,
                figure: { type: 'circle_sector_shaded', params: { deg: pk.deg, R: pk.R, tag: 'Hình quạt tròn gắn góc & bán kính' } }
            };
        }
    },
    {
        cat: 'vis_mc_parabola',
        figType: 'parabola_line_grid',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const pairs = [
                { a: 1, ptX: 2, choices: ['a = 1', 'a = 2', 'a = −1', 'a = 4'] },
                { a: 2, ptX: 1, choices: ['a = 2', 'a = 1', 'a = 4', 'a = −2'] },
                { a: -1, ptX: 2, choices: ['a = −1', 'a = 1', 'a = −2', 'a = 2'] },
                { a: -2, ptX: 1, choices: ['a = −2', 'a = 2', 'a = −1', 'a = −4'] }
            ];
            const p = pick(pairs);
            const y0 = p.a * p.ptX * p.ptX;
            return {
                question: 'Cho Parabol (P): y = ax² đi qua điểm được đánh dấu trên lưới tọa độ như hình vẽ bên. Hệ số a bằng:',
                answerChoices: p.choices,
                explain: `Từ hình vẽ, (P) đi qua điểm (${p.ptX}; ${y0}) ⇒ ${y0} = a·(${p.ptX})² ⇒ ${p.choices[0]}.`,
                figure: { type: 'parabola_line_grid', params: { a: p.a, ptX: p.ptX, tag: 'Đọc tọa độ điểm thuộc Parabol (P)' } }
            };
        }
    },
    {
        cat: 'vis_mc_central_ang',
        figType: 'circle_angle_chord',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const ang = pick([35, 42, 48, 55, 62]);
            return {
                question: 'Cho đường tròn tâm O với số đo góc ở tâm ghi trực tiếp trên hình vẽ bên. Số đo góc nội tiếp ∠ACB là:',
                answerChoices: uniq4(`${ang}°`, [`${2 * ang}°`, `${90 - ang}°`, `${ang + 15}°`]),
                explain: `Góc ở tâm ∠AOB = ${2 * ang}° ⇒ góc nội tiếp ∠ACB = ${2 * ang}° / 2 = ${ang}°.`,
                figure: { type: 'circle_angle_chord', params: { mode: 'central', central: 2 * ang, lblC: '?', tag: 'Đọc số đo góc ở tâm trên đường tròn' } }
            };
        }
    },
    {
        cat: 'vis_mc_pie_stat',
        figType: 'stat_bar_pie_chart',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const sets = [
                { values: [25, 45, 20, 10], total: 200, ans: 140, labels: ['Tốt', 'Khá', 'Đạt', 'Chưa đạt'] },
                { values: [30, 40, 22, 8], total: 150, ans: 105, labels: ['Tốt', 'Khá', 'Đạt', 'Chưa đạt'] }
            ];
            const s = pick(sets);
            return {
                question: `Biểu đồ hình quạt tròn bên dưới biểu diễn kết quả xếp loại rèn luyện của ${s.total} học sinh khối 9. Tổng số học sinh đạt loại Tốt và Khá là:`,
                answerChoices: uniq4(`${s.ans} học sinh`, [`${Math.round(s.total * s.values[0] / 100)} học sinh`, `${s.total - s.ans} học sinh`, `${s.ans + 15} học sinh`]),
                explain: `Tỉ lệ Tốt & Khá là ${s.values[0]}% + ${s.values[1]}% = ${s.values[0] + s.values[1]}% ⇒ số HS là ${s.total} × ${s.values[0] + s.values[1]}% = ${s.ans}.`,
                figure: { type: 'stat_bar_pie_chart', params: { mode: 'pie', labels: s.labels, values: s.values, tag: 'Biểu đồ hình quạt tròn xếp loại học lực' } }
            };
        }
    },
    {
        cat: 'vis_mc_spinner',
        figType: 'prob_spinner_urn',
        scopes: ['ck2', 'ts10'],
        gen: () => {
            const n = 8; // 8 sectors 1..8: >= 6 => {6,7,8} = 3/8
            return {
                question: 'Quay ngẫu nhiên một lần đĩa tròn đồng chất chia làm 8 phần bằng nhau đánh số từ 1 đến 8 như hình vẽ. Xác suất để mũi tên chỉ vào ô ghi số nguyên tố là:',
                answerChoices: uniq4(`1/2`, [`3/8`, `5/8`, `1/4`]),
                explain: `Các số nguyên tố từ 1 đến 8 gồm {2, 3, 5, 7} (4 số). Vậy P = 4/8 = 1/2.`,
                figure: { type: 'prob_spinner_urn', params: { n: 8, eventHint: 'Ô số nguyên tố?', tag: 'Đĩa quay đồng chất 8 ô đánh số' } }
            };
        }
    },
    {
        cat: 'vis_mc_cone_dim',
        figType: 'solid_3d_dims',
        scopes: ['ck2', 'ts10'],
        gen: () => {
            const triples = [[3, 4, 5], [6, 8, 10]];
            const [r, h, l] = pick(triples);
            return {
                question: 'Cho hình nón với các kích thước bán kính r và đường sinh l ghi trực tiếp trên hình vẽ bên. Thể tích khối nón bằng:',
                answerChoices: uniq4(`${(r * r * h) / 3}π cm³`, [`${r * r * h}π cm³`, `${r * l}π cm³`, `${r * r * l}π cm³`]),
                explain: `Từ hình: r = ${r} cm, l = ${l} cm ⇒ h = √(${l}² − ${r}²) = ${h} cm ⇒ V = (1/3)πr²h = ${(r * r * h) / 3}π cm³.`,
                figure: { type: 'solid_3d_dims', params: { kind: 'cone', r, l, tag: 'Hình nón gắn r và đường sinh l' } }
            };
        }
    }
];

export const CR_VISUAL_BANK = [
    {
        cat: 'vis_cr_sys',
        figType: 'linear_system_graph',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const x0 = randInt(1, 3), y0 = randInt(1, 3);
            const ans = 2 * x0 + y0;
            return {
                question: 'Hai đường thẳng d₁ và d₂ cắt nhau tại điểm M(x₀; y₀) trên lưới tọa độ ở hình vẽ bên. Tính giá trị biểu thức S = 2x₀ + y₀.',
                answer: ans,
                explain: `Đọc từ đồ thị: giao điểm M(${x0}; ${y0}) ⇒ S = 2(${x0}) + ${y0} = ${ans}.`,
                figure: { type: 'linear_system_graph', params: { x0, y0, tag: 'Đọc tọa độ giao điểm M từ đồ thị' } }
            };
        }
    },
    {
        cat: 'vis_cr_trig_alt',
        figType: 'trig_right_triangle',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const pairs = [[6, 8, 10], [15, 20, 25]];
            const [ab, ac, bc] = pick(pairs);
            const ah = roundTo((ab * ac) / bc, 2);
            return {
                question: 'Quan sát tam giác ABC vuông tại A với đường cao AH và độ dài hai cạnh góc vuông ghi trên hình vẽ bên. Tính độ dài đường cao AH (cm).',
                answer: ah,
                explain: `BC = √(${ab}² + ${ac}²) = ${bc} cm ⇒ AH = AB·AC/BC = ${ab * ac}/${bc} = ${ah} cm.`,
                figure: { type: 'trig_right_triangle', params: { abLabel: `${ab} cm`, acLabel: `${ac} cm`, altH: true, altLabel: '?', tag: 'Tam giác vuông đường cao AH' } }
            };
        }
    },
    {
        cat: 'vis_cr_theodolite_2pt',
        figType: 'trig_theodolite_real',
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const cd = pick([20, 30, 40]);
            const angD = 30, angC = 45;
            // h = cd / (sqrt(3) - 1)
            const h = roundTo(cd / (Math.sqrt(3) - 1), 1);
            return {
                question: `Để đo chiều cao AB của một tòa tháp, người ta đứng ở hai điểm C, D thẳng hàng với chân tháp A như hình vẽ (khoảng cách CD = ${cd} m, góc nâng tại D và C ghi trực tiếp trên hình). Tính chiều cao h = AB của tòa tháp (m, làm tròn đến chữ số thập phân thứ nhất).`,
                answer: h,
                explain: `Ta có AD = h·cot(30°) = h√3 và AC = h·cot(45°) = h. Suy ra CD = h(√3 − 1) ⇒ h = ${cd}/(√3 − 1) ≈ ${h} m.`,
                figure: { type: 'trig_theodolite_real', params: { twoPoints: true, cdDist: cd, angD, angC, tag: 'Đo chiều cao công trình từ hai điểm C, D' } }
            };
        }
    },
    {
        cat: 'vis_cr_tan_secant',
        figType: 'circle_tangent_secant',
        scopes: ['ck1', 'ts10'],
        gen: () => {
            const cases = [
                { mc: 4, cd: 5, ma: 6 },
                { mc: 4, cd: 12, ma: 8 },
                { mc: 9, cd: 7, ma: 12 },
                { mc: 5, cd: 15, ma: 10 }
            ];
            const c = pick(cases);
            return {
                question: 'Từ điểm M nằm ngoài đường tròn (O) kẻ tiếp tuyến MA và cát tuyến MCD với các số đo ghi trực tiếp trên hình vẽ bên. Tính độ dài đoạn tiếp tuyến MA (cm).',
                answer: c.ma,
                explain: `Áp dụng tính chất tiếp tuyến và cát tuyến (tam giác đồng dạng ΔMAC ~ ΔMDA): MA² = MC·MD = ${c.mc}×(${c.mc} + ${c.cd}) = ${c.ma * c.ma} ⇒ MA = ${c.ma} cm.`,
                figure: { type: 'circle_tangent_secant', params: { mc: c.mc, cd: c.cd, maLabel: 'MA = ?', tag: 'Tiếp tuyến & cát tuyến (hệ thức MA² = MC·MD)' } }
            };
        }
    },
    {
        cat: 'vis_cr_annulus',
        figType: 'circle_sector_shaded',
        scopes: ['ck1', 'ts10'],
        gen: () => {
            const R = randInt(6, 10), r = randInt(2, 4);
            const k = R * R - r * r;
            return {
                question: 'Cho hình vành khuyên tô màu giới hạn bởi hai đường tròn đồng tâm có bán kính ghi trực tiếp trên hình vẽ. Tính hệ số k khi diện tích hình vành khuyên viết dưới dạng S = kπ (cm²).',
                answer: k,
                explain: `S = π(R² − r²) = π(${R}² − ${r}²) = ${k}π ⇒ k = ${k}.`,
                figure: { type: 'circle_sector_shaded', params: { mode: 'annulus', R, r, tag: 'Hình vành khuyên gắn hai bán kính' } }
            };
        }
    },
    {
        cat: 'vis_cr_stat_hist',
        figType: 'stat_bar_pie_chart',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const sets = [
                { values: [10, 18, 8, 4], n: 40 },
                { values: [15, 20, 10, 5], n: 50 },
                { values: [8, 12, 16, 4], n: 40 }
            ];
            const s = pick(sets);
            const pct = Math.round(((s.values[0] + s.values[1]) / s.n) * 100);
            return {
                question: 'Biểu đồ tần số ghép nhóm bên dưới thống kê thời gian sử dụng điện thoại (giờ/tuần) của học sinh một khối lớp. Tính tổng tỉ lệ phần trăm (%) học sinh thuộc hai nhóm [0; 4) và [4; 8) (chỉ nhập số).',
                answer: pct,
                explain: `Tổng số HS = ${s.values.join(' + ')} = ${s.n}. Hai nhóm đầu có ${s.values[0]} + ${s.values[1]} = ${s.values[0] + s.values[1]} HS ⇒ tỉ lệ = ${pct}%.`,
                figure: { type: 'stat_bar_pie_chart', params: { histogram: true, labels: ['[0; 4)', '[4; 8)', '[8; 12)', '[12; 16)'], values: s.values, tag: 'Biểu đồ tần số ghép nhóm' } }
            };
        }
    },
    {
        cat: 'vis_cr_ortho',
        figType: 'circle_altitude_orthocenter',
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const angA = pick([52, 58, 64, 70, 76]);
            const angBHC = 180 - angA;
            return {
                question: 'Cho tam giác nhọn ABC có hai đường cao BE, CF cắt nhau tại trực tâm H, số đo góc ∠BAC ghi trực tiếp trên hình vẽ bên. Tính số đo góc ∠BHC (độ).',
                answer: angBHC,
                explain: `Tứ giác AEHF nội tiếp (∠AEH = ∠AFH = 90°) ⇒ ∠EHF = 180° − ∠A = ${angBHC}°. Do đối đỉnh nên ∠BHC = ∠EHF = ${angBHC}°.`,
                figure: { type: 'circle_altitude_orthocenter', params: { angA, showCircle: true, qLabel: '∠BHC = ?', tag: 'Trực tâm tam giác & Tứ giác nội tiếp AEHF' } }
            };
        }
    },
    {
        cat: 'vis_cr_solid_comp',
        figType: 'solid_composite_real',
        scopes: ['ck2', 'ts10'],
        gen: () => {
            const sub = pick(['tennis_tube', 'water_rise', 'silo_cone_cyl']);
            if (sub === 'tennis_tube') {
                const R = pick([3, 6]);
                // V_cyl = pi*R^2*(6R) = 6*pi*R^3, 3*V_sph = 3*(4/3)*pi*R^3 = 4*pi*R^3 => V_empty = 2*pi*R^3 => k = 2*R^3
                const k = 2 * R * R * R;
                return {
                    question: `Một ống đựng hình trụ chứa vừa khít 3 quả bóng tennis giống nhau hình cầu tiếp xúc nhau và tiếp xúc với hai nắp ống như hình vẽ, bán kính mỗi quả bóng R = ${R} cm. Tính hệ số k khi thể tích phần khoảng trống bên trong ống viết dưới dạng V_trống = kπ (cm³).`,
                    answer: k,
                    explain: `Chiều cao ống trụ h = 6R = ${6 * R} cm ⇒ V_trụ = πR²·6R = 6πR³. Thể tích 3 quả bóng là 3·(4/3)πR³ = 4πR³ ⇒ V_trống = 2πR³ = ${k}π ⇒ k = ${k}.`,
                    figure: { type: 'solid_composite_real', params: { kind: 'tennis_tube', r: R, tag: 'Ống trụ đựng 3 quả bóng khít' } }
                };
            }
            if (sub === 'water_rise') {
                const Rc = 6, rb = 3;
                // (4/3)*pi*3^3 = pi*6^2*dh => 36*pi = 36*pi*dh => dh = 1 cm
                const cases = [
                    { Rc: 6, rb: 3, dh: 1 },
                    { Rc: 4, rb: 3, dh: 2.25 },
                    { Rc: 3, rb: 3, dh: 4 }
                ];
                const pk = pick(cases);
                return {
                    question: `Một cốc thủy tinh hình trụ có bán kính đáy r_trụ = ${pk.Rc} cm đang đựng nước. Khi thả chìm hoàn toàn một viên bi đặc hình cầu bán kính R_bi = ${pk.rb} cm vào cốc (nước không tràn ra ngoài), mực nước dâng thêm một đoạn Δh bằng bao nhiêu cm?`,
                    answer: pk.dh,
                    explain: `Thể tích nước dâng bằng thể tích viên bi: π·r_trụ²·Δh = (4/3)π·R_bi³ ⇒ Δh = 4·${pk.rb}³ / (3·${pk.Rc}²) = ${pk.dh} cm.`,
                    figure: { type: 'solid_composite_real', params: { kind: 'water_rise', Rc: pk.Rc, rb: pk.rb, dhLabel: 'Δh = ?', tag: 'Mực nước dâng khi thả chìm khối cầu' } }
                };
            }
            const r = 3, h1 = 6, h2 = 4;
            // V = pi*r^2*h1 + (1/3)*pi*r^2*h2 = 54pi + 12pi = 66pi
            const k = r * r * h1 + (r * r * h2) / 3;
            return {
                question: `Một tháp chứa nông sản gồm phần thân hình trụ và phần mái hình nón có chung bán kính đáy r = ${r} m, chiều cao thân h₁ = ${h1} m và chiều cao mái h₂ = ${h2} m như hình vẽ bên. Tính hệ số k khi tổng thể tích của tháp viết dưới dạng V = kπ (m³).`,
                answer: k,
                explain: `V = πr²h₁ + (1/3)πr²h₂ = π·${r}²·${h1} + (1/3)π·${r}²·${h2} = ${r * r * h1}π + ${(r * r * h2) / 3}π = ${k}π ⇒ k = ${k}.`,
                figure: { type: 'solid_composite_real', params: { kind: 'silo_cone_cyl', r, h1, h2, tag: 'Tháp chứa hình trụ kết hợp mái nón' } }
            };
        }
    }
];

function drawDistinct(pool, scope, count, usedCats = new Set(), usedFigTypes = new Set()) {
    const filtered = pool.filter(item => item.scopes.includes(scope));
    const shuffled = [...(filtered.length ? filtered : pool)].sort(() => Math.random() - 0.5);
    const out = [];
    // Pass 1: unique cat AND unique figType
    for (const item of shuffled) {
        if (out.length === count) break;
        if (item.cat && usedCats.has(item.cat)) continue;
        if (item.figType && usedFigTypes.has(item.figType)) continue;
        out.push(item.gen());
        if (item.cat) usedCats.add(item.cat);
        if (item.figType) usedFigTypes.add(item.figType);
    }
    // Pass 2 fallback: unique cat (allows same figure.type with different mode/scene e.g. gk1 limited curriculum)
    if (out.length < count) {
        for (const item of shuffled) {
            if (out.length === count) break;
            if (item.cat && usedCats.has(item.cat)) continue;
            out.push(item.gen());
            if (item.cat) usedCats.add(item.cat);
        }
    }
    // Pass 3 emergency fallback
    let idx = 0;
    while (out.length < count && shuffled.length > 0) {
        out.push(shuffled[idx++ % shuffled.length].gen());
    }
    return out;
}

export function generateScopedExam(scope = 'ts10') {
    const usedCats = new Set();
    const usedTypes = new Set();
    const visMC = drawDistinct(MC_VISUAL_BANK, scope, 3, usedCats, usedTypes);
    const stdMC = drawDistinct(MC_BANK, scope, 9, usedCats, usedTypes);
    // Exactly 3 explicit visual questions in MC (indices 0, 4, 9)
    const mc = [visMC[0], stdMC[0], stdMC[1], stdMC[2], visMC[1], stdMC[3], stdMC[4], stdMC[5], stdMC[6], visMC[2], stdMC[7], stdMC[8]];

    const visCR = drawDistinct(CR_VISUAL_BANK, scope, 2, usedCats, usedTypes);
    const easy = drawDistinct(CR_EASY, scope, 2, usedCats, usedTypes);
    const med = drawDistinct(CR_MEDIUM, scope, 3, usedCats, usedTypes);
    const hard = drawDistinct(CR_HARD, scope, 2, usedCats, usedTypes);
    // 9 CR items: 2 easy, 4 med (visCR[0] at index 3), 3 hard (visCR[1] at index 7) => 5 figures total per exam
    const constructedResponse = [
        easy[0], easy[1],
        med[0], visCR[0], med[1], med[2],
        hard[0], visCR[1], hard[1]
    ];

    return {
        multipleChoice: mc,
        constructedResponse
    };
}
