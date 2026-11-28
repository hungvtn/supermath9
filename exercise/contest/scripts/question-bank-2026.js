// Ngân hàng câu hỏi Toán 9 GDPT 2018 (Cập nhật 2026) phân loại theo 5 kỳ thi: gk1, ck1, gk2, ck2, ts10
import { fraction, sqrt } from '../../../learn/utils/util.js';

function randInt(a, b) {
    return Math.floor(Math.random() * (b - a + 1)) + a;
}
function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

// ============================================================
// PHẦN I: TRẮC NGHIỆM (12 câu x 0.25đ = 3.0đ)
// ============================================================
export const MC_BANK = [
    // --- GK1 (Hệ PT, PT quy về bậc nhất, BPT bậc nhất, Tỉ số lượng giác) ---
    {
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const x = randInt(1, 6), y = randInt(1, 6);
            const a1 = randInt(2, 4), b1 = randInt(1, 3);
            const a2 = randInt(1, 3), b2 = -randInt(2, 4);
            const c1 = a1 * x + b1 * y;
            const c2 = a2 * x + b2 * y;
            const b1Str = b1 === 1 ? '+' : `+ ${b1}`;
            const b2Abs = Math.abs(b2);
            const eq1 = `${a1}x ${b1Str}y = ${c1}`.replace('+ y', '+ y');
            const eq2 = `${a2 === 1 ? '' : a2}x − ${b2Abs}y = ${c2}`;
            return {
                question: `Cặp số (x; y) nào là nghiệm của hệ phương trình:<br>{{SYS: ${eq1} ;; ${eq2}}}`,
                answerChoices: [`(${x}; ${y})`, `(${x + 1}; ${y})`, `(${x}; ${y + 1})`, `(${y + 1}; ${x + 2})`],
                explain: `Thay x = ${x}, y = ${y} vào hai phương trình ta thấy đều thỏa mãn: ${a1}(${x}) + ${b1}(${y}) = ${c1} và ${a2}(${x}) − ${b2Abs}(${y}) = ${c2}.`
            };
        }
    },
    {
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const a = randInt(2, 6);
            let b = randInt(3, 9);
            if (b === a) b = a + 2;
            const choices = Array.from(new Set([
                `${a + b}`,
                `${Math.abs(a - b)}`,
                `${a * b}`,
                `${a + b + 2}`,
                `${a + b - 2}`
            ])).slice(0, 4);
            return {
                question: `Tổng các nghiệm của phương trình tích (x − ${a})(${b} − x) = 0 là:`,
                answerChoices: choices,
                explain: `Phương trình (x − ${a})(${b} − x) = 0 có hai nghiệm phân biệt x = ${a} và x = ${b}. Tổng các nghiệm là ${a} + ${b} = ${a + b}.`
            };
        }
    },
    {
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const a = randInt(2, 7);
            return {
                question: `Điều kiện xác định của phương trình ${fraction('2x + 1', `x - ${a}`)} = 3 là:`,
                answerChoices: [`x ≠ ${a}`, `x ≠ -${a}`, `x ≥ ${a}`, `x > ${a}`],
                explain: `Mẫu thức x - ${a} ≠ 0 ⇔ x ≠ ${a}.`
            };
        }
    },
    {
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const a = randInt(2, 5), b = a * randInt(2, 6);
            const k = b / a;
            return {
                question: `Nghiệm của bất phương trình -${a}x + ${b} > 0 là:`,
                answerChoices: [`x < ${k}`, `x > ${k}`, `x ≤ ${k}`, `x > -${k}`],
                explain: `-${a}x > -${b}. Chia hai vế cho số âm -${a} (đổi chiều bất đẳng thức) ta được x < ${k}.`
            };
        }
    },
    {
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const m = randInt(2, 5), n = randInt(1, 4);
            return {
                question: `Cho a < b. Bất đẳng thức nào sau đây luôn ĐÚNG?`,
                answerChoices: [`-${m}a + ${n} > -${m}b + ${n}`, `${m}a > ${m}b`, `a - ${n} > b - ${n}`, `-${m}a < -${m}b`],
                explain: `Nhân hai vế với số âm -${m} làm đổi chiều thành -${m}a > -${m}b, cộng thêm ${n} giữ nguyên chiều.`
            };
        }
    },
    {
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]];
            const [ab, ac, bc] = pick(triples);
            const g = gcd(ab, bc);
            return {
                question: `Cho tam giác ABC vuông tại A có AB = ${ab} cm, AC = ${ac} cm. Tính sin(C).`,
                answerChoices: [`${ab / g}/${bc / g}`, `${ac / g}/${bc / g}`, `${ab}/${ac}`, `${bc / g}/${ab / g}`],
                explain: `Theo định lí Pythagore: BC = √(${ab}² + ${ac}²) = ${bc} cm. Do đó sin(C) = AB/BC = ${ab}/${bc} = ${ab / g}/${bc / g}.`
            };
        }
    },
    {
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const ang = pick([25, 32, 38, 42, 55, 65]);
            return {
                question: `Cho góc nhọn α = ${ang}°. Tỉ số lượng giác nào sau đây bằng sin(${ang}°)?`,
                answerChoices: [`cos(${90 - ang}°)`, `cos(${ang}°)`, `tan(${90 - ang}°)`, `cot(${ang}°)`],
                explain: `Hai góc phụ nhau (${ang}° + ${90 - ang}° = 90°) có sin góc này bằng cos góc kia.`
            };
        }
    },
    {
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const x = randInt(2, 5), y = randInt(1, 4);
            const c = 3 * x - 2 * y;
            return {
                question: `Phương trình bậc nhất hai ẩn 3x - 2y = ${c} nhận cặp số nào sau đây làm nghiệm?`,
                answerChoices: [`(${x}; ${y})`, `(${x}; ${y + 1})`, `(${x + 1}; ${y})`, `(0; ${c})`],
                explain: `Thay x = ${x}, y = ${y}: 3(${x}) - 2(${y}) = ${3 * x - 2 * y} = ${c}.`
            };
        }
    },

    // --- CK1 (Thêm Căn thức & Đường tròn) ---
    {
        scopes: ['ck1', 'ts10'],
        gen: () => {
            const a = randInt(2, 5), b = a * randInt(1, 4);
            return {
                question: `Điều kiện xác định của biểu thức ${sqrt(`${a}x - ${b}`)} là:`,
                answerChoices: [`x ≥ ${b / a}`, `x > ${b / a}`, `x ≤ ${b / a}`, `x ≥ -${b / a}`],
                explain: `Biểu thức trong căn bậc hai không âm: ${a}x - ${b} ≥ 0 ⇔ x ≥ ${b / a}.`
            };
        }
    },
    {
        scopes: ['ck1', 'ts10'],
        gen: () => {
            const a = randInt(2, 6), b = randInt(2, 5);
            const ans = a * b - a;
            const choices = Array.from(new Set([
                `${ans}`,
                `${a * b + a}`,
                `${a + b + 3}`,
                `${a * b + 1}`,
                `${ans + 4}`
            ])).slice(0, 4);
            return {
                question: `Rút gọn biểu thức √(${a * a} × ${b * b}) − ∛(${a * a * a}) ta được:`,
                answerChoices: choices,
                explain: `√(${a * a} × ${b * b}) − ∛(${a * a * a}) = ${a * b} − ${a} = ${ans}.`
            };
        }
    },
    {
        scopes: ['ck1', 'ts10'],
        gen: () => {
            const r = randInt(5, 12), d = randInt(2, r - 1);
            return {
                question: `Cho đường tròn (O; ${r} cm) và đường thẳng a có khoảng cách từ tâm O đến a là d = ${d} cm. Vị trí tương đối của a và (O) là:`,
                answerChoices: [`Cắt nhau tại 2 điểm`, `Tiếp xúc nhau`, `Không giao nhau`, `Trùng nhau`],
                explain: `Vì d = ${d} cm < R = ${r} cm nên đường thẳng a cắt đường tròn (O) tại 2 điểm phân biệt.`
            };
        }
    },
    {
        scopes: ['ck1', 'ts10'],
        gen: () => {
            const r = randInt(4, 9), deg = pick([60, 90, 120]);
            return {
                question: `Diện tích hình quạt tròn bán kính R = ${r} cm, cung có số đo ${deg}° bằng:`,
                answerChoices: [`${fraction(`${r * r * deg}`, '360')}π cm²`, `${fraction(`${r * deg}`, '180')}π cm²`, `${r * r}π cm²`, `${2 * r}π cm²`],
                explain: `Công thức diện tích hình quạt tròn: S = πR²n / 360 = π × ${r}² × ${deg} / 360.`
            };
        }
    },
    {
        scopes: ['ck1', 'ts10'],
        gen: () => {
            const R = randInt(6, 10), r = randInt(2, 5);
            const oo = R + r;
            return {
                question: `Cho hai đường tròn (O; ${R} cm) và (O'; ${r} cm) có OO' = ${oo} cm. Hai đường tròn này có vị trí tương đối là:`,
                answerChoices: [`Tiếp xúc ngoài`, `Tiếp xúc trong`, `Cắt nhau`, `Ở ngoài nhau`],
                explain: `Vì OO' = ${oo} = ${R} + ${r} = R + r nên hai đường tròn tiếp xúc ngoài.`
            };
        }
    },
    {
        scopes: ['ck1', 'ts10'],
        gen: () => {
            const R = randInt(5, 9), r = randInt(2, 4);
            return {
                question: `Diện tích hình vành khuyên tạo bởi hai đường tròn đồng tâm có bán kính R = ${R} cm và r = ${r} cm là:`,
                answerChoices: [`${R * R - r * r}π cm²`, `${R * R + r * r}π cm²`, `${(R - r) * (R - r)}π cm²`, `${2 * (R - r)}π cm²`],
                explain: `Diện tích hình vành khuyên: S = π(R² - r²) = π(${R}² - ${r}²) = ${R * R - r * r}π cm².`
            };
        }
    },

    // --- GK2 (Hàm y=ax², PT bậc hai, Viète, Thống kê, Góc nội tiếp) ---
    {
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const a = randInt(2, 5), x = randInt(2, 4);
            return {
                question: `Cho hàm số y = ${a}x². Điểm nào sau đây thuộc đồ thị hàm số?`,
                answerChoices: [`(${x}; ${a * x * x})`, `(${x}; ${a * x})`, `(-${x}; -${a * x * x})`, `(0; ${a})`],
                explain: `Thay x = ${x} vào y = ${a}x² ta được y = ${a}×${x}² = ${a * x * x}.`
            };
        }
    },
    {
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const x1 = randInt(1, 5);
            let x2 = randInt(2, 7);
            if (x1 * x2 === x1 + x2) x2++;
            const s = x1 + x2, p = x1 * x2;
            const choices = Array.from(new Set([
                `${s} và ${p}`, `-${s} và ${p}`, `${s} và -${p}`, `${p} và ${s}`, `-${s} và -${p}`
            ])).slice(0, 4);
            return {
                question: `Gọi x₁, x₂ là hai nghiệm của phương trình x² − ${s}x + ${p} = 0. Giá trị của x₁ + x₂ và x₁·x₂ lần lượt là:`,
                answerChoices: choices,
                explain: `Theo định lí Viète: x₁ + x₂ = −b/a = ${s} và x₁x₂ = c/a = ${p}.`
            };
        }
    },
    {
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const n = pick([40, 50, 80, 100]);
            const f = Math.round(n * 0.25);
            return {
                question: `Trong một mẫu số liệu gồm ${n} giá trị, nhóm [10; 20) có tần số là ${f}. Tần số tương đối của nhóm này là:`,
                answerChoices: [`25%`, `20%`, `15%`, `40%`],
                explain: `Tần số tương đối f = (${f} / ${n}) × 100% = 25%.`
            };
        }
    },
    {
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const ang = pick([35, 42, 50, 65]);
            return {
                question: `Cho đường tròn (O) có góc ở tâm ∠AOB = ${2 * ang}°. Số đo góc nội tiếp ∠ACB cùng chắn cung nhỏ AB bằng:`,
                answerChoices: [`${ang}°`, `${2 * ang}°`, `${90 - ang}°`, `${4 * ang}°`],
                explain: `Góc nội tiếp bằng nửa số đo góc ở tâm cùng chắn một cung: ∠ACB = ${2 * ang}° / 2 = ${ang}°.`
            };
        }
    },
    {
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const a = randInt(2, 4), b = -randInt(5, 9), c = randInt(1, 3);
            const delta = b * b - 4 * a * c;
            const choices = Array.from(new Set([
                `${delta}`, `${b * b + 4 * a * c}`, `${b * b - 2 * a * c}`, `${delta + 12}`, `${delta - 8}`, `${delta + 4}`
            ])).slice(0, 4);
            return {
                question: `Biệt thức Δ của phương trình bậc hai ${a}x² − ${Math.abs(b)}x + ${c} = 0 là:`,
                answerChoices: choices,
                explain: `Δ = b² − 4ac = (${b})² − 4×${a}×${c} = ${delta}.`
            };
        }
    },

    // --- CK2 (Thêm Xác suất, Tứ giác nội tiếp, Đa giác đều, Hình trụ/nón/cầu) ---
    {
        scopes: ['ck2', 'ts10'],
        gen: () => {
            const n = pick([10, 12, 15, 20]);
            const fav = Math.floor(n / 2);
            return {
                question: `Rút ngẫu nhiên 1 tấm thẻ từ hộp chứa ${n} thẻ đánh số từ 1 đến ${n}. Xác suất của biến cố "Số ghi trên thẻ là số chẵn" là:`,
                answerChoices: [`0,5`, `0,25`, `0,4`, `0,6`],
                explain: `Có ${fav} số chẵn trong ${n} thẻ đồng khả năng, nên P = ${fav}/${n} = 0,5.`
            };
        }
    },
    {
        scopes: ['ck2', 'ts10'],
        gen: () => {
            let a = randInt(55, 115);
            if (a === 90) a = 75;
            const c = 180 - a;
            const choices = Array.from(new Set([
                `${c}°`, `${a}°`, `${c + 15}°`, `${Math.max(10, c - 15)}°`, `${360 - a}°`
            ])).slice(0, 4);
            return {
                question: `Cho tứ giác ABCD nội tiếp đường tròn, biết ∠A = ${a}°. Số đo góc đối diện ∠C bằng:`,
                answerChoices: choices,
                explain: `Trong tứ giác nội tiếp, tổng hai góc đối bằng 180° ⇒ ∠C = 180° − ${a}° = ${c}°.`
            };
        }
    },
    {
        scopes: ['ck2', 'ts10'],
        gen: () => {
            const r = randInt(3, 6), h = randInt(5, 9);
            const ans = 2 * r * h;
            const choices = Array.from(new Set([
                `${ans}π cm²`, `${r * h}π cm²`, `${r * r * h}π cm²`, `${ans + 12}π cm²`, `${4 * r * h}π cm²`
            ])).slice(0, 4);
            return {
                question: `Một lon nước hình trụ có bán kính đáy r = ${r} cm và chiều cao h = ${h} cm. Diện tích xung quanh của hình trụ là:`,
                answerChoices: choices,
                explain: `Diện tích xung quanh hình trụ Sxq = 2πrh = 2π × ${r} × ${h} = ${ans}π cm².`
            };
        }
    },
    {
        scopes: ['ck2', 'ts10'],
        gen: () => {
            const r = randInt(3, 6), l = randInt(5, 10);
            const ans = r * l;
            const choices = Array.from(new Set([
                `${ans}π cm²`, `${2 * ans}π cm²`, `${ans + 8}π cm²`, `${r * (r + l)}π cm²`, `${ans + 16}π cm²`
            ])).slice(0, 4);
            return {
                question: `Một chiếc nón lá dạng hình nón có bán kính đáy r = ${r} cm, độ dài đường sinh l = ${l} cm. Diện tích xung quanh của hình nón là:`,
                answerChoices: choices,
                explain: `Diện tích xung quanh hình nón Sxq = πrl = ${ans}π cm².`
            };
        }
    },
    {
        scopes: ['ck2', 'ts10'],
        gen: () => {
            const r = pick([3, 6, 9]);
            const v = (4 / 3) * r * r * r;
            const choices = Array.from(new Set([
                `${v}π cm³`, `${4 * r * r}π cm³`, `${r * r * r}π cm³`, `${2 * v}π cm³`, `${v + 18}π cm³`
            ])).slice(0, 4);
            return {
                question: `Thể tích của một quả bóng hình cầu có bán kính R = ${r} cm bằng:`,
                answerChoices: choices,
                explain: `V = (4/3)πR³ = (4/3)π × ${r}³ = ${v}π cm³.`
            };
        }
    },
    {
        scopes: ['ck2', 'ts10'],
        gen: () => {
            const polys = [[5, 72], [6, 60], [8, 45], [9, 40]];
            const [n, ang] = pick(polys);
            const choices = Array.from(new Set([
                `${ang}°`, `${180 - ang}°`, `${ang / 2}°`, `${2 * ang}°`, `${ang + 30}°`
            ])).slice(0, 4);
            return {
                question: `Phép quay thuận chiều tâm O giữ nguyên đa giác đều ${n} cạnh có góc quay nhỏ nhất dương bằng:`,
                answerChoices: choices,
                explain: `Góc quay nhỏ nhất giữ nguyên đa giác đều ${n} cạnh là 360° / ${n} = ${ang}°.`
            };
        }
    }
];

