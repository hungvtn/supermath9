// Ngân hàng câu hỏi Toán 9 nguồn SGK Kết nối tri thức & VietJack (kèm hình vẽ SVG chuẩn)
export const LESSONS_ALL = {
  "1-1": [
    {
      "question": "Trong các phương trình sau, phương trình nào không phải là phương trình bậc nhất hai ẩn?",
      "answers": [
        "0x - 0y = 5",
        "x + 2y = 1",
        "0x - y = 3",
        "x + 0y = - 6"
      ],
      "explain": "Phương trình 0x - 0y = 5 không phải là phương trình bậc nhất hai ẩn do a, b đồng thời bằng 0."
    },
    {
      "question": "Hệ số a, b, c tương ứng của phương trình bậc nhất hai ẩn x + 2y -1 = 0 là",
      "answers": [
        "a = 1; b = 2; c = -1",
        "a = 1; b = 1; c = 0",
        "a = 1; b = 2; c = 1",
        "a = 1; b = -2; c = 1"
      ],
      "explain": "Phương trình bậc nhất hai ẩn x + 2y - 1 = 0 nên a = 1; b = 2; c = -1."
    },
    {
      "question": "Cặp số nào sau đây là nghiệm của phương trình 2x-y-1 = 0?",
      "answers": [
        "(1; 1)",
        "(0; 1)",
        "(1; 0)",
        "(- 1; 0)"
      ],
      "explain": "⦁ Thay x = 0 và y =1 vào phương trình 2x - y -1 = 0 ta được 2·0-1-1 = -2 ≠ 0. Do đó (0; 1) không phải là nghiệm phương trình đã cho. ⦁ Thay x = 1 và y = 0 vào phương trình 2x - y - 1 = 0 ta được 2·1-0-1 = 1 ≠ 0. Do đó (1; 0) không phải là nghiệm phương trình. ⦁ Thay x = 1 và y = 1 vào phương trình 2x - y - 1 = 0 ta được 2·1-1-1 = 0. Do đó (1; 1) là nghiệm phương trình đã cho. ⦁ Thay x = -1 và y = 0 vào phương trình 2x - y - 1 = 0 ta được 2·(-1)-0-1 = -3 ≠ 0. Do đó (-1; 0) không phải là nghiệm phương trình đã cho."
    },
    {
      "question": "Trong các hệ phương trình sau, hệ nào không phải là hệ phương trình bậc nhất hai ẩn?",
      "answers": [
        "{{ x²-4y² = 0 | 3x + 2y = 7 }",
        "{{ x-y = 2 | 2x + y = 1 }",
        "{{ 2x = 0 | x + 5y = 15 }",
        "{{ 2x-y = -5 | 3y + 15 = 0 }"
      ],
      "explain": "Ta thấy hệ phương trình {{ x²-4y² = 0 | 3x + 2y = 7 }có chứa số hạng có bậc của x, y là 2 nên không phải là phương trình bậc nhất hai ẩn."
    }
  ],
  "1-2": [
    {
      "question": "Cho hệ phương trình {{ x + y = 0 | x + 3y = 4 }, cặp số nào sau đây là nghiệm của hệ phương trình đã cho?",
      "answers": [
        "(- 2; 2)",
        "(0; 1)",
        "(2; 2)",
        "(3; - 3)"
      ],
      "explain": "⦁ Thay x = 0 và y = 1 vào phương trình x + y = 0 ta được 0 + 1 = 1 ≠ 0 nên cặp số (0; 1) không phải là nghiệm của phương trình x + y = 0. Do đó cặp số (0; 1) không phải là nghiệm của hệ phương trình đã cho. ⦁ Thay x = 2 và y = 2 vào phương trình x + y = 0 ta được 2 + 2 = 4 ≠ 0 nên cặp số (2; 2) không phải là nghiệm của phương trình x + y = 0. Do đó cặp số (2; 2) không phải là nghiệm của hệ phương trình đã cho. ⦁ Thay x = 3 và y = - 3 vào phương trình x + 3y = 4 ta được 3 + 3·(-3) = -9 ≠ 4 nên cặp số (3; - 3) không phải là nghiệm của phương trình x + 3y = 4. Do đó cặp số (3; - 3) không phải là nghiệm của hệ phương trình đã cho. ⦁ Thay x = - 2 và y = 2 vào từng phương trình của hệ phương trình đã cho, ta được: - 2 + 2 = 0; - 2 + 3. 2= 4. Do đó cặp số (- 2; 2) là nghiệm chung của hai phương trình nên (-2; 2) là một nghiệm của hệ phương trình đã cho. II. Thông hiểu"
    },
    {
      "question": "Tất cả các nghiệm của phương trình 2x - 3y = 1 được biểu diễn bằng đường thẳng nào dưới đây?",
      "answers": [
        "y = 2/3x-1/3",
        "y = - 2x +1",
        "y = 2x - 1",
        "y = 2/3x + 1/3"
      ],
      "explain": "Từ phương trình 2x - 3y = 1 ta có 3y = 2x - 1 suy ra y = 2/3x-1/3 Do đó, tất cả các nghiệm của phương trình 2x - 3y = 1 được biểu diễn bởi đường thẳng y = 2/3x-1/3."
    },
    {
      "question": "Tất cả các nghiệm của phương trình 0x + 5y = 2 được biểu diễn bởi",
      "answers": [
        "đường thẳng y = 2/5",
        "đường thẳng x = 2 - 5y",
        "đường thẳng x = 2/5",
        "đường thẳng y = 2/5-x"
      ],
      "explain": "Từ phương trình 0x + 5y = 2 ta có 5y = 2 suy ra y = 2/5 Do đó, tất cả các nghiệm của phương trình đã cho được biểu diễn bởi đường thẳng y = 2/5."
    },
    {
      "question": "Tất cả các nghiệm của phương trình 3x - 0y = 1 được biểu diễn bởi",
      "answers": [
        "đồ thị của hàm số x = 1/3",
        "đồ thị của hàm số y = 3x-1",
        "đồ thị của hàm số x = -1/3",
        "đồ thị của hàm số y = 1 - 3x"
      ],
      "explain": "Từ phương trình 3x - 0y = 1 ta có 3x = 1 suy ra x = 1/3 Do đó, tất cả các nghiệm của phương trình đã cho được biểu diễn bởi đồ thị của hàm số x = 1/3."
    }
  ],
  "1-3": [
    {
      "question": "Giá trị nào của y₀ để cặp số (1;y₀) là nghiệm của phương trình -3x + 2y = 7 ?",
      "answers": [
        "y₀ = 5",
        "y₀ = 2",
        "y₀ = -2",
        "y₀ = -5"
      ],
      "explain": "Để cặp số (1;y₀) là nghiệm của phương trình -3x + 2y = 7 thì x = 1 và y = y₀ thỏa mãn phương trình - 3x + 2y = 7. Thay x = 1 và y = y₀ vào phương trình đó, ta được: -3·1 + 2y₀ = 7 suy ra 2y₀ = 10 nên y₀ = 5. III. Vận dụng"
    },
    {
      "question": "Cho phương trình 3x + (m² + m)y = 6 có nghiệm (- 2; 6) . Có bao nhiêu giá trị m thỏa mãn điều kiện trên?",
      "answers": [
        "2",
        "0",
        "1",
        "3"
      ],
      "explain": "Thay x = 2, y = 6 vào phương trình đã cho, ta được: 3·(-2) + (m² + m)·6 = 6. Giải phương trình: 3·(-2) + (m² + m)·6 = 6 6(m² + m) = 12 m² + m = 2 m² + m-2 = 0 m²-m + 2m-2 = 0 m(m-1) + 2(m-1) = 0 (m-1)(m + 2) = 0 m-1 = 0 hoặc m + 2 = 0 m = 1 hoặc m = 2 Vậy có hai giá trị m thỏa mãn yêu cầu đề bài."
    },
    {
      "question": "Tìm giá trị nguyên của m thỏa mãn sao cho phương trình 2x + my = 4 nhận cặp số (0;1) làm nghiệm.",
      "answers": [
        "4",
        "5",
        "3",
        "6"
      ],
      "explain": "Do phương trình 2x+my=4 nhận cặp số (0;1) làm nghiệm nên x=0 và y=1 thỏa mãn phương trình 2x + my = 4. Thay x=0 và y=1 vào phương trình đó, ta được: 2·0 + m·1 = 4 suy ra m=4."
    },
    {
      "question": "Tìm giá trị nguyên của m thỏa mãn sao cho phương trình mx-5y+1=0 nhận cặp số (1;2) làm nghiệm.",
      "answers": [
        "9",
        "10",
        "8",
        "11"
      ],
      "explain": "Do phương trình mx-5y+1=0 nhận cặp số (1;2) làm nghiệm nên x=1; y=2 thỏa mãn phương trình mx-5y+1=0. Thay x=1; y=2 vào phương trình đó, ta được: m·1-5·2 + 1 = 0 m-10 + 1 = 0 m = 9 Vậy m=9. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 2: Giải hệ hai phương trình bậc nhất hai ẩn Trắc nghiệm Toán 9 Bài 3: Giải bài toán bằng cách lập hệ phương trình Trắc nghiệm tổng hợp Toán 9 Chương 1 Trắc nghiệm Toán 9 Bài 4: Phương trình quy về phương trình bậc nhất một ẩn Trắc nghiệm Toán 9 Bài 5: Bất đẳng thức và tính chất Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "2-1": [
    {
      "question": "Hệ phương trình {{ x + y = 3 | x + 2y = -5 } nhận cặp số nào sau đây là nghiệm?",
      "answers": [
        "(11; - 8)",
        "(-11; 8)",
        "(-11; - 8)",
        "(11; 8)"
      ],
      "explain": "Cách 1. ⦁ Thay x = - 11> và y = 8 vào hệ phương trình đã cho, ta được: {{ -11 + 8 = -3 ≠ 3 | -11 + 2·8 = 5 ≠ -5 }. Do đó cặp số (-11; 8) không là nghiệm của hệ phương trình {{ x + y = 3 | x + 2y = -5 }. ⦁ Tương tự, ta thay lần lượt các cặp số ở, C, D vào hệ phương trình đã cho thì thấy rằng chỉ có cặp số (11; -8) là nghiệm của hệ phương trình đó. Cách 2. Bấm máy tính. Hệ phương trình {{ x + y = 3 | x + 2y = -5 } Sử dụng máy tính cầm tay, ta lần lượt bấm các phím theo thứ tự: Trên màn hình hiện ra kết quả x =11 ấn thêm phím ta thấy màn hình hiện kết quả y = - 8. Vậy hệ phương trình đã cho có nghiệm là (11; - 8) Cách 3. Giải hệ phương trình {{ x + y = 3(1) | x + 2y = -5(2) } Từ phương trình (1) ta có x = 3 - y. Thế x = 3 - y vào phương trình (2) ta được phương trình 3 - y + 2y = - 5 hay y = - 8 Thay y = - 8 vào phương trình x = 3 - y, ta được x = 3 - (- 8)= 3 + 8 = 11. Như vậy, hệ phương trình đã cho có nghiệm là (11; - 8)."
    },
    {
      "question": "Cho hệ phương trình {{ x + y = 5(1) | 2x + y = -3(2) }. Khi giải hệ phương trình bằng phương pháp cộng đại số, để được phương trình bậc nhất một ẩn, cách đơn giản nhất là",
      "answers": [
        "Trừ từng vế của phương trình (1) cho phương trình (2)",
        "Cộng từng vế của phương trình (1) với phương trình (2)",
        "Nhân hai vế phương trình (1) với 2 rồi trừ từng vế của phương trình mới cho phương trình (2)",
        "Nhân hai vế phương trình (1) với 2 rồi cộng từng vế của phương trình mới với phương trình (2)"
      ],
      "explain": "Từ hệ phương trình đã cho, cách đơn giản nhất để thu được phương trình bậc nhất một ẩn bằng phương pháp cộng đại số là trừ từng vế của phương trình (1) cho phương trình (2). Khi đó ta thu được x + y-2x-y = 5-(-3) Tức là - x = 8, đây là phương trình bậc nhất một ẩn."
    },
    {
      "question": "Cho hệ phương trình {{ -2x + 2y = -1 | 3x + y = 7 }. Khi giải hệ phương trình bằng phương pháp thế (biểu diễn y theo x, ta được hệ thức biểu diễn y theo x là",
      "answers": [
        "y = 7 - 3x",
        "y = 7+ 3x",
        "y = 3x - 7",
        "y = -1 + 2x"
      ],
      "explain": "Xét phương trình {{ -2x + 2y = -1(1) | 3x + y = 7(2) } Từ phương trình (2), ta có: y = 7 - 3x."
    },
    {
      "question": "Cho hệ phương trình {{ 4x + 7y = 1(1) | -x-5y = 0(2) }. Khi giải hệ phương trình bằng phương pháp cộng đại số, để được phương trình bậc nhất một ẩn, một trong những cách đơn giản nhất là",
      "answers": [
        "Nhân phương trình (2) với 4 rồi cộng từng vế của phương trình mới với phương trình (1)",
        "Cộng từng vế của phương trình (1) với phương trình (2)",
        "Trừ từng vế của phương trình (1) cho phương trình (2)",
        "Nhân hai vế phương trình (1) với 5 và nhân hai vế phương trình (2) với 7, rồi cộng từng vế của hai phương trình mới với nhau"
      ],
      "explain": "Từ hệ phương trình đã cho, cách đơn giản nhất để thu được phương trình bậc nhất một ẩn bằng phương pháp cộng đại số là nhân phương trình (2) với 4, ta được phương trình mới là - 4x - 20y = 0 rồi cộng từng vế của phương trình này với phương trình (1). Khi đó ta thu được 4x + (-4x) + 7y + (- 20y)= 1+ 0, tức là -13y = 1"
    }
  ],
  "2-2": [
    {
      "question": "Biết hệ phương trình {{ ax-3y = 1 | x + by = -5 } nhận cặp số (2; - 3) là một nghiệm. Khi đó, giá trị của a, b là",
      "answers": [
        "a = - 4; b = 7/3",
        "a = 4; b = 7/3",
        "a = 4; b = -7/3",
        "a = - 4; b = -7/3"
      ],
      "explain": "Vì hệ phương trình {{ ax-3y = 1 | x + by = -5 } nhận cặp số (2; -3) là nghiệm nên ta thay x = 2 và y = - 3 vào hai phương trình của hệ đã cho, ta được: {{ a·2-3·(-3) = 1 | 2 + b·(-3) = -5 } hay {{ 2a = -8 | -3b = -7 } nên {{ a = -4 | b = 7/3 }. Vậy a = - 4; b = 7/3."
    },
    {
      "question": "Hệ phương trình {{ 3(x + y) + 2(x-y) = 6 | (x + y) + 3(x-y) = 4 } nhận cặp số nào sau đây là nghiệm?",
      "answers": [
        "(8/7;2/7)",
        "(-8/7;2/7)",
        "(8/7;-2/7)",
        "(-8/7;-2/7)"
      ],
      "explain": "Từ phương trình thứ nhất của hệ ta có: 3x + 3y + 2x-2y = 6 hay 5x + y = 6. Từ phương trình thứ hai của hệ ta có: x + y + 3x-3y = 4 hay 4x-2y = 4 suy ra 2x-y = 2. Từ đó, ta có hệ phương trình {{ 5x + y = 6 | 2x-y = 2 }. Sử dụng máy tính cầm tay, ta lần lượt bấm các phím theo thứ tự: Trên màn hình hiện ra kết quả x = 8/7, ấn thêm phím ta thấy màn hình hiện kết quả y = 2/7. Vậy hệ phương trình đã cho có nghiệm là (8/7;2/7)."
    },
    {
      "question": "Cho hệ phương trình {{ x + y = 2 | 2x-5y = 11 }có nghiệm là (x; . Khi đó tổng của x và y bằng",
      "answers": [
        "2",
        "- 1",
        "3",
        "- 2"
      ],
      "explain": "Cách 1. Sử dụng máy tính cầm tay, ta lần lượt bấm các phím theo thứ tự: Trên màn hình hiện ra kết quả x = 3 ấn thêm phím ta thấy màn hình hiện kết quả y = -1. Như vậy, hệ phương trình đã cho có nghiệm là (3; - 1). Khi đó, x + y = 3 + (-1) = 2. Cách 2. Xét hệ phương trình {{ x + y = 2(1) | 2x-5y = 11(2) } Từ phương trình (1) ta có x = 2 - y. Thế x = 2- y vào phương trình (2) ta được phương trình 2(2-y)-5y = 11. Giải phương trình: 2(2-y)-5y = 11 4-2y-5y = 11 -7y = 7 y = - 1 Thay y = -1 vào phương trình x = 2 - y, ta được x = 2-(-1) = 3. Như vậy, hệ phương trình đã cho có nghiệm là (3; - 1). Khi đó, x + y = 3 + (-1) = 2."
    },
    {
      "question": "Cho hệ phương trình {{ x + 3y = 1 | 2x-y = -5 } có nghiệm là (x; y). Tổng lập phương của x và y là",
      "answers": [
        "-7",
        "- 1",
        "1",
        "5"
      ],
      "explain": "Cách 1. Sử dụng máy tính cầm tay, ta lần lượt bấm các phím theo thứ tự: Trên màn hình hiện ra kết quả x = - 2 ấn thêm phím ta thấy màn hình hiện kết quả y = 1. Như vậy, hệ phương trình đã cho có nghiệm là (- 2; 1). Khi đó, x³ + y³ = (-2)³ + 1³ = -7. Cách 2. Xét hệ phương trình {{ x + 3y = 1(1) | 2x-y = -5(2) } Từ (1) suy ra x = 1 - 3y. Thế x = 1 - 3y vào (2) ta được phương trình 2(1-3y)-y = -5. Giải phương trình: 2(1-3y)-y = -5 2 - 6y - y = - 5 - 7y = - 7 y = 1 Thay y = 1 vào phương trình x = 1 - 3y, ta được: x = 1 - 3.1= - 2 Như vậy, hệ phương trình đã cho có nghiệm là (- 2; 1). Khi đó, x³ + y³ = (-2)³ + 1³ = -7. III. Vận dụng"
    }
  ],
  "2-3": [
    {
      "question": "Cho (x; y) là nghiệm của hệ phương trình {{ 3/x + 2/y = 7 | 2/x-5/y = -27 } và cùng với các khẳng định sau: (i) Hệ phương trình cho điều kiện xác định là x ≠ 0 và y ≠ 0. (ii) Hệ phương trình có nghiệm là (- 1; 5). (iii) Tổng bình phương của x và y lớn hơn 20. Có bao nhiêu khẳng định đúng trong các khẳng định trên?",
      "answers": [
        "1",
        "0",
        "2",
        "3"
      ],
      "explain": "Hệ phương trình cho điều kiện xác định là x ≠ 0 và y ≠ 0. Nhân hai vế của phương trình thứ nhất của hệ với 2 và nhân hai vế của phương trình thứ hai của hệ với 3, ta được hệ mới: {{ 6/x + 4/y = 14 | 6/x-15/y = -81 } Trừ từng vế phương trình thứ nhất cho phương trình thứ hai của hệ mới, ta được: 19/y = 95, suy ra 1/y = 5 nên y = 1/5 (thỏa mãn). Thay 1/y = 5 vào phương trình 3/x + 2/y = 7, ta được: 3/x + 2·5 = 7 suy ra 3/x = -3 nên x = - 1 (thỏa mãn). Như vậy, hệ phương trình đã cho có nghiệm là (-1;1/5). Tổng bình phương của x và y là: − 1 2 + 1 5 2 = 26 25"
    },
    {
      "question": "Để mở chương trình giải hệ phương trình bậc nhất hai ẩn bằng máy tính cầm tay, ta ấn liên tiếp các phím:",
      "answers": [
        "A. [MODE] [5] [2]",
        "B. [MODE] [5] [1]",
        "C. [MODE] [5] [3]",
        "D. [MODE] [1]"
      ],
      "explain": "Khi tìm nghiệm (đúng hoặc gần đúng) của hệ hai phương trình bậc nhất hai ẩn bằng cách sử dụng máy tính cầm tay, trước tiên, ta cần mở chương trình giải hệ phương trình bậc nhất hai ẩn. Khi đó ta ấn liên tiếp các phím: II. Thông hiểu",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Phím bấm máy tính mở hệ phương trình",
        "params": {
          "tag": "Phím bấm máy tính mở hệ phương trình",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 650 80\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><text x=\"10\" y=\"45\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"bold\" fill=\"#000000\">A.</text><rect x=\"35\" y=\"20\" width=\"65\" height=\"32\" rx=\"3\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"42\" y=\"41\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#2563eb\">MODE</text><rect x=\"108\" y=\"20\" width=\"28\" height=\"32\" rx=\"3\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"118\" y=\"41\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e293b\">5</text><rect x=\"144\" y=\"20\" width=\"28\" height=\"32\" rx=\"3\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"154\" y=\"41\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e293b\">2</text><circle cx=\"180\" cy=\"42\" r=\"2\" fill=\"#000000\"/><text x=\"195\" y=\"45\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"bold\" fill=\"#000000\">B.</text><rect x=\"220\" y=\"20\" width=\"65\" height=\"32\" rx=\"3\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"227\" y=\"41\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#2563eb\">MODE</text><rect x=\"293\" y=\"20\" width=\"28\" height=\"32\" rx=\"3\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"303\" y=\"41\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e293b\">5</text><rect x=\"329\" y=\"20\" width=\"28\" height=\"32\" rx=\"3\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"339\" y=\"41\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e293b\">1</text><circle cx=\"365\" cy=\"42\" r=\"2\" fill=\"#000000\"/><text x=\"380\" y=\"45\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"bold\" fill=\"#000000\">C.</text><rect x=\"405\" y=\"20\" width=\"65\" height=\"32\" rx=\"3\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"412\" y=\"41\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#2563eb\">MODE</text><rect x=\"478\" y=\"20\" width=\"28\" height=\"32\" rx=\"3\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"488\" y=\"41\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e293b\">5</text><rect x=\"514\" y=\"20\" width=\"28\" height=\"32\" rx=\"3\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"524\" y=\"41\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e293b\">3</text><circle cx=\"550\" cy=\"42\" r=\"2\" fill=\"#000000\"/><text x=\"565\" y=\"45\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"bold\" fill=\"#000000\">D.</text><rect x=\"590\" y=\"20\" width=\"50\" height=\"32\" rx=\"3\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"597\" y=\"41\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#2563eb\">MODE</text></svg>"
        }
      }
    },
    {
      "question": "Với giá trị nào của tham số m thì hệ phương trình {{ 2x + y = 3 | (2m + 1)x + 2y = 7 } có nghiệm duy nhất x=y?",
      "answers": [
        "2",
        "3",
        "1",
        "4"
      ],
      "explain": "Thay x=y vào hệ phương trình đã cho, ta được: {{ 2y + y = 3 | (2m + 1)y + 2y = 7 } hay {{ 3y = 3 | (2m + 3)y = 7(1) } Với 3y=3, ta có: y=1. Thay y=1 vào phương trình (1), ta được: (2m + 3)·1 = 7 2m + 3 = 7 2m = 4 m = 2 Vậy m=2 thỏa mãn yêu cầu bài toán."
    },
    {
      "question": "Có bao nhiêu giá trị nguyên của m để hệ phương trình {{ mx + 2my = m + 1 | x + (m + 1)y = 2 }có nghiệm duy nhất (x;y) sao cho G=x-y nhận giá trị nguyên?",
      "answers": [
        "3",
        "4",
        "2",
        "5"
      ],
      "explain": "Ta có: {{ mx + 2my = m + 1(1) | x + (m + 1)y = 2(2) } Từ phương trình (2), ta có: x = 2-(m + 1)y. Thay x = 2-(m + 1)y vào phương trình (1), ta được: m[2-(m + 1)y] + 2my = m + 1 2m-(m² + m)y + 2my = m + 1 (-m² + m)y = -m + 1 -m(m-1)y = -(m-1) Để phương trình có nghiệm duy nhất thì m ≠ 0 và m ≠ 1 Khi đó ta có y = (-(m-1))/(-m(m-1)) = 1/m. Suy ra x = 2-(m + 1)·1/m= (2m-m-1)/(m) = (m-1)/(m). Vì vậy G = x-y = (m-1)/(m)-1/m= 1-1/m-1/m = 1-2/m. Với m ∈ ℤ, để biểu thức A nhận giá trị nguyên thì 2/m nhận giá trị nguyên. Suy ra m ∈ Ư(2) = {-2;-1;1;2}. So với điều kiện m ≠ 0 và m ≠ 1 ta nhận m ∈ {-2;-1;2}. Do đó, có 3 giá trị thỏa mãn. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 1: Khái niệm phương trình và hệ hai phương trình bậc nhất hai ẩn Trắc nghiệm Toán 9 Bài 3: Giải bài toán bằng cách lập hệ phương trình Trắc nghiệm tổng hợp Toán 9 Chương 1 Trắc nghiệm Toán 9 Bài 4: Phương trình quy về phương trình bậc nhất một ẩn Trắc nghiệm Toán 9 Bài 5: Bất đẳng thức và tính chất Trắc nghiệm Toán 9 Bài 6: Bất phương trình bậc nhất một ẩn Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "2-4": [
    {
      "question": "Trong các hệ thức sau, hệ thức nào không phải là phương trình bậc nhất hai ẩn?",
      "answers": [
        "0x + 0y = 2",
        "2x + 3y = - 5",
        "0x - 7y = 1",
        "4x - 0y = 11"
      ],
      "explain": "Phương trình bậc nhất hai ẩn x, y là hệ thức dạng: ax + by = c trong đó a, b, c là những số cho trước, a ≠ 0 hoặc b ≠ 0. Ta thấy hệ thức ởcó cả hai số a, b đều bằng 0. Do đó hệ thức ởkhông phải là phương trình bậc nhất hai ẩn."
    },
    {
      "question": "Hệ số a, b và c tương ứng của phương trình bậc nhất hai ẩn -7x - 12 = 0 là",
      "answers": [
        "a = -7, b= 0, c = 12",
        "a = -7, b = -12, c = 0",
        "a = 0, b = -7, c = 12",
        "a = 0, b = -12, c =0"
      ],
      "explain": "Phương trình bậc nhất hai ẩn x, y là hệ thức dạng ã + by = c với a ≠ 0 hoặc b ≠ 0. Ta viết phương trình -7x -12 = 0 thành -7x + 0y = 12. Do đó, ta có a = -7, b = 0, c = 12."
    },
    {
      "question": "Cặp số nào sau đây là nghiệm của phương trình 3x - 2y + 1 = 0?",
      "answers": [
        "(-1; -1)",
        "(- 1; 1)",
        "(5; 3)",
        "(0;1)"
      ],
      "explain": "⦁ Thay x = -1, y = 1 vào phương trình 3x -2y +1 = 0 ta được: 3·(-1)-2·1 + 1 = -4 ≠ 0. Do đó cặpa = 2,b = 9,c = 10 số (-1; 1) không là nghiệm của phương trình 3x - 2y +1 =0. ⦁ Thay x = 5, y = 3 vào phương trình 3x - 2y + 1 = 0, ta được: 3·5-2·3 + 1 = 10 ≠ 0. Do đó cặp số (5; 3) không là nghiệm của phương trình 3x - 2y +1 = 0 ⦁ Thay x = 0, y = 1 vào phương trình 3x - 2y + 1 = 0 ta được: Do đó cặp số (0; 1) không là nghiệm của phương trình 3x - 2y + 1 = 0. ⦁ Thay x = -1, y = -1 vào phương trình 3x - 2y +1 = 0 ta được: 3·(-1)-2·(-1) + 1 = 0 (đúng). Do đó cặp số (-1; 1) là nghiệm của phương trình 3x - 2y + 1= 0"
    },
    {
      "question": "Cho hệ phương trình {{ 2x + 9y = 10 | 5y-3x = -6 }, hệ số a, b, c và a^',b^',c^' của hệ phương trình theo dạng hệ hai phương trình bậc nhất một ẩn là",
      "answers": [
        "a = 2,b = 9,c = 10 và a^' = -3,b^' = 5,c^' = -6",
        "a = 9,b = 10,c = 2 và a^' = 5,b^' = -3,c^' = -6",
        "a = 9,b = 2,c = -10 và a^' = 5,b^' = 3,c^' = -6",
        "a = 2,b = 9,c = 10 và a^' = -3,b^' = -5,c^' = 6"
      ],
      "explain": "Ta viết hệ phương trình {{ 2x + 9y = 10 | 5y-3x = -6 } thành {{ 2x + 9y = 10 | -3x + 5y = -6 } có dạng {{ ax + by = c | a^'x + b^'y = c^' }. Trong đó,a = 2,b = 9,c = 10 và a^' = -3,b^' = 5,c^' = -6."
    }
  ],
  "3-1": [
    {
      "question": "Cho các hoạt động sau: (1) Lập hệ phương trình và đặt điều kiện thích hợp cho ẩn. (2) Kiểm tra điều kiện của nghiệm. (3) Giải hệ phương trình vừa tìm được. (4) Kết luận. Để giải bài toán bằng cách lập hệ phương trình, ta thực hiện các bước trên theo thứ tự nào?",
      "answers": [
        "(1), (3), (2), (4)",
        "(1), (3), (4), (2)",
        "(3), (2), (1), (4)",
        "(1), (2), (3), (4)"
      ],
      "explain": "Để giải bài toán bằng cách lập hệ phương trình, ta thực hiện như sau: Bước 1. Lập hệ phương trình: – Chọn ẩn số (thường chọn hai ẩn số) và đặt điều kiện thích hợp cho các ẩn số. – Biểu diễn các đại lượng chưa biết theo ẩn và các đại lượng đã biết. – Lập hệ phương trình biểu thị mối quan hệ giữa các đại lượng. Bước 2. Giải hệ phương trình vừa tìm được ở Bước 1. Bước 3. Trả lời: Kiểm tra xem trong các nghiệm vừa tìm được của hệ phương trình, nghiệm nào thỏa mãn, nghiệm nào không thỏa mãn điều kiện của ẩn. Bước 4. Kết luận. Vậy để giải bài toán bằng cách lập hệ phương trình, ta thực hiện các bước đã cho theo thứ tự (1), (3), (2), (4)."
    },
    {
      "question": "Cho các hoạt động sau: (1) Biểu diễn các đại lượng chưa biết theo ẩn và các đại lượng đã biết. (2) Đặt điều kiện thích hợp cho ẩn. (3) Lập hệ phương trình biểu thị mối quan hệ giữa các đại lượng. (4) Chọn ẩn số (thường chọn hai ẩn số). Khi lập hệ phương trình để giải bài toán cách lập hệ phương trình, ta thực hiện các bước trên theo thứ tự nào?",
      "answers": [
        "(4), (2), (1), (3)",
        "(4), (1), (2), (3)",
        "(2), (4), (1), (3)",
        "(2), (4), (3), (1)"
      ],
      "explain": "Khi lập hệ phương trình để giải bài toán cách lập hệ phương trình, ta thực hiện như sau: – Chọn ẩn số (thường chọn hai ẩn số). – Đặt điều kiện thích hợp cho các ẩn số. – Biểu diễn các đại lượng chưa biết theo ẩn và các đại lượng đã biết. – Lập hệ phương trình biểu thị mối quan hệ giữa các đại lượng. Vậy khi lập hệ phương trình để giải bài toán cách lập hệ phương trình, ta thực hiện các bước đã cho theo thứ tự (4), (2), (1), (3)."
    },
    {
      "question": "Khi giải bài toán bằng cách lập hệ phương trình, kiểm tra điều kiện của nghiệm là",
      "answers": [
        "Kiểm tra xem trong các nghiệm vừa tìm được của hệ phương trình, nghiệm nào thỏa mãn, nghiệm nào không thỏa mãn điều kiện của ẩn",
        "Kiểm tra ít nhất một nghiệm trong các nghiệm vừa tìm được của hệ phương trình, xemx ≤ 15,y ≤ 15. nghiệm đó thỏa mãn hay không thỏa mãn điều kiện của ẩn",
        "Kiểm tra bất kì một nghiệm trong các nghiệm vừa tìm được của hệ phương trình, xem nghiệm đó thỏa mãn hay không thỏa mãn điều kiện của ẩn",
        "Cả A, B, C đều sai"
      ],
      "explain": "Khi giải bài toán bằng cách lập hệ phương trình, kiểm tra điều kiện của nghiệm là kiểm tra xem trong các nghiệm vừa tìm được của hệ phương trình, nghiệm nào thỏa mãn, nghiệm nào không thỏa mãn điều kiện của ẩn."
    },
    {
      "question": "Một nhóm học sinh mua tổng cộng 15 cốc trà sữa và hồng trà. Giá của cốc trà sữa, hồng trà lần lượt là 25 000 đồng và 22 000 đồng. Tổng số tiền nhóm học sinh đó phải trả là 363 000 đồng. Gọi x, y lần lượt là số cốc trà sữa và hồng trà nhóm học sinh đó đã mua. Khi đó điều kiện của hai ẩn x, y là",
      "answers": [
        "x,y ∈ ℕ và x ≤ 15,y ≤ 15",
        "x,y ∈ ℕ và x ≤ 15",
        "x,y ∈ ℕ và x ≤ y ≤ 15",
        "x,y ∈ ℕ và x>y ≥ 15"
      ],
      "explain": "Vì số cốc trà sữa và hồng trà nhóm học sinh đó đã mua là số tự nhiên nên ta có x,y ∈ ℕ (1) Vì nhóm học sinh đó mua tổng cộng 15 cốc trà sữa và hồng trà nên x ≤ 15,y ≤ 15 (2) Từ (1), (2), ta thu được điều kiện của hai ẩn x, y là x,y ∈ ℕ và x ≤ 15,y ≤ 15."
    },
    {
      "question": "Một mảnh vườn hình chữ nhật có chu vi 50 m. Nếu chiều dài tăng thêm 5m và chiều rộng giảm đi 6m thì diện tích của mảnh vườn giảm đi 50m².Giả sử x, y lần lượt là chiều dài, chiều rộng của mảnh vườn. Từ dữ kiện mảnh vườn hình chữ nhật có chu vi 50m, khi biểu diễn theo hai ẩn x, y ta được phương trình nào trong các phương trình sau đây?",
      "answers": [
        "x + y = 25",
        "2x + y = 5",
        "x - 2y = 25",
        "x + y = 50"
      ],
      "explain": "Nửa chu vi của mảnh vườn hình chữ nhật là: 50: 2 = 25 (m). Vì mảnh vườn hình chữ nhật có nửa chu vi 25m nên ta có phương trình x + y = 25. II. Thông hiểu"
    },
    {
      "question": "Một đoàn xe cần vận chuyển hàng hóa thiết yếu tới các vùng có lũ. Nếu xếp mỗi xe 15 tấn thì còn thừa lại 5 tấn, còn nếu xếp mỗi xe 16 tấn thì chở được thêm 3 tấn nữa. Gọi x và y lần lượt là số xe và số tấn hàng cần vận chuyển. Khi đó hệ phương trình biểu diễn mối quan hệ giữa x và y là",
      "answers": [
        "{{ 15x-y = -5 | 16x-y = 3. }",
        "{{ 15x-y = 5 | 16x-y = -3. }",
        "{{ 15x-y = 5 | 16x-y = 3. }",
        "{{ 15x-y = -5 | 16x-y = -3. }"
      ],
      "explain": "Xếp mỗi xe 15 tấn thì còn thừa lại 5 tấn, suy ra số hàng chở được là 15x tấn. Do đó ta có phương trình 15x = y - 5 hay 15x - y = - 5 (1) Xếp mỗi xe 16 tấn thì chở được thêm 3 tấn nữa, suy ra số hàng chở được là 16x tấn. Do đó ta có phương trình 16x = y + 3 hay 16x - y = 3 (2) Từ (1), (2), ta có hệ phương trình {{ 15x-y = -5 | 16x-y = 3. }"
    }
  ],
  "3-2": [
    {
      "question": "Một ô tô dự định đi từ A đến B trong một thời gian nhất định với một vận tốc xác định. Dữ kiện 1. Nếu ô tô tăng vận tốc thêm 15 km/h thì sẽ đến B sớm hơn 2 giờ so với dự định. Dữ kiện 2. Nếu ô tô giảm vận tốc đi 5 km/h thì sẽ đến B muộn 1 giờ so với dự định. Gọi x và y lần lượt là vận tốc dự định và thời gian dự định của ô tô đi hết quãng đường AB. Khẳng định nào sau đây là đúng?",
      "answers": [
        "Từ dữ kiện 2, ta có phương trình x - 5y = 5",
        "Từ dữ kiện 1, ta có phương trình 2x - 15y = 30",
        "Hệ phương trình biểu diễn mối quan hệ giữa x và y là {{ 2x-15y = 30 | x-5y = 5. }",
        "Cả A, B, C đều đúng"
      ],
      "explain": "Quãng đường AB là xy (km). ⦁ Nếu ô tô tăng vận tốc thêm 15 km/h thì vận tốc của ô tô là x + 15(km/h). Khi đó ô tô đến B sớm hơn dự định là 2 giờ nên thời gian ô tô đi từ A đến B là y - 2 (giờ). Vì vậy ta có phương trình (x +15) (y - 2) = xy hay xy - 2x + 15y - 30 = xy. Tức là, -2x + 15 y = 30 (1) ⦁ Nếu ô tô giảm vận tốc đi 5km/h thì vận tốc của ô tô là x - 5 (km/h). Khi đó ô đến B muộn hơn dự định là 1 giờ nên thời gian ô tô đi là y + 1 (giờ). Vì vậy ta có phương trình (x - 5)(y + 1) = xy hay xy + x - 5y - 5 = xy"
    },
    {
      "question": "Một sàn phòng hội trường dạng hình chữ nhật có chu vi 330m. Biết chiều dài hơn chiều rộng sàn phòng hội trường là 3 m. Gọi x và y lần lượt là chiều dài và chiều rộng của sàn phòng hội trường. Khẳng định nào sau đây là đúng?",
      "answers": [
        "Từ dữ kiện sàn phòng hội trường có chu vi 330 m ta có phương trình x + y = 165",
        "Từ dữ kiện chiều dài hơn chiều rộng sàn phòng hội trường 3m ta có phương trình y - x = 3",
        "Hệ phương trình biểu diễn mối quan hệ giữa x và y là {{ x + y = 330 | x-y = 3. }",
        "Cả A, B, C đều đúng"
      ],
      "explain": "Nửa chu vi của sàn phòng hội trường là: 330: 2 = 165 (m) Vì nửa chu vi của sàn phòng hội trường là 165 m nên ta có phương trình x + y = 165 (1) Vì sàn phòng hội trường có chiều dài hơn chiều rộng 3 m nên ta có phương trình x - y = 3 (2) Từ (1), (2), ta có hệ phương trình {{ x + y = 165(1) | x-y = 3(2) }"
    },
    {
      "question": "Một khu đất dạng hình chữ nhật có chu vi 270 m. Biết chiều dài gấp 5 lần chiều rộng. Gọi x và y lần lượt là chiều dài, chiều rộng của khu đất. Cho các khẳng định sau: (i) Từ dữ kiện khu đất có chu vi 270 m ta có phương trình x + y = 270. (ii) Từ dữ kiện khu đất có chiều dài gấp 5 lần chiều rộng ta có phương trình x = 5y. (iii) Hệ phương trình biểu diễn mối quan hệ giữa x và y là {{ x + y = 270 | x = 5y. } Có bao nhiêu khẳng định đúng?",
      "answers": [
        "1",
        "0",
        "2",
        "3"
      ],
      "explain": "Gọi chiều dài, chiều rộng của khu đất lần lượt là x(m), y(m). Điều kiện: x > y > 0 Nửa chu vi của khu đất là: 270: 2 = 135 (m) Vì nửa chu vi của khu đất là 135 m nên ta có phương trình x + y = 135 (1) Vì khu đất có chiều dài gấp 5 lần chiều rộng nên ta có phương trình x = 5y (2) Từ (1), (2), ta có hệ phương trình {{ x + y = 135 | x = 5y. } Như vậy chỉ có khẳng định (ii) là đúng. III. Vận dụng"
    },
    {
      "question": "Một phòng học có 200 ghế được xếp thành từng dãy, số ghế ở mỗi dãy như nhau. Nếu kê thêm 2 dãy và mỗi dãy tăng thêm 1 ghế thì kê được 242 ghế. Kết luận nào sau đây đúng?",
      "answers": [
        "Phòng học ban đầu có 20 dãy ghế, mỗi dãy có 10 ghế",
        "Phòng học ban đầu có 10 dãy ghế, mỗi dãy có 20 ghế",
        "Phòng học ban đầu có 12 dãy ghế, mỗi dãy có 15 ghế",
        "Phòng học ban đầu có 10 dãy ghế, mỗi dãy có 25 ghế"
      ],
      "explain": "Gọi x, y lần lượt là số dãy và số ghế trong một dãy (x ∈ ℕ^*,y ∈ ℕ^*). Vì phòng học có tất cả 200 ghế nên ta có xy = 200 (1) Nếu kê thêm 2 dãy và mỗi dãy tăng thêm 1 ghế thì kê được 242 ghế nên ta có phương trình (x + 2)(y + 1) = 242 hay xy + x + 2y + 2 = 242 Tức là, xy + x + 2y = 240 (2) Thế xy = 200 vào phương trình (2), ta được 200 + x + 2y = 240 hay x + 2y = 40 (3) Từ (1), (3), ta có hệ phương trình {{ xy = 200(1) | x + 2y = 40(3) } Từ phương trình (3), ta có x = 40 - 2y (*) Thế (*) vào phương trình (1), ta được (40 - 2y)y = 200 hay 2y²-40y + 200 = 0. Giải phương trình: 2y²-40y + 200 = 0 y²-20y + 100 = 0. (y-10)² = 0. y - 10 = 0 y = 10 (thỏa mãn điều kiện) Với y = 10, ta có x = 40 - 2y = 40 - 2.10= 20 (thỏa mãn điều kiện). Vậy phòng học ban đầu có 20 dãy ghế, mỗi dãy có 10 ghế."
    },
    {
      "question": "Bác Xuân đến siêu thị mua một máy hút ẩm và một cái quạt cây với tổng số tiền theo giá niêm yết là 9 triệu đồng. Tuy nhiên do siêu thị khuyến mại để tri ân khách hàng nên giá của máy hút ẩm và quạt cây đã lần lượt được giảm 20% và 10% so với giá niêm yết. Do đó bác Xuân đã được giảm 1,6 triệu đồng khi mua hai sản phẩm trên. Hỏi theo giá niêm yết, nếu bác Xuân mua hai máy hút ẩm và ba cái quạt cây thì bác Xuân phải trả cho siêu thị bao nhiêu tiền?",
      "answers": [
        "20",
        "21",
        "19",
        "22"
      ],
      "explain": "Gọi x (triệu đồng) là giá niêm yết của máy hút ẩm và y (triệu đồng) là giá niêm yết của quạt cây (0<x<9, 0<y<9) Tổng số tiền của máy hút ẩm và quạt cây là 9 triệu đồng nên ta có phương trình x+y=9 (1) Khi máy hút ẩm được giảm 20% so với giá niêm yết và quạt cây được giảm 10% so với giá niêm yết thì số tiền được giảm giá là 1,6 triệu đồng nên ta có phương trình: 20%.x + 10%.y = 1,6 hay 1/5x + 1/10y = 1,6(2) Từ (1), (2), ta có hệ phương trình {{ x + y = 9(1) | 1/5x + 1/10y = 1,6(2) } Từ phương trình (1), ta có x=9-y (*) Thế (*) vào phương trình (2), ta được 1/5(9-y) + 1/10y = 1,6 Giải phương trình: 1/5(9-y) + 1/10y = 1,6 9/5-1/5y + 1/10y = 1,6 -1/10y = -1/5 y=2 (thỏa mãn điều kiện). Thế y = 2 vào phương trình (*), ta được x=9-y=9-2=7 (thỏa mãn điều kiện). Vì vậy giá niêm yết của máy hút ẩm là 7 triệu đồng và quạt cây là 2 triệu đồng. Do đó số tiền theo giá niêm yết bác Xuân phải trả cho siêu thị khi mua hai máy hút ẩm và ba cái quạt cây là: 2.7+3.2=20 (triệu đồng)."
    },
    {
      "question": "Một mảnh đất hình chữ nhật có chu vi 56 m. Nếu tăng chiều rộng thêm 2 m và giảm chiều dài đi 1 m thì diện tích của mảnh đất tăng thêm 18 m². Hỏi diện tích mảnh đất đó bằng bao nhiêu mét vuông?",
      "answers": [
        "192",
        "193",
        "191",
        "194"
      ],
      "explain": "Gọi chiều dài, chiều rộng của mảnh đất hình chữ nhật lần lượt là x (m), y (m) (x>y>0,x>1). Vì chu vi của mảnh đất là 56 m nên ta có phương trình 2(x + y) = 56 hay x + y = 28(1) Diện tích của mảnh đất ban đầu là xy (m²) Nếu tăng chiều rộng thêm 2 m và giảm chiều dài đi 1 m thì lúc này, chiều dài mảnh đất là x-1 (m) và chiều rộng mảnh đất là y+2 (m). Khi đó diện tích mảnh đất tăng thêm 18 m²nên ta có phương trình (x-1)(y + 2) = xy + 18 hay xy + 2x-y-2 = xy + 18 Tức là, 2x-y=20 (2) Từ (1), (2), ta có hệ phương trình {{ x + y = 28(1) | 2x-y = 20(2) } Từ phương trình (2), ta có y=2x-20 (*) Thế (*) vào phương trình (1), ta được: x + 2x-20 = 28 hay 3x = 48, tức là, x = 16 (thỏa mãn điều kiện). Thế x=16 vào (*), ta được y = 2·16-20 = 12 (thỏa mãn điều kiện). Do đó chiều dài và chiều rộng của mảnh đất đó lần lượt là 16 m và 12 m. Như vậy, diện tích mảnh đất đó bằng 16·12 = 192(m²). TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 2: Giải hệ hai phương trình bậc nhất hai ẩn Trắc nghiệm tổng hợp Toán 9 Chương 1 Trắc nghiệm Toán 9 Bài 4: Phương trình quy về phương trình bậc nhất một ẩn Trắc nghiệm Toán 9 Bài 5: Bất đẳng thức và tính chất Trắc nghiệm Toán 9 Bài 6: Bất phương trình bậc nhất một ẩn Trắc nghiệm tổng hợp Toán 9 Chương 2 Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "4-1": [
    {
      "question": "Phương trình nào sau đây là phương trình tích?",
      "answers": [
        "(x + 5)(x - 3 )= 0",
        "x + 5 = x - 3",
        "(x +5 )(x - 3) = 1",
        "(x + 5)(x-3) ≠ 0"
      ],
      "explain": "Phương trình tích là (x + 5)(x - 3 )= 0."
    },
    {
      "question": "Phương trình 3( x - 5) - 2x(5 - x) = 0 biến đổi về phương trình tích có dạng là",
      "answers": [
        "(x - 5) (3+ 2x) = 0",
        "(x - 5) (3 - 2x) = 0",
        "(x - 5) (2x - 3) = 0",
        "(5- x) (3 - 2x) = 0"
      ],
      "explain": "Ta có: 3(x - 5) - 2x( 5 - x) = 0 3(x - 5) + 2x(x - 5) = 0 (x - 5)(3 + 2x) = 0"
    },
    {
      "question": "Phương trình nào dưới đây là phương trình chứa ẩn ở mẫu?",
      "answers": [
        "(x + 1)/(2x) + 3 = 0",
        "2x/3-4 = 0",
        "(x + 1)/(2) = (x + 3)/(4)",
        "(x-1)/(2) = 0"
      ],
      "explain": "Phương trình chứa ẩn ở mẫu là (x + 1)/(2x) + 3 = 0."
    },
    {
      "question": "Điều kiện xác định của phương trình (x + 1)/(x-6) + 3x = (x-5)/(x² + 6) là",
      "answers": [
        "x ≠ 6",
        "x ≠ -6",
        "x ≠ 6 và x ≠ 0",
        "x ≠ 6 và x ≠ -6"
      ],
      "explain": "Điều kiện xác định của phương trình là: x-6 ≠ 0 (do x² + 6>0 với mọi x ∈ ℝ) hay x ≠ 6."
    }
  ],
  "4-2": [
    {
      "question": "Mẫu thức chung đơn giản nhất khi quy đồng mẫu thức hai vế của phương trình (x + 3)/(x-3) + (2x-1)/(3-x) = 5 là",
      "answers": [
        "x - 3",
        "(x-3)²",
        "(x - 3) (3 - x)",
        "5(x - 3)"
      ],
      "explain": "Ta viết phương trình (x + 3)/(x-3) + (2x-1)/(3-x) = 5 thành (x + 3)/(x-3)-(2x-1)/(x-3) = 5 Do đó mẫu chung đơn giản nhất khi quy đồng mẫu thức hai vế của phương trình đó là x - 3. II. Thông hiểu"
    },
    {
      "question": "Gọi S là tập hợp tất cả các nghiệm của phương trình - 4( x - 5) (9 - 3x) = 0. Khẳng định nào sau đây là đúng?",
      "answers": [
        "S = {5;3}",
        "S = {-5;3}",
        "S = {5;-3}",
        "S = {-5;-3}"
      ],
      "explain": "Giải phương trình: - 4(x - 5) (9 - 3x) = 0 (x - 5) (9 - 3x) = 0 x - 5 = 0 hoặc 9 - 3x = 0 x = 5 hoặc x = 3. Như vậy, các nghiệm của phương trình đã cho là x = 5; x = 3 Khi đó tập hợp tất cả các nghiệm của phương trình đã cho là S = {5;3}."
    },
    {
      "question": "Phương trình (x + 6)/(x + 5) + 3/2 = 2 có nghiệm là",
      "answers": [
        "x = - 7",
        "x = 7",
        "x = -7/3",
        "x = -3/7"
      ],
      "explain": "Điều kiện xác định: x ≠ -5. Giải phương trình: (x + 6)/(x + 5) + 3/2 = 2 (x + 6)/(x + 5) = 1/2 2(x + 6) = x + 5 2x + 12 = x + 5 x = - 7. Ta thấy x = - 7 thỏa mãn điều kiện xác định của phương trình. Vậy phương trình đã cho có nghiệm là x = - 7"
    },
    {
      "question": "Điều kiện xác định của phương trình (2)/(x + 3)-(5x)/(x³ + 27) = (-x)/(x²-3x + 9) là",
      "answers": [
        "x ≠ -3",
        "x ≠ 0 và x ≠ 3",
        "x ≠ 3",
        "x ∈ ℝ"
      ],
      "explain": "Ta có x³ + 27 = (x + 3)(x²-3x + 9). Ta thấy rằng x²-3x + 9 = (x-3/2)² + 27/4 ≠ 0 với mọi x ∈ ℝ. Điều kiện xác định của phương trình đã cho là: x + 3 ≠ 0, tức là x ≠ -3."
    }
  ],
  "4-3": [
    {
      "question": "Gọi S là tập hợp tất cả các nghiệm của phương trình x(4x + 8) - 16x - 32 = 0. Khẳng định nào sau đây là đúng?",
      "answers": [
        "S = {4;-2}",
        "S = {4}",
        "S = {-2}",
        "S = ∅"
      ],
      "explain": "Giải phương trình: x(4x + 8) - 16x - 32 = 0 x(4x + 8) - 4(4x + 8) = 0 (x - 4) (4x + 8) = 0 4(x - 4)(x + 2) = 0 x - 4 = 0 hoặc x + 2 = 0 x = 4 hoặc x = - 2. Vì vậy phương trình đã cho có hai nghiệm là x = 4 và x = - 2 nên S = {4;-2}. III. Vận dụng"
    },
    {
      "question": "Cho hai biểu thức A = (3)/(3x + 1) + (2)/(1-3x) và B = (x-5)/(9x²-1). Có bao nhiêu giá trị nào của x để hai biểu thức A và B có cùng một giá trị?",
      "answers": [
        "1",
        "0",
        "2",
        "3"
      ],
      "explain": "Theo đề, ta có A = B Tức là, (3)/(3x + 1) + (2)/(1-3x) = (x-5)/(9x²-1) (1) Điều kiện xác định: x ≠ 1/3 và x ≠ -1/3. Từ (1), ta có: (3)/(3x + 1)-(2)/(3x-1) = (x-5)/((3x + 1)(3x-1)) (3(3x-1))/((3x + 1)(3x-1))-(2(3x + 1))/((3x-1)(3x + 1)) = (x-5)/((3x + 1)(3x-1)) 3(3x - 1) - 2(3x + 1) = x - 5 9x - 3 - 6x - 2 = x - 5 2x = 0 x = 0 (thỏa mãn điều kiện xác định). Vậy khi x = 0 thì A = B"
    },
    {
      "question": "Cho phương trình (2)/(x-2)-(3)/(x-3) =(3x-20)/((x-3)(x-2)). Hỏi phương trình có bao nhiêu nghiệm?",
      "answers": [
        "1",
        "2",
        "0",
        "3"
      ],
      "explain": "Điều kiện xác định: x ≠ 2 và x ≠ 3. (2)/(x-2)-(3)/(x-3) = (3x-20)/((x-3)(x-2)) (2(x-3))/((x-3)(x-2))-(3(x-2))/((x-3)(x-2)) = (3x-20)/((x-3)(x-2)) 2(x - 3) - 3(x - 2) = 3x - 20 2x - 6 - 3x + 6 = 3x - 20 -4x = -20 x = 5 Ta thấy x = 5 thỏa mãn điều kiện của phương trình đã cho. Vậy phương trình đã cho có một nghiệm là x = 5."
    },
    {
      "question": "Điều kiện xác định của phương trình (1)/(x² + 4) = (1)/(x-2) là",
      "answers": [
        "x ≠ 2",
        "x ≠ -2",
        "x ≠ 2;x ≠ -2",
        "x ≠ -4"
      ],
      "explain": "Ta có: x² + 4>0 với mọi x ∈ ℝ. Do đó điều kiện xác định của phương trình đã cho là x-2 ≠ 0, hay x ≠ 2."
    }
  ],
  "5-1": [
    {
      "question": "Bất đẳng thức mô tả phát biểu “ x là số không âm” là",
      "answers": [
        "x ≥ 0",
        "x ≤ 0",
        "x < 0",
        "x > 0"
      ],
      "explain": "Ta có: x là số không âm nên x ≥ 0."
    },
    {
      "question": "Cho bất đẳng thức m > n Chọn kết luận đúng trong các kết luận sau:",
      "answers": [
        "m - 4 > n - 4",
        "m + 4 < n + 4",
        "m - 1 < n - 1",
        "n + 1 > m + 1"
      ],
      "explain": "Vì m > n nên: ⦁ m + 4 > n + 4. ⦁ m - 4 > n - 4. ⦁ m - 1 > n - 1. ⦁ m + 1> n + 1 hay n + 1< m + 1."
    },
    {
      "question": "Cho x-2 ≥ y-2. Bất đẳng thức thể hiện mối quan hệ giữa x và y là",
      "answers": [
        "y ≤ x",
        "x < y",
        "x > y",
        "x ≤ y"
      ],
      "explain": "Vì x-2 ≥ y-2 nên x-2 + 2 ≥ y-2 + 2 hay x ≥ y."
    },
    {
      "question": "Trong các cặp bất đẳng thức sau, cặp bất đẳng thức nào cùng chiều?",
      "answers": [
        "-1>-2√5 và 2>√3",
        "2,5 < 5, 8 và 2>√3",
        "4,7 < 8 và 8 > a",
        "2√7>b và − 4 b"
      ],
      "explain": "Các cặp bất đẳng thức ở, C, D là các cặp bất đẳng thức ngược chiều. Cặp bất đẳng thức ởlà cặp bất đẳng thức cùng chiều."
    }
  ],
  "5-2": [
    {
      "question": "Giả sử t là số giờ làm việc tối thiểu của công nhân trong một ngày. Dùng kí hiệu để viết bất đẳng thức trong trường hợp: “Số giờ làm việc tối thiểu của công nhân trong một ngày là 8 giờ” ta được",
      "answers": [
        "t ≥ 8",
        "t > 8",
        "t = 8",
        "t < 8"
      ],
      "explain": "Vì số giờ làm việc tối thiểu của công nhân trong một ngày là 8 giờ nên ta có t ≥ 8. II. Thông hiểu"
    },
    {
      "question": "Nếu a < b thì",
      "answers": [
        "2a < 2b",
        "-3a < - 3b",
        "4a > 4b",
        "3(b + 1) < 3(a +1)"
      ],
      "explain": "– Nếu a < b thì: ⦁ 2a < 2b ⦁ -3a > - 3b ⦁ 4a < 4 b – Nếu a < b thì a + 1 < b + 1 Khi đó 3(a + 1) < 3( b +1). Vì"
    },
    {
      "question": "Với hai số thực a, b khi ab < 0 thì ta nói:",
      "answers": [
        "a, b trái dấu",
        "a, b cùng dương",
        "a, b cùng âm",
        "a, b cùng dấu"
      ],
      "explain": "Với hai số thực a, b, khi ab < 0 thì ta nói a, b trái dấu và ngược lại. Với hai số thực a, b, khi ab > 0 thì ta nói a, b cùng dương hoặc a, b cùng âm (hay a, b cùng dấu) và ngược lại."
    },
    {
      "question": "Biết m + 2/3 = n , so sánh m , n ta được",
      "answers": [
        "m < n",
        "n ≤ m",
        "m > n",
        "m ≤ n"
      ],
      "explain": "Vì m + 2/3 = n nên m-n = -2/3. Mà − 2 3"
    }
  ],
  "5-3": [
    {
      "question": "Biết a - 3 < b, so sánh a + 10 và b + 13 ta được",
      "answers": [
        "a +10 < b +13",
        "a + 10 > b + 13",
        "a + 10 ≤ b + 13",
        "a + 10 = b + 13"
      ],
      "explain": "Vì a - 3 < b nên a - 3 < b + 13 hay a + 10 < b + 13. III. Vận dụng"
    },
    {
      "question": "Cho các khẳng dịnh sau: Nếu a < b thì: i) 5a - 6 < 5b - 6. ii) 2a + 3 < 2b + 7. iii) 8 - 7a < 8 - 7b. iv) 11 - 4a > 9 - 4b. Hỏi có bao nhiêu khẳng định đúng trong các khẳng định trên?",
      "answers": [
        "3",
        "4",
        "2",
        "5"
      ],
      "explain": "⦁ Vì a < b nên 5a < 5b. Suy ra 5a - 6 < 5b - 6. Do đó khẳng định i) đúng. ⦁ Vì a < b nên 2a < 2b. Suy ra 2a + 3 < 2b + 3. Mà 2b + 3 < 2b + 7 nên 2a + 3 < 2b + 7. Do đó khẳng định ii) là đúng. ⦁ Vì a < b nên -7a > -7b. Suy ra 8 - 7a > 8 - 7b. Do đó khẳng định iii) là sai. ⦁ Vì a < b nên -4a > -4b. Suy ra 9 - 4a > 9 - 4b Mà 11 - 4a > 9 - 4a nên 11 - 4a > 9 - 4b. Do đó khẳng định iv) là đúng. Vậy có 3 khẳng định đúng."
    },
    {
      "question": "Cho các số a, b thỏa mãn 4a + 1001b > 1001b + 6. Tính giá trị của biểu thức A = 7a +10 với a là số nguyên nhỏ nhất thỏa mãn bất đẳng thức trên.",
      "answers": [
        "24",
        "25",
        "23",
        "26"
      ],
      "explain": "Ta có: 4a + 1001b > 1001b + 6 4a + 1001b + (-1001b) > 1001b + 6 + (-1001b) 4a > 6 a>3/2 Mà theo đề, a là số tự nhiên nhỏ nhất nên a = 2 Thay a = 2 vào A = 7a + 10 được A = 7.2 + 10 = 24. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 4: Phương trình quy về phương trình bậc nhất một ẩn Trắc nghiệm Toán 9 Bài 6: Bất phương trình bậc nhất một ẩn Trắc nghiệm tổng hợp Toán 9 Chương 2 Trắc nghiệm Toán 9 Bài 7: Căn bậc hai và căn thức bậc hai Trắc nghiệm Toán 9 Bài 8: Khai căn bậc hai với phép nhân và phép chia Trắc nghiệm Toán 9 Bài 9: Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    },
    {
      "question": "Phương trình (ax + b)(cx + d) = 0(a ≠ 0,c ≠ 0) có nhiều nhất bao nhiêu nghiệm?",
      "answers": [
        "2 nghiệm",
        "Vô nghiệm",
        "1 nghiệm",
        "3 nghiệm"
      ],
      "explain": "Giải phương trình (ax + b)(cx + d) = 0(a ≠ 0,c ≠ 0) ta được nhiều nhất là hai nghiệm, đó là x = -b/a và x = -d/c nếu d/c ≠ b/a."
    }
  ],
  "5-4": [
    {
      "question": "Cho a > b và các khẳng định sau: (I) a - 5 > b - 5. (II) a - 5 > b. (III) a + 3 > b + 2. Có bao nhiêu khẳng định đúng trong các khẳng định sau:",
      "answers": [
        "2",
        "0",
        "1",
        "3"
      ],
      "explain": "⦁ Vì a > b nên a - 5 > b - 5. Do đó (I) đúng. ⦁ Ta có a - 5 > b - 5, mà b > b - 5 nên ta chưa đủ dữ kiện để kết luận a - 5 > b. Do đó (II) sai. ⦁ Vì a > b nên a + 2 > b + 2. Mà a + 3 > a + 2 (do a + 3 = a + 2 + 1>a + 2). Suy ra a + 3 > b + 2. Do đó (III) đúng. Vì vậy có hai khẳng định đúng là (I) và (III)."
    },
    {
      "question": "Khi nhân cả hai vế của bất đẳng thức -5x ≤ 45 với (-2)/(5), ta được bất đẳng thức nào sau đây?",
      "answers": [
        "2x ≥ -18",
        "2x ≤ 18",
        "2x > 18",
        "2x ≤ -18"
      ],
      "explain": "Khi nhân cả hai vế của bất đẳng thức -5x ≤ 45 với (-2)/(5) (là một số âm), thì bất đẳng thức đổi chiều, ta được -5x·((-2)/(5)) ≥ 45·((-2)/(5)) Tức là, 2x ≥ -18."
    },
    {
      "question": "Giả sử a là số tiết học của học sinh trong một ngày. Dùng kí hiệu để viết bất đẳng thức trong trường hợp: “Trong một ngày, học sinh có thể học tối đa 8 tiết học” ta được",
      "answers": [
        "a ≤ 8",
        "a ≥ 8",
        "a ≠ 8",
        "a > 8"
      ],
      "explain": "Vì trong một ngày, học sinh có thể học tối đa 8 tiết học nên ta có a ≤ 8. II. Thông hiểu"
    },
    {
      "question": "Tổng các nghiệm của phương trình (1/3x-3)(x + 8) = 0 là",
      "answers": [
        "1",
        "5",
        "- 5",
        "- 1"
      ],
      "explain": "Giải phương trình: (1/3x-3)(x + 8) = 0 1/3x-3 = 0 hoặc x + 8 = 0 x = 9 hoặc x = - 8. Do đó phương trình đã cho có hai nghiệm là x = 9 và x = - 8. Vậy tổng các nghiệm của phương trình đó là: 9 + ( - 8) = 1"
    }
  ],
  "5-5": [
    {
      "question": "Số nghiệm của phương trình (1)/(x-1)-(7)/(x-2) = (1)/((x-1)(2-x)) là",
      "answers": [
        "0",
        "1",
        "2",
        "3"
      ],
      "explain": "Điều kiện xác định: x ≠ 1;x ≠ 2. (1)/(x-1)-(7)/(x-2) = (1)/((x-1)(2-x)) (1·(x-2))/((x-1)(x-2))-(7·(x-1))/((x-1)(x-2)) = (-1)/((x-1)(x-2)) 1·(x-2)-7·(x-1) = -1 x - 2 - 7x + 7 = - 1 - 6x = - 6 x = 1 (không thỏa mãn điều kiện). Vậy phương trình vô nghiệm."
    },
    {
      "question": "Nếu m < n thì",
      "answers": [
        "- 2m + 4 > - 2n + 4",
        "2 - m < 2 - n",
        "-7m < - 7n",
        "3m - 2 > 3n - 2"
      ],
      "explain": "⦁ Vì m < n nên - m > - n. Suy ra 2 - m > 2 - n. ⦁ Vì m < n nên -7m < - 7n. ⦁ Vì m < n nên 3m < 3n. Suy ra 3m - 2 < 3n - 2. ⦁ Vì m < n nên -2m > - 2n. Suy ra - 2m + 4 > - 2n + 4."
    },
    {
      "question": "Cho phương trình (1)/(x + 1)-(2x²-m)/(x³ + 1) = (4)/(x²-x + 1). Biết x = 0 là một nghiệm của phương trình. Nghiệm còn lại là",
      "answers": [
        "x = - 5",
        "x = 5",
        "x = 2",
        "x = -1"
      ],
      "explain": "Với x = 0 ta có: (1)/(0 + 1)-(2·0²-m)/(0³ + 1) = (4)/(0²-0 + 1). 1 - ( - m) = 4 1 + m = 4 m = 3 Với m = 3 ta có phương trình: (1)/(x + 1)-(2x²-3)/(x³ + 1) = (4)/(x²-x + 1) (1) Điều kiện xác định: x ≠ -1. Từ (1), ta có: (1)/(x + 1)-(2x²-3)/((x + 1)(x²-x + 1)) = (4)/(x²-x + 1) (x²-x + 1)/((x + 1)(x²-x + 1))-(2x²-3)/((x + 1)(x²-x + 1)) = (4(x + 1))/((x + 1)(x²-x + 1)) x²-x + 1-(2x²-3) = 4(x + 1) x²-x + 1-2x² + 3 = 4x + 4 -x²-5x = 0 x = 0 hoặc x + 5 = 0 x = 0 hoặc x = - 5 Do đó phương trình (2) có hai nghiệm là x = 0 và x = - 5. Ta thấy, hai nghiệm x = 0 và x = - 5 đều thỏa mãn điều kiện của phương trình (1). Vậy nghiệm còn lại của phương trình đã cho là x = - 5"
    },
    {
      "question": "Hỏi có bao nhiêu giá trị x thỏa mãn phương trình (1)/(x-1)-(7)/(x-2) = (1)/((x-1)(2-x)) ?",
      "answers": [
        "0",
        "1",
        "2",
        "3"
      ],
      "explain": "Điều kiện xác định: x ≠ 1;x ≠ 2. (1)/(x-1)-(7)/(x-2) = (1)/((x-1)(2-x)) (1·(x-2))/((x-1)(x-2))-(7·(x-1))/((x-1)(x-2)) = (-1)/((x-1)(x-2)) 1.(x - 2) - 7.(x - 1) = -1 x - 2 - 7x + 7 = -1 -6x = -6 x = 1(không thỏa mãn điều kiện). Vậy phương trình vô nghiệm. Do đó, 0 có giá trị nào thỏa mãn."
    }
  ],
  "6-1": [
    {
      "question": "Bất phương trình nào sau đây là bất phương trình bậc nhất một ẩn?",
      "answers": [
        "6x ≥ 12-x",
        "y ≤ 3x-4",
        "x²-4x + 5>0",
        "1 2 x + 7 x"
      ],
      "explain": "Bất phương trình ởkhông là bất phương trình một ẩn vì có hai ẩn là x, y. Bất phương trình ởkhông là bất phương trình bậc nhất vì có chứa x². Bất phương trình ởlà bất phương trình một ẩn (ẩn x) Bất phương trình ởkhông là bất phương trình bậc nhất vì có chứa ẩn x ở dưới mẫu."
    },
    {
      "question": "Giá trị x = 3 là một nghiệm của phương trình nào sau đây?",
      "answers": [
        "3x-8 ≥ -7x",
        "2x² ≤ 5 + x",
        "- 4x + 7 > - 1 - x",
        "5 - 3x < - 4x + 2"
      ],
      "explain": "⦁ Khi thay x = 3 vào bất phương trình ở, ta được: 2·3² ≤ 5 + 3 hay 18 ≤ 8, đây là khẳng định sai. Do đó x = 3 không là nghiệm của bất phương trình ở ⦁ Khi thay x = 3 vào bất phương trình ở, ta được: - 4.3 + 7 > - 1 - 3 hay - 5 > - 4, đây là khẳng định sai. Do đó x = 3 không là nghiệm của bất phương trình ở ⦁ Khi thay x = 3 vào bất phương trình ở, ta được: 3·3-8 ≥ -7·3 hay 1 ≥ -21, đây là khẳng định đúng. Do đó x = 3 là nghiệm của bất phương trình ở ⦁ Khi thay x = 3 vào bất phương trình ở, ta được: 5 - 3.3 < - 4.3 + 2 hay - 4 < - 10, đây là khẳng định sai. Do đó x = 3 không là nghiệm của bất phương trình ở"
    },
    {
      "question": "Hệ số a, b của bất phương trình bậc nhất một ẩn 6x-23 ≥ 0 là",
      "answers": [
        "a = 6; b = - 23",
        "a = x; b = - 23",
        "a = 6; b = 23",
        "a = 6x; b = - 23"
      ],
      "explain": "Hệ số a, b của bất phương trình bậc nhất một ẩn 6x-23 ≥ 0 là a = 6; b = - 23."
    },
    {
      "question": "Cho bất phương trình - x + 5 < 3 Phép biến đổi nào sau đây là đúng?",
      "answers": [
        "- x < 3 - 5",
        "- x > 3 + 5",
        "- x > 3 - 5",
        "-x < 3 + 5"
      ],
      "explain": "Từ bất phương trình - x + 5 < 3 ta cộng hai vế với - 5 ta được bất phương trình - x < 3 + ( - 5) hay - x < 3 - 5. II. Thông hiểu"
    }
  ],
  "6-2": [
    {
      "question": "x là nghiệm của bất phương trình nào sau đây?",
      "answers": [
        "- 5x - 2 > 5",
        "-5x + 2 ≥ -5",
        "- 5x + 2 > 5",
        "- 5x - 2 < 5"
      ],
      "explain": "Giải từng bất phương trình: ⦁ -5x + 2 ≥ -5 -5x ≥ -7 x ≤ 7/5. Do đó x"
    },
    {
      "question": "Bạn An có 200 000 đồng. Bạn An mua một cây thước kẻ giá 6 000 đồng và một số quyển vở với giá 9 000 đồng. Giả sử x(x ∈ ℕ^*) là số quyển vở bạn An đã mua thì x phải thỏa mãn bất phương trình nào sau đây?",
      "answers": [
        "9000x + 6000 ≤ 200000",
        "6000x + 9000 ≥ 200000",
        "9000x + 6000 ≥ 200000",
        "6000x + 9000 ≤ 200000"
      ],
      "explain": "Giả sử x(x ∈ ℕ^*) là số quyển vở bạn An đã mua. Khi đó tổng số tiền bạn An mua vở là 9 000x (đồng). Suy ra tổng số tiền bạn An mua vở và thước kẻ là 9 000x + 6 000 (đồng). Vì bạn An chỉ có 200 000 đồng nên số tiền bạn An mua đồ không được lớn hơn số tiền bạn An có, do đó ta có bất phương trình 9000x + 6000 ≤ 200000."
    },
    {
      "question": "Giá trị của m để bất phương trình m + 2 x + m 2 − 4",
      "answers": [
        "B",
        "0",
        "1",
        "2"
      ],
      "explain": "Để bất phương trình m + 2 x + m 2 − 4"
    },
    {
      "question": "Số nguyên lớn nhất thỏa mãn bất phương trình 4 x − 1 9",
      "answers": [
        "A",
        "0",
        "1",
        "2"
      ],
      "explain": "Ta có: 4 x − 1 9"
    }
  ],
  "6-3": [
    {
      "question": "Tìm số nguyên lớn nhất thỏa mãn bất phương trình 4 x − 1 9",
      "answers": [
        "0",
        "1",
        "2",
        "3"
      ],
      "explain": "Ta có: 4 x − 1 9 2 4 x − 1 18 2(4x - 1) < 3 (5 - 3x) 8x - 2 < 15 - 9x 17x < 17 x < 1. Do đó số nguyên lớn nhất thỏa mãn bất phương trình đã cho là 0"
    },
    {
      "question": "Tìm số nguyên lớn nhất thỏa mãn bất phương trình 7,5-(2x + 9,5) ≥ 4(x + 3,5) + 3,5.",
      "answers": [
        "−4",
        "0",
        "1",
        "2"
      ],
      "explain": "Ta có: 7,5-(2x + 9,5) ≥ 4(x + 3,5) + 3,5 7,5-2x-9,5 ≥ 4x + 14 + 3,5 -2x-2 ≥ 4x + 17,5 -6x ≥ 19,5 x ≤ -3,25. Do đó nghiệm của bất phương trình đã cho là x ≤ -3,25. Vậy số nguyên lớn nhất thỏa mãn bất phương trình là - 4. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 5: Bất đẳng thức và tính chất Trắc nghiệm tổng hợp Toán 9 Chương 2 Trắc nghiệm Toán 9 Bài 7: Căn bậc hai và căn thức bậc hai Trắc nghiệm Toán 9 Bài 8: Khai căn bậc hai với phép nhân và phép chia Trắc nghiệm Toán 9 Bài 9: Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai Trắc nghiệm Toán 9 Bài 10: Căn bậc ba và căn thức bậc ba Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    },
    {
      "question": "Nghiệm nguyên lớn nhất của bất phương trình (3x + 52)/(10)>(3(3x + 1))/(20) + 1 là bao nhiêu?",
      "answers": [
        "26",
        "27",
        "25",
        "28"
      ],
      "explain": "Ta có: (3x + 52)/(10)>(3(3x + 1))/(20) + 1 (2(3x + 52))/(20)>(3(3x + 1))/(20) + 20/20 2(3x + 52) > 3(3x + 1) + 20 6x + 104 > 9x + 3 + 20 -3x > -81 x < 27 Vậy nghiệm của bất phương trình đã cho là x < 27 Do đó nghiệm nguyên lớn nhất thỏa mãn bất phương trình là 26. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 6: Bất phương trình bậc nhất một ẩn Trắc nghiệm Toán 9 Bài 7: Căn bậc hai và căn thức bậc hai Trắc nghiệm Toán 9 Bài 8: Khai căn bậc hai với phép nhân và phép chia Trắc nghiệm Toán 9 Bài 9: Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai Trắc nghiệm Toán 9 Bài 10: Căn bậc ba và căn thức bậc ba Trắc nghiệm tổng hợp Toán 9 Chương 3 Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    },
    {
      "question": "Điều kiện xác định của phương trình (1)/(x² + 4) = (1)/(x-2) là",
      "answers": [
        "x ≠ 2",
        "x ≠ -2",
        "x ≠ 2;x ≠ -2",
        "x ≠ -4"
      ],
      "explain": "Ta có: x² + 4>0 với mọi x ∈ ℝ. Do đó điều kiện xác định của phương trình đã cho là x-2 ≠ 0, hay x ≠ 2."
    }
  ],
  "6-4": [
    {
      "question": "Phương trình (ax + b)(cx + d) = 0(a ≠ 0,c ≠ 0) có nhiều nhất bao nhiêu nghiệm?",
      "answers": [
        "2 nghiệm",
        "Vô nghiệm",
        "1 nghiệm",
        "3 nghiệm"
      ],
      "explain": "Giải phương trình (ax + b)(cx + d) = 0(a ≠ 0,c ≠ 0) ta được nhiều nhất là hai nghiệm, đó là x = -b/a và x = -d/c nếu d/c ≠ b/a."
    },
    {
      "question": "Cho a > b và các khẳng định sau: (I) a - 5 > b - 5. (II) a - 5 > b. (III) a + 3 > b + 2. Có bao nhiêu khẳng định đúng trong các khẳng định sau:",
      "answers": [
        "2",
        "0",
        "1",
        "3"
      ],
      "explain": "⦁ Vì a > b nên a - 5 > b - 5. Do đó (I) đúng. ⦁ Ta có a - 5 > b - 5, mà b > b - 5 nên ta chưa đủ dữ kiện để kết luận a - 5 > b. Do đó (II) sai. ⦁ Vì a > b nên a + 2 > b + 2. Mà a + 3 > a + 2 (do a + 3 = a + 2 + 1>a + 2). Suy ra a + 3 > b + 2. Do đó (III) đúng. Vì vậy có hai khẳng định đúng là (I) và (III)."
    },
    {
      "question": "Khi nhân cả hai vế của bất đẳng thức -5x ≤ 45 với (-2)/(5), ta được bất đẳng thức nào sau đây?",
      "answers": [
        "2x ≥ -18",
        "2x ≤ 18",
        "2x > 18",
        "2x ≤ -18"
      ],
      "explain": "Khi nhân cả hai vế của bất đẳng thức -5x ≤ 45 với (-2)/(5) (là một số âm), thì bất đẳng thức đổi chiều, ta được -5x·((-2)/(5)) ≥ 45·((-2)/(5)) Tức là, 2x ≥ -18."
    },
    {
      "question": "Giả sử a là số tiết học của học sinh trong một ngày. Dùng kí hiệu để viết bất đẳng thức trong trường hợp: “Trong một ngày, học sinh có thể học tối đa 8 tiết học” ta được",
      "answers": [
        "a ≤ 8",
        "a ≥ 8",
        "a ≠ 8",
        "a > 8"
      ],
      "explain": "Vì trong một ngày, học sinh có thể học tối đa 8 tiết học nên ta có a ≤ 8. II. Thông hiểu"
    }
  ],
  "7-1": [
    {
      "question": "Căn bậc hai của một số a không âm là",
      "answers": [
        "√a và -√a",
        "a",
        "√a",
        "-√a"
      ],
      "explain": "Căn bậc hai của một số a không âm (hay a ≥ 0 ) là √a và -√a."
    },
    {
      "question": "Giá trị biểu thức √64 bằng",
      "answers": [
        "8",
        "64",
        "- 8",
        "8 và -8"
      ],
      "explain": "Ta có √64 = √8² = 8. Vậy giá trị của biểu thức √64 là 8."
    },
    {
      "question": "Căn bậc hai của (-5)² bằng",
      "answers": [
        "5 và –5",
        "25",
        "5",
        "–5"
      ],
      "explain": "Ta có (-5)² = 25. Do 5² = 25 nên 25 có hai căn bậc hai là 5 và –5. Vậy căn bậc hai của (-5)² là 5 và –5."
    },
    {
      "question": "Đẳng thức nào sau đây đúng?",
      "answers": [
        "√81 = 9",
        "√81 = -9",
        "√81 = 81",
        "-√81 = 9"
      ],
      "explain": "Ta có √81 = √9² = 9. Vậy"
    }
  ],
  "7-2": [
    {
      "question": "Điều kiện xác định của biểu thức √(-12x + 5) là",
      "answers": [
        "x ≤ 5/12",
        "x",
        "x>5/12",
        "x ≥ 5/12"
      ],
      "explain": "Để biểu thức √(-12x + 5) xác định thì -12x + 5 ≥ 0. -12x ≥ -5 x ≤ 5/12 Vậy biểu thức √(-12x + 5) xác định khi x ≤ 5/12. II. Thông hiểu"
    },
    {
      "question": "Giá trị của biểu thức √((-6)².3²) bằng",
      "answers": [
        "18",
        "9",
        "–9",
        "–18"
      ],
      "explain": "Vậy giá trị của biểu thức √((-6)².3²) bằng 18."
    },
    {
      "question": "Rút gọn biểu thức √(a²(5-a)²) với a>5 ta được",
      "answers": [
        "a(a-5)",
        "a(5-a)",
        "a(5 + a)",
        "-a(5 + a)"
      ],
      "explain": "Vậy √(a²(5-a)²) = a(a-5)."
    },
    {
      "question": "Rút gọn của biểu thức √x² + x-2024 với x",
      "answers": [
        "2024",
        "x-2024",
        "-x-2024",
        "–2024"
      ],
      "explain": "Do x Do đó √x² + x-2024 = -x + x-2024 = -2024. Vậy với x III. Vận dụng"
    }
  ],
  "7-3": [
    {
      "question": "Đại Kim tự tháp Giza là Kim tự tháp Ai Cập lớn nhất và là lăng mộ của Vương triều thứ Tư của pharaoh Khufu. Nền kim tự tháp có dạng hình vuông với diện tích khoảng 53052m². (Nguồn: https://vi.wikipedia.org) Độ dài cạnh của nền kim tự tháp đó là bao nhiêu? (làm tròn kết quả đến hàng phần mười)",
      "answers": [
        "230,3m",
        "230,4m",
        "230,5m",
        "230,6m"
      ],
      "explain": "Gọi a(m) là độ dài cạnh của nền kim tự tháp dạng hình vuông (a>0). Diện tích của nền kim tự tháp đó là a²(m²). Theo bài ra, ta có:a² = 53052 Suy ra a = √(53052) ≈ 230,3(m). Vậy độ dài cạnh của nền kim tự tháp đó là khoảng 230,3m."
    },
    {
      "question": "Vận tốc m/s của một vật đang bay được cho bởi công thức v = √(2E/m). Trong đó E là động năng của vật (tính bằng Joule, kí hiệu là J); m là khối lượng của vật (kg). Vận tốc bay của một vật khi biết vật đó có khối lượng 3 kg và động năng 54 J là bao nhiêu m/s?",
      "answers": [
        "6",
        "7",
        "5",
        "8"
      ],
      "explain": "Vận tốc bay của một vật khi biết vật đó có khối lượng 3 kg và động năng 54 J là: v = √((2·54)/(3)) = √((108)/(3)) = √36 = 6(m/ s) Vậy vận tốc bay của vật đó là 6 m/s."
    },
    {
      "question": "Trong Vật lí, quãng đường S (tính bằng mét) của một vật rơi tự do được cho bởi công thức S = 4,9t², trong đó t là thời gian rơi (tính bằng giây). Hỏi thời gian để vật chạm đất nếu được thả rơi tự do từ độ cao 122,5 mét là bao nhiêu giây?",
      "answers": [
        "5",
        "6",
        "4",
        "7"
      ],
      "explain": "Quãng đường vật rơi tự do từ độ cao 122,5 mét đến khi chạm đất là S = 122,5 (mét). Từ công thức S = 4,9t², ta có: 122,5 = 4,9t² t² = (122,5)/(4,9) t² = 25 t = √25 t = 5 (giây) Vậy sau 5 giây thì vật sẽ chạm đất nếu được thả rơi tự do từ độ cao 122,5 mét. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm tổng hợp Toán 9 Chương 2 Trắc nghiệm Toán 9 Bài 8: Khai căn bậc hai với phép nhân và phép chia Trắc nghiệm Toán 9 Bài 9: Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai Trắc nghiệm Toán 9 Bài 10: Căn bậc ba và căn thức bậc ba Trắc nghiệm tổng hợp Toán 9 Chương 3 Trắc nghiệm Toán 9 Bài 11: Tỉ số lượng giác của góc nhọn Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    },
    {
      "question": "Căn bậc hai của một số a không âm là một số x sao cho",
      "answers": [
        "a = x²",
        "a = x",
        "x = -a²",
        "x = 2a"
      ],
      "explain": "Căn bậc hai của một số a không âm là một số x sao cho a = x²."
    }
  ],
  "8-1": [
    {
      "question": "Với hai số thực a,b không âm thì √(a·b) bằng",
      "answers": [
        "√a·√b",
        "ab",
        "√a·b",
        "a√b"
      ],
      "explain": "Tính chất liên hệ giữa khai căn bậc hai và phép nhân: Với hai số thực a,b không âm thì √(a·b) = √a·√b."
    },
    {
      "question": "Biểu thức √3·√16·√14 bằng",
      "answers": [
        "√(3·16·14)",
        "√3·16·√14",
        "√3·√4·√14",
        "-√3·16·√14"
      ],
      "explain": "Ta có √3·√16·√14 = √(3·16·14)."
    },
    {
      "question": "Với số thực a không âm và số thực b dương thì √(a/b) bằng",
      "answers": [
        "(√a)/(√b)",
        "a/b",
        "(√a)/(b)",
        "(a)/(√b)"
      ],
      "explain": "Theo tính chất căn thức bậc hai của một thương: Với số thực a không âm và số thực b dương, ta có √(a/b) = (√a)/(√b)."
    },
    {
      "question": "Biểu thức (√3)/(√7) bằng",
      "answers": [
        "√(3/7)",
        "(3)/(√7)",
        "(√3)/(7)",
        "3/7"
      ],
      "explain": "Theo tính chất liên hệ giữa phép khai căn bậc hai và phép chia, ta có (√3)/(√7) = √(3/7)."
    }
  ],
  "8-2": [
    {
      "question": "Biểu thức √((x + 1)/(x + 2)) với x ≥ 0 bằng với biểu thức nào sau đây?",
      "answers": [
        "(√(x + 1))/(√(x + 2))",
        "-(x + 1)/(√(x + 2))",
        "(√(x + 1))/(x + 2)",
        "(x + 1)/(√(x + 2))"
      ],
      "explain": "Với x ≥ 0, áp dụng tính chất căn bậc hai của một thương, ta có: √((x + 1)/(x + 2)) = (√(x + 1))/(√(x + 2)). II. Thông hiểu"
    },
    {
      "question": "Giá trị của biểu thức M = (√(2/3) + √(50/3)-√24)·√6 là",
      "answers": [
        "0",
        "–1",
        "1",
        "2"
      ],
      "explain": "Cách 1. M = (√(2/3) + √(50/3)-√24)·√6 = √(2/3)·√6 + √(50/3)·√6-√24·√6 = √(2/3·6) + √(50/3·6)-√(24·6) = √4 + √(100)-√(144) = 2 + 10–12 = 0. Cách 2. Gõ bằng MTCT, ta thực hiện như sau: Màn hình hiện lên kết quả: 0 Nghĩa là, M =0"
    },
    {
      "question": "Giá trị biểu thức √(3-√5)·√8 là",
      "answers": [
        "2√5-2",
        "√5-1",
        "1-√5",
        "2-2√5"
      ],
      "explain": "Cách 1.√(3-√5)·√8 = √((3-√5)·8) = √(24-8√5) = √((2√5)²-2·2√5·2 + 4²) = √((2√5-2)²) = 2√5-2. Cách 2. Sử dụng MTCT, ta thực hiện như sau: Màn hình hiện lên kết quả: 2√5-2 Nghĩa là, √(3-√5)·√8 = 2√5-2."
    },
    {
      "question": "Giá trị biểu thức (√10-√15)/(√8-√12) là",
      "answers": [
        "(√5)/(2)",
        "(2)/(√5)",
        "√5",
        "2"
      ],
      "explain": "(√10-√15)/(√8-√12) = (√(5·2)-√(5·3))/(√(4·2)-√(4·3)) = (√5(√2-√3))/(√4(√2-√3)) = (√5)/(√4) = (√5)/(2)."
    }
  ],
  "8-3": [
    {
      "question": "Giá trị của biểu thức (1 + √(3/5))(1-√(3/5)) là a/b. Khi đó tích ab bằng",
      "answers": [
        "10",
        "15",
        "20",
        "25"
      ],
      "explain": "Ta có (1 + √(3/5))(1-√(3/5)) = 1²-(√(3/5))² = 1-3/5 = 2/5. Suy ra a = 2,b = 5. Vậy ab = 2.5 = 10. III. Vận dụng"
    },
    {
      "question": "Khi một quả bóng rổ được thả xuống, nó sẽ nảy trở lại, nhưng do tiêu hao năng lượng nên nó không đạt được chiều cao như lúc bắt đầu. Hệ số phục hồi của quả bóng rổ được tính theo công thức C_R = √(h/H). Trong đó H là độ cao mà quả bóng được thả rơi; h là độ cao mà quả bóng bật lại. Một quả bóng rổ rơi từ độ cao 3, 24 m và bật lại độ cao 2,25m. Hệ số phục hồi của quả bóng là",
      "answers": [
        "5/6",
        "3/4",
        "4/5",
        "6/7"
      ],
      "explain": "Thay H = 3,24m và h = 2,25m, ta được: C_R = √(h/H) = √((2,25)/(3,24)) = √((225)/(324)) = (√(225))/(√(324)) = 15/18 = 5/6. Vậy hệ số phục hồi của quả bóng là C_R = 5/6."
    },
    {
      "question": "Khi một quả bóng rổ được thả xuống, nó sẽ nảy trở lại, nhưng do tiêu hao năng lượng nên nó không đạt được chiều cao như lúc bắt đầu. Hệ số phục hồi của quả bóng rổ được tính theo công thức C_R = √(h/H). Trong đó H là độ cao mà quả bóng được thả rơi; h là độ cao mà quả bóng bật lại. Một quả bóng rổ rơi từ độ cao 5,76m và bật lại độ cao 3,24m. Hỏi hệ số phục hồi của quả bóng là bao nhiêu?",
      "answers": [
        "0,75",
        "0,85",
        "0,65",
        "0,95"
      ],
      "explain": "Thay H = 5,76m và h = 3,24m ta được: C_R = √(h/H) = √((3,24)/(5,76)) = √((324)/(576))= (√(324))/(√(576)) = 18/24 = 3/4 = 0,75. Vậy hệ số phục hồi của quả bóng là C_R = 0,75."
    },
    {
      "question": "Trong Vật lí, ta có định luật Joule – Lenz để tính nhiệt lượng toả ra ở dây dẫn khi có dòng điện chạy qua: Q = I²Rt. Trong đó: Q là nhiệt lượng toả ra trên dây dẫn tính theo Jun (J); I là cường độ dòng điện chạy trong dây dẫn tính theo Ampe (A); R là điện trở dây dẫn tính theo Ohm (Ω); t là thời gian dòng điện chạy qua dây dẫn tính theo giây. Một bếp điện khi hoạt động bình thường có điện trở R = 80Ω. Biết nhiệt lượng mà dây dẫn toả ra trong 1 giây là 500 J, Cường độ dòng điện chạy trong dây dẫn là bao nhiêu Ampe?",
      "answers": [
        "2,5",
        "2,6",
        "2,4",
        "2,7"
      ],
      "explain": "Theo bài, ta có R = 80Ω, t = 1(s). Q = 500 (J). Áp dụng công thức Q = I²Rt, ta có: 500 = I²·80·1 Suy ra 80I² = 500, nên I² = (500)/(80) = 25/4. Do đó I = √(25/4) = (√25)/(√4) = 5/2 = 2,5 (A). Vậy cường độ dòng điện chạy trong dây dẫn là 2,5 Ampe. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 7: Căn bậc hai và căn thức bậc hai Trắc nghiệm Toán 9 Bài 9: Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai Trắc nghiệm Toán 9 Bài 10: Căn bậc ba và căn thức bậc ba Trắc nghiệm tổng hợp Toán 9 Chương 3 Trắc nghiệm Toán 9 Bài 11: Tỉ số lượng giác của góc nhọn Trắc nghiệm Toán 9 Bài 12: Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "9-1": [
    {
      "question": "Khử mẫu biểu thức √(3/7) ta được",
      "answers": [
        "(√21)/(7)",
        "3/7",
        "(3√7)/(7)",
        "(3)/(√7)"
      ],
      "explain": "Ta có √(3/7) = (√3)/(√7) = (√3.√7)/(√7.√7) = (√27)/(7)."
    },
    {
      "question": "Đưa thừa số ra ngoài dấu căn của √96, ta được",
      "answers": [
        "4√6",
        "3√8",
        "5√6",
        "3√10"
      ],
      "explain": "Ta có √96 = √(16·6) = √16·√6 = 4√6."
    },
    {
      "question": "Đưa thừa số vào trong dấu căn của 3√11 ta được",
      "answers": [
        "√99",
        "√33",
        "√22",
        "√14"
      ],
      "explain": "Ta có 3√11 = √(3².11) = √(9.11) = √99."
    },
    {
      "question": "Cho biểu thức A",
      "answers": [
        "√(A²B) = -A√B",
        "√(A²B) = A√B",
        "√(A²B) = -B√A",
        "√(A²B) = B√A"
      ],
      "explain": "Ta có √(A²B) = √A².√B = (A)√B = -A√B (do A"
    }
  ],
  "9-2": [
    {
      "question": "Chọn phát biểu sai trong các phát biểu sau:",
      "answers": [
        "Nếu hai số a,b không âm thì a√b = -√(a²b)",
        "Nếu a là một số dương và b là một số không âm thì√(a²b) = a√b",
        "Nếu a và b là hai số không âm thì √(a²b) = a√b",
        "Với các biểu thức A, B và B > 0, ta có: (A)/(√B) = (A√B)/(B)"
      ],
      "explain": "Với hai số a,b không âm thì a√b = √(a²b) nên khẳng định C là khẳng định sai. II. Thông hiểu"
    },
    {
      "question": "Giá trị của biểu thức √(200√3-100) là",
      "answers": [
        "10√(2√3-1)",
        "100√(√3-1)",
        "100√(√3 + 1)",
        "10√(2√3 + 1)"
      ],
      "explain": "Ta có √(200√3-100) = √(100.2√3-100) = √(100.(2√3-1)) = √(100).√(2√3-1) = 10√(2√3-1)."
    },
    {
      "question": "Trục căn thức ở mẫu của (x + √5)/(√x) ta được",
      "answers": [
        "(√x(x + √5))/(x)",
        "√x + 5",
        "(√x + √5)/(x)",
        "(x + √5)/(x)"
      ],
      "explain": "Ta có (x + √5)/(√x) = ((x + √5)√x)/(√x·√x) = (√x(x + √5))/(x)."
    },
    {
      "question": "Rút gọn biểu thức √(128a⁴b⁴)-5b² ta được",
      "answers": [
        "b²(8√2a²-5)",
        "8√2a²-5",
        "b²(64√2a²-5)",
        "64√2a²-5"
      ],
      "explain": "Ta có √(128a⁴b⁴)-5b² = √(2.64a⁴b⁴)-5b² = √(2.(8a²b²)²)-5b² = √2.√((8a²b²)²)-5b² = √2.8a²b²-5b² = b²(8√2a²-5)."
    }
  ],
  "9-3": [
    {
      "question": "Giá trị của biểu thức 3√5-√(6-2√5) là",
      "answers": [
        "2√5 + 1",
        "2√5-1",
        "√5-1",
        "√5 + 1"
      ],
      "explain": "Ta có 3√5-√(6-2√5) = 3√5-√(1²-2.1.√5 + (√5)²) = 3√5-√((1-√5)²) = 3√5-(√5-1) = 2√5 + 1. III. Vận dụng"
    },
    {
      "question": "Áp suất P(lb/ in²) cần thiết để ép nước qua một ống dài L(ft) và đường kính d (in) với tốc độ v (ft/s) được cho bởi công thức: P = 0,00161·(v²L)/(d). (Nguồn: Engineering Problems Illustrating Mathematics, John W. Cell, năm 1943) Biểu thức biểu diễn của v theo P, L và d là",
      "answers": [
        "v = √((Pd)/(0,00161L))",
        "v = P√((d)/(0,00161L))",
        "v = d√((P)/(0,00161L))",
        "v = L√((Pd)/(0,00161))"
      ],
      "explain": "Từ công thức P = 0,00161·(v²L)/(d), ta có: v²L = (Pd)/(0,00161) Khi đó v² = (Pd)/(0,00161L) nên v = √((Pd)/(0,00161L)). Vậy biểu thức biểu diễn của v theo P, L và d là v = √((Pd)/(0,00161L))."
    },
    {
      "question": "Với x = 2, biểu thức 5√3x-√(12x) + √(75x)-15 bằng a√bx-c. Khi đó, giá trị của biểu thức S = a + b +c bằng bao nhiêu?",
      "answers": [
        "27",
        "28",
        "26",
        "29"
      ],
      "explain": "Với x = 2, ta có: 5√3x-√(12x) + √(75x)-15 = 5√(3.2)-√(12.2) + √(75.2)-15 = 5√6-√24 + √(150)-15 = 5√6-√(4.6) + √(25.6)-15 = 5√6-√4.√6 + √25.√6-15 = 5√6-2.√6 + 5.√6-15 = √6.(5-2 + 5)-15 = 8√6-15 = 8√(3.2)-15 Suy ra a = 8, b = 3, c = 15. Vậy S = a + b+ c = 9 + 3 + 15 = 27."
    },
    {
      "question": "Cho biểu thức A = (√x + 15)/(x-9)-(x)/(x-3√x) + (2√x + 5)/(√x + 3) với x>0,x ≠ 9. Hỏi có bao nhiêu giá trị của x để A nhận giá trị là số nguyên?",
      "answers": [
        "0",
        "1",
        "2",
        "3"
      ],
      "explain": "Với x>0,x ≠ 9, ta có: A = (√x + 15)/(x-9)-(x)/(x-3√x) + (2√x + 5)/(√x + 3) A = ((√x + 15)√x)/(√x(√x + 3)(√x-3))-(x(√x + 3))/(√x(√x-3)(√x + 3)) + ((2√x + 5)√x(√x-3))/(√x(√x-3)(√x + 3)) A = (x + 15√x-x√x-3x + 2x√x + 5x-6x-15√x)/(√x(√x + 3)(√x-3)) A = (x√x-3x)/(√x(√x-3)(√x + 3))= (x(√x-3))/(√x(√x-3)(√x + 3)) = (√x)/(√x + 3) Với A = (√x)/(√x + 3)>0 Lại có: A = 1 − 3 x + 3 Do đó 0 < A < 1. Vậy x>0,x ≠ 9 không tồn tại giá trị của x để A nhận giá trị là số nguyên. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 8: Khai căn bậc hai với phép nhân và phép chia Trắc nghiệm Toán 9 Bài 10: Căn bậc ba và căn thức bậc ba Trắc nghiệm tổng hợp Toán 9 Chương 3 Trắc nghiệm Toán 9 Bài 11: Tỉ số lượng giác của góc nhọn Trắc nghiệm Toán 9 Bài 12: Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng Trắc nghiệm tổng hợp Toán 9 Chương 4 Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "9-4": [
    {
      "question": "Số nào sau đây là căn bậc hai của 9?",
      "answers": [
        "3",
        "5",
        "9",
        "81"
      ],
      "explain": "Do 3² = 9 nên 3 là căn bậc hai của 9."
    },
    {
      "question": "Giá trị của biểu thức ∛(27·28) bằng",
      "answers": [
        "3∛28",
        "9∛28",
        "27∛28",
        "-3∛28"
      ],
      "explain": "∛(27·28) = ∛(3³·28) = ∛3³·∛28 = 3∛28."
    },
    {
      "question": "Trục căn thức ở mẫu của biểu thức (√16)/(√5) ta được",
      "answers": [
        "(4√5)/(5)",
        "(√16)/(5)",
        "(16√5)/(5)",
        "-(4√5)/(5)"
      ],
      "explain": "Ta có (√16)/(√5) = (4)/(√5) = (4.√5)/(√5.√5) = (4√5)/(5). II. Thông hiểu"
    },
    {
      "question": "Giá trị của x để căn thức (3)/(√(-x²-2021)) có nghĩa là",
      "answers": [
        "Không có giá trị của x",
        "x < 0",
        "x > 0",
        "x > 3"
      ],
      "explain": "Biểu thức (3)/(√(-x²-2021)) có nghĩa khi -x²-2021>0. Do x² ≥ 0 với mọi x nên -x² ≤ 0 với mọi x, do đó − x 2 − 2021 Vậy không có giá trị của x để biểu thức có nghĩa."
    }
  ],
  "9-5": [
    {
      "question": "Với m = 2, giá trị của biểu thức √(m/75)·√((121)/(16m))·√(3/64) bằng",
      "answers": [
        "(11)/(160)",
        "11/40",
        "33/20",
        "8/10"
      ],
      "explain": "Ta có √(m/75)·√((121)/(16m))·√(3/64) = √(m/75.(121)/(16m).3/64) = √((121)/(25.16.64)) = (√(121))/(√25.√(16.)√64) = (11)/(5.4.8) = (11)/(160)."
    },
    {
      "question": "Một hình lập phương có thể tích bằng 729cm³. Độ dài cạnh của hình lập phương đó là",
      "answers": [
        "9",
        "10",
        "11",
        "12"
      ],
      "explain": "Gọi độ dài cạnh hình lập phương là a cm. Thể tích hình lập phương là a³ = 729 Do đó a = ∛(729) = ∛9³ = 9(cm). Vậy độ dài cạnh hình lập phương đó là 9(cm)."
    },
    {
      "question": "Rút gọn biểu thức ((3)/(√(1 + a)) + √(1-a)):((3)/(√(1-a²)) + 1) với − 1",
      "answers": [
        "√(1-a)",
        "√(1 + a)",
        "1-3√a",
        "1 + 3√a"
      ],
      "explain": "Với − 1 ((3)/(√(1 + a)) + √(1-a)):((3)/(√(1-a²)) + 1) = (3 + (√(1 + a))(√(1-a)))/(√(1 + a)):(3 + √(1-a²))/(√(1-a²)) = (3 + √(1-a²))/(√(1 + a))·(√(1-a²))/(3 + √(1-a²)) = (√(1-a²))/(√(1 + a)) = ((√(1 + a))(√(1-a)))/(√(1 + a)) = √(1-a). III. Vận dụng"
    },
    {
      "question": "Hệ quả của hiện tượng nóng lên toàn cầu là băng của một số sông băng đang tan chảy. Mười hai năm sau khi băng biến mất, những loài thực vật nhỏ bé, được gọi là địa y, bắt đầu mọc trên đá. Mỗi nhóm địa y phát triển ở dạng (gần như) một hình tròn. Đường kính d(mm) của hình tròn này có thể được tính gần đúng bằng công thức: d = 7√(t-12) với t là số năm tính từ khi băng biến mất (t ≥ 12). Đường kính của hình tròn do địa y tạo nên sau khi băng biến mất 13 năm và 16 năm lần lượt là",
      "answers": [
        "7 mm và 14 mm",
        "7 mm và 12 mm",
        "8 mm và 12 mm",
        "8 mm và 14 mm"
      ],
      "explain": "Với t = 13năm, đường kính của hình tròn do địa y tạo nên là: d = 7√(13-12) = 7√1 = 7(mm). Với t = 16năm, đường kính của hình tròn do địa y tạo nên là: d = 7√(16-12) = 7√4 = 7√2² = 7·2 = 14(mm). Vậy đường kính của hình tròn do địa y tạo nên sau khi băng biến mất 13 năm và 16 năm lần lượt là 7 mm và 14 mm."
    }
  ],
  "10-1": [
    {
      "question": "Căn bậc ba của 64 là",
      "answers": [
        "4",
        "16",
        "1",
        "–4"
      ],
      "explain": "Ta thấy 64 = 4³ nên căn bậc 3 của 64 là 4."
    },
    {
      "question": "Khẳng định nào sau đây đúng?",
      "answers": [
        "∛a = x thì a = x³",
        "∛a = x thì a³ = x",
        "∛a = -x thì a³ = -x",
        "∛a = -x thì a = -x³"
      ],
      "explain": "Lập phương hai vế của biểu thức ∛a = x ta được (∛a)³ = x³ hay a = x³."
    },
    {
      "question": "Cho A = ∛12 và B = ∛15. Khẳng định đúng trong các khẳng định sau là:",
      "answers": [
        "A",
        "A>B",
        "A = B",
        "A + B = 0"
      ],
      "explain": "Do 12"
    },
    {
      "question": "Khẳng định đúng trong các khẳng định sau là:",
      "answers": [
        "∛ab = ∛a.∛b",
        "∛ab = √a.√b",
        "(∛a)³ = -a,a>0",
        "(∛a)/(∛b) = a/b"
      ],
      "explain": "Khẳng định A đúng. Khẳng định B sai vì ∛ab = ∛a.∛b. Khẳng định C sai vì (∛a)³ = a. Khẳng định D sai vì (∛a)/(∛b) = ∛(a/b). II. Thông hiểu"
    }
  ],
  "10-2": [
    {
      "question": "Cho hai biểu thức: M = ∛((17√5 + 38)³)-∛((17√5-38)³) vàN = ∛((17√5-38)³)-∛((17√5 + 38)³). Khẳng định đúng trong các khẳng định sau là",
      "answers": [
        "M>N",
        "M",
        "M = N",
        "Không có đáp án đúng"
      ],
      "explain": "Ta có M = ∛((17√5 + 38)³)-∛((17√5-38)³) = (17√5 + 38)-(17√5-38) = 17√5 + 38-17√5 + 38 = 76. N = ∛((17√5-38)³)-∛((17√5 + 38)³) = (17√5-38)-(17√5 + 38) = 17√5-38-17√5-38 = –76. Vậy M>N."
    },
    {
      "question": "Giá trị biểu thức 5√(144)-∛(125) + 7 là",
      "answers": [
        "62",
        "-72",
        "-62",
        "-58.x ≠ 0"
      ],
      "explain": "5√(144)-∛(125) + 7 = 5√(12²)-∛5³ + 7 = 5·12-5 + 7 = 62-5 + 7 = 62."
    },
    {
      "question": "Giá trị của x để biểu thức ∛((-2)/(x-1)) có nghĩa là",
      "answers": [
        "x ≠ 1",
        "x>1",
        "x",
        "x ≠ 0"
      ],
      "explain": "Biểu thức ∛((-2)/(x-1)) có nghĩa khi x-1 ≠ 0 hay x ≠ 1."
    },
    {
      "question": "Giá trị biểu thức ∛((343a³b⁶)/(-216)) là",
      "answers": [
        "-7/6ab²",
        "7/6ab²",
        "-6/7ab²",
        "6/7ab²"
      ],
      "explain": "Ta có ∛((343a³b⁶)/(-216)) = ∛(((7ab²)³)/((-6)³)) = ∛((-7/6ab²)³) = -7/6ab²>. III. Vận dụng"
    }
  ],
  "10-3": [
    {
      "question": "Thể tích của một khối bê tông có dạng hình lập phương là khoảng 220348cm³. Độ dài cạnh của khối bê tông đó là bao nhiêu? (làm tròn kết quả đến hàng phần mười)",
      "answers": [
        "60,4 cm",
        "60,1cm",
        "60,2 cm",
        "60,3 cm"
      ],
      "explain": "Gọi a(cm)là độ dài cạnh của khối bê tông dạng hình lập phương (a>0). Thể tích của khối bê tông đó là a³(cm³). Theo bài, ta có:a³ = 220348 Suy ra a = √(220348) ≈ 60,4 Vậy độ dài cạnh của khối bê tông đó là khoảng 60,4 cm."
    },
    {
      "question": "Với a = 1; b = -1, giá trị biểu thức (a + b)/(a-b)·∛((a(a-b)⁶)/((a + b)³)) bằng bao nhiêu?",
      "answers": [
        "0",
        "1",
        "2",
        "3"
      ],
      "explain": "Với a = 1; b = -1, ta có: (a + b)/(a-b)·∛((a(a-b)⁶)/((a + b)³)) = (1 + (-1))/(1-(-1))·∛((1[1-(-1)]⁶)/([1 + (-1)]³)) = 0/2·∛((1[1-(-1)]⁶)/([1 + (-1)]³)) = 0."
    },
    {
      "question": "Thể tích của một khối bê tông có dạng hình lập phương là khoảng 220348cm³. Độ dài cạnh của khối bê tông đó là bao nhiêu? (Đơn vị: cm, làm tròn kết quả đến hàng phần mười)",
      "answers": [
        "60,4",
        "60,5",
        "60,3",
        "60,6"
      ],
      "explain": "Gọi a(cm) là độ dài cạnh của khối bê tông dạng hình lập phương (a > 0). Thể tích của khối bê tông đó là a³(cm³). Theo bài, ta có: a³ = 220348 Suy ra a = √(220348) ≈ 60,4 Vậy độ dài cạnh của khối bê tông đó là khoảng 60,4 cm. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 9: Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai Trắc nghiệm tổng hợp Toán 9 Chương 3 Trắc nghiệm Toán 9 Bài 11: Tỉ số lượng giác của góc nhọn Trắc nghiệm Toán 9 Bài 12: Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng Trắc nghiệm tổng hợp Toán 9 Chương 4 Trắc nghiệm Toán 9 Bài 13: Mở đầu về đường tròn Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    },
    {
      "question": "Công suất P(W), hiệu điện thế U (V), điện trở R(Ω) trong đoạn mạch một chiều liên hệ với nhau theo công thức U = √PR. Nếu công suất tăng 8 lần, điện trở giảm 2 lần thì tỉ số hiệu điện thế lúc đó và hiệu điện thế ban đầu bằng bao nhiêu?",
      "answers": [
        "2",
        "3",
        "1",
        "4"
      ],
      "explain": "Gọi công suất, hiệu điện thế, điện trở ban đầu lần lượt là P₁;U₁;R₁. Gọi công suất, hiệu điện thế, điện trở về sau lần lượt là P₂;U₂;R₂. Theo bài ra ta có: P₂ = 8P₁;R₂ = R₁/2. Mà U₂/U₁ = (√(P₂.R₂))/(√(P₁.R₁)) = (√(8P₁.R₁/2))/(√(P₁.R₁)) =(√(4P₁.R₁))/(√(P₁.R₁)) = √((4P₁.R₁)/(P₁.R₁))= √4 = 2."
    }
  ],
  "10-4": [
    {
      "question": "Cho A = (a + 2)/(4)√((8a²)/(a² + 4a + 4)) với a > 0 và B = (√18-√2)/(4). Có bao nhiêu giá trị nguyên a để A = B?",
      "answers": [
        "1",
        "2",
        "0",
        "3"
      ],
      "explain": "Ta có: A = (a + 2)/(4)√((8a²)/((a + 2)²)) = (a + 2)/(4)·(2a√2)/(a + 2) = (a√2)/(2), B = (√(3²·2)-√2)/(4) = (3√2-√2)/(4) = (√2)/(2). Để A = B thì (a√2)/(2) = (√2)/(2), suy ra a = 1 (thỏa mãn). Vậy có một giá trị của a = 1 thỏa mãn yêu cầu bài toán. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 10: Căn bậc ba và căn thức bậc ba Trắc nghiệm Toán 9 Bài 11: Tỉ số lượng giác của góc nhọn Trắc nghiệm Toán 9 Bài 12: Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng Trắc nghiệm tổng hợp Toán 9 Chương 4 Trắc nghiệm Toán 9 Bài 13: Mở đầu về đường tròn Trắc nghiệm Toán 9 Bài 14: Cung và dây của một đường tròn Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    },
    {
      "question": "Căn bậc hai của một số a không âm là một số x sao cho",
      "answers": [
        "a = x²",
        "a = x",
        "x = -a²",
        "x = 2a"
      ],
      "explain": "Căn bậc hai của một số a không âm là một số x sao cho a = x²."
    },
    {
      "question": "Số nào sau đây là căn bậc hai của 9?",
      "answers": [
        "3",
        "5",
        "9",
        "81"
      ],
      "explain": "Do 3² = 9 nên 3 là căn bậc hai của 9."
    },
    {
      "question": "Giá trị của biểu thức ∛(27·28) bằng",
      "answers": [
        "3∛28",
        "9∛28",
        "27∛28",
        "-3∛28"
      ],
      "explain": "∛(27·28) = ∛(3³·28) = ∛3³·∛28 = 3∛28."
    }
  ],
  "10-5": [
    {
      "question": "Trục căn thức ở mẫu của biểu thức (√16)/(√5) ta được",
      "answers": [
        "(4√5)/(5)",
        "(√16)/(5)",
        "(16√5)/(5)",
        "-(4√5)/(5)"
      ],
      "explain": "Ta có (√16)/(√5) = (4)/(√5) = (4.√5)/(√5.√5) = (4√5)/(5). II. Thông hiểu"
    },
    {
      "question": "Giá trị của x để căn thức (3)/(√(-x²-2021)) có nghĩa là",
      "answers": [
        "Không có giá trị của x",
        "x < 0",
        "x > 0",
        "x > 3"
      ],
      "explain": "Biểu thức (3)/(√(-x²-2021)) có nghĩa khi -x²-2021>0. Do x² ≥ 0 với mọi x nên -x² ≤ 0 với mọi x, do đó − x 2 − 2021 Vậy không có giá trị của x để biểu thức có nghĩa."
    },
    {
      "question": "Với m = 2, giá trị của biểu thức √(m/75)·√((121)/(16m))·√(3/64) bằng",
      "answers": [
        "(11)/(160)",
        "11/40",
        "33/20",
        "8/10"
      ],
      "explain": "Ta có √(m/75)·√((121)/(16m))·√(3/64) = √(m/75.(121)/(16m).3/64) = √((121)/(25.16.64)) = (√(121))/(√25.√(16.)√64) = (11)/(5.4.8) = (11)/(160)."
    },
    {
      "question": "Một hình lập phương có thể tích bằng 729cm³. Độ dài cạnh của hình lập phương đó là",
      "answers": [
        "9",
        "10",
        "11",
        "12"
      ],
      "explain": "Gọi độ dài cạnh hình lập phương là a cm. Thể tích hình lập phương là a³ = 729 Do đó a = ∛(729) = ∛9³ = 9(cm). Vậy độ dài cạnh hình lập phương đó là 9(cm)."
    }
  ],
  "11-1": [
    {
      "question": "Cho tam giác MNP vuông tại M có góc nhọn P bằng α. Khi đó cosα bằng",
      "answers": [
        "cosα = MP/NP",
        "cosα = MN/MP",
        "cosα = MN/NP",
        "cosα = MP/MN"
      ],
      "explain": "Theo định nghĩa tỉ số lượng giác trong tam giác vuông, ta có tam giác MNP vuông tại M nên cosα = MP/NP."
    },
    {
      "question": "Cho β là góc nhọn bất kì. Khẳng định nào sau đây đúng?",
      "answers": [
        "cotβ = (1)/(tanβ)",
        "sinβ = (1)/(tanβ)",
        "cosβ = (1)/(tanβ)",
        "cotβ = (1)/(sinβ)"
      ],
      "explain": "Theo định nghĩa tỉ số lượng giác trong tam giác vuông, ta có cotβ = (1)/(tanβ)."
    },
    {
      "question": "Cho tam giác vuông có góc nhọn α. Khẳng định nào sau đây sai?",
      "answers": [
        "Tỉ số giữa cạnh huyền và cạnh kề được gọi là côsin của góc α kí hiệu cotα",
        "Tỉ số giữa cạnh đối và cạnh kề được gọi là tang của góc α kí hiệu tanα",
        "Tỉ số giữa cạnh đối và cạnh huyền được gọi là sin của góc α kí hiệu sinα",
        "Tỉ số giữa cạnh kề và cạnh huyền được gọi là côsin của góc α kí hiệu cosα"
      ],
      "explain": "Sửa lại: Tỉ số giữa cạnh kề và cạnh đối được gọi là côtang của góc α kí hiệu cotα."
    },
    {
      "question": "Cho α,β là hai góc phụ nhau. Kết luận nào sau đây đúng?",
      "answers": [
        "sinα = cosβ",
        "sinα = cotβ",
        "sinα = tanβ",
        "cosα = cotβ"
      ],
      "explain": "Vì α,β là hai góc phụ nhau nên β = 90°-α. Theo định lí tỉ số lượng giác của hai góc phụ nhau, ta có: sinα = cos(90°-α) = cosβ; tanα = cot(90°-α) = cotβ. II. Thông hiểu"
    }
  ],
  "11-2": [
    {
      "question": "Cho tam giác ABC vuông tại A. Trong các khẳng định sau, khẳng định nào đúng?",
      "answers": [
        "sinC = cosB",
        "sinB = tanC",
        "tanB = cosC",
        "AB/AC = (cosC)/(cosB)"
      ],
      "explain": "Cách 1.Do tam giác ABC vuông tại A nên ⦁sinB = AC/BC và tanC = AB/AC. Suy ra sinB ≠ tanC. ⦁tanB = AC/AB và cosC = AC/BC. Suy ra tanB ≠ cosC. ⦁sinC = AB/BC và cosB = AB/BC. Suy ra sinC = cosB. ⦁cosB = AB/BC và cosC = AC/BC. Suy ra (cosC)/(cosB) = AC/BC:AB/BC = AC/BC·BC/AB = AC/AB ≠ AB/AC. Cách 2. Vì tam giác ABC vuông tại A nên B(^) + C(^) = 90°, do đó hai góc A và B là hai góc phụ nhau. Do đó sinB = cosC;cosB = sinC;tanB = cotC;cotB = tanC."
    },
    {
      "question": "Cho tam giác ABC vuông tại C có AC = 1cm,BC = 2cm.Tỉ số lượng giác sinB,cosB là",
      "answers": [
        "sinB = (√5)/(5);cosB = (2√5)/(5)",
        "sinB = (1)/(√3);cosB = (2√3)/(3)",
        "sinB = (2√5)/(5);cosB = (√5)/(5)",
        "sinB = 1/2;cosB = (2)/(√5)"
      ],
      "explain": "Áp dụng định lí Pythagore cho tam giác ABC vuông tại C, ta được: AB² = AC² + BC² = 1² + 2² = 5. Suy ra AB = √5(cm). Vì tam giác ABC vuông tại C nên sinB = AC/AB = (1)/(√5) = (√5)/(5);cosB = BC/AB = (2)/(√5) = (2√5)/(5)."
    },
    {
      "question": "Cho tam giác ABC vuông tại C có AC = 1,2cm,AB = 1,5cm. Tỉ số lượng giác tanB là",
      "answers": [
        "tanB = 4/3",
        "tanB = (4√41)/(41)",
        "tanB = 3/4",
        "tanB = 4/5"
      ],
      "explain": "Áp dụng định lí Pythagore cho tam giác ABC vuông tại C, ta được: BC² = AB²-AC² = 1,5²-1,2² = 0,81. Suy ra BC = 0,9(cm). Vì tam giác ABC vuông tại C nên tanB = AC/BC = (1,2)/(0,9) = 4/3."
    },
    {
      "question": "Cho tam giác DEF vuông tại D có DE = √2cm,EF = √10cm.Tỉ số lượng giác cotE là",
      "answers": [
        "cotE = 1/2",
        "cotE = 2",
        "cotE = (√5)/(5)",
        "cotE = √5"
      ],
      "explain": "Áp dụng định lí Pythagore cho tam giác DEF vuông tại D, ta được: DF² = EF²-DE² = (√10)²-(√2)² = 8. Suy ra DF = 2√2(cm). Vì tam giác DEF vuông tại D nên cotE = DE/DF = (√2)/(2√2) = 1/2. III. Vận dụng"
    }
  ],
  "11-3": [
    {
      "question": "Một mảnh vườn hình chữ nhật có chiều dài 30 m, chiều rộng 10√3m. Khi đó góc giữa đường chéo và chiều dài của mảnh vườn bằng",
      "answers": [
        "30°",
        "45°",
        "60°",
        "75°"
      ],
      "explain": "Gọi MNPQlà mảnh vườn hình chữ nhật và αlà góc giữa đường chéo NQvà chiều dài MNcủa mảnh vườn hình chữ nhật. Vì tam giác MNQvuông tại Mnên tanα = tanMNQ(^) = MQ/MN = (10√3)/(30) = (√3)/(3). Sử dụng máy tính cầm tay, chuyển máy tính về chế độ “độ”, sau đó ấn liên tiếp các phím Màn hình hiện lên kết quả: 30. Nghĩa là, α = 30°. Do đó góc giữa đường chéo và chiều dài của mảnh vườn bằng 30°."
    },
    {
      "question": "Cho tam giác DEF vuông tại D có DE = √2cm,EF = √10cm. Tính tỉ số lượng giác cotE. (Kết quả ghi dưới dạng số thập phân)",
      "answers": [
        "0,5",
        "0,6",
        "0,4",
        "0,7"
      ],
      "explain": "Áp dụng định lí Pythagore cho tam giác DEF vuông tại D, ta được: DF² = EF²-DE² = (√10)²-(√2)² = 8. Suy ra DF = 2√2(cm). Vì tam giác DEF vuông tại D nên cotE = DE/DF = (√2)/(2√2) = 1/2 = 0,5."
    },
    {
      "question": "Một mảnh vườn hình chữ nhật có chiều dài 30m, chiều rộng 10√3m. Khi đó góc giữa đường chéo và chiều dài của mảnh vườn bằng bằng bao nhiêu độ?",
      "answers": [
        "30",
        "31",
        "29",
        "32"
      ],
      "explain": "Gọi MNPQ là mảnh vườn hình chữ nhật và α là góc giữa đường chéo NQ và chiều dài MN của mảnh vườn hình chữ nhật. Vì tam giác MNQ vuông tại M nên tanα = tanMNQ(^) =MQ/MN = (10√3)/(30) = (√3)/(3). Sử dụng máy tính cầm tay, chuyển máy tính về chế độ “độ”, sau đó ấn liên tiếp các phím Màn hình hiện lên kết quả: 30 Nghĩa là, α = 30°. Do đó góc giữa đường chéo và chiều dài của mảnh vườn bằng 30°. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm tổng hợp Toán 9 Chương 3 Trắc nghiệm Toán 9 Bài 12: Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng Trắc nghiệm tổng hợp Toán 9 Chương 4 Trắc nghiệm Toán 9 Bài 13: Mở đầu về đường tròn Trắc nghiệm Toán 9 Bài 14: Cung và dây của một đường tròn Trắc nghiệm Toán 9 Bài 15: Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    },
    {
      "question": "Cho tam giác DEF vuông tại E có góc nhọn F bằng α. Khi đó sinα bằng",
      "answers": [
        "sinα = DE/DF",
        "sinα = EF/DF",
        "sinα = DE/EF",
        "sinα = EF/DE"
      ],
      "explain": "Theo định nghĩa tỉ số lượng giác trong tam giác vuông, ta có tam giác DEF vuông tại E nên sinα = DE/DF."
    }
  ],
  "12-1": [
    {
      "question": "Cho hình vẽ dưới đây. Hệ thức nào sau đây đúng?",
      "answers": [
        "c = a.cosB",
        "c = a.cotB",
        "c = a.sinB",
        "c = a.tanB"
      ],
      "explain": "Vì tam giác ABC vuông tại A nên: ⦁c = a.cosB = a.sinC; ⦁c = b.cotB = b.tanC.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Tam giác vuông ABC với các cạnh a, b, c",
        "params": {
          "tag": "Tam giác vuông ABC với các cạnh a, b, c",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g stroke=\"#1e293b\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M 50 170 L 50 40 L 310 170 Z\"/><path d=\"M 50 150 L 70 150 L 70 170\" stroke-width=\"1\"/></g><g fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-style=\"italic\"><text x=\"30\" y=\"45\">B</text><text x=\"30\" y=\"175\">A</text><text x=\"320\" y=\"175\">C</text><text x=\"35\" y=\"110\">c</text><text x=\"180\" y=\"192\">b</text><text x=\"170\" y=\"95\">a</text></g></svg>"
        }
      }
    },
    {
      "question": "Cho hình vẽ dưới đây. Hệ thức nào sau đây sai?",
      "answers": [
        "DG = EG / cot G",
        "DG = EG / sin D",
        "DG = DE / sin G",
        "DG = EG / cos G"
      ],
      "explain": "Vì tam giác DEG vuông tại E nên: ⦁EG = DG.sinD = DG.cosG. Suy ra DG = (EG)/(sinD) = (EG)/(cosG). ⦁DE = DG.sinG. Suy ra DG = (DE)/(sinG). ⦁EG = DE.cotG. Suy ra DE = (EG)/(cotG).",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Tam giác vuông DEG",
        "params": {
          "tag": "Tam giác vuông DEG",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><polygon points=\"80,40 80,160 320,160\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><polyline points=\"80,145 95,145 95,160\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"80\" cy=\"40\" r=\"2.5\" fill=\"#1e293b\"/><circle cx=\"80\" cy=\"160\" r=\"2.5\" fill=\"#1e293b\"/><circle cx=\"320\" cy=\"160\" r=\"2.5\" fill=\"#1e293b\"/><text x=\"65\" y=\"45\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-style=\"italic\">D</text><text x=\"65\" y=\"175\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-style=\"italic\">E</text><text x=\"328\" y=\"175\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-style=\"italic\">G</text></svg>"
        }
      }
    },
    {
      "question": "Tại một thời điểm trong ngày, các tia nắng mặt trời tạo với phương ngang một góc bằng 35°, khi đó cột AH có bóng trên mặt đất là đoạn BH dài 10,4 m. Trong các hệ thức sau, hệ thức nào là đúng?",
      "answers": [
        "AH = 10,4.tan35°",
        "AH = 10,4.sin35°",
        "AH = 10,4.cos35°",
        "AH = 10,4.cot35°"
      ],
      "explain": "Vì tam giác ABH vuông tại H nên AH = BH.tanB = 10,4.tan35°."
    },
    {
      "question": "Một khúc sông rộng khoảng 250 m. Một con đò chèo qua sông bị dòng nước đẩy xiên nên phải chèo khoảng 320 m mới sang được bờ bên kia. Giả sử dòng nước đã đẩy con đò đi lệch một góc alpha (hình vẽ). Khi đó để tính giá trị của alpha, cách đơn giản nhất là sử dụng tỉ số lượng giác nào của góc nhọn alpha?",
      "answers": [
        "côsin",
        "sin",
        "tang",
        "côtang"
      ],
      "explain": "Theo đề bài, ta có độ dài cạnh góc vuông AB = 250 (m) và độ dài cạnh huyền BC = 320 (m). Mà cạnh góc vuông AB là cạnh kề của góc nhọn α. Do đó để tính giá trị của α, cách đơn giản nhất là ta nên sử dụng tỉ số giữa cạnh kề AB và cạnh huyền BC của góc nhọn α. Tức là sử dụng côsin của góc nhọn α. II. Thông hiểu",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Tính góc lệch của đò qua sông",
        "params": {
          "tag": "Tính góc lệch của đò qua sông",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 380\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><rect x=\"40\" y=\"20\" width=\"280\" height=\"35\" fill=\"#86efac\"/><rect x=\"40\" y=\"305\" width=\"280\" height=\"55\" fill=\"#86efac\"/><path d=\"M 40 55 Q 180 40 320 55 Q 180 70 40 55 M 40 180 Q 180 165 320 180 Q 180 195 40 180\" fill=\"#bae6fd\"/><rect x=\"40\" y=\"55\" width=\"280\" height=\"250\" fill=\"#e0f2fe\"/><path d=\"M 70 55 L 70 305\" stroke=\"#1e293b\" stroke-dasharray=\"4,4\" stroke-width=\"1.5\"/><path d=\"M 70 305 L 290 55\" stroke=\"#1e293b\" stroke-dasharray=\"4,4\" stroke-width=\"1.5\"/><path d=\"M 70 55 L 320 55\" stroke=\"#1e293b\" stroke-dasharray=\"4,4\" stroke-width=\"1.5\"/><rect x=\"70\" y=\"55\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.2\"/><text x=\"50\" y=\"70\" fill=\"#dc2626\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"bold\">A</text><text x=\"60\" y=\"325\" fill=\"#dc2626\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"bold\">B</text><text x=\"300\" y=\"70\" fill=\"#dc2626\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"bold\">C</text><text x=\"100\" y=\"190\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\" transform=\"rotate(-50 100 190)\">250 m</text><text x=\"180\" y=\"195\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\" transform=\"rotate(-40 180 195)\">320 m</text><path d=\"M 70 260 A 45 45 0 0 1 105 282\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"110\" y=\"270\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"15\">α</text></svg>"
        }
      }
    }
  ],
  "12-2": [
    {
      "question": "Cho tam giác ABC vuông tại A có AC = 10cm,C(^) = 30°. Độ dài cạnh AB bằng",
      "answers": [
        "(10√3)/(3) (cm)",
        "(5√3)/(3) (cm)",
        "5√3 (cm)",
        "10√3 (cm)"
      ],
      "explain": "Vì tam giác ABC vuông tại A nên AB = AC.tanC = 10.tan30° = (10√3)/(3) (cm)."
    },
    {
      "question": "Cho tam giác ABC vuông tại A có AC = 20cm,C(^) = 60°. Độ dài cạnh BCbằng",
      "answers": [
        "40 (cm)",
        "40√3 (cm)",
        "20√3 (cm)",
        "20 (cm)"
      ],
      "explain": "Vì tam giác ABC vuông tại A nên AC = BC.cosC. Suy ra BC = (AC)/(cosC) = (20)/(cos60°) = 40 (cm)."
    },
    {
      "question": "Cho tam giác ABC vuông tại A có BC = 12cm,B(^) = 40°. Kết quả nào sau đây là đúng?",
      "answers": [
        "AC ≈ 7,71cm;C(^) = 50°",
        "AC ≈ 9,19cm;C(^) = 50°",
        "AC ≈ 9,1cm;C(^) = 50°",
        "AC ≈ 7,8cm;C(^) = 50°"
      ],
      "explain": "Vì tam giác ABC vuông tại A nên AC = BC.sinB = 12.sin40° ≈ 7,71 (cm). Tam giác ABC vuông tại A nên B(^) + C(^) = 90° (tổng hai góc nhọn của tam giác vuông). Suy ra C(^) = 90°-B(^) = 90°-40° = 50°."
    },
    {
      "question": "Cho tam giác ABC vuông tại A có AC = 16cm,sinB = 3/5. Kết quả nào sau đây là sai?",
      "answers": [
        "BC = 26,6 cm",
        "cosC = 3/5",
        "cosB = 4/5",
        "AB = 21,3 cm"
      ],
      "explain": "Xét tam giác ABC vuông tại A, có: ⦁B(^) + C(^) = 90° nên cosC = sinB = 3/5. ⦁sinB = AC/BC. Suy ra BC = (AC)/(sinB) = (16)/(3/5) = 80/3 ≈ 26,7 (cm). ⦁BC² = AB² + AC² (theo định lí Pythagore) Suy ra AB² = BC²-AC² = (80/3)²-16² = (4096)/(9). Do đó AB = 64/3 ≈ 21,3 (cm). Như ⦁cosB = AB/BC = (64/3)/(80/3) = 4/5. III. Vận dụng"
    }
  ],
  "12-3": [
    {
      "question": "Cho tam giác ABC có BC = 9cm,ABC(^) = 50° và ACB(^) = 35°. Gọi N là chân đường vuông góc hạ từ A xuống cạnh BC. Độ dài AN gần nhất với giá trị nào dưới đây?",
      "answers": [
        "4 cm",
        "2 cm",
        "3 cm",
        "5 cm"
      ],
      "explain": "Tam giác ABC có AN là đường cao. Suy ra AN⊥BC tại N Vì tam giác ABN vuông tại N nên tanB = AN/BN. Suy ra BN = (AN)/(tanB). Tương tự, vì tam giác ACN vuông tại N nên tanC = AN/CN.Suy ra CN = (AN)/(tanC). Ta có BN + CN = BC = 9 hay (AN)/(tanB) + (AN)/(tanC) = 9 Tức là, AN((1)/(tan50°) + (1)/(tan35°)) = 9 Khi đó AN = 9:((1)/(tan50°) + (1)/(tan35°)) ≈ 3,97 ≈ 4 (cm). Vậy độ dài AN gần nhất với giá trị là 4 cm."
    },
    {
      "question": "Một máy bay cất cánh theo phương hợp với mặt đất một góc 23°. Hỏi muốn đạt độ cao 2500 m thì máy bay phải bay một đoạn đường x dài khoảng bao nhiêu mét? (Kết quả làm tròn đến hàng đơn vị)",
      "answers": [
        "6 398",
        "0",
        "1",
        "2"
      ],
      "explain": "Theo đề, ta có BAC(^) = 23° và BC = 2500 (m). Vì tam giác ABC vuông tại B nên sinBAC(^) = BC/AC. Suy ra AC = (BC)/(sinBAC(^)) hay x = (2500)/(sin23°) ≈ 6398 (m). Do đó muốn đạt độ cao 2500 m thì máy bay phải bay một đoạn đường x dài 6398 mét.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Sơ đồ máy bay cất cánh",
        "params": {
          "tag": "Sơ đồ máy bay cất cánh",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><path d=\"M 70 180 L 290 180 L 290 80 Z\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"284\" y=\"174\" width=\"6\" height=\"6\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><path d=\"M 105 180 A 35 35 0 0 1 113.7 167\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"122\" y=\"178\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">23°</text><text x=\"175\" y=\"125\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-style=\"italic\">x</text><text x=\"295\" y=\"135\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">2500 m</text><rect x=\"200\" y=\"40\" width=\"100\" height=\"55\" rx=\"4\" fill=\"#bfdbfe\" stroke=\"#1d4ed8\" stroke-width=\"1\"/><text x=\"215\" y=\"73\" fill=\"#1e3a8a\" font-family=\"Arial, sans-serif\" font-size=\"12\" font-weight=\"bold\">Máy bay</text></svg>"
        }
      }
    },
    {
      "question": "Cho tam giác ABC có BC = 9cm, ABC(^) = 50° và ACB(^) = 35°. Gọi N là chân đường vuông góc hạ từ A xuống cạnh BC. Độ dài AN bằng bao nhiêu cm? (Kết quả làm tròn đến hàng phần trăm)",
      "answers": [
        "3,97",
        "4,07",
        "3,87",
        "4,17"
      ],
      "explain": "Tam giác ABC có AN là đường cao. Suy ra AN⊥BC tại N Vì tam giác ABN vuông tại N nên tanB = AN/BN. Suy ra BN = (AN)/(tanB). Tương tự, vì tam giác ACN vuông tại N nên tanC = AN/CN. Suy ra CN = (AN)/(tanC). Ta có BN + CN = BC = 9 hay (AN)/(tanB) + (AN)/(tanC) = 9 Tức là, AN((1)/(tan50°) + (1)/(tan35°)) = 9 Khi đó AN = 9:((1)/(tan50°) + (1)/(tan35°)) ≈ 3,97 (cm). Vậy độ dài AN khoảng 3,97 cm. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 11: Tỉ số lượng giác của góc nhọn Trắc nghiệm tổng hợp Toán 9 Chương 4 Trắc nghiệm Toán 9 Bài 13: Mở đầu về đường tròn Trắc nghiệm Toán 9 Bài 14: Cung và dây của một đường tròn Trắc nghiệm Toán 9 Bài 15: Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên Trắc nghiệm Toán 9 Bài 16: Vị trí tương đối của đường thẳng và đường tròn Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    },
    {
      "question": "Cho α là góc nhọn thỏa mãn tanα = 1/6. Khi đó cotα bằng",
      "answers": [
        "cotα = 6",
        "cotα = 1/6",
        "cotα = -1/6",
        "cotα = -6"
      ],
      "explain": "Theo định nghĩa tỉ số lượng giác trong tam giác vuông, ta có cotα = (1)/(tanα) = 1:1/6 = 1·6 = 6."
    }
  ],
  "12-4": [
    {
      "question": "Cho hình vẽ dưới đây. Hệ thức nào sau đây là đúng?",
      "answers": [
        "b = ctanB",
        "c = asinB",
        "b = atanC",
        "c = atanB"
      ],
      "explain": "Vì tam giác ABC vuông tại A nên: ⦁b = asinB = acosC = ctanB = ccotC; ⦁c = asinC = acosB = ctanB = ccotC.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Tam giác vuông ABC với các cạnh a b c",
        "params": {
          "tag": "Tam giác vuông ABC với các cạnh a b c",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><polygon points=\"50,40 50,170 320,170\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><polyline points=\"50,154 66,154 66,170\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"34\" y=\"50\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"20\" font-style=\"italic\" font-weight=\"bold\">B</text><text x=\"32\" y=\"182\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"20\" font-style=\"italic\" font-weight=\"bold\">A</text><text x=\"332\" y=\"180\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"20\" font-style=\"italic\" font-weight=\"bold\">C</text><text x=\"38\" y=\"112\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-style=\"italic\">c</text><text x=\"182\" y=\"194\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-style=\"italic\">b</text><text x=\"175\" y=\"102\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-style=\"italic\">a</text></svg>"
        }
      }
    },
    {
      "question": "Nếu tam giác MNP vuông tại M có NP = 7,sinP = 2/9 thì MN bằng",
      "answers": [
        "14/9",
        "9/14",
        "18/7",
        "63/2"
      ],
      "explain": "Vì tam giác MNP vuông tại M nên MN = NP.sinP = 7.2/9 = 14/9."
    },
    {
      "question": "Cho α,βlà số đo các góc nhọn của một tam giác vuông. Khẳng định nào sau đây là đúng?",
      "answers": [
        "tanα-cotβ = 0",
        "sinα-cosα = 0",
        "cosα-cosβ = 0",
        "tanα·cotβ = 1"
      ],
      "explain": "Do α,βlà số đo các góc nhọn của một tam giác vuông nên α + β = 90°. Khi đó sinα = cosβ,cosα = sinβ,tanα = cotβ,cotα = tanβvà tanα·cotα = 1. Do đó tanα-cotβ = tanα-tanα = 0. II. Thông hiểu"
    },
    {
      "question": "Cho tam giác ABC vuông tại A có AB = 6cm,AC = 8cm. Khẳng định nào sau đây sai?",
      "answers": [
        "cotB = AB/BC = 3/5",
        "sinC = AB/BC = 3/5",
        "cosC = AC/BC = 4/5",
        "tanB = AC/AB = 4/3"
      ],
      "explain": "Áp dụng định lí Pythagore cho tam giác ABC vuông tại A, ta được: BC² = AB² + AC² = 6² + 8² = 100. Suy ra AB = 10cm. Vì tam giác ABC vuông tại A nên: ⦁sinC = AB/BC = 6/10 = 3/5. ⦁cosC = AC/BC = 8/10 = 4/5. ⦁tanB = AC/AB = 8/6 = 4/3. ⦁cotB = AB/AC = 6/8 = 3/4."
    }
  ],
  "12-5": [
    {
      "question": "Cho góc nhọn αthỏa mãn 0 ° và biểu thức: A = tanα·tan(α + 10°)·tan(α + 20°)·tan(70°-α)·tan(80°-α)·tan(90°-α) Giá trị của biểu thức Alà",
      "answers": [
        "1",
        "0",
        "2",
        "3"
      ],
      "explain": "Với 0 °, ta có: 90°-(70°-α) = α + 20°;90°-(80°-α) = α + 10°. Do đó: A = tanα·tan(α + 10°)·tan(α + 20°)·tan(70°-α)·tan(80°-α)·tan(90°-α) = tanα·tan(α + 10°)·tan(α + 20°)·cot(α + 20°)·cot(α + 10°)·cotα = 1·1·1 = 1."
    },
    {
      "question": "Cho tam giác ABC vuông tại A có BC = 8cm,AC = 6cm.Kết quả nào sau đây là đúng?",
      "answers": [
        "tanC = 7/6",
        "tanC = (√7)/(6)",
        "tanC = (√7)/(3)",
        "tanC = (3√7)/(7)"
      ],
      "explain": "Xét tam giác ABC vuông tại A có: AB² + AC² = BC² (Định lí Pythagore) Suy ra AB² = BC²-AC² = 8²-6² = 28. Do đó AB = 2√7 (cm). Vì tam giác ABC vuông tại A nên tanC = AB/AC = (2√7)/(6) = (√7)/(3)."
    },
    {
      "question": "Cho tam giác ABC vuông tại A có AB = 5cm,cosB = 5/8.Kết quả nào sau đây là đúng?",
      "answers": [
        "BC = 4 cm; AC = (√39)/(2) cm",
        "BC = √39 cm; AC = 8 cm",
        "BC = 8 cm; AC = √39 cm",
        "BC = 16 cm; AC = √39 cm"
      ],
      "explain": "Xét tam giác ABC vuông tại A, có: ⦁cosB = AB/BC. Suy ra BC = (AB)/(cosB) = (5)/(5/8) = 8 (cm); ⦁BC² = AB² + AC² (theo định lí Pythagore) Suy ra AC² = BC²-AB² = 8²-5² = 39. Do đó AC = √39 (cm). III. Vận dụng"
    },
    {
      "question": "Cho tam giác ABC vuông tại A có AH là đường cao. Biết AB = 10 cm, BH = 5 cm. Tỉ số lượng giác cosC bằng",
      "answers": [
        "(√3)/(2)",
        "(√2)/(2)",
        "1/2",
        "√3"
      ],
      "explain": "Tam giác ABC vuông tại A có: B(^) + C(^) = 90°. Do đó hai góc B và C phụ nhau nên cosC = sinB. Tam giác ABC vuông tại A có AH là đường cao nên AH⊥BC tại H Xét tam giác ABH vuông tại Htheo định lí Pythagore, ta có: AB² = AH² + BH² Suy ra AH² = AB²-BH² = 10²-5² = 75.Do đó AH = √75 = 5√3(cm). Ta cócosC = sinB = AH/AB = (5√3)/(10) = (√3)/(2)."
    }
  ],
  "13-1": [
    {
      "question": "Tâm đối xứng của đường tròn là",
      "answers": [
        "Tâm của đường tròn",
        "Điểm bất kì bên trong đường tròn",
        "Điểm bất kì bên ngoài đường tròn",
        "Điểm bất kì trên đường tròn"
      ],
      "explain": "Tâm đối xứng của đường tròn là tâm của đường tròn đó."
    },
    {
      "question": "Khẳng định nào sau đây là đúng khi nói về trục đối xứng của đường tròn?",
      "answers": [
        "Đường tròn có vô số trục đối xứng",
        "Đường tròn không có trục đối xứng",
        "Đường tròn có duy nhất một trục đối xứng",
        "Đường tròn có hai trục đối xứng là hai đường thẳng đi qua tâm và vuông góc với nhau"
      ],
      "explain": "Đường tròn là hình có trục đối xứng. Mỗi đường thẳng đi qua tâm của đường tròn là một trục đối xứng của đường tròn. Do đó đường tròn có vô số trục đối xứng."
    },
    {
      "question": "Cho đường tròn (O;5cm) và một điểm K bất kì. Biết rằng Khẳng định nào sau đây đúng?",
      "answers": [
        "Điểm K nằm ngoài đường tròn (O;5cm)",
        "Điểm K nằm trong đường tròn (O;5cm)",
        "Điểm K nằm trên đường tròn (O;5cm)",
        "Điểm K thuộc đường tròn (O;5cm)"
      ],
      "explain": "Ta thấy đường tròn (O;5cm) có bán kính R = 5(cm). Vì 7(cm)>5(cm) nên OK>R. Do đó điểm K nằm ngoài đường tròn (O;5cm)"
    },
    {
      "question": "Hình tròn tâm O bán kính R là hình gồm các điểm",
      "answers": [
        "nằm trên và nằm trong đường tròn (O;R)",
        "nằm trên đường tròn (O;R)",
        "nằm trong đường tròn (O;R)",
        "nằm ngoài đường tròn (O;R)"
      ],
      "explain": "Hình tròn tâm O bán kính R là hình gồm các điểm nằm trên và nằm trong đường tròn (O;R)."
    },
    {
      "question": "Cho đường tròn (O;R)và một điểm G bất kì. Ta nói điểm G nằm trên đường tròn (O;R)nếu",
      "answers": [
        "OG = R",
        "OG>R",
        "O G",
        "OG ≠ R"
      ],
      "explain": "Cho đường tròn (O;R). Ta có điểm G nằm trên đường tròn (O;R) nếu OG = R. II. Thông hiểu"
    },
    {
      "question": "Cho tam giác ABC vuông tại A có BC = 12cm. Bán kính đường tròn đi qua ba đỉnh của tam giác đó bằng",
      "answers": [
        "5 cm",
        "4 cm",
        "6 cm",
        "8 cm"
      ],
      "explain": "Xét ΔABCvuông tại A, gọi O là trung điểm của cạnh huyền BC, khi đó ta có AO là đường trung tuyến ứng với cạnh huyền nên AO = BC/2 = BO = CO Do đó đường tròn (O) đường kính BC đi qua ba đỉnh của tam giác ABC vuông tại A. Vậy bán kính của đường tròn đó là BC/2 = 12/2 = 6(cm)."
    },
    {
      "question": "Cho hình chữ nhật ABCD có AC = 16cm.Biết rằng bốn điểm cùng thuộc một đường tròn. Gọi O là giao điểm của hai đường chéo AC và BD . Tâm và bán kính của đường tròn đó là",
      "answers": [
        "Tâm O bán kính R = 8cm",
        "Tâm D bán kính R = 16cm",
        "Tâm O bán kính R = 16cm",
        "Tâm O bán kính R = 4cm"
      ],
      "explain": "Ta có O là giao điểm của hai đường chéo AC và BD Suy ra O là trung điểm của AC và BD Do đó OA = OC và OB = OD. Mà AC = BD (do AC và BD là hai đường chéo của hình chữ nhật ). Suy ra OA = OC = OB = OD. Như vậy bốn điểm A,B,C,Dcùng thuộc đường tròn tâm O bán kính OA Vì O là trung điểm của AC nên OA = AC/2 = 16/2 = 8(cm). Vậy đường tròn cần tìm có tâm O bán kính R = OA = 8(cm)."
    },
    {
      "question": "Cho đường tròn (O;R).Đường thẳng d đi qua tâm Ocắt đường tròn (O) tại hai điểm A, C. Đường thẳng d^'(khác d) đi qua tâm O cắt đường tròn (O) tại hai điểm B,D. Khi đó tứ giác ABCDlà hình gì?",
      "answers": [
        "Hình chữ nhật",
        "Hình vuông",
        "Hình bình hành",
        "Hình thoi"
      ],
      "explain": "Vì đường thẳng d đi qua tâm O cắt đường tròn (O;R)tại hai điểm A,C nên OA = OC = R. Chứng minh tương tự, ta được OB = OD = R. Do đó tứ giác ABCDcó hai đường chéo AC và BD cắt nhau tại trung điểm O của mỗi đường nên là hình bình hành. Mà AC = BD = 2R nên tứ giác ABCDlà hình chữ nhật."
    },
    {
      "question": "Cho hình vuông ABCD cạnh a. Khẳng định nào sau đây đúng?",
      "answers": [
        "Đường tròn đi qua cả bốn đỉnh của hình vuông ABCD cạnh a có tâm là giao điểm của hai đường chéo AC, BD và bán kính R = (a√2)/(2)",
        "Đường tròn đi qua cả bốn đỉnh của hình vuông ABCD cạnh a có tâm là điểm A và bán kính R = a√2",
        "Đường tròn đi qua cả bốn đỉnh của hình vuông ABCD cạnh a có tâm là giao điểm của hai đường chéo AC, BD và bán kính R = a√2",
        "Đường tròn đi qua cả bốn đỉnh của hình vuông ABCD cạnh a có tâm là điểm AvAC = BDà bán kính R = (a√2)/(2)"
      ],
      "explain": "Gọi O là giao điểm của hai đường chéo AC và BD của hình vuông ABCD Suy ra O là trung điểm của AC và BD Do đó OA = OC và OB = OD. Mà AC = BD(do AC và BD là hai đường chéo của hình vuông ). Vì vậy OA = OC = OB = OD. Vậy bốn điểm A,B,C,D của hình vuông ABCD cùng thuộc đường tròn tâm O bán kính OA Ta có AB = BC = a (do ABCD là hình vuông cạnh a). Áp dụng định lí Pythagore cho tam giác ABC vuông tại B ta được: AC² = AB² + BC² = a² + a² = 2a². Suy ra AC = a√2. Do đó OA = AC/2 = (a√2)/(2). Vậy đường tròn đi qua cả bốn đỉnh của hình vuông ABCD cạnh a có tâm là giao điểm của hai đường chéo AC, BD và bán kính R = (a√2)/(2). III. Vận dụng"
    },
    {
      "question": "Cho tam giác ABC cân tại A có A(^) = 120°. Biết rằng các đỉnh của tam giác nằm trên đường tròn tâm O bán kính 4 cm.Khi đó diện tích tam giác ABC bằng",
      "answers": [
        "4√3cm²",
        "2√3cm²",
        "(√3)/(2)cm²",
        "(√3)/(4)cm²"
      ],
      "explain": "Kẻ AH⊥BC tại H Tam giác ABC cân tại A có AH là đường cao nên AHcũng là đường trung trực của đoạn BC Do đó B, C đối xứng với nhau qua AH Mà B,C ∈ (O), suy ra đường thẳng AH đi qua O Tam giác ABC cân tại A có AH là đường cao nên AHcũng là đường phân giác của tam giác ABC. Do đó OAC(^) = (BAC(^))/(2) = (120°)/(2) = 60°. Xét tam giác OAC cân tại O(do OC = OA = R = 4cm)có OAC(^) = 60°nên tam giác OAC đều. Do đó AC = OC = OA = R = 4cm. Xét ΔACH vuông tại H ta có: ⦁ AH = AC·cosOAC(^) = 4·cos60° = 2(cm); ⦁ CH = AC·sinOAC(^) = 4·sin60° = 2√3(cm). Vì H là trung điểm BC(do B, C đối xứng với nhau qua AH) nên BC = 2·HC = 2·2√3 = 4√3(cm). Vậy S_ΔABC = 1/2·AH·BC = 1/2·2·4√3 = 4√3(cm²)."
    },
    {
      "question": "Cho tam giác ABC cân tại A có BC = 12 cm, đường cao AH = 4 cm. Bán kính của đường tròn đi qua ba đỉnh của tam giác ABC bằng bao nhiêu?",
      "answers": [
        "6,5",
        "6,6",
        "6,4",
        "6,7"
      ],
      "explain": "Vì tam giác ABC cân tại A nên đường cao AH là đường trung trực của đoạn BC. Qua trung điểm M của AB kẻ đường trung trực của AB cắt AH tại O. Khi đó tâm đường tròn đi qua ba đỉnh của tam giác ABC. Bán kính đường tròn (O) là R = OA = OB. Tam giác OBH vuông tại H, ta có: BO² = BH² + OH² BO² = ((BC²)/(2)) + (OA-AH)² R² = 36 + (R - 4)² R² = 36 + R² - 8R + 16 8R = 52 R = 6,5 (cm)."
    },
    {
      "question": "Cho hình chứ nhật ABCD có AD = 18 cm và CD = 12 cm. Biết rằng bốn điểm A, B, C, D cùng thuộc một đường tròn. Tính bán kính của đường tròn đó. (Kết quả làm tròn đến hàng phần mười)",
      "answers": [
        "10,8",
        "10,9",
        "10,7",
        "11,0"
      ],
      "explain": "Gọi O là giao điểm của hai đường chéo AC và BD. Ta có: OA = OB = OC = OD (Tính chất đường chéo của hình chữ nhật) Do đó, bốn điểm A, B, C, D cùng thuộc một đường tròn tâm O bán kính OA. Xét tam giác ADC vuông tại D, áp dụng định lí Pythagore, ta có: AC² = AD² + CD² = 18² + 12² Suy ra AC = √(18² + 12²) = 6√13 (cm) Vậy bán kính đường tròn (O) đi qua bốn điểm A, B, C, D là (6√13)/(2) = 3√13 ≈ 10,8 (cm). TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm tổng hợp Toán 9 Chương 4 Trắc nghiệm Toán 9 Bài 14: Cung và dây của một đường tròn Trắc nghiệm Toán 9 Bài 15: Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên Trắc nghiệm Toán 9 Bài 16: Vị trí tương đối của đường thẳng và đường tròn Trắc nghiệm Toán 9 Bài 17: Vị trí tương đối của hai đường tròn Trắc nghiệm tổng hợp Toán 9 Chương 5 Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "14-1": [
    {
      "question": "Cho đường tròn (O) đường kính AB và dây CD không đi qua tâm. Khẳng định nào sau đây là đúng?",
      "answers": [
        "AB>CD",
        "A B",
        "AB = CD",
        "AB ≥ CD"
      ],
      "explain": "Ta có trong một đường tròn, đường kính là dây cung lớn nhất. Trong đường tròn (O) đường kính AB và dây CD không đi qua tâm nên AB>CD."
    },
    {
      "question": "Khẳng định nào sau đây là sai?",
      "answers": [
        "Khi dây AB không là đường kính của đường tròn (O;R) thì AB ≤ 2R",
        "Đoạn thẳng nối hai điểm tuỳ ý của một đường tròn gọi là một dây cung của đường tròn",
        "Khi dây AB là đường kính của đường tròn tâm O bán kính R ta có AB = AO + OB = 2R",
        "Mỗi dây đi qua tâm là một đường kính của đường tròn"
      ],
      "explain": "⦁ Các ⦁ Ta thấy đường kính của đường tròn bán kính R có độ dài bằng 2R Vì dây AB không là đường kính của đường tròn (O;R) nên độ dài dây AB luôn nhỏ hơn đường kính của đường tròn (O;R) Tức là, AB ≤ 2R."
    },
    {
      "question": "Góc ở tâm là góc",
      "answers": [
        "có đỉnh trùng với tâm đường tròn",
        "có hai cạnh là hai đường kính của đường tròn",
        "có đỉnh nằm trên đường tròn",
        "có đỉnh nằm trên bán kính của đường tròn"
      ],
      "explain": "Góc ở tâm là góc có đỉnh trùng với tâm của đường tròn."
    },
    {
      "question": "Trong một đường tròn, số đo cung nhỏ bằng",
      "answers": [
        "số đo của góc ở tâm chắn cung đó",
        "số đo của nửa đường tròn",
        "nửa số đo của góc ở tâm chắn cung lớn",
        "hai lần số đo của góc ở tâm chắn cung lớn"
      ],
      "explain": "Trong một đường tròn, số đo cung nhỏ bằng số đo của góc ở tâm chắn cung đó."
    }
  ],
  "14-2": [
    {
      "question": "Trong một đường tròn, số đo cung lớn bằng",
      "answers": [
        "hiệu giữa 360° và số đo của cung nhỏ (có chung hai mút với cung lớn)",
        "số đo cung nhỏ",
        "số đo của nửa đường tròn",
        "tổng giữa 360° và số đo của cung nhỏ (có chung hai mút với cung lớn)"
      ],
      "explain": "Trong một đường tròn, số đo cung lớn bằng hiệu giữa 360° và số đo của cung nhỏ có chung hai mút. II. Thông hiểu"
    },
    {
      "question": "Cho đường tròn (O) đi qua hai điểm A, B . Biết AOB(^) = 100° thì số đo của cung lớn là",
      "answers": [
        "260°",
        "50°",
        "80°",
        "100°"
      ],
      "explain": "Ta có số đo cung lớn AB là 360°-AOB(^) = 360°-100° = 260°."
    },
    {
      "question": "Cho đường tròn (O) có bán kính R = 5cm. Khoảng cách từ tâm đến dây AB là 3cm. Độ dài dây AB bằng",
      "answers": [
        "8 cm",
        "4 cm",
        "6 cm",
        "12 cm"
      ],
      "explain": "Kẻ OH⊥AB tại H Vì khoảng cách từ tâm đến dây AB là 3 cm nên ta có Áp dụng định lí Pythagore cho tam giác OHB vuông tại H ta được: OH² + HB² = OB². Suy ra HB² = OB²-OH² = R²-OH² = 5²-3² = 16. Do đó HB = 4(cm). Tam giác OAB cân tại O (do OA = OB = R ) có OH là đường cao nên cũng là đường trung tuyến của tam giác. Do đó H là trung điểm AB Suy ra AB = 2·HB = 2·4 = 8(cm)."
    },
    {
      "question": "Cho đường tròn (O;R)và dây cung MN = R√3. Kẻ OI⊥MN tại I. Số đo cung nhỏ MNbằng",
      "answers": [
        "120°",
        "90°",
        "145°",
        "150°"
      ],
      "explain": "Tam giác OMN cân tại O (do OM = ON = R ) có OI là đường cao nên OI cũng là đường trung tuyến.Do đó I là trung điểm MN. Vì vậy IN = MN/2 = (R√3)/(2). Vì tam giác OIN vuông tại I nên sinION(^) = IN/ON = ((R√3)/(2))/(R) = (√3)/(2). Suy ra ION(^) = 60°. Tam giác OMN cân tại O (do OM = ON = R ) có OI là đường cao nên OI cũng là đường phân giác của tam giác. Do đó MON(^) = 2·ION(^) = 2·60° = 120°. Vì vậy sđMN(⏜) = MON(^) = 120°."
    }
  ],
  "14-3": [
    {
      "question": "Cho tam giác ABC cân tại A. Vẽ đường tròn tâm O đường kính BC Đường tròn (O) cắt AB,AC lần lượt tại I,K. Biết BAC(^) = 40°.Số đo của cung nhỏ IK bằng",
      "answers": [
        "100°",
        "30°",
        "40°",
        "60°"
      ],
      "explain": "Vì tam giác ABC cân tại A nên ABC(^) = ACB(^). Tam giác ABC có: BAC(^) + ABC(^) + ACB(^) = 180°(định lí tổng ba góc của một tam giác) Suy ra 2ACB(^) = 180°-BAC(^) = 180°-40° = 140°. Do đó ACB(^) = 70°.Vì vậy ABC(^) = ACB(^) = 70°. Vì tam giác OBI cân tại O (do OI = OB ) nên IBO(^) = BIO(^) = 70°. Tam giác OBI có: BOI(^) + IBO(^) + BIO(^) = 180°(định lí tổng ba góc của một tam giác) Suy ra BOI(^) = 180°-(IBO(^) + BIO(^)) = 180°-(70° + 70°) = 40°. Thực hiện tương tự, ta thu được COK(^) = 40°. Đường tròn (O) có BC là đường kính hay ba điểm B, O, C thằng hàng, đo đó BOC(^) = 180°nên BOI(^) + IOK(^) + COK(^) = 180° Suy ra IOK(^) = 180°-(BOI(^) + COK(^)) = 180°-(40° + 40°) = 100°. Vậy sđIK(⏜) = IOK(^) = 100°. III. Vận dụng"
    },
    {
      "question": "Cho đường tròn (O;R) có hai dây AB,CD vuông góc với nhau tại M. Giả sử AB = 16cm,CD = 12cm,MC = 2cm.Kẻ OH⊥AB tại H, OK⊥CD tại K. Khi đó diện tích tứ giác OHMK bằng",
      "answers": [
        "8√11cm²",
        "2 + √11cm²",
        "4 + 2√11cm²",
        "4√11cm²"
      ],
      "explain": "Tam giác OAB cân tại O (do OA = OB = R) có OH là đường cao nên OH cũng là đường trung tuyến của tam giác. Do đó H là trung điểm AB. Vì vậy HA = HB = AB/2 = 16/2 = 8(cm). Chứng minh tương tự, ta được KC = KD = CD/2 = 12/2 = 6(cm). Ta có KC = KM + MC. Suy ra KM = KC-MC = 6-2 = 4(cm). Tứ giác OHMK có: OKM(^) = KMH(^) = OHM(^) = 90° nên tứ giác OHMK là hình chữ nhật. Do đó OH = KM = 4(cm). Áp dụng định lí Pythagore cho tam giác OHB vuông tại H ta được: OB² = OH² + HB² = 4² + 8² = 80. Suy ra R = OB = 4√5(cm). Áp dụng định lí Pythagore cho tam giác OKD vuông tại K ta được: OD² = OK² + KD². Suy ra OK² = OD²-KD² = R²-KD² = (4√5)²-6² = 44 Do đó OK = 2√11(cm). Vậy diện tích hình chữ nhật OHMK là: S = KM·OK = 4·2√11 = 8√11(cm²)."
    },
    {
      "question": "Cho tam giác ABC cân tại A. Vẽ đường tròn tâm O đường kính BC. Đường tròn (O) cắt AB, AC lần lượt tại I, K. Biết BAC(^) = 40°.Số đo của cung nhỏ IK bằng bao nhiêu độ?",
      "answers": [
        "100",
        "101",
        "99",
        "102"
      ],
      "explain": "Vì tam giác ABC cân tại A nên ABC(^) = ACB(^). Tam giác ABC, có: BAC(^) + ABC(^) + ACB(^) = 180°(định lí tổng ba góc của một tam giác) Suy ra 2ACB(^) = 180°-BAC(^) = 180°-40° = 140°. Do đó ACB(^) = 70°.Vì vậy ABC(^) = ACB(^) = 70°. Vì tam giác OBI cân tại O (do OI = OB) nên IBO(^) = BIO(^) = 70°. Tam giác OBI, có: BOI(^) + IBO(^) + BIO(^) = 180°(định lí tổng ba góc của một tam giác) Suy ra BOI(^) = 180°-(IBO(^) + BIO(^)) = 180°-(70° + 70°) = 40°. Thực hiện tương tự, ta thu được COK(^) = 40°. Đường tròn (O) có BC là đường kính hay ba điểm B, O, C thằng hàng, đo dó BOC(^) = 180°nênBOI(^) + IOK(^) + COK(^) = 180° Suy ra IOK(^) = 180°-(BOI(^) + COK(^)) = 180°-(40° + 40°) = 100° Vậy sđIK(⏜) = IOK(^) = 100°."
    },
    {
      "question": "Cho đường tròn (O;R) có hai dây AB, CD vuông góc với nhau tại M. Giả sử AB = 16 cm, CD = 12 cm, MC = 2 cm. Kẻ OH⊥ABtại H, OK⊥CD tại K. Khi đó diện tích tứ giác OHMK bằng bao nhiêu? (Đơn vị: cm², kết quả làm tròn đến hàng phần mưới)",
      "answers": [
        "26,5",
        "26,6",
        "26,4",
        "26,7"
      ],
      "explain": "Tam giác OAB cân tại O (do OA = OB = R) có OH là đường cao nên OH cũng là đường trung tuyến của tam giác. Do đó H là trung điểm AB. Vì vậy HA = HB = AB/2 = 16/2 =8 (cm). Chứng minh tương tự, ta được KC = KD = CD/2 = 12/2 = 6(cm). Ta có KC = KM + MC. Suy ra KM = KC - MC = 6 - 2 = 4 (cm). Tứ giác OHMK có: OKM(^) = KMH(^) = OHM(^) = 90° nên tứ giác OHMK là hình chữ nhật. Do đó OH = KM = 4 (cm). Áp dụng định lí Pythagore cho tam giác OHB vuông tại H, ta được: OB² = OH² + HB² = 4² + 8² = 80. Suy ra R = OB = 4√5 (cm). Áp dụng định lí Pythagore cho tam giác OKD vuông tại K, ta được: OD² = OK² + KD². Suy ra OK² = OD² - KD² = R²- KD² = (4√5)²-6² = 44 Do đó OK = 2√11 (cm). Vậy diện tích hình chữ nhật OHMK là: S = KM.OK = 4.2√11 = 8√11 ≈ 26,5 (cm²). TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 13: Mở đầu về đường tròn Trắc nghiệm Toán 9 Bài 15: Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên Trắc nghiệm Toán 9 Bài 16: Vị trí tương đối của đường thẳng và đường tròn Trắc nghiệm Toán 9 Bài 17: Vị trí tương đối của hai đường tròn Trắc nghiệm tổng hợp Toán 9 Chương 5 Trắc nghiệm Toán 9 Bài 18: Hàm số y = ax² (a ≠ 0) Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "15-1": [
    {
      "question": "Chu vi đường tròn có bán kính R = 9 là",
      "answers": [
        "18π",
        "9π",
        "27π",
        "12π"
      ],
      "explain": "Chu vi đường tròn có bán kính R = 9 là: C = 2πR = 2π·9 = 18π. Vậy chu vi đường tròn có bán kính R = 9 là 18π."
    },
    {
      "question": "Công thức tính diện tích hình vành khuyên tạo bởi hai đường tròn đồng tâm có bán kính R và r (với R>r) là",
      "answers": [
        "S_v = π(R²-r²)",
        "S_v = πR²-r²",
        "S_v = π(R-r)²",
        "S_v = π(r²-R²)"
      ],
      "explain": "Công thức tính diện tích hình vành khuyên tạo bởi hai đường tròn đồng tâm có bán kính R và r (với R>r) là: S_v = π(R²-r²)."
    },
    {
      "question": "Tỉ số giữa độ dài cung n° và chu vi đường tròn (cùng bán kính) luôn bằng",
      "answers": [
        "(n)/(360)",
        "1/n",
        "1/2",
        "(n)/(180)"
      ],
      "explain": "Tỉ số giữa độ dài cung n° và chu vi đường tròn (cùng bán kính) luôn bằng (n)/(360). Nghĩa là, l/C = (n)/(360)."
    },
    {
      "question": "Phần hình tròn giới hạn bởi một cung tròn và hai bán kính đi qua hai đầu mút của cung tròn đó được gọi là",
      "answers": [
        "Hình quạt tròn",
        "Hình vành khuyên",
        "Hình vành khăn",
        "Hình viên phân"
      ],
      "explain": "Hình quạt tròn là phần hình tròn giới hạn bởi một cung tròn và hai bán kính đi qua hai đầu mút của cung tròn đó."
    }
  ],
  "15-2": [
    {
      "question": "Độ dài cung 30° của một đường tròn có bán kính 4 dm là",
      "answers": [
        "2π/3dm",
        "4π/3dm",
        "π/3dm",
        "π/6dm"
      ],
      "explain": "Độ dài cung tròn cần tìm là: l = (n)/(180)πR = (30)/(180)π·4 = 2π/3(dm). Vậy độ dài cung tròn cần tìm bằng 2π/3dm. II. Thông hiểu"
    },
    {
      "question": "Số đo n° của cung tròn có độ dài 30,8 cm trên đường tròn có bán kính 22 cm (lấy π ≈ 3,14 và làm tròn đến độ)là",
      "answers": [
        "80°",
        "85°",
        "65°",
        "70°"
      ],
      "explain": "Ta có l = (n)/(180)πR. Suy ra n = l/πR·180 ≈ (30,8)/(3,14·22)·180 ≈ 80°."
    },
    {
      "question": "Cho tam giác ABC vuông tại A cạnh AB = 5cm,B(^) = 60°. Đường tròn tâm I đường kính AB cắt BC ở D. Khẳng định nào sau đây là sai?",
      "answers": [
        "Độ dài cung nhỏ BD của đường tròn (I) là π/6cm",
        "AD⊥BC",
        "D thuộc đường tròn đường kính AC",
        "Số đo của cung nhỏ BD là 60°"
      ],
      "explain": "Vì IB = ID(cùng bằng bán kính của đường tròn (I) đường kính AB ) nên tam giác IBD cân tại I. Mà IBD(^) = 60°,do đó tam giác IBD đều. Suy ra BID(^) = 60°,nên sđBD(⏜) = BID(^) = 60°. Bán kính đường tròn (I) là: R = AB/2 = 5/2(cm). Độ dài cung nhỏ BD của đường tròn (I) là: l = (n)/(180)πR = (60)/(180)π·5/2 = 5π/6(cm). Vì,"
    },
    {
      "question": "Cho đường tròn (O;10cm) đường kính AB. Điểm M ∈ (O) sao cho BAM(^) = 45°. Diện tích hình quạt AOM bằng",
      "answers": [
        "25πcm²",
        "25/2πcm²",
        "5πcm²",
        "50πcm²"
      ],
      "explain": "Vì OA = OM = 10(cm) nên tam giác OAM cân tại O. Mà BAM(^) = 45°, suy ra tam giác OAM vuông cân tại O. Do đó số đo cung nhỏ AM là: sđAM(⏜) = AOM(^) = 90°. Diện tích hình quạt AOM là: S = (n)/(360)πR² = (90)/(360)π·10² = 25π(cm²). Vậy diện tích hình quạt AOM bằng 25πcm²."
    }
  ],
  "15-3": [
    {
      "question": "Cho đường tròn (O) đường kính AB = 2√2cm. Điểm C ∈ (O)sao cho ABC(^) = 30°. Diện tích hình quạt BAC bằng",
      "answers": [
        "4/3πcm²",
        "(4√2)/(3)πcm²",
        "(2√2)/(3)πcm²",
        "8/3πcm²"
      ],
      "explain": "Ta có OB = OC nên tam giác OBC cân tại O. Suy ra OCB(^) = OBC(^) = 30°. Tam giác OBC có: BOC(^) + OCB(^) + OBC(^) = 180° (định lí tổng ba góc của một tam giác) Suy ra BOC(^) = 180°-(OCB(^) + OBC(^)) = 180°-(30° + 30°) = 120°. Do đó sđBAC(⏜) = 360°-sđBC(⏜) = 360°-BOC(^) = 360°-120° = 240°. Bán kính đường tròn (O) là: R = AB/2 = (2√2)/(2) = √2(cm). Diện tích hình quạt BAC là: S_q = (n)/(360)·πR² = (240)/(360)·π·(√2)² = 4π/3(cm²). Vậy diện tích hình quạt BAC bằng 4/3πcm². III. Vận dụng"
    },
    {
      "question": "Cho sân cỏ như hình vẽ, biết rằng OB = 10m, góc AOB = 80°. Độ dài đoạn hàng rào quanh sân từ A đến B của sân cỏ (làm tròn kết quả đến hàng phần trăm) là",
      "answers": [
        "13,96 m",
        "488,69 m",
        "69,81 m",
        "6,98 m"
      ],
      "explain": "Độ dài đoạn hàng rào từ A đến B của sân cỏ là: l = (n)/(180)πR = (80)/(180)π·10 = (40π)/(9) ≈ 13,96(m). Do đó độ dài đoạn hàng rào từ đến của sân cỏ bằng khoảng",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Hình tròn có góc ở tâm 80 độ",
        "params": {
          "tag": "Hình tròn có góc ở tâm 80 độ",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g transform=\"translate(180, 110)\"><path d=\"M 0 0 L 80.38 67.29 A 105 105 0 1 1 80.38 -67.29 Z\" fill=\"#c8f7c5\" stroke=\"#2d3748\" stroke-width=\"2\"/><path d=\"M 0 0 L 80.38 -67.29\" stroke=\"#2d3748\" stroke-width=\"2\"/><path d=\"M 0 0 L 80.38 67.29\" stroke=\"#2d3748\" stroke-width=\"2\"/><path d=\"M 26 0 A 26 26 0 0 1 21.73 14.28\" fill=\"none\" stroke=\"#2d3748\" stroke-width=\"1.5\"/><circle cx=\"0\" cy=\"0\" r=\"3\" fill=\"#2d3748\"/><text x=\"-20\" y=\"5\" fill=\"#2d3748\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"bold\">O</text><text x=\"100\" y=\"75\" fill=\"#2d3748\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"bold\">A</text><text x=\"100\" y=\"-60\" fill=\"#2d3748\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"bold\">B</text><text x=\"32\" y=\"15\" fill=\"#2d3748\" font-family=\"Arial, sans-serif\" font-size=\"13\">80°</text><text x=\"20\" y=\"-30\" fill=\"#2d3748\" font-family=\"Arial, sans-serif\" font-size=\"13\">10 m</text></g></svg>"
        }
      }
    },
    {
      "question": "Cho hình vành khuyên giới hạn bởi hai đường tròn (O;R) và (O;r) biết rằng r = 7 cm và R gấp 3 lần r. Diện tích của hình vành khuyên đó bằng bao nhiêu? (Lấy π = 3,14, kết quả làm tròn đến hàng đơn vị)",
      "answers": [
        "1231",
        "1232",
        "1230",
        "1233"
      ],
      "explain": "Bán kính R = 3r = 3.7 = 21 (cm). Diện tích của hình vành khuyên đó là:S_v = π(R²-r²) = π(21²-7²) = 392π ≈ 1231 (cm²)."
    },
    {
      "question": "Cho đường tròn (O;2cm) và một điểm H bất kì. Nếu O H",
      "answers": [
        "điểm H nằm trong đường tròn (O;2cm)",
        "điểm H nằm ngoài đường tròn (O;2cm)",
        "điểm H nằm trên đường tròn (O;2cm)",
        "điểm H trùng tâm của đường tròn (O;2cm)"
      ],
      "explain": "Do O H nên điểm H nằm trong đường tròn (O;2cm)"
    }
  ],
  "15-4": [
    {
      "question": "“Trong các dây của một đường tròn, đường kính là dây có độ dài …”. Cụm từ thích hợp điền vào chỗ trống là",
      "answers": [
        "lớn nhất",
        "nhỏ nhất",
        "bằng 100 cm",
        "bằng tổng hai dây bất kì"
      ],
      "explain": "Ta có trong một đường tròn, đường kính là dây cung lớn nhất. Vì vậy ta điền như sau: “Trong các dây của một đường tròn, đường kính là dây có độ dài lớn nhất”."
    },
    {
      "question": "Cho hai đường tròn đồng tâm (O;2cm) và (O;3cm). Diện tích hình vành khuyên được giới hạn bởi hai đường tròn đó là",
      "answers": [
        "5πcm²",
        "3πcm²",
        "1,5πcm²",
        "2πcm²"
      ],
      "explain": "Diện tích hình vành khuyên giới hạn bởi hai đường tròn đồng tâm (O;2cm) và (O;3cm)là: S_v = π(R²-r²) = π(3²-2²) = 5π(cm²).",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Hình vành khuyên đồng tâm O",
        "params": {
          "tag": "Hình vành khuyên đồng tâm O",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><circle cx=\"180\" cy=\"110\" r=\"90\" fill=\"#ffe600\" stroke=\"#000000\" stroke-width=\"2\"/><circle cx=\"180\" cy=\"110\" r=\"60\" fill=\"#ffffff\" stroke=\"#000000\" stroke-width=\"2\"/><circle cx=\"180\" cy=\"110\" r=\"2.5\" fill=\"#000000\"/><text x=\"177\" y=\"130\" fill=\"#000000\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-style=\"italic\">O</text></svg>"
        }
      }
    },
    {
      "question": "Nếu đường thẳng dlà tiếp tuyến của đường tròn (O) tại A thì",
      "answers": [
        "d⊥OA tại A",
        "d≡OA",
        "d⊥OA tại O",
        "d//OA"
      ],
      "explain": "Ta có đường thẳng dlà tiếp tuyến của đường tròn (O) tại Anên d⊥OA tại A với A là tiếp điểm."
    },
    {
      "question": "Cho đường tròn (O;OA) và đường tròn (O^') đường kính OA. Vị trí tương đối của hai đường tròn (O) và (O^') là",
      "answers": [
        "Tiếp xúc trong",
        "Tiếp xúc ngoài",
        "Nằm ngoài nhau",
        "Cắt nhau"
      ],
      "explain": "Vì đường tròn (O^') có đường kính OA nên O^' là trung điểm OA. Do đó OO^' = O^'A = OA/2. Đặt R = OA và R^' = O^'A = OA/2.Suy ra R>R^'. Ta có OA-OA/2 = OA/2. Suy ra R-R^' = OO^',với R>R^'. Khi đó hai đường tròn (O;OA) và (O^';OA/2) tiếp xúc trong. II. Thông hiểu"
    }
  ],
  "16-1": [
    {
      "question": "Đường thẳng và đường tròn có nhiều nhất bao nhiêu điểm chung?",
      "answers": [
        "2",
        "1",
        "3",
        "4"
      ],
      "explain": "Đường thẳng và đường tròn có nhiều nhất 2 điểm chung."
    },
    {
      "question": "Nếu đường thẳng và đường tròn có duy nhất một điểm chung thì",
      "answers": [
        "Đường thẳng tiếp xúc với đường tròn",
        "Đường thẳng cắt đường tròn",
        "Đường thẳng và đường tròn không giao nhau",
        "Đáp án khác"
      ],
      "explain": "Đường thẳng và đường tròn gọi là tiếp xúc với nhau nếu chúng có duy nhất một điểm chung."
    },
    {
      "question": "Cho đường tròn (O) và đường thẳng a. Kẻ OH⊥a tại điểm H biết OH>R. Khi đó, đường thẳng a và đường tròn (O) có vị trí tương đối là",
      "answers": [
        "Không cắt nhau",
        "Tiếp xúc với nhau",
        "Cắt nhau",
        "Đáp án khác"
      ],
      "explain": "Vì OH>R nên đường thẳng a và đường tròn (O) không cắt nhau."
    },
    {
      "question": "Cho đường tròn a và đường tròn (O). Kẻ OH⊥a tại điểm H , biết O H a và đường tròn (O)",
      "answers": [
        "Cắt nhau",
        "Tiếp xúc với nhau",
        "Không cắt nhau",
        "Đáp án khác"
      ],
      "explain": "Vì O H a và đường tròn (O) cắt nhau."
    }
  ],
  "16-2": [
    {
      "question": "Cho hai tiếp tuyến của một đường tròn cắt nhau tại một điểm. Khẳng định nào sau đây là đúng?",
      "answers": [
        "Khoảng cách từ điểm đó đến hai tiếp điểm bằng nhau",
        "Tia nối từ điểm đó tới tâm là tia phân giác của góc tạo bởi hai bán kính",
        "Tia nối từ tâm tới điểm đó là tia phân giác của góc tạo bởi hai tiếp tuyến",
        "Cả A, B, C đều đúng"
      ],
      "explain": "Nếu hai tiếp tuyến của đường tròn cắt nhau tại một điểm thì: – Điểm đó cách đều hai tiếp điểm. – Tia kẻ từ điểm đó đi qua tâm là tia phân giác của góc tạo bởi hai tiếp tuyến. – Tia kẻ từ tâm đi qua điểm đó là tia phân giác của góc tạo bởi hai bán kính đi qua tiếp điểm. II. Thông hiểu"
    },
    {
      "question": "Cho a và b là hai đường thẳng song song và cách nhau một khoảng bằng 3 cm. Lấy điểm I trên a và vẽ đường tròn (I;3,5cm). Khi đó đường tròn (I) với đường thẳng b",
      "answers": [
        "cắt nhau",
        "tiếp xúc nhau",
        "không giao nhau",
        "không xác định được vị trí tương đối"
      ],
      "explain": "Kẻ IH⊥b tại H Vì a và b là hai đường thẳng song song và cách nhau một khoảng bằng 3 cm và I ∈ a nên khoảng cách từ tâm I đến đường thẳng b là IH = 3(cm). Do I H = 3 cm b cắt nhau."
    },
    {
      "question": "Cho a và b là hai đường thẳng song song và cách nhau một khoảng bằng 2,5 cm. Lấy điểm I trên a và vẽ đường tròn (I;2,5cm). Khi đó đường tròn (I) với đường thẳng b",
      "answers": [
        "tiếp xúc nhau",
        "cắt nhau",
        "không giao nhau",
        "không xác định được vị trí tương đối"
      ],
      "explain": "Kẻ IH⊥b tại H Vì a và b là hai đường thẳng song song và cách nhau một khoảng bằng 2,5 cm và I ∈ a nên khoảng cách từ tâm I đến đường thẳng b là IH = 2,5(cm). Do IH = R = 2,5(cm) nên đường tròn (I) với đường thẳng b tiếp xúc nhau tại tiếp điểm H."
    },
    {
      "question": "Cho đường tròn tâm O bán kính 4 cm và một điểm A cách O là 7 cm. Kẻ tiếp tuyến AB với đường tròn (điểm B là tiếp điểm). Khi đó độ dài AB là",
      "answers": [
        "AB = √33cm",
        "AB = 3cm",
        "AB = √65cm",
        "AB = 33cm"
      ],
      "explain": "Vì là tiếp tuyến của đường tròn (O),với B là tiếp điểm nên AB⊥OB tại B. Áp dụng định lí Pythagore cho tam giác OAB vuông tại B, ta được: OA² = OB² + AB². Suy ra AB² = OA²-OB² = 7²-4² = 33. Do đó AB = √33(cm)."
    }
  ],
  "16-3": [
    {
      "question": "Hai tiếp tuyến tại B và C của đường tròn (O) cắt nhau tại A. Biết OB = 3cm,OA = 5cm. Khẳng định nào sau đây là sai?",
      "answers": [
        "tanCOA(^) = 3/4",
        "AC = AB = 4cm",
        "BAO(^) = CAO(^)",
        "sinOAB(^) = 3/5"
      ],
      "explain": "Vì AB,AC là tiếp tuyến của đường tròn (O) lần lượt tại B nên AB⊥OB. Xét ΔOAB vuông tại B ta có: OA² = AB² + OB²(định lí Pythagore) Suy ra AB² = OA²-OB² = 5²-3² = 16. Do đó AB = 4cm. Trong ΔOAB vuông tại B ta cũng có: sinOAB(^) = OB/OA = 3/5. Xét ΔOAC vuông tại C ta cũng có: tanCOA(^) = AC/OC = 4/3. Hai tiếp tuyến B và C của đường tròn (O) cắt nhau tại A nên: ⦁ AC = AB = 4cm; ⦁ AO là tia phân giác của BAC(^) nên BAO(^) = CAO(^). Như vậy, III. Vận dụng"
    },
    {
      "question": "Cho đường tròn (O;R) và điểm A nằm ngoài (O). Từ A kẻ hai tiếp tuyến AB, AC với đường tròn (O) (hai điểm B, C là các tiếp điểm). Gọi H là giao điểm của OA và BC. Lấy D đối xứng với B qua O. Gọi E là giao điểm của đoạn thẳng AD với đường tròn (O) (điểm Ekhác điểm D) . Tỉ số DE/BEbằng",
      "answers": [
        "BD/BA",
        "HE/AD",
        "AH/BA",
        "BA/BC"
      ],
      "explain": "Ta có D đối xứng với B qua O. Suy ra O là trung điểm BD. Do đó BD là đường kính của đường tròn (O) Tam giác BED có EO là đường trung tuyến và EO = BD/2nên tam giác BEDvuông tại E Ta có AB là tiếp tuyến của đường tròn (O) tại B nên AB⊥BD. Xét ΔBED và ΔABD, có: BED(^) = ABD(^) = 90° và BDE(^) là góc chung. Do đó ΔBED∽ΔABD (g.g) Suy ra DE/DB = BE/AB hay DE/BE = DB/AB."
    },
    {
      "question": "Cho đường tròn (O; 5 cm) và một điểm A nằm ngoài (O). Qua A, kẻ đường thẳng cắt đường tròn (O) tại hai điểm B và C (điểm B nằm giữa hai điểm A và C) sao cho AB = BC. Vẽ đường kính CD của đường tròn (O). Khi đó độ dài đoạn AD bằng bao nhiêu cm?",
      "answers": [
        "10",
        "11",
        "9",
        "12"
      ],
      "explain": "Đường tròn (O) có CD là đường kính nên tâm O là trung điểm CD hay OC = OD = CD/2 = BO. Xét tam giác BCD có BO là đường trung tuyến ứng với cạnh CD và BO = CD/2 nên tam giác BCD vuông tại B. Do đó BD⊥ACtại B. Vì AB = BC nên B là trung điểm AC. Tam giác ACD có DB vừa là đường cao, vừa là đường trung tuyến, suy ra tam giác ACD cân tại D. Do đó AD = CD = 2OD = 2.5 = 10 (cm)."
    },
    {
      "question": "Cho đường tròn (O) có dây AB khác đường kính. Qua O kẻ đường vuông góc với AB, cắt tiếp tuyến tại A của (O) ở C. Biết rằng bán kính của (O) bằng 15 cm và dây AB = 24 cm. Tính độ dài đoạn thẳng OC. (Đơn vị: cm)",
      "answers": [
        "25",
        "26",
        "24",
        "27"
      ],
      "explain": "Gọi I là giao điểm của AB và OC. Suy ra AB⊥OI. Có OA = OB nên tam giác OAB cân tại O. Từ đây, suy ra I là trung điểm của AB. Do đó, AI = IB = AB/2= 12 cm. Áp dụng định lí Pythagore vào tam giác vuông AOI, được: OI = √(OA²-AI²) = √(15²-12²) = 9 (cm). Xét ΔAOC và ΔIOA có: AOC(^) = IOA(^); OAC(^) = OIA(^) = 90° Suy ra ΔAOC ᔕ ΔIOA (g.g) Suy ra OA/OI = OC/OA, do đó OC = (OA²)/(OI) = (15²)/(9) = 25 (cm). TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 15: Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên Trắc nghiệm Toán 9 Bài 17: Vị trí tương đối của hai đường tròn Trắc nghiệm tổng hợp Toán 9 Chương 5 Trắc nghiệm Toán 9 Bài 18: Hàm số y = ax² (a ≠ 0) Trắc nghiệm Toán 9 Bài 19: Phương trình bậc hai một ẩn Trắc nghiệm Toán 9 Bài 20: Định lí Viète và ứng dụng Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "17-1": [
    {
      "question": "Nếu hai đường tròn phân biệt tiếp xúc nhau thì số điểm chung của hai đường tròn là",
      "answers": [
        "1",
        "2",
        "3",
        "4"
      ],
      "explain": "Nếu hai đường tròn có duy nhất một điểm chung thì ta nói đó là hai đường tròn tiếp xúc nhau."
    },
    {
      "question": "Cho hai đường tròn (O;R) và (O^';r) với R>r cắt nhau tại hai điểm phân biệt và OO^' = d.Chọn khẳng định đúng?",
      "answers": [
        "R − r",
        "d>R + r",
        "d = R-r",
        "d"
      ],
      "explain": "Ta thấy hai đường tròn (O;R) và (O^';r) với R>r khi R − r r"
    },
    {
      "question": "Nếu hai đường tròn không cắt nhau thì số điểm chung của hai đường tròn là",
      "answers": [
        "0",
        "1",
        "2",
        "3"
      ],
      "explain": "Nếu hai đường tròn không có điểm chung nào thì ta nói đó là hai đường tròn không cắt nhau."
    },
    {
      "question": "Cho hai đường tròn tròn (O;R) và (O^';r) sao cho O O ' r. Khi đó ta nói",
      "answers": [
        "đường tròn (O;R) đựng (O^';r)",
        "hai đường tròn (O;R) và (O^';r) ở ngoài nhau",
        "đường tròn (O^';r) và (O;R)",
        "hai đường tròn (O;R) và (O^';r) cắt nhau"
      ],
      "explain": "Vì hai đường tròn tròn (O;R) và (O^';r) có O O ' r nên ta nói đường tròn (O;R) đựng (O^';r)"
    },
    {
      "question": "Cho hai đường tròn (O;5cm) và (I;R)với R R để hai đường tròn tiếp xúc trong là",
      "answers": [
        "2 cm",
        "1 cm",
        "4 cm",
        "8 cm"
      ],
      "explain": "Để hai đường tròn (O;5cm) và (I;R)tiếp xúc trong thì OI = 5-R>0 Suy ra R = 5-OI = 5-3 = 2(cm)."
    }
  ],
  "17-2": [
    {
      "question": "Cho hai đường tròn (O;5cm) và (I;R). Biết OI = 7cm, giá trị của R để hai đường tròn ở ngoài nhau là",
      "answers": [
        "1 cm",
        "2 cm",
        "6 cm",
        "12 cm"
      ],
      "explain": "Để hai đường tròn (O;5cm) và (I;R) ở ngoài nhau thì OI>5 + R Hay 7>5 + R suy ra R Trong các phương án trên, ta thấy chỉ có giá trị R = 1cmthỏa mãn điều kiện trên."
    },
    {
      "question": "Cho đường tròn (I;R) có đường kính 12 dm và đường tròn (J;R^') có đường kính 18dm. Nếu IJ = 15dmthì hai đường tròn (I),(J) có vị trí tương đối là",
      "answers": [
        "tiếp xúcngoài",
        "tiếp xúc trong",
        "ở ngoài nhau",
        "đựng nhau"
      ],
      "explain": "Đường tròn (I) có bán kính R = 12/2 = 6(dm). Đường tròn (J) có bán kính R^' = 18/2 = 9(dm). Ta có R + R^' = 6 + 9 = 15(dm). Do đó R + R^' = IJ. Vậy hai đường tròn (I),(J) tiếp xúc ngoài với nhau."
    },
    {
      "question": "Cho đường tròn (O₁) và (O₂) tiếp xúc ngoài tại A và một đường thẳng (d) tiếp xúc với (O₁), (O₂) lần lượt tại B, C. Tam giác ABC là",
      "answers": [
        "tam giác vuông",
        "tam giác tù",
        "tam giác cân",
        "tam giác vuông cân"
      ],
      "explain": "Vì O₁A = O₁B nên tam giác O₁AB cân tại (O₁). Do đó O₁AB(^) = O₁BA(^). Chứng minh tương tự, ta được O₂AC(^) = O₂CA(^). Ta có đường thẳng (d) tiếp xúc với (O₁),(O₂) lần lượt tại B, C nên O₁B⊥BC tại B và O₂C⊥BC tại C Xét tứ giác O₁BCO₂ ta có: O₁(^) + O₂(^) = 360°-B(^)-C(^) = 360°-90°-90° = 180° Suy ra (180°-O₁AB(^)-O₁BA(^)) + (180°-O₂AC(^)-O₂CA(^)) = 180° Khi đó 2·O₁AB(^) + 2·O₂AC(^) = 180° Vì vậy 2·(O₁AB(^) + O₂AC(^)) = 180° Suy ra O₁AB(^) + O₂AC(^) = 90° Ta có O₁AB(^) + BAC(^) + O₂AC(^) = 180° Suy ra BAC(^) = 180°-(O₁AB(^) + O₂AC(^)) = 180°-90° = 90°. Vậy tam giác ABC vuông tại A. III. Vận dụng"
    },
    {
      "question": "Cho đường tròn (A;10cm),(B;15cm),(C;15cm) tiếp xúc ngoài với nhau đôi một. Hai đường tròn (B) và (C) tiếp xúc nhau tại A^'. Đường tròn (A) tiếp xúc với đường tròn (B) và (C) lần lượt tại C^',B^'. Cho các nhận định sau: (i) AA^' là tiếp tuyến chung của hai đường tròn (B) và (C) (ii) AA^' = 15cm. Khẳng định nào sau đây là đúng nhất?",
      "answers": [
        "Chỉ có (i) đúng",
        "Chỉ có (ii) đúng",
        "Cả (i) và (ii) đều đúng",
        "Cả (i) và (ii) đều sai"
      ],
      "explain": "Ta có: ⦁ AB = AC^' + C^'B = 10 + 15 = 25(cm); ⦁ AC = AB^' + B^'C = 10 + 15 = 25(cm); ⦁ BC = BA^' + A^'C = 15 + 15 = 30(cm). Suy ra tam giác ABC cân tại A Vì BA^' = A^'C = 15(cm)nên A^' là trung điểm Tam giác ABC cân tại A có AA^' là đường trung tuyến nên AA^' cũng là đường cao của tam giác ABC hay AA^'⊥BCtại A^'thuộc cả hai đường tròn (B;15cm),(C;15cm). Vì vậy AA^' là tiếp tuyến chung của hai đường tròn (B;15cm),(C;15cm). Áp dụng định lí Pythagore cho tam giác AA^'B vuông tại A^' ta được: AB² = AA^'² + BA^'². Suy ra AA^'² = AB²-BA^'² = 25²-15² = 400. Do đó AA^' = 20(cm). Do đó chỉ có nhận định (i) là đúng."
    },
    {
      "question": "Cho hai đường tròn (O; 4 cm) và (O^'; 3 cm)biết OO^' = 5 cm. Hai đường tròn trên cắt nhau tại A và B. Độ dài AB bằng bao nhiêu cm?",
      "answers": [
        "4,8",
        "4,9",
        "4,7",
        "5,0"
      ],
      "explain": "Gọi H là giao điểm của OO^'và AB. Vì 4² + 3² = 5²hay OA² + O^'A² = OO^'2 nên theo định lí Pythagore đảo, ta được tam giác OO'A vuông tại A. Vì OA = OB = 4 (cm) nên O nằm trên đường trung trực của đoạn AB. Chứng minh tương tự, ta được O^' nằm trên đường trung trực của đoạn AB. Khi đó OO^' là đường trung trực của đoạn AB. Vì vậy OO^' ⊥AB tại H và H là trung điểm AB. Xét ΔOAH và ΔOO'Acó: OHA(^) = OAO^'(^) = 90° và AOH(^) là góc chung. Do đó ΔOAH ᔕ ΔOO'A (g.g) Suy ra (AH)/(O^'A) = (OA)/(OO^') nên AH = (OA)/(OO^').O^'A = 4/5.3 = 12/5 (cm). Vì H là trung điểm AB nên AB = 2AH = 2.12/5 = 24/5 = 4,8 (cm)."
    },
    {
      "question": "Cho đường tròn (O) và (O^') tiếp xúc ngoài tại A. Kẻ đường kính AB của đường tròn (O) và đường kính AC của đường tròn (O^'). Gọi DE là tiếp tuyến của cả hai đường tròn (O) và (O^') với hai tiếp điểm D ∈(O) và E ∈(O^') (DE không cắt đoạn OO^'). Gọi M là giao điểm của BD và CE. Biết rằng DOA(^) = 60°và OA = 6 cm. Diện tích tứ giác ADME bằng bao nhiêu cm²? (Kết quả làm tròn đến hàng phần mười)",
      "answers": [
        "20,8",
        "20,9",
        "20,7",
        "21,0"
      ],
      "explain": "Vì OA = OD nên tam giác OAD cân tại O. Do đó A₂(^) = ODA(^). Chứng minh tương tự, ta được A₁(^) = O^'EA(^). Ta có DE là tiếp tuyến của cả hai đường tròn (O) và (O^') với hai tiếp điểm D ∈(O) và E ∈(O^') nên O^'E⊥DE và OD⊥DE. Xét tứ giác O'EDO ta có: O_1^'(^) + O₁(^) = 360°-O^'ED(^)-ODE(^) = 360°-90°-90° = 180° Suy ra (180°-A₁(^)-O^'EA(^)) + (180°-A₂(^)-ODA(^)) = 180° Khi đó 2.A₁(^) + 2.A₂(^) = 180° Vì vậy 2.(A₁(^) + A₂(^)) = 180° Suy ra A₁(^) + A₂(^) = 90° Ta có A₁(^) + A₂(^) + EAD(^) = 180° Suy ra EAD(^) = 180°-(A₁(^) + A₂(^)) = 180°-90° = 90° Tam giác CEA có EO^' là đường trung tuyến và EO' = AC/2nên tam giác CEA vuông tại E. Chứng minh tương tự, ta được tam giác ABD vuông tại D. Tứ giác ADME có: DAE(^) = AEM(^) = ADM(^) = 90° nên tứ giác ADME là hình chữ nhật. Tam giác OAD cân tại O có DOA(^) = 60°nên tam giác OAD là tam giác đều. Khi đó AD = OD = OA = 6 cm và ADO(^) = 60° Vì ODE(^) = 90° nên ODA(^) + ADE(^) = 90° Suy ra ADE(^) = 90°-ODA(^) = 90°-60° = 30°. Vì tam giác DAE vuông tại A nên AE = AD.tan(ADE(^)) = 6.tan(30°) = 2√3 (cm). Do đó diện tích tứ giác ADME là: S = AE.AD = 2√3.6 = 12√3 ≈ 20,8 (cm²). TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 16: Vị trí tương đối của đường thẳng và đường tròn Trắc nghiệm tổng hợp Toán 9 Chương 5 Trắc nghiệm Toán 9 Bài 18: Hàm số y = ax² (a ≠ 0) Trắc nghiệm Toán 9 Bài 19: Phương trình bậc hai một ẩn Trắc nghiệm Toán 9 Bài 20: Định lí Viète và ứng dụng Trắc nghiệm Toán 9 Bài 21: Giải bài toán bằng cách lập phương trình Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "18-1": [
    {
      "question": "Hàm số y = ax²(a ≠ 0)xác định với",
      "answers": [
        "mọi giá trị x ∈ ℝ",
        "mọi giá trị x ∈ ℤ",
        "mọi giá trị x ∈ ℕ",
        "mọi giá trị x ∈ ℕ^*"
      ],
      "explain": "Hàm số y = ax²(a ≠ 0) xác định với mọi giá trị x ∈ ℝ. Đồ thị hàm số y = ax²(a ≠ 0) là một đường cong."
    },
    {
      "question": "Kết luận nào sau đây là sai khi nói về đồ thị hàm số y = ax²(a ≠ 0)?",
      "answers": [
        "Với a>0thì đồ thị nằm phía trên trục hoành và O(0;0) là điểm cao nhất của đồ thị",
        "Đồ thị hàm số nhận trục tung làm trục đối xứng",
        "Với a thì đồ thị nằm phía dưới trục hoành và O(0;0)là điểm cao nhất của đồ thị",
        "Với a>0 thì đồ thị nằm phía trên trục hoành và O(0;0) là điểm thấp nhất của đồ thị"
      ],
      "explain": "Đồ thị của hàm số y = ax²(a ≠ 0) là một đường cong, gọi là đường parabol, có các tính chất sau: Có đỉnh là gốc tọa độ O; Có trục đối xứng là Oy; Nằm phía trên trục hoành nếu a>0 và nằm phía dưới trục hoành nếu a"
    },
    {
      "question": "Điểm đối xứng với điểm (x;y)qua trục Oy là",
      "answers": [
        "(-x;y)",
        "O(0;0)",
        "(x;y)",
        "(x;-y)"
      ],
      "explain": "Hai điểm (x;y).và (-x;y) đối xứng nhau qua trục tung Oy"
    },
    {
      "question": "Cho đồ thị của một hàm số bậc hai sau: Hệ số a của đồ thị hàm số bậc hai này là",
      "answers": [
        "a",
        "a = -1",
        "a = 1",
        "a>0"
      ],
      "explain": "Đồ thị hàm số trong hình vẽ trên có dạng parabol nên y = ax²(a ≠ 0). Vì đồ thị hàm số đi nằm phía dưới trục hoành nên a II. Thông hiểu"
    },
    {
      "question": "Điểm nào sau đây thuộc đồ thị hàm số y = 3x²?",
      "answers": [
        "(1;3)",
        "(-1;-3)",
        "(4;12)",
        "(-2;-6)"
      ],
      "explain": "+Điểm (-1;-3)không thuộc đồ thị hàm số y = 3x²vì 3(-1)² = 3 ≠ -3. +Điểm (4;12)không thuộc đồ thị hàm số y = 3x² vì 3.4² = 48 ≠ 12. +Điểm (-2;-6)không thuộc đồ thị hàm số y = 3x² vì 2.(-2)² = 8 ≠ -6. +Đi(1;3) thuộc đồ thị hàm số y = 3x² vì 3.1² = 3."
    }
  ],
  "18-2": [
    {
      "question": "Trong mặt phẳng tọa độ Oxy, cho hàm số y = (m + 2)x²có đồ thị đi qua điểm (-1;3). Khi đó giá trị của m tương ứng là",
      "answers": [
        "m = -1",
        "m = 1",
        "m = 0",
        "m = 2"
      ],
      "explain": "Hàm số y = (m + 2)x² có đồ thị đi qua điểm (-1;3) nên ta có: 3 = (m + 2)(-1)² m + 2 = 3 m = 1 Vậy để đồ thị hàm số y = (m + 2)x²đi qua điểm (-1;3)thì m = 1"
    },
    {
      "question": "Để vẽ được đồ thị hàm số y = (-1)/(4)x² cần xác định các điểm nào sau đây?",
      "answers": [
        "(-4;4);(-2;-1);(0;0);(2;-1);(4;-4)",
        "(-4;-4);(-2;-1);(0;0);(2;-1);(4;-4)",
        "(-4;-4);(-2;1);(0;0);(2;-1);(4;-4)",
        "(-4;-4);(2;-1);(0;0);(2;1);(4;-4)"
      ],
      "explain": "Ta thấy: +Điểm (-4;-4)thuộc đồ thị hàm số y = (-1)/(4)x² vì (-1)/(4)(-4)² = -4. +Điểm (-2;-1)thuộc đồ thị hàm số y = (-1)/(4)x² vì (-1)/(4)(-2)² = -1. +Điểm (0;0)thuộc đồ thị hàm số y = (-1)/(4)x² vì (-1)/(4)0² = 0. +Điểm (2;-1)thuộc đồ thị hàm số y = (-1)/(4)x² (-1)/(4)2² = -1vì. +Điểm (4;-4)thuộc đồ thị hàm số y = (-1)/(4)x² vì (-1)/(4)4² = -4. Vậy để vẽ được đồ thị hàm số y = (-1)/(4)x² cần xác định các điểm(-4;4);(-2;-1);(0;0);(2;-1);(4;-4)."
    },
    {
      "question": "Cho hàm số y = -2x² có đồ thị là (P).Tọa độ các điểm thuộc (P) có tung độ bằng -6 là",
      "answers": [
        "(√3;-6);(-√3;-6)",
        "(-6;√3);(-6;-√3)",
        "(√3;-6)",
        "(-72;-6)"
      ],
      "explain": "Điểm thuộc (P) có tung độ bằng -6 thì hoành độ x thỏa mãn phương trình -6 = -2x² nên x² = 3. Do đó x = 3 hoặc x = -3 Vậy tọa độ các điểm cần tìm là (√3;-6);(-√3;-6). III. Vận dụng"
    },
    {
      "question": "Cho hàm số y = x² có đồ thị là (P). Đường thẳng đi qua hai điểm thuộc (P) có hoành độ bằng -1 và 2 là",
      "answers": [
        "y = x + 2",
        "y = -x + 2",
        "y = -x-2",
        "y = x-2"
      ],
      "explain": "+Điểm thuộc (P) có hoành độ bằng -1 thì tung độ là y = (-1)² = 1. Khi đó, điểm (-1;1)đi qua hai điểm thuộc (P) có hoành độ bằng -1. +Điểm thuộc (P) có hoành độ bằng 2 thì tung độ là y = 2² = 4. Khi đó, điểm (2;4)đi qua hai điểm thuộc (P) có hoành độ bằng 2. Đường thẳng cần tìm có dạng y = ax + b(d) Đường thẳng đi qua hai điểm thuộc (P) có hoành độ bằng -1 và 2 nên ta có Vậy đường thẳng cần tìm là y = x + 2."
    },
    {
      "question": "Hàm số y = (m² + 3m - 3)x²(m² + 3m - 3 ≠ 0). Tính tổng các giá trị của tham số m, biết đồ thị của hàm số đi qua điểm A(-1; 1).",
      "answers": [
        "−3",
        "0",
        "1",
        "2"
      ],
      "explain": "Đồ thị hàm số đi qua điểm A(-1; 1) nên ta có: (m² + 3m - 3)(-1)² = 1 Suy ra m² + 3m - 4 hay (m - 1)(m + 4) = 0 Do đó, m = 1 hoặc m = -4. Vậy tổng các giá trị của tham số m là 1 + (-4) = 3."
    },
    {
      "question": "Tìm giá trị của tham số m thỏa mãn khi hàm số y = (m + 2)x² có đồ thị đi qua điểm (-1; 3)",
      "answers": [
        "1",
        "2",
        "0",
        "3"
      ],
      "explain": "Vì đồ thị hàm số y = (m + 2)x² có đồ thị đi qua điểm (-1; 3) nên ta có: (m + 2)(-1)² = 3 hay m + 2 = 3, do đó m = 1. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm tổng hợp Toán 9 Chương 5 Trắc nghiệm Toán 9 Bài 19: Phương trình bậc hai một ẩn Trắc nghiệm Toán 9 Bài 20: Định lí Viète và ứng dụng Trắc nghiệm Toán 9 Bài 21: Giải bài toán bằng cách lập phương trình Trắc nghiệm tổng hợp Toán 9 Chương 6 Trắc nghiệm Toán 9 Bài 22: Bảng tần số và biểu đồ tần số Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "19-1": [
    {
      "question": "Phương trình nào dưới đây là phương trình bậc hai một ẩn?",
      "answers": [
        "2x²-2022 = 0",
        "3x²-3√x + 2 = 0",
        "4x + 1/x-5 = 0",
        "5x-1 = 0"
      ],
      "explain": "Phương trình bậc hai một ẩn là phương trình có dạng ax² + bx + c = 0, trong đó x là ẩn; a,b,c là những số cho trước gọi là hệ số và a ≠ 0. Do đó, phương trình là phương trình bậc hai một ẩn."
    },
    {
      "question": "Khẳng định nào sau đây sai?",
      "answers": [
        "x²-4x-5 = 0 trong đó a = 1;b = -4;c = 5",
        "x²-4x-3 = 0 trong đó a = 1;b = -4;c = -3",
        "4x²-√2x + 1 = 0 trong đó a = 4;b = -√2;c = 1",
        "√5x²-m-1 = 0 trong đó a = √5;b = 0;c = -m-1"
      ],
      "explain": "vì x²-4x-5 = 0 trong đó a = 1;b = -4;c = -5."
    },
    {
      "question": "Cho phương trình ax² + bx + c = 0(a ≠ 0) có biệt thức Δ = b²-4ac.Phương trình đã cho có nghiệm khi",
      "answers": [
        "Δ ≥ 0",
        "Δ",
        "Δ = 0",
        "Δ>0"
      ],
      "explain": "Xét phương trình bậc hai một ẩn ax² + bx + c = 0(a ≠ 0) có Δ = b²-4ac. + Nếu Δ>0thì phương trình có hai nghiệm phân biệt: x₁ = (-b + √Δ)/(2a);x₂ = (-b-√Δ)/(2a). +Nếu Δ = 0thì phương trình có nghiệm kép x₁ = x₂ = -b/2a. +Nếu Δ Δ ≥ 0."
    },
    {
      "question": "Phương trình 4x² + 9 = 0 có bao nhiêu nghiệm?",
      "answers": [
        "vô nghiệm",
        "1 nghiệm",
        "2nghiệm",
        "3nghiệm"
      ],
      "explain": "Ta có 4x² + 9 = 0 suy ra 4x² = -9 suy ra x 2 = − 9 4 Vậy phương trình 4x² + 9 = 0vô nghiệm."
    }
  ],
  "19-2": [
    {
      "question": "Giả sử x₁;x₂là hai nghiệm của phương trình bậc hai ax² + bx + c = 0 có Δ^'>0.Khẳng định nào say đây là đúng?",
      "answers": [
        "Phương trình có hai nghiệm phân biệt x₁ = -(b^' + √(Δ^'))/(2a);x₂ = -(b^'-√(Δ^'))/(2a)",
        "Phương trình có hai nghiệm x₁ = -(b^' + √Δ)/(2a);x₂ = -(b^'-√Δ)/(2a)",
        "Phương trình có hai nghiệm phân biệt x₁ = -(b^' + √Δ)/(2a);x₂ = -(b^'-√Δ)/(2a)",
        "Phương trình có hai nghiệm x₁ = -(b^' + √(Δ^'))/(2a);x₂ = -(b^'-√(Δ^'))/(2a)"
      ],
      "explain": "Xét phương trình bậc hai một ẩn với ax² + bx + c = 0(a ≠ 0), và Δ^' = b^'²-4ac. + Nếu Δ^'>0thì phương trình có hai nghiệm phân biệt: x₁ = -(b^' + √(Δ^'))/(2a);x₂ = -(b^'-√(Δ^'))/(2a). +Nếu Δ^'>0thì phương trình có nghiệm kép x₁ = x₂ = -(b^')/(a). +Nếu Δ^'>0thì phương trình vô nghiệm. II. Thông hiểu"
    },
    {
      "question": "Nghiệm của phương trình 2x²-5x + 2 = 0 là",
      "answers": [
        "x₁ = 2;x₂ = 1/2",
        "x₁ = -2;x₂ = -1",
        "x₁ = 2;x₂ = -1/2",
        "x₁ = -1/2;x₂ = -2"
      ],
      "explain": "Phương trình 2x²-5x + 2 = 0 có Δ = (-5)²-4.2.2 = 9>0. Do đó, phương trình có hai nghiệm phân biệt x₁ = (5 + √9)/(2.2) = 2 và x₁ = (5-√9)/(2.2) = 2"
    },
    {
      "question": "Phương trình 9x²-30x + 25 = 0có nghiệm là",
      "answers": [
        "x₁ = x₂ = 5/3",
        "x₁ = x₂ = -5/3",
        "x₁ = x₂ = -3/3",
        "x₁ = x₂ = 3/5"
      ],
      "explain": "Phương trình 9x²-30x + 25 = 0 có Δ = (-30)²-4.9.25 = 0 Suy ra phương trình có nghiệm kép x₁ = x₂ = (30)/(2.9) = 5/3."
    },
    {
      "question": "Cho phương trình 3x² + 6x + 9 = 0. Kết luận nào sau đây đúng?",
      "answers": [
        "Δ = -72 và phương trình vô nghiệm",
        "Δ = 72 và phương trình có hai nghiệm phân biệt",
        "Δ = -72 và phương trình có hai nghiệm phân biệt",
        "Δ = 0 và phương trình có nghiệm kép"
      ],
      "explain": "Phương trình 3x² + 6x + 9 = 0 có Δ = 6 2 − 4.3.9 = − 72 Suy ra phương trình vô nghiệm."
    }
  ],
  "19-3": [
    {
      "question": "Phương trình nào sau đây nhận x = 1 và x = -3 làm nghiệm?",
      "answers": [
        "x² + 2x-3 = 0",
        "2x² + 6x = 0",
        "x²-2x + 1 = 0",
        "√3x² + x-3 = 0"
      ],
      "explain": "Phương trình nhận x = 1 và x = -3 làm nghiệm có dạng: (x + 1)(x + 3) = 0hay x² + 3x-x-3 = 0 hay x² + 2x-3 = 0. III. Vận dụng"
    },
    {
      "question": "Tích các nghiệm của phương trình (x + 2)(x + 3)(x + 5)(x + 6) = 504 là",
      "answers": [
        "-9",
        "2",
        "-2",
        "9"
      ],
      "explain": "Ta có (x + 2)(x + 3)(x + 5)(x + 6) = 504 (x² + 8x + 12)(x² + 8x + 15) = 504(*) Đặt t = x² + 8x, phương trình (*) trở thành (t + 12)(t + 15) = 420 t² + 27t + 180 = 504 t² + 27t-324 = 0 (t-9)(t + 36) = 0 t = 9hoặc t = -32 Ta xét hai trường hợp sau: Vì (x + 4)² ≥ 0với mọi x ∈ ℝ,nên phương trình (***)vô nghiệm. Vậy tích các nghiệm của phương trình đã cho là: 1.(-9) = -9."
    },
    {
      "question": "Phương trình x⁴ - 6x² - 7 = 0 có bao nhiêu nghiệm?",
      "answers": [
        "2",
        "3",
        "1",
        "4"
      ],
      "explain": "Đặt x² = t (t ≥ 0) ta được phương trình t² - 6t - 7 = 0 (t + 1)(t + 7) = 0 t + 1 = 0 hoặc t - 7 = 0 t = -1 hoặc t = 7 Đối chiếu với điều kiện t ≥ 0 ta được t = 7. Với t = 7 ta có x² = 7. Do đó x = √7 hoặc x = -√7. Vậy phương trình đã cho có hai nghiệm."
    },
    {
      "question": "Tích các nghiệm của phương trình (x + 2)(x + 3)(x + 5)(x + 6) = 504 bằng bao nhiêu?",
      "answers": [
        "−9",
        "0",
        "1",
        "2"
      ],
      "explain": "Ta có (x + 2)(x + 3)(x + 5)(x + 6) = 504 [(x + 2)(x + 6)][(x + 5)(x + 6)] = 504 (x² + 8x + 12)(x² + 8x + 15) = 504 (*) Đặt t = x² + 8x, phương trình (*) trở thành (t + 12)(t + 15) = 420 t² + 27t + 180 = 504 t² + 27t - 324 = 0 (t - 9)(t + 36) = 0 t = 9 hoặc t = -32 Ta xét hai trường hợp sau: Vì (x + 4)² ≥ 0 với mọi x ∈ ℝ nên phương trình (***) vô nghiệm. Vậy tích các nghiệm của phương trình đã cho là: 1.(-9) = -9. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 18: Hàm số y = ax² (a ≠ 0) Trắc nghiệm Toán 9 Bài 20: Định lí Viète và ứng dụng Trắc nghiệm Toán 9 Bài 21: Giải bài toán bằng cách lập phương trình Trắc nghiệm tổng hợp Toán 9 Chương 6 Trắc nghiệm Toán 9 Bài 22: Bảng tần số và biểu đồ tần số Trắc nghiệm Toán 9 Bài 23: Bảng tần số tương đối và biểu đồ tần số tương đối Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "19-4": [
    {
      "question": "Cho phương trình ax² + bx + c = 0(a ≠ 0) có Δ = b²-4ac. Khẳng định nào sau đây là đúng",
      "answers": [
        "Phương trình có hai nghiệm phân biệt khi Δ>0; phương trình có nghiệm kép khi Δ = 0",
        "Phương trình có hai nghiệm phân biệt khi Δ>0; phương trình vô nghiệm khi Δ = 0",
        "Phương trình có nghiệm phân biệt khi Δ ≥ 0; phương trình vô nghiệm khi Δ = 0",
        "Phương trình có hai nghiệm phân biệt khi Δ = 0; phương trình vô nghiệm khi Δ"
      ],
      "explain": "Xét phương trình bậc hai một ẩn ax² + bx + c = 0(a ≠ 0)Tính biệt thức Δ = b²-4ac. Nếu Δ>0thì phương trình có hai nghiệm phân biệt: x₁ = (-b + √Δ)/(2a);x₂ = (-b-√Δ)/(2a). Nếu Δ = 0thì phương trình có nghiệm kép x₁ = x₂ = -b/2a. Nếu Δ thì phương trình vô nghiệm."
    },
    {
      "question": "Nếu hai số x;ycó x + y = S và xy = P (điều kiện S²-4P ≥ 0) thì x;y là hai nghiệm của phương trình",
      "answers": [
        "x²-Sx + P = 0",
        "x² + Sx + P = 0",
        "x² + Sx-P = 0",
        "x²-Sx-P = 0"
      ],
      "explain": "Nếu hai số có tổng bằng S và tích bằng P thì hai số đó là hai nghiệm của phương trình bậc hai x²-Sx + P = 0. Điều kiện để có hai số đó là S²-4P ≥ 0."
    },
    {
      "question": "Một hình chữ nhật có chiều dài gấp 3 lần chiều rộng. Nếu cả chiều dài và chiều rộng cùng tăng thêm 5 cm thì được một hình chữ nhật mới có diện tích bằng 153cm². Nếu gọi chiều rộng của hình chữ nhật là x(cm) với x>0 và chiều dài của hình chữ nhật là 3x cm. Khi đó, chiều rộng và chiều dài hình chữ nhật sau khi tăng thêm lần lượt là x + 5 (cm) và 3x + 5 (cm). Phương trình của bài toán để tính chu vi hình chữ nhật ban đầu là",
      "answers": [
        "(x + 5)(3x + 5) = 153",
        "(x-5)(3x + 5) = 153",
        "(x + 5)(3x-5) = 153",
        "(x + 5)(3-x).5 = 153"
      ],
      "explain": "Gọi chiều rộng của hình chữ nhật là x (cm) với x>0 và chiều dài của hình chữ nhật là là 3x cm. Chiều rộng và chiều dài hình chữ nhật sau khi tăng thêm lần lượt là x + 5 (cm) và 3x + 5 (cm). Vì hình chữ nhật mới có diện tích bằng 153cm² nên ta có phương trình (x + 5)(3x + 5) = 153. II. Thông hiểu"
    },
    {
      "question": "Cho hàm số bậc hai y = 4x².Giá trị của y khi x = -2 là",
      "answers": [
        "y = -16",
        "y = 4",
        "y = 16",
        "y = -4"
      ],
      "explain": "Thay x = -2 vào hàm số bậc hai y = 4x² ta được y = 4.(-2)² = 16. Vậy giá trị của y khi x = -2 là y = -16."
    }
  ],
  "19-5": [
    {
      "question": "Cho đồ thị của một hàm số bậc hai sau: Hệ số a của đồ thị hàm số bậc hai này là",
      "answers": [
        "a > 0",
        "a = -1",
        "a = 1",
        "a"
      ],
      "explain": "Từ đồ thị ta thấy: Đây là đồ thị hàm số y = ax²(a ≠ 0) Vì hàm số đi có đồ thị nằm phía trên trục hoành nên a>0.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Đồ thị hàm số bậc hai với hệ số a",
        "params": {
          "tag": "Đồ thị hàm số bậc hai với hệ số a",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 300\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g transform=\"translate(180, 240)\"><line x1=\"-150\" y1=\"0\" x2=\"150\" y2=\"0\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"0\" y1=\"20\" x2=\"0\" y2=\"-220\" stroke=\"#1e293b\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 0 L 10 5 L 0 10 z\" fill=\"#1e293b\"/></marker></defs><path d=\"M -70 -196 Q 0 0 70 -196\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"-70\" y1=\"0\" x2=\"-70\" y2=\"-196\" stroke=\"#334155\" stroke-width=\"1.5\" stroke-dasharray=\"4,4\"/><line x1=\"70\" y1=\"0\" x2=\"70\" y2=\"-196\" stroke=\"#334155\" stroke-width=\"1.5\" stroke-dasharray=\"4,4\"/><line x1=\"-70\" y1=\"-196\" x2=\"70\" y2=\"-196\" stroke=\"#334155\" stroke-width=\"1.5\" stroke-dasharray=\"4,4\"/><circle cx=\"-70\" cy=\"-196\" r=\"3.5\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1\"/><circle cx=\"70\" cy=\"-196\" r=\"3.5\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"-196\" r=\"3.5\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"-98\" r=\"3.5\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1\"/><circle cx=\"-70\" cy=\"0\" r=\"3.5\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1\"/><circle cx=\"70\" cy=\"0\" r=\"3.5\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1\"/><circle cx=\"0\" cy=\"0\" r=\"3.5\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1\"/><text x=\"10\" y=\"18\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">O</text><text x=\"65\" y=\"20\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">1</text><text x=\"-78\" y=\"20\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">-1</text><text x=\"-15\" y=\"-94\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">1</text><text x=\"-15\" y=\"-191\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">2</text></g></svg>"
        }
      }
    },
    {
      "question": "Cho phương trình 2x² + 2√11x + 3 = 0. Khẳng định nào sau đây là đúng",
      "answers": [
        "Phương trình có hai nghiệm phân biệt",
        "Phương trình vô nghiệm",
        "Phương trình có nghiệm kép",
        "Phương trình có vô số nghiệm"
      ],
      "explain": "Ta có: Δ^' = (√11)²-2.3 = 5>0. Vậy phương trình có hai nghiệm phân biệt."
    },
    {
      "question": "Tìm nghiệm của phương trình 2x²-2√5x + 1 = 0.",
      "answers": [
        "x₁ = (√5 + √3)/(2);x₂ = (√5-√3)/(2)",
        "x₁ = (2√5 + √3)/(2);x₂ = (2√5-√3)/(2)",
        "x₁ = x₂ = (√5)/(2)",
        "x₁ = √5 + √3;x₂ = √5-√3"
      ],
      "explain": "Ta có Δ^' = (√5)²-2.1 = 3>0. Phương trình có hai nghiệm phân biệt x₁ = (2√5 + √3)/(2);x₂ = (2√5-√3)/(2). III. Vận dụng"
    },
    {
      "question": "Cho phương trình x²-4mx + 4m²-2 = 0(1) có hai nghiệm phân biệt là x₁;x₂. Giá trị của biểu thức P = x_1^2 + 4mx₂-12m²-6 là",
      "answers": [
        "-4",
        "3",
        "-6",
        "5"
      ],
      "explain": "Ta có Δ^' = (2m)²-(4m²-2) = 2>0 với mọi m Do đó, phương trình (1) luôn có hai nghiệm phân biệt x₁;x₂ với mọi m. Khi đó, theo định lý Viète: x₁ + x₂ = 4m P = x_1^2 + 4mx₂-12m²-6 = (x_1^2-4mx₁ + 4m²-2) + 4m(x₁ + x₂)-16m²-4 = 0 + 4m·4m-16m²-4 = -4. Vậy P = -4."
    }
  ],
  "20-1": [
    {
      "question": "Cho phương trình ax² + bx + c = 0(a ≠ 0) Nếu a + b + c = 0 thì nghiệm của phương trình là",
      "answers": [
        "x₁ = 1;x₂ = c/a",
        "x₁ = 1;x₂ = (-c)/(a)",
        "x₁ = -1;x₂ = c/a",
        "x₁ = -1;x₂ = (-c)/(a)"
      ],
      "explain": "Xét phương trình ax² + bx + c = 0(a ≠ 0). Nếu a + b + c = 0 thì phương trình có một nghiệm là x₁ = 1, còn nghiệm kia là x₂ = c/a."
    },
    {
      "question": "Cho phương trình ax² + bx + c = 0(a ≠ 0) Nếu a-b + c = 0 thì nghiệm của phương trình là",
      "answers": [
        "x₁ = -1;x₂ = (-c)/(a)",
        "x₁ = 1;x₂ = (-c)/(a)",
        "x₁ = -1;x₂ = c/a",
        "x₁ = 1;x₂ = c/a"
      ],
      "explain": "Xét phương trình ax² + bx + c = 0(a ≠ 0). Nếu a-b + c = 0 thì phương trình có một nghiệm là x₁ = -1, còn nghiệm kia là x₂ = -c/a."
    },
    {
      "question": "Hai số x₁;x₂có tổng là S và tích là P (điều kiện S²-4P ≥ 0). Khi đó x₁;x₂ là nghiệm của phương trình nào sau đây?",
      "answers": [
        "x²-Sx + P = 0",
        "x² + Sx + P = 0",
        "x² + Sx-P = 0",
        "x²-Sx-P = 0"
      ],
      "explain": "Nếu hai số có tổng bằng S và tích bằng P thì hai số đó là hai nghiệm của phương trình bậc hai x²-Sx + P = 0. Điều kiện để có hai số đó là S²-4P ≥ 0"
    },
    {
      "question": "Gọi x₁;x₂ là hai nghiệm của phương trình x²-3x + 2 = 0 khi đó ta có",
      "answers": [
        "x₁ + x₂ = 3;x₁x₂ = 2",
        "x₁ + x₂ = -3;x₁x₂ = 2",
        "x₁ + x₂ = 3;x₁x₂ = -2",
        "x₁ + x₂ = -3;x₁x₂ = -2"
      ],
      "explain": "Theo định lí Viète, ta có: x₁ + x₂ = 3;x₁x₂ = 2. II. Thông hiểu"
    }
  ],
  "20-2": [
    {
      "question": "Nghiệm của phương trình x²-3x + 2 = 0 là",
      "answers": [
        "x₁ = 1;x₂ = 2",
        "x₁ = -1;x₂ = 2",
        "x₁ = 1;x₂ = -2",
        "x₁ = -1;x₂ = -2"
      ],
      "explain": "Phương trình x²-3x + 2 = 0 có a = 1;b = -3;c = 2. Ta có a + b + c = 1 + (-3) + 2 = 0 nên phương trình đã cho có hai nghiệm: x₁ = 1;x₂ = 2."
    },
    {
      "question": "Phương trình √2x² + x-√2 + 1 = 0 có nghiệm là bao nhiêu?",
      "answers": [
        "x₁ = -1;x₂ = (√2-1)/(√2)",
        "x₁ = 1;x₂ = (-√2-1)/(√2)",
        "x₁ = -1;x₂ = (-√2 + 1)/(√2)",
        "x₁ = 1;x₂ = (√2 + 1)/(√2)"
      ],
      "explain": "Phương trình √2x² + x-√2 + 1 = 0 có a = √2;b = 1;c = -√2 + 1. Ta có a-b + c = √2-1 + (-√2 + 1) = 0 nên phương trình có hai nghiệm: x₁ = -1;x₂ = (√2-1)/(√2)."
    },
    {
      "question": "Hai số có S = x₁ + x₂ = -6;P = x₁x₂ = -8 là nghiệm của phương trình nào?",
      "answers": [
        "x² + 6x-8 = 0",
        "x²-6x-8 = 0",
        "x² + 6x + 8 = 0",
        "-x² + 6x-8 = 0"
      ],
      "explain": "Xét điều kiện để có hai số đó là (-6)²-4·(-8) = 78>0 (thỏa mãn). Vậy hai số có S = x₁ + x₂ = -6;P = x₁x₂ = -8 là nghiệm của phương trình x² + 6x-8 = 0."
    },
    {
      "question": "Phương trình nào đưới đây có hai nghiệm 3 + √2 và 3-√2",
      "answers": [
        "x²-6x + 7 = 0",
        "x² + 6x + 7 = 0",
        "x²-7x + 6 = 0",
        "x² + 7x + 6 = 0"
      ],
      "explain": "Tổng của hai nghiệm là 3 + √2 + 3-√2 = 6 và tích của hai nghiệm là (3 + √2)(3-√2) = 9-2 = 7. Do đó 3 + √2 và 3-√2là nghiệm của phương trình x²-6x + 7 = 0. III. Vận dụng"
    }
  ],
  "20-3": [
    {
      "question": "để phương trình x² + 2x + m = 0 có hai nghiệm x₁;x₂ thỏa mãn 3x + 12x₂ = 1 thì giá trị m là bao nhiêu?",
      "answers": [
        "m = 3/5",
        "m = -35",
        "m = 35",
        "m = -3/5"
      ],
      "explain": "Phương trình x² + 2x + m = 0có a = 1 ≠ 0và Δ = 4-4.1.m = 4-4m. Để phương tình có hai nghiệm phân biệt thì Δ>0hay 4-4m>0hay m ịnh lí Viète,ta có Theo đề bài ta có 3x + 12x₂ = 1(3) Từ (1) và (3) ta có hệ phương trình Thay x₁ = 5và x₂ = -7 vào phương trình (2)ta được m = 5.(-7) = -35 Vậy m = -35 thì phương trình x² + 2x + m = 0 có hai nghiệm x₁;x₂ thỏa mãn 3x + 12x₂ = 1."
    },
    {
      "question": "Nếu phương trình $ax^2 + bx + c = 0$ ($a ≠ 0$) có hai nghiệm $x_1; x_2$ thì",
      "answers": [
        "A. $\\begin{cases} x_1 + x_2 = \\dfrac{b}{a} \\\\ x_1 x_2 = \\dfrac{c}{a} \\end{cases}$",
        "B. $\\begin{cases} x_1 + x_2 = -\\dfrac{b}{a} \\\\ x_1 x_2 = \\dfrac{c}{a} \\end{cases}$",
        "C. $\\begin{cases} x_1 + x_2 = \\dfrac{b}{a} \\\\ x_1 x_2 = \\dfrac{a}{c} \\end{cases}$",
        "D. $\\begin{cases} x_1 + x_2 = \\dfrac{b}{a} \\\\ x_1 x_2 = -\\dfrac{c}{a} \\end{cases}$"
      ],
      "explain": "Định lí Viète: Nếu x₁;x₂ là hai nghiệm của phương trình ax² + bx + c = 0(a ≠ 0) thì",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Định lý Vi-ét cho phương trình bậc hai",
        "params": {
          "tag": "Định lý Vi-ét cho phương trình bậc hai",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 650 140\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#000000\"><text x=\"20\" y=\"45\" font-weight=\"bold\">A.</text><path d=\"M45,15 Q35,15 35,25 L35,55 Q35,65 25,70 Q35,75 35,85 L35,115 Q35,125 45,125\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"55\" y=\"45\">x₁ + x₂ =</text><line x1=\"130\" y1=\"35\" x2=\"150\" y2=\"35\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"135\" y=\"30\">b</text><text x=\"137\" y=\"52\">a</text><text x=\"55\" y=\"105\">x₁x₂ =</text><line x1=\"120\" y1=\"95\" x2=\"140\" y2=\"95\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"127\" y=\"90\">c</text><text x=\"128\" y=\"112\">a</text><text x=\"155\" y=\"105\">.</text><text x=\"180\" y=\"45\" font-weight=\"bold\">B.</text><path d=\"M205,15 Q195,15 195,25 L195,55 Q195,65 185,70 Q195,75 195,85 L195,115 Q195,125 205,125\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"215\" y=\"45\">x₁ + x₂ =</text><text x=\"280\" y=\"45\">-</text><line x1=\"295\" y1=\"35\" x2=\"320\" y2=\"35\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"303\" y=\"30\">b</text><text x=\"305\" y=\"52\">a</text><text x=\"215\" y=\"105\">x₁x₂ =</text><line x1=\"280\" y1=\"95\" x2=\"300\" y2=\"95\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"287\" y=\"90\">c</text><text x=\"288\" y=\"112\">a</text><text x=\"315\" y=\"105\">.</text><text x=\"345\" y=\"45\" font-weight=\"bold\">C.</text><path d=\"M370,15 Q360,15 360,25 L360,55 Q360,65 350,70 Q360,75 360,85 L360,115 Q360,125 370,125\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"380\" y=\"45\">x₁ + x₂ =</text><line x1=\"455\" y1=\"35\" x2=\"475\" y2=\"35\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"460\" y=\"30\">b</text><text x=\"462\" y=\"52\">a</text><text x=\"380\" y=\"105\">x₁x₂ =</text><line x1=\"445\" y1=\"95\" x2=\"465\" y2=\"95\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"452\" y=\"90\">a</text><text x=\"452\" y=\"112\">c</text><text x=\"480\" y=\"105\">.</text><text x=\"505\" y=\"45\" font-weight=\"bold\">D.</text><path d=\"M530,15 Q520,15 520,25 L520,55 Q520,65 510,70 Q520,75 520,85 L520,115 Q520,125 530,125\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"540\" y=\"45\">x₁ + x₂ =</text><line x1=\"615\" y1=\"35\" x2=\"635\" y2=\"35\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"620\" y=\"30\">b</text><text x=\"622\" y=\"52\">a</text><text x=\"540\" y=\"105\">x₁x₂ =</text><text x=\"595\" y=\"105\">-</text><line x1=\"610\" y1=\"95\" x2=\"630\" y2=\"95\" stroke=\"#000\" stroke-width=\"1\"/><text x=\"616\" y=\"90\">c</text><text x=\"618\" y=\"112\">a</text><text x=\"640\" y=\"105\">.</text></g></svg>"
        }
      }
    },
    {
      "question": "Để phương trình x² + 2x + m = 0 có hai nghiệm x₁; x₂ thỏa mãn 3x₁ + 2x₂ = 1 thì giá trị m là bao nhiêu?",
      "answers": [
        "-35",
        "-34",
        "-36",
        "-33"
      ],
      "explain": "Phương trình x² + 2x + m = 0 có a = 1 ≠ 0 và ∆ = 4 - 4.1.m = 4 - 4m. Để phương tình có hai nghiệm phân biệt thì ∆>0 hay 4 - 4m > 0 hay m < 1. Theo định lí Viète,ta có {{ x₁ + x₂ = -2(1) | x₁x₂ = m(2) } Theo đề bài ta có 3x₁ + 2x₂ = 1 (3) Từ (1) và (3) ta có hệ phương trình {{ x₁ + x₂ = 2 | 3x₁ + 2x₂ = 1 } suy ra {{ x₁ = 5 | x₂ = -7 } Thay x₁ = 5 và x₂ = -7 vào phương trình (2) ta được m = 5.(-7) = -35 Vậy m = -35 thì phương trình x² + 2x + m = 0 có hai nghiệm x₁; x₂ thỏa mãn 3x₁ + 2x₂ = 1. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 19: Phương trình bậc hai một ẩn Trắc nghiệm Toán 9 Bài 21: Giải bài toán bằng cách lập phương trình Trắc nghiệm tổng hợp Toán 9 Chương 6 Trắc nghiệm Toán 9 Bài 22: Bảng tần số và biểu đồ tần số Trắc nghiệm Toán 9 Bài 23: Bảng tần số tương đối và biểu đồ tần số tương đối Trắc nghiệm Toán 9 Bài 24: Bảng tần số, tần số tương đối ghép nhóm và biểu đồ Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    },
    {
      "question": "Nếu phương trình ax² + bx + c = 0 (a ≠ 0) có hai nghiệm x₁; x₂ thì",
      "answers": [
        "A. { x₁ + x₂ = b/a ; x₁x₂ = c/a }",
        "B. { x₁ + x₂ = -b/a ; x₁x₂ = c/a }",
        "C. { x₁ + x₂ = b/a ; x₁x₂ = a/c }",
        "D. { x₁ + x₂ = b/a ; x₁x₂ = -c/a }"
      ],
      "explain": "Định lí Viète: Nếu x₁;x₂ là hai nghiệm của phương trình ax² + bx + c = 0(a ≠ 0) thì",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Định lý Vi-ét cho phương trình bậc hai",
        "params": {
          "tag": "Định lý Vi-ét cho phương trình bậc hai",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 720 160\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><text x=\"20\" y=\"60\" font-family=\"Arial, sans-serif\" font-size=\"20\" fill=\"#0f172a\">A.</text><path d=\"M 45 20 Q 55 20 55 45 L 55 70 Q 55 95 45 95\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><path d=\"M 45 95 Q 55 95 55 120 L 55 145 Q 55 170 45 170\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><text x=\"65\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">x₁ + x₂ = b</text><line x1=\"130\" y1=\"38\" x2=\"160\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"140\" y=\"58\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">a</text><text x=\"170\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">.</text><text x=\"65\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">x₁x₂ = c</text><line x1=\"120\" y1=\"103\" x2=\"150\" y2=\"103\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"130\" y=\"123\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">a</text><text x=\"160\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">.</text><text x=\"210\" y=\"60\" font-family=\"Arial, sans-serif\" font-size=\"20\" fill=\"#0f172a\">B.</text><path d=\"M 235 20 Q 245 20 245 45 L 245 70 Q 245 95 235 95\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><path d=\"M 235 95 Q 245 95 245 120 L 245 145 Q 245 170 235 170\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><text x=\"255\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">x₁ + x₂ = - b</text><line x1=\"335\" y1=\"38\" x2=\"365\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"345\" y=\"58\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">a</text><text x=\"375\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">.</text><text x=\"255\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">x₁x₂ = c</text><line x1=\"310\" y1=\"103\" x2=\"340\" y2=\"103\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"320\" y=\"123\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">a</text><text x=\"350\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">.</text><text x=\"405\" y=\"60\" font-family=\"Arial, sans-serif\" font-size=\"20\" fill=\"#0f172a\">C.</text><path d=\"M 430 20 Q 440 20 440 45 L 440 70 Q 440 95 430 95\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><path d=\"M 430 95 Q 440 95 440 120 L 440 145 Q 440 170 430 170\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><text x=\"450\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">x₁ + x₂ = b</text><line x1=\"515\" y1=\"38\" x2=\"545\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"525\" y=\"58\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">a</text><text x=\"555\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">.</text><text x=\"450\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">x₁x₂ = a</text><line x1=\"505\" y1=\"103\" x2=\"535\" y2=\"103\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"515\" y=\"123\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">c</text><text x=\"545\" y=\"115\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">.</text><text x=\"595\" y=\"60\" font-family=\"Arial, sans-serif\" font-size=\"20\" fill=\"#0f172a\">D.</text><path d=\"M 620 20 Q 630 20 630 45 L 630 70 Q 630 95 620 95\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><path d=\"M 620 95 Q 630 95 630 120 L 630 145 Q 630 170 620 170\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><text x=\"640\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">x₁ + x₂ = b</text><line x1=\"705\" y1=\"38\" x2=\"735\" y2=\"38\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"715\" y=\"58\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">a</text><text x=\"745\" y=\"50\" font-family=\"Arial, sans-serif\" font-size=\"18\" fill=\"#0f172a\">.</text></svg>"
        }
      }
    }
  ],
  "20-4": [
    {
      "question": "Gọi x₁; x₂ là nghiệm của phương trình x² - 5x + 2 = 0. Tính giá trị của biểu thức A = x_1^2 + x_2^2",
      "answers": [
        "29",
        "30",
        "28",
        "31"
      ],
      "explain": "Phương trình x² - 5x + 2 = 0 có biệt thức ∆ = (-5)²-4.2 = 17>0 nên phương trình luôn có hai nghiệm phân biệt. Áp dụng hệ thức Viète, ta có: {{ x₁ + x₂ = 5 | x₁x₂ = -2 }. Ta có: A = x_1^2 + x_2^2= x_1^2 + x_2^2 + 2x₁x₂-2x₁x₂ = (x₁ + x₂)² - 2x₁x₂ = 5² - 2(-2) = 29. Vậy A = 29."
    },
    {
      "question": "Cho parabol (P): y = (m - 1)x² và đường thẳng (d): y = 3 - 2x. Tìm m để đường thẳng d cắt (P) tại điểm có tung độ y = 5.",
      "answers": [
        "6",
        "7",
        "5",
        "8"
      ],
      "explain": "Thay y = 5 vào phương trình đường thẳng (d), ta được: 5 = 3 - 2x suy ra x = 1. Do đó, tọa độ giao điểm của đường thẳng (d) và (P) là (-1; 5). Thay x = -1, y = 5 vào (P), ta được: (m - 1). (-1)² = 5 hay m - 1 = 5 suy ra m = 6. Vậy m = 6 là giá trị cần tìm. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 21: Giải bài toán bằng cách lập phương trình Trắc nghiệm Toán 9 Bài 22: Bảng tần số và biểu đồ tần số Trắc nghiệm Toán 9 Bài 23: Bảng tần số tương đối và biểu đồ tần số tương đối Trắc nghiệm Toán 9 Bài 24: Bảng tần số, tần số tương đối ghép nhóm và biểu đồ Trắc nghiệm tổng hợp Toán 9 Chương 7 Trắc nghiệm Toán 9 Bài 25: Phép thử ngẫu nhiên và không gian mẫu Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    },
    {
      "question": "Cho phương trình ax² + bx + c = 0(a ≠ 0) có Δ = b²-4ac. Khẳng định nào sau đây là đúng",
      "answers": [
        "Phương trình có hai nghiệm phân biệt khi Δ>0; phương trình có nghiệm kép khi Δ = 0",
        "Phương trình có hai nghiệm phân biệt khi Δ>0; phương trình vô nghiệm khi Δ = 0",
        "Phương trình có nghiệm phân biệt khi Δ ≥ 0; phương trình vô nghiệm khi Δ = 0",
        "Phương trình có hai nghiệm phân biệt khi Δ = 0; phương trình vô nghiệm khi Δ"
      ],
      "explain": "Xét phương trình bậc hai một ẩn ax² + bx + c = 0(a ≠ 0)Tính biệt thức Δ = b²-4ac. Nếu Δ>0thì phương trình có hai nghiệm phân biệt: x₁ = (-b + √Δ)/(2a);x₂ = (-b-√Δ)/(2a). Nếu Δ = 0thì phương trình có nghiệm kép x₁ = x₂ = -b/2a. Nếu Δ thì phương trình vô nghiệm."
    },
    {
      "question": "Nếu hai số x;ycó x + y = S và xy = P (điều kiện S²-4P ≥ 0) thì x;y là hai nghiệm của phương trình",
      "answers": [
        "x²-Sx + P = 0",
        "x² + Sx + P = 0",
        "x² + Sx-P = 0",
        "x²-Sx-P = 0"
      ],
      "explain": "Nếu hai số có tổng bằng S và tích bằng P thì hai số đó là hai nghiệm của phương trình bậc hai x²-Sx + P = 0. Điều kiện để có hai số đó là S²-4P ≥ 0."
    }
  ],
  "21-1": [
    {
      "question": "Chiều dài của mảnh đất hình chữ nhật tính theo là",
      "answers": [
        "x + 14 (m)",
        "x-14(m)",
        "14.x (m)",
        "x:14 (m)"
      ],
      "explain": "Gọi chiều rộng của mảnh đất là x (m) với x>0. Vì chiều dài hơn chiều rộng 14m nên ta có chiều dài là x + 14 (m)."
    },
    {
      "question": "Nếu gọi mảnh đất hình chữ nhật với các đỉnh là A,B,C,D, thì biểu thức nào sau đây biểu diễn độ dài đường chéo của hình chữ nhật?",
      "answers": [
        "BD² = AD² + AB²",
        "BD² = AC² + AB²",
        "BD² = AD² + AC²",
        "BD² = AC²-AB²"
      ],
      "explain": "Áp dụng định lý Pythagore trong tam giác vuông ABD vuông tại A ta có: BD² = AD² + AB²."
    },
    {
      "question": "Dựa vào biểu thức biểu diễn độ dài đường chéo ở Câu 2, hãy lập phương trình cho bài toán",
      "answers": [
        "x² + (x + 14)² = 26²",
        "x² + (x-14)² = 26²",
        "x²-(x + 14)² = 26²",
        "(x + 7)²-x² = 26²"
      ],
      "explain": "Dựa vào biểu thức biểu diễn độ dài đường chéo ở Câu 2, ta lập được phương trình cho bài toán x² + (x + 14)² = 26²."
    },
    {
      "question": "Giải phương trình ở Câu 3, và kết luận về độ dài của chiều dài và rộng của mảnh đất hình chữ nhật.",
      "answers": [
        "Chiều dài: 24m; chiều rộng:10 m",
        "Chiều dài: 24m; chiều rộng: 24 m",
        "Chiều dài: 34m; chiều rộng: 10 m",
        "Chiều dài: 14 m; chiều rộng:7 m"
      ],
      "explain": "Ta có x² + (x + 14)² = 26². x² + x² + 28x + 196 = 676 2x² + 28x-480 = 0 x² + 14x-240 = 0 Ta có: Δ^' = 7²-1.(-240) = 289 Phương trình có hai nghiệm phân biệt x₁ = (-7-√(289))/(1) = -24(không thỏa mãn điều kiện); x₂ = (-7 + √(289))/(1) = 10 (thỏa mãn điều kiện); Vậy chiều rộng của mảnh đất hình chữ nhật là 10 m và chiều dài của mảnh đất hình chữ nhật là 10 + 14 = 24(m)."
    },
    {
      "question": "Hai vòi nước cùng chảy vào bể thì 6 giờ đầy bể. Nếu mỗi vòi chảy một mình cho đây bể thì vòi thứ hai cần nhiều hơn vòi thứ nhất 3 giờ. Nếu gọi thời gian vòi thứ nhất chảy một mình đầy bể là x (giờ) với x>6. Phương trình của bài toán này là",
      "answers": [
        "1/x + (1)/(x + 3) = 1/6",
        "1/x + (1)/(x-3) = 1/6",
        "1/x-(1)/(x + 3) = 1/6",
        "1/x-(1)/(x-3) = 1/6"
      ],
      "explain": "Gọi thời gian vòi thứ nhất chảy một mình đầy bể là x (giờ) với x>6. Vì nều mỗi vòi chảy một mình cho đây bể thì vòi thứ hai cần nhiều hơn vòi thứ nhất 3 giờ nên thời gian vòi thứ hai chảy một mình đầy bể là x-3(giờ) Trong 1 giờ, vòi thứ nhất chảy được 1/x(bể) Trong 1 giờ, vòi thứ nhất chảy được (1)/(x-3) (bể) Trong 1 giờ, cả hai vòi chảy được 1/6 (bể) Phương trình của bài toán là: 1/x + (1)/(x + 3) = 1/6."
    }
  ],
  "21-2": [
    {
      "question": "Một đội xe cần phải chuyên chở 150 tấn hàng. Hôm làm việc có 5 xe được điều đi làm việc khác nên mỗi xe còn lại phải chở thêm 5 tấn. Nếu gọi số xe ban đầu là x . Phương trình của bài toán này là",
      "answers": [
        "(150)/(x-5)-(150)/(x) = 5",
        "(150)/(x + 5)-(150)/(x) = 5",
        "(150)/(x-5) + (150)/(x) = 5",
        "(150)/(x + 5) + (150)/(x) = 5"
      ],
      "explain": "Gọi số xe ban đầu là x (xe) (x>0,x ∈ ℕ^*). Trong thực tế, số xe là x-5(xe) Trong dự định, số hàng mỗi xe chở là (150)/(x) (tấn) Trong thực tế, mỗi xe chờ được số tấn hàng là (150)/(x-5)(tấn) Vì trong thực tế, mỗi xe còn lại phải chở thêm tấn nên ta có phương trình: (150)/(x-5)-(150)/(x) = 5"
    },
    {
      "question": "Tìm hai số tự nhiên liên tiếp có tổng các bình phương của nó là 85",
      "answers": [
        "4 và 5",
        "8 và 9",
        "6 và 7",
        "7 và 8"
      ],
      "explain": "Gọi số bé là (x ∈ ℕ). Số tự nhiên liền kề sau là x + 1. Vì tổng các bình phương của nó là 85 nên ta có phương trình x² + (x + 1)² = 85 x² + x² + 2x + 1 = 85 2x² + 2x-84 = 0 x² + x-42 = 0 Ta có: Δ = 1²-4.1.(-42) = 169>0 Phương trình có hai nghiệm x₁ = (-1 + 13)/(2) = 6 (thỏa mãn điều kiện) và x₁ = (-1-13)/(2) = -7(loại). Vậy hai số cần tìm là 6 và 7 III. Vận dụng"
    },
    {
      "question": "Bác An đi xe máy từ nhà đến nơi làm việc cách nhau km với vận tốc dự định trước. Sau khi đi được 1/3 quãng đưỡng, do điều kiện thời tiết không thuận lợi nên trên quãng đường còn lại bác An phải đi với vận tốc ít hơn so với vận tốc dự định ban đầu 10 km/h. Vận tốc dự định của bác An khi đi từ nhà đến nơi làm việc là bao nhiêu? Biết bác An đến nơi làm việc muộn hơn dự định 20 phút.",
      "answers": [
        "40 km/h",
        "70 km/h",
        "60 km/h",
        "30 km/h"
      ],
      "explain": "Đổi 20 phút = 1/3 (giờ). Gọi vận tốc dự định của bác An đi từ nhà đến nơi làm việc là x(km/h) (x>10) Thời gian bác An dự định đi từ nhà đến nơi làm việc là 60/x(giờ). Thời gian bác An đi trong 1/3 quãng đường đầu là 20/x(giờ). Thời gian bác An đi 2/3 quãng đường còn lại là (40)/(x-10) (giờ). Theo bài ra ta có phương trình: 20/x + (40)/(x-10) = 60/x + 1/3 (40)/(x-10) = 40/x + 1/3 40x·3 = 40·3·(x-10) + x(x-10) 120x = 120x-1200 + x²-10x x²-10x-1200 = 0 Ta có Δ^' = (-5)²-1·(-1200) = 1225 Suy ra phương trình có hai nghiệm phân biệt: x₁ = (5 + √(1225))/(1) = 40 (thỏa mãn điều kiện); x₁ = (5-√(1225))/(1) = -30 (không thỏa mãn điều kiện) Vậy vận tốc dự định của bác An khi đi từ nhà đến nơi làm việc là 40 km/h."
    },
    {
      "question": "Một đoàn xe vận tải nhận chuyên chở 24 tấn hàng. Khi sắp khởi hành thì đoàn xe được điều thêm 6 chiếc xe nữa nên mỗi xe lúc đó phải chởi ít hơn 2 tấn hàng so với dự định. Tính số xe thực tế tham gia vận chuyển (đơn vị: chiếc, biết khối lượng hàng mỗi xe chở là như nhau).",
      "answers": [
        "12",
        "13",
        "11",
        "14"
      ],
      "explain": "Gọi số chiếc xe theo dự định của đoàn xe là x (chiếc) (x ∈ ℕ^*) Số chiếc xe thực tế chuyên chở là x + 6 (chiếc) Theo dự định mỗi xe phải chở số tấn hàng là 24/x (tấn) Thực tế mỗi xe phải chở số tấn hàng là (24)/(x + 6) (tấn) Do thực tế mỗi xe chở ít hơn dự định là 2 tấn nên ta có phương trình: 24/x-(24)/(x + 6) = 2 24(x + 6) - 24x = 2(x² + 6x) x² + 6x - 72 = 0 Ta có: ∆' = 3²-1.(-72) = 81 Suy ra phương trình có hai nghiệm phân biệt: x₁ = (-3-√81)/(1) = -12 (loại); x₁ = (-3 + √81)/(1) = 6 (thỏa mãn điều kiện) Vậy thực tế đoàn xe có 6 + 6 = 12 (chiếc xe)."
    },
    {
      "question": "Một công nhân dự định làm 70 sản phẩm trong thời gian quy định. Nhưng do áp dụng kĩ thuật nên đã tăng năng suất thêm 5 sản phẩm mỗi giờ. Do đó, không những hoàn thành kế hoạch trước thời hạn 40 phút mà còn làm thêm được 10 sản phẩm so với dự định. Hỏi năng suất dự định là bao nhiêu? (Đơn vị: sản phẩm/giờ)",
      "answers": [
        "hay",
        "0",
        "1",
        "2"
      ],
      "explain": "nghiệm Toán 9 Bài 20: Định lí Viète và ứng dụng Trắc nghiệm tổng hợp Toán 9 Chương 6 Trắc nghiệm Toán 9 Bài 22: Bảng tần số và biểu đồ tần số Trắc nghiệm Toán 9 Bài 23: Bảng tần số tương đối và biểu đồ tần số tương đối Trắc nghiệm Toán 9 Bài 24: Bảng tần số, tần số tương đối ghép nhóm và biểu đồ Trắc nghiệm tổng hợp Toán 9 Chương 7 Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "22-1": [
    {
      "question": "Cỡ mẫu là",
      "answers": [
        "số giá trị của mẫu dữ liệu",
        "dãy dữ liệu",
        "số lần xuất hiện một giá trị trong mẫu dữ liệu",
        "số lần xuất hiện một số giá trị trong mẫu dữ liệu"
      ],
      "explain": "Số giá trị của mẫu dữ liệu được gọi là cỡ mẫu."
    },
    {
      "question": "Bảng thống kê cho biết tần số của các giá trị trong mẫu dữ liệu được gọi là",
      "answers": [
        "bảng tần số",
        "tần số",
        "mẫu dữ liệu",
        "biểu đồ tần số"
      ],
      "explain": "Bảng tần số là bảng thống kê cho biết tần số của các giá trị trong mẫu dữ liệu."
    },
    {
      "question": "Tần số của một giá trị là",
      "answers": [
        "số lần xuất hiện giá trị đó trong mẫu dữ liệu",
        "biểu đồ biểu diễn bảng tần số",
        "số giá trị của mẫu dữ liệu",
        "bảng thống kê cho biết tần số của các giá trị trong mẫu dữ liệu"
      ],
      "explain": "Tần số của một giá trị là số lần xuất hiện giá trị đó trong mẫu dữ liệu."
    },
    {
      "question": "Khẳng định nào sau đây là đúng? Biểu đồ tần số thường gặp là",
      "answers": [
        "biểu đồ tần số dạng cột và biểu đồ tần số dạng đoạn thẳng",
        "biểu đồ tần số dạng cột",
        "biểu đồ tần số dạng đoạn thẳng",
        "đa giác tần số (frequency polygon)"
      ],
      "explain": "Biểu đồ tần số thường gặp là biểu đồ tần số dạng cột và biểu đồ tần số dạng đoạn thẳng."
    },
    {
      "question": "Biểu đồ tần số dạng cột là",
      "answers": [
        "biểu đồ cột với trục đứng biểu diễn tần số",
        "biểu đồ đoạn thẳng với trục ngang biểu diễn tần số",
        "biểu đồ cột với trục ngang biểu diễn tần số",
        "biểu đồ đoạn thẳng với trục đứng biểu diễn tần số"
      ],
      "explain": "Biểu đồ tần số dạng cột chính là biểu đồ cột với trục đứng biểu diễn tần số. II. Thông hiểu"
    },
    {
      "question": "Kết quả điều tra về số con của 30 gia đình thuộc một tổ dân phố được cho trong bảng sau: Mẫu giá trị trên có bao nhiêu giá trị khác nhau?",
      "answers": [
        "5",
        "3",
        "2",
        "4"
      ],
      "explain": "Mẫu giá trị đã cho có các giá trị là 0; 1; 2; 3; 4. Do đó mẫu giá trị đã cho có 5 giá trị khác nhau."
    },
    {
      "question": "Một cửa hàng đem cân một số bao gạo (đơn vị: kilogam), kết quả thu được ghi lại ở bảng sau: Khối lượng mỗi bao gạo nhận các giá trị là",
      "answers": [
        "40; 45; 50; 55; 60; 65",
        "45; 55; 60; 65",
        "4; 5; 8; 7; 9; 3",
        "40"
      ],
      "explain": "Khối lượng mỗi bao gạo nhận các giá trị là:40; 45; 50; 55; 60; 65.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Bảng khối lượng bao gạo và tần số",
        "params": {
          "tag": "Bảng khối lượng bao gạo và tần số",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 620 120\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><rect x=\"10\" y=\"10\" width=\"600\" height=\"100\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"10\" y1=\"60\" x2=\"610\" y2=\"60\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"160\" y1=\"10\" x2=\"160\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"235\" y1=\"10\" x2=\"235\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"310\" y1=\"10\" x2=\"310\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"385\" y1=\"10\" x2=\"385\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"460\" y1=\"10\" x2=\"460\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"535\" y1=\"10\" x2=\"535\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"85\" y=\"38\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">Kh&#x1ed1;i l&#x1b0;&#x1ee3;ng 1 bao</text><text x=\"85\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">T&#x1ea7;n s&#x1ed1;</text><text x=\"197.5\" y=\"38\" font-family=\"Arial, sans-serif\" font-size=\"16\" text-anchor=\"middle\" fill=\"#0f172a\">40</text><text x=\"197.5\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"16\" text-anchor=\"middle\" fill=\"#0f172a\">4</text><text x=\"272.5\" y=\"38\" font-family=\"Arial, sans-serif\" font-size=\"16\" text-anchor=\"middle\" fill=\"#0f172a\">45</text><text x=\"272.5\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"16\" text-anchor=\"middle\" fill=\"#0f172a\">5</text><text x=\"347.5\" y=\"38\" font-family=\"Arial, sans-serif\" font-size=\"16\" text-anchor=\"middle\" fill=\"#0f172a\">50</text><text x=\"347.5\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"16\" text-anchor=\"middle\" fill=\"#0f172a\">8</text><text x=\"422.5\" y=\"38\" font-family=\"Arial, sans-serif\" font-size=\"16\" text-anchor=\"middle\" fill=\"#0f172a\">55</text><text x=\"422.5\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"16\" text-anchor=\"middle\" fill=\"#0f172a\">7</text><text x=\"497.5\" y=\"38\" font-family=\"Arial, sans-serif\" font-size=\"16\" text-anchor=\"middle\" fill=\"#0f172a\">60</text><text x=\"497.5\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"16\" text-anchor=\"middle\" fill=\"#0f172a\">9</text><text x=\"572.5\" y=\"38\" font-family=\"Arial, sans-serif\" font-size=\"16\" text-anchor=\"middle\" fill=\"#0f172a\">65</text><text x=\"572.5\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"16\" text-anchor=\"middle\" fill=\"#0f172a\">3</text></svg>"
        }
      }
    },
    {
      "question": "Biểu đồ tần số sau đây biểu diễn số học sinh khối 9 đến thư viện của trường mượn sách vào các ngày trong tuần: Ngày nào trong tuần có 15 học sinh đến mượn sách của thư viện?",
      "answers": [
        "Thứ ba",
        "Thứ hai",
        "Thứ tư",
        "Thứ sáu"
      ],
      "explain": "Quan sát biểu đồ, ta thấy ngày có 15 học sinh đến mượn sách của thư viện là ngày thứ ba."
    },
    {
      "question": "Kết quả của 24 học sinh Quận A tham gia Cuộc thi Olympic cấp Thành phố được thống kê ở bảng tần số sau: Học sinh Quận A đạt giải nào nhiều nhất?",
      "answers": [
        "Giải Bạc",
        "Giải Vàng",
        "Giải Đồng",
        "Không đạt giải"
      ],
      "explain": "Quan sát bảng tần số, ta thấy học sinh Quận A đạt giải Bạc nhiều nhất với số lượng 10 học sinh. III. Vận dụng",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Bảng tần số xếp hạng học sinh",
        "params": {
          "tag": "Bảng tần số xếp hạng học sinh",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 520 120\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g font-family=\"Arial, sans-serif\" font-size=\"14\" text-anchor=\"middle\" dominant-baseline=\"central\"><rect x=\"10\" y=\"10\" width=\"140\" height=\"40\" fill=\"#f8fafc\" stroke=\"#1e293b\" stroke-width=\"1\"/><rect x=\"150\" y=\"10\" width=\"90\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1\"/><rect x=\"240\" y=\"10\" width=\"90\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1\"/><rect x=\"330\" y=\"10\" width=\"90\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1\"/><rect x=\"420\" y=\"10\" width=\"90\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1\"/><rect x=\"10\" y=\"50\" width=\"140\" height=\"40\" fill=\"#f8fafc\" stroke=\"#1e293b\" stroke-width=\"1\"/><rect x=\"150\" y=\"50\" width=\"90\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1\"/><rect x=\"240\" y=\"50\" width=\"90\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1\"/><rect x=\"330\" y=\"50\" width=\"90\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1\"/><rect x=\"420\" y=\"50\" width=\"90\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1\"/><text x=\"80\" y=\"30\" font-weight=\"bold\" fill=\"#0f172a\">Xếp hạng</text><text x=\"195\" y=\"30\" fill=\"#0f172a\">Vàng</text><text x=\"285\" y=\"30\" fill=\"#0f172a\">Bạc</text><text x=\"375\" y=\"30\" fill=\"#0f172a\">Đồng</text><text x=\"465\" y=\"30\" fill=\"#0f172a\">Không đạt giải</text><text x=\"80\" y=\"70\" font-weight=\"bold\" fill=\"#0f172a\">Tần số</text><text x=\"195\" y=\"70\" fill=\"#0f172a\">5</text><text x=\"285\" y=\"70\" fill=\"#0f172a\">10</text><text x=\"375\" y=\"70\" fill=\"#0f172a\">7</text><text x=\"465\" y=\"70\" fill=\"#0f172a\">5</text></g></svg>"
        }
      }
    },
    {
      "question": "Công ty A quyết định khen thưởng theo tuần cho các cửa hàng của mình. Điều kiệnđể một cửa hàng được khen thưởng là doanh thu mỗi tuần phải trên 50 triệu đồng. Bảngthống kê doanh thu trong một tuần của 40 cửa hàng thuộc công ty A như sau: Có bao nhiêu cửa hàng không được thưởng?",
      "answers": [
        "8",
        "32",
        "3",
        "9"
      ],
      "explain": "Điều kiệnđể một cửa hàng được khen thưởng là doanh thu mỗi tuần phải trên 50 triệu đồng. Quan sát bảng tần số, ta thấy: ⦁ Có 8 cửa hàng có doanh thu 45 triệu đồng (dưới 50 triệu đồng). ⦁ Các cửa hàng còn lại đều có doanh thu trên 50 triệu đồng. Vậy có 8 cửa hàng không được thưởng."
    },
    {
      "question": "Công ty A quyết định khen thưởng theo tuần cho các cửa hàng của mình. Điều kiệnđể một cửa hàng được khen thưởng là doanh thu mỗi tuần phải trên 50 triệu đồng. Bảngthống kê doanh thu trong một tuần của 40 cửa hàng thuộc công ty A như sau: Doanh thu (triệu đồng) 45 60 82 91 100 Tần số (số lượng cửa hàng) 8 5 15 9 3 Có bao nhiêu cửa hàng không được thưởng?",
      "answers": [
        "8",
        "9",
        "7",
        "10"
      ],
      "explain": "Điều kiệnđể một cửa hàng được khen thưởng là doanh thu mỗi tuần phải trên 50 triệu đồng. Quan sát bảng tần số, ta thấy: ⦁ Có 8 cửa hàng có doanh thu 45 triệu đồng (dưới 50 triệu đồng). ⦁ Các cửa hàng còn lại đều có doanh thu trên 50 triệu đồng. Vậy có 8 cửa hàng không được thưởng."
    },
    {
      "question": "Lớp 9C có 45 học sinh. Số học sinh nam đăng kí tham gia một số môn thể thao mà trường đề ra: bóng bàn, cầu lông, chạy bộ và bơi lội được biểu diễn ở biểu đồ tần số dưới đây. Mỗi học sinh nam đều phải đăng kí tham gia duy nhất một môn thể thao. Hỏi số học sinh nữ của lớp 9C là bao nhiêu? (Đơn vị: học sinh)",
      "answers": [
        "22",
        "23",
        "21",
        "24"
      ],
      "explain": "Quan sát biểu đồ, ta thấy: ⦁ Có 6 học sinh nam chọn môn bóng bàn. ⦁ Có 8 học sinh nam chọn môn cầu lông. ⦁ Có 5 học sinh nam chọn môn chạy bộ. ⦁ Có 4 học sinh nam chọn môn bơi lội. Suy ra lớp 9C có tổng cộng 6 + 8 + 5 + 4 = 23 (học sinh nam). Khi đó số học sinh nữ của lớp 9C là: 45 - 23 = 22 (học sinh nữ). Vậy lớp 9C có 22 học sinh nữ. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm tổng hợp Toán 9 Chương 6 Trắc nghiệm Toán 9 Bài 23: Bảng tần số tương đối và biểu đồ tần số tương đối Trắc nghiệm Toán 9 Bài 24: Bảng tần số, tần số tương đối ghép nhóm và biểu đồ Trắc nghiệm tổng hợp Toán 9 Chương 7 Trắc nghiệm Toán 9 Bài 25: Phép thử ngẫu nhiên và không gian mẫu Trắc nghiệm Toán 9 Bài 26: Xác suất của biến cố liên quan tới phép thử Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "23-1": [
    {
      "question": "Tần số tương đối còn được gọi là",
      "answers": [
        "tần suất",
        "tần số",
        "bảng tần số tương đối",
        "biểu đồ tần số tương đối"
      ],
      "explain": "Tần số tương đối còn được gọi là tần suất."
    },
    {
      "question": "Cho x₁ = 3 là một trong các giá trị khác nhau của mẫu dữ liệu cỡ n = 20. Biết rằng tần số của giá trị này làm₁ = 8. Khi đó tần số tương đối f₁của giá trị x₁ là",
      "answers": [
        "40%",
        "15%",
        "20%",
        "60%"
      ],
      "explain": "Ta có f₁ = m₁/n·100% = 8/20·100% = 40%."
    },
    {
      "question": "Điền vào chỗ trống: “... là ước lượng cho xác suất xuất hiện giá trị đó.”",
      "answers": [
        "Tần số tương đối của một giá trị",
        "Biểu đồ tần số tương đối",
        "Tần số của một giá trị",
        "Tần số tương đối của tất cả các giá trị"
      ],
      "explain": "Ta điền như sau: “Tần số tương đối của một giá trị là ước lượng cho xác suất xuất hiện giá trị đó.”"
    },
    {
      "question": "Dạng thường gặp của biểu đồ tần số tương đối là",
      "answers": [
        "biểu đổ cột và biểu đồ hình quạt tròn",
        "chỉ biểu đồ cột",
        "biểu đồ hình quạt tròn và biểu đồ đoạn thẳng",
        "biểu đồ cột, biểu đồ đoạn thẳng và biểu đồ hình quạt tròn"
      ],
      "explain": "Dạng thường gặp của biểu đồ tần số tương đối là biểu đồ cột và biểu đồ hình quạt tròn."
    },
    {
      "question": "Để xác định số đo cung tương ứng của các hình quạt dùng để biểu diễn tần số tương đối của kgiá trị, ta sử dụng công thức",
      "answers": [
        "360°·f_i,với i = 1,...,k",
        "180°·f_i, với i = 1,...,k",
        "(f_i)/(360°), với i = 1,...,k",
        "(f_i)/(180°), với i = 1,...,k"
      ],
      "explain": "Ta xác định số đo cung tương ứng của các hình quạt dùng để biểu diễn tần số tương đối của kgiá trị theo công thức 360°·f_i,với i = 1,.,k. II. Thông hiểu"
    },
    {
      "question": "Kết quả bài thi 200 câu trắc nghiệm Tiếng Anh trên Internet của 80 học sinh với thang điểm 2000 được ghi lại như sau: Có 3 học sinh được 880 điểm; 24 học sinh được 1450 điểm; 30 học sinh được 1650 điểm; 21 học sinh được 1800 điểm; 2 học sinh được 2000 điểm. Tần số tương đối của học sinh đạt được 2000 điểm là",
      "answers": [
        "2,5%",
        "25%",
        "80%",
        "2%"
      ],
      "explain": "Theo đề, ta có tổng cộng 80 học sinh có kết quả bài thi 200 câu trắc nghiệm Tiếng Anh trên Internet. Suy ra n = 80. Ta thấy số học sinh đạt được 2000 điểm có tần số m = 2. Do đó tần số tương đối của học sinh đạt được 2000 điểm là: f = m/n·100% = 2/80·100% = 2,5%."
    }
  ],
  "23-2": [
    {
      "question": "Kết quả đo tốc độ của các xe ô tô (đơn vị: km/h) khi đi qua một trạm quan sát được đo tốc độ ghi lại ở bảng sau: 60 54,2 61 43 54 55 60 45 60 48,8 48,8 53 53 45 60 53 55 54,2 45 55 Tần số tương đối của tốc độ xe ô tô từ 60 km/h trở lên là",
      "answers": [
        "25%",
        "5%",
        "75%",
        "20%"
      ],
      "explain": "Đọc số liệu ở bảng thống kê, ta thấy có tất cả 20 xe ô tô được đo tốc độ khi đi qua một trạm quan sát. Tức là, n = 20. Đọc số liệu ở bảng thống kê, ta thấy: ⦁ Có 1 xe ô tô có tốc độ 43 km/h. ⦁ Có 3 xe ô tô có tốc độ 45 km/h. ⦁ Có 2 xe ô tô có tốc độ 48,8 km/h. ⦁ Có 3 xe ô tô có tốc độ 53 km/h. ⦁ Có 1 xe ô tô có tốc độ 54 km/h. ⦁ Có 2 xe ô tô có tốc độ 54,2 km/h. ⦁ Có 3 xe ô tô có tốc độ 55 km/h. ⦁ Có 4 xe ô tô có tốc độ 60 km/h. ⦁ Có 1 xe ô tô có tốc độ 61 km/h. Như vậy có tất cả 5 xe ô tô có tốc độ từ 60 km/h trở lên, tức làm = 5. Do đó tần số tương đối của tốc độ xe ô tô từ 60 km/h trở lên là: f = m/n·100% = 5/20·100% = 25%. Vậy tần số tương đối của tốc độ xe ô tô từ 60 km/h trở lên là 25%."
    },
    {
      "question": "Biểu đồ hình quạt tròn dưới đây biểu diễn tần số tương đối của các ngôn ngữ lập trình được sử dụng khi viết 200 phần mềm của một công ty công nghệ. Biết rằng, mỗi phần mềm được viết bằng đúng một ngôn ngữ lập trình. Ngôn ngữ lập trình nào được sử dụng phổ biến nhất trong công ty trên khi viết 200 phần mềm?",
      "answers": [
        "Python",
        "JavaScript",
        "Java",
        "Ruby"
      ],
      "explain": "Quan sát biểu đồ, ta thấy ngôn ngữ lập trình được sử dụng phổ biến nhất khi viết 200 phần mềm là Python (chiếm 35%).",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Biểu đồ tần số tương đối của các ngôn ngữ lập trình",
        "params": {
          "tag": "Biểu đồ tần số tương đối của các ngôn ngữ lập trình",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 560 300\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><text x=\"280\" y=\"32\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#000000\">Biểu đồ tần số tương đối của các ngôn ngữ lập trình</text><g transform=\"translate(150, 155)\"><path d=\"M0,0 L0,-100 A100,100 0 1,1 95.1,-30.9 Z\" fill=\"#ffc107\"/><path d=\"M0,0 L95.1,-30.9 A100,100 0 0,1 -80.9,58.8 Z\" fill=\"#8bc34a\"/><path d=\"M0,0 L-80.9,58.8 A100,100 0 0,1 -95.1,-30.9 Z\" fill=\"#00b0ff\"/><path d=\"M0,0 L-95.1,-30.9 A100,100 0 0,1 -47.6,-88.2 Z\" fill=\"#ff0000\"/><path d=\"M0,0 L-47.6,-88.2 A100,100 0 0,1 0,-100 Z\" fill=\"#9c27b0\"/><text x=\"40\" y=\"-30\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#ffffff\" font-weight=\"bold\">35%</text><text x=\"-25\" y=\"65\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#ffffff\" font-weight=\"bold\">30%</text><text x=\"-70\" y=\"20\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#ffffff\" font-weight=\"bold\">18%</text><text x=\"-65\" y=\"-50\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#ffffff\" font-weight=\"bold\">10%</text><text x=\"-30\" y=\"-80\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#ffffff\" font-weight=\"bold\">7%</text></g><g transform=\"translate(350, 80)\"><rect x=\"0\" y=\"0\" width=\"14\" height=\"14\" fill=\"#ffc107\"/><text x=\"24\" y=\"12\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#000000\">Python</text><rect x=\"0\" y=\"35\" width=\"14\" height=\"14\" fill=\"#8bc34a\"/><text x=\"24\" y=\"47\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#000000\">JavaScript</text><rect x=\"0\" y=\"70\" width=\"14\" height=\"14\" fill=\"#00b0ff\"/><text x=\"24\" y=\"82\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#000000\">Java</text><rect x=\"0\" y=\"105\" width=\"14\" height=\"14\" fill=\"#ff0000\"/><text x=\"24\" y=\"117\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#000000\">Ruby</text><rect x=\"0\" y=\"140\" width=\"14\" height=\"14\" fill=\"#9c27b0\"/><text x=\"24\" y=\"152\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#000000\">Các ngôn ngữ lập</text><text x=\"24\" y=\"172\" font-family=\"Arial, sans-serif\" font-size=\"16\" fill=\"#000000\">trình khác</text></g></svg>"
        }
      }
    },
    {
      "question": "Cho bảng tần số tương đối thống kê về phần trăm học sinh xếp kết quả rèn luyện loại Tốt, Khá, Đạt, Chưa đạt của một trường THCS như sau: Giá trị Tốt Khá Đạt Chưa đạt Tần số tương đối (%) 80 10 8 2 Tần số tương đối của xếp loại Khá là",
      "answers": [
        "10%",
        "80%",
        "8%",
        "2%"
      ],
      "explain": "Quan sát bảng tần số tương đối, ta thấy tần số tương đối của giá trị Khá là 10%. III. Vận dụng"
    },
    {
      "question": "Thống kê về phần trăm khối lượng các loại hoa quả bán được trong một tháng của một cửa hàng được ghi lại như sau: 25% khối lượng bán được là Cam; 32% khối lượng bán được là Xoài; 10% là Thanh Long; còn lại là Ổi. Biết tổng khối lượng hoa quả bán được trong tháng đó là 200 kg. Khi đó khối lượng Ổi đã bán là",
      "answers": [
        "66 kg",
        "133 kg",
        "33 kg",
        "166 kg"
      ],
      "explain": "Gọi m₄ (kg) là khối lượng Ổi bán được trong tháng đó và f₄(%) là tần số tương đối của khối lượng bán được là Ổi. Vì tổng khối lượng hoa quả bán được trong tháng đó là 200 kg nên ta có n = 200 (kg). Tần số tương đối của khối lượng Ổi bán được trong một tháng là: 100%-25%-32%-10% = 33%. Tức là, f₄ = 33%. Suy ra m₄ = 200·33% = 66(kg). Do đó khối lượng Ổi đã bán là 66 kg."
    },
    {
      "question": "Một địa phương cho trẻ em từ 12 tháng tuổi trở lên tiêm vacxin viêm não Nhật Bản và được thống kê số mũi tiêm vacxin viêm não Nhật Bản của 50 trẻ em từ 12 tháng tuổi đến 24 tháng tuổi tại địa phương này như sau: Số mũi tiêm 0 1 2 3 Số trẻ được tiêm 5 20 16 9 Khi vẽ biểu đồ tròn, số đo cung tương ứng của hình quạt biểu diễn tần số tương ứng cho số trẻ được tiêm 1 mũi là bao nhiêu độ?",
      "answers": [
        "144",
        "145",
        "143",
        "146"
      ],
      "explain": "Ta có: n = 50. Tần số tương đối của số trẻ được tiêm 1 mũi là: f₂ = 20/50.100% = 40%. Số đo cung tương ứng của hình quạt biểu diễn tần số tương ứng cho số trẻ được tiêm 1 mũi là: 360°.f₂ = 360°.40% = 144°."
    },
    {
      "question": "Cho bảng tần số tương đối sau về các loại sách trong tủ sách thư viện một trường học. Biết số sách tham khảo bằng số sách giáo khoa và sách giáo khoa có 140 cuốn. Loại sách Sách tham khảo Sách giáo khoa Sách truyện Các loại sách khác Tần số tương đối ... ... 40% 4% Hãy cho biết trong tủ sách trường học đó có tất cả bao nhiêu cuốn sách các loại?",
      "answers": [
        "500",
        "501",
        "499",
        "502"
      ],
      "explain": "Gọi n là tổng số cuốn sách các.ó trong tủ sách của trường học. Tổng số sách tham khảo và số sách giáo khoa là: 140 + 140 = 280 (cuốn). Suy ra m = 280. Tổng tần số tương đối của số sách tham khảo và số sách giáo khoa là: 100% - 40% - 4% = 56%. Suy ra f = 56%. Do đó n = 280: 56% = 500. Suy ra trong tủ sách trường học đó có tất cả 500 cuốn sách các loại. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 22: Bảng tần số và biểu đồ tần số Trắc nghiệm Toán 9 Bài 24: Bảng tần số, tần số tương đối ghép nhóm và biểu đồ Trắc nghiệm tổng hợp Toán 9 Chương 7 Trắc nghiệm Toán 9 Bài 25: Phép thử ngẫu nhiên và không gian mẫu Trắc nghiệm Toán 9 Bài 26: Xác suất của biến cố liên quan tới phép thử Trắc nghiệm tổng hợp Toán 9 Chương 8 Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "24-1": [
    {
      "question": "Nhóm số liệu là nhóm gồm các số liệu",
      "answers": [
        "lớn hơn hoặc bằng a và nhỏ hơn b",
        "lớn hơn a và nhỏ hơn b",
        "lớn hơn a và nhỏ hơn hoặc bằng b",
        "lớn hơn hoặc bằng a và nhỏ hơn hoặc bằng b"
      ],
      "explain": "Nhóm số liệu là nhóm gồm các số liệu lớn hơn hoặc bằng a và nhỏ hơn b"
    },
    {
      "question": "Biểu đồ tần số tương đối ghép nhóm dạng cột là",
      "answers": [
        "biểu đồ gồm các cột liền nhau dùng để biểu diễn bảng tần số tương đối ghép nhóm",
        "biểu đồ gồm các cột dùng để biểu diễn bảng tần số",
        "biểu đồ gồm các cột liền nhau dùng để biểu diễn bảng tần số tương đối",
        "biểu đồ gồm các cột dùng để biểu diễn bảng tần số tương đối ghép nhóm"
      ],
      "explain": "Biểu đồ tần số tương đối ghép nhóm dạng cột là biểu đồ gồm các cột liền nhau dùng để biểu diễn bảng tần số tương đối ghép nhóm."
    },
    {
      "question": "Công thức tính giá trị đại diện của nhóm là",
      "answers": [
        "x_i = (a_i + a_i + 1)/(2)",
        "x_i = a_i + 1-a_i",
        "x_i = a_i + 1 + a_i",
        "x_i = (a_i-a_i + 1)/(2)"
      ],
      "explain": "Công thức tính giá trị đại diện của nhóm là: x_i = (a_i + a_i + 1)/(2). với i = 1,2,.,k."
    },
    {
      "question": "Trục ngang của biểu đồ tần số tương đối ghép nhóm dạng cột xác định",
      "answers": [
        "các nhóm số liệu cần biểu diễn",
        "tần số tương đối của nhóm số liệu",
        "đơn vị độ dài phù hợp với các tần số tương đối",
        "tiêu đề cho biểu đồ"
      ],
      "explain": "Trục ngang của biểu đồ tần số tương đối ghép nhóm dạng cột xác định các nhóm số liệu cần biểu diễn."
    },
    {
      "question": "Trục ngang của biểu đồ tần số tương đối ghép nhóm dạng đoạn thẳng dùng để",
      "answers": [
        "biểu diễn các giá trị đại diện cho các nhóm số liệu",
        "thể hiện tần số tương đối",
        "biểu diễn các nhóm số liệu",
        "tiêu đề cho biểu đồ"
      ],
      "explain": "Trục ngang của biểu đồ tần số tương đối ghép nhóm dạng đoạn thẳng dùng để biểu diễn các giá trị đại diện cho các nhóm số liệu. II. Thông hiểu"
    },
    {
      "question": "Bạn Hà ghi lại cự li nhảy xa của các bạn trong câu lạc bộ thể thao ở bảng tần số ghép nhóm sau (đơn vị: mét): Trong bảng tần số ghép nhóm, có bao nhiêu nhóm số liệu?",
      "answers": [
        "4 nhóm",
        "3 nhóm",
        "5 nhóm",
        "8 nhóm"
      ],
      "explain": "Quan sát bảng tần số ghép nhóm, ta thấy có 4 nhóm số liệu là:"
    }
  ],
  "24-2": [
    {
      "question": "Khối lượng (đơn vị: gam) của 32 củ khoai tây thu được được ghi lại trong bảng tần số tương đối ghép nhóm sau: Một củ khoai tây có khối lượng 86 gam. Vậy củ khoai tây đó nằm ở nhóm số liệu nào?",
      "answers": [
        "[80; 90)",
        "[70; 80)",
        "[90; 100)",
        "[100; 110)"
      ],
      "explain": "Vì 86 ∈ [80; 90) nên củ khoai tây đó nằm ở nhóm số liệu [80; 90)",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Bảng tần số tương đối ghép nhóm khối lượng củ khoai tây",
        "params": {
          "tag": "Bảng tần số tương đối ghép nhóm khối lượng củ khoai tây",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 650 110\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g font-family=\"Arial, sans-serif\" font-size=\"14\" text-anchor=\"middle\" dominant-baseline=\"central\"><rect x=\"10\" y=\"10\" width=\"150\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"85\" y=\"30\" font-weight=\"bold\" fill=\"#0f172a\">Khối lượng</text><rect x=\"160\" y=\"10\" width=\"95\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"207.5\" y=\"30\" fill=\"#0f172a\">[70;80)</text><rect x=\"255\" y=\"10\" width=\"95\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"302.5\" y=\"30\" fill=\"#0f172a\">[80;90)</text><rect x=\"350\" y=\"10\" width=\"100\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"400\" y=\"30\" fill=\"#0f172a\">[90;100)</text><rect x=\"450\" y=\"10\" width=\"100\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"500\" y=\"30\" fill=\"#0f172a\">[100;110)</text><rect x=\"550\" y=\"10\" width=\"90\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"595\" y=\"30\" fill=\"#0f172a\">[110;120)</text><rect x=\"10\" y=\"50\" width=\"150\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"85\" y=\"70\" font-weight=\"bold\" fill=\"#0f172a\">Tần số tương đối</text><rect x=\"160\" y=\"50\" width=\"95\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"207.5\" y=\"70\" fill=\"#0f172a\">6,25%</text><rect x=\"255\" y=\"50\" width=\"95\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"302.5\" y=\"70\" fill=\"#0f172a\">18,75%</text><rect x=\"350\" y=\"50\" width=\"100\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"400\" y=\"70\" fill=\"#0f172a\">37,5%</text><rect x=\"450\" y=\"50\" width=\"100\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"500\" y=\"70\" fill=\"#0f172a\">25%</text><rect x=\"550\" y=\"50\" width=\"90\" height=\"40\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"595\" y=\"70\" fill=\"#0f172a\">12,5%</text></g></svg>"
        }
      }
    },
    {
      "question": "Giáo viên chủ nhiệm lớp 9A đã thống kê lại số buổi nghỉ học của các học sinh trong một năm học như sau: Giá trị đại diện của nhóm [8; 12) là",
      "answers": [
        "6,5",
        "10",
        "12",
        "13"
      ],
      "explain": "Giá trị đại diện của nhóm [8; 12) là: x₃ = (8 + 12)/(2) = 10. Do đó giá trị đại diện của nhóm [8; 12) là 10.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Bảng thống kê số buổi nghỉ học",
        "params": {
          "tag": "Bảng thống kê số buổi nghỉ học",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 520 120\"><rect width=\"100%\" height=\"100%\" rx=\"4\" fill=\"#ffffff\"/><rect x=\"10\" y=\"10\" width=\"500\" height=\"100\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"210\" y1=\"10\" x2=\"210\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"285\" y1=\"10\" x2=\"285\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"360\" y1=\"35\" x2=\"360\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"435\" y1=\"35\" x2=\"435\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"10\" y1=\"60\" x2=\"510\" y2=\"60\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"285\" y1=\"35\" x2=\"510\" y2=\"35\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"110\" y=\"38\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">Số buổi nghỉ học</text><text x=\"110\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">Số lượt học sinh nghỉ học</text><text x=\"247.5\" y=\"27\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\" text-anchor=\"middle\">[0;4)</text><text x=\"322.5\" y=\"27\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\" text-anchor=\"middle\">[4;8)</text><text x=\"397.5\" y=\"27\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\" text-anchor=\"middle\">[8;12)</text><text x=\"472.5\" y=\"27\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\" text-anchor=\"middle\">[12;16)</text><text x=\"247.5\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\" text-anchor=\"middle\">8</text><text x=\"322.5\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\" text-anchor=\"middle\">12</text><text x=\"397.5\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\" text-anchor=\"middle\">13</text><text x=\"472.5\" y=\"88\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\" text-anchor=\"middle\">7</text></svg>"
        }
      }
    },
    {
      "question": "Trong một kỳ thi học sinh giỏi Toán (thang điểm 20) của 50 học sinh, kết quả được cho bởi biểu đồ sau: Tần số của nhóm thí sinh có điểm thi thấp nhất là",
      "answers": [
        "3",
        "1",
        "5",
        "18"
      ],
      "explain": "Quan sát biểu đồ, ta thấy nhóm thí sinh có điểm thi thấp nhất là [8; 10) có tần số là 3. III. Vận dụng"
    },
    {
      "question": "Bảng sau ghi lại thời gian một bác sĩ khám cho một số bệnh nhân (đơn vị: phút): Thời gian bác sĩ khám cho bệnh nhân chủ yếu là",
      "answers": [
        "Từ 5 đến dưới 6,5 phút hoặc từ 6,5 đến dưới 8 phút",
        "Từ 5 đến dưới 6,5 phút",
        "Từ 6,5 đến dưới 8 phút",
        "Từ 5 đến dưới 8 phút"
      ],
      "explain": "Quan sát bảng tần số ghép nhóm, ta thấy thời gian bác sĩ khám cho bệnh nhân chủ yếu trong khoảng từ 5 đến dưới 6,5 phút (với tần số là 6 bệnh nhân) hoặc từ 6,5 đến dưới 8 phút (với tần số là 6 bệnh nhân).",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Bảng thời gian khám bệnh",
        "params": {
          "tag": "Bảng thời gian khám bệnh",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 650 140\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#000000\" text-anchor=\"middle\" dominant-baseline=\"central\"><rect x=\"20\" y=\"20\" width=\"120\" height=\"45\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"80\" y=\"42\" font-weight=\"bold\">Thời gian</text><rect x=\"140\" y=\"20\" width=\"100\" height=\"45\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"190\" y=\"42\">[5;6,5)</text><rect x=\"240\" y=\"20\" width=\"100\" height=\"45\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"290\" y=\"42\">[6,5;8)</text><rect x=\"340\" y=\"20\" width=\"100\" height=\"45\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"390\" y=\"42\">[8;9,5)</text><rect x=\"440\" y=\"20\" width=\"100\" height=\"45\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"490\" y=\"42\">[9,5;11)</text><rect x=\"540\" y=\"20\" width=\"90\" height=\"45\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"585\" y=\"42\">[11;12,5)</text><rect x=\"20\" y=\"65\" width=\"120\" height=\"45\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"80\" y=\"87\" font-weight=\"bold\">Tần số</text><rect x=\"140\" y=\"65\" width=\"100\" height=\"45\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"190\" y=\"87\">6</text><rect x=\"240\" y=\"65\" width=\"100\" height=\"45\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"290\" y=\"87\">6</text><rect x=\"340\" y=\"65\" width=\"100\" height=\"45\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"390\" y=\"87\">4</text><rect x=\"440\" y=\"65\" width=\"100\" height=\"45\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"490\" y=\"87\">1</text><rect x=\"540\" y=\"65\" width=\"90\" height=\"45\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/><text x=\"585\" y=\"87\">3</text></g></svg>"
        }
      }
    },
    {
      "question": "Số tiền (đơn vị: triệu đồng) chi tiêu cho tiền học phí trong một tháng của 20 hộ gia đình được thống kê ở biểu đồ sau: Số tiền chi tiêu cho tiền học phí trong một tháng từ 1 đến dưới 2 triệu đồng chiếm bao nhiêu phần trăm?",
      "answers": [
        "23,3",
        "23,4",
        "23,2",
        "23,5"
      ],
      "explain": "Quan sát biểu đồ, ta thấy giá trị đại diện cho nhóm [1; 2) là 1,5 có tần số tương đối là 23,3%. Do đó số tiền chi tiêu cho tiền học phí trong một tháng từ 1 đến dưới 2 triệu đồng chiếm 23,3%.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Biểu đồ tần số tương đối chi tiêu học phí",
        "params": {
          "tag": "Biểu đồ tần số tương đối chi tiêu học phí",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 340\">\n  <rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/>\n  <text x=\"300\" y=\"28\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#000000\">Chi tiêu tiền học phí trong một tháng</text>\n  \n  <!-- Grid lines -->\n  <line x1=\"80\" y1=\"55\" x2=\"520\" y2=\"55\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n  <line x1=\"80\" y1=\"85\" x2=\"520\" y2=\"85\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n  <line x1=\"80\" y1=\"115\" x2=\"520\" y2=\"115\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n  <line x1=\"80\" y1=\"145\" x2=\"520\" y2=\"145\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n  <line x1=\"80\" y1=\"175\" x2=\"520\" y2=\"175\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n  <line x1=\"80\" y1=\"205\" x2=\"520\" y2=\"205\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n  <line x1=\"80\" y1=\"235\" x2=\"520\" y2=\"235\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n  \n  <!-- Y Axis -->\n  <line x1=\"80\" y1=\"55\" x2=\"80\" y2=\"235\" stroke=\"#000000\" stroke-width=\"1.5\"/>\n  <polygon points=\"80,45 76,55 84,55\" fill=\"#000000\"/>\n  \n  <!-- X Axis -->\n  <line x1=\"80\" y1=\"235\" x2=\"540\" y2=\"235\" stroke=\"#000000\" stroke-width=\"1.5\"/>\n  <polygon points=\"550,235 540,231 540,239\" fill=\"#000000\"/>\n  \n  <!-- Y Labels -->\n  <text x=\"68\" y=\"239\" font-family=\"Arial, sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#000000\">0%</text>\n  <text x=\"68\" y=\"209\" font-family=\"Arial, sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#000000\">5%</text>\n  <text x=\"68\" y=\"179\" font-family=\"Arial, sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#000000\">10%</text>\n  <text x=\"68\" y=\"149\" font-family=\"Arial, sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#000000\">15%</text>\n  <text x=\"68\" y=\"119\" font-family=\"Arial, sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#000000\">20%</text>\n  <text x=\"68\" y=\"89\" font-family=\"Arial, sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#000000\">25%</text>\n  <text x=\"68\" y=\"59\" font-family=\"Arial, sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#000000\">30%</text>\n  <text x=\"68\" y=\"35\" font-family=\"Arial, sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#000000\">35%</text>\n  <text x=\"68\" y=\"15\" font-family=\"Arial, sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#000000\">40%</text>\n  \n  <!-- Axis Title Y -->\n  <text x=\"30\" y=\"145\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" transform=\"rotate(-90, 30, 145)\" fill=\"#000000\">Tần số tương đối (%)</text>\n  \n  <!-- Axis Title X -->\n  <text x=\"310\" y=\"305\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#000000\">Số tiền (triệu đồng)</text>\n  \n  <!-- X Labels -->\n  <text x=\"160\" y=\"260\" font-family=\"Arial, sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#000000\">0.5</text>\n  <text x=\"270\" y=\"260\" font-family=\"Arial, sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#000000\">1.5</text>\n  <text x=\"380\" y=\"260\" font-family=\"Arial, sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#000000\">2.5</text>\n  <text x=\"490\" y=\"260\" font-family=\"Arial, sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#000000\">3.5</text>\n  \n  <!-- Dashed lines -->\n  <line x1=\"160\" y1=\"235\" x2=\"160\" y2=\"149\" stroke=\"#000000\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/>\n  <line x1=\"270\" y1=\"235\" x2=\"270\" y2=\"115\" stroke=\"#000000\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/>\n  <line x1=\"380\" y1=\"235\" x2=\"380\" y2=\"103\" stroke=\"#000000\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/>\n  <line x1=\"490\" y1=\"235\" x2=\"490\" y2=\"49\" stroke=\"#000000\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/>\n  \n  <!-- Graph line and points -->\n  <polyline points=\"160,149 270,115 380,103 490,49\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n  \n  <!-- Data points (diamonds) -->\n  <polygon points=\"160,141 168,149 160,157 152,149\" fill=\"#2563eb\"/>\n  <polygon points=\"270,107 278,115 270,123 262,115\" fill=\"#2563eb\"/>\n  <polygon points=\"380,95 388,103 380,111 372,103\" fill=\"#2563eb\"/>\n  <polygon points=\"490,41 498,49 490,57 482,49\" fill=\"#2563eb\"/>\n  \n  <!-- Data labels -->\n  <text x=\"160\" y=\"132\" font-family=\"Arial, sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#000000\">15%</text>\n  <text x=\"270\" y=\"98\" font-family=\"Arial, sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#000000\">23.3%</text>\n  <text x=\"380\" y=\"86\" font-family=\"Arial, sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#000000\">26%</text>\n  <text x=\"490\" y=\"32\" font-family=\"Arial, sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#000000\">35.7%</text>\n</svg>"
        }
      }
    },
    {
      "question": "Điểm thi giữa kì môn Tiếng Anh lớp 9A biểu diễn bởi biểu đồ sau. Biết rằng số học sinh có điểm thuộc nhóm [5,5; 7) là 5 học sinh. Tổng số học sinh lớp 9A là bao nhiêu?",
      "answers": [
        "40",
        "41",
        "39",
        "42"
      ],
      "explain": "Gọi n là số học sinh của lớp 9A. Theo đề, ta có số học sinh có điểm thuộc nhóm [5,5; 7) là 5 học sinh. Suy ra m₂ = 5. Quan sát biểu đồ, ta thấy nhóm [5,5; 7) có tần số tương đối là 12,5%. Tức là, f₂ = 12,5%. Do đó n = 5:12,5% = 40. Vậy lớp 9A có tất cả 40 học sinh. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 23: Bảng tần số tương đối và biểu đồ tần số tương đối Trắc nghiệm tổng hợp Toán 9 Chương 7 Trắc nghiệm Toán 9 Bài 25: Phép thử ngẫu nhiên và không gian mẫu Trắc nghiệm Toán 9 Bài 26: Xác suất của biến cố liên quan tới phép thử Trắc nghiệm tổng hợp Toán 9 Chương 8 Trắc nghiệm Toán 9 Bài 27: Góc nội tiếp Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Biểu đồ điểm thi môn Tiếng Anh lớp 9A",
        "params": {
          "tag": "Biểu đồ điểm thi môn Tiếng Anh lớp 9A",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 500 350\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><text x=\"250\" y=\"30\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"bold\" fill=\"#000000\">Điểm thi giữa kì môn Tiếng Anh lớp 9A</text><line x1=\"70\" y1=\"270\" x2=\"450\" y2=\"270\" stroke=\"#000000\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><line x1=\"70\" y1=\"270\" x2=\"70\" y2=\"60\" stroke=\"#000000\" stroke-width=\"1.5\" marker-end=\"url(#arrow)\"/><defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"5\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 0 L 10 5 L 0 10 z\" fill=\"#000000\"/></marker></defs><line x1=\"70\" y1=\"230\" x2=\"440\" y2=\"230\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><line x1=\"70\" y1=\"190\" x2=\"440\" y2=\"190\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><line x1=\"70\" y1=\"150\" x2=\"440\" y2=\"150\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><line x1=\"70\" y1=\"110\" x2=\"440\" y2=\"110\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><line x1=\"70\" y1=\"70\" x2=\"440\" y2=\"70\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"55\" y=\"274\" font-family=\"Arial\" font-size=\"12\" fill=\"#000000\">0%</text><text x=\"50\" y=\"234\" font-family=\"Arial\" font-size=\"12\" fill=\"#000000\">10%</text><text x=\"50\" y=\"194\" font-family=\"Arial\" font-size=\"12\" fill=\"#000000\">20%</text><text x=\"50\" y=\"154\" font-family=\"Arial\" font-size=\"12\" fill=\"#000000\">30%</text><text x=\"50\" y=\"114\" font-family=\"Arial\" font-size=\"12\" fill=\"#000000\">40%</text><text x=\"50\" y=\"74\" font-family=\"Arial\" font-size=\"12\" fill=\"#000000\">60%</text><text x=\"420\" y=\"300\" font-family=\"Arial\" font-size=\"14\" font-weight=\"bold\" fill=\"#000000\">Điểm</text><text x=\"30\" y=\"160\" font-family=\"Arial\" font-size=\"13\" font-weight=\"bold\" fill=\"#000000\" transform=\"rotate(-90 30 160)\">Tần số tương đối (%)</text><rect x=\"70\" y=\"220\" width=\"65\" height=\"50\" fill=\"#0080cc\" stroke=\"#d4af37\" stroke-width=\"1.5\"/><text x=\"93\" y=\"208\" font-family=\"Arial\" font-size=\"13\" fill=\"#000000\">12.5%</text><rect x=\"135\" y=\"220\" width=\"65\" height=\"50\" fill=\"#0080cc\" stroke=\"#d4af37\" stroke-width=\"1.5\"/><text x=\"158\" y=\"208\" font-family=\"Arial\" font-size=\"13\" fill=\"#000000\">12.5%</text><rect x=\"200\" y=\"90\" width=\"85\" height=\"180\" fill=\"#0080cc\" stroke=\"#d4af37\" stroke-width=\"1.5\"/><text x=\"232\" y=\"78\" font-family=\"Arial\" font-size=\"13\" fill=\"#000000\">50%</text><rect x=\"285\" y=\"170\" width=\"95\" height=\"100\" fill=\"#0080cc\" stroke=\"#d4af37\" stroke-width=\"1.5\"/><text x=\"320\" y=\"158\" font-family=\"Arial\" font-size=\"13\" fill=\"#000000\">25%</text><text x=\"70\" y=\"290\" font-family=\"Arial\" font-size=\"12\" fill=\"#000000\">4</text><text x=\"135\" y=\"290\" font-family=\"Arial\" font-size=\"12\" fill=\"#000000\">5.5</text><text x=\"200\" y=\"290\" font-family=\"Arial\" font-size=\"12\" fill=\"#000000\">7</text><text x=\"285\" y=\"290\" font-family=\"Arial\" font-size=\"12\" fill=\"#000000\">8.5</text><text x=\"380\" y=\"290\" font-family=\"Arial\" font-size=\"12\" fill=\"#000000\">10</text></svg>"
        }
      }
    }
  ],
  "25-1": [
    {
      "question": "Phát biểu đúng nhất trong các phát biểu sau là",
      "answers": [
        "Tập hợp tất cả các kết quả có thể xảy ra của một phép thử được gọi là không gian mẫu của phép thử đó",
        "Tập hợp tất cả các kết quả không thể xảy ra của một phép thử được gọi là không gian mẫu của phép thử đó",
        "Tập hợp các kết quả có thể xảy ra của một phép thử với khả năng xuất hiện như nhau được gọi là không gian mẫu của phép thử đó",
        "Tập hợp tất cả các kết quả không thể xảy ra của một phép thử với khả năng xuất hiện như nhau được gọi là không gian mẫu của phép thử đó"
      ],
      "explain": "Tập hợp các kết quả có thể xảy ra của một phép thử được gọi là không gian mẫu của phép thử đó."
    },
    {
      "question": "Ký hiệu không gian mẫu của phép thử là",
      "answers": [
        "Ω",
        "α",
        "β",
        "℧"
      ],
      "explain": "Không gian mẫu của phép thử được ký hiệu là Ω."
    },
    {
      "question": "Trong các thí nghiệm sau, thí nghiệm nào không phải là phép thử ngẫu nhiên?",
      "answers": [
        "Bỏ hai viên bi xanh và ba viên bi đỏ trong một chiếc hộp, sau đó lấy từng viên một để đếm xem có tất cả bao nhiêu viên bi",
        "Gieo đồng xu xem đồng xu đó xuất hiện mặt ngửa hay mặt sấp",
        "Gieo hai đồng xu và xem có mấy đồng tiền lật ngửa",
        "Chọn bất kì 1 học sinh trong lớp và xem là nam hay nữ"
      ],
      "explain": "Theo định nghĩa, ta có phép thử ngẫu nhiên là những phép thử mà ta không thể đoán trước kết quả của nó, mặc dù đã biết được tập hợp tất cả các kết quả của phép thử đó.không phải là phép thử vì ta biết chắc chắn kết quả chỉ có thể là một số cụ thể số bi xanh và số bi đỏ."
    },
    {
      "question": "Gieo một con xúc xắc cân đối và đồng chất. Không gian mẫu của phép thử có số phần tử là",
      "answers": [
        "6",
        "3",
        "4",
        "5"
      ],
      "explain": "Không gian mẫu của phép thử là Vậy không gian mẫu của phép thử có 6 phần tử."
    },
    {
      "question": "Bạn An lấy ngẫu nhiên một số tự nhiên có 1 chữ số. Số phần tử của không gian mẫu của phép thử là",
      "answers": [
        "10",
        "4",
        "8",
        "9"
      ],
      "explain": "Không gian mẫu của phép thử là Vậy không gian mẫu của phép thử có 10 phần tử. II. Thông hiểu"
    },
    {
      "question": "Mỗi đồng xu có 2 mặt sấp (S) và ngửa (N). Gieo ngẫu nhiên 2 đồng xu thì không gian mẫu của phép thử có số phần tử là",
      "answers": [
        "4",
        "2",
        "6",
        "10"
      ],
      "explain": "Bảng kết quả có thể xảy ra của phép thử gieo 2 đồng xu: Không gian mẫu của phép thử là Vậy không gian mẫu của phép thử có 4 phần tử."
    },
    {
      "question": "Xét phép thử tung con xúc xắc 6 mặt hai lần. Số phần tử của không gian mẫu là",
      "answers": [
        "36",
        "40",
        "38",
        "35"
      ],
      "explain": "Bảng kết quả có thể xảy ra của phép thử gieo 2 con xúc xắc: Không gian mẫu của phép thử là tập hợp các ô trong bảng. Không gian mẫu của phép thử là Vậy không gian mẫu của phép thử có 36 phần tử."
    },
    {
      "question": "Không gian mẫu của phép thử “Bạn An liệt kê các số có 2 chữ số chia hết cho 5” có bao nhiêu phần tử?",
      "answers": [
        "18 phần tử",
        "17 phần tử",
        "19 phần tử",
        "20 phần tử"
      ],
      "explain": "Không gian mẫu của phép thử là Kích thước không gian mẫu của phép thử là (95-10)/(5) + 1 = 18 (phần tử). Vậy không gian mẫu của phép thử có 18 phần tử."
    },
    {
      "question": "Một hộp chứa 1 quả bóng màu đỏ, 1 quả bóng màu trắng và 1 quả bóng màu xanh. Lấy ngẫu nhiên một quả bóng trong hộp, ghi lại màu của quả bóng, sau đó lấy tiếp một quả bóng trong hộp rồi lại ghi lại màu quả bóng. Không gian mẫu của phép thử có bao nhiêu phần tử?",
      "answers": [
        "6 phần tử",
        "3 phần tử",
        "9 phần tử",
        "12 phần tử"
      ],
      "explain": "Ta liệt kê được tất cả các kết quả có thể của phép thử bằng cách lập bảng sau: Vì màu của quả bóng trong hai lần lấy ra không trùng nhau nên các kết quả bị gạch đi trong bảng không thuộc không gian mẫu của phép thử. Không gian mẫu của phép thử có 6 phần tử gồm các ô không bị gạch trong bảng."
    },
    {
      "question": "Một hộp có 15 chiếc thẻ cùng loại, mỗi thẻ được ghi một trong các số 1,2,3,...,15; hai thẻ khác nhau thì ghi hai số khác nhau. Xét phép thử „Rút ngẫu nhiên một thẻ trong hộp“. Không gian mẫu của phép thử đó là",
      "answers": [
        "A. Ω = {1; 2; 3; 4; 5; 6; 7; 8; 9; 10; 11; 12; 13; 14; 15}.",
        "B. Ω = {1; 2; 3; 4; 5; 7; 8; 9; 10; 11; 12; 13}.",
        "C. Ω = {1; 2; 3; 4; 5; 6; 7; 8; 9; 11; 12; 15}.",
        "D. Ω = {0; 1; 2; 3; 4; 5; 6; 7; 8; 9; 10; 11; 12; 13; 14; 15}."
      ],
      "explain": "Không gian mẫu của phép thử đó là III. Vận dụng",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Cac phuong an khong gian mau",
        "params": {
          "tag": "Cac phuong an khong gian mau",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><text x=\"20\" y=\"35\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">A. Ω = {1; 2; 3; 4; 5; 6; 7; 8; 9; 10; 11; 12; 13; 14; 15} .</text><text x=\"20\" y=\"85\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">B. Ω = {1; 2; 3; 4; 5; 7; 8; 9; 10; 11; 12; 13} .</text><text x=\"20\" y=\"135\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">C. Ω = {1; 2; 3; 4; 5; 6; 7; 8; 9; 11; 12; 15} .</text><text x=\"20\" y=\"185\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\">D. Ω = {0; 1; 2; 3; 4; 5; 6; 7; 8; 9; 10; 11; 12; 13; 14; 15} .</text></svg>"
        }
      }
    },
    {
      "question": "Gieo một đồng xu 3 lần. Không gian mẫu của phép thử ngẫu nhiên này gồm bao nhiêu phần tử?",
      "answers": [
        "8",
        "9",
        "7",
        "10"
      ],
      "explain": "Bảng kết quả có thể xảy ra của phép thử gieo một đồng xu trong 2 lần: Bảng kết quả có thể xảy ra của phép thử gieo 3 đồng xu: Vậy không gian mẫu của phép thử là {NNN; SSS; NNS; SSN; NSN; SNS; NSS; SNN}. Do đó, không gian mẫu của phép thử gồm 8 phần tử."
    }
  ],
  "26-1": [
    {
      "question": "Cho phép thử T, xét biến cố E. Kết quả của phép thử T làm cho biến cố E xảy ra được gọi là",
      "answers": [
        "Kết quả thuận lợi cho E",
        "Kết quả đúng với E",
        "Kết quả phù hợp với E",
        "Kết quả của E"
      ],
      "explain": "Kết quả của phép thử T làm cho biến cố E xảy ra được gọi là kết quả thuận lợi cho E."
    },
    {
      "question": "Giả sử các kết quả có thể của phép thử T là đồng khả năng xảy ra. Khi đó xác suất của biến cố E có liên quan tới T được ký hiệu là",
      "answers": [
        "P(E)",
        "A(E)",
        "Q(E)",
        "n(E)"
      ],
      "explain": "Xác suất của biến cố E có liên quan tới T được ký hiệu là P(E)."
    },
    {
      "question": "Trong các phép thử sau, phép thử mà các kết quả không có cùng khả năng xảy ra là",
      "answers": [
        "Lấy ngẫu nhiên 1 tấm thẻ từ một hộp chứa 2 tấm thẻ ghi số 5 và 5 tấm thẻ ghi số 2 và xem số của nó",
        "Gieo một đồng xu cân đối và đồng chất",
        "Lấy ngẫu nhiên 1 viên bi từ một hộp có 10 viên bi giống nhau được đánh số từ 1 đến 10",
        "Các kết quả của các phép thử trên đều có cùng khả năng xảy ra"
      ],
      "explain": "+ Các kết quả của phép thử A có cùng khả năng xảy ra vì khả năng gieo ra mặt sấp và ngửa là như nhau. + Các kết quả của phép thử B có cùng khả năng xảy ra vì các viên bi giống nhau nên khả năng được lựaủa các viên bi là như nhau. + Các kết quả của phép thử C không cùng khả năng xảy ra vì không thể khẳng định các thẻ lấy ra có cùng khối lượng, kích thước."
    },
    {
      "question": "Xét một phép thử có không gian mẫu Ω và A là một biến cố của phép thử đó. Xác suất của biến cố A là",
      "answers": [
        "P(A) = (n(A))/(n(Ω))",
        "P(A) = (n(Ω))/(n(A))",
        "P(A) = n(A).n(Ω)",
        "n(A) = n(Ω)"
      ],
      "explain": "Xác suất của biến cố A bằng tỉ số giữa số kết quả thuận lợi cho A và số phần tử của tập hợp Ω. Xác suất của biến cố A bằng P(A) = (n(A))/(n(Ω))."
    },
    {
      "question": "Chọn ngẫu nhiên một số tự nhiên từ 1 đến 10. Xác suất của biến cố A: “Số được chọn là 10” là",
      "answers": [
        "1/10",
        "4/10",
        "3/10",
        "2/10"
      ],
      "explain": "Không gian mẫu của phép thử là Khả năng đượcủa các số là như nhau nên các kết quả của phép thử có cùng khả năng xảy ra. Có 1 kết quả thuận lợi cho biến cố C là: 10. Vậy xác suất xảy ra biến cố A là P(A) = 1/10. II. Thông hiểu"
    },
    {
      "question": "Một đĩa tròn bằng bìa cứng được chia làm 12 phần bằng nhau và ghi các số 1;2;3;...;12. Chiếc kim được gắn cố định vào trục quay ở tâm của đĩa. Xét phép thử “Quay đĩa tròn một lần”. Xác suất của biến cố D: “Chiếc kim chỉ vào hình quạt ghi số nguyên tố” là:",
      "answers": [
        "P(D) = 5/12",
        "P(D) = 3/12",
        "P(D) = 7/12",
        "P(D) = 9/12"
      ],
      "explain": "Không gian mẫu của phép thử là Khả năng quay vào các số là như nhau nên các kết quả của phép thử có cùng khả năng xảy ra. Các kết quả thuận lợi cho biến cố D là: 2;3;5;7;11. Vậy xác suất xảy ra biến cố D là P(D) = 5/12."
    }
  ],
  "26-2": [
    {
      "question": "Một hộp có 20 viên bi với kích thước và khối lượng như nhau. Bạn Ngân viết lên các viên bi đó các số 1;2;3;...;20; hai viên bi khác nhau thì viết hai số khác nhau. Xét phép thử “Lấy ngẫu nhiên một viên bi trong hộp”. Xác suất của biến cố D: “Số xuất hiện trên viên bi được lấy ra chia 7 dư 1” là",
      "answers": [
        "3/20",
        "5/20",
        "7/20",
        "9/20"
      ],
      "explain": "Không gian mẫu của phép thử là. Không gian mẫu của phép thử có 20 phần tử. Khả năng bạn Ngân lấy các viên bi là như nhau nên các kết quả của phép thử có cùng khả năng xảy ra. Có 3 kết quả thuận lợi là: 1;8;15. Vậy xác suất xảy ra biến cố D là P(D) = 3/20."
    },
    {
      "question": "Viết ngẫu nhiên một số tự nhiên lớn hơn 499 và nhỏ hơn 1000 Số kết quả có thể xảy ra của phép thử là",
      "answers": [
        "500",
        "300",
        "400",
        "501"
      ],
      "explain": "Tập hợp các số tự nhiên lớn hơn 499 và nhỏ hơn Số kết quả có thể xảy ra của phép thử là: (999-500):1 + 1 = 500 (kết quả). Vậy số kết quả có thể xảy ra của phép thử là 500 kết quả."
    },
    {
      "question": "Một hộp có 52 chiếc thẻ cùng loại, mỗi thẻ được ghi một trong các số 1,2,3,...,52; hai thẻ khác nhau thì ghi số khác nhau. Rút ngẫu nhiên một thẻ trong hộp. Xác suất các biến cố “Số xuất hiện trên thẻ được rút ra là số lớn hơn 19 và nhỏ hơn 51” là",
      "answers": [
        "31/52",
        "1/2",
        "1/3",
        "37/52"
      ],
      "explain": "Không gian mẫu của phép thử là. Không gian mẫu của phép thử có 52 phần tử. Khả năng được rút của các thẻ là như nhau nên các kết quả của phép thử có cùng khả năng xảy ra. Kết quả thuận lợi cho biến cố là những số từ 20 đến 50. Số kết quả thuận lợi cho biến cố là: (50-20):1 + 1 = 31 (kết quả) Vậy xác suất xảy ra biến cố “Số xuất hiện trên thẻ được rút ra là số lớn hơn 19 và nhỏ hơn 51” là 31/52 III. Vận dụng"
    },
    {
      "question": "Gieo một đồng xu cân đối và đồng chất 3 lần. Xác suất để cả ba lần đều xuất hiện mặt sấp là",
      "answers": [
        "1/8",
        "4/8",
        "2/8",
        "6/8"
      ],
      "explain": "Mỗi đồng xu có thể xuất hiện 2 mặt là S hoặc N. Bảng kết quả có thể xảy ra của phép thử gieo một đồng xu trong 2 lần: Bảng kết quả có thể xảy ra của phép thử gieo 3 đồng xu: Vậy không gian mẫu của phép thử là Khả năng xuất hiện của các mặt là như nhau nên các kết quả của phép thử có cùng khả năng xảy ra. Có 1 kết quả thuận lợi cho biến cố là SSS. Vậy xác suất để cả ba lần đều xuất hiện mặt sấp là:P = 1/16."
    },
    {
      "question": "Nhóm học sinh tình nguyện khối 9 của một trường trung học cơ sở có 6 bạn, trong đó có 3 bạn nam là: Trung (lớp 9A); Quý (lớp 9A); Việt (lớp 9C) và 3 bạn nữ là: An (lớp 9A); Châu (lớp 9B); Hương (lớp 9D). Chọn ngẫu nhiên một bạn trong nhóm đó để tham gia hoạt động tình nguyện của trường. Xác suất của biến cố “Bạn được chọn thuộc lớp 9A” bằng bao nhiêu? (Kết quả ghi dưới dạng số thập phân)",
      "answers": [
        "0,5",
        "0,6",
        "0,4",
        "0,7"
      ],
      "explain": "Các kết quả có thể xảy ra là: Trung, Quý, Việt, An, Châu, Hương. Có 6 kết quả có thể xảy ra. Khả năng đượcủa các bạn là như nhau nên các kết quả của phép thử có cùng khả năng xảy ra. Có 3 kết quả thuận lợi cho biến cố là: Trung, Quý, An. Vậy xác suất xảy ra biến cố “Bạn được chọn thuộc lớp 9A” là P = 3/6 = 1/2 = 0,5."
    },
    {
      "question": "Một lô hàng có 1000 sản phẩm, trong đó có 50 sản phẩm không đạt yêu cầu. Lấy ngẫu nhiên từ lô hàng đó 1 sản phẩm. Xác suất để sản phẩm lấy ra là sản phẩm tốt bằng bao nhiêu? (Kết quả ghi dưới dạng số thập phân)",
      "answers": [
        "0,95",
        "1,05",
        "0,85",
        "1,15"
      ],
      "explain": "Số kết quả có thể xảy ra khi lấy 1 sản phẩm bất kỳ là 1000 kết quả. Số sản phẩm tốt là 1000 - 50 = 950 (sản phẩm). Suy ra có 950 kết quả thuận lợi cho biến cố. Vậy xác suất xảy ra biến cố là P = (950)/(1000) = 0,95. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 25: Phép thử ngẫu nhiên và không gian mẫu Trắc nghiệm tổng hợp Toán 9 Chương 8 Trắc nghiệm Toán 9 Bài 27: Góc nội tiếp Trắc nghiệm Toán 9 Bài 28: Đường tròn ngoại tiếp và đường tròn nội tiếp của một tam giác Trắc nghiệm Toán 9 Bài 29: Tứ giác nội tiếp Trắc nghiệm Toán 9 Bài 30: Đa giác đều Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "27-1": [
    {
      "question": "Góc nội tiếp nhỏ hơn hoặc bằng 90° có số đo",
      "answers": [
        "bằng nửa số đo góc ở tâm cùng chắn một cung",
        "bằng số đo của góc ở tâm cùng chắn một cung",
        "bằng số đo cung bị chắn",
        "bằng nửa số đo cung lớn"
      ],
      "explain": "Trong một đường tròn, góc nội tiếp nhỏ hơn hoặc bằng 90° có số đo bằng nửa số đo góc ở tâm cùng chắn một cung."
    },
    {
      "question": "Góc nội tiếp chắn nửa đường tròn có số đo bằng",
      "answers": [
        "90°",
        "45°",
        "60°",
        "120°"
      ],
      "explain": "Góc nội tiếp chắn nửa đường tròn có số đo bằng 90°."
    },
    {
      "question": "Trong các hình dưới đây, hình biểu diễn góc nội tiếp là",
      "answers": [
        "Hình 2",
        "Hình 1",
        "Hình 3",
        "Hình 4"
      ],
      "explain": "Góc nội tiếp là góc có đỉnh nằm ở trên đường tròn, hai cạnh chứa hai dây cùng của đường tròn đó. Góc BCA(^) trên Hình 2 có đỉnh là điểm C nằm trên đường tròn, hai cạnh AB,AC là hai dây cung của đường tròn nên là góc nội tiếp.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Bốn hình tròn với các góc tạo bởi các điểm trên đường tròn",
        "params": {
          "tag": "Bốn hình tròn với các góc tạo bởi các điểm trên đường tròn",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 500 450\">\n  <rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/>\n  \n  <!-- Hình 1 -->\n  <g transform=\"translate(120, 105)\">\n    <circle cx=\"0\" cy=\"0\" r=\"85\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/>\n    <circle cx=\"0\" cy=\"0\" r=\"2\" fill=\"#000000\"/>\n    <text x=\"-15\" y=\"15\" font-family=\"Arial, sans-serif\" font-size=\"14\">O</text>\n    <!-- Điểm A, B -->\n    <circle cx=\"75\" cy=\"20\" r=\"2\" fill=\"#000000\"/>\n    <circle cx=\"35\" cy=\"-78\" r=\"2\" fill=\"#000000\"/>\n    <text x=\"85\" y=\"23\" font-family=\"Arial, sans-serif\" font-size=\"14\">A</text>\n    <text x=\"48\" y=\"-75\" font-family=\"Arial, sans-serif\" font-size=\"14\">B</text>\n    <!-- Cạnh -->\n    <line x1=\"0\" y1=\"0\" x2=\"75\" y2=\"20\" stroke=\"#000000\" stroke-width=\"1.2\"/>\n    <line x1=\"0\" y1=\"0\" x2=\"35\" y2=\"-78\" stroke=\"#000000\" stroke-width=\"1.2\"/>\n    <!-- Góc -->\n    <path d=\"M 25 6.6 A 26 26 0 0 1 14.5 -25.6\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1\"/>\n    <text x=\"165\" y=\"90\" font-family=\"Arial, sans-serif\" font-style=\"italic\" font-size=\"16\">Hình 1</text>\n  </g>\n\n  <!-- Hình 2 -->\n  <g transform=\"translate(370, 105)\">\n    <circle cx=\"0\" cy=\"0\" r=\"85\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/>\n    <circle cx=\"-15\" cy=\"-8\" r=\"1.5\" fill=\"#000000\"/>\n    <text x=\"-25\" y=\"-3\" font-family=\"Arial, sans-serif\" font-size=\"14\">O</text>\n    <circle cx=\"75\" cy=\"20\" r=\"2\" fill=\"#000000\"/>\n    <circle cx=\"35\" cy=\"-78\" r=\"2\" fill=\"#000000\"/>\n    <circle cx=\"-75\" cy=\"45\" r=\"2\" fill=\"#000000\"/>\n    <text x=\"85\" y=\"23\" font-family=\"Arial, sans-serif\" font-size=\"14\">A</text>\n    <text x=\"48\" y=\"-75\" font-family=\"Arial, sans-serif\" font-size=\"14\">B</text>\n    <text x=\"-90\" y=\"55\" font-family=\"Arial, sans-serif\" font-size=\"14\">C</text>\n    <line x1=\"-75\" y1=\"45\" x2=\"75\" y2=\"20\" stroke=\"#000000\" stroke-width=\"1.2\"/>\n    <line x1=\"-75\" y1=\"45\" x2=\"35\" y2=\"-78\" stroke=\"#000000\" stroke-width=\"1.2\"/>\n    <path d=\"M -52 35 A 30 30 0 0 1 -48 18\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1\"/>\n    <text x=\"165\" y=\"90\" font-family=\"Arial, sans-serif\" font-style=\"italic\" font-size=\"16\">Hình 2</text>\n  </g>\n\n  <!-- Hình 3 -->\n  <g transform=\"translate(120, 325)\">\n    <circle cx=\"0\" cy=\"0\" r=\"85\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/>\n    <circle cx=\"-40\" cy=\"45\" r=\"2\" fill=\"#000000\"/>\n    <text x=\"-55\" y=\"60\" font-family=\"Arial, sans-serif\" font-size=\"14\">O</text>\n    <circle cx=\"35\" cy=\"-50\" r=\"2\" fill=\"#000000\"/>\n    <circle cx=\"55\" cy=\"40\" r=\"2\" fill=\"#000000\"/>\n    <text x=\"65\" y=\"45\" font-family=\"Arial, sans-serif\" font-size=\"14\">A</text>\n    <text x=\"45\" y=\"-42\" font-family=\"Arial, sans-serif\" font-size=\"14\">B</text>\n    <line x1=\"35\" y1=\"-50\" x2=\"55\" y2=\"40\" stroke=\"#000000\" stroke-width=\"1.2\"/>\n    <line x1=\"-40\" y1=\"45\" x2=\"35\" y2=\"-50\" stroke=\"#000000\" stroke-width=\"1.2\" stroke-dasharray=\"5,4\"/>\n    <!-- Tiếp tuyến tại B -->\n    <line x1=\"-30\" y1=\"-75\" x2=\"110\" y2=\"-30\" stroke=\"#000000\" stroke-width=\"1.2\"/>\n    <path d=\"M 42 -27 A 30 30 0 0 1 18 -40\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1\"/>\n    <text x=\"165\" y=\"90\" font-family=\"Arial, sans-serif\" font-style=\"italic\" font-size=\"16\">Hình 3</text>\n  </g>\n\n  <!-- Hình 4 -->\n  <g transform=\"translate(370, 325)\">\n    <circle cx=\"0\" cy=\"0\" r=\"85\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1.5\"/>\n    <circle cx=\"-25\" cy=\"35\" r=\"2\" fill=\"#000000\"/>\n    <text x=\"-40\" y=\"43\" font-family=\"Arial, sans-serif\" font-size=\"14\">O</text>\n    <circle cx=\"75\" cy=\"20\" r=\"2\" fill=\"#000000\"/>\n    <circle cx=\"-30\" cy=\"-45\" r=\"2\" fill=\"#000000\"/>\n    <circle cx=\"45\" cy=\"75\" r=\"2\" fill=\"#000000\"/>\n    <text x=\"85\" y=\"23\" font-family=\"Arial, sans-serif\" font-size=\"14\">A</text>\n    <text x=\"-48\" y=\"-45\" font-family=\"Arial, sans-serif\" font-size=\"14\">B</text>\n    <text x=\"55\" y=\"85\" font-family=\"Arial, sans-serif\" font-size=\"14\">C</text>\n    <line x1=\"-30\" y1=\"-45\" x2=\"75\" y2=\"20\" stroke=\"#000000\" stroke-width=\"1.2\"/>\n    <line x1=\"-25\" y1=\"35\" x2=\"45\" y2=\"75\" stroke=\"#000000\" stroke-width=\"1.2\"/>\n    <path d=\"M -15 -18 A 30 30 0 0 1 15 -12\" fill=\"none\" stroke=\"#000000\" stroke-width=\"1\"/>\n    <text x=\"165\" y=\"90\" font-family=\"Arial, sans-serif\" font-style=\"italic\" font-size=\"16\">Hình 4</text>\n  </g>\n</svg>"
        }
      }
    },
    {
      "question": "Khẳng định nào sau đây là sai?",
      "answers": [
        "Trong một đường tròn, hai góc nội tiếp bằng nhau thì cùng chắn một cung",
        "Trong một đường tròn, góc nội tiếp chắn nửa đường tròn là góc vuông",
        "Trong một đường tròn, hai góc nội tiếp bằng nhau chắn hai cung bằng nhau",
        "Trong một đường tròn, hai góc nội tiếp cùng chắn một cung thì bằng nhau"
      ],
      "explain": "Trong một đường tròn, hai góc nội tiếp bằng nhau thì có thể cùng chắn một cung hoặc chắn hai cung bằng nhau."
    },
    {
      "question": "Cung nằm bên trong góc nội tiếp được gọi là",
      "answers": [
        "cung bị chắn",
        "cung ngoại tiếp",
        "cung nội tiếp",
        "cung chắn"
      ],
      "explain": "Cung nằm bên trong góc nội tiếp được gọi là cung bị chắn. II. Thông hiểu"
    },
    {
      "question": "Cho đường tròn (O) và điểm Inằm ngoài (O). Từ điểm I kẻ hai dây cung AB và CD (A nằm giữa I và B, C nằm giữa I và D). Tích IA·IB bằng",
      "answers": [
        "IC·ID",
        "ID·CD",
        "IC·CB",
        "IC·CD"
      ],
      "explain": "Xét (O) có ACD(^) là góc nội tiếp chắn cung AD (chứa điểm B). Xét (O) có ABD(^) là góc nội tiếp chắn cung AD (chứa điểm C). Nên ACD(^) + ADB(^) = 1/2·360° = 180°. Lại có ACD(^) + ACI(^) = 180° nên ACI(^) = IBD(^). Tương tự ta có IAC(^) = IDB(^). Xét ΔIAC và ΔIDB có ACI(^) = IBD(^);IAC(^) = IDB(^) Do đó ΔIAC∽ΔIDB(g.g). Do đó IA/ID = IC/IB hay IA·IB = IC·ID."
    },
    {
      "question": "Cho tam giác ABC có ba góc nhọn, đường cao AH và nội tiếp đường tròn tâm (O), đường kính AM. Số đo góc ABM(^) là",
      "answers": [
        "90°",
        "80°",
        "110°",
        "120°"
      ],
      "explain": "Xét (O) có ABM(^) là góc nội tiếp chắn nửa đường tròn nên ABM(^) = 90°."
    },
    {
      "question": "Cho (O), đường kính AB, điểm D thuộc đường tròn sao cho DAB(^) = 50°. Gọi E là điểm đối xứng với A qua D. Số đo góc AEB bằng",
      "answers": [
        "50°",
        "60°",
        "45°",
        "70°"
      ],
      "explain": "Xét (O) có BDA(^) = 90° (góc nội tiếp chắn nửa đường tròn) nên BD⊥EAmà Dlà trung điểm EA Suy ra ΔBEAcó BDvừa là đường cao vừa là đường trung tuyến,do đó ΔBEAcân tại B. Vậy BEA(^) = BAD(^) = 50°."
    },
    {
      "question": "Cho tam giác ABC nhọn có ba đỉnh nằm trên đường tròn (O). Hai đường cao BD và CE cắt nhau tại H. Vẽ đường kính AF. Khẳng định nào sau đây là đúng?",
      "answers": [
        "BH = CF",
        "BH = BE",
        "BH = CH",
        "HF = BC"
      ],
      "explain": "Xét (O) có ACF(^) = 90°;ABF(^) = 90° (góc nội tiếp chắn nửa đường tròn). Suy ra CF⊥AC; BF⊥ABmà BD⊥AC; CE⊥AB, do đó BD//CF; CE//BF. Suy ra BHCF là hình bình hành hay BH = CF. III. Vận dụng"
    },
    {
      "question": "Cho tam giác nhọn ABCcó ba đỉnh nằm trên đường tròn (O). Hai đường cao BD và CE cắt nhau tại H. Vẽ đường kính AF và gọi M là trung điểm BC. Cho các khẳng định sau: (i) OM⊥BC. (ii) OM//AH. (iii) HM = HF/2. Có bao nhiêu khẳng định đúng trong các khẳng định trên?",
      "answers": [
        "3",
        "0",
        "1",
        "2"
      ],
      "explain": "⦁Xét đường tròn (O)có ABF(^) = 90° và ACF(^) = 90° (các góc nội tiếp chắn nửa đường tròn). Suy ra BF⊥ABvà CF⊥AC. Mà CE⊥ABvà BD⊥ACnên CE//BF,BD//CF. Suy ra BHCFlà hình bình hành, do đó hai đường chéo cắt nhau tại trung điểm của mỗi đường. Lại có Mlà trung điểm của BCnên Mcũng là trung điểm của HFhay HM = HF/2. ⦁ Xét ΔAHFcó O,Mlần lượt là trung điểm của AF,HFnên OMlà đường trung bình của tam giác AHF, do đó AH//OM. ⦁ Xét tam giác ABCcó BDvà CElà hai đường cao cắt nhau tại Hnên Hlà trực tâm tam giác ABC. Suy ra AH⊥BCmà AH//OM, do đó OM⊥BC. Vậy cả ba khẳng định đã cho đều đúng,"
    },
    {
      "question": "Cho tam giác ABC nhọn có BAC(^) = 60°. Vẽ đường tròn đường kính BC tâm O cắt AB, AC lần lượt tại D và E. Số đo ODE(^) bằng bao nhiêu độ?",
      "answers": [
        "60",
        "61",
        "59",
        "62"
      ],
      "explain": "Góc BDC là góc nội tiếp chắn nửa đường tròn (O) nên BDC(^) = 90°. Suy ra ADC(^) = 180°-BDC(^) = 180°-90° = 90° hay tam giác ADC vuông tại D. Suy ra ACD(^) = 90°-CAD(^) = 90°-60° = 30°. Vì EOD(^) và ECD(^) là góc ở tâm và góc nội tiếp cùng chắn cung ED của (O) nên: EOD(^) = 2ECD(^) = 2.30° = 60°. Mà tam giác EOD cân tại O, suy ra tam giác EOD là tam giác đều. Vậy EOD(^) = 60°."
    },
    {
      "question": "Cho tam giác ABC có ba đỉnh nằm trên đường tròn (O;R), đường cao AH, biết AB = 12 cm, AC = 15 cm, AH = 6 cm. Đường kính của đường tròn (O) bằng bao nhiêu cm?",
      "answers": [
        "30",
        "31",
        "29",
        "32"
      ],
      "explain": "Kẻ đường kính AD của đường tròn (O). Xét đường tròn (O) có ACB(^) = ADB(^) (hai góc nội tiếp cùng chắn cung AB) ABD(^) = 90° (góc nội tiếp chắn nửa đường tròn). Xét ∆ACH và ∆ADB có: AHC(^) = ABD(^) = 90°,ACH(^) = ADB(^) Do đó ∆ACH~∆ADB(g.g). Suy ra AC/AD = AH/AB nên AD = (AB.AC)/(AH) = (12.15)/(6) = 30(cm) Vậy đường kính của đường tròn là 30 cm. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm tổng hợp Toán 9 Chương 8 Trắc nghiệm Toán 9 Bài 28: Đường tròn ngoại tiếp và đường tròn nội tiếp của một tam giác Trắc nghiệm Toán 9 Bài 29: Tứ giác nội tiếp Trắc nghiệm Toán 9 Bài 30: Đa giác đều Trắc nghiệm tổng hợp Toán 9 Chương 9 Trắc nghiệm Toán 9 Bài 31: Hình trụ và hình nón Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ],
  "28-1": [
    {
      "question": "Đường tròn ngoại tiếp đa giác là đường tròn",
      "answers": [
        "đi qua tất cả các đỉnh của đa giác đó",
        "tiếp xúc với tất cả các cạnh của đa giác đó",
        "cắt tất cả các cạnh của đa giác đó",
        "đi qua tâm của đa giác đó"
      ],
      "explain": "Đường tròn ngoại tiếp đa giác là đường tròn đi qua tất cả các đỉnh của đa giác đó."
    },
    {
      "question": "Tâm đường tròn nội tiếp của một tam giác là giao của các đường",
      "answers": [
        "phân giác trong",
        "trung trực",
        "phân giác ngoài",
        "đường cao"
      ],
      "explain": "Tâm đường tròn nội tiếp của một tam giác là giao của các đường phân giác trong của tam giác đó."
    },
    {
      "question": "Tâm đường tròn ngoại tiếp tam giác là giao điểm của các đường",
      "answers": [
        "trung trực",
        "đường cao",
        "phân giác ngoài",
        "phân giác trong"
      ],
      "explain": "Tâm đường tròn ngoại tiếp tam giác là giao điểm của các đường trung trực của tam giác đó."
    },
    {
      "question": "Trong các phát biểu sau, phát biểu nào là đúng nhất?",
      "answers": [
        "Cả A và B đều đúng",
        "Mỗi tam giác luôn có một đường tròn ngoại tiếp",
        "Mỗi tam giác luôn có một đường tròn nội tiếp",
        "Đường tròn tiếp xúc với các đường thẳng chứa các cạnh của tam giác là đường tròn nội tiếp tam giác đó"
      ],
      "explain": "Mỗi tam giác luôn có một đường tròn ngoại tiếp và một đường tròn ngoại tiếp nên Đường tròn nội tiếp tam giác là đường tròn tiếp xúc với cả ba cạnh của một tam giác nênkhông đúng. Vậy đáp án đúng nhất là"
    }
  ],
  "28-2": [
    {
      "question": "Đường tròn ngoại tiếp tam giác đều cạnh a có bán kính bằng",
      "answers": [
        "(a√3)/(3)",
        "(a√3)/(6)",
        "a/6",
        "a/3"
      ],
      "explain": "Đường tròn ngoại tiếp tam giác đều cạnh a có bán kính bằng (a√3)/(3). II. Thông hiểu"
    },
    {
      "question": "Đường tròn nội tiếp hình vuông cạnh a có bán kính là",
      "answers": [
        "a/2",
        "a√2",
        "(a√2)/(2)",
        "(a√3)/(2)"
      ],
      "explain": "Gọi O là tâm của hình vuông ABCD. Gọi E;F;K;G lần lượt là trung điểm của AD,DC,BC,AB. Khi đó ta có OE = OF = OK = OG = a/2 hay O là tâm đường tròn nội tiếp hình vuông R = a/2. Vậy bán kính đường tròn nội tiếp hình vuông là."
    },
    {
      "question": "Diện tích tam giác đều nội tiếp đường tròn (O;2cm) là",
      "answers": [
        "3√3cm²",
        "6cm²",
        "6√3cm²",
        "3cm²"
      ],
      "explain": "Gọi tam giác đều ABC nội tiếp đường tròn (O;R) có cạnh là a. Khi đó O là trọng tâm tam giác ABC và cũng là tâm đường tròn ngoại tiếp tam giác ABC nên AO = 2cm. Gọi AH là đường trung tuyến. Suy ra 2 = AO = 2/3AH hay AH = 3cm. Áp dụng định lý Pythagore với tam giác ABH vuông tại H, ta có: AH² = AB²-BH² Khi đó AH = √(AB²-BH²) = √(a²-(a/2)²) = (a√3)/(2). Do đó 3 = (a√3)/(2) hay a = 2√3 (cm). Diện tích tam giác ABC là: 1/2AH·BC = 1/2·2·2√3 = 3√3(cm²). Vậy diện tích tam giác đều nội tiếp đường tròn (O;2cm) là 3√3cm²."
    },
    {
      "question": "Cho tam giác ABC vuông tại A, có AB = 5cm; AC = 12cm. Bán kính đường tròn ngoại tiếp tam giác ABC là",
      "answers": [
        "13/2",
        "26 cm",
        "13 cm",
        "6 cm"
      ],
      "explain": "Vì tam giác ABC vuông tại A nên tâm đường tròn ngoại tiếp là trung điểm O của cạnh huyền BC, bán kính R = BC/2. Theo định lý Pythagore, ta có: BC = √(AC² + AB²) = √(5² + 12²) = 13 (cm). Vậy bán kính đường tròn ngoại tiếp tam giác ABC là R = BC/2 = 13/2 (cm). III. Vận dụng"
    }
  ],
  "28-3": [
    {
      "question": "Cho ΔABC vuông tại A, BAC(^) = 90°(AB ≤ AC). Đường tròn (I) nội tiếp tam giác ABC tiếp xúc với BC tại D. Kết quả nào sau đây là đúng?",
      "answers": [
        "BD = (BC + AB-AC)/(2)",
        "BC = (BD + AB-AC)/(2)",
        "BD = (BC + AB + AC)/(2)",
        "BD = (BC-AB + AC)/(2)"
      ],
      "explain": "Gọi E,F là tiếp điểm của đường tròn (I) với các cạnh AB,AC. Theo tính chất của hai tiếp tuyến cắt nhau, ta có: AE = AF;BE = BD;CD = CF. Do đó 2BD = BD + BE = BC–CD + AB–AE = BC + AB–(CD + AE) = BC + AB–(CF + AF) = BC + AB–AC. Suy ra BD = (BC + AB-AC)/(2)."
    },
    {
      "question": "Cho ∆ABCvuông tại A, có AB = 6 cm và AC = 8 cm ngoại tiếp đường tròn (I; r). Bán kính r của đường tròn bằng bao nhiêu cm?",
      "answers": [
        "2",
        "3",
        "1",
        "4"
      ],
      "explain": "Đường tròn (I; r) tiếp xúc với các cạnh AB, AC, BC theo thứ tự M, N, P. Ta có: S_AIB = 1/2IM.AB = 1/2.r.AB(1) S_AIC = 1/2IN.AC = 1/2.r.AC(2) S_BIC = 1/2r.BC(3) Cộng vế theo vế ở các biểu thức (1), (2), (3), ta được: (S_AIB + S_AIC + S_BIC)/(S_ABC) = 1/2r(AB + AC + BC). Mà S_ABC = 1/2AB.AC = 1/2.6.8 = 24(cm²), BC = √(6² + 8²) = 10(cm) Nên ta có: 24 = 1/2r.(6 + 8 + 10)hay 1/2r.12 = 24. Do đó r = 2 cm."
    },
    {
      "question": "Cho tam giác ABC có AB = 6 cm; BC = 10 cm và AC = 8 cm. Bán kính đường tròn ngoại tiếp tam giác ABC bằng bao nhiêu cm?",
      "answers": [
        "5",
        "6",
        "4",
        "7"
      ],
      "explain": "Ta có: AB² + AC² = BC²( = 100). Suy ra tam giác ABC vuông tại A. Do đó, tâm đường tròn ngoại tiếp tam giác ABC là trung điểm O của cạnh huyền BC. Đường kính đường tròn là: d = BC = 10 cm. Suy ra, bán kính đường tròn ngoại tiếp tam giác ABC là R = d/2 = 5 (cm). Vậy R = 5 cm. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 27: Góc nội tiếp Trắc nghiệm Toán 9 Bài 29: Tứ giác nội tiếp Trắc nghiệm Toán 9 Bài 30: Đa giác đều Trắc nghiệm tổng hợp Toán 9 Chương 9 Trắc nghiệm Toán 9 Bài 31: Hình trụ và hình nón Trắc nghiệm Toán 9 Bài 32: Hình cầu Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    },
    {
      "question": "Đa giác đều trong các hình dưới đây là",
      "answers": [
        "Hình d",
        "Hình a",
        "Hình b",
        "Hình c"
      ],
      "explain": "Hình d là đa giác lồi có các góc bằng nhau và các cạnh bằng nhau nên là đa giác đều.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Bốn hình đa giác a b c d",
        "params": {
          "tag": "Bốn hình đa giác a b c d",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 650 250\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g fill=\"none\" stroke=\"#000\" stroke-width=\"2\" stroke-linejoin=\"round\"><g transform=\"translate(80, 100)\"><path d=\"M -45,-60 L 0,-80 L 45,-60 L 65,-15 L 25,45 L -25,45 L -65,-15 Z\"/><path d=\"M-22,-70 L-22,-50\" stroke-width=\"1.5\"/><path d=\"M22,-70 L22,-50\" stroke-width=\"1.5\"/><path d=\"M55,-37 L40,-27\" stroke-width=\"1.5\"/><path d=\"M45,15 L30,22\" stroke-width=\"1.5\"/><path d=\"-30,22 L-45,15\" stroke-width=\"1.5\"/><path d=\"-40,-27 L-55,-37\" stroke-width=\"1.5\"/><path d=\"-2,-20 L-10,-5\" stroke-width=\"1.5\"/><path d=\"2,-20 L10,-5\" stroke-width=\"1.5\"/><text x=\"-25\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-style=\"italic\" fill=\"#000\" stroke=\"none\">Hình a</text></g><g transform=\"translate(230, 100)\"><path d=\"M 0,-85 L 60,-40 L 40,35 L -40,35 L -60,-40 Z\"/><path d=\"M -2,-70 A 15 15 0 0 1 2,-70\" stroke-width=\"1\"/><path d=\"M -5,-73 A 18 18 0 0 1 5,-73\" stroke-width=\"1\"/><path d=\"M 51,-28 A 15 15 0 0 1 43,-35\" stroke-width=\"1\"/><path d=\"M 48,-31 A 18 18 0 0 1 40,-38\" stroke-width=\"1\"/><path d=\"M 32,25 A 15 15 0 0 1 40,15\" stroke-width=\"1\"/><path d=\"M 29,28 A 18 18 0 0 1 37,18\" stroke-width=\"1\"/><path d=\"M -40,15 A 15 15 0 0 1 -32,25\" stroke-width=\"1\"/><path d=\"M -37,18 A 18 18 0 0 1 -29,28\" stroke-width=\"1\"/><path d=\"M -43,-35 A 15 15 0 0 1 -51,-28\" stroke-width=\"1\"/><path d=\"M -40,-38 A 18 18 0 0 1 -48,-31\" stroke-width=\"1\"/><text x=\"-25\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-style=\"italic\" fill=\"#000\" stroke=\"none\">Hình b</text></g><g transform=\"translate(380, 100)\"><path d=\"M 0,-85 L 75,0 L 0,85 L -75,0 Z\"/><path d=\"M -45,-38 L -38,-45\" stroke-width=\"1.5\"/><path d=\"M -48,-41 L -41,-48\" stroke-width=\"1.5\"/><path d=\"M -51,-44 L -44,-51\" stroke-width=\"1.5\"/><path d=\"M 45,-45 L 38,-38\" stroke-width=\"1.5\"/><path d=\"M 48,-48 L 41,-41\" stroke-width=\"1.5\"/><path d=\"M 45,38 L 38,45\" stroke-width=\"1.5\"/><path d=\"M 48,41 L 41,48\" stroke-width=\"1.5\"/><path d=\"M -45,45 L -38,38\" stroke-width=\"1.5\"/><path d=\"M -48,48 L -41,41\" stroke-width=\"1.5\"/><text x=\"-25\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-style=\"italic\" fill=\"#000\" stroke=\"none\">Hình c</text></g><g transform=\"translate(530, 100)\"><path d=\"M -25,-75 L 25,-75 L 60,-40 L 60,10 L 25,55 L -25,55 L -60,10 L -60,-40 Z\"/><path d=\"M 0,-60 A 15 15 0 0 1 0,-75\" stroke-width=\"1\"/><path d=\"M 42,-50 A 15 15 0 0 1 50,-35\" stroke-width=\"1\"/><path d=\"M 45,25 A 15 15 0 0 1 50,10\" stroke-width=\"1\"/><path d=\"M 10,40 A 15 15 0 0 1 25,40\" stroke-width=\"1\"/><path d=\"M -25,40 A 15 15 0 0 1 -10,40\" stroke-width=\"1\"/><path d=\"M -50,10 A 15 15 0 0 1 -45,25\" stroke-width=\"1\"/><path d=\"M -50,-35 A 15 15 0 0 1 -42,-50\" stroke-width=\"1\"/><path d=\"M -3,-75 L -3,-60\" stroke-width=\"1.5\"/><path d=\"M 50,-15 L 35,-15\" stroke-width=\"1.5\"/><path d=\"M 45,35 L 35,45\" stroke-width=\"1.5\"/><path d=\"M 0,55 L 0,70\" stroke-width=\"1.5\"/><path d=\"M -45,35 L -35,45\" stroke-width=\"1.5\"/><path d=\"M -50,-15 L -35,-15\" stroke-width=\"1.5\"/><text x=\"-25\" y=\"110\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-style=\"italic\" fill=\"#000\" stroke=\"none\">Hình d</text></g></g></svg>"
        }
      }
    }
  ],
  "29-1": [
    {
      "question": "Cho tứ giác ABCD nội tiếp đường tròn (O). Khẳng định nào sau đây là sai?",
      "answers": [
        "góc BAC = góc BAx",
        "góc BDC = góc BAC",
        "góc DCB = góc BAx",
        "góc ABC + góc ADC = 180°"
      ],
      "explain": "Vì tứ giác ABCD là tứ giác nội tiếp nên BDC(^) = BAC(^) (hai góc nội tiếp cùng chắn cung BC) ABC(^) + ADC(^) = 180° (tổng hai góc đối diện của tứ giác nội tiếp) DCB(^) = BAx(^) (góc ngoài tại một đỉnh bằng góc trong tại đỉnh đối với đỉnh đó) Vậy ba,",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Tứ giác nội tiếp đường tròn",
        "params": {
          "tag": "Tứ giác nội tiếp đường tròn",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 360\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><circle cx=\"180\" cy=\"190\" r=\"90\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"162\" cy=\"198\" r=\"2\" fill=\"#1e293b\"/><text x=\"168\" y=\"202\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\" font-style=\"italic\">O</text><polygon points=\"162,100 252,198 252,198 252,198 244,286 78,210\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"162\" y1=\"100\" x2=\"244\" y2=\"286\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"78\" y1=\"210\" x2=\"252\" y2=\"198\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"162\" y1=\"100\" x2=\"300\" y2=\"20\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"162\" cy=\"100\" r=\"2\" fill=\"#1e293b\"/><circle cx=\"252\" cy=\"198\" r=\"2\" fill=\"#1e293b\"/><circle cx=\"244\" cy=\"286\" r=\"2\" fill=\"#1e293b\"/><circle cx=\"78\" cy=\"210\" r=\"2\" fill=\"#1e293b\"/><text x=\"152\" y=\"88\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-style=\"italic\">A</text><text x=\"260\" y=\"202\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-style=\"italic\">B</text><text x=\"252\" y=\"304\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-style=\"italic\">C</text><text x=\"60\" y=\"214\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-style=\"italic\">D</text><text x=\"306\" y=\"28\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"14\" font-style=\"italic\">x</text></svg>"
        }
      }
    },
    {
      "question": "Trong các hình dưới đây, tứ giác trong hình nào là tứ giác nội tiếp?",
      "answers": [
        "Hình 3",
        "Hình 1",
        "Hình 2",
        "Hình 4"
      ],
      "explain": "Hình 1: Tứ giác ABCD có A(^) + C(^) = 115° + 75° = 190° ≠ 180° nên không phải tứ giác nội tiếp. Hình 2: Tứ giác EFGHcó F(^) + H(^) = 85° + 92° = 177° ≠ 180° nên không phải tứ giác nội tiếp. Hình 3: Tứ giác MNPQ có các đỉnh nằm trên đường tròn (O) nên là tứ giác nội tiếp. Hình 4: Tứ giác IKSR chỉ số đo của góc K nên chưa đủ điều kiện để kết luận tứ giác nội tiếp hay không. Vậy Hình 3 là tứ giác nội tiếp.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Bốn hình tứ giác và đường tròn",
        "params": {
          "tag": "Bốn hình tứ giác và đường tròn",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 360\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.5\"><polygon points=\"45,30 145,25 125,120 15,100\"/><path d=\"M 45,30 A 20,20 0 0,0 35,50\"/><path d=\"M 125,120 A 20,20 0 0,1 110,103\"/><polygon points=\"245,25 345,30 330,120 215,90\"/><path d=\"M 345,30 A 20,20 0 0,1 330,48\"/><path d=\"M 215,90 A 20,20 0 0,0 225,108\"/><circle cx=\"110\" cy=\"240\" r=\"55\"/><polygon points=\"110,185 155,225 110,295 65,255\"/><circle cx=\"110\" cy=\"240\" r=\"2\" fill=\"#1e293b\"/><polygon points=\"285,160 385,165 370,245 270,240\"/><path d=\"M 385,165 A 25,25 0 0,0 365,183\"/></g><g fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"13\"><text x=\"42\" y=\"20\">A</text><text x=\"142\" y=\"20\">B</text><text x=\"130\" y=\"135\">C</text><text x=\"5\" y=\"110\">D</text><text x=\"68\" y=\"50\" font-size=\"12\">115°</text><text x=\"108\" y=\"115\" font-size=\"12\">75°</text><text x=\"75\" y=\"150\" font-style=\"italic\">Hình 1</text><text x=\"242\" y=\"20\">E</text><text x=\"348\" y=\"20\">F</text><text x=\"335\" y=\"135\">G</text><text x=\"205\" y=\"95\">H</text><text x=\"235\" y=\"53\" font-size=\"12\">92°</text><text x=\"327\" y=\"48\" font-size=\"12\">85°</text><text x=\"285\" y=\"150\" font-style=\"italic\">Hình 2</text><text x=\"132\" y=\"175\">M</text><text x=\"158\" y=\"228\">N</text><text x=\"112\" y=\"312\">P</text><text x=\"52\" y=\"258\">Q</text><text x=\"122\" y=\"238\">O</text><text x=\"100\" y=\"345\" font-style=\"italic\">Hình 3</text><text x=\"295\" y=\"152\">I</text><text x=\"388\" y=\"155\">K</text><text x=\"367\" y=\"260\">R</text><text x=\"267\" y=\"252\">S</text><text x=\"350\" y=\"182\" font-size=\"12\">50°</text><text x=\"320\" y=\"345\" font-style=\"italic\">Hình 4</text></g></svg>"
        }
      }
    },
    {
      "question": "Cho nửa đường tròn (O;R) đường kính BC. Lấy điểm A trên tia đối của tia CB. Kẻ tiếp tuyến AF,Bx của nửa kia đường tròn (O) (với F là tiếp điểm). Tia AF cắt tia Bx của nửa đường tròn tại D. Khi đó tứ giác OBDF là",
      "answers": [
        "Tứ giác nội tiếp",
        "Hình thang",
        "Hình thang cân",
        "Hình bình hành"
      ],
      "explain": "Ta có DBO(^) = 90° và DFO(^) = 90° (tính chất tiếp tuyến) Tứ giác OBDF có DBO(^) + DFO(^) = 90° + 90° = 180°. Vậy tứ giác OBDF là tứ giác nội tiếp."
    },
    {
      "question": "Tứ giác ABCD nội tiếp đường tròn có hai cạnh đối AB và CD cắt nhau tại M và BAD(^) = 70° thì số đo góc BCM là",
      "answers": [
        "70°",
        "110°",
        "30°",
        "55°"
      ],
      "explain": "Tứ giác ABCD nội tiếp nên có: DAB(^) + BCD(^) = 180° Suy ra BCD(^) = 180°-70° = 110°. Mà BCD(^) + BCM(^) = 180° (hai góc kề bù). Vậy BCM(^) = 180°-110° = 70°."
    }
  ],
  "29-2": [
    {
      "question": "Cho tam giác ABC có hai đường cao BD và CE cắt nhau tại H. Trong các tứ giác sau, tứ giác nội tiếp là",
      "answers": [
        "BCDE",
        "AHBC",
        "BCDA",
        "Không có tứ giác nào là tứ giác nội tiếp"
      ],
      "explain": "Ta có BD và CE là đường cao của tam giác ABC nên BDC(^) = BEC(^) = 90°. Suy ra tam giác BDC vuông tại D và tam giác BECvuông tại E. Suy ra 4 điểm B,D,C,E cùng nằm trên đường tròn đường kính BC. Suy ra BEDC là tứ giác nội tiếp. Điểm D nằm trên AC nên ADCB không phải là hình tứ giác. Xét tứ giác AHBC có: H A C ^ = H A D ^ H B C ^ = D B C ^ Suy ra H A C ^ + H B C ^ Vậy tứ giác AHBC không là tứ giác nội tiếp. II. Thông hiểu"
    },
    {
      "question": "Cho đường tròn (O) có AB là đường kính. Trên tia đối của tia AB lấy điểm C nằm ngoài đường tròn. Lấy điểm M bất kì nằm trên đường tròn (O). Gọi P là giao điểm của MB và đường vuông góc với AB tại C. Chọn khẳng định đúng.",
      "answers": [
        "Tứ giác PMAC là tứ giác nội tiếp",
        "Tam giác BCM vuông",
        "Tam giác BCP có CM là đường trung tuyến",
        "Không có khẳng định nào đúng"
      ],
      "explain": "Ta cóAMB(^) = 90° (góc nội tiếp chắn nửa đường tròn) Lại có: BC⊥CP hay BCP(^) = 90°. Suy ra AMB(^) + BCP(^) = 180°. Nên PMA(^) + PCA(^) = 180°. Do đó tứ giác PMAC là tứ giác nội tiếp."
    },
    {
      "question": "Cho nửa đường tròn tâm O, đường kính AB = 2R. Trên tia đối của tia AB lấy điểm E (khác với điểm A). Tiếp tuyến kẻ từ điểm E cắt các tiếp tuyến kẻ từ điểm A và B của nửa đường tròn (O) lần lượt tại C và D. Gọi M là tiếp điểm của tiếp tuyến kẻ từ điểm E. Trong các khẳng định sau, khẳng định nào là sai?",
      "answers": [
        "Tứ giác ACDB là tứ giác nội tiếp",
        "Tứ giác OACM là tứ giác nội tiếp",
        "Tứ giác OBDM là tứ giác nội tiếp",
        "Tứ giác ACDB là hình thang vuông"
      ],
      "explain": "Vì AC là tiếp tuyến của (O) nên OA⊥AC hay OAC(^) = 90°. Vì MC là tiếp tuyến của (O) nên OM⊥MC hay OMC(^) = 90°. Suy ra OAC(^) + OMC(^) = 180°. Do đó OACM là tứ giác nội tiếp. Vì BD là tiếp tuyến của (O) nên OB⊥BD hay OBD(^) = 90° Vì MD là tiếp tuyến của (O) nên OM⊥MD hay OMD(^) = 90° Suy ra OBD(^) + OMD(^) = 180°. Do đó OMDB là tứ giác nội tiếp."
    },
    {
      "question": "Cho tứ giác ABCD có số đo các góc A,B,C,D tương ứng. Trường hợp nào sau đây thì tứ giác ABCD có thể là tứ giác nội tiếp?",
      "answers": [
        "65°;85°;115°;95°",
        "50°;60°;130°;140°",
        "82°;90°;98°;100°",
        "Không có trường hợp nào"
      ],
      "explain": "Xét ta thấy: A(^) + C(^) = 50° + 130° = 180° B(^) + D(^) = 60° + 140° = 200° Vậy tứ giác ABCD trongkhông là tứ giác nội tiếp Xét ta thấy: A(^) + C(^) = 65° + 115° = 180° B(^) + D(^) = 85° + 95° = 180° Vậy tứ giác ABCD tronglà tứ giác nội tiếp. Xét ta thấy: A(^) + C(^) = 82° + 98° = 180° B(^) + D(^) = 90° + 100° = 200° Vậy tứ giác ABCD trongkhông là tứ giác nội tiếp."
    }
  ],
  "29-3": [
    {
      "question": "Cho tam giác ABC vuông tại A đường cao AH. Kẻ HE vuông góc với AB tại E, kẻ HF vuông góc với AC tại F. Chọn câu đúng:",
      "answers": [
        "Tứ giác BEFC là tứ giác nội tiếp",
        "Tứ giác BEFC không nội tiếp",
        "Tứ giác AFHE là hình vuông",
        "Tứ giác AFHE không nội tiếp"
      ],
      "explain": "Xét tứ giác AEHF có: A(^) = E(^) = F(^) = 90° Suy ra tứ giác AEHF là hình chứ nhật. Suy ra tứ giác AEHF là tứ giác nội tiếp (có tổng hai góc đối diện bằng 180°). Do đó AFE(^) = AHE(^) (hai góc nội tiếp cùng chắn cung AE) Mà AHE(^) = ABH(^) (cùng phụ góc BHE) Suy ra AFE(^) = ABC(^). Xét tứ giác BEFC có: AFE(^) = ABC(^) Góc AFE là góc ngoài tại đỉnh F. Suy ra BEFC là tứ giác nội tiếp. III. Vận dụng"
    },
    {
      "question": "Cho đường tròn (O) đường kính AB. Gọi H là điểm nằm giữa O và B. Kẻ dây CD vuông góc với AB tại H. Trên cung nhỏ AC lấy điểm E, kẻ CK⊥AE tại K. Đường thẳng DE cắt CK tại F. Tam giác ACF là tam giác",
      "answers": [
        "cân tại A",
        "cân tại F",
        "cân tại C",
        "đều"
      ],
      "explain": "Xét (O) có EAC(^) = EDC(^) (hai góc nội tiếp cùng chắn một cung). Xét tứ giác nội tiếp AHCK có KAC(^) = KHC(^) nên EDC(^) = KHC(^) = KAC(^). Mà hai góc ở vị trí đồng vị nên KH//ED. Xét tam giác CFD có KH//ED mà H là trung điểm của DC (do AB⊥DC) nên L là trung điểm của CF. Xét tam giác ACF có AK vừa là đường trung tuyến vừa là đường cao nên ΔACF cân tại A."
    },
    {
      "question": "Cho hình vẽ dưới đây: Số đo góc ABC bằng bao nhiêu độ?",
      "answers": [
        "100",
        "101",
        "99",
        "102"
      ],
      "explain": "Ta có BCE(^) = DCF(^) (hai góc đối đỉnh) Đặt BCE(^) = DCF(^) = x. Theo tính chất góc ngoài tam giác, ta có: ABC(^) = BCE(^) + E(^) = x + 40° ADC(^) = DCF(^) + F(^) = x + 20° Lại có ABC(^) + ADC(^) = 180° (hai góc đối diện của tứ giác nội tiếp) Suy ra (x + 40°) + (x + 20°) = 180° hay x = 60°. Do đó ABC(^) = 60° + 40° = 100°.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Số đo góc ABC hình tròn",
        "params": {
          "tag": "Số đo góc ABC hình tròn",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 340\">\n  <rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/>\n  \n  <!-- Circle with center O -->\n  <circle cx=\"210\" cy=\"220\" r=\"80\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.5\"/>\n  <circle cx=\"210\" cy=\"220\" r=\"3\" fill=\"#1e293b\"/>\n  <text x=\"218\" y=\"215\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-style=\"italic\" fill=\"#0f172a\">O</text>\n  \n  <!-- Points on circle and lines -->\n  <!-- A: (100, 275), D: (257, 275), B: (140, 155), C: (283, 155) approximately -->\n  <!-- E is extension of AB and DC: around (195, 30) -->\n  <!-- F is extension of AD and BC: around (550, 290) -->\n  \n  <!-- Lines forming the large outer triangles / secants -->\n  <!-- Line E-B-A -->\n  <line x1=\"165\" y1=\"75\" x2=\"70\" y2=\"270\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n  <!-- Line E-C-D -->\n  <line x1=\"165\" y1=\"75\" x2=\"275\" y2=\"270\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n  <!-- Line A-D -->\n  <line x1=\"70\" y1=\"270\" x2=\"275\" y2=\"270\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n  <!-- Line B-C -->\n  <line x1=\"143\" y1=\"161\" x2=\"282\" y2=\"161\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n  <!-- Line A-F -->\n  <line x1=\"70\" y1=\"270\" x2=\"570\" y2=\"295\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n  <!-- Line C-F -->\n  <line x1=\"282\" y1=\"161\" x2=\"570\" y2=\"295\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n\n  <!-- Vertex Labels -->\n  <text x=\"50\" y=\"290\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-style=\"italic\" fill=\"#0f172a\">A</text>\n  <text x=\"120\" y=\"165\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-style=\"italic\" fill=\"#0f172a\">B</text>\n  <text x=\"295\" y=\"160\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-style=\"italic\" fill=\"#0f172a\">C</text>\n  <text x=\"260\" y=\"295\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-style=\"italic\" fill=\"#0f172a\">D</text>\n  <text x=\"145\" y=\"65\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-style=\"italic\" fill=\"#0f172a\">E</text>\n  <text x=\"550\" y=\"265\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-style=\"italic\" fill=\"#0f172a\">F</text>\n\n  <!-- Angle Arcs and Text -->\n  <!-- Angle at E: 40 degrees -->\n  <path d=\"M 160,95 Q 170,105 180,98\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n  <text x=\"175\" y=\"128\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">40°</text>\n  \n  <!-- Angle at F: 20 degrees -->\n  <path d=\"M 535,280 Q 525,285 532,291\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n  <text x=\"470\" y=\"285\" font-family=\"Arial, sans-serif\" font-size=\"14\" fill=\"#0f172a\">20°</text>\n</svg>"
        }
      }
    },
    {
      "question": "Cho hình vẽ sau: Hỏi số đo góc C bằng bao nhiêu độ?",
      "answers": [
        "110",
        "111",
        "109",
        "112"
      ],
      "explain": "Vì tứ giác ABCD nội tiếp, ta có: B(^) + D(^) = 180° (theo định lí). Do đó, 12x + 6x = 180° hay 18x = 180° suy ra x = 10°. Suy ra A(^) = 7x = 70°. Mà, ta có: A(^) + C(^) = 180°, suy ra C(^) = 110°. Vậy số đo góc C(^) = 110°. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 28: Đường tròn ngoại tiếp và đường tròn nội tiếp của một tam giác Trắc nghiệm Toán 9 Bài 30: Đa giác đều Trắc nghiệm tổng hợp Toán 9 Chương 9 Trắc nghiệm Toán 9 Bài 31: Hình trụ và hình nón Trắc nghiệm Toán 9 Bài 32: Hình cầu Trắc nghiệm tổng hợp Toán 9 Chương 10 Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Tứ giác nội tiếp đường tròn",
        "params": {
          "tag": "Tứ giác nội tiếp đường tròn",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 360\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><circle cx=\"180\" cy=\"180\" r=\"120\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"180\" cy=\"180\" r=\"3\" fill=\"#1e293b\"/><polygon points=\"180,35 60,175 95,295 295,275\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><text x=\"175\" y=\"25\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"bold\">A</text><text x=\"35\" y=\"180\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"bold\">B</text><text x=\"75\" y=\"315\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"bold\">C</text><text x=\"310\" y=\"290\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"16\" font-weight=\"bold\">D</text><text x=\"130\" y=\"115\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"bold\">7x</text><text x=\"95\" y=\"185\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"bold\">12x</text><text x=\"240\" y=\"270\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"15\" font-weight=\"bold\">6x</text></svg>"
        }
      }
    }
  ],
  "30-1": [
    {
      "question": "Cho các hình dưới đây: Trong các hình trên, hình nào có dạng là đa giác đều?",
      "answers": [
        "Hình b, d",
        "Hình a, b",
        "Hình c, e",
        "Hình d, e"
      ],
      "explain": "Các hình a,c,e không là đa giác đều vì các hình này không phải đa giác lồi. Hình b là hình vuông (tứ giác đều), hình d là lục giác đều.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Các hình học khác nhau trên lưới",
        "params": {
          "tag": "Các hình học khác nhau trên lưới",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 720 160\"><rect width=\"100%\" height=\"100%\" rx=\"0\" fill=\"#ffffff\"/><g stroke=\"#e2e8f0\" stroke-width=\"1\"><line x1=\"72\" y1=\"0\" x2=\"72\" y2=\"130\"/><line x1=\"144\" y1=\"0\" x2=\"144\" y2=\"130\"/><line x1=\"216\" y1=\"0\" x2=\"216\" y2=\"130\"/><line x1=\"288\" y1=\"0\" x2=\"288\" y2=\"130\"/><line x1=\"360\" y1=\"0\" x2=\"360\" y2=\"130\"/><line x1=\"432\" y1=\"0\" x2=\"432\" y2=\"130\"/><line x1=\"504\" y1=\"0\" x2=\"504\" y2=\"130\"/><line x1=\"576\" y1=\"0\" x2=\"576\" y2=\"130\"/><line x1=\"648\" y1=\"0\" x2=\"648\" y2=\"130\"/><line x1=\"0\" y1=\"32.5\" x2=\"720\" y2=\"32.5\"/><line x1=\"0\" y1=\"65\" x2=\"720\" y2=\"65\"/><line x1=\"0\" y1=\"97.5\" x2=\"720\" y2=\"97.5\"/><line x1=\"0\" y1=\"130\" x2=\"720\" y2=\"130\"/><line x1=\"0\" y1=\"0\" x2=\"720\" y2=\"0\"/></g><polygon points=\"72,15 95,28 118,15 118,43 140,65 118,87 118,115 95,102 72,115 72,87 50,65 72,43\" fill=\"#c055bf\"/><rect x=\"165\" y=\"15\" width=\"100\" height=\"100\" fill=\"#16a34a\"/><path d=\"M350,15 L382,15 L382,47 L414,47 L414,79 L382,79 L382,111 L350,111 L350,79 L318,79 L318,47 L350,47 Z\" fill=\"#f59e0b\"/><polygon points=\"504,15 568,15 600,65 568,115 504,115 472,65\" fill=\"#1d4ed8\"/><polygon points=\"684,15 701,48 738,53 711,79 717,115 684,98 650,115 656,79 629,53 666,48\" fill=\"#facc15\" transform=\"translate(-45,0)\"/><g font-family=\"Arial, sans-serif\" font-size=\"18\" font-style=\"italic\" fill=\"#0f172a\"><text x=\"72\" y=\"150\">a)</text><text x=\"212\" y=\"150\">b)</text><text x=\"352\" y=\"150\">c)</text><text x=\"492\" y=\"150\">d)</text><text x=\"632\" y=\"150\">e)</text></g></svg>"
        }
      }
    },
    {
      "question": "Đa giác đều là một đa giác",
      "answers": [
        "Có các cạnh và các góc bằng nhau",
        "Có 3 cạnh và 3 góc bằng nhau",
        "Có 7 cạnh và 7 góc bằng nhau",
        "Có 8 cạnh và 8 góc bằng nhau"
      ],
      "explain": "Đa giác đều là một đa giác có các cạnh và các góc bằng nhau."
    },
    {
      "question": "Các phép quay có thể có với một đa giác đều tâm O là",
      "answers": [
        "Phép quay thuận chiều và phép quay ngược chiều",
        "Phép quay thuận chiều và phép quay đảo chiều",
        "Phép quay xuôi chiều và phép quay đảo chiều",
        "Phép quay xuôi chiều và phép quay ngược chiều"
      ],
      "explain": "Các phép quay có thể có với một đa giác đều tâm O là phép quay thuận chiều tâm O và phép quay ngược chiều tâm O."
    },
    {
      "question": "Cho các hình: Hình chữ nhật, hình thoi, hình vuông, tam giác cân, tam giác đều. Trong các hình trên, có bao nhiêu đa giác đều?",
      "answers": [
        "2",
        "1",
        "3",
        "4"
      ],
      "explain": "Trong các hình trên, các đa giác đều là hình vuông (tứ giác đều) và hình tam giác đều. Vậy có 2 đa giác đều trong các hình trên.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Cac hinh hinh hoc va tam giac",
        "params": {
          "tag": "Cac hinh hinh hoc va tam giac",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g stroke=\"#1e293b\" stroke-width=\"1.5\" fill=\"none\"><rect x=\"40\" y=\"15\" width=\"115\" height=\"75\" fill=\"none\"/><path d=\"M 40 15 v 10 h 10 v -10 z\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"1\"/><path d=\"M 95 18 l 0 4 M 98 18 l 0 4\"/><path d=\"M 40 50 l 3 0 M 40 53 l 3 0\"/><path d=\"M 155 50 l -3 0 M 155 53 l -3 0\"/><path d=\"M 95 90 l 0 4 M 98 90 l 0 4\"/><circle cx=\"40\" cy=\"15\" r=\"2\" fill=\"#000\"/><circle cx=\"155\" cy=\"15\" r=\"2\" fill=\"#000\"/><circle cx=\"40\" cy=\"90\" r=\"2\" fill=\"#000\"/><circle cx=\"155\" cy=\"90\" r=\"2\" fill=\"#000\"/><polygon points=\"255,10 340,50 255,90 170,50\"/><path d=\"M 210 32 l -3 5\"/><path d=\"M 298 32 l -3 5\"/><path d=\"M 210 68 l -3 -5\"/><path d=\"M 298 68 l -3 -5\"/><circle cx=\"255\" cy=\"10\" r=\"2\" fill=\"#000\"/><circle cx=\"340\" cy=\"50\" r=\"2\" fill=\"#000\"/><circle cx=\"255\" cy=\"90\" r=\"2\" fill=\"#000\"/><circle cx=\"170\" cy=\"50\" r=\"2\" fill=\"#000\"/><rect x=\"15\" y=\"125\" width=\"90\" height=\"90\" fill=\"none\"/><path d=\"M 15 125 v 10 h 10 v -10 z\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"1\"/><path d=\"M 60 125 l 0 6\"/><path d=\"M 15 170 l 6 0\"/><path d=\"M 105 170 l -6 0\"/><path d=\"M 60 215 l 0 -6\"/><circle cx=\"15\" cy=\"125\" r=\"2\" fill=\"#000\"/><circle cx=\"105\" cy=\"125\" r=\"2\" fill=\"#000\"/><circle cx=\"15\" cy=\"215\" r=\"2\" fill=\"#000\"/><circle cx=\"105\" cy=\"215\" r=\"2\" fill=\"#000\"/><polygon points=\"170,115 218,210 122,210\"/><path d=\"M 166 150 l 4 3\"/><path d=\"M 194 150 l -4 3\"/><circle cx=\"170\" cy=\"115\" r=\"2\" fill=\"#000\"/><circle cx=\"218\" cy=\"210\" r=\"2\" fill=\"#000\"/><circle cx=\"122\" cy=\"210\" r=\"2\" fill=\"#000\"/><polygon points=\"295,110 355,210 235,210\"/><path d=\"M 267 150 l 4 3\"/><path d=\"M 323 150 l -4 3\"/><path d=\"M 295 210 l 0 5\"/><circle cx=\"295\" cy=\"110\" r=\"2\" fill=\"#000\"/><circle cx=\"355\" cy=\"210\" r=\"2\" fill=\"#000\"/><circle cx=\"235\" cy=\"210\" r=\"2\" fill=\"#000\"/></g></svg>"
        }
      }
    },
    {
      "question": "Mỗi góc của bát giác đều nội tiếp đường tròn tâm O có số đo là",
      "answers": [
        "135°",
        "120°",
        "150°",
        "90°"
      ],
      "explain": "Số đo mỗi góc của một bát giác đều là: (180°.(8-2))/(8) = 135°. Vậy số đo mỗi góc của một bát giác đều là 135°."
    }
  ],
  "30-2": [
    {
      "question": "Cho đa giác đều 11 cạnh có độ dài mỗi cạnh là 5 cm. Chu vi đa giác đều này là",
      "answers": [
        "55 cm",
        "45 cm",
        "50 cm",
        "60 cm"
      ],
      "explain": "Chu vi đa giác đều 11 cạnh đã cho là: 11.5 = 55(cm)."
    },
    {
      "question": "Cho ngũ giác đều ABCDE. Khẳng định nào sau đây là sai?",
      "answers": [
        "Tổng các góc trong của ngũ giác đều ABCDE là 450°",
        "Ngũ giác đều ABCDE có một tâm đối xứng",
        "Mỗi góc trong của ngũ giác đều ABCDE là 108°",
        "Tổng các góc trong của ngũ giác đều ABCDE là 540°"
      ],
      "explain": "Tổng các góc trong của một ngũ giác đều là:180°(5-2) = 540°."
    },
    {
      "question": "Cho hình vuông tâm O. Số phép quay thuận chiều tâm O góc α với 0 ° ≤ α",
      "answers": [
        "4",
        "1",
        "2",
        "3"
      ],
      "explain": "Với 0 ° ≤ α III. Vận dụng"
    },
    {
      "question": "Cho lục giác đều ABCDEF tâm O. Gọi M,N lần lượt là trung điểm của EF,BD. Khẳng định nào sau đây là sai?",
      "answers": [
        "Cả A, B, C đều sai",
        "N là trung điểm OC",
        "ΔAFM = ΔAON",
        "Tam giác AMN đều"
      ],
      "explain": "- Xét phương án A: Tổng 6 góc của lục giác đều ABCDEFbằng tổng các góc trong hai tứ giác ABCD và AFED. Suy ra tổng 6 góc của lục giác đều ABCDEF bằng 2·360° = 720°. Do tất cả các góc của lục giác đều bằng nhau nên số đo mỗi góc của lục giác đều bằng (720°)/(6) = 120° hay AFM(^) = BCD(^) = 120°. Vì CB = CD (chứng minh trên) nên tam giác BCD cân tại C Do đó CO vừa là đường trung tuyến, vừa là đường phân giác của tam giác BCD. Vì vậy OCB(^) = (BCD(^))/(2) = (120°)/(2) = 60°. Ta có OB = OC (vì O là tâm của lục giác đều ABCDEF). Suy ra tam giác OBC cân tại O. Mà OCB(^) = 60° (chứng minh trên).Do đó tam giác OBC đều. Chứng minh tương tự cho các tam giác OCD,OAB,OAF,ODE,OEF, ta được ΔOCD,ΔOAB,ΔOAF,ΔODE,ΔOEF là các tam giác đều. Ta có tam giác OBC đều nên OB = BC = OC, mà OB = OC = OD và BC = CD nên OB = BC = CD = OD. Suy ra tứ giác OBCD là hình thoi. Do đó hai đường chéo OC và BD vuông góc với nhau tại trung điểm C của mỗi đường. Vậy N là trung điểm OC - Xét phương án B: Ta có AOB(^) = BOC(^) = 60° (vì các tam giác đều). Suy ra AOC(^) = AOB(^) + BOC(^) = 60° + 60° = 120°. Ta có EF = OC (cùng bằng OF) và M,N lần lượt là trung điểm EF,OC nên FM = ON. Xét ΔAFM và ΔAON có: AFM(^) = AON(^) = 120°; AF = AO (tam giác OAF đều); FM = ON (chứng minh trên). Do đó ΔAFM = ΔAON(c.g.c). - Xét phương án C: Từ kết quả câu b), ta được AM = AN và FAM(^) = OAN(^). Suy ra ΔAMN cân tại A Ta có FAO(^) = 60° (do ΔOAF đều). Suy ra FAM(^) + MAO(^) = 60° nên OAN(^) + MAO(^) = 60° hay MAN(^) = 60°. Xét ΔAMN cân tại A có MAN(^) = 60° nên ΔAMN đều. Do đó phương án D sai."
    },
    {
      "question": "Cho tam giác đều tâm O. Có bao nhiêu phép quay thuận chiều tâm O góc α với 0° ≤ α ≤ 360°, biến tam giác trên thành chính nó?",
      "answers": [
        "3",
        "4",
        "2",
        "5"
      ],
      "explain": "Với 0° ≤ α ≤ 360°, các phép quay thuận chiều tâm O biến tam giác trên thành chính nó là 0°;120°;240°."
    },
    {
      "question": "Cho ngũ giác đều ABCDE và một điểm P sao cho tam giác DPE đều. Hỏi số đo góc APC bằng bao nhiêu độ?",
      "answers": [
        "168",
        "169",
        "167",
        "170"
      ],
      "explain": "Số đo mỗi góc của ngũ giác đều là ((5-2).180°)/(5) = 108°. Vì ∆DPE đều nên có EDP(^) = DEP(^) = 60° Ta có: AEP(^) = CDP(^) = 108°-60° = 48°. Vì ABCDE là ngũ giác đều và ∆DPE đều suy ra AE = ED = EP = PD = DC. Do đó, ∆AEP và ∆CDP cân nên APE = CPD = (180°-48°):2 = 66°. Vậy APC(^) = 360°-60°-2.66° = 168°. TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 28: Đường tròn ngoại tiếp và đường tròn nội tiếp của một tam giác Trắc nghiệm Toán 9 Bài 29: Tứ giác nội tiếp Trắc nghiệm tổng hợp Toán 9 Chương 9 Trắc nghiệm Toán 9 Bài 31: Hình trụ và hình nón Trắc nghiệm Toán 9 Bài 32: Hình cầu Trắc nghiệm tổng hợp Toán 9 Chương 10 Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Ngũ giác đều và tam giác đều",
        "params": {
          "tag": "Ngũ giác đều và tam giác đều",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 360\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><polygon points=\"180,30 65,100 100,285 260,285 295,100\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"138\" y1=\"190\" x2=\"180\" y2=\"30\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"138\" y1=\"190\" x2=\"100\" y2=\"285\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"138\" y1=\"190\" x2=\"260\" y2=\"285\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"138\" y1=\"190\" x2=\"295\" y2=\"100\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"260\" y1=\"285\" x2=\"295\" y2=\"100\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"190\" y1=\"193\" x2=\"198\" y2=\"203\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"270\" y1=\"193\" x2=\"278\" y2=\"203\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"180\" cy=\"30\" r=\"3\" fill=\"#000\"/><circle cx=\"65\" cy=\"100\" r=\"3\" fill=\"#000\"/><circle cx=\"100\" cy=\"285\" r=\"3\" fill=\"#000\"/><circle cx=\"260\" cy=\"285\" r=\"3\" fill=\"#000\"/><circle cx=\"295\" cy=\"100\" r=\"3\" fill=\"#000\"/><circle cx=\"138\" cy=\"190\" r=\"3\" fill=\"#000\"/><text x=\"178\" y=\"15\" font-family=\"Arial, sans-serif\" font-size=\"20\" font-weight=\"bold\" fill=\"#000\">A</text><text x=\"40\" y=\"105\" font-family=\"Arial, sans-serif\" font-size=\"20\" font-weight=\"bold\" fill=\"#000\">B</text><text x=\"80\" y=\"310\" font-family=\"Arial, sans-serif\" font-size=\"20\" font-weight=\"bold\" fill=\"#000\">C</text><text x=\"265\" y=\"310\" font-family=\"Arial, sans-serif\" font-size=\"20\" font-weight=\"bold\" fill=\"#000\">D</text><text x=\"310\" y=\"105\" font-family=\"Arial, sans-serif\" font-size=\"20\" font-weight=\"bold\" fill=\"#000\">E</text><text x=\"115\" y=\"195\" font-family=\"Arial, sans-serif\" font-size=\"20\" font-weight=\"bold\" fill=\"#000\">P</text></svg>"
        }
      }
    }
  ],
  "31-1": [
    {
      "question": "Hình chữ nhật có chiều dài 8cm, chiều rộng 6cm. Quay hình chữ nhật đó một vòng quanh chiều dài của nó ta được một hình trụ có chiều cao h và bán kính đáy r Kết luận nào sau đâylà đúng?",
      "answers": [
        "r = 6cm;h = 8cm",
        "r = 8cm;h = 6cm",
        "r = 4cm;h = 3cm",
        "r = 3cm;h = 4cm"
      ],
      "explain": "Ta có chiều cao của hình trụ là chiều dài của hình chữ nhật. Suy ra h = 8cm. Lại có bán kính của hình trụ là chiều rộng của hình chữ nhật. Suy ra r = 6cm."
    },
    {
      "question": "Gọi h,r lần lượt là chiều cao và bán kính đáy của hình trụ (T). Thể tích V của hình trụ (T) có công thức là",
      "answers": [
        "V = πr²h",
        "V = 4/3πr²h",
        "V = 2/3πr²h",
        "V = 1/3πr²h"
      ],
      "explain": "Thể tích V của hình trụ (T) có công thức là: V = πr²h."
    },
    {
      "question": "Gọi l,h,r lần lượt là độ dài đường sinh, chiều cao và bán kính đáy của hình trụ (T). Diện tích toàn phần S_tp của hình trụ (T) có công thức là",
      "answers": [
        "S_tp = 2πrh + 2πr²",
        "S_tp = πrl + πr²",
        "S_tp = πrh + πr²",
        "S_tp = πrl + 2πr²"
      ],
      "explain": "Diện tích toàn phần S_tp của hình trụ (T) có công thức là: S_tp = 2πrh + 2πr²."
    },
    {
      "question": "Diện tích xung quanh của hình nón có bán kính đáy r và chiều cao h là",
      "answers": [
        "S_xq = πr√(r² + h²)",
        "S_xq = πrh",
        "S_xq = 1/3πr²h",
        "S_xq = πr√(r²-h²)"
      ],
      "explain": "Ta có: l² = h² + r², suy ra l = √(h² + r²). Diện tích xung quanh của hình nón là: S_xq = πrl = πr√(h² + r²)."
    }
  ],
  "31-2": [
    {
      "question": "Thể tích của hình nón có bán kính r và chiều cao h là",
      "answers": [
        "V = 1/3πr²h",
        "V = πr²h",
        "V = 4/3πr²h",
        "V = 3πr²h"
      ],
      "explain": "Thể tích của hình nón có bán kính bán kính r và chiều cao h là: V = 1/3πr²h II. Thông hiểu"
    },
    {
      "question": "Cho hình chữ nhật có chiều dài 3cm, chiều rộng 2cm Quay hình chữ nhật đó một vòng quanh chiều dài của nó ta được một hình trụ có diện tích xung quanh bằng",
      "answers": [
        "12πcm²",
        "6πcm²",
        "12cm²",
        "18πcm²"
      ],
      "explain": "Ta mô tả như hình vẽ sau với AB = 3cm,BC = 2cm. Diện tích xung quanh của hình trụ tạo thành là: S_xq = 2πrh = 2π·BC·AB = 2π·2·3 = 12π(cm²)."
    },
    {
      "question": "Cho hình chữ nhật MNPQ có MN = 16cm,NP = 12cm. Khi quay hình chữ nhật đã cho một vòng quanh cạnh MN ta được một hình trụ có diện tích toàn phần (lấy π ≈ 3,14)khoảng",
      "answers": [
        "2110,08cm²",
        "2813,44cm²",
        "1055,04cm²",
        "1205,76cm²"
      ],
      "explain": "Diện tích toàn phần của hình trụ tạo thành là: S_tp = 2πrh + 2πr² = 2π·NP·MN + 2π·NP² = 2π·12·16 + 2π·12² = 672π ≈ 2110,08(cm²)."
    },
    {
      "question": "Cho hình chữ nhật có chiều dài 10cm, chiều rộng 7cm. Quay hình chữ nhật đó một vòng quanh chiều dài của nó ta được một hình trụ có thể tích bằng",
      "answers": [
        "490πcm³",
        "700πcm³",
        "980πcm³",
        "(490π)/(3)cm³"
      ],
      "explain": "Theo đề, ta có AB = 10cm,BC = 7cm. Thể tích của hình trụ đó là: V = πr²h = π·BC²·AB = π·7²·10 = 490π(cm³). Vậy thể tích của hình trụ đó bằng 490πcm³."
    }
  ],
  "31-3": [
    {
      "question": "Cho hình trụ có bán kính đáy r = 8cmvà diện tích toàn phần 564πcm². Chiều cao của hình trụ bằng",
      "answers": [
        "27,25cm",
        "32,25cm",
        "70,5cm",
        "54,5 cm"
      ],
      "explain": "Gọi chiều cao của hình trụ là h(cm). Công thức tính diện tích toàn phần của hình trụ là S_tp = 2πr(h + r) Suy ra: 2π·8(h + 8) = 564π Nên h + 8 = 35,25 Do đó h = 27,25(cm). III. Vận dụng"
    },
    {
      "question": "Một hình trụ (T) được tạo ra khi quay hình chữ nhật ABCD một vòng quanh cạnh AB. Biết AC = 2a√2 và ACB(^) = 45°. Thể tích V của hình trụ (T) là",
      "answers": [
        "V = 8πa³",
        "V = 16πa³",
        "V = 4πa³",
        "V = 12πa³"
      ],
      "explain": "Vì ABCD là hình chữ nhật nên AB⊥BC. Vì tam giác ABC vuông tại B nên: ⦁AB = AC·sinACB(^) = 2a√2·sin45° = 2a. ⦁BC = AC·cosACB(^) = 2a√2·cos45° = 2a. Thể tích V của hình trụ (T) là: V = πr²h = π·BC²·AB = π·(2a)²·2a = 8πa³."
    },
    {
      "question": "Một hình trụ (T) được tạo ra khi quay hình chữ nhật ABCD một vòng quanh cạnh AB. Biết AC = 2√2 và ∠ACB = 45°. Tính thể tích V của hình trụ (T). (Kết quả làm tròn đến hàng phần mười)",
      "answers": [
        "25,1",
        "25,2",
        "25,0",
        "25,3"
      ],
      "explain": "Vì ABCD là hình chữ nhật nên AB⊥BC. Vì tam giác ABC vuông tại B nên: ⦁ AB = AC·sinACB(^) = 2√2·sin45° = 2. ⦁ BC = AC·cosACB(^) = 2√2·cos45° = 2. Thể tích V của hình trụ (T) là: V = πr²h = π·BC²·AB = π·2²·2 = 8π.",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Hình trụ quay quanh cạnh AB",
        "params": {
          "tag": "Hình trụ quay quanh cạnh AB",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 300\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g stroke=\"#0f172a\" stroke-width=\"1.5\" fill=\"none\"><ellipse cx=\"180\" cy=\"80\" rx=\"110\" ry=\"35\"/><path d=\"M 70 80 L 70 200\" stroke-dasharray=\"4,4\"/><path d=\"M 70 200 C 70 235, 290 235, 290 200\" stroke-dasharray=\"4,4\"/><ellipse cx=\"180\" cy=\"200\" rx=\"110\" ry=\"35\" stroke-dasharray=\"4,4\"/><path d=\"M 290 80 L 290 200\"/><line x1=\"180\" y1=\"30\" x2=\"180\" y2=\"250\"/><line x1=\"180\" y1=\"80\" x2=\"290\" y2=\"80\" stroke-dasharray=\"4,4\"/><line x1=\"180\" y1=\"200\" x2=\"290\" y2=\"200\" stroke-dasharray=\"4,4\"/><polygon points=\"180,80 290,200 180,200\" fill=\"#ffedd5\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><line x1=\"180\" y1=\"80\" x2=\"290\" y2=\"200\" stroke=\"#1e293b\" stroke-width=\"1.5\"/></g><g fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-style=\"italic\" font-size=\"18\"><text x=\"135\" y=\"110\">A</text><text x=\"135\" y=\"215\">B</text><text x=\"295\" y=\"225\">C</text><text x=\"295\" y=\"90\">D</text></g><text x=\"215\" y=\"200\" fill=\"#0f172a\" font-family=\"Arial, sans-serif\" font-size=\"16\">45°</text><path d=\"M 265 200 A 35 35 0 0 0 262 182\" stroke=\"#0f172a\" stroke-width=\"1.2\" fill=\"none\"/></svg>"
        }
      }
    },
    {
      "question": "Cho tam giác ABC vuông tại A có BC = 20 cm, AB = 16 cm. Quay tam giác ABC quanh cạnh AB ta được một hình nón có diện tích toàn phần bằng bao nhiêu? (Lấy pi = 3,14 kết quả làm tròn đến hàng đơn vị)",
      "answers": [
        "1206",
        "1207",
        "1205",
        "1208"
      ],
      "explain": "Hình nón được tạo thành có đường sinh l = BC = 20 cm, chiều cao h = AB = 16 cm. Ta có l² = h² + r² suy ra r² = l² - h² = 20² - 16² = 144 Do đó bán kính của hình nón là r = 12 cm. Diện tích toàn phần cần tìm là: S_tp = πr(l + r) = π.AC(BC + AC) = π.12(20 + 12) =384π ≈ 1206 (cm²). TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 28: Đường tròn ngoại tiếp và đường tròn nội tiếp của một tam giác Trắc nghiệm Toán 9 Bài 29: Tứ giác nội tiếp Trắc nghiệm Toán 9 Bài 30: Đa giác đều Trắc nghiệm tổng hợp Toán 9 Chương 9 Trắc nghiệm Toán 9 Bài 32: Hình cầu Trắc nghiệm tổng hợp Toán 9 Chương 10 Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Quay tam giác vuông tạo thành hình nón",
        "params": {
          "tag": "Quay tam giác vuông tạo thành hình nón",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g transform=\"translate(0, -5)\"><line x1=\"105\" y1=\"35\" x2=\"105\" y2=\"190\" stroke=\"#d4af37\" stroke-width=\"2.5\"/><polygon points=\"105,45 105,170 30,170\" fill=\"#fef08a\" opacity=\"0.85\"/><line x1=\"105\" y1=\"45\" x2=\"30\" y2=\"170\" stroke=\"#b45309\" stroke-width=\"1.8\"/><line x1=\"30\" y1=\"170\" x2=\"105\" y2=\"170\" stroke=\"#b45309\" stroke-width=\"1.8\"/><rect x=\"92\" y=\"157\" width=\"13\" height=\"13\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\"/><path d=\"M 90 105 C 96 100 96 110 90 105\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><polygon points=\"88,103 92,107 90,111\" fill=\"#dc2626\"/><text x=\"114\" y=\"53\" fill=\"#1e293b\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-style=\"italic\">B</text><text x=\"114\" y=\"175\" fill=\"#1e293b\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-style=\"italic\">A</text><text x=\"15\" y=\"182\" fill=\"#1e293b\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-style=\"italic\">C</text><text x=\"75\" y=\"203\" fill=\"#1e293b\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-style=\"italic\">a)</text><path d=\"M 162 103 Q 170 95 178 103\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><polygon points=\"176,98 185,103 176,108\" fill=\"#dc2626\"/><g transform=\"translate(60, 0)\"><line x1=\"215\" y1=\"15\" x2=\"215\" y2=\"200\" stroke=\"#d4af37\" stroke-width=\"2.5\"/><polygon points=\"215,35 150,170 215,170\" fill=\"#eab308\" opacity=\"0.5\"/><path d=\"M 140 170 C 140 150 290 150 290 170\" fill=\"#fef08a\" opacity=\"0.6\" stroke=\"#b45309\" stroke-dasharray=\"4,3\" stroke-width=\"1.5\"/><path d=\"M 140 170 C 140 190 290 190 290 170\" fill=\"#fef08a\" opacity=\"0.7\" stroke=\"#b45309\" stroke-width=\"1.8\"/><line x1=\"215\" y1=\"35\" x2=\"140\" y2=\"170\" stroke=\"#b45309\" stroke-width=\"1.8\"/><line x1=\"215\" y1=\"35\" x2=\"290\" y2=\"170\" stroke=\"#b45309\" stroke-width=\"1.8\"/><line x1=\"215\" y1=\"35\" x2=\"215\" y2=\"170\" stroke=\"#b45309\" stroke-dasharray=\"4,3\" stroke-width=\"1.5\"/><rect x=\"202\" y=\"157\" width=\"13\" height=\"13\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.5\"/><circle cx=\"220\" cy=\"105\" r=\"2\" fill=\"#dc2626\"/><text x=\"226\" y=\"43\" fill=\"#1e293b\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-style=\"italic\">B</text><text x=\"225\" y=\"175\" fill=\"#1e293b\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-style=\"italic\">A</text><text x=\"130\" y=\"182\" fill=\"#1e293b\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-style=\"italic\">C</text><text x=\"215\" y=\"203\" fill=\"#1e293b\" font-family=\"Arial, sans-serif\" font-size=\"18\" font-style=\"italic\">b)</text></g></g></svg>"
        }
      }
    }
  ],
  "32-1": [
    {
      "question": "Hình cầu tâm O bán kính R được tạo ra khi quay",
      "answers": [
        "nửa hình tròn tâm O bán kính R quanh đường kính của nó",
        "tam giác vuông quanh cạnh góc vuông",
        "hình chữ nhật quanh một cạnh của nó",
        "nửa đường tròn tâm O bán kính R quanh đường kính của nó"
      ],
      "explain": "Hình cầu tâm O bán kính R được tạo ra khi quay nửa hình tròn tâm O bán kính R quanh đường kính của nó."
    },
    {
      "question": "Cho hình vẽ dưới đây. Bán kính hình cầu bằng",
      "answers": [
        "5cm",
        "√10cm",
        "10cm",
        "20cm"
      ],
      "explain": "Quan sát hình vẽ, ta thấy hình cầu có độ dài đường kính là 10cm. Suy ra bán kính của hình cầu là: R = 10/2 = 5(cm).",
      "figure": {
        "type": "vietjack_svg",
        "caption": "Hình cầu đường kính 10 cm",
        "params": {
          "tag": "Hình cầu đường kính 10 cm",
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\"><rect width=\"100%\" height=\"100%\" rx=\"8\" fill=\"#ffffff\"/><g transform=\"translate(130, 110)\"><ellipse cx=\"0\" cy=\"0\" rx=\"90\" ry=\"90\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><ellipse cx=\"0\" cy=\"0\" rx=\"90\" ry=\"25\" fill=\"none\" stroke=\"#2563eb\" stroke-dasharray=\"4,3\" stroke-width=\"1.5\"/><ellipse cx=\"0\" cy=\"0\" rx=\"25\" ry=\"90\" fill=\"none\" stroke=\"#2563eb\" stroke-dasharray=\"4,3\" stroke-width=\"1.5\"/><line x1=\"0\" y1=\"-90\" x2=\"0\" y2=\"90\" stroke=\"#2563eb\" stroke-dasharray=\"4,3\" stroke-width=\"1.5\"/><circle cx=\"0\" cy=\"-90\" r=\"2\" fill=\"#000\"/><circle cx=\"0\" cy=\"90\" r=\"2\" fill=\"#000\"/><circle cx=\"0\" cy=\"0\" r=\"2.5\" fill=\"#000\"/><text x=\"-16\" y=\"6\" fill=\"#dc2626\" font-style=\"italic\" font-weight=\"bold\" font-family=\"Arial, sans-serif\" font-size=\"14\">O</text></g><g transform=\"translate(255, 15)\"><line x1=\"-10\" y1=\"0\" x2=\"10\" y2=\"0\" stroke=\"#16a34a\" stroke-dasharray=\"3,2\" stroke-width=\"1.5\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"190\" stroke=\"#16a34a\" stroke-width=\"1.5\"/><polygon points=\"0,0 -4,8 4,8\" fill=\"#16a34a\"/><polygon points=\"0,190 -4,182 4,182\" fill=\"#16a34a\"/></g><g transform=\"translate(255, 205)\"><line x1=\"-10\" y1=\"0\" x2=\"10\" y2=\"0\" stroke=\"#16a34a\" stroke-dasharray=\"3,2\" stroke-width=\"1.5\"/></g><text x=\"285\" y=\"105\" fill=\"#dc2626\" font-style=\"italic\" font-weight=\"bold\" font-family=\"Arial, sans-serif\" font-size=\"15\">10 cm</text></svg>"
        }
      }
    },
    {
      "question": "Khi cắt hình cầu tâm O bán kính R bởi một mặt phẳng bất kỳ thì mặt cắt thu được luôn là một",
      "answers": [
        "hình tròn",
        "hình vuông",
        "hình chữ nhật",
        "hình tam giác"
      ],
      "explain": "Nếu cắt một hình cầu bởi một mặt phẳng thì phần chung giữa chúng là một hình tròn (như hình vẽ)."
    },
    {
      "question": "Mặt cầu bán kính R có diện tích là",
      "answers": [
        "S = 4πR²",
        "S = 4/3πR³",
        "S = 4πR³",
        "S = πR²"
      ],
      "explain": "Mặt cầu tâm O bán kính R có diện tích là: S = 4πR²."
    }
  ],
  "32-2": [
    {
      "question": "Hình cầu bán kính R có thể tích bằng",
      "answers": [
        "V = 4/3πR³",
        "V = 4πR³",
        "V = 4πR²",
        "V = πR²"
      ],
      "explain": "Thể tích hình cầu đã cho là: V = 4/3πR³. II. Thông hiểu"
    },
    {
      "question": "Hình cầu tâm O bán kính R có diện tích bề mặt bằng 4πm² thì có bán kính R là",
      "answers": [
        "R = 1m",
        "R = 3m",
        "R = 2m",
        "R = 4m"
      ],
      "explain": "Công thức diện tích bề mặt của hình cầu là S = 4πR². Suy ra R² = S/4π = 4π/4π = 1. Do đó R = 1m."
    },
    {
      "question": "Một mặt cầu có đường kính d = 30cm. Diện tích mặt cầu đó bằng",
      "answers": [
        "900πcm²",
        "225cm²",
        "225πcm²",
        "900cm²"
      ],
      "explain": "Bán kính của mặt cầu đó là: R = d/2 = 30/2 = 15(cm). Diện tích mặt cầu đó là: S = 4πR² = 4π·15² = 900π(cm²)."
    },
    {
      "question": "Cho hình cầu có đường kính của đường tròn lớn là 50dm. Thể tích hình cầu đó bằng",
      "answers": [
        "(62500π)/(3)dm³",
        "15625πdm³",
        "(15625π)/(3)dm³",
        "62500πdm³"
      ],
      "explain": "Bán kính của hình cầu đó là: R = 50/2 = 25(dm). Thể tích của hình cầu đó là: V = 4/3πR³ = 4/3π·25³ = (62500π)/(3)(dm³)."
    }
  ],
  "32-3": [
    {
      "question": "Một quả bóng bi-a có dạng hình cầu, biết đường kính của nó bằng 61mm. Độ dài đường tròn lớn của quả bóng bi-a (lấy π ≈ 3,14) khoảng",
      "answers": [
        "191,54mm",
        "95,77mm",
        "182,65mm",
        "150,68mm"
      ],
      "explain": "Độ dài đường tròn lớn của quả bóng bi-a hình cầu là chu vi hình tròn có đường kính bằng đường kính của quả bóng bi-a hình cầu. Suy ra độ dài đường tròn lớn của quả bóng bi-a là: C = πd = 61π ≈ 61·3,14 = 191,54(mm). III. Vận dụng"
    },
    {
      "question": "Một tháp nước có bể chứa là một hình cầu, bán kính phía trong đo được là 6m. Người ta dự tínhlượng nước đựng đầy trong tháp đó đủ dùng cho một khu dân cư trong một ngày. Cho biết khu dân cư đócó 6520 người. Hỏi người ta đã dự tính mức bình quân mỗi người dùng bao nhiêu lít nước trong một ngày (lấy π ≈ 3,14)?",
      "answers": [
        "139 lít",
        "140 lít",
        "138 lít",
        "141lít"
      ],
      "explain": "Dung tích của bể chứa là: V = 4/3πR³ ≈ 4/3·3,14·6³ = 904,320(m³) = 904320(dm³) = 904320(l). Số lít nước người ta đã dự tính mức bình quân mỗi người dùng trong một ngày là: 904320:6520 ≈ 139(l). Do đó người ta đã dự tính mức bình quân mỗi người dùng 139lít nước trong một ngày."
    },
    {
      "question": "Một tháp nước có bể chứa là một hình cầu, bán kính phía trong đo được là 6 m. Người ta dự tính lượng nước đựng đầy trong tháp đó đủ dùng cho một khu dân cư trong một ngày. Cho biết khu dân cư đó có 6520 người. Hỏi người ta đã dự tính mức bình quân mỗi người dùng bao nhiêu lít nước trong một ngày? (lấy π ≈ 3,14, kết quả làm tròn đến hàng đơn vị)",
      "answers": [
        "139",
        "140",
        "138",
        "141"
      ],
      "explain": "Dung tích của bể chứa là: V = 4/3πR³ ≈ 4/3·3,14·6³ = 904,320 (m³) = 904 320 (dm³) = 904 320 (l) Số lít nước người ta đã dự tính mức bình quân mỗi người dùng trong một ngày là: 904 320: 6 520 ≈ 139 (l) Do đó người ta đã dự tính mức bình quân mỗi người dùng 139 lít nước trong một ngày."
    },
    {
      "question": "Một tháp nước có bể chứa là một hình cầu, đường kính bên trong của bể đo được là 6 mét. Người ta dự tính lượng nước đựng đầy trong bể đủ dùng cho một khu dân cư trong 5 ngày. Cho biết khu dân cư đó có 1304 người. Hỏi người ta đã dự tính mức bình quân mỗi người dùng bao nhiêu lít nước trong một ngày? (Lấy π ≈ 3,14, kết quả làm tròn đến chữ số thập phân thứ nhất).",
      "answers": [
        "86,9",
        "87,0",
        "86,8",
        "87,1"
      ],
      "explain": "Bán kính hình cầu của bể nước là R = 6: 2 = 3 (m) Thể tích của bể nước hình cầu là: V = 4/3πR³ = 4/3·3,14·3³ =113,04 (m³) = 113 040 (dm³) Lượng nước chứa đầy bể xấp xỉ 113 040 lít nước. Lượng nước trung bình mỗi người dùng trong một ngày là: 113 040: 1 304 ≈ 85,9 (l). TRẮC NGHIỆM ONLINE Xem thêm bài tập trắc nghiệm Toán lớp 9 Kết nối tri thức có đáp án hay khác: Trắc nghiệm Toán 9 Bài 28: Đường tròn ngoại tiếp và đường tròn nội tiếp của một tam giác Trắc nghiệm Toán 9 Bài 29: Tứ giác nội tiếp Trắc nghiệm Toán 9 Bài 30: Đa giác đều Trắc nghiệm tổng hợp Toán 9 Chương 9 Trắc nghiệm Toán 9 Bài 31: Hình trụ và hình nón Trắc nghiệm tổng hợp Toán 9 Chương 10 Xem thêm các tài liệu học tốt lớp 9 hay khác: Giải sgk Toán 9 Kết nối tri thức Giải SBT Toán 9 Kết nối tri thức HOT 1000+ đề thi cuối kì 1 lớp 1-12 đầy đủ các môn (Update 2026) (chỉ từ 60k) TÀI LIỆU CLC DÀNH CHO GIÁO VIÊN VÀ PHỤ HUYNH LỚP 9 Bộ giáo án, bài giảng powerpoint, đề thi file word có đáp án 2026 tại https://tailieugiaovien.com.vn/ Hỗ trợ zalo: VietJack Official Tổng đài hỗ trợ đăng ký: 084 283 45 85 Đề thi vào 10 các sở Hà Nội, Tp. Hồ Chí Minh. 41 tài liệu Giáo án Word 9 95 tài liệu Đề thi giữa kì, cuối kì 9 254 tài liệu Chuyên đề dạy thêm Toán, Lí, Hóa. 9 71 tài liệu Đề thi HSG 9 8 tài liệu Bài giảng Powerpoint 9 42 tài liệu Xem tất cả tài liệu Công cụ giáo viên (2048.VN) Tạo- trộn đề thi miễn phí từ file PDF, Word, Giao bài nhanh chóng, Hoàn toàn Free Tạo đề, số hóa đề thi từ PDF/Word/Excel Nhập đề nhanh, trích xuất nội dung tự động. Trộn đề thành nhiều mã, Download/In đề thi offline Tạo nhiều mã đề khác nhau, xuất file hoặc in dễ dàng. Quản lý lớp học Theo dõi học sinh, điểm số và kết quả học tập trực quan. Giao bài tập, tổ chức thi kiểm tra trực tuyến Giao bài, chấm điểm và thống kê kết quả ngay trên hệ thống. Khám phá công cụ Loạt bài Giải sgk Toán 9 Tập 1 & Tập 2 của chúng tôi được biên soạn bám sát nội dung sgk Toán 9 Kết nối tri thức (NXB Giáo dục). Trang trước Trang sau Giải bài tập lớp 9 Kết nối tri thức khác Soạn văn 9 (hay nhất) Soạn văn 9 (ngắn nhất) Giải sgk Toán 9 Giải Tiếng Anh 9 Global Success Giải sgk Khoa học tự nhiên 9 Giải sgk Lịch Sử 9 Giải sgk Địa Lí 9 Giải sgk Giáo dục công dân 9 Giải sgk Tin học 9 Giải sgk Công nghệ 9 Giải sgk Hoạt động trải nghiệm 9 Giải sgk Âm nhạc 9 Giải sgk Mĩ thuật 9 Zalo Hỗ trợ trực tuyến 24/7 Tư vấn tài liệu, khóa học VietJack FREE Công cụ giáo viên Tạo đề online từ PDF / Word Trộn nhiều mã đề, in Offline Giao bài online, Quản lí lớp học Khám phá công cụ (2048.VN) Giải bài tập Lớp 12 Lớp 11 Lớp 10 Lớp 9 Lớp 8 Lớp 7 Lớp 6 Lớp 5 Lớp 4 Lớp 3 Lớp 2 Lớp 1 Tài liệu giáo viên VIP Đề thi & Đáp án Giáo án Bài giảng PowerPoint ĐGNL & Tốt nghiệp Khóa học online Phòng luyện thi Hỏi đáp Sách Công cụ giáo viên FREE Tạo đề online từ PDF/Word Trộn đề thi thành nhiều mã đề Tổ chức thi / Giao bài tập CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ GIÁO DỤC VIETJACK Số giấy chứng nhận đăng ký kinh doanh: 0108307822, ngày cấp: 04/06/2018, nơi cấp: Sở Kế hoạch và Đầu tư thành phố Hà Nội. Chính sách Chính sách bảo mật Hình thức thanh toán Chính sách đổi trả khóa học Chính sách hủy khóa học Liên hệ Bản quyền Về chúng tôi --> Liên hệ với chúng tôi Tầng 2, G4 - G5 Tòa nhà Five Star Garden, số 2 Kim Giang, Phường Khương Đình, Hà Nội Phone: 084 283 45 85 Email: hotro@vietjack.com"
    }
  ]
};
