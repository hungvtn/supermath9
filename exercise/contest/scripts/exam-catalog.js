// Danh mục 60 Đề thi chuẩn Toán 9 GDPT 2018 (10 GK1 + 10 CK1 + 10 GK2 + 10 CK2 + 20 Tuyển sinh vào 10 dạng mới 2026)

const GK1_TOPICS = [
    "Hệ phương trình & Tỉ số lượng giác cơ bản",
    "Phương trình quy về bậc nhất & Bất đẳng thức",
    "Bài toán thực tế lập hệ PT & Góc nhọn",
    "Bất phương trình bậc nhất & Tam giác vuông",
    "Tổng hợp Chương I, II và Hệ thức lượng (Đề 05)",
    "Đề kiểm tra GK1 chuẩn ma trận Kết nối tri thức (06)",
    "Chuyên đề Hệ PT, PT tích & Giải tam giác vuông",
    "Đề tự luyện GK1 — Toán thực tế & Lượng giác",
    "Đề GK1 nâng cao — BĐT & Hệ phương trình",
    "Tổng ôn giữa học kỳ 1 Toán 9 GDPT 2018 (Đề 10)"
];

const CK1_TOPICS = [
    "Tổng hợp HK1: Hệ PT, Căn thức & Đường tròn",
    "Căn bậc hai, Hệ thức lượng & Hai tiếp tuyến cắt nhau",
    "Đề CK1 chuẩn Công văn 7991 — Kết nối tri thức",
    "Chuyên đề Rút gọn căn thức & Hình quạt tròn",
    "Vị trí tương đối hai đường tròn & BPT bậc nhất",
    "Đề tham khảo CK1 Sở GD&ĐT (Mẫu 06)",
    "Đề CK1 kết hợp bài toán thực tế đo đạc",
    "Đề tự luyện CK1 — Đường tròn & Căn bậc ba",
    "Đề CK1 phân hóa cao — Hình học & Đại số",
    "Tổng ôn cuối học kỳ 1 Toán 9 GDPT 2018 (Đề 10)"
];

const GK2_TOPICS = [
    "Hàm số y = ax², Phương trình bậc hai & Viète",
    "Thống kê bảng tần số ghép nhóm & Góc nội tiếp",
    "Đề GK2 chuẩn Kết nối tri thức (Mẫu 03)",
    "Định lí Viète & Bài toán lập phương trình",
    "Khảo sát Parabol & Biểu đồ tần số tương đối",
    "Đề kiểm tra GK2 — Đại số & Hình học đường tròn",
    "Góc nội tiếp & Ứng dụng phương trình bậc hai",
    "Đề tự luyện GK2 — Thống kê & Hệ thức Viète",
    "Đề GK2 nâng cao — Tham số m & Góc với đường tròn",
    "Tổng ôn giữa học kỳ 2 Toán 9 GDPT 2018 (Đề 10)"
];

const CK2_TOPICS = [
    "Tổng hợp HK2: Viète, Xác suất & Hình khối 3D",
    "Tứ giác nội tiếp, Hình trụ, Hình nón & Hình cầu",
    "Thống kê ghép nhóm, Xác suất biến cố & Viète",
    "Đề CK2 chuẩn ma trận mới 2025–2026 (Mẫu 04)",
    "Chuyên đề Đường tròn ngoại tiếp, nội tiếp & Đa giác đều",
    "Hình khối thực tế (Trụ, Nón, Cầu) & Xác suất",
    "Đề kiểm tra CK2 Sở GD&ĐT (Mẫu 07)",
    "Tứ giác nội tiếp & Bài toán cực trị đại số",
    "Đề tự luyện CK2 — Tổng hợp Chương VI đến X",
    "Tổng ôn cuối học kỳ 2 Toán 9 GDPT 2018 (Đề 10)"
];

const TS10_TOPICS = [
    "Đề minh họa Tuyển sinh vào 10 — Dạng mới 2026 (Hà Nội)",
    "Đề minh họa Tuyển sinh vào 10 — Dạng mới 2026 (TP.HCM)",
    "Đề thi thử vào 10 — Chuẩn GDPT 2018 (Bắc Ninh)",
    "Đề thi thử vào 10 — Chuẩn GDPT 2018 (Nam Định)",
    "Đề thi thử vào 10 — Chuẩn GDPT 2018 (Hải Phòng)",
    "Đề thi thử vào 10 — Chuẩn GDPT 2018 (Đà Nẵng)",
    "Đề thi thử vào 10 — Chuẩn GDPT 2018 (Nghệ An)",
    "Đề thi thử vào 10 — Chuẩn GDPT 2018 (Thanh Hóa)",
    "Đề thi thử vào 10 — Chuẩn GDPT 2018 (Cần Thơ)",
    "Đề thi thử vào 10 — Chuẩn GDPT 2018 (Bình Dương)",
    "Đề luyện thi vào 10 số 11 — Trọng tâm Toán thực tế",
    "Đề luyện thi vào 10 số 12 — Thống kê, Xác suất & Hình học",
    "Đề luyện thi vào 10 số 13 — Hệ PT, Viète & Tiếp tuyến",
    "Đề luyện thi vào 10 số 14 — Căn thức, Góc nâng & Tứ giác nội tiếp",
    "Đề luyện thi vào 10 số 15 — Hình khối 3D & Bất phương trình",
    "Đề luyện thi vào 10 số 16 — Tổng hợp toàn diện (Mức Khá)",
    "Đề luyện thi vào 10 số 17 — Phân hóa câu vận dụng cao",
    "Đề luyện thi vào 10 số 18 — Chuẩn cấu trúc 12 TN + 9 TL",
    "Đề luyện thi vào 10 số 19 — Tổng duyệt kiến thức trọng tâm",
    "Đề luyện thi vào 10 số 20 — Đề tổng hợp chuẩn 2026"
];

function buildGroup(category, label, titles, duration) {
    return titles.map((desc, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        return {
            id: `${category}-${idx + 1}`,
            category,
            number: idx + 1,
            title: `${label} — Đề số ${num}`,
            desc,
            duration,
            seed: `SUPERMATH-${category.toUpperCase()}-${num}-2026`
        };
    });
}

export const EXAM_CATEGORIES = [
    { id: 'gk1', label: 'Giữa kỳ 1 (GK1)', count: 10 },
    { id: 'ck1', label: 'Cuối kỳ 1 (CK1)', count: 10 },
    { id: 'gk2', label: 'Giữa kỳ 2 (GK2)', count: 10 },
    { id: 'ck2', label: 'Cuối kỳ 2 (CK2)', count: 10 },
    { id: 'ts10', label: 'Tuyển sinh vào 10 (2026)', count: 20 }
];

export const EXAM_CATALOG = [
    ...buildGroup('gk1', 'Giữa kỳ 1', GK1_TOPICS, 90),
    ...buildGroup('ck1', 'Cuối kỳ 1', CK1_TOPICS, 90),
    ...buildGroup('gk2', 'Giữa kỳ 2', GK2_TOPICS, 90),
    ...buildGroup('ck2', 'Cuối kỳ 2', CK2_TOPICS, 90),
    ...buildGroup('ts10', 'Tuyển sinh vào 10', TS10_TOPICS, 120)
];