// ============================================================
// PHẦN II: TỰ LUẬN TRẢ LỜI NGẮN (9 câu = 7.0đ: 2x0.5đ + 4x0.75đ + 3x1.0đ)
// ============================================================
export const CR_EASY = [ // 0.5đ/câu
    {
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const a = randInt(2, 5), b = randInt(1, 5);
            const x = randInt(2, 7), y = randInt(1, 6);
            const c1 = a * x + b * y, c2 = x - y;
            return {
                question: `Giải hệ phương trình ${a}x + ${b}y = ${c1} và x - y = ${c2}. Tính giá trị x + y.`,
                answer: x + y,
                explain: `Giải hệ bằng phương pháp thế ta được x = ${x}, y = ${y}. Vậy x + y = ${x + y}.`
            };
        }
    },
    {
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const a = randInt(2, 6), b = randInt(3, 8);
            return {
                question: `Tìm nghiệm nguyên dương nhỏ nhất của bất phương trình 3x - ${3 * a - 1} > 0.`,
                answer: a,
                explain: `3x > ${3 * a - 1} ⇔ x > ${(3 * a - 1) / 3}. Số nguyên dương nhỏ nhất thỏa mãn là ${a}.`
            };
        }
    },
    {
        scopes: ['ck1', 'ts10'],
        gen: () => {
            const a = randInt(4, 15);
            return {
                question: `Tìm x biết ${sqrt('x - 1')} = ${a}.`,
                answer: a * a + 1,
                explain: `Điều kiện x ≥ 1. Bình phương hai vế: x - 1 = ${a * a} ⇒ x = ${a * a + 1}.`
            };
        }
    },
    {
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const x1 = randInt(2, 6), x2 = randInt(1, 5);
            return {
                question: `Cho phương trình x² - ${x1 + x2}x + ${x1 * x2} = 0 có hai nghiệm x₁, x₂. Tính tổng x₁ + x₂.`,
                answer: x1 + x2,
                explain: `Theo định lí Viète, x₁ + x₂ = ${x1 + x2}.`
            };
        }
    },
    {
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const total = 50, n1 = randInt(12, 22);
            const pct = (n1 / total) * 100;
            return {
                question: `Khảo sát 50 học sinh có ${n1} bạn đạt điểm Giỏi. Tỉ lệ phần trăm (%) học sinh đạt điểm Giỏi là bao nhiêu (chỉ nhập số)?`,
                answer: pct,
                explain: `Tần số tương đối = (${n1} / 50) × 100% = ${pct}%.`
            };
        }
    },
    {
        scopes: ['ck2', 'ts10'],
        gen: () => {
            const r = randInt(3, 7);
            return {
                question: `Một hình cầu có bán kính R = ${r} cm. Tính hệ số k khi diện tích mặt cầu viết dưới dạng S = kπ (cm²).`,
                answer: 4 * r * r,
                explain: `S = 4πR² = 4π × ${r}² = ${4 * r * r}π ⇒ k = ${4 * r * r}.`
            };
        }
    }
];

export const CR_MEDIUM = [ // 0.75đ/câu
    {
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const triples = [[6, 8, 10], [5, 12, 13], [9, 12, 15]];
            const [ab, ac, bc] = pick(triples);
            const ah = Math.round((ab * ac / bc) * 100) / 100;
            return {
                question: `Cho tam giác ABC vuông tại A, đường cao AH. Biết AB = ${ab} cm, AC = ${ac} cm. Tính độ dài đường cao AH (cm).`,
                answer: ah,
                explain: `BC = √(${ab}² + ${ac}²) = ${bc} cm. Hệ thức lượng: AH = (AB × AC) / BC = ${ab * ac} / ${bc} = ${ah} cm.`
            };
        }
    },
    {
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const a = randInt(10, 25);
            const h = a * 1; // 45 degrees -> tan(45°) = 1
            return {
                question: `Một người đứng cách chân tòa nhà ${a} m nhìn lên đỉnh tòa nhà theo góc nâng 45° (bỏ qua chiều cao mắt). Tính chiều cao tòa nhà (m).`,
                answer: h,
                explain: `Tam giác vuông tạo bởi khoảng cách ngang và chiều cao tòa nhà có góc 45° ⇒ h = ${a} × tan(45°) = ${h} m.`
            };
        }
    },
    {
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const x = randInt(15, 30), y = randInt(10, 25);
            const p1 = 2, p2 = 3;
            const totalItems = x + y;
            const totalCost = p1 * x + p2 * y;
            return {
                question: `Bạn Lan mua tổng cộng ${totalItems} quyển vở và bút hết ${totalCost} nghìn đồng. Biết mỗi quyển vở giá 2 nghìn, mỗi chiếc bút giá 3 nghìn. Hỏi bạn Lan mua bao nhiêu chiếc bút?`,
                answer: y,
                explain: `Gọi số vở là x, số bút là y: x + y = ${totalItems} và 2x + 3y = ${totalCost} ⇒ y = ${y}.`
            };
        }
    },
    {
        scopes: ['ck1', 'ts10'],
        gen: () => {
            const pairs = [[6, 8, 10], [3, 4, 5], [5, 12, 13]];
            const [halfChord, dist, R] = pick(pairs);
            return {
                question: `Cho đường tròn tâm O có dây AB = ${2 * halfChord} cm. Khoảng cách từ tâm O đến dây AB là ${dist} cm. Tính bán kính R (cm).`,
                answer: R,
                explain: `Gọi H là trung điểm AB ⇒ AH = ${halfChord} cm, OH ⊥ AB. R = OA = √(${halfChord}² + ${dist}²) = ${R} cm.`
            };
        }
    },
    {
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const a = randInt(2, 4), x = randInt(2, 5);
            return {
                question: `Tìm giá trị dương của x biết đồ thị hàm số y = ${a}x² đi qua điểm M(x; ${a * x * x}).`,
                answer: x,
                explain: `Thay y = ${a * x * x}: ${a}x² = ${a * x * x} ⇔ x² = ${x * x} ⇒ x = ${x} (do x > 0).`
            };
        }
    },
    {
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const x1 = randInt(2, 5), x2 = randInt(3, 7);
            const s = x1 + x2, p = x1 * x2;
            return {
                question: `Cho phương trình x² - ${s}x + ${p} = 0 có hai nghiệm x₁, x₂. Tính giá trị biểu thức A = x₁² + x₂².`,
                answer: x1 * x1 + x2 * x2,
                explain: `Theo Viète: x₁ + x₂ = ${s}, x₁x₂ = ${p}. A = (x₁ + x₂)² - 2x₁x₂ = ${s}² - 2×${p} = ${x1 * x1 + x2 * x2}.`
            };
        }
    },
    {
        scopes: ['ck2', 'ts10'],
        gen: () => {
            const r = randInt(3, 6), h = randInt(4, 9);
            return {
                question: `Một hộp sữa hình trụ có bán kính đáy r = ${r} cm và chiều cao h = ${h} cm. Tính hệ số k khi thể tích hộp sữa viết dưới dạng V = kπ (cm³).`,
                answer: r * r * h,
                explain: `V = πr²h = π × ${r}² × ${h} = ${r * r * h}π ⇒ k = ${r * r * h}.`
            };
        }
    },
    {
        scopes: ['ck2', 'ts10'],
        gen: () => {
            const pairs = [[3, 4, 5], [6, 8, 10], [5, 12, 13]];
            const [r, h, l] = pick(pairs);
            return {
                question: `Một chiếc mũ sinh nhật hình nón có bán kính đáy r = ${r} cm, chiều cao h = ${h} cm. Tính hệ số k khi diện tích xung quanh viết dưới dạng Sxq = kπ (cm²).`,
                answer: r * l,
                explain: `Đường sinh l = √(${r}² + ${h}²) = ${l} cm. Sxq = πrl = ${r * l}π ⇒ k = ${r * l}.`
            };
        }
    }
];

export const CR_HARD = [ // 1.0đ/câu
    {
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const t1 = randInt(2, 4), t2 = randInt(2, 4);
            const v1 = randInt(35, 50), v2 = randInt(30, 45);
            const dist = v1 * t1 + v2 * t2;
            return {
                question: `Một ô tô đi từ A đến B: trong ${t1} giờ đầu đi với vận tốc ${v1} km/h, sau đó đi tiếp ${t2} giờ với vận tốc ${v2} km/h thì tới B. Tính quãng đường AB (km).`,
                answer: dist,
                explain: `Tổng quãng đường AB = ${t1}×${v1} + ${t2}×${v2} = ${dist} km.`
            };
        }
    },
    {
        scopes: ['gk1', 'ck1', 'ts10'],
        gen: () => {
            const x = randInt(2, 6);
            return {
                question: `Tìm giá trị nhỏ nhất của biểu thức P = x + ${fraction('9', 'x')} với x > 0.`,
                answer: 6,
                explain: `Áp dụng BĐT Cô-si cho 2 số dương x và 9/x: P ≥ 2√(x × 9/x) = 6 (dấu "=" tại x = 3).`
            };
        }
    },
    {
        scopes: ['ck1', 'ts10'],
        gen: () => {
            const pairs = [[3, 4, 5], [6, 8, 10], [5, 12, 13]];
            const [r, ma, om] = pick(pairs);
            return {
                question: `Từ điểm M nằm ngoài đường tròn (O; ${r} cm), kẻ hai tiếp tuyến MA, MB tới đường tròn (A, B là tiếp điểm). Biết OM = ${om} cm. Tính độ dài MA (cm).`,
                answer: ma,
                explain: `Vì OA ⊥ MA nên tam giác OAM vuông tại A: MA = √(OM² - OA²) = √(${om}² - ${r}²) = ${ma} cm.`
            };
        }
    },
    {
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const b = pick([55, 60, 65, 70]), c = pick([70, 75, 80]);
            const ans = 180 - b - c;
            return {
                question: `Cho tam giác ABC có các đường cao BE, CF. Biết ∠B = ${b}°, ∠C = ${c}°. Tính số đo góc ∠BFE (độ).`,
                answer: ans,
                explain: `Tứ giác BFEC nội tiếp nên ∠BFE = ∠A = 180° - (${b}° + ${c}°) = ${ans}°. (Hoặc góc ngoài tại đỉnh đối).`
            };
        }
    },
    {
        scopes: ['gk2', 'ck2', 'ts10'],
        gen: () => {
            const k = randInt(2, 5);
            return {
                question: `Cho phương trình x² - 2x - ${k * k - 1} = 0 có hai nghiệm phân biệt x₁, x₂. Tính giá trị biểu thức M = (x₁ - x₂)².`,
                answer: 4 * k * k,
                explain: `Theo Viète: x₁ + x₂ = 2, x₁x₂ = -(${k * k - 1}). (x₁ - x₂)² = (x₁ + x₂)² - 4x₁x₂ = 4 + 4(${k * k - 1}) = ${4 * k * k}.`
            };
        }
    },
    {
        scopes: ['ck2', 'ts10'],
        gen: () => {
            const red = randInt(3, 5), blue = 10 - red;
            return {
                question: `Một hộp có ${red} viên bi đỏ và ${blue} viên bi xanh cùng kích thước. Lấy ngẫu nhiên 1 viên bi. Tính xác suất lấy được viên bi đỏ (nhập số thập phân, VD: 0.4).`,
                answer: red / 10,
                explain: `Tổng số bi là 10. Xác suất lấy được bi đỏ là ${red}/10 = ${red / 10}.`
            };
        }
    }
];

function drawFromPool(pool, scope, count) {
    const filtered = pool.filter(item => item.scopes.includes(scope));
    const source = filtered.length ? filtered : pool;
    const out = [];
    for (let i = 0; i < count; i++) {
        out.push(source[i % source.length].gen());
    }
    return out.sort(() => Math.random() - 0.5);
}

export function generateScopedExam(scope = 'ts10') {
    return {
        multipleChoice: drawFromPool(MC_BANK, scope, 12),
        constructedResponse: [
            ...drawFromPool(CR_EASY, scope, 2),
            ...drawFromPool(CR_MEDIUM, scope, 4),
            ...drawFromPool(CR_HARD, scope, 3)
        ]
    };
}
