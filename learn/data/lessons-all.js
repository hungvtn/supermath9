// Consolidated lessons database (94 levels — kèm hình vẽ dữ liệu SVG)
export const LESSONS_ALL = {
  "1-1": [
    {
      "question": "Phương trình bậc nhất hai ẩn x và y là hệ thức dạng",
      "answers": [
        "ax + by = c",
        "ax² + by = c",
        "0x + 0y = c",
        "ax + b√y = c"
      ],
      "explain": "\n            Phương trình bậc nhất hai ẩn x và y là hệ thức dạng<br>\n            <p class=\"center-text highlight red\">ax + by = c</p>\n        "
    },
    {
      "question": "Quan sát hai đường thẳng d₁ và d₂ biểu diễn tập nghiệm của một hệ phương trình bậc nhất hai ẩn trên lưới tọa độ hình vẽ bên. Cặp nghiệm (x; y) của hệ là:",
      "answers": [
        "(2; 1)",
        "(1; 2)",
        "(3; 1)",
        "(2; 3)"
      ],
      "explain": "Nhìn trên lưới tọa độ Oxy, d₁ cắt d₂ tại điểm M(2; 1) nên nghiệm của hệ là (2; 1).",
      "figure": {
        "type": "linear_system_graph",
        "params": {
          "x0": 2,
          "y0": 1,
          "tag": "Đọc nghiệm hệ phương trình qua giao điểm M"
        }
      }
    },
    {
      "question": "Hệ thức nào <span class='highlight red'>không</span> là phương trình bậc nhất hai ẩn",
      "answers": [
        "0x + 0y = 5",
        "3x + 2y = 6",
        "7y = 2",
        "0x + y = -1"
      ],
      "explain": "\n            Phương trình bậc nhất hai ẩn x và y là hệ thức dạng<br>\n            <p class=\"center-text\">ax + by = c</p>\n            <p>Trong đó a và b <span class=\"highlight red\">không đồng thời bằng 0</span></p>\n        "
    },
    {
      "question": "Cặp số nào sau đây là nghiệm của phương trình x + 3y = -5",
      "answers": [
        "(4; -3)",
        "(-2; 2)",
        "(3; 1)",
        "(-6; 2)"
      ],
      "explain": "\n            Thay x = 4, y = -3 vào phương trình ta được<br>\n            4 + 3(-3) = -5<br>\n            -5 = -5 (Đúng)\n        "
    },
    {
      "question": "Cặp số nào sau đây là nghiệm của phương trình 2x - y = 7",
      "answers": [
        "(5; 3)",
        "(3; 1)",
        "(2; -2)",
        "(6; -5)"
      ],
      "explain": "\n            Thay từng cặp số vào phương trình 2x - y = 7<br>\n            Với (5; 3): 2(5) - 3 = 10 - 3 = 7 (Đúng)<br>\n            Các cặp còn lại không thỏa mãn.\n        "
    },
    {
      "question": "Điều kiện để hệ số của phương trình ax + by = c không phải là phương trình bậc nhất hai ẩn là",
      "answers": [
        "a = 0 và b = 0",
        "a = 0 hoặc b = 0",
        "a = 1 và b = -1",
        "c = 0"
      ],
      "explain": "\n            Phương trình bậc nhất hai ẩn có dạng ax + by = c<br>\n            Trong đó, a và b <span class=\"highlight red\">không đồng thời bằng 0</span>.\n        "
    },
    {
      "question": "Phương trình nào sau đây là phương trình bậc nhất hai ẩn",
      "answers": [
        "2x - 3y = 5",
        "x² + y = 4",
        "y² = 7",
        "√x + y = 1"
      ],
      "explain": "\n            Phương trình bậc nhất hai ẩn có dạng ax + by = c<br>\n            Phương trình 2x - 3y = 5 là đúng dạng.\n        "
    },
    {
      "question": "Tìm giá trị của m để cặp số (1; -2) là nghiệm của phương trình mx - y = 5",
      "answers": [
        "3",
        "5",
        "7",
        "0"
      ],
      "explain": "\n            Thay x = 1, y = -2 vào phương trình mx - y = 5<br>\n            m(1) - (-2) = 5<br>\n            m + 2 = 5 ⟹ m = 3.\n        "
    },
    {
      "question": "Phương trình nào có nghiệm (2; 3)",
      "answers": [
        "x + 2y = 8",
        "x - y = 5",
        "3x + y = 10",
        "2x - 3y = 6"
      ],
      "explain": "\n            Thay x = 2, y = 3 vào từng phương trình:<br>\n            Với x + 2y = 8: 2 + 2(3) = 8 (Đúng).<br>\n            Các phương trình còn lại không thỏa mãn.\n        "
    },
    {
      "question": "Cặp nghiệm nào đúng với phương trình 3x + 4y = 12",
      "answers": [
        "(4; 0)",
        "(2; 3)",
        "(0; 3)",
        "(1; 2)"
      ],
      "explain": "\n            Thay từng cặp nghiệm vào phương trình 3x + 4y = 12:<br>\n            Với (4; 0): 3(4) + 4(0) = 12 (Đúng).<br>\n            Các cặp còn lại không thỏa mãn.\n        "
    }
  ],
  "1-2": [
    {
      "question": "Dựa vào giao điểm M của hai đường thẳng d₁, d₂ trên lưới tọa độ bên dưới, hệ phương trình có nghiệm duy nhất là:",
      "answers": [
        "(3; 2)",
        "(2; 3)",
        "(3; 1)",
        "(1; 2)"
      ],
      "explain": "Chiếu điểm M xuống trục Ox được x = 3, chiếu sang trục Oy được y = 2 ⇒ (3; 2).",
      "figure": {
        "type": "linear_system_graph",
        "params": {
          "x0": 3,
          "y0": 2,
          "tag": "Đọc tọa độ giao điểm M(x; y)"
        }
      }
    },
    {
      "question": "Giải hệ phương trình<br>{{SYS: 2x + y = 5 ;; 3x − y = 5}}<br>bằng phương pháp cộng đại số:",
      "answers": [
        "(2; 1)",
        "(3; −1)",
        "(1; 3)",
        "(4; −3)"
      ],
      "explain": "Cộng từng vế của hai phương trình:<br>(2x + y) + (3x − y) = 5 + 5 ⇔ 5x = 10 ⇒ x = 2.<br>Thế x = 2 vào phương trình đầu: 2(2) + y = 5 ⇒ y = 5 − 4 = 1.<br>Vậy nghiệm của hệ là (2; 1)."
    },
    {
      "question": "Giải hệ phương trình<br>{{SYS: x + 2y = 7 ;; 3x − 4y = 1}}<br>bằng phương pháp cộng đại số:",
      "answers": [
        "(3; 2)",
        "(1; 3)",
        "(2; 2,5)",
        "(−1; 4)"
      ],
      "explain": "Nhân phương trình thứ nhất với 2, ta được:<br>{{SYS: 2x + 4y = 14 ;; 3x − 4y = 1}}<br>Cộng từng vế hai phương trình trên: 5x = 15 ⇒ x = 3.<br>Thế x = 3 vào phương trình đầu: 3 + 2y = 7 ⇒ 2y = 4 ⇒ y = 2.<br>Vậy nghiệm của hệ là (3; 2)."
    },
    {
      "question": "Giải hệ phương trình<br>{{SYS: x + y = 5 ;; x − y = 3}}<br>bằng phương pháp cộng đại số:",
      "answers": [
        "(4; 1)",
        "(3; 2)",
        "(2; 3)",
        "(1; 4)"
      ],
      "explain": "Cộng từng vế của hai phương trình ta được:<br>(x + y) + (x − y) = 5 + 3 ⇔ 2x = 8 ⇒ x = 4.<br>Thế x = 4 vào phương trình thứ nhất: 4 + y = 5 ⇒ y = 1.<br>Vậy nghiệm của hệ là (4; 1)."
    },
    {
      "question": "Giải hệ phương trình<br>{{SYS: 2x + y = 9 ;; 3x − y = 6}}<br>bằng phương pháp cộng đại số:",
      "answers": [
        "(3; 3)",
        "(2; 5)",
        "(1; 7)",
        "(4; 1)"
      ],
      "explain": "Cộng từng vế của hai phương trình ta được:<br>(2x + y) + (3x − y) = 9 + 6 ⇔ 5x = 15 ⇒ x = 3.<br>Thế x = 3 vào phương trình thứ nhất: 2(3) + y = 9 ⇒ y = 3.<br>Vậy nghiệm của hệ là (3; 3)."
    },
    {
      "question": "Giải hệ phương trình<br>{{SYS: 4x + 3y = 18 ;; 2x − 3y = 0}}<br>bằng phương pháp cộng đại số:",
      "answers": [
        "(3; 2)",
        "(2; 1)",
        "(4; 0)",
        "(1; 3)"
      ],
      "explain": "Cộng từng vế của hai phương trình ta được:<br>(4x + 3y) + (2x − 3y) = 18 + 0 ⇔ 6x = 18 ⇒ x = 3.<br>Thế x = 3 vào phương trình thứ hai: 2(3) − 3y = 0 ⇒ 3y = 6 ⇒ y = 2.<br>Vậy nghiệm của hệ là (3; 2)."
    },
    {
      "question": "Giải hệ phương trình<br>{{SYS: 5x + y = 20 ;; 3x − y = 12}}<br>bằng phương pháp cộng đại số:",
      "answers": [
        "(4; 0)",
        "(5; −5)",
        "(3; 5)",
        "(2; 10)"
      ],
      "explain": "Cộng từng vế của hai phương trình ta được:<br>(5x + y) + (3x − y) = 20 + 12 ⇔ 8x = 32 ⇒ x = 4.<br>Thế x = 4 vào phương trình đầu: 5(4) + y = 20 ⇒ y = 0.<br>Vậy nghiệm của hệ là (4; 0)."
    },
    {
      "question": "Giải hệ phương trình<br>{{SYS: 3x + 2y = 12 ;; 2x − y = 8}}<br>bằng phương pháp cộng đại số:",
      "answers": [
        "(4; 0)",
        "(3; 1)",
        "(2; 3)",
        "(1; −6)"
      ],
      "explain": "Nhân hai vế của phương trình thứ hai với 2, ta được:<br>{{SYS: 3x + 2y = 12 ;; 4x − 2y = 16}}<br>Cộng từng vế hai phương trình trên: 7x = 28 ⇒ x = 4.<br>Thế x = 4 vào phương trình 2x − y = 8: 2(4) − y = 8 ⇒ y = 0.<br>Vậy nghiệm của hệ là (4; 0)."
    },
    {
      "question": "Giải hệ phương trình<br>{{SYS: x + 3y = 10 ;; 2x − y = 6}}<br>bằng phương pháp cộng đại số:",
      "answers": [
        "(4; 2)",
        "(3; 1)",
        "(2; 3)",
        "(1; 3)"
      ],
      "explain": "Nhân hai vế phương trình thứ hai với 3, ta được:<br>{{SYS: x + 3y = 10 ;; 6x − 3y = 18}}<br>Cộng từng vế hai phương trình: 7x = 28 ⇒ x = 4.<br>Thế x = 4 vào phương trình đầu: 4 + 3y = 10 ⇒ 3y = 6 ⇒ y = 2.<br>Vậy nghiệm của hệ là (4; 2)."
    },
    {
      "question": "Giải hệ phương trình<br>{{SYS: 3x + y = 9 ;; 4x − 2y = 2}}<br>bằng phương pháp cộng đại số:",
      "answers": [
        "(2; 3)",
        "(1; 6)",
        "(3; 0)",
        "(4; −3)"
      ],
      "explain": "Nhân phương trình thứ nhất với 2, ta được:<br>{{SYS: 6x + 2y = 18 ;; 4x − 2y = 2}}<br>Cộng từng vế hai phương trình: 10x = 20 ⇒ x = 2.<br>Thế x = 2 vào phương trình đầu: 3(2) + y = 9 ⇒ y = 3.<br>Vậy nghiệm của hệ là (2; 3)."
    },
    {
      "question": "Giải hệ phương trình<br>{{SYS: x − 2y = −7 ;; 3x + y = 14}}<br>bằng phương pháp cộng đại số:",
      "answers": [
        "(3; 5)",
        "(2; 4)",
        "(4; 2)",
        "(1; 11)"
      ],
      "explain": "Nhân phương trình thứ hai với 2, ta được:<br>{{SYS: x − 2y = −7 ;; 6x + 2y = 28}}<br>Cộng từng vế hai phương trình: 7x = 21 ⇒ x = 3.<br>Thế x = 3 vào phương trình thứ hai: 3(3) + y = 14 ⇒ y = 5.<br>Vậy nghiệm của hệ là (3; 5)."
    }
  ],
  "1-3": [
    {
      "question": "Hệ thức nào <span class='highlight red'>không</span> là phương trình bậc nhất hai ẩn",
      "answers": [
        "0x + 0y = 1",
        "5x - 8y = 0",
        "4x + 0y = -2",
        "0x - 3y = 9"
      ],
      "explain": "\n            Phương trình bậc nhất hai ẩn x và y là hệ thức dạng<br>\n            <p class=\"center-text\">ax + by = c</p>\n            <p> Trong đó a và b <span class=\"highlight red\">không đồng thời bằng 0\n            </span></p>\n        "
    },
    {
      "question": "Cặp số nào sau đây là nghiệm của phương trình 4x - 3y = 21",
      "answers": [
        "(3; -3)",
        "(9; 3)",
        "(6; -2)",
        "(-9; 0)"
      ],
      "explain": "\n            Thay x = 3, y = -3 vào phương trình ta được<br>\n            4.3 - 3(-3) = 21<br>\n            21 = 21 (Luôn đúng)\n        "
    },
    {
      "question": "Đâu <span class='highlight red'>không</span> phải là hệ phương trình bậc nhất hai ẩn",
      "answers": [
        "{{SYS: 3x = 9 ;; 8x − 2y² = 9}}",
        "{{SYS: −x − 3y = 3 ;; 8x + 2y = −6}}",
        "{{SYS: 7x + y = 0 ;; x − y = 2}}",
        "{{SYS: −y = 1 ;; 6x + y = 4}}"
      ],
      "explain": "Phương trình 8x − 2y² = 9 chứa y² (bậc hai), không phải phương trình bậc nhất hai ẩn."
    },
    {
      "question": "Một mảnh vườn hình chữ nhật có chu vi 34m. Nếu tăng \n        chiều dài thêm 3m và tăng chiều rộng thêm 2m thì diện tích tăng \n        thêm 45m². Đâu là hệ phương trình tính chiều dài, chiều rộng của \n        mảnh vườn.",
      "answers": [
        "{{SYS: 2(x + y) = 34 ;; (x + 2)(y + 3) = xy + 45}}",
        "{{SYS: 2(x − y) = 10 ;; (x + 1)(y − 2) = xy − 20}}",
        "{{SYS: 3(x + y) = 45 ;; (x + 3)(y + 5) = xy + 80}}",
        "{{SYS: x + y = 20 ;; (x + 4)(y − 1) = xy + 15}}"
      ],
      "explain": "Gọi chiều rộng và chiều dài của mảnh vườn lần lượt là x, y (m).<br>Chu vi hình chữ nhật là 2(x + y) = 34 (1).<br>Khi tăng chiều rộng thêm 2 m và chiều dài thêm 3 m, diện tích tăng 45 m² nên (x + 2)(y + 3) = xy + 45 (2).<br>Vậy hệ phương trình là:<br>{{SYS: 2(x + y) = 34 ;; (x + 2)(y + 3) = xy + 45}}"
    },
    {
      "question": "Một công ty dự định sản xuất 1000 hộp khẩu trang theo kế hoạch. Do đẩy nhanh tiến độ mỗi ngày thêm 10 hộp nên công ty hoàn thành sớm hơn kế hoạch 5 ngày. Gọi thời gian dự kiến ban đầu là x (ngày) và năng suất dự kiến ban đầu là y (hộp/ngày). Hệ phương trình biểu diễn bài toán trên là:",
      "answers": [
        "{{SYS: xy = 1000 ;; (x − 5)(y + 10) = 1000}}",
        "{{SYS: xy = 1000 ;; (x − 3)(y + 8) = 1200}}",
        "{{SYS: xy = 1000 ;; (x − 4)(y + 12) = 800}}",
        "{{SYS: xy = 1500 ;; (x − 5)(y + 10) = xy + 15}}"
      ],
      "explain": "Tổng số hộp khẩu trang theo kế hoạch: xy = 1000 (1).<br>Thực tế làm xong trong (x − 5) ngày với năng suất (y + 10) hộp/ngày nên (x − 5)(y + 10) = 1000 (2).<br>Từ (1) và (2) ta có hệ phương trình:<br>{{SYS: xy = 1000 ;; (x − 5)(y + 10) = 1000}}"
    }
  ],
  "2-1": [
    {
      "question": "Giải hệ phương trình<br>{{SYS: x + y = 3 ;; 2x − 3y = 1}}<br>bằng phương pháp thế:",
      "answers": [
        "(2; 1)",
        "(3; 0)",
        "(1; 2)",
        "(-1; 4)"
      ],
      "explain": "\n            1. Từ phương trình thứ nhất ta có y = 3 - x.<br>\n            2. Thế vào phương trình thứ hai, ta được<br>\n            2x - 3(3 - x) = 1, hay 2x - 9 + 3x = 1, nên 5x = 10, suy ra x = 2.<br>\n            Từ đó y = 3 - 2 = 1.<br>\n            Vậy hệ phương trình đã cho có nghiệm là (2; 1).\n        "
    },
    {
      "question": "Giải hệ phương trình<br>{{SYS: x − 3y = 2 ;; −2x + 5y = 1}}<br>bằng phương pháp thế:",
      "answers": [
        "(-13; -5)",
        "(8; 6)",
        "(1; 2)",
        "(0; -2)"
      ],
      "explain": "\n            Từ phương trình thứ nhất ta có x = 3y + 2. Thế vào phương trình thứ hai, \n            ta được<br>\n            -2(3y + 2) + 5y = 1, tức là -6y - 4 + 5y = 1, suy ra -y = 5 hay y = -5.<br>\n            Từ đó x = 3 . (-5) + 2 = -13.<br>\n            Vậy hệ phương trình đã cho có nghiệm là (-13; -5).\n        "
    },
    {
      "question": "\n            Một mảnh vườn được đánh thành nhiều luống, mỗi luống trồng cùng một số \n            cây cải bắp. Hãy tính số cây cải bắp được trồng trên mảnh vườn đó, biết \n            rằng:<br>\n            - Nếu tăng thêm 8 luống, nhưng mỗi luống trồng ít đi 3 cây cải bắp thì số \n            cải bắp của cả vườn sẽ ít đi 108 cây;<br>\n            - Nếu giảm đi 4 luống, nhưng mỗi luống trồng thêm 2 cây thì số cải bắp cả \n            vườn sẽ tăng thêm 64 cây.<br>\n        ",
      "answers": [
        "720",
        "1080",
        "648",
        "900"
      ],
      "explain": "Gọi x là số luống, y là số cây cải bắp ở mỗi luống (x, y ∈ ℕ*). Số cây cả vườn là xy.<br>• Khi tăng 8 luống, giảm 3 cây/luống: (x + 8)(y − 3) = xy − 108 ⇔ −3x + 8y = −84 ⇔ 3x − 8y = 84 (1).<br>• Khi giảm 4 luống, thêm 2 cây/luống: (x − 4)(y + 2) = xy + 64 ⇔ 2x − 4y = 72 ⇔ x − 2y = 36 (2).<br>Ta có hệ:<br>{{SYS: 3x − 8y = 84 ;; x − 2y = 36}}<br>Từ (2) suy ra x = 2y + 36, thế vào (1): 3(2y + 36) − 8y = 84 ⇔ 6y + 108 − 8y = 84 ⇔ −2y = −24 ⇒ y = 12.<br>Suy ra x = 2(12) + 36 = 60.<br>Vậy số cây cải bắp cả vườn là: 60 × 12 = 720 (cây)."
    }
  ],
  "2-2": [
    {
      "question": "Giải hệ phương trình<br>{{SYS: 3x + 2y = 6 ;; 2x − 2y = 14}}<br>bằng phương pháp cộng đại số:",
      "answers": [
        "(4; -3)",
        "(1; 2)",
        "(4; 0)",
        "(3; -4)"
      ],
      "explain": "\n            Cộng từng vế của hai phương trình ta được 3x + 2y + 2x - 2y = 20 \n            hay 5x = 20, suy ra x = 4.<br><br>\n            Thế x = 4 vào phương trình thứ nhất, ta được 3 . 4 + 2y = 6 \n            hay 2y = -6, suy ra y = -3.<br><br>\n            Vậy hệ phương trình đã cho có nghiệm là (4; -3).<br><br>\n        "
    },
    {
      "question": "Giải hệ phương trình<br>{{SYS: 0,3x + 0,5y = 3 ;; 1,5x − 2y = 1,5}}<br>bằng phương pháp cộng đại số:",
      "answers": [
        "(5; 3)",
        "(4; 6)",
        "(-2; 7)",
        "(1; 1)"
      ],
      "explain": "Nhân hai vế phương trình thứ nhất với 10 và phương trình thứ hai với 2, ta được:<br>{{SYS: 3x + 5y = 30 ;; 3x − 4y = 3}}<br>Trừ từng vế hai phương trình: 9y = 27 ⇒ y = 3.<br>Thế y = 3 vào 3x − 4y = 3: 3x − 12 = 3 ⇒ 3x = 15 ⇒ x = 5.<br>Vậy nghiệm của hệ là (5; 3)."
    }
  ],
  "2-3": [
    {
      "question": "Giải hệ phương trình<br>{{SYS: 2x − y = −3 ;; −2m²x + 9y = 3(m + 3)}}<br>trong trường hợp m = −2:",
      "answers": [
        "(-<sup>12</sup>/<sub>5</sub>; -<sup>9</sup>/<sub>5</sub>)",
        "Vô nghiệm",
        "(3; 2)",
        "(-1; 5)"
      ],
      "explain": "Với m = −2 ta có hệ phương trình:<br>{{SYS: 2x − y = −3 ;; −8x + 9y = 3}}<br>Nhân hai vế phương trình thứ nhất với 4:<br>{{SYS: 8x − 4y = −12 ;; −8x + 9y = 3}}<br>Cộng từng vế hai phương trình: 5y = −9 ⇒ y = -9/5.<br>Thế vào 2x − y = −3 ⇒ 2x = −3 − 9/5 = -24/5 ⇒ x = -12/5.<br>Vậy nghiệm của hệ là (-12/5; -9/5)."
    },
    {
      "question": "Giải hệ phương trình<br>{{SYS: 2x − y = −3 ;; −2m²x + 9y = 3(m + 3)}}<br>trong trường hợp m = −3:",
      "answers": [
        "Vô nghiệm",
        "(-3; -2)",
        "(5; 5)",
        "(-1; 6)"
      ],
      "explain": "Với m = −3 ta có hệ phương trình:<br>{{SYS: 2x − y = −3 ;; −18x + 9y = 0}}<br>Chia hai vế phương trình thứ hai cho 9:<br>{{SYS: 2x − y = −3 ;; −2x + y = 0}}<br>Cộng từng vế hai phương trình: 0x + 0y = −3 (vô lí).<br>Vậy hệ phương trình đã cho vô nghiệm."
    },
    {
      "question": "Giải hệ phương trình<br>{{SYS: 2x − y = −3 ;; −2m²x + 9y = 3(m + 3)}}<br>trong trường hợp m = 3:",
      "answers": [
        "Vô nghiệm",
        "(-3; -2)",
        "(5; 5)",
        "(-1; 6)"
      ],
      "explain": "Với m = 3 ta có hệ phương trình:<br>{{SYS: 2x − y = −3 ;; −18x + 9y = 18}}<br>Chia hai vế phương trình thứ hai cho 9:<br>{{SYS: 2x − y = −3 ;; −2x + y = 2}}<br>Cộng từng vế hai phương trình: 0x + 0y = −1 (vô lí).<br>Vậy hệ phương trình đã cho vô nghiệm."
    }
  ],
  "2-4": [
    {
      "question": "Cặp số nào sau đây là nghiệm của hệ phương trình:<br>{{SYS: 5x + 7y = −1 ;; 3x + 2y = −5}}",
      "answers": [
        "(-3; 2)",
        "(-1; 1)",
        "(2; -3)",
        "(5; 5)"
      ],
      "explain": "Nhân hai vế phương trình thứ nhất với 3 và phương trình thứ hai với 5, ta được:<br>{{SYS: 15x + 21y = −3 ;; 15x + 10y = −25}}<br>Trừ từng vế hai phương trình: 11y = 22 ⇒ y = 2.<br>Thế y = 2 vào 3x + 2y = −5: 3x + 4 = −5 ⇒ 3x = −9 ⇒ x = −3.<br>Vậy nghiệm của hệ là (−3; 2)."
    },
    {
      "question": "\n            Trên mặt phẳng tọa độ Oxy, cho các điểm A(1; 2), B(5; 6), C(2; 3), \n            D(-1; -1). Đường thẳng 4x - 3y = -1 đi qua hai điểm nào trong các \n            điểm đã cho?\n        ",
      "answers": [
        "C và D",
        "A và B",
        "B và C",
        "D và A"
      ],
      "explain": "\n            • Thay x = 1; y = 2 vào phương trình đường thẳng, ta có:<br><br>\n            4 . 1 - 3 . 2 = 4 - 6 = -2 ≠ -1.<br><br>\n            Suy ra đường thẳng 4x - 3y = -1 không đi qua A(1; 2).<br><br>\n            Do đó, loại đáp án (A và D).<br><br>\n            • Thay x = 5; y = 6 vào phương trình đường thẳng, ta có:<br><br>\n            4 . 5 - 3 . 6 = 20 - 18 = 2 ≠ -1.<br><br>\n            Suy ra đường thẳng 4x - 3y = -1 không đi qua B(5; 6).<br><br>\n            Do đó, loại đáp án (B và C).<br><br>\n            • Thay x = 2; y = 3 vào phương trình đường thẳng, ta có:<br><br>\n            4 . 2 - 3 . 3 = 8 - 9 = -1.<br><br>\n            Suy ra đường thẳng 4x - 3y = -1 đi qua C(2; 3).\n        "
    },
    {
      "question": "\n            Tìm các hệ số x, y trong phản ứng hóa học đã được cân bằng sau:\n            <p class=\"highlight red indent\">4Al + xO<sub>2</sub> → \n            yAl<sub>2</sub>O<sub>3</sub></p>\n        ",
      "answers": [
        "x = 3; y = 2",
        "x = 1; y = 2",
        "x = 1; y = 1",
        "x = 2; y = 2"
      ],
      "explain": "Cân bằng số nguyên tử Al và O ở hai vế ta có hệ:<br>{{SYS: 4 = 2y ;; 2x = 3y}}<br>Suy ra y = 2 và x = 3."
    },
    {
      "question": "Tìm a và b sao cho hệ phương trình:<br>{{SYS: ax + by = 1 ;; ax + (2 − b)y = 3}}<br>có nghiệm là (1; −2):",
      "answers": [
        "a = 4; b = <sup>3</sup>/<sub>2</sub>",
        "a = <sup>2</sup>/<sub>5</sub>; b = <sup>4</sup>/<sub>7</sub>",
        "a = 1; b = -2",
        "Không có giá trị của a và b thoả mãn"
      ],
      "explain": "Thay x = 1, y = −2 vào hệ phương trình ta được:<br>{{SYS: a − 2b = 1 ;; a − 2(2 − b) = 3}} ⇔ {{SYS: a − 2b = 1 ;; a + 2b = 7}}<br>Cộng từng vế hai phương trình: 2a = 8 ⇒ a = 4.<br>Thế a = 4 vào a − 2b = 1 ⇒ 4 − 2b = 1 ⇒ 2b = 3 ⇒ b = 3/2.<br>Vậy a = 4 và b = 3/2."
    }
  ],
  "3-1": [
    {
      "question": "\n            Tìm số nhiên n có hai số, biết rằng tổng của hai chữ số bằng 12, \n            và nếu viết hai chữ số theo thứ tự ngược lại thì được một số lớn \n            hơn n là 36 đơn vị.\n        ",
      "answers": [
        "48",
        "64",
        "36",
        "20"
      ],
      "explain": "Gọi số cần tìm là ab (1 ≤ a ≤ 9; 0 ≤ b ≤ 9; a, b ∈ ℕ).<br>Tổng hai chữ số bằng 12 nên a + b = 12 (1).<br>Số viết ngược là ba = 10b + a, lớn hơn số ban đầu 36 nên (10b + a) − (10a + b) = 36 ⇔ b − a = 4 (2).<br>Ta có hệ phương trình:<br>{{SYS: a + b = 12 ;; −a + b = 4}}<br>Cộng từng vế hai phương trình: 2b = 16 ⇒ b = 8, suy ra a = 4.<br>Vậy số cần tìm là 48."
    },
    {
      "question": "\n            Một chiếc xe khách đi từ Thành phố Hồ Chí Minh đến Cần Thơ, \n            quãng đường dài 170 km. Sau khi xe khách xuất phát 1 giờ 40 phút, \n            một chiếc xe tải bắt đầu đi từ Cần Thơ về Thành phố Hồ Chí Minh \n            (trên cùng một tuyến đường với xe khách) và gặp xe khách sau đó \n            40 phút. Tính vận tốc mỗi xe, biết rằng mỗi giờ xe khách đi nhanh \n            hơn xe tải 15 km.\n        ",
      "answers": [
        "<p>xe khách: 60km/h</p>\n             <p>xe tải: 45km/h</p>",
        "<p>xe khách: 45km/h</p>\n             <p>xe tải: 60km/h</p>",
        "<p>xe khách: 40km/h</p>\n             <p>xe tải: 55km/h</p>",
        "<p>xe khách: 35km/h</p>\n             <p>xe tải: 50km/h</p>"
      ],
      "explain": "Gọi vận tốc xe khách và xe tải lần lượt là x, y (km/h; x > 15, y > 0).<br>Xe khách đi nhanh hơn xe tải 15 km/h nên x − y = 15 (1).<br>Thời gian xe khách đi là 1 giờ 40 phút + 40 phút = 7/3 giờ; xe tải đi 40 phút = 2/3 giờ nên (7/3)x + (2/3)y = 170 ⇔ 7x + 2y = 510 (2).<br>Từ hệ {{SYS: x − y = 15 ;; 7x + 2y = 510}} ⇒ y = x − 15 ⇒ 7x + 2(x − 15) = 510 ⇒ 9x = 540 ⇒ x = 60, y = 45."
    }
  ],
  "3-2": [
    {
      "question": "Giải hệ phương trình:<br>{{SYS: 1,5x − 0,6y = 0,3 ;; −2x + y = −2}}",
      "answers": [
        "(-3; -8)",
        "(0; -0,5)",
        "(1; 0)",
        "Vô nghiệm"
      ],
      "explain": "Chia hai vế phương trình thứ nhất cho 0,3 và nhân phương trình thứ hai với 2:<br>{{SYS: 5x − 2y = 1 ;; −4x + 2y = −4}}<br>Cộng từng vế hai phương trình: x = −3.<br>Thế x = −3 vào −2x + y = −2: 6 + y = −2 ⇒ y = −8.<br>Vậy nghiệm của hệ là (−3; −8)."
    },
    {
      "question": "Giải hệ phương trình:<br>{{SYS: 2(x − 2) + 3(1 + y) = −2 ;; 3(x − 2) − 2(1 + y) = −3}}",
      "answers": [
        "(1; −1)",
        "(−1; 1)",
        "(3; 2)",
        "(4; −2)"
      ],
      "explain": "Đặt a = x − 2, b = 1 + y. Hệ phương trình trở thành:<br>{{SYS: 2a + 3b = −2 ;; 3a − 2b = −3}}<br>Nhân phương trình đầu với 2, phương trình sau với 3 rồi cộng lại: 13a = −13 ⇒ a = −1 ⇒ b = 0.<br>• Với a = −1 ⇒ x − 2 = −1 ⇒ x = 1.<br>• Với b = 0 ⇒ 1 + y = 0 ⇒ y = −1.<br>Vậy nghiệm của hệ là (1; −1)."
    },
    {
      "question": "\n            Tìm số tự nhiên n có hai chữ số, biết rằng nếu viết thêm chữ số 3 \n            vào giữa hai chữ số của số n thì được một số lớn hơn số 2n là 585 \n            đơn vị, và nếu viết hai chữ số của số n theo thứ tự ngược lại thì \n            được một số nhỏ hơn số n là 18 đơn vị.\n        ",
      "answers": [
        "75",
        "82",
        "31",
        "77"
      ],
      "explain": "\n            Gọi số có hai chữ số cần tìm là n = <span class=\"overline-text\">\n            ab</span> (10 <= <span class=\"overline-text\">ab</span>,\n            a ∈ N, b ∈ N)<br><br>\n            Sau khi viết thêm chữ số 3 vào giữa hai chữ số của số n thì ta được \n            số mới có dạng <span class=\"overline-text\">a3b</span><br><br>\n            Nếu viết thêm chữ số 3 vào giữa hai chữ số của số n thì được một số \n            lớn hơn số 2n là 585 đơn vị nên ta có phương trình<br>\n            <span class=\"overline-text\">a3b</span> - \n            2<span class=\"overline-text\">ab</span> = 585 <br><br>\n            100a + 30 + b - 2(10a + b) = 585<br>\n            100a + 30 + b - 20a - 2b = 585<br>\n            80a - b = 555 (1)<br><br>\n            Khi viết hai chữ số của số n theo thứ tự ngược lại thì ta được số có \n            dạng <span class=\"overline-text\">ba</span><br><br>\n            Theo bài, số <span class=\"overline-text\">ba</span> nhỏ hơn số\n            n = <span class=\"overline-text\">ab</span> 18 đơn vị nên ta có pt<br>\n            <span class=\"overline-text\">ab</span> - \n            <span class=\"overline-text\">ba</span> = 18<br>\n            10a + b - (10b + a) = 18<br>\n            10a + b - 10b - a = 18<br>\n            9a - 9b = 18<br>\n            a - b = 2 (2)<br><br>\n            Từ (1) và (2) ta có hệ phương trình:<br>{{SYS: 80a − b = 555 ;; a − b = 2}}<br>\n            <p class=\"highlight red indent\">a - b = 2</p><br>\n            Trừ từng vế của hai phương trình ta có<br><br> \n            (80a - b) - (a - b) = 555 - 2 hay 79a = 553, suy ra a = 7 \n            (thỏa mãn điều kiện).<br><br> \n            • Với a = 7 thay vào phương trình thứ hai ta được b = 5 \n            (thỏa mãn điều kiện).<br><br> \n            Vậy số tự nhiên n có hai chữ số cần tìm là 75.\n        "
    },
    {
      "question": "\n            Trên cánh đồng có diện tích 160 ha của một đơn vị sản xuất, \n            người ta dành 60 ha để cấy thí điểm giống lúa mới, còn lại \n            vẫn cấy giống lúa cũ. Khi thu hoạch, đầu tiên người ta gặt \n            8 ha giống lúa cũ và 7 ha giống lúa mới để đối chứng. Kết quả \n            là 7 ha giống lúa mới cho thu hoạch nhiều hơn 8 ha giống lúa \n            cũ là 2 tấn thóc. Biết rằng tổng số thóc (cả hai giống) thu hoạch \n            cả vụ trên 160 ha là 860 tấn. Hỏi năng suất của mỗi giống lúa trên \n            1 ha là bao nhiêu tấn thóc?\n        ",
      "answers": [
        "Lúa cũ: 5 tấn thóc/ha<br>\n             Lúa mới: 6 tấn thóc/ha",
        "Lúa cũ: 6 tấn thóc/ha<br>\n             Lúa mới: 5 tấn thóc/ha",
        "Lúa cũ: 10 tấn thóc/ha<br>\n             Lúa mới: 3 tấn thóc/ha",
        "Lúa cũ: 7 tấn thóc/ha<br>\n             Lúa mới: 4 tấn thóc/ha"
      ],
      "explain": "Số ha cấy lúa cũ là 160 − 60 = 100 (ha). Gọi năng suất lúa cũ và lúa mới là x, y (tấn/ha; x, y > 0).<br>Ta có hệ phương trình:<br>{{SYS: 7y − 8x = 2 ;; 100x + 60y = 860}}<br>Giải hệ tìm được x = 5 (tấn/ha) và y = 6 (tấn/ha)."
    }
  ],
  "4-1": [
    {
      "question": "\n            Giải phương trình (x + 1)(3x - 1) = 0\n        ",
      "answers": [
        "(-1; <sup>1</sup>/<sub>3</sub>)",
        "(1; -2)",
        "(-<sup>3</sup>/<sub>4</sub>; <sup>1</sup>/<sub>7</sub>)",
        "(3; 2)"
      ],
      "explain": "\n            Ta giải hai phương trình sau:<br><br>\n            ⦁ x + 1 = 0 suy ra x = -1.<br><br>\n            ⦁ 3x - 1 = 0 hay 3x = 1, suy ra x = \n            <sup>1</sup>/<sub>3</sub><br><br>\n            Vậy phương trình đã cho có hai nghiệm là x = -1 và \n            x = <sup>1</sup>/<sub>3</sub>\n        "
    },
    {
      "question": "\n            Giải phương trình (3x + 1)(2 - 4x) = 0\n        ",
      "answers": [
        "(-<sup>1</sup>/<sub>3</sub>; <sup>1</sup>/<sub>2</sub>)",
        "(0; -4)",
        "(-<sup>5</sup>/<sub>2</sub>; <sup>3</sup>/<sub>2</sub>)",
        "(-5; -2)"
      ],
      "explain": "\n            Ta giải hai phương trình sau:<br><br>\n            ⦁ 3x + 1 = 0 hay 3x = -1, suy ra \n            x = -<sup>1</sup>/<sub>3</sub>.<br><br>\n            ⦁ 2 - 4x = 0 hay -4x = -2, suy ra \n            x = <sup>1</sup>/<sub>2</sub><br><br>\n            Vậy phương trình đã cho có hai nghiệm là \n            x = -<sup>1</sup>/<sub>3</sub> và \n            x = <sup>1</sup>/<sub>2</sub>\n        "
    },
    {
      "question": "\n            Trong một khu vườn hình vuông có cạnh bằng 15 m người ta làm một \n            lối đi xung quanh vườn có bề rộng là x (m) (H.2.1). Để diện tích \n            phần đất còn lại là 169 m2 thì bề rộng x của lối đi là bao nhiêu?<br>\n            <div class=\"container-img\">\n                <img class=\"center-content\" src=\"images/img1.png\">\n            </div>\n            \n        ",
      "answers": [
        "1m",
        "2m",
        "3m",
        "1,5m"
      ],
      "explain": "\n            Phần đất còn lại có dạng hình vuông có độ dài cạnh là: \n            15 - x - x = 15 - 2x (m). Do độ dài cạnh của phần đất còn \n            lại lớn hơn 0 nên 15 - 2x > 0.<br><br>\n            Diện tích phần đất còn lại là: (15 - 2x)²(m²).<br><br>\n            Theo bài, diện tích phần đất còn lại là 169m² nên ta có phương \n            trình:<br><br>\n            (15 - 2x)² = 169.<br><br>\n            Giải phương trình: <br>\n            (15 - 2x)² = 169<br>\n            (15 - 2x)² - 132 = 0<br>\n            (15 - 2x - 13)(15 - 2x + 13) = 0<br>\n            (2 - 2x)(28 - 2x) = 0<br><br>\n            Ta giải hai phương trình sau:<br><br>\n            ⦁ 2 - 2x = 0 hay -2x = -2, suy ra x = 1.<br><br>\n            ⦁ 28 - 2x = 0 hay -2x = -28, suy ra x = 14.<br><br>\n            Với x = 1 thì độ dài cạnh của phần đất còn lại là 15 - 2.1 = 13 (m).<br>\n            Với x = 14 thì độ dài cạnh của phần đất còn lại là \n            15 - 2.14 = -13 < 0 (vô lí).<br>\n            Vậy để diện tích phần đất còn lại là 169m² thì bề rộng \n            của lối đi là 1m.\n        "
    }
  ],
  "4-2": [
    {
      "question": "\n            Tìm điều kiện xác định của phương trình sau: \n            <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">3x + 1</mi><mi style=\"font-weight: 600;\">2x - 1</mi></mfrac></math> = 1\n        ",
      "answers": [
        "x ≠ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>",
        "x ≠ 0",
        "x ≠ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">-1</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>",
        "x > <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>"
      ],
      "explain": "\n            Vì 2x - 1 ≠ 0 khi 2x ≠ 1 hay x ≠ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math> nên điều \n            kiện xác định của phương trình đã cho là x ≠ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>\n        "
    },
    {
      "question": "\n            Tìm điều kiện xác định của phương trình sau: \n            <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">x</mi><mi style=\"font-weight: 600;\">x - 1</mi></mfrac></math> + <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">x + 1</mi><mi style=\"font-weight: 600;\">x</mi></mfrac></math> = 2\n        ",
      "answers": [
        "x ≠ 1 và x ≠ 0",
        "x ≠ 0",
        "x ≠ 1",
        "x ≠ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>"
      ],
      "explain": "\n            Ta có: x - 1 ≠ 0 khi x ≠ 1.<br><br>\n            Vậy điều kiện xác định của phương trình đã cho là x ≠ 1 và x ≠ 0.\n        "
    }
  ],
  "4-3": [
    {
      "question": "\n            Giải phương trình sau: x(x - 2) = 0\n        ",
      "answers": [
        "x = 0 hoặc x = 2",
        "x = 0",
        "x = 2",
        "x = 1"
      ],
      "explain": "\n            x(x - 2) = 0<br><br>\n            Suy ra x = 0 hoặc x - 2 = 0<br><br>\n            Do đó x = 0 hoặc x = 2.<br><br>\n            Vậy phương trình đã cho có nghiệm x = 0 hoặc x = 2.\n        "
    },
    {
      "question": "\n            Giải phương trình sau: (x² - 4) + x(x - 2) = 0\n        ",
      "answers": [
        "x = 2 và x = -1",
        "x = 2 và x = -3",
        "x = 1",
        "x = -1 và x = 3"
      ],
      "explain": "\n            (x2 - 4) + x(x - 2) = 0<br><br>\n            (x - 2)(x + 2) + x(x - 2) = 0<br><br>\n            (x - 2)(x + 2 + x) = 0<br><br>\n            (x - 2)(2x + 2) = 0.<br><br>\n            Ta giải hai phương trình sau:<br><br>\n            ⦁ x - 2 = 0, suy ra x = 2.<br><br>\n            ⦁ 2x + 2 = 0 hay 2x = -2, suy ra x = -1.<br><br>\n            Vậy phương trình đã cho có nghiệm là x = 2 và x = -1.\n        "
    },
    {
      "question": "\n            Bác An có một mảnh đất hình chữ nhật với chiều dài 14 m và \n            chiều rộng 12 m. Bác dự định xây nhà trên mảnh đất đó và dành \n            một phần diện tích đất để làm sân vườn như Hình 2.2. Biết diện \n            tích đất làm nhà là 100 m2. Hỏi x bằng bao nhiêu mét?<br>\n            <div class=\"container-img\">\n                <img src=\"assets/images/img1.png\">\n            </div>\n        ",
      "answers": [
        "2",
        "3",
        "4",
        "5"
      ],
      "explain": "\n            Chiều dài của phần đất làm nhà là: 14 - (x + 2) = 12 - x(m). \n            Điều kiện x < 12.<br><br>\n            Chiều rộng của phần đất làm nhà là: 12 - x(m).<br><br>\n            Diện tích đất làm nhà là: (12 - x)² (m²).<br><br>\n            Theo bài, diện tích đất làm nhà là 100m² nên ta có phương trình:<br><br>\n            (12 - x)² = 100. (*)<br><br>\n            Giải phương trình (*):<br><br>\n            (12 - x)² - 10² = 0<br><br>\n            (12 - x - 10)(12 - x + 10) = 0<br><br>\n            (2 - x)(22 - x) = 0<br><br>\n            Suy ra 2 - x = 0 hoặc 22 - x = 0<br><br>\n            Do đó x = 2 hoặc x = 22.<br><br>\n            Ta thấy x = 2 thỏa mãn điều kiện x < 12.<br><br>\n            Vậy x = 2.<br><br>\n        "
    }
  ],
  "5-1": [
    {
      "question": "\n            Viết bất đẳng thức để mô tả tốc độ cho phép trong tình huống: \n            <p class=\"highlight red indent\">Ô tô ở làn giữa</p><br>\n            Gọi tốc độ của ô tô di duyển ở làn giữa là x(km/h)\n            <div class=\"container-img\">\n                <img src=\"assets/images/img1.png\">\n            </div>\n        ",
      "answers": [
        "x &lt;= 50",
        "x &gt;= 50",
        "x &lt; 50",
        "x &gt; 50"
      ],
      "explain": "\n            Bất đẳng thức mô tả tốc độ cho phép ô tô di chuyển ở làn giữa là x <= 50\n        "
    },
    {
      "question": "\n            Viết bất đẳng thức để mô tả tốc độ cho phép trong tình huống: \n            <p class=\"highlight red indent\">Xe máy ở làn bên phải</p><br>\n            Gọi tốc độ của xe máy di duyển ở làn bên phải là x(km/h)\n            <div class=\"container-img\">\n                <img src=\"assets/images/img1.png\">\n            </div>\n        ",
      "answers": [
        "x &lt;= 50",
        "x &gt;= 50",
        "x &lt; 50",
        "x &gt; 50"
      ],
      "explain": "\n            Bất đẳng thức mô tả tốc độ cho phép xe máy di duyển ở làn bên phải là \n            x <= 50\n        "
    }
  ],
  "5-2": [
    {
      "question": "\n            Không thực hiện phép tính, hãy so sánh:<br><br>\n            <p class=\"red indent\">A = 19 + 2023 và B = -31 + 2023</p>\n        ",
      "answers": [
        "A &gt; B",
        "A = B",
        "A &lt; B",
        "A &lt;= B"
      ],
      "explain": "\n            Vì 19 > -31 nên 19 + 2023 > -31 + 2023.\n        "
    },
    {
      "question": "\n            Không thực hiện phép tính, hãy so sánh:<br><br>\n            <p class=\"highlight red indent\">A = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2</mn></msqrt></math> + 2 và B = 4</p>\n        ",
      "answers": [
        "A &lt; B",
        "A &gt; B",
        "A = B",
        "A &lt;= B"
      ],
      "explain": "\n            Ta có 2 = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>4</mn></msqrt></math><br><br>\n            Vì 2 < 4 nên <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2</mn></msqrt></math> < <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>4</mn></msqrt></math> hay <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2</mn></msqrt></math> < 2<br><br>\n            Suy ra <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2</mn></msqrt></math> + 2 < 2 + 2 hay <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2</mn></msqrt></math> + 2 < 4\n        "
    }
  ],
  "5-3": [
    {
      "question": "\n            Thay |?| trong các biểu thức sau bởi dấu thích hợp (<, >) để được \n            khẳng định đúng.\n            <p class=\"highlight red indent\">13 . (-10,5) |?| 13 . 11,2</p> \n        ",
      "answers": [
        "&lt;",
        "&gt;"
      ],
      "explain": "Vì 13 > 0 và −10,5 < 11,2 nên nhân hai vế với số dương 13 giữ nguyên chiều: 13 · (−10,5) < 13 · 11,2."
    },
    {
      "question": "\n            Một nhà tài trợ dự kiến tổ chức một buổi đi dã ngoại tập thể nhằm \n            giúp các bạn học sinh vùng cao trải nghiệm thực tế tại một trang \n            trại trong 1 ngày (từ 14h00 ngày hôm trước đến 12h00 ngày hôm sau). \n            Cho biết số tiền tài trợ dự kiến là 30 triệu đồng và giá thuê các \n            dịch vụ và phòng nghỉ là 17 triệu đồng 1 ngày, giá mỗi suất ăn trưa, \n            ăn tối là 60 000 đồng và mỗi suất ăn sáng là 30 000 đồng. Hỏi có thể \n            tổ chức cho nhiều nhất bao nhiêu bạn tham gia được?\n        ",
      "answers": [
        "86",
        "28",
        "102",
        "73"
      ],
      "explain": "\n            Gọi x là số bạn học sinh có thể tham gia được (học sinh) (x ∈ N*)<br><br>\n            Theo bài, số tiền còn lại sau khi thu dịch vụ và phòng nghỉ là:<br><br>\n            30 - 17 = 13 (triệu đồng) = 13 000 (nghìn đồng).<br><br>\n            Số tiền ăn sáng, ăn trưa và ăn tối của 1 bạn là:<br><br>\n            60 000 + 30 000 + 60 000 = 150 000 (đồng) = 150 (nghìn đồng).<br><br>\n            Như vậy, số tiền ăn của x bạn học sinh trong chuyến đi là 150x \n            (nghìn đồng).<br><br>\n            Khi đó ta có: 150x ≤ 13 000.<br><br>\n            Suy ra x ≤ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">13000</mi><mi style=\"font-weight: 600;\">150</mi></mfrac></math> hay \n            x ≤ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">260</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math> = 86,(6)<br><br>\n            Mà x ∈ N* nên số bạn học sinh nhiều nhất có thể tham gia được là \n            86 bạn.<br><br>\n            Vậy nhà tài trợ có thể tổ chức cho nhiều nhất 86 bạn tham gia \n            được chuyến đi.\n        "
    }
  ],
  "5-4": [
    {
      "question": "\n            Dùng kí hiệu để viết bất đẳng thức tương ứng với truờng hợp:<br>\n            <p class=\"highlight indent\">m là số âm</p>\n        ",
      "answers": [
        "m &lt; 0",
        "m ≤ 0",
        "m = -1",
        "m &gt; 0"
      ],
      "explain": "Số âm là số nhỏ hơn 0, nên viết bằng kí hiệu bất đẳng thức là m < 0."
    },
    {
      "question": "\n            Viết một bất đẳng thức phù hợp trong trường hợp:<br>\n            <p class=\"highlight indent\">Xe buýt chở được tối đa 45 người</p>\n            Gọi y (người) là số người xe buýt có thể chở được\n        ",
      "answers": [
        "y ≤ 45",
        "y = 45",
        "y &ge; 45",
        "y &lt; 45"
      ],
      "explain": "Tối đa 45 người nghĩa là số người y không vượt quá 45, tức là y ≤ 45."
    },
    {
      "question": "\n            So sánh hai số a và b, nếu:<br>\n            <p class=\"highlight indent\">a + 1 954 < b + 1 954</p>\n        ",
      "answers": [
        "a &lt; b",
        "a &gt; b",
        "a = b",
        "a &le; b"
      ],
      "explain": "\n            Ta có: a + 1 954 < b + 1 954<br><br>\n            Suy ra: a + 1 954 - 1 954 < b + 1 954 - 1 954 hay a < b.<br><br>\n            Vậy a < b.\n        "
    }
  ],
  "5-5": [
    {
      "question": "\n            Giải phương trình sau:<br><br>\n            2(x + 1) = (5x - 1)(x + 1)\n        ",
      "answers": [
        "x = -1 hoặc \n             x = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">3</mi><mi style=\"font-weight: 600;\">5</mi></mfrac></math>",
        "x = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">-1</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math> hoặc \n             x = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">3</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>",
        "x = 0 hoặc \n             x = 3",
        "Vô nghiệm"
      ],
      "explain": "\n            2(x + 1) = (5x - 1)(x + 1)<br><br>\n            2(x + 1) - (5x - 1)(x + 1) = 0<br><br>\n            (x + 1)(2 - 5x + 1) = 0<br><br>\n            (x + 1)(3 - 5x) = 0<br><br>\n            x + 1 = 0 hoặc 3 - 5x = 0<br><br>\n            x = -1 hoặc 5x = 3<br><br>\n            x = -1 hoặc x = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">3</mi><mi style=\"font-weight: 600;\">5</mi></mfrac></math>\n        "
    },
    {
      "question": "\n            Giải phương trình sau:<br><br>\n            (-4x + 3)x = (2x + 5)x\n        ",
      "answers": [
        "x = 0 hoặc \n             x = -<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>",
        "x = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">-1</mi><mi style=\"font-weight: 600;\">5</mi></mfrac></math> hoặc \n             x = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">2</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>",
        "x = 4",
        "Vô nghiệm"
      ],
      "explain": "\n            (-4x + 3)x = (2x + 5)x <br><br>\n            (-4x + 3)x - (2x + 5)x = 0 <br><br>\n            x(-4x + 3 - 2x - 5) = 0<br><br>\n            x(-6x - 2) = 0<br><br>\n            x = 0 hoặc -6x - 2 = 0<br><br>\n            x = 0 hoặc -6x = 2<br><br>\n            x = 0 hoặc x = -<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>\n        "
    },
    {
      "question": "\n            Để loại bỏ x% một loại tảo độc khỏi một hồ nước, người ta \n            ước tính chi phí cần bỏ ra là <br><br>\n            C(x) = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">50x</mi><mi style=\"font-weight: 600;\">100 - x</mi></mfrac></math> (triệu đồng), với\n            0 ≤ x < 100 <br><br>\n            Nếu bỏ ra 450 triệu đồng, người ta có thể loại bỏ được bao \n            nhiêu phần trăm loại tảo độc đó? <br><br>\n        ",
      "answers": [
        "90%",
        "70%",
        "50%",
        "80%"
      ],
      "explain": "\n            Theo bài, chi phí để loại bỏ tảo độc là C = 450 triệu đồng, nên ta \n            có phương trình: <br><br>\n            <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">50x</mi><mi style=\"font-weight: 600;\">100 - x</mi></mfrac></math> = 450 <br><br>\n            Giải phương trình: <br><br>\n            50x = 450.(100 - x) <br><br>\n            x = 90 (thoả mãn điều kiện)\n        "
    }
  ],
  "6-1": [
    {
      "question": "\n            Bất phương trình nào sau đây là bất phương trình bậc nhất một ẩn x?\n        ",
      "answers": [
        "-3x + 7 ≤ 0",
        "x³ &gt; 0",
        "x² - 3 ≤ 0",
        "x - y &lt; 0"
      ],
      "explain": "Bất phương trình bậc nhất một ẩn x có dạng ax + b > 0 (hoặc <, ≥, ≤) với a ≠ 0. Vậy −3x + 7 ≤ 0 là bất phương trình bậc nhất một ẩn."
    },
    {
      "question": "\n            Trong các số sau, số nào là nghiệm của bất phương trình 2x - 10 < 0\n        ",
      "answers": [
        "-2",
        "7",
        "5",
        "10"
      ],
      "explain": "\n            ⦁ Khi thay giá trị x = -2 vào bất phương trình, ta được: \n            2.(-2) - 10 < 0 là một khẳng định đúng. <br><br>\n            Do đó x = -2 là một nghiệm của bất phương trình.\n        "
    }
  ],
  "6-2": [
    {
      "question": "\n            Giải các bất phương trình sau:\n            <p class=\"highlight indent\">5x + 7 > 8x - 5</p>\n        ",
      "answers": [
        "x &lt; 4",
        "x &lt; -4",
        "x &gt; 2",
        "x &lt; 1"
      ],
      "explain": "\n            5x + 7 > 8x - 5 <br><br>\n            5x - 8x > -5 - 7 <br><br>\n            -3x > -12 <br><br>\n            x < 4.\n        "
    },
    {
      "question": "\n            Giải các bất phương trình sau:\n            <p class=\"highlight indent\">-4x + 3 ≤ 3x - 1</p>\n        ",
      "answers": [
        "x ≥ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">4</mi><mi style=\"font-weight: 600;\">7</mi></mfrac></math>",
        "x ≤ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>",
        "x ≥ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">-4</mi><mi style=\"font-weight: 600;\">5</mi></mfrac></math>",
        "x &lt; -1"
      ],
      "explain": "\n            -4x + 3 ≤ 3x - 1 <br><br>\n            -4x + 3 ≤ 3x - 1 <br><br>\n            -4x - 3x ≤ -1 - 3 <br><br>\n            -7x ≤ -4 <br><br>\n            x ≥ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">4</mi><mi style=\"font-weight: 600;\">7</mi></mfrac></math>\n        "
    }
  ],
  "6-3": [
    {
      "question": "\n            Giải bất phương trình sau:\n            <p class=\"highlight indent\">x - 5 ≥ 0</p>\n        ",
      "answers": [
        "x ≥ 5",
        "x ≥ 3",
        "x ≥ 1",
        "x ≤ 5"
      ],
      "explain": "Chuyển −5 sang vế phải (đổi dấu thành +5), ta được x − 5 ≥ 0 ⇔ x ≥ 5."
    },
    {
      "question": "\n            Trong một cuộc thi tuyển dụng việc làm, ban tổ chức quy định mỗi \n            người ứng tuyển phải trả lời 25 câu hỏi ở vòng sơ tuyển. Mỗi câu \n            hỏi này có săn bốn đáp án, trong đó chỉ có một đáp án đúng. Người \n            ứng tuyển chọn đáp án đúng sẽ được cộng thêm 2 điểm, chọn đáp án \n            sai bị trừ đi 1 điểm. Ở vòng sơ tuyển, ban tổ chức tặng cho mỗi \n            người dự thi 5 điểm và theo quy định người ứng tuyển phải trả lời \n            hết 25 câu hỏi; người nào có số điểm từ 25 trở lên mới được dự thi \n            vòng tiếp theo. Hỏi người ứng tuyển phải trả lời chính xác ít nhất \n            bao nhiêu câu hỏi ở vòng sơ tuyển thì mới được vào vòng tiếp theo?\n        ",
      "answers": [
        "17",
        "19",
        "16",
        "18"
      ],
      "explain": "\n            Gọi x là số câu trả lời đúng (0 ≤ x ≤ 25, x ∈ N*). <br><br>\n            Số câu trả lời sai là: 25 - x (câu). <br><br>\n            Trả lời đúng x câu hỏi được cộng 2x (điểm). <br><br>\n            Trả lời sai 25 - x câu hỏi bị trừ 25 - x (điểm). <br><br>\n            Vì vậy, sau khi trả lời 25 câu thì người dự thi sẽ có số \n            điểm là: <br><br>\n            2x - (25 - x) = 2x - 25 + x = 3x - 25 (điểm). <br><br>\n            Theo bài, để được dự thi tiếp vòng sau thì cần có số điểm từ 25 trở \n            lên, nên ta có bất phương trình: <br><br>\n            3x - 25 ≥ 25 <br><br>\n            3x ≥ 50 <br><br>\n            x ≥ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">50</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>. <br><br>\n            Mà 0 ≤ x ≤ 25, x ∈ N* nên người ứng tuyển cần phải trả lời chính xác \n            ít nhất là 17 câu hỏi thì mới được dự thi tiếp vòng sau.\n        "
    },
    {
      "question": "\n            Một hãng taxi có giá mở cửa là 15 nghìn đồng và giá 12 nghìn đồng \n            cho mỗi kilômét tiếp theo. Hỏi với 200 nghìn đồng thì hành khách \n            có thể di chuyển được tối đa bao nhiêu kilômét (làm tròn đến hàng \n            đơn vị)?\n        ",
      "answers": [
        "15",
        "19",
        "16",
        "18"
      ],
      "explain": "\n            Gọi x là số kilômét mà hành khách đó có thể di chuyển với 200 nghìn đồng (x > 0). <br><br>\n            Giá tiền cho x km là 12x (nghìn đồng). <br><br>\n            Giá mở cửa của taxi là 15 nghìn đồng nên số tiền cần thanh toán khi đi x km là: 15 + 12x (nghìn đồng). <br><br>\n            Theo bài, ta có: <br><br>\n            15 + 12x ≤ 200 <br><br>\n            12x ≤ 185 <br><br>\n            x ≤ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">185</mi><mi style=\"font-weight: 600;\">12</mi></mfrac></math>  <br><br>\n            Mà x > 0 và làm tròn đến hàng đơn vị nên với 200 nghìn đồng thì \n            hành khách có thể di chuyển được tối đa 15 kilômét.\n        "
    }
  ],
  "6-4": [
    {
      "question": "\n            Người ta dùng một loại xe tải để chở sữa tươi cho một nhà máy. Biết \n            mỗi thùng sữa loại 180 ml nặng trung bình 10 kg. Theo khuyến nghị, \n            trọng tải của xe (tức là tổng khối lượng tối đa cho phép mà xe có \n            thể chở) là 5,25 tấn. Hỏi xe có thể chở được tối đa bao nhiêu thùng \n            sữa như vậy, biết bác lái xe nặng 65 kg?\n        ",
      "answers": [
        "518",
        "517",
        "519",
        "520"
      ],
      "explain": "\n            Đổi đơn vị: 5,25 tấn = 5 250 kg. <br><br>\n            Gọi x (thùng) là số sữa mà xe có thể chở (x ∈ N*). <br><br>\n            Khi đó, khối lượng sữa mà xe chở là: 10x (kg). <br><br>\n            Tổng khối lượng sữa và bác tài xế là: 65 + 10x (kg). <br><br>\n            Do trọng tải (tổng khối lượng tối đa cho phép mà xe có thể chở) là \n            5250 kg nên ta có: <br><br>\n            65 + 10x ≤ 5250 <br><br>\n            10x ≤ 5185 <br><br>\n            x ≤ 518,5. <br><br>\n            Mà x ∈ N* nên xe tải đó có thể chở tối đa 518 thùng sữa.\n        "
    },
    {
      "question": "\n            Nghiệm của bất phương trình -2x + 1 < 0 là\n        ",
      "answers": [
        "x &gt; <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>",
        "x &lt; <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>",
        "x ≤ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>",
        "x ≥ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>"
      ],
      "explain": "\n            Ta có: <br><br>\n            -2x + 1 < 0 <br><br>\n            -2x < -1 <br><br>\n            x > <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>\n        "
    },
    {
      "question": "\n            Phương trình x - 1 = m + 4 có nghiệm lớn hơn 1 với\n        ",
      "answers": [
        "m &gt; -4",
        "m ≥ -4",
        "m ≤ -4",
        "m &lt; -4"
      ],
      "explain": "\n            Từ x - 1 = m + 4, suy ra x = m + 5. <br><br>\n            Theo bài, phương trình x - 1 = m + 4 có nghiệm lớn hơn 1 nên ta có: \n            x > 1.<br><br>\n            Suy ra m + 5 >1, do đó m > -4.<br><br>\n        "
    }
  ],
  "7-1": [
    {
      "question": "\n            Tìm các số thực x sao cho x² = 49\n        ",
      "answers": [
        "x = 7 hoặc x = -7",
        "x = 7",
        "x = 24,5",
        "x = -7"
      ],
      "explain": "\n            Ta có: <br><br>\n            x² = 49<br><br>\n            x² = 72 = (-7)² <br><br>\n            Suy ra x = 7 hoặc x = -7.<br><br>\n            Vậy x ∈ {7; -7}.\n        "
    },
    {
      "question": "\n            Tìm căn bậc hai của 121\n        ",
      "answers": [
        "11 và −11",
        "11",
        "−11",
        "121"
      ],
      "explain": "Mọi số dương a đều có hai căn bậc hai là √a và −√a. Vì 11² = (−11)² = 121 nên số 121 có hai căn bậc hai là 11 và −11."
    }
  ],
  "7-2": [
    {
      "question": "\n            Cho biểu thức C = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2x - 1</mn></msqrt></math>. Tính giá trị của biểu thức\n            tại x = 5\n        ",
      "answers": [
        "3",
        "4",
        "5",
        "2"
      ],
      "explain": "\n            Thay x = 5 vào biểu thức C = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2x - 1</mn></msqrt></math>, ta được: <br><br>\n            C = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2.5 - 1</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>9</mn></msqrt></math> = 3 <br><br>\n            Vậy C = 3 khi x = 5.\n        "
    },
    {
      "question": "\n            Tìm điều kiện xác định của căn thức <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>5 - 2x</mn></msqrt></math>\n        ",
      "answers": [
        "x ≤ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">5</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>",
        "x ≥ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">5</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>",
        "x &lt; <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">5</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>",
        "x &gt; <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">5</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>"
      ],
      "explain": "\n            Điều kiện xác định của căn thức là 5 - 2x ≥ 0 hay -2x ≥ -5, suy ra \n            x ≤ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">5</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>\n        "
    }
  ],
  "7-3": [
    {
      "question": "\n            Rút gọn và tính giá trị của biểu thức \n            x + <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>4x² - 4x + 1</mn></msqrt></math> tại x = -2,5\n        ",
      "answers": [
        "3,5",
        "3",
        "2,5",
        "2"
      ],
      "explain": "\n            Ta có: <br><br>\n            x + <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>4x² - 4x + 1</mn></msqrt></math> = x + <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>(2x - 1)²</mn></msqrt></math> = \n            x + |2x - 1| <br><br>\n            Tại x = -2,5, ta có giá trị của biểu thức trên là:<br><br>\n            -2,5 + |2.(-2,5) - 1| = -2,5 + |-6| = -2,5 + 6 = 3,5.\n        "
    },
    {
      "question": "\n            Tìm căn bậc hai của 24,5 (làm tròn đến chữ số thập phân thứ hai)\n        ",
      "answers": [
        "4,95 và -4,95",
        "4,96 và -4,96",
        "4,94 và -4,94",
        "4,97 và -4,97"
      ],
      "explain": "Dùng máy tính cầm tay tính √24,5 ≈ 4,9497. Làm tròn đến chữ số thập phân thứ hai được 4,95; hai căn bậc hai là 4,95 và −4,95."
    },
    {
      "question": "\n            Tìm điều kiện xác định của <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>x + 10</mn></msqrt></math>\n        ",
      "answers": [
        "x ≥ -10",
        "x ≥ 10",
        "x &lt; -10",
        "x &gt; 10"
      ],
      "explain": "Biểu thức √(x + 10) xác định khi biểu thức dưới dấu căn không âm: x + 10 ≥ 0 ⇔ x ≥ −10."
    }
  ],
  "8-1": [
    {
      "question": "Tính và so sánh: A = √(100) · √(4) và B = √(100 · 4)",
      "answers": [
        "A = B",
        "A &lt; B",
        "A &gt; B",
        "A ≥ B"
      ],
      "explain": "\n            Ta có: <br><br>\n            ● A = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>100</mn></msqrt></math>.<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>4</mn></msqrt></math> = 10 . 2 = 20 <br><br>\n            ● B = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>100.4</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>400</mn></msqrt></math> = 20 <br><br>\n        "
    },
    {
      "question": "\n            Tính <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>3</mn></msqrt></math> . <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>75</mn></msqrt></math>\n        ",
      "answers": [
        "15",
        "12",
        "18",
        "11"
      ],
      "explain": "\n            <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>3</mn></msqrt></math>.<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>75</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>3.75</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>225</mn></msqrt></math> = \n            <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>15²</mn></msqrt></math> = 15\n        "
    }
  ],
  "8-2": [
    {
      "question": "Tính và so sánh: A = √(100) : √(4) và B = √(100 : 4)",
      "answers": [
        "A = B",
        "A &lt; B",
        "A &gt; B",
        "A ≥ B"
      ],
      "explain": "\n            Ta có: <br><br>\n            ● A = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>100</mn></msqrt></math> : <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>4</mn></msqrt></math> = 10 : 2 = 5 <br><br>\n            ● B = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>100 : 4</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>25</mn></msqrt></math> = 5 <br><br>\n        "
    },
    {
      "question": "\n            Rút gọn <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>16ab²</mn></msqrt></math> : <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>4a</mn></msqrt></math> với (a > 0, b < 0)\n        ",
      "answers": [
        "-2b",
        "2b",
        "a",
        "-a"
      ],
      "explain": "\n            Với a > 0, b < 0 ta có:\n            <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>16ab²</mn></msqrt></math> : <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>4a</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>16ab² : (4a)</mn></msqrt></math> = \n            <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>4b²</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>(2b)²</mn></msqrt></math> = |2b| = -2b (vì b < 0)\n        "
    }
  ],
  "8-3": [
    {
      "question": "\n            Tính <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>12</mn></msqrt></math> . (<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>12</mn></msqrt></math> + <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>3</mn></msqrt></math> ) <br><br>\n        ",
      "answers": [
        "18",
        "12",
        "9",
        "24"
      ],
      "explain": "Ta có: √(12) · (√(12) + √(3)) = √(12)·√(12) + √(12)·√(3) = 12 + √(36) = 12 + 6 = 18."
    },
    {
      "question": "\n            Kích thước màn hình ti vi hình chữ nhật được xác định bởi độ dài đường \n            chéo. Một loại ti vi có tỉ lệ hai cạnh màn hình là 4 : 3. <br><br>\n            Gọi x (inch) là chiều rộng của màn hình ti vi. Viết công thức \n            tính độ dài đường chéo d (inch) của màn hình ti vi theo x. <br><br>\n        ",
      "answers": [
        "d = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">5</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>x (inch)",
        "d = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">4</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>x (inch)",
        "d = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">16</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>x (inch)",
        "d = 24x (inch)"
      ],
      "explain": "\n            Vì ti vi có tỉ lệ hai cạnh màn hình là 4 : 3 nên chiều dài của ti \n            vi là: <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">4</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>x(inch) <br><br>\n            Theo định lí Pythagore, ta có: <br><br>\n            Do đó d² = (<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">4</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>x)² + x² <br><br>\n            = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">16</mi><mi style=\"font-weight: 600;\">9</mi></mfrac></math>x² + x² = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">25</mi><mi style=\"font-weight: 600;\">9</mi></mfrac></math>x² <br><br>\n            Suy ra d = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">5</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>x(inch) (do d > 0 và x > 0)\n        "
    }
  ],
  "9-1": [
    {
      "question": "\n            Viết nhân tử số của biểu thức dưới dấu căn thành tích các luỹ thừa rồi đưa thừa số ra ngoài dấu căn: <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>45</mn></msqrt></math>\n        ",
      "answers": [
        "3<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>5</mn></msqrt></math>",
        "5<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>3</mn></msqrt></math>",
        "5",
        "15"
      ],
      "explain": "\n            Ta có: 45 = 3².5 nên <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>45</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>3².5</mn></msqrt></math> = 3<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>5</mn></msqrt></math>\n        "
    },
    {
      "question": "\n            Viết nhân tử số của biểu thức dưới dấu căn thành tích các luỹ thừa rồi đưa thừa số ra ngoài dấu căn: <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>243a</mn></msqrt></math>\n        ",
      "answers": [
        "9<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>3a</mn></msqrt></math>",
        "5<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>a</mn></msqrt></math>",
        "3a",
        "6<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2a</mn></msqrt></math>"
      ],
      "explain": "\n            Ta có: 243 = 3.9² nên <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>243a</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>9².3a</mn></msqrt></math> = 9<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>3a</mn></msqrt></math>\n        "
    }
  ],
  "9-2": [
    {
      "question": "\n            Đưa thừa số vào trong dấu căn: 3<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>5</mn></msqrt></math>\n        ",
      "answers": [
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>45</mn></msqrt></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>75</mn></msqrt></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>15</mn></msqrt></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>30</mn></msqrt></math>"
      ],
      "explain": "\n            Ta có: 3<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>5</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>9</mn></msqrt></math>.<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>5</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>45</mn></msqrt></math>\n        "
    },
    {
      "question": "  \n            Đưa thừa số vào trong dấu căn: 4<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>3</mn></msqrt></math>  \n        ",
      "answers": [
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>48</mn></msqrt></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>36</mn></msqrt></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>12</mn></msqrt></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>24</mn></msqrt></math>"
      ],
      "explain": "  \n            Ta có: <br><br>  \n            4<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>3</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>4²</mn></msqrt></math> . <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>3</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>16</mn></msqrt></math> . <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>3</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>48</mn></msqrt></math>.  \n        "
    },
    {
      "question": "  \n            Đưa thừa số vào trong dấu căn: 2<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>7</mn></msqrt></math>  \n        ",
      "answers": [
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>28</mn></msqrt></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>21</mn></msqrt></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>14</mn></msqrt></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>49</mn></msqrt></math>"
      ],
      "explain": "  \n            Ta có: <br><br>  \n            2<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>7</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2²</mn></msqrt></math> . <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>7</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>4</mn></msqrt></math> . <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>7</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>28</mn></msqrt></math>.  \n        "
    },
    {
      "question": "  \n            Đưa thừa số vào trong dấu căn: 5<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2</mn></msqrt></math>  \n        ",
      "answers": [
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>50</mn></msqrt></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>25</mn></msqrt></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>20</mn></msqrt></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>45</mn></msqrt></math>"
      ],
      "explain": "  \n            Ta có: <br><br>  \n            5<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>5²</mn></msqrt></math> . <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>25</mn></msqrt></math> . <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2</mn></msqrt></math> = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>50</mn></msqrt></math>.  \n        "
    }
  ],
  "9-3": [
    {
      "question": "  \n            Trục căn thức ở mẫu của biểu thức <br><br>  \n            <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">4</mi><mi style=\"font-weight: 600;\">√3</mi></mfrac></math>  \n        ",
      "answers": [
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">4√3</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">4</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">3</mi><mi style=\"font-weight: 600;\">4</mi></mfrac></math>",
        "4"
      ],
      "explain": "Nhân cả tử và mẫu với √3: 4/√3 = (4√3)/(√3 · √3) = (4√3)/3."
    },
    {
      "question": "  \n            Trục căn thức ở mẫu của biểu thức <br><br>  \n            <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">5</mi><mi style=\"font-weight: 600;\">2√7</mi></mfrac></math>  \n        ",
      "answers": [
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">5√7</mi><mi style=\"font-weight: 600;\">14</mi></mfrac></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">10</mi><mi style=\"font-weight: 600;\">7</mi></mfrac></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">7</mi><mi style=\"font-weight: 600;\">10</mi></mfrac></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">5</mi><mi style=\"font-weight: 600;\">7</mi></mfrac></math>"
      ],
      "explain": "Nhân cả tử và mẫu với √7: 5/(2√7) = (5√7)/(2 · 7) = (5√7)/14."
    },
    {
      "question": "  \n            Trục căn thức ở mẫu của biểu thức <br><br>  \n            <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">√2</mi></mfrac></math>  \n        ",
      "answers": [
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">√2</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>",
        "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">2</mi><mi style=\"font-weight: 600;\">√2</mi></mfrac></math>",
        "1"
      ],
      "explain": "Nhân cả tử và mẫu với √2: 1/√2 = √2/2."
    }
  ],
  "9-4": [
    {
      "question": "  \n            Rút gọn biểu thức\n            A = 2<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>3</mn></msqrt></math> - <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>48</mn></msqrt></math>\n        ",
      "answers": [
        "A = -2<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>3</mn></msqrt></math>",
        "A = -2 - 2<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>3</mn></msqrt></math>",
        "A = 2<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>3</mn></msqrt></math>",
        "A = -1 - <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>3</mn></msqrt></math>"
      ],
      "explain": "Ta có √48 = √(16 · 3) = 4√3. Suy ra A = 2√3 − 4√3 = −2√3."
    },
    {
      "question": "  \n            Rút gọn biểu thức  \n            B = 5<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2</mn></msqrt></math> + <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>18</mn></msqrt></math>  \n        ",
      "answers": [
        "B = 8<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2</mn></msqrt></math>",
        "B = 5 + <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2</mn></msqrt></math>",
        "B = 3<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2</mn></msqrt></math>",
        "B = 10<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>2</mn></msqrt></math>"
      ],
      "explain": "Ta có √18 = √(9 · 2) = 3√2. Suy ra B = 5√2 + 3√2 = 8√2."
    },
    {
      "question": "  \n            Rút gọn biểu thức  \n            C = 4<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>5</mn></msqrt></math> - <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mn>80</mn></msqrt></math>  \n        ",
      "answers": [
        "C = 0",
        "C = −4√5",
        "C = 4 − √5",
        "C = −2 − 2√5"
      ],
      "explain": "Ta có √80 = √(16 · 5) = 4√5. Suy ra C = 4√5 − √80 = 4√5 − 4√5 = 0."
    }
  ],
  "9-5": [
    {
      "question": "\n            Đưa thừa số vào trong dấu căn: 4√6\n        ",
      "answers": [
        "√96",
        "√24",
        "√36",
        "√48"
      ],
      "explain": "\n            Ta có: <br><br>\n            4√6 = √(4²)√6 = √(16 × 6) = √96.\n        "
    },
    {
      "question": "\n            Rút gọn biểu thức  \n            B = 5√2 + √18\n        ",
      "answers": [
        "B = 8√2",
        "B = 5 + √2",
        "B = 3√2",
        "B = 10√2"
      ],
      "explain": "\n            Ta có: <br><br>\n            √18 = 3√2. <br>\n            Do đó: <br>\n            B = 5√2 + √18 = 5√2 + 3√2 = 8√2.\n        "
    },
    {
      "question": "\n            Đưa thừa số vào trong dấu căn: 6√3\n        ",
      "answers": [
        "√108",
        "√72",
        "√18",
        "√54"
      ],
      "explain": "\n            Ta có: <br><br>\n            6√3 = √(6²)√3 = √(36 × 3) = √108.\n        "
    },
    {
      "question": "\n            Rút gọn biểu thức  \n            C = 4√5 - √80\n        ",
      "answers": [
        "C = 0",
        "C = −4√5",
        "C = 4 − √5",
        "C = −2 − 2√5"
      ],
      "explain": "\n            Ta có: <br><br>\n            √80 = 4√5. <br>\n            Do đó: <br>\n            C = 4√5 - √80 = 4√5 - 4√5 = 0.\n        "
    }
  ],
  "10-1": [
    {
      "question": "\n            Tính ∛(27)\n        ",
      "answers": [
        "3",
        "9",
        "6",
        "2"
      ],
      "explain": "\n            Ta có: <br><br>\n            ∛(27) = 3, vì 3³ = 27.\n        "
    },
    {
      "question": "\n            Tính ∛(8)\n        ",
      "answers": [
        "2",
        "3",
        "4",
        "1"
      ],
      "explain": "\n            Ta có: <br><br>\n            ∛(8) = 2, vì 2³ = 8.\n        "
    },
    {
      "question": "\n            Tính ∛(125)\n        ",
      "answers": [
        "5",
        "3",
        "10",
        "2"
      ],
      "explain": "\n            Ta có: <br><br>\n            ∛(125) = 5, vì 5³ = 125.\n        "
    }
  ],
  "10-2": [
    {
      "question": "\n            Tính giá trị của căn thức ∛(x + 8) tại x = 56\n        ",
      "answers": [
        "4",
        "2",
        "3",
        "1"
      ],
      "explain": "Thay x = 56 vào biểu thức: ∛(56 + 8) = ∛(64) = 4."
    },
    {
      "question": "\n            Tính giá trị của căn thức ∛(x + 1) tại x = 7\n        ",
      "answers": [
        "2",
        "1",
        "3",
        "4"
      ],
      "explain": "\n            Ta có: <br><br>\n            ∛(x + 1) tại x = 7: <br>\n            Thay x = 7 vào: ∛(7 + 1) = ∛8 = 2.\n        "
    },
    {
      "question": "\n            Tính giá trị của căn thức ∛(x + 27) tại x = 0\n        ",
      "answers": [
        "3",
        "6",
        "2",
        "1"
      ],
      "explain": "\n            Ta có: <br><br>\n            ∛(x + 27) tại x = 0: <br>\n            Thay x = 0 vào: ∛(0 + 27) = ∛27 = 3.\n        "
    }
  ],
  "10-3": [
    {
      "question": "Tính giá trị của căn thức ∛(x + 8) tại x = 1 (làm tròn đến hàng đơn vị):",
      "answers": [
        "2",
        "3",
        "1",
        "4"
      ],
      "explain": "Thay x = 1 vào biểu thức: ∛(1 + 8) = ∛(9) ≈ 2,08. Làm tròn đến hàng đơn vị được 2."
    },
    {
      "question": "\n            Rút gọn biểu thức: ∛(64) + ∛(8)\n        ",
      "answers": [
        "6",
        "5",
        "4",
        "7"
      ],
      "explain": "\n            Ta có: <br><br>\n            ∛(64) = 4 và ∛(8) = 2. <br>\n            Do đó: 4 + 2 = 6.\n        "
    },
    {
      "question": "Tính giá trị của căn thức ∛(x + 27) tại x = 8 (làm tròn đến hàng đơn vị):",
      "answers": [
        "3",
        "4",
        "2",
        "5"
      ],
      "explain": "Thay x = 8 vào biểu thức: ∛(8 + 27) = ∛(35) ≈ 3,27. Làm tròn đến hàng đơn vị được 3."
    },
    {
      "question": "\n            Rút gọn biểu thức: ∛(125) - ∛(27)\n        ",
      "answers": [
        "2",
        "3",
        "4",
        "5"
      ],
      "explain": "\n            Ta có: <br><br>\n            ∛(125) = 5 và ∛(27) = 3. <br>\n            Do đó: 5 - 3 = 2.\n        "
    }
  ],
  "10-4": [
    {
      "question": "\n            Tính giá trị của căn thức ∛(x + 27) tại x = 0 (có làm tròn)\n        ",
      "answers": [
        "3",
        "2",
        "1",
        "4"
      ],
      "explain": "\n            Ta có: <br><br>\n            ∛(x + 27) tại x = 0: <br>\n            Thay x = 0 vào: ∛(0 + 27) = ∛27 = 3.\n        "
    },
    {
      "question": "\n            Tính giá trị của căn thức ∛(x + 15) tại x = 10 (có làm tròn)\n        ",
      "answers": [
        "2.41",
        "2.23",
        "2.58",
        "2.12"
      ],
      "explain": "\n            Ta có: <br><br>\n            ∛(x + 15) tại x = 10: <br>\n            Thay x = 10 vào: ∛(10 + 15) = ∛25 ≈ 2.41 (làm tròn).\n        "
    },
    {
      "question": "\n            Tính giá trị của căn thức ∛(x + 64) tại x = 0\n        ",
      "answers": [
        "4",
        "2",
        "3",
        "1"
      ],
      "explain": "\n            Ta có: <br><br>\n            ∛(x + 64) tại x = 0: <br>\n            Thay x = 0 vào: ∛(0 + 64) = ∛64 = 4.\n        "
    },
    {
      "question": "\n            Tính giá trị của căn thức ∛(x + 16) tại x = 0 (có làm tròn)\n        ",
      "answers": [
        "2.52",
        "2.16",
        "2.58",
        "2.41"
      ],
      "explain": "\n            Ta có: <br><br>\n            ∛(x + 16) tại x = 0: <br>\n            Thay x = 0 vào: ∛(0 + 16) = ∛16 ≈ 2.52 (làm tròn).\n        "
    },
    {
      "question": "\n            Tính giá trị của căn thức ∛(x + 125) tại x = 0\n        ",
      "answers": [
        "5",
        "6",
        "4",
        "3"
      ],
      "explain": "\n            Ta có: <br><br>\n            ∛(x + 125) tại x = 0: <br>\n            Thay x = 0 vào: ∛(0 + 125) = ∛125 = 5.\n        "
    }
  ],
  "10-5": [
    {
      "question": "Tính giá trị của căn thức bậc hai √(x + 36) tại x = 0:",
      "answers": [
        "6",
        "5",
        "4",
        "3"
      ],
      "explain": "Thay x = 0 vào biểu thức: √(0 + 36) = √(36) = 6."
    },
    {
      "question": "\n            Rút gọn biểu thức √(49) + √(16)\n        ",
      "answers": [
        "11",
        "10",
        "12",
        "9"
      ],
      "explain": "\n            Ta có: <br><br>\n            √(49) = 7 và √(16) = 4. <br>\n            Do đó: 7 + 4 = 11.\n        "
    },
    {
      "question": "Tính giá trị của căn thức bậc ba ∛(x + 8) tại x = 1 (làm tròn đến hàng đơn vị):",
      "answers": [
        "2",
        "3",
        "1",
        "4"
      ],
      "explain": "Thay x = 1 vào biểu thức: ∛(1 + 8) = ∛(9) ≈ 2,08. Làm tròn đến hàng đơn vị được 2."
    },
    {
      "question": "\n            Rút gọn biểu thức √(25) - √(9)\n        ",
      "answers": [
        "2",
        "3",
        "4",
        "1"
      ],
      "explain": "\n            Ta có: <br><br>\n            √(25) = 5 và √(9) = 3. <br>\n            Do đó: 5 - 3 = 2.\n        "
    },
    {
      "question": "\n            Tính giá trị của căn bậc ba ∛(x + 125) tại x = 0\n        ",
      "answers": [
        "5",
        "6",
        "4",
        "3"
      ],
      "explain": "\n            Ta có: <br><br>\n            ∛(x + 125) tại x = 0: <br>\n            Thay x = 0 vào: ∛(0 + 125) = ∛125 = 5.\n        "
    },
    {
      "question": "\n            Tính giá trị của căn bậc hai √(x + 4) tại x = 12 (có làm tròn)\n        ",
      "answers": [
        "4",
        "5",
        "6",
        "7"
      ],
      "explain": "\n            Ta có: <br><br>\n            √(x + 4) tại x = 12: <br>\n            Thay x = 12 vào: √(12 + 4) = √16 = 4.\n        "
    }
  ],
  "11-1": [
    {
      "question": "Quan sát tam giác ABC vuông tại A gắn số đo hai cạnh trên hình vẽ bên. Tính tỉ số lượng giác sin(C).",
      "answers": [
        "3/5",
        "4/5",
        "3/4",
        "5/3"
      ],
      "explain": "Từ hình vẽ: cạnh đối AB = 6 cm, cạnh huyền BC = 10 cm ⇒ sin(C) = AB / BC = 6/10 = 3/5.",
      "figure": {
        "type": "trig_right_triangle",
        "params": {
          "abLabel": "6 cm",
          "bcLabel": "10 cm",
          "acLabel": "?",
          "tag": "Tam giác vuông gắn số đo cạnh"
        }
      }
    },
    {
      "question": "\n            Xét góc C của tam giác ABC vuông tại A (H.4.3). Hãy chỉ ra cạnh đối và cạnh kề của góc C.\n        ",
      "answers": [
        "Cạnh đối: AB<br>\n             Cạnh kề: AC",
        "Cạnh đối: AC<br>\n             Cạnh kề: AB",
        "Cạnh đối: BC<br>\n             Cạnh kề: AC",
        "Cạnh đối: AB<br>\n             Cạnh kề: BC"
      ],
      "explain": "Trong tam giác ABC vuông tại A, góc C nhọn nên cạnh đối diện với góc C là AB, cạnh kề với góc C là AC (còn BC là cạnh huyền)."
    },
    {
      "question": "\n            Cho tam giác ABC vuông tại A có AB = 5 cm, AC = 12 cm. Hãy tính sin(B)\n        ",
      "answers": [
        "12/13",
        "5/13",
        "5/12",
        "13/12"
      ],
      "explain": "\n            Ta có tam giác vuông ABC tại A, với AB = 5 cm và AC = 12 cm. Để tính sin(B), ta cần tìm BC (cạnh huyền). \n            Áp dụng định lý Pythagoras: BC² = AB² + AC² = 5² + 12² = 25 + 144 = 169. <br>\n            Do đó BC = √169 = 13. <br>\n            Sin(B) = đối/ huyền = AC/BC = 12/13.\n        "
    },
    {
      "question": "\n            Cho tam giác vuông ABC tại A có AB = 9 cm, AC = 12 cm. Hãy tính cos(C)\n        ",
      "answers": [
        "3/5",
        "9/15",
        "12/15",
        "5/12"
      ],
      "explain": "\n            Ta có tam giác vuông ABC tại A, với AB = 9 cm và AC = 12 cm. Để tính cos(C), ta cần tìm BC (cạnh huyền). \n            Áp dụng định lý Pythagoras: BC² = AB² + AC² = 9² + 12² = 81 + 144 = 225. <br>\n            Do đó BC = √225 = 15. <br>\n            Cos(C) = kề/ huyền = AB/BC = 9/15 = 3/5.\n        "
    }
  ],
  "11-2": [
    {
      "question": "\n            Hãy viết tỉ số lượng giác sau thành tỉ số lượng giác của góc nhỏ hơn 45⁰: <br><br>\n            sin55⁰ = cos(A)<br><br>\n            Tính A\n        ",
      "answers": [
        "35⁰",
        "45⁰",
        "25⁰",
        "40⁰"
      ],
      "explain": "\n            Ta biết công thức: sin(90⁰ - x) = cos(x). <br>\n            Do đó, sin55⁰ = cos(90⁰ - 55⁰) = cos35⁰. <br>\n            Vậy A = 35⁰.\n        "
    },
    {
      "question": "\n            Hãy viết tỉ số lượng giác sau thành tỉ số lượng giác của góc nhỏ hơn 45⁰: <br><br>\n            cos60⁰ = sin(A)<br><br>\n            Tính A\n        ",
      "answers": [
        "30⁰",
        "20⁰",
        "40⁰",
        "50⁰"
      ],
      "explain": "\n            Ta biết công thức: cos(90⁰ - x) = sin(x). <br>\n            Do đó, cos60⁰ = sin(90⁰ - 60⁰) = sin30⁰. <br>\n            Vậy A = 30⁰.\n        "
    },
    {
      "question": "\n            Hãy viết tỉ số lượng giác sau thành tỉ số lượng giác của góc nhỏ hơn 45⁰: <br><br>\n            tan65⁰ = cot(A)<br><br>\n            Tính A\n        ",
      "answers": [
        "25⁰",
        "35⁰",
        "45⁰",
        "40⁰"
      ],
      "explain": "\n            Ta biết công thức: tan(90⁰ - x) = cot(x). <br>\n            Do đó, tan65⁰ = cot(90⁰ - 65⁰) = cot25⁰. <br>\n            Vậy A = 25⁰.\n        "
    }
  ],
  "11-3": [
    {
      "question": "\n            Hãy viết tỉ số lượng giác sau thành tỉ số lượng giác của góc nhỏ hơn 45⁰: <br><br>\n            sin55⁰ = cos(A)<br><br>\n            Tính A\n        ",
      "answers": [
        "35⁰",
        "45⁰",
        "25⁰",
        "40⁰"
      ],
      "explain": "\n            Ta biết công thức: sin(90⁰ - x) = cos(x). <br>\n            Do đó, sin55⁰ = cos(90⁰ - 55⁰) = cos35⁰. <br>\n            Vậy A = 35⁰.\n        "
    },
    {
      "question": "\n            Hãy viết tỉ số lượng giác sau thành tỉ số lượng giác của góc nhỏ hơn 45⁰: <br><br>\n            cos60⁰ = sin(A)<br><br>\n            Tính A\n        ",
      "answers": [
        "30⁰",
        "20⁰",
        "40⁰",
        "50⁰"
      ],
      "explain": "\n            Ta biết công thức: cos(90⁰ - x) = sin(x). <br>\n            Do đó, cos60⁰ = sin(90⁰ - 60⁰) = sin30⁰. <br>\n            Vậy A = 30⁰.\n        "
    },
    {
      "question": "\n            Hãy viết tỉ số lượng giác sau thành tỉ số lượng giác của góc nhỏ hơn 45⁰: <br><br>\n            tan65⁰ = cot(A)<br><br>\n            Tính A\n        ",
      "answers": [
        "25⁰",
        "35⁰",
        "45⁰",
        "40⁰"
      ],
      "explain": "\n            Ta biết công thức: tan(90⁰ - x) = cot(x). <br>\n            Do đó, tan65⁰ = cot(90⁰ - 65⁰) = cot25⁰. <br>\n            Vậy A = 25⁰.\n        "
    }
  ],
  "12-1": [
    {
      "question": "Một người quan sát đứng cách chân tháp như kích thước ghi trên hình vẽ bên. Chiều cao h của tháp (mét) bằng:",
      "answers": [
        "20 m",
        "10 m",
        "20√3 m",
        "40 m"
      ],
      "explain": "Tam giác vuông cân do góc nâng = 45° ⇒ h = 20·tan(45°) = 20 m.",
      "figure": {
        "type": "trig_right_triangle",
        "params": {
          "mode": "height",
          "base": 20,
          "acLabel": "20 m",
          "abLabel": "?",
          "angleC": 45,
          "tag": "Ứng dụng lượng giác đo chiều cao"
        }
      }
    },
    {
      "question": "\n            Một chiếc thang dài 10 m được đặt nghiêng vào tường, đầu thang cách mặt đất 8 m. Hỏi chân thang cách chân tường bao xa?\n        ",
      "answers": [
        "6 m",
        "8 m",
        "5 m",
        "4 m"
      ],
      "explain": "\n            Ta coi hình vẽ như tam giác vuông với: <br>\n            - Cạnh huyền là chiều dài chiếc thang: 10 m. <br>\n            - Một cạnh góc vuông là khoảng cách từ đầu thang đến mặt đất: 8 m. <br>\n            Sử dụng định lý Pythagoras: cạnh góc vuông còn lại = √(huyền² - góc vuông²) = √(10² - 8²) = √(100 - 64) = √36 = 6 m. <br>\n            Vậy chân thang cách chân tường 6 m.\n        "
    },
    {
      "question": "\n            Một cột điện cao 15 m, dây chằng từ đỉnh cột điện đến mặt đất dài 25 m. Hỏi dây chằng cách chân cột điện bao xa?\n        ",
      "answers": [
        "20 m",
        "18 m",
        "22 m",
        "24 m"
      ],
      "explain": "\n            Ta coi hình vẽ như tam giác vuông với: <br>\n            - Cạnh huyền là chiều dài dây chằng: 25 m. <br>\n            - Một cạnh góc vuông là chiều cao cột điện: 15 m. <br>\n            Sử dụng định lý Pythagoras: cạnh góc vuông còn lại = √(huyền² - góc vuông²) = √(25² - 15²) = √(625 - 225) = √400 = 20 m. <br>\n            Vậy dây chằng cách chân cột điện 20 m.\n        "
    }
  ],
  "12-2": [
    {
      "question": "\n            Một mảnh đất hình chữ nhật có chiều dài 16 m và chiều rộng 12 m. Hỏi độ dài đường chéo nối hai góc đối diện của mảnh đất?\n        ",
      "answers": [
        "20 m",
        "18 m",
        "24 m",
        "15 m"
      ],
      "explain": "\n            Đường chéo của hình chữ nhật chia mảnh đất thành hai tam giác vuông. <br>\n            Ta áp dụng định lý Pythagoras: đường chéo = √(dài² + rộng²). <br>\n            Đường chéo = √(16² + 12²) = √(256 + 144) = √400 = 20 m. <br>\n            Vậy độ dài đường chéo là 20 m.\n        "
    },
    {
      "question": "\n            Một chiếc bảng hình chữ nhật có chiều dài 9 dm và chiều rộng 7 dm. Tính độ dài đường chéo của bảng.\n        ",
      "answers": [
        "11.4 dm",
        "10 dm",
        "13 dm",
        "12 dm"
      ],
      "explain": "\n            Đường chéo của bảng tạo thành tam giác vuông với chiều dài và chiều rộng. <br>\n            Áp dụng định lý Pythagoras: đường chéo = √(dài² + rộng²). <br>\n            Đường chéo = √(9² + 7²) = √(81 + 49) = √130 ≈ 11.4 dm. <br>\n            Vậy độ dài đường chéo là 11.4 dm.\n        "
    }
  ],
  "12-3": [
    {
      "question": "\n            Trong tam giác vuông ABC, vuông tại A, biết AB = 5 cm và AC = 12 cm. Hãy tính số đo 3 góc trong tam giác.\n        ",
      "answers": [
        "Góc B ≈ 67,38°, góc C ≈ 22,62°, góc A = 90°",
        "Góc B = 22,62°, góc C = 67,38°, góc A = 90°",
        "Góc B = 30°, góc C = 60°, góc A = 90°",
        "Góc B = 40°, góc C = 50°, góc A = 90°"
      ],
      "explain": "Trong tam giác ABC vuông tại A: tan(B) = AC/AB = 12/5 ⇒ ∠B ≈ 67,38°.<br>Góc C = 90° − 67,38° = 22,62°, góc A = 90°."
    },
    {
      "question": "\n            Trong tam giác vuông DEF, vuông tại D, biết góc E = 30° và cạnh DE = 6 cm. Hãy tính độ dài các cạnh DF và EF.\n        ",
      "answers": [
        "DF = 2√3 cm, EF = 4√3 cm",
        "DF = 3√3 cm, EF = 12 cm",
        "DF = 4 cm, EF = 10 cm",
        "DF = 3 cm, EF = 6√3 cm"
      ],
      "explain": "Tam giác DEF vuông tại D, ∠E = 30°, cạnh kề DE = 6 cm:<br>• DF = DE · tan(30°) = 6 · (√3/3) = 2√3 cm.<br>• EF = DE / cos(30°) = 6 / (√3/2) = 4√3 cm."
    }
  ],
  "12-4": [
    {
      "question": "\n            Trong tam giác vuông MNP, vuông tại N, biết MN = 8 cm và NP = 15 cm. Hãy tính số đo 3 góc trong tam giác.\n        ",
      "answers": [
        "Góc M ≈ 61,93°, góc P ≈ 28,07°, góc N = 90°",
        "Góc M = 28,07°, góc P = 61,93°, góc N = 90°",
        "Góc M = 30°, góc P = 60°, góc N = 90°",
        "Góc M = 40°, góc P = 50°, góc N = 90°"
      ],
      "explain": "\n            - Tính cạnh huyền MP bằng định lý Pythagoras: MP = √(MN² + NP²) = √(8² + 15²) = √(64 + 225) = √289 = 17 cm. <br>\n            - Tính góc M bằng công thức: tan(M) = đối/kề = NP/MN = 15/8. <br>\n              Góc M = tan⁻¹(15/8) ≈ 61.93°. <br>\n            - Góc P = 90° - góc M = 90° - 61.93° ≈ 28.07°. <br>\n            - Góc N = 90° (góc vuông).\n        "
    },
    {
      "question": "\n            Trong tam giác vuông ABC, vuông tại A, biết góc B = 45° và cạnh AB = 7√2 cm. Hãy tính độ dài các cạnh còn lại.\n        ",
      "answers": [
        "AC = 7√2 cm, BC = 14 cm",
        "AC = 7 cm, BC = 14 cm",
        "AC = 10 cm, BC = 20 cm",
        "AC = 7√3 cm, BC = 10 cm"
      ],
      "explain": "Tam giác ABC vuông tại A có ∠B = 45° nên là tam giác vuông cân ⇒ AC = AB = 7√2 cm.<br>Cạnh huyền BC = AB√2 = 7√2 · √2 = 14 cm."
    },
    {
      "question": "\n            Một mảnh đất hình chữ nhật có chiều dài 24 m và chiều rộng 18 m. Hỏi độ dài đường chéo của mảnh đất.\n        ",
      "answers": [
        "30 m",
        "28 m",
        "26 m",
        "25 m"
      ],
      "explain": "\n            - Đường chéo chia mảnh đất thành hai tam giác vuông. <br>\n            - Áp dụng định lý Pythagoras: đường chéo = √(dài² + rộng²). <br>\n            - Đường chéo = √(24² + 18²) = √(576 + 324) = √900 = 30 m.\n        "
    },
    {
      "question": "\n            Một chiếc thang dài 10 m được đặt nghiêng vào tường. Đầu thang cách mặt đất 6 m. Hỏi chân thang cách chân tường bao xa?\n        ",
      "answers": [
        "8 m",
        "6 m",
        "7 m",
        "9 m"
      ],
      "explain": "\n            - Xem chiếc thang, tường và mặt đất như một tam giác vuông. <br>\n            - Sử dụng định lý Pythagoras: cạnh góc vuông còn lại = √(huyền² - góc vuông²). <br>\n            - Khoảng cách = √(10² - 6²) = √(100 - 36) = √64 = 8 m.\n        "
    },
    {
      "question": "\n            Trong tam giác DEF vuông tại D, biết DE = 12 cm và DF = 5 cm. Hãy tính cạnh huyền EF.\n        ",
      "answers": [
        "13 cm",
        "14 cm",
        "15 cm",
        "10 cm"
      ],
      "explain": "\n            - Áp dụng định lý Pythagoras: EF² = DE² + DF². <br>\n            - EF = √(DE² + DF²) = √(12² + 5²) = √(144 + 25) = √169 = 13 cm.\n        "
    }
  ],
  "12-5": [
    {
      "question": "\n            Trong tam giác vuông ABC, vuông tại A, biết AB = 5 cm, AC = 12 cm. Hãy tính giá trị của sin(B).\n        ",
      "answers": [
        "sin(B) = 12/13",
        "sin(B) = 5/13",
        "sin(B) = 5/12",
        "sin(B) = 12/5"
      ],
      "explain": "\n            - Tính cạnh huyền BC bằng định lý Pythagoras: BC = √(AB² + AC²) = √(5² + 12²) = √(25 + 144) = √169 = 13 cm. <br>\n            - sin(B) = đối/huyền = AC/BC = 12/13.\n        "
    },
    {
      "question": "\n            Trong tam giác vuông XYZ, vuông tại Y, biết XY = 8 cm và YZ = 6 cm. Hãy tính số đo góc X (làm tròn đến 2 chữ số thập phân).\n        ",
      "answers": [
        "Góc X ≈ 36.87°",
        "Góc X ≈ 45.00°",
        "Góc X ≈ 53.13°",
        "Góc X ≈ 30.00°"
      ],
      "explain": "\n            - Tính tan(X): tan(X) = đối/kề = YZ/XY = 6/8 = 0.75. <br>\n            - Góc X = tan⁻¹(0.75) ≈ 36.87°.\n        "
    },
    {
      "question": "Một chiếc thang dài 15 m tựa vào tường, chân thang cách chân tường 9 m. Hỏi góc nghiêng của thang so với mặt đất bằng bao nhiêu (làm tròn đến 2 chữ số thập phân)?",
      "answers": [
        "Góc nghiêng ≈ 53.13°",
        "Góc nghiêng ≈ 45.00°",
        "Góc nghiêng ≈ 36.87°",
        "Góc nghiêng ≈ 30.00°"
      ],
      "explain": "\n            - Tính cos(α): cos(α) = kề/huyền = 9/15 = 0.6. <br>\n            - Góc α = cos⁻¹(0.6) ≈ 53.13°.\n        "
    },
    {
      "question": "Trong tam giác vuông DEF vuông tại D, biết DE = 7 cm, cạnh huyền EF = 25 cm. Hãy tính độ dài cạnh DF:",
      "answers": [
        "DF = 24 cm",
        "DF = 26 cm",
        "DF = 28 cm",
        "DF = 20 cm"
      ],
      "explain": "Áp dụng định lí Pythagore trong tam giác DEF vuông tại D: DF² = EF² − DE² = 25² − 7² = 576 ⇒ DF = √(576) = 24 cm."
    },
    {
      "question": "\n            Trong tam giác vuông GHI, vuông tại H, biết GH = 6 cm và sin(G) = 3/5. Hãy tính độ dài cạnh GI.\n        ",
      "answers": [
        "GI = 10 cm",
        "GI = 8 cm",
        "GI = 12 cm",
        "GI = 9 cm"
      ],
      "explain": "\n            - Từ sin(G) = đối/huyền = GH/GI = 3/5. <br>\n            - Giả sử GI = x, ta có: 6/x = 3/5. <br>\n            - Giải phương trình: x = (6 × 5) / 3 = 10 cm.\n        "
    }
  ],
  "13-1": [
    {
      "question": "\n            Cho đường tròn tâm O bán kính r = 5 cm. Hãy xác định xem các điểm sau có nằm trong đường tròn hay không:\n            <br>1. Điểm A có tọa độ (3, 4) \n            <br>2. Điểm B có tọa độ (6, 7)\n            <br>3. Điểm C có tọa độ (2, 1)\n            <br>4. Điểm D có tọa độ (5, 5)\n        ",
      "answers": [
        "Điểm A và C nằm trong đường tròn, điểm B và D không nằm trong đường tròn",
        "Điểm A và D nằm trong đường tròn, điểm B và C không nằm trong đường tròn",
        "Tất cả các điểm đều nằm trong đường tròn",
        "Không có điểm nào nằm trong đường tròn"
      ],
      "explain": "Khoảng cách đến tâm O: OA = √(3² + 4²) = 5 (nằm trên đường tròn, ≤ r); OB = √(85) ≈ 9,22 > 5 (ngoài); OC = √(5) ≈ 2,24 < 5 (trong); OD = √(50) ≈ 7,07 > 5 (ngoài)."
    },
    {
      "question": "\n            Cho đường tròn tâm O bán kính r = 7 cm. Hãy xác định xem các điểm sau có nằm trong đường tròn hay không:\n            <br>1. Điểm A có tọa độ (4, 5) \n            <br>2. Điểm B có tọa độ (8, 6)\n            <br>3. Điểm C có tọa độ (3, 2)\n            <br>4. Điểm D có tọa độ (6, 8)\n        ",
      "answers": [
        "Điểm A và C nằm trong đường tròn, điểm B và D không nằm trong đường tròn",
        "Điểm A, C và D nằm trong đường tròn, điểm B không nằm trong đường tròn",
        "Tất cả các điểm đều nằm trong đường tròn",
        "Không có điểm nào nằm trong đường tròn"
      ],
      "explain": "\n            - Áp dụng công thức tính khoảng cách từ điểm đến tâm (O) của đường tròn: \n              Để điểm P(x, y) nằm trong đường tròn, điều kiện là: √(x² + y²) ≤ r. <br>\n            - Với r = 7 cm:\n              - A(4, 5): √(4² + 5²) = √16 + 25 = √41 ≈ 6.4 (nằm trong đường tròn).\n              - B(8, 6): √(8² + 6²) = √64 + 36 = √100 = 10 (không nằm trong đường tròn).\n              - C(3, 2): √(3² + 2²) = √9 + 4 = √13 ≈ 3.61 (nằm trong đường tròn).\n              - D(6, 8): √(6² + 8²) = √36 + 64 = √100 = 10 (không nằm trong đường tròn).\n        "
    }
  ],
  "14-1": [
    {
      "question": "Từ điểm M nằm ngoài đường tròn (O), kẻ hai tiếp tuyến MA, MB với số đo bán kính và khoảng cách OM ghi trên hình vẽ bên. Độ dài đoạn MA là:",
      "answers": [
        "4 cm",
        "5 cm",
        "8 cm",
        "2 cm"
      ],
      "explain": "Từ hình: OA = 3 cm, OM = 5 cm ⇒ MA = √(OM² − OA²) = √(5² − 3²) = 4 cm.",
      "figure": {
        "type": "circle_angle_chord",
        "params": {
          "mode": "tangent",
          "R": 3,
          "OM": 5,
          "tag": "Hai tiếp tuyến & Bán kính đường tròn"
        }
      }
    },
    {
      "question": "\n            Trong đường tròn tâm O bán kính r = 6 cm, dây AB có độ dài là 8 cm. Hỏi khoảng cách từ trung điểm của dây AB đến tâm O là bao nhiêu?\n        ",
      "answers": [
        "√20 ≈ 4,47 cm",
        "3 cm",
        "5 cm",
        "6 cm"
      ],
      "explain": "\n            - Sử dụng định lý Pythagoras trong tam giác vuông OMB (O là tâm, M là trung điểm của AB): <br>\n            - OM² + (AB/2)² = r². <br>\n            - OM² + 4² = 6². <br>\n            - OM² + 16 = 36. <br>\n            - OM² = 36 - 16 = 20. <br>\n            - OM = √20 ≈ 4.47 cm.\n        "
    },
    {
      "question": "\n            Cho đường tròn tâm O bán kính r = 10 cm, dây CD có độ dài 12 cm. Hỏi khoảng cách từ O đến dây CD là bao nhiêu?\n        ",
      "answers": [
        "8 cm",
        "6 cm",
        "5 cm",
        "7 cm"
      ],
      "explain": "\n            - Giả sử M là trung điểm của dây CD, và OM là khoảng cách từ tâm O đến dây CD. <br>\n            - Sử dụng định lý Pythagoras trong tam giác vuông OMC: <br>\n            - OM² + (CD/2)² = r². <br>\n            - OM² + 6² = 10². <br>\n            - OM² + 36 = 100. <br>\n            - OM² = 100 - 36 = 64. <br>\n            - OM = √64 = 8 cm.\n        "
    }
  ],
  "14-2": [
    {
      "question": "\n            Số đo cung chắn nửa đường tròn bằng\n        ",
      "answers": [
        "180⁰",
        "90⁰",
        "60⁰",
        "135⁰"
      ],
      "explain": "\n            - Nửa đường tròn có góc chính là 180⁰, vì đường tròn có tổng số đo cung là 360⁰.\n        "
    },
    {
      "question": "\n            Cung của góc vuông trong đường tròn có số đo bằng\n        ",
      "answers": [
        "90⁰",
        "180⁰",
        "45⁰",
        "60⁰"
      ],
      "explain": "\n            - Cung của góc vuông trong đường tròn có số đo bằng 90⁰, vì góc vuông có số đo 90⁰.\n        "
    }
  ],
  "14-3": [
    {
      "question": "\n            Số đo cung chắn một góc vuông trong đường tròn bằng\n        ",
      "answers": [
        "90⁰",
        "180⁰",
        "120⁰",
        "45⁰"
      ],
      "explain": "\n            - Một góc vuông có số đo 90⁰, do đó, cung chắn góc vuông trong đường tròn có số đo 90⁰.\n        "
    },
    {
      "question": "\n            Số đo cung chắn một nửa đường tròn bằng\n        ",
      "answers": [
        "180⁰",
        "360⁰",
        "90⁰",
        "270⁰"
      ],
      "explain": "\n            - Nửa đường tròn tương ứng với một góc có số đo 180⁰, vì tổng số đo của đường tròn là 360⁰.\n        "
    },
    {
      "question": "\n            Cung chắn một góc 60⁰ trong đường tròn có số đo bằng\n        ",
      "answers": [
        "60⁰",
        "120⁰",
        "180⁰",
        "90⁰"
      ],
      "explain": "\n            - Cung chắn một góc 60⁰ trong đường tròn có số đo đúng bằng 60⁰.\n        "
    },
    {
      "question": "\n            Cung chắn một góc 135⁰ trong đường tròn có số đo bằng\n        ",
      "answers": [
        "135⁰",
        "180⁰",
        "90⁰",
        "150⁰"
      ],
      "explain": "\n            - Cung chắn một góc 135⁰ trong đường tròn có số đo đúng bằng 135⁰.\n        "
    }
  ],
  "15-1": [
    {
      "question": "Diện tích phần hình quạt tròn tô màu (đọc góc ở tâm và bán kính trực tiếp trên hình bên) bằng:",
      "answers": [
        "12π cm²",
        "6π cm²",
        "36π cm²",
        "24π cm²"
      ],
      "explain": "Từ hình: góc ở tâm n = 120°, bán kính R = 6 cm ⇒ S = π·6²·120/360 = 12π cm².",
      "figure": {
        "type": "circle_sector_shaded",
        "params": {
          "deg": 120,
          "R": 6,
          "tag": "Hình quạt tròn gắn góc & bán kính"
        }
      }
    },
    {
      "question": "\n            Công thức tính độ dài C của đường tròn (O; R), với đường kính d = 2R là:\n        ",
      "answers": [
        "C = 2πR",
        "C = πd",
        "C = πR²",
        "C = 2d"
      ],
      "explain": "\n            - Độ dài C của đường tròn được tính bằng công thức C = 2πR, trong đó R là bán kính của đường tròn.\n            - Với d = 2R, ta cũng có thể viết công thức là C = πd.\n        "
    },
    {
      "question": "\n            Công thức tính độ dài l của cung n⁰ trên đường tròn (O; R) là:\n        ",
      "answers": [
        "l = (n/180) × πR",
        "l = n × πR",
        "l = (n/360) × πR²",
        "l = (n/360) × πd"
      ],
      "explain": "\n            - Độ dài l của cung n⁰ trên đường tròn được tính bằng công thức l = (n/360) × 2πR, với n là số đo cung và R là bán kính của đường tròn.\n        "
    }
  ],
  "15-2": [
    {
      "question": "\n            Tính diện tích hình vành khuyên nằm giữa hai đường tròn đồng tâm có bán kính là 3m và 5m.\n        ",
      "answers": [
        "S = 16π m²",
        "S = 8π m²",
        "S = 25π m²",
        "S = 32π m²"
      ],
      "explain": "\n            - Diện tích hình vành khuyên được tính bằng công thức S = π(R² - r²), trong đó R là bán kính của đường tròn ngoài và r là bán kính của đường tròn trong.\n            - Ở đây, R = 5m và r = 3m, do đó diện tích là S = π(5² - 3²) = π(25 - 9) = 16π m².\n        "
    },
    {
      "question": "\n            Cho hai đường tròn đồng tâm có bán kính lần lượt là 4m và 6m. Hãy tính diện tích hình vành khuyên giữa hai đường tròn này.\n        ",
      "answers": [
        "S = 20π m²",
        "S = 10π m²",
        "S = 24π m²",
        "S = 12π m²"
      ],
      "explain": "\n            - Diện tích hình vành khuyên được tính bằng công thức S = π(R² - r²), trong đó R là bán kính của đường tròn ngoài và r là bán kính của đường tròn trong.\n            - Ở đây, R = 6m và r = 4m, do đó diện tích là S = π(6² - 4²) = π(36 - 16) = 20π m².\n        "
    }
  ],
  "15-3": [
    {
      "question": "\n            Tính diện tích hình vành khuyên nằm giữa hai đường tròn đồng tâm có bán kính là 4m và 8m.\n        ",
      "answers": [
        "S = 48π m²",
        "S = 32π m²",
        "S = 50π m²",
        "S = 64π m²"
      ],
      "explain": "\n            - Diện tích hình vành khuyên được tính bằng công thức S = π(R² - r²), trong đó R là bán kính của đường tròn ngoài và r là bán kính của đường tròn trong.\n            - Ở đây, R = 8m và r = 4m, do đó diện tích là S = π(8² - 4²) = π(64 - 16) = 48π m².\n        "
    },
    {
      "question": "\n            Cho hai đường tròn đồng tâm có bán kính lần lượt là 2m và 6m. Tính diện tích hình vành khuyên.\n        ",
      "answers": [
        "S = 32π m²",
        "S = 24π m²",
        "S = 16π m²",
        "S = 20π m²"
      ],
      "explain": "\n            - Diện tích hình vành khuyên được tính bằng công thức S = π(R² - r²), trong đó R là bán kính của đường tròn ngoài và r là bán kính của đường tròn trong.\n            - Ở đây, R = 6m và r = 2m, do đó diện tích là S = π(6² - 2²) = π(36 - 4) = 32π m².\n        "
    },
    {
      "question": "\n            Tính diện tích hình vành khuyên nằm giữa hai đường tròn đồng tâm có bán kính là 7m và 9m.\n        ",
      "answers": [
        "S = 32π m²",
        "S = 40π m²",
        "S = 56π m²",
        "S = 18π m²"
      ],
      "explain": "\n            - Diện tích hình vành khuyên được tính bằng công thức S = π(R² - r²), trong đó R là bán kính của đường tròn ngoài và r là bán kính của đường tròn trong.\n            - Ở đây, R = 9m và r = 7m, do đó diện tích là S = π(9² - 7²) = π(81 - 49) = 32π m².\n        "
    },
    {
      "question": "\n            Cho hai đường tròn đồng tâm có bán kính lần lượt là 5m và 12m. Hãy tính diện tích hình vành khuyên giữa hai đường tròn này.\n        ",
      "answers": [
        "S = 119π m²",
        "S = 85π m²",
        "S = 60π m²",
        "S = 170π m²"
      ],
      "explain": "\n            - Diện tích hình vành khuyên được tính bằng công thức S = π(R² - r²), trong đó R là bán kính của đường tròn ngoài và r là bán kính của đường tròn trong.\n            - Ở đây, R = 12m và r = 5m, do đó diện tích là S = π(12² - 5²) = π(144 - 25) = 119π m².\n        "
    }
  ],
  "15-4": [
    {
      "question": "\n            Tính diện tích hình vành khuyên nằm giữa hai đường tròn đồng tâm có bán kính là 10m và 14m.\n        ",
      "answers": [
        "S = 96π m²",
        "S = 56π m²",
        "S = 72π m²",
        "S = 50π m²"
      ],
      "explain": "\n            - Diện tích hình vành khuyên được tính bằng công thức S = π(R² - r²), trong đó R là bán kính của đường tròn ngoài và r là bán kính của đường tròn trong.\n            - Ở đây, R = 14m và r = 10m, do đó diện tích là S = π(14² - 10²) = π(196 - 100) = 96π m².\n        "
    },
    {
      "question": "\n            Cho đường tròn đồng tâm với bán kính 3m và 7m. Hãy tính diện tích của hình vành khuyên này.\n        ",
      "answers": [
        "S = 40π m²",
        "S = 48π m²",
        "S = 56π m²",
        "S = 60π m²"
      ],
      "explain": "\n            - Diện tích hình vành khuyên được tính bằng công thức S = π(R² - r²), trong đó R là bán kính của đường tròn ngoài và r là bán kính của đường tròn trong.\n            - Ở đây, R = 7m và r = 3m, do đó diện tích là S = π(7² - 3²) = π(49 - 9) = 40π m².\n        "
    },
    {
      "question": "\n            Tính diện tích hình vành khuyên nằm giữa hai đường tròn đồng tâm có bán kính là 4m và 10m.\n        ",
      "answers": [
        "S = 84π m²",
        "S = 72π m²",
        "S = 56π m²",
        "S = 36π m²"
      ],
      "explain": "\n            - Diện tích hình vành khuyên được tính bằng công thức S = π(R² - r²), trong đó R là bán kính của đường tròn ngoài và r là bán kính của đường tròn trong.\n            - Ở đây, R = 10m và r = 4m, do đó diện tích là S = π(10² - 4²) = π(100 - 16) = 84π m².\n        "
    },
    {
      "question": "\n            Cho hai đường tròn đồng tâm có bán kính là 6m và 9m. Hãy tính diện tích hình vành khuyên.\n        ",
      "answers": [
        "S = 45π m²",
        "S = 60π m²",
        "S = 72π m²",
        "S = 55π m²"
      ],
      "explain": "\n            - Diện tích hình vành khuyên được tính bằng công thức S = π(R² - r²), trong đó R là bán kính của đường tròn ngoài và r là bán kính của đường tròn trong.\n            - Ở đây, R = 9m và r = 6m, do đó diện tích là S = π(9² - 6²) = π(81 - 36) = 45π m².\n        "
    }
  ],
  "16-1": [
    {
      "question": "\n            Cho đường thẳng a và điểm O cách a một khoảng bằng 6 cm. Không vẽ hình, hãy dự đoán xem mỗi đường tròn (O; 5cm) sau cắt, tiếp xúc hay không cắt đường thẳng a. Tại sao?\n        ",
      "answers": [
        "Cắt",
        "Tiếp Xúc",
        "Không cắt"
      ],
      "explain": "\n            - Khoảng cách từ điểm O đến đường thẳng a là 6cm. Bán kính của đường tròn là 5cm. Vì khoảng cách này lớn hơn bán kính, nên đường tròn không cắt đường thẳng a.\n        "
    },
    {
      "question": "\n            Cho đường thẳng a và điểm O cách a một khoảng bằng 7 cm. Không vẽ hình, hãy dự đoán xem mỗi đường tròn (O; 7cm) sau cắt, tiếp xúc hay không cắt đường thẳng a. Tại sao?\n        ",
      "answers": [
        "Tiếp Xúc",
        "Cắt",
        "Không cắt"
      ],
      "explain": "\n            - Khoảng cách từ điểm O đến đường thẳng a là 7cm, đúng bằng bán kính của đường tròn. Do đó, đường tròn sẽ tiếp xúc với đường thẳng a tại một điểm.\n        "
    },
    {
      "question": "\n            Cho đường thẳng a và điểm O cách a một khoảng bằng 8 cm. Không vẽ hình, hãy dự đoán xem mỗi đường tròn (O; 10cm) sau cắt, tiếp xúc hay không cắt đường thẳng a. Tại sao?\n        ",
      "answers": [
        "Cắt",
        "Tiếp Xúc",
        "Không cắt"
      ],
      "explain": "\n            - Khoảng cách từ điểm O đến đường thẳng a là 8cm. Bán kính của đường tròn là 10cm. Vì khoảng cách này nhỏ hơn bán kính, đường tròn sẽ cắt đường thẳng a tại hai điểm.\n        "
    }
  ],
  "16-2": [
    {
      "question": "\n            Cho 2 tiếp tuyến PA và PB của đường tròn (O; R) (A và B là tiếp điểm). Tính PA và PB, biết R = 3cm và PO = 5cm.\n        ",
      "answers": [
        "PA = PB = 4cm",
        "PA = PB = 3cm",
        "PA = PB = 6cm",
        "PA = PB = 5cm"
      ],
      "explain": "\n            - Khi biết R = 3cm và PO = 5cm, ta sử dụng định lý tiếp tuyến để tính chiều dài PA (hoặc PB). Theo định lý tiếp tuyến, PA^2 = PO^2 - R^2. Thay số vào, ta có PA = √(5² - 3²) = √(25 - 9) = √16 = 4cm. Vậy PA = PB = 4cm.\n        "
    },
    {
      "question": "\n            Cho 2 tiếp tuyến PA và PB của đường tròn (O; R) (A và B là tiếp điểm). Tính PA và PB, biết R = 4cm và PO = 6cm.\n        ",
      "answers": [
        "PA = PB ≈ 4,5 cm",
        "PA = PB = 5 cm",
        "PA = PB = 2,5 cm",
        "PA = PB = 6 cm"
      ],
      "explain": "\n            - Khi biết R = 4cm và PO = 6cm, ta sử dụng định lý tiếp tuyến để tính chiều dài PA (hoặc PB). Theo định lý tiếp tuyến, PA^2 = PO^2 - R^2. Thay số vào, ta có PA = √(6² - 4²) = √(36 - 16) = √20 ≈ 4.47cm. Vậy PA ≈ PB ≈ 4.5cm.\n        "
    }
  ],
  "16-3": [
    {
      "question": "\n            Cho 2 tiếp tuyến PA và PB của đường tròn (O; R) (A và B là tiếp điểm). Tính PA và PB, biết R = 5cm và PO = 7cm.\n        ",
      "answers": [
        "PA = PB ≈ 4,9 cm",
        "PA = PB = 6 cm",
        "PA = PB = 3 cm",
        "PA = PB = 5,5 cm"
      ],
      "explain": "\n            - Khi biết R = 5cm và PO = 7cm, ta sử dụng định lý tiếp tuyến để tính chiều dài PA (hoặc PB). Theo định lý tiếp tuyến, PA^2 = PO^2 - R^2. Thay số vào, ta có PA = √(7² - 5²) = √(49 - 25) = √24 ≈ 4.9cm. Vậy PA ≈ PB ≈ 5cm.\n        "
    },
    {
      "question": "\n            Cho 2 tiếp tuyến PA và PB của đường tròn (O; R) (A và B là tiếp điểm). Tính PA và PB, biết R = 6cm và PO = 10cm.\n        ",
      "answers": [
        "PA = PB = 8cm",
        "PA = PB = 7cm",
        "PA = PB = 6.5cm",
        "PA = PB = 9cm"
      ],
      "explain": "\n            - Khi biết R = 6cm và PO = 10cm, ta sử dụng định lý tiếp tuyến để tính chiều dài PA (hoặc PB). Theo định lý tiếp tuyến, PA^2 = PO^2 - R^2. Thay số vào, ta có PA = √(10² - 6²) = √(100 - 36) = √64 = 8cm. Vậy PA = PB = 8cm.\n        "
    },
    {
      "question": "\n            Cho 2 tiếp tuyến PA và PB của đường tròn (O; R) (A và B là tiếp điểm). Tính PA và PB, biết R = 2cm và PO = 5cm.\n        ",
      "answers": [
        "PA = PB ≈ 4,6 cm",
        "PA = PB = 3 cm",
        "PA = PB = 3,5 cm",
        "PA = PB = 2,5 cm"
      ],
      "explain": "\n            - Khi biết R = 2cm và PO = 5cm, ta sử dụng định lý tiếp tuyến để tính chiều dài PA (hoặc PB). Theo định lý tiếp tuyến, PA^2 = PO^2 - R^2. Thay số vào, ta có PA = √(5² - 2²) = √(25 - 4) = √21 ≈ 4.58cm. Vậy PA ≈ PB ≈ 4.6cm.\n        "
    },
    {
      "question": "Cho 2 tiếp tuyến PA và PB của đường tròn (O; R) (A và B là tiếp điểm). Tính gần đúng PA và PB đến hàng đơn vị, biết R = 3 cm và PO = 8 cm.",
      "answers": [
        "PA = PB = 7cm",
        "PA = PB = 6cm",
        "PA = PB = 5cm",
        "PA = PB = 4cm"
      ],
      "explain": "\n            - Khi biết R = 3cm và PO = 8cm, ta sử dụng định lý tiếp tuyến để tính chiều dài PA (hoặc PB). Theo định lý tiếp tuyến, PA^2 = PO^2 - R^2. Thay số vào, ta có PA = √(8² - 3²) = √(64 - 9) = √55 ≈ 7.42cm. Vậy PA ≈ PB ≈ 7cm.\n        "
    }
  ],
  "17-1": [
    {
      "question": "\n            Cho hai điểm O và O' sao cho OO' = 4 cm. Xác định vị trí tương đối của hai đường tròn (O; 3 cm) và (O'; 2 cm).\n        ",
      "answers": [
        "Giao nhau tại hai điểm",
        "Tiếp xúc ngoài",
        "Tiếp xúc trong",
        "Không giao nhau"
      ],
      "explain": "\n            - Khoảng cách giữa hai tâm OO' = 4 cm.\n            - Tổng bán kính: 3 + 2 = 5 cm (lớn hơn OO') nên hai đường tròn không tiếp xúc ngoài.\n            - Hiệu bán kính: |3 - 2| = 1 cm (nhỏ hơn OO') nên không tiếp xúc trong.\n            - Vậy hai đường tròn giao nhau tại hai điểm.\n        "
    },
    {
      "question": "\n            Cho hai điểm O và O' sao cho OO' = 7 cm. Xác định vị trí tương đối của hai đường tròn (O; 4 cm) và (O'; 2 cm).\n        ",
      "answers": [
        "Không giao nhau",
        "Tiếp xúc ngoài",
        "Giao nhau tại hai điểm",
        "Tiếp xúc trong"
      ],
      "explain": "\n            - Khoảng cách giữa hai tâm OO' = 7 cm.\n            - Tổng bán kính: 4 + 2 = 6 cm (nhỏ hơn OO') nên hai đường tròn không giao nhau.\n            - Vậy vị trí tương đối là không giao nhau.\n        "
    },
    {
      "question": "\n            Cho hai điểm O và O' sao cho OO' = 5 cm. Xác định vị trí tương đối của hai đường tròn (O; 3 cm) và (O'; 2 cm).\n        ",
      "answers": [
        "Tiếp xúc ngoài",
        "Không giao nhau",
        "Giao nhau tại hai điểm",
        "Tiếp xúc trong"
      ],
      "explain": "\n            - Khoảng cách giữa hai tâm OO' = 5 cm.\n            - Tổng bán kính: 3 + 2 = 5 cm (bằng OO') nên hai đường tròn tiếp xúc ngoài.\n            - Vậy vị trí tương đối là tiếp xúc ngoài.\n        "
    }
  ],
  "17-2": [
    {
      "question": "\n            Cho hai đường tròn (O; 4 cm) và (O'; 2 cm) có OO' = 6 cm. Hỏi vị trí tương đối của hai đường tròn này.\n        ",
      "answers": [
        "Tiếp xúc ngoài",
        "Không giao nhau",
        "Giao nhau tại hai điểm",
        "Tiếp xúc trong"
      ],
      "explain": "\n            - Khoảng cách giữa hai tâm OO' = 6 cm.\n            - Tổng bán kính: 4 + 2 = 6 cm (bằng OO') nên hai đường tròn tiếp xúc ngoài.\n            - Vị trí tương đối của hai đường tròn là tiếp xúc ngoài.\n        "
    },
    {
      "question": "Cho hai đường tròn (O; 6 cm) và (O'; 4 cm) tiếp xúc trong với nhau. Tính khoảng cách OO' giữa hai tâm.",
      "answers": [
        "2 cm",
        "10 cm",
        "12 cm",
        "6 cm"
      ],
      "explain": "\n            - Khi hai đường tròn tiếp xúc trong, khoảng cách giữa hai tâm OO' = |R - r| = |6 - 4| = 2 cm.\n            - Do đó, khoảng cách giữa hai tâm là 2 cm.\n        "
    },
    {
      "question": "\n            Tính độ dài cung 60° của một đường tròn bán kính R = 10 cm.\n        ",
      "answers": [
        "10π/3 cm",
        "10π cm",
        "20π/3 cm",
        "5π/3 cm"
      ],
      "explain": "\n            - Độ dài cung l được tính bằng công thức l = (n/360) × 2πR.\n            - Thay n = 60° và R = 10 cm, ta có l = (60/360) × 2π × 10 = (1/6) × 20π = 10π/3 cm.\n            - Độ dài cung là 10π/3 cm.\n        "
    },
    {
      "question": "\n            Một đường tròn có chu vi 31.4 cm. Tính bán kính R của đường tròn này.\n        ",
      "answers": [
        "5 cm",
        "10 cm",
        "7 cm",
        "6 cm"
      ],
      "explain": "\n            - Công thức tính chu vi đường tròn: C = 2πR.\n            - Thay C = 31.4 cm, ta có 2πR = 31.4.\n            - Giải phương trình: R = 31.4 / (2π) ≈ 5 cm.\n            - Bán kính R của đường tròn là 5 cm.\n        "
    },
    {
      "question": "\n            Cho một hình vành khuyên được tạo bởi hai đường tròn đồng tâm có bán kính lần lượt là 7 cm và 5 cm. Tính diện tích hình vành khuyên.\n        ",
      "answers": [
        "24π cm²",
        "12π cm²",
        "36π cm²",
        "48π cm²"
      ],
      "explain": "\n            - Diện tích hình vành khuyên được tính bằng công thức: S = π(R² - r²).\n            - Thay R = 7 cm và r = 5 cm, ta có S = π(7² - 5²) = π(49 - 25) = 24π cm².\n            - Diện tích hình vành khuyên là 24π cm².\n        "
    }
  ],
  "18-1": [
    {
      "question": "Quan sát đồ thị Parabol (P): y = ax² đi qua điểm được đánh dấu trên lưới tọa độ như hình vẽ bên. Hệ số a bằng:",
      "answers": [
        "1",
        "2",
        "4",
        "−1"
      ],
      "explain": "Từ hình vẽ: (P) đi qua điểm (2; 4) ⇒ 4 = a·2² ⇒ a = 1.",
      "figure": {
        "type": "parabola_line_grid",
        "params": {
          "a": 1,
          "ptX": 2,
          "tag": "Đọc tọa độ điểm thuộc Parabol (P)"
        }
      }
    },
    {
      "question": "\n            Một vật rơi tự do và quãng đường chuyển động s được tính bằng công thức s = 4,9t². Nếu thời gian rơi t = 3 giây, tính quãng đường s mà vật đã rơi được.\n        ",
      "answers": [
        "44,1 m",
        "19,6 m",
        "73,5 m",
        "29,4 m"
      ],
      "explain": "\n            - Công thức quãng đường: s = 4,9t².\n            - Thay t = 3 vào, ta có s = 4,9 × 3² = 4,9 × 9 = 44,1 m.\n            - Vậy quãng đường s mà vật đã rơi được là 44,1 m.\n        "
    },
    {
      "question": "\n            Một vật rơi tự do và quãng đường chuyển động s được tính bằng công thức s = 4,9t². Tìm giá trị thời gian t khi quãng đường s = 29,4 m.\n        ",
      "answers": [
        "2,45 giây",
        "2 giây",
        "3 giây",
        "4 giây"
      ],
      "explain": "\n            - Công thức quãng đường: s = 4,9t².\n            - Với s = 29,4, ta có 29,4 = 4,9t².\n            - Giải phương trình: t² = 29,4 / 4,9 = 6 ⟹ t ≈ 2,45 giây.\n            - Vậy thời gian t là 2,45 giây.\n        "
    },
    {
      "question": "\n            Một chiếc xe đạp chuyển động đều trên đường dốc. Quãng đường y (mét) mà xe đã đi được sau thời gian t (giây) tuân theo công thức y = 3t². Hỏi quãng đường mà xe đã đi được sau 4 giây là bao nhiêu?\n        ",
      "answers": [
        "48 m",
        "12 m",
        "36 m",
        "24 m"
      ],
      "explain": "\n            - Công thức quãng đường: y = 3t².\n            - Thay t = 4 vào, ta có y = 3 × 4² = 3 × 16 = 48 m.\n            - Vậy quãng đường mà xe đã đi được là 48 m.\n        "
    }
  ],
  "18-2": [
    {
      "question": "\n            Cho hình lăng trụ đứng có đáy là hình vuông cạnh a (cm) và chiều cao 10 cm. Tính giá trị của V khi a = 3 cm.\n        ",
      "answers": [
        "V = 90 cm³",
        "V = 45 cm³",
        "V = 30 cm³",
        "V = 60 cm³"
      ],
      "explain": "\n            - Công thức tính thể tích lăng trụ: V = diện tích đáy × chiều cao.  \n            - Diện tích đáy là hình vuông cạnh a, nên diện tích đáy = a².  \n            - Thay chiều cao = 10 cm, ta có V = a² × 10.  \n            - Với a = 3 cm, ta có V = 3² × 10 = 9 × 10 = 90 cm³.\n        "
    },
    {
      "question": "\n            Cho hình lăng trụ đứng có đáy là hình vuông cạnh a (cm) và chiều cao 10 cm.  \n            Nếu cạnh đáy tăng gấp đôi, hỏi thể tích của hình lăng trụ thay đổi bao nhiêu lần so với ban đầu?\n        ",
      "answers": [
        "Tăng 4 lần",
        "Tăng 2 lần",
        "Tăng 8 lần",
        "Không thay đổi"
      ],
      "explain": "\n            - Công thức tính thể tích lăng trụ: V = a² × 10.  \n            - Khi cạnh đáy a tăng gấp đôi, diện tích đáy sẽ tăng gấp 4 lần vì diện tích = a².  \n            - Do đó, thể tích cũng tăng gấp 4 lần.\n        "
    }
  ],
  "19-1": [
    {
      "question": "\n            Trong các phương trình sau, phương trình nào là phương trình bậc hai ẩn x?  \n            a) x² + 5x - 6 = 0  \n            b) x + 4 = 0  \n            c) 3x² - 2x + 1 = 0  \n            d) x³ - x² + 2 = 0\n        ",
      "answers": [
        "a và c",
        "b và c",
        "a và d",
        "c và d"
      ],
      "explain": "\n            - Phương trình bậc hai có dạng tổng quát ax² + bx + c = 0 (a ≠ 0).  \n            - Trong các phương trình đã cho:  \n              + a) x² + 5x - 6 = 0 là phương trình bậc hai (a = 1).  \n              + c) 3x² - 2x + 1 = 0 là phương trình bậc hai (a = 3).  \n              + b) x + 4 = 0 là phương trình bậc nhất.  \n              + d) x³ - x² + 2 = 0 là phương trình bậc ba.  \n            - Vậy đáp án đúng là a và c.\n        "
    },
    {
      "question": "\n            Trong các phương trình sau, phương trình nào là phương trình bậc hai ẩn x?  \n            a) 2x² + 3x + 1 = 0  \n            b) x³ - x² + x - 1 = 0  \n            c) x² - 5 = 0  \n            d) x + 2 = 0\n        ",
      "answers": [
        "a và c",
        "b và d",
        "a và b",
        "c và d"
      ],
      "explain": "\n            - Phương trình bậc hai có dạng tổng quát ax² + bx + c = 0 (a ≠ 0).  \n            - Trong các phương trình đã cho:  \n              + a) 2x² + 3x + 1 = 0 là phương trình bậc hai (a = 2).  \n              + c) x² - 5 = 0 là phương trình bậc hai (a = 1, b = 0).  \n              + b) x³ - x² + x - 1 = 0 là phương trình bậc ba.  \n              + d) x + 2 = 0 là phương trình bậc nhất.  \n            - Vậy đáp án đúng là a và c.\n        "
    },
    {
      "question": "\n            Trong các phương trình sau, phương trình nào là phương trình bậc hai ẩn x?  \n            a) x² - 4x + 4 = 0  \n            b) 4x + 2 = 0  \n            c) x² + 1 = 0  \n            d) x³ + 2x - 5 = 0\n        ",
      "answers": [
        "a và c",
        "b và d",
        "a và b",
        "c và d"
      ],
      "explain": "\n            - Phương trình bậc hai có dạng tổng quát ax² + bx + c = 0 (a ≠ 0).  \n            - Trong các phương trình đã cho:  \n              + a) x² - 4x + 4 = 0 là phương trình bậc hai (a = 1).  \n              + c) x² + 1 = 0 là phương trình bậc hai (a = 1, b = 0).  \n              + b) 4x + 2 = 0 là phương trình bậc nhất.  \n              + d) x³ + 2x - 5 = 0 là phương trình bậc ba.  \n            - Vậy đáp án đúng là a và c.\n        "
    }
  ],
  "19-2": [
    {
      "question": "\n            Giải phương trình:  \n            2x² + 6x = 0\n        ",
      "answers": [
        "x = 0 hoặc x = -3",
        "x = 0 hoặc x = 3",
        "x = -3",
        "x = 3"
      ],
      "explain": "\n            - Phương trình 2x² + 6x = 0.  \n            - Đặt nhân tử chung: 2x(x + 3) = 0.  \n            - Khi 2x = 0 thì x = 0.  \n            - Khi x + 3 = 0 thì x = -3.  \n            - Vậy nghiệm của phương trình là x = 0 hoặc x = -3.\n        "
    },
    {
      "question": "\n            Giải phương trình:  \n            x² - 5x = 0\n        ",
      "answers": [
        "x = 0 hoặc x = 5",
        "x = 0 hoặc x = -5",
        "x = 5",
        "x = -5"
      ],
      "explain": "\n            - Phương trình x² - 5x = 0.  \n            - Đặt nhân tử chung: x(x - 5) = 0.  \n            - Khi x = 0 hoặc x - 5 = 0 thì x = 5.  \n            - Vậy nghiệm của phương trình là x = 0 hoặc x = 5.\n        "
    },
    {
      "question": "\n            Giải phương trình:  \n            3x² + 9x = 0\n        ",
      "answers": [
        "x = 0 hoặc x = -3",
        "x = 0 hoặc x = 3",
        "x = -3",
        "x = 3"
      ],
      "explain": "\n            - Phương trình 3x² + 9x = 0.  \n            - Đặt nhân tử chung: 3x(x + 3) = 0.  \n            - Khi 3x = 0 thì x = 0.  \n            - Khi x + 3 = 0 thì x = -3.  \n            - Vậy nghiệm của phương trình là x = 0 hoặc x = -3.\n        "
    }
  ],
  "19-3": [
    {
      "question": "Giải phương trình bằng công thức nghiệm: 2x² − 3x + 1 = 0",
      "answers": [
        "x = 1 hoặc x = 0.5",
        "x = 2 hoặc x = 0.5",
        "x = 1 hoặc x = 4",
        "Vô nghiệm"
      ],
      "explain": "Ta có Δ = (−3)² − 4·2·1 = 1 > 0 ⇒ √Δ = 1. Phương trình có hai nghiệm: x₁ = (3 + 1)/4 = 1 và x₂ = (3 − 1)/4 = 0,5."
    },
    {
      "question": "\n            Giải phương trình bằng công thức nghiệm:  \n            x² - 4x + 4 = 0\n        ",
      "answers": [
        "x = 2 (nghiệm kép)",
        "x = 4 hoặc x = -1",
        "x = 0 hoặc x = 2",
        "Vô nghiệm"
      ],
      "explain": "Ta có Δ = (−4)² − 4·1·4 = 0. Phương trình có nghiệm kép: x₁ = x₂ = 4/2 = 2."
    },
    {
      "question": "\n            Giải phương trình bằng công thức nghiệm:  \n            x² - 2x - 3 = 0\n        ",
      "answers": [
        "x = 3 hoặc x = -1",
        "x = 3 hoặc x = 1",
        "x = 1 hoặc x = -3",
        "Vô nghiệm"
      ],
      "explain": "Ta có Δ = (−2)² − 4·1·(−3) = 16 > 0 ⇒ √Δ = 4. Hai nghiệm là x₁ = (2 + 4)/2 = 3 và x₂ = (2 − 4)/2 = −1."
    }
  ],
  "19-4": [
    {
      "question": "\n            Giải phương trình bằng công thức nghiệm:  \n            3x² - 7x + 2 = 0\n        ",
      "answers": [
        "x = 2 hoặc x = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>",
        "x = 3 hoặc x = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>",
        "x = 1 hoặc x = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>",
        "Vô nghiệm"
      ],
      "explain": "Ta có Δ = (−7)² − 4·3·2 = 25 > 0 ⇒ √Δ = 5. Hai nghiệm là x₁ = (7 + 5)/6 = 2 và x₂ = (7 − 5)/6 = 1/3."
    },
    {
      "question": "\n            Giải phương trình bằng công thức nghiệm:  \n            x² - 6x + 9 = 0\n        ",
      "answers": [
        "x = 3 (nghiệm kép)",
        "x = -3 hoặc x = 3",
        "x = 0 hoặc x = 3",
        "Vô nghiệm"
      ],
      "explain": "Ta có Δ = (−6)² − 4·1·9 = 0. Phương trình có nghiệm kép x₁ = x₂ = 6/2 = 3."
    },
    {
      "question": "\n            Giải phương trình bằng công thức nghiệm:  \n            2x² + 4x + 2 = 0\n        ",
      "answers": [
        "x = -1 (nghiệm kép)",
        "x = -1 hoặc x = 1",
        "x = 0 hoặc x = -2",
        "Vô nghiệm"
      ],
      "explain": "Ta có Δ = 4² − 4·2·2 = 0. Phương trình có nghiệm kép x₁ = x₂ = −4/4 = −1."
    },
    {
      "question": "\n            Giải phương trình bằng công thức nghiệm:  \n            x² - 5x + 6 = 0\n        ",
      "answers": [
        "x = 3 hoặc x = 2",
        "x = -3 hoặc x = 2",
        "x = 0 hoặc x = 2",
        "Vô nghiệm"
      ],
      "explain": "Ta có Δ = (−5)² − 4·1·6 = 1 > 0 ⇒ √Δ = 1. Hai nghiệm là x₁ = (5 + 1)/2 = 3 và x₂ = (5 − 1)/2 = 2."
    }
  ],
  "19-5": [
    {
      "question": "\n            Giải phương trình bằng công thức nghiệm:  \n            x² - 3x - 4 = 0\n        ",
      "answers": [
        "x = 4 hoặc x = -1",
        "x = 1 hoặc x = -4",
        "x = 2 hoặc x = -2",
        "Vô nghiệm"
      ],
      "explain": "Ta có Δ = (−3)² − 4·1·(−4) = 25 > 0 ⇒ √Δ = 5. Hai nghiệm là x₁ = (3 + 5)/2 = 4 và x₂ = (3 − 5)/2 = −1."
    },
    {
      "question": "\n            Giải phương trình bằng công thức nghiệm:  \n            2x² - 8x = 0\n        ",
      "answers": [
        "x = 0 hoặc x = 4",
        "x = 0 hoặc x = -4",
        "x = -2 hoặc x = 2",
        "Vô nghiệm"
      ],
      "explain": "Ta có Δ = (−8)² − 4·2·0 = 64 ⇒ √Δ = 8. Hai nghiệm là x₁ = (8 + 8)/4 = 4 và x₂ = (8 − 8)/4 = 0."
    },
    {
      "question": "\n            Giải phương trình bằng công thức nghiệm:  \n            x² - 7x + 12 = 0\n        ",
      "answers": [
        "x = 4 hoặc x = 3",
        "x = -3 hoặc x = 4",
        "x = 1 hoặc x = 12",
        "Vô nghiệm"
      ],
      "explain": "Ta có Δ = (−7)² − 4·1·12 = 1 ⇒ √Δ = 1. Hai nghiệm là x₁ = (7 + 1)/2 = 4 và x₂ = (7 − 1)/2 = 3."
    },
    {
      "question": "\n            Giải phương trình bằng công thức nghiệm:  \n            x² + 5x + 6 = 0\n        ",
      "answers": [
        "x = -2 hoặc x = -3",
        "x = 2 hoặc x = -3",
        "x = -3 hoặc x = 1",
        "Vô nghiệm"
      ],
      "explain": "Ta có Δ = 5² − 4·1·6 = 1 ⇒ √Δ = 1. Hai nghiệm là x₁ = (−5 + 1)/2 = −2 và x₂ = (−5 − 1)/2 = −3."
    },
    {
      "question": "\n            Giải phương trình bằng công thức nghiệm:  \n            x² + 3x - 10 = 0\n        ",
      "answers": [
        "x = 2 hoặc x = −5",
        "x = −2 hoặc x = 5",
        "x = 1 hoặc x = −10",
        "Vô nghiệm"
      ],
      "explain": "Ta có Δ = 3² − 4·1·(−10) = 49 > 0 ⇒ √Δ = 7. Hai nghiệm là x₁ = (−3 + 7)/2 = 2 và x₂ = (−3 − 7)/2 = −5."
    }
  ],
  "20-1": [
    {
      "question": "\n            Không giải phương trình, hãy tính biệt thức ∆ để kiểm tra điều kiện có nghiệm, rồi tính tổng và tích các nghiệm của phương trình sau:  \n            2x² - 7x + 3 = 0\n        ",
      "answers": [
        "Tổng = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">7</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>, Tích = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">3</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>",
        "Tổng = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">7</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>, Tích = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">2</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>",
        "Tổng = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">7</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>, Tích = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">2</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>",
        "Tổng = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">7</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>, Tích = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">1</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>"
      ],
      "explain": "Ta có Δ = (−7)² − 4·2·3 = 25 > 0 nên phương trình có hai nghiệm phân biệt. Theo định lí Viète: x₁ + x₂ = 7/2 và x₁x₂ = 3/2."
    },
    {
      "question": "Không giải phương trình, hãy tính biệt thức Δ để kiểm tra điều kiện có nghiệm, rồi tính tổng và tích các nghiệm của phương trình sau: 3x² − 5x + 2 = 0",
      "answers": [
        "Tổng = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">5</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>, Tích = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">2</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>",
        "Tổng = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">5</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>, Tích = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">6</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>",
        "Tổng = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">5</mi><mi style=\"font-weight: 600;\">3</mi></mfrac></math>, Tích = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">3</mi><mi style=\"font-weight: 600;\">6</mi></mfrac></math>",
        "Tổng = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">5</mi><mi style=\"font-weight: 600;\">6</mi></mfrac></math>, Tích = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">3</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>"
      ],
      "explain": "Ta có Δ = (−5)² − 4·3·2 = 1 > 0 nên phương trình có hai nghiệm phân biệt. Theo định lí Viète: x₁ + x₂ = 5/3 và x₁x₂ = 2/3."
    },
    {
      "question": "\n            Không giải phương trình, hãy tính biệt thức ∆ để kiểm tra điều kiện có nghiệm, rồi tính tổng và tích các nghiệm của phương trình sau:  \n            x² + 4x - 5 = 0\n        ",
      "answers": [
        "Tổng = −4, Tích = −5",
        "Tổng = −4, Tích = 5",
        "Tổng = 4, Tích = −5",
        "Tổng = 4, Tích = 5"
      ],
      "explain": "Ta có Δ = 4² − 4·1·(−5) = 36 > 0 nên phương trình có hai nghiệm phân biệt. Theo định lí Viète: x₁ + x₂ = −4 và x₁x₂ = −5."
    }
  ],
  "20-2": [
    {
      "question": "\n            Cho phương trình 2x² - 7x + 5 = 0 và x1 = 1 là một nghiệm của phương trình. \n            Dùng định lý Viète để tìm nghiệm còn lại x2 của phương trình.\n        ",
      "answers": [
        "x₂ = 2,5",
        "x₂ = −2,5",
        "x₂ = 5",
        "x₂ = −5"
      ],
      "explain": "Theo định lí Viète cho phương trình 2x² − 7x + 5 = 0: x₁ + x₂ = 7/2 = 3,5. Với x₁ = 1 ⇒ x₂ = 3,5 − 1 = 2,5."
    },
    {
      "question": "Cho phương trình 3x² − 12x − 15 = 0 và x₁ = −1 là một nghiệm của phương trình. Dùng định lí Viète để tìm nghiệm còn lại x₂:",
      "answers": [
        "x₂ = 5",
        "x₂ = −5",
        "x₂ = 4",
        "x₂ = −4"
      ],
      "explain": "Theo định lí Viète: x₁ + x₂ = −(−12)/3 = 4. Vì x₁ = −1 nên x₂ = 4 − (−1) = 5 (kiểm tra tích: (−1)·5 = −5 = −15/3, đúng)."
    },
    {
      "question": "\n            Cho phương trình x² - 5x + 6 = 0 và x1 = 2 là một nghiệm của phương trình. \n            Dùng định lý Viète để tìm nghiệm còn lại x2 của phương trình.\n        ",
      "answers": [
        "x2 = 3",
        "x2 = -3",
        "x2 = 1",
        "x2 = -1"
      ],
      "explain": "\n            Áp dụng định lý Viète cho phương trình x² - 5x + 6 = 0, ta có:\n            - Tổng của các nghiệm: x1 + x2 = 5\n            - Tích của các nghiệm: x1 * x2 = 6\n            Biết x1 = 2, ta có:\n            - Tổng: 2 + x2 = 5, suy ra x2 = 5 - 2 = 3.\n        "
    }
  ],
  "20-3": [
    {
      "question": "\n            Tìm hai số biết tổng của chúng bằng 9, tích của chúng bằng 20.\n            Lời giải: Hai số cần tìm là hai nghiệm của phương trình x² - 9x + 20 = 0.\n        ",
      "answers": [
        "x = 4 và x = 5",
        "x = 2 và x = 7",
        "x = -4 và x = -5",
        "x = 1 và x = 8"
      ],
      "explain": "\n            Đặt hai số cần tìm là x1 và x2.\n            Áp dụng định lý Viète: x1 + x2 = 9 và x1 * x2 = 20.\n            Phương trình tương ứng là x² - 9x + 20 = 0, từ đó ta tìm được hai nghiệm là x = 4 và x = 5.\n        "
    },
    {
      "question": "\n            Tìm hai số biết tổng của chúng bằng –5, tích của chúng bằng 6.\n            Lời giải: Hai số cần tìm là hai nghiệm của phương trình x² + 5x + 6 = 0.\n        ",
      "answers": [
        "x = -2 và x = -3",
        "x = -1 và x = -6",
        "x = 2 và x = 3",
        "x = 1 và x = 5"
      ],
      "explain": "\n            Đặt hai số cần tìm là x1 và x2.\n            Áp dụng định lý Viète: x1 + x2 = -5 và x1 * x2 = 6.\n            Phương trình tương ứng là x² + 5x + 6 = 0, từ đó ta tìm được hai nghiệm là x = -2 và x = -3.\n        "
    },
    {
      "question": "\n            Tìm hai số biết tổng của chúng bằng 13, tích của chúng bằng 36.\n            Lời giải: Hai số cần tìm là hai nghiệm của phương trình x² - 13x + 36 = 0.\n        ",
      "answers": [
        "x = 4 và x = 9",
        "x = 3 và x = 12",
        "x = -4 và x = -9",
        "x = 6 và x = 6"
      ],
      "explain": "\n            Đặt hai số cần tìm là x1 và x2.\n            Áp dụng định lý Viète: x1 + x2 = 13 và x1 * x2 = 36.\n            Phương trình tương ứng là x² - 13x + 36 = 0, từ đó ta tìm được hai nghiệm là x = 4 và x = 9.\n        "
    }
  ],
  "20-4": [
    {
      "question": "\n            Tìm hai số biết tổng của chúng bằng –8, tích của chúng bằng 15.\n            Lời giải: Hai số cần tìm là hai nghiệm của phương trình x² + 8x + 15 = 0.\n        ",
      "answers": [
        "x = -3 và x = -5",
        "x = -1 và x = -15",
        "x = 3 và x = -5",
        "x = 1 và x = -15"
      ],
      "explain": "\n            Đặt hai số cần tìm là x1 và x2.\n            Áp dụng định lý Viète: x1 + x2 = -8 và x1 * x2 = 15.\n            Phương trình tương ứng là x² + 8x + 15 = 0, từ đó ta tìm được hai nghiệm là x = -3 và x = -5.\n        "
    },
    {
      "question": "\n            Tìm hai số biết tổng của chúng bằng 7, tích của chúng bằng 12.\n            Lời giải: Hai số cần tìm là hai nghiệm của phương trình x² - 7x + 12 = 0.\n        ",
      "answers": [
        "x = 3 và x = 4",
        "x = -3 và x = -4",
        "x = 1 và x = 12",
        "x = -1 và x = -12"
      ],
      "explain": "\n            Đặt hai số cần tìm là x1 và x2.\n            Áp dụng định lý Viète: x1 + x2 = 7 và x1 * x2 = 12.\n            Phương trình tương ứng là x² - 7x + 12 = 0, từ đó ta tìm được hai nghiệm là x = 3 và x = 4.\n        "
    },
    {
      "question": "\n            Tìm hai số biết tổng của chúng bằng –3, tích của chúng bằng –10.\n            Lời giải: Hai số cần tìm là hai nghiệm của phương trình x² + 3x - 10 = 0.\n        ",
      "answers": [
        "x = -5 và x = 2",
        "x = 5 và x = -2",
        "x = 4 và x = -3",
        "x = -4 và x = 3"
      ],
      "explain": "\n            Đặt hai số cần tìm là x1 và x2.\n            Áp dụng định lý Viète: x1 + x2 = -3 và x1 * x2 = -10.\n            Phương trình tương ứng là x² + 3x - 10 = 0, từ đó ta tìm được hai nghiệm là x = -5 và x = 2.\n        "
    },
    {
      "question": "\n            Tìm hai số biết tổng của chúng bằng 10, tích của chúng bằng 21.\n            Lời giải: Hai số cần tìm là hai nghiệm của phương trình x² - 10x + 21 = 0.\n        ",
      "answers": [
        "x = 3 và x = 7",
        "x = 4 và x = 6",
        "x = 1 và x = 20",
        "x = -1 và x = -20"
      ],
      "explain": "\n            Đặt hai số cần tìm là x1 và x2.\n            Áp dụng định lý Viète: x1 + x2 = 10 và x1 * x2 = 21.\n            Phương trình tương ứng là x² - 10x + 21 = 0, từ đó ta tìm được hai nghiệm là x = 3 và x = 7.\n        "
    }
  ],
  "21-1": [
    {
      "question": "\n            Một mảnh đất hình chữ nhật có diện tích 360 m². Nếu tăng chiều rộng 3 m và giảm chiều dài 4 m thì diện tích mảnh đất không đổi. Tìm các kích thước của mảnh đất đó.\n        ",
      "answers": [
        "Chiều dài = 24 m, chiều rộng = 15 m",
        "Chiều dài = 20 m, chiều rộng = 18 m",
        "Chiều dài = 30 m, chiều rộng = 12 m",
        "Chiều dài = 25 m, chiều rộng = 14 m"
      ],
      "explain": "\n            Gọi chiều dài của mảnh đất là x m và chiều rộng là y m. <br><br>\n            Diện tích của mảnh đất là xy = 360. <br><br>\n            Sau khi thay đổi, diện tích vẫn không đổi, ta có phương trình: (x - 4)(y + 3) = 360. <br><br>\n            \n            Mở rộng phương trình: <br><br>\n            (x - 4)(y + 3) = xy + 3x - 4y - 12 = 360. <br><br>\n            Thay xy = 360 vào phương trình, ta có: <br><br>\n            360 + 3x - 4y - 12 = 360 <br><br>\n            => 3x - 4y = 12. <br><br>\n    \n            Giờ ta có hệ phương trình: <br><br>\n            1. x * y = 360 <br><br>\n            2. 3x - 4y = 12 <br><br>\n            \n            Biến đổi phương trình thứ hai: <br><br>\n            y = (3x - 12) / 4. <br><br>\n            Thay vào phương trình đầu tiên: <br><br>\n            x * (3x - 12) / 4 = 360 <br><br>\n            => 3x² - 12x = 1440 <br><br>\n            => x² - 4x = 480 <br><br>\n            => x² - 4x - 480 = 0. <br><br>\n    \n            Giải phương trình bậc hai: <br><br>\n            x = (4 ± √(4² - 4 * 1 * (-480))) / 2 <br><br>\n            = (4 ± √(16 + 1920)) / 2 <br><br>\n            = (4 ± √1936) / 2 <br><br>\n            = (4 ± 44) / 2. <br><br>\n    \n            Ta có hai nghiệm: <br><br>\n            x = (4 + 44) / 2 = 24 m <br><br>\n            hoặc <br><br>\n            x = (4 - 44) / 2 = -20 m (loại vì chiều dài không thể âm). <br><br>\n    \n            Với x = 24 m, thay vào phương trình x * y = 360, ta có y = 15 m. <br><br>\n    \n            Vậy kích thước của mảnh đất là: chiều dài = 24 m và chiều rộng = 15 m. <br><br>\n        "
    }
  ],
  "21-2": [
    {
      "question": "\n            Một mảnh đất hình chữ nhật có diện tích 360 m². Nếu tăng chiều rộng 3 m và giảm chiều dài 4 m thì diện tích mảnh đất không đổi. Hãy lập phương trình bậc hai và giải bài toán để tìm chiều dài và chiều rộng ban đầu của mảnh đất.\n        ",
      "answers": [
        "Chiều dài = 24 m, Chiều rộng = 15 m",
        "Chiều dài = 20 m, Chiều rộng = 18 m",
        "Chiều dài = 30 m, Chiều rộng = 12 m",
        "Chiều dài = 25 m, Chiều rộng = 14 m"
      ],
      "explain": "Gọi chiều dài ban đầu là x (m, x > 4), chiều rộng là 360/x (m). Ta có (x − 4)(360/x + 3) = 360 ⇔ 3x − 1440/x − 12 = 0 ⇔ x² − 4x − 480 = 0 ⇒ x = 24 (nhận) hoặc x = −20 (loại). Suy ra chiều dài 24 m, chiều rộng 360/24 = 15 m."
    },
    {
      "question": "\n            Một người lái xe đi từ A đến B với quãng đường 120 km. Nếu tốc độ của anh ta giảm 10 km/h, thời gian đi từ A đến B sẽ tăng thêm 1 giờ. Hãy lập phương trình bậc hai để tính tốc độ ban đầu của người lái xe.\n        ",
      "answers": [
        "Tốc độ ban đầu = 40 km/h",
        "Tốc độ ban đầu = 50 km/h",
        "Tốc độ ban đầu = 60 km/h",
        "Tốc độ ban đầu = 30 km/h"
      ],
      "explain": "\n            Gọi tốc độ ban đầu của người lái xe là x km/h. <br><br>\n            Thời gian để đi từ A đến B với tốc độ x là: 120/x giờ. <br><br>\n            Nếu giảm tốc độ 10 km/h, thời gian sẽ tăng thêm 1 giờ, tức là thời gian sẽ là 120/(x - 10) giờ. <br><br>\n            Ta có phương trình: 120/(x - 10) - 120/x = 1. <br><br>\n            Giải phương trình để tìm x.\n        "
    },
    {
      "question": "Trong một bài kiểm tra, điểm số của các học sinh được tính theo công thức: điểm = (số câu trả lời đúng)² − 4. Nếu một học sinh có điểm số bằng 60, hãy tìm số câu trả lời đúng của học sinh đó.",
      "answers": [
        "Số câu trả lời đúng = 8",
        "Số câu trả lời đúng = 7",
        "Số câu trả lời đúng = 6",
        "Số câu trả lời đúng = 9"
      ],
      "explain": "Gọi số câu trả lời đúng là x (x ∈ ℕ). Ta có phương trình x² − 4 = 60 ⇔ x² = 64 ⇒ x = 8 (vì x ≥ 0). Vậy học sinh đó trả lời đúng 8 câu."
    }
  ],
  "22-1": [
    {
      "question": "Biểu đồ cột bên dưới thống kê kết quả học lực của học sinh một lớp. Tỉ lệ phần trăm học sinh đạt loại Tốt là:",
      "answers": [
        "30%",
        "25%",
        "40%",
        "15%"
      ],
      "explain": "Tổng số HS = 12 + 18 + 8 + 2 = 40. Số HS loại Tốt = 12 ⇒ (12/40)·100% = 30%.",
      "figure": {
        "type": "stat_bar_pie_chart",
        "params": {
          "labels": [
            "Tốt",
            "Khá",
            "Đạt",
            "Chưa đạt"
          ],
          "values": [
            12,
            18,
            8,
            2
          ],
          "tag": "Biểu đồ cột phân bố xếp loại"
        }
      }
    },
    {
      "question": "\n            Một nhóm học sinh đã khảo sát ý kiến về ý thức giữ gìn vệ sinh công cộng của các bạn trong trường với các mức đánh giá Tốt, Khá, Trung bình, Kém và thu được kết quả như sau:\n            Tốt, Trung bình, Tốt, Trung bình, Khá, Tốt, Khá, Tốt, Tốt, Khá, Trung bình, Kém, Khá, Tốt, Khá, Tốt, Trung bình, Khá, Tốt, Tốt, Tốt, Khá, Kém, Trung bình, Tốt, Khá, Tốt, Khá, Tốt, Khá, Khá.\n            Hãy xác định mức đánh giá nào chiếm ưu thế nhất từ bảng tần số.\n        ",
      "answers": [
        "Tốt",
        "Khá",
        "Trung bình",
        "Kém"
      ],
      "explain": "Đếm lần lượt trong 31 kết quả khảo sát: Tốt: 13 lần, Khá: 11 lần, Trung bình: 5 lần, Kém: 2 lần. Mức Tốt xuất hiện nhiều nhất nên chiếm ưu thế nhất."
    },
    {
      "question": "\n            Sau khi khảo sát về ý thức giữ gìn vệ sinh công cộng trong trường học, các mức đánh giá được ghi nhận là Tốt, Trung bình, Tốt, Trung bình, Khá, Tốt, Khá, Tốt, Tốt, Khá, Trung bình, Kém, Khá, Tốt, Khá, Tốt, Trung bình, Khá, Tốt, Tốt, Tốt, Khá, Kém, Trung bình, Tốt, Khá, Tốt, Khá, Tốt, Khá, Khá.\n            Dựa trên bảng tần số, mức đánh giá nào có tần suất thấp nhất?\n        ",
      "answers": [
        "Kém",
        "Trung bình",
        "Khá",
        "Tốt"
      ],
      "explain": "Đếm lần lượt trong 31 kết quả khảo sát: Tốt: 13 lần, Khá: 11 lần, Trung bình: 5 lần, Kém: 2 lần. Mức Kém xuất hiện ít nhất (2 lần)."
    }
  ],
  "23-1": [
    {
      "question": "\n            Quay 50 lần một tấm bìa hình tròn được chia thành ba hình quạt với các màu xanh, đỏ, vàng. Quan sát và ghi lại mũi tên chỉ vào hình quạt có màu nào khi tấm bìa dừng lại. Kết quả thu được như sau: <br><br>\n            Xanh: ||||| ||||| ||||| <br><br>\n            Đỏ: ||||| ||||| ||||| ||||| ||||| <br><br>\n            Vàng: ||||| ||||| <br><br>\n            Hãy ước lượng xác suất mũi tên chỉ vào hình quạt màu vàng.\n        ",
      "answers": [
        "0.2",
        "0.3",
        "0.1",
        "0.4"
      ],
      "explain": "\n            Để ước lượng xác suất, ta tính tần suất xuất hiện của màu vàng. <br><br>\n            Tổng số lần quay là 50. Số lần mũi tên chỉ vào màu vàng là 10 lần. <br><br>\n            Xác suất mũi tên chỉ vào màu vàng = Số lần chỉ vào màu vàng / Tổng số lần quay = 10 / 50 = 0.2. <br><br>\n        "
    },
    {
      "question": "\n            Quay 50 lần một tấm bìa hình tròn được chia thành ba hình quạt với các màu xanh, đỏ, vàng. Quan sát và ghi lại mũi tên chỉ vào hình quạt có màu nào khi tấm bìa dừng lại. Kết quả thu được như sau: <br><br>\n            Xanh: ||||| ||||| ||||| <br><br>\n            Đỏ: ||||| ||||| ||||| ||||| ||||| <br><br>\n            Vàng: ||||| ||||| <br><br>\n            Hãy ước lượng xác suất mũi tên chỉ vào hình quạt màu xanh.\n        ",
      "answers": [
        "0.3",
        "0.4",
        "0.5",
        "0.6"
      ],
      "explain": "\n            Để ước lượng xác suất, ta tính tần suất xuất hiện của màu xanh. <br><br>\n            Tổng số lần quay là 50. Số lần mũi tên chỉ vào màu xanh là 15 lần. <br><br>\n            Xác suất mũi tên chỉ vào màu xanh = Số lần chỉ vào màu xanh / Tổng số lần quay = 15 / 50 = 0.3. <br><br>\n        "
    }
  ],
  "23-2": [
    {
      "question": "\n            Trong một cuộc khảo sát về việc lựa chọn các món ăn yêu thích trong bữa ăn của học sinh, kết quả thu được như sau: <br><br>\n            Món ăn A: 30 học sinh <br><br>\n            Món ăn B: 15 học sinh <br><br>\n            Món ăn C: 5 học sinh <br><br>\n            Hãy tính xác suất một học sinh được chọn ngẫu nhiên sẽ chọn món ăn A.\n        ",
      "answers": [
        "0.6",
        "0.5",
        "0.7",
        "0.4"
      ],
      "explain": "\n            Xác suất một học sinh được chọn ngẫu nhiên sẽ chọn món ăn A = Số học sinh chọn món A / Tổng số học sinh. <br><br>\n            Tổng số học sinh là 30 + 15 + 5 = 50. <br><br>\n            Xác suất = 30 / 50 = 0.6. <br><br>\n        "
    },
    {
      "question": "\n            Trong một cuộc khảo sát về số lượng học sinh thích các môn thể thao khác nhau, kết quả thu được như sau: <br><br>\n            Môn bóng đá: 20 học sinh <br><br>\n            Môn bóng rổ: 10 học sinh <br><br>\n            Môn cầu lông: 20 học sinh <br><br>\n            Hãy tính xác suất một học sinh được chọn ngẫu nhiên sẽ thích môn bóng rổ.\n        ",
      "answers": [
        "0.2",
        "0.1",
        "0.4",
        "0.3"
      ],
      "explain": "Tổng số học sinh được khảo sát là 20 + 10 + 20 = 50. Xác suất chọn được học sinh thích môn bóng rổ là 10 / 50 = 0,2."
    }
  ],
  "24-1": [
    {
      "question": "\n            Một nhóm nghiên cứu khảo sát về sự phân bố nhiệt độ trung bình của các khu vực trên thế giới trong tháng 12. Sau khi thu thập dữ liệu, các giá trị nhiệt độ được ghi nhận lần lượt là: <br><br>\n            15°C, 20°C, 25°C, 22°C, 18°C, 20°C, 23°C, 24°C, 19°C, 22°C, 21°C. <br><br>\n            Hãy xác định số lượng khu vực có nhiệt độ trung bình trên 20°C.\n        ",
      "answers": [
        "6",
        "5",
        "4",
        "3"
      ],
      "explain": "Các giá trị nhiệt độ trung bình strictly lớn hơn 20°C là: 25°C, 22°C, 23°C, 24°C, 22°C, 21°C (lưu ý 20°C không tính là trên 20°C). Vậy có 6 khu vực."
    },
    {
      "question": "\n            Trong một lớp học, giáo viên khảo sát số giờ các học sinh dành cho việc học mỗi tuần và thu thập được các kết quả sau: <br><br>\n            10, 15, 12, 8, 7, 16, 10, 9, 13, 12, 15. <br><br>\n            Hãy tính số lượng học sinh dành hơn 12 giờ mỗi tuần cho việc học.\n        ",
      "answers": [
        "4",
        "3",
        "2",
        "5"
      ],
      "explain": "\n            Các giá trị số giờ học trên 12 là: <br><br>\n            15, 16, 13, 15. <br><br>\n            Tần số là 4. <br><br>\n        "
    },
    {
      "question": "\n            Một cuộc khảo sát được thực hiện trong một khu vực, ghi nhận thời gian đi làm trung bình của mọi người là: <br><br>\n            30 phút, 45 phút, 40 phút, 50 phút, 60 phút, 55 phút, 35 phút. <br><br>\n            Hãy xác định số lượng người mất hơn 45 phút để đi làm.\n        ",
      "answers": [
        "3",
        "2",
        "4",
        "1"
      ],
      "explain": "\n            Các giá trị thời gian đi làm hơn 45 phút là: <br><br>\n            50 phút, 60 phút, 55 phút. <br><br>\n            Tần số là 3. <br><br>\n        "
    }
  ],
  "24-2": [
    {
      "question": "\n            Một lớp học có 40 học sinh với các sở thích khác nhau: 10 học sinh thích chơi thể thao, 15 học sinh thích đọc sách, và 15 học sinh thích chơi game. Tính tần số phần trăm của các sở thích.\n        ",
      "answers": [
        "Tần số thể thao: 25%, sách: 37.5%, game: 37.5%",
        "Tần số thể thao: 20%, sách: 40%, game: 40%",
        "Tần số thể thao: 30%, sách: 40%, game: 30%",
        "Tần số thể thao: 35%, sách: 45%, game: 20%"
      ],
      "explain": "\n            Tổng số học sinh: 40. <br><br>\n            Bảng tần số:<br>\n            | Sở thích   | Tần số | Tần số phần trăm |<br>\n            |------------|--------|------------------|<br>\n            | Thể thao   | 10     | (10/40)*100 = 25% |<br>\n            | Đọc sách   | 15     | (15/40)*100 = 37.5% |<br>\n            | Chơi game  | 15     | (15/40)*100 = 37.5% |<br><br>\n        "
    },
    {
      "question": "\n            Trong một cuộc khảo sát về thói quen ăn uống của học sinh, có 50 học sinh tham gia, trong đó: 15 học sinh ăn chay, 20 học sinh ăn mặn, và 15 học sinh ăn cả chay và mặn. Tính tỷ lệ học sinh ăn chay.\n        ",
      "answers": [
        "30%",
        "40%",
        "50%",
        "25%"
      ],
      "explain": "\n            Tổng số học sinh tham gia khảo sát là 50. <br><br>\n            Bảng tần số:<br>\n            | Thói quen ăn uống  | Tần số | Tần số phần trăm |<br>\n            |---------------------|--------|------------------|<br>\n            | Ăn chay             | 15     | (15/50)*100 = 30% |<br>\n            | Ăn mặn              | 20     | (20/50)*100 = 40% |<br>\n            | Ăn cả chay và mặn   | 15     | (15/50)*100 = 30% |<br><br>\n        "
    },
    {
      "question": "\n            Một công ty tiến hành khảo sát độ tuổi của 50 nhân viên. Kết quả như sau: 10 nhân viên từ 20 đến 30 tuổi, 15 nhân viên từ 30 đến 40 tuổi, 25 nhân viên từ 40 đến 50 tuổi. Tính tần số phần trăm của từng nhóm độ tuổi.\n        ",
      "answers": [
        "20-30 tuổi: 20%, 30-40 tuổi: 30%, 40-50 tuổi: 50%",
        "20-30 tuổi: 10%, 30-40 tuổi: 25%, 40-50 tuổi: 65%",
        "20-30 tuổi: 30%, 30-40 tuổi: 40%, 40-50 tuổi: 30%",
        "20-30 tuổi: 25%, 30-40 tuổi: 25%, 40-50 tuổi: 50%"
      ],
      "explain": "\n            Tổng số nhân viên khảo sát là 50. <br><br>\n            Bảng tần số:<br>\n            | Độ tuổi    | Tần số | Tần số phần trăm |<br>\n            |------------|--------|------------------|<br>\n            | 20-30 tuổi | 10     | (10/50)*100 = 20% |<br>\n            | 30-40 tuổi | 15     | (15/50)*100 = 30% |<br>\n            | 40-50 tuổi | 25     | (25/50)*100 = 50% |<br><br>\n        "
    }
  ],
  "25-1": [
    {
      "question": "\n            Màu hạt của đậu Hà Lan có hai kiểu hình: màu vàng và màu xanh, có hai gene ứng với hai kiểu hình này allele trội A và allele lặn a. Hình dạng hạt của đậu Hà Lan có hai kiểu hình: hạt trơn và hạt nhăn, có hai gene ứng với hai kiểu hình này allele trội B và allele lặn b.<br><br>\n            Khi cho lai hai cây đậu Hà Lan, cây con lấy ngẫu nhiên một gene từ cây bố và một gene từ cây mẹ để hình thành một cặp gene. Phép thử là cho lai hai cây đậu Hà Lan, trong đó cây bố có kiểu gene là (AA, Bb), cây mẹ có kiểu gene là (Aa, Bb).<br><br>\n            Gợi ý: Về kiểu gene, có hai kiểu gene ứng với màu hạt của cây con là AA; Aa.<br>\n            Có bốn kiểu gene ứng với hình dạng hạt của cây con là BB; Bb; bB; bb.<br><br>\n            Hãy mô tả không gian mẫu của phép thử trên. Không gian mẫu có bao nhiêu phần tử?\n        ",
      "answers": [
        "8 phần tử",
        "4 phần tử",
        "6 phần tử",
        "16 phần tử"
      ],
      "explain": "\n            Để mô tả không gian mẫu, ta cần xét tất cả các sự kết hợp có thể xảy ra giữa các allele từ cây bố và cây mẹ.<br><br>\n            - Cây bố có kiểu gene (AA, Bb), tức là cây bố chỉ có thể truyền AA cho màu hạt và BB hoặc Bb cho hình dạng hạt.<br>\n            - Cây mẹ có kiểu gene (Aa, Bb), tức là cây mẹ có thể truyền AA hoặc Aa cho màu hạt và BB, Bb, bB, bb cho hình dạng hạt.<br><br>\n            Kết hợp các allele từ cây bố và cây mẹ, ta có 8 sự kết hợp khác nhau:<br>\n            | Màu hạt | Hình dạng hạt |<br>\n            |----------|---------------|<br>\n            | AA       | BB            |<br>\n            | AA       | Bb            |<br>\n            | AA       | bB            |<br>\n            | AA       | bb            |<br>\n            | Aa       | BB            |<br>\n            | Aa       | Bb            |<br>\n            | Aa       | bB            |<br>\n            | Aa       | bb            |<br><br>\n            Vậy không gian mẫu có 8 phần tử.\n        "
    }
  ],
  "26-1": [
    {
      "question": "\n            Chọn ngẫu nhiên một gia đình có hai con. Giả thiết rằng biến cố “Sinh con trai” và biến cố “Sinh con gái” là đồng khả năng. Tính xác suất của các biến cố sau:<br><br>\n            A: “Gia đình đó có cả con trai và con gái”;<br>\n            B: “Gia đình đó có con trai”.<br><br>\n            Lời giải:<br>\n            Phép thử là chọn ngẫu nhiên một gia đình có hai con.<br>\n            Kết quả của phép thử là (a, b), trong đó a và b tương ứng là giới tính của người con thứ nhất và người con thứ hai.<br><br>\n            Không gian mẫu của phép thử là Ω = {(Trai, Trai); (Trai, Gái); (Gái, Trai); (Gái, Gái)}.<br><br>\n            Tập Ω có 4 phần tử.<br>\n            a) Có 2 kết quả thuận lợi cho biến cố A là: (Trai, Gái); (Gái, Trai).<br><br>\n            Vậy P(A) = ?\n        ",
      "answers": [
        "1/2",
        "1/4",
        "1/3",
        "3/4"
      ],
      "explain": "\n            Biến cố A là “Gia đình có cả con trai và con gái”. Kết quả thuận lợi là (Trai, Gái) và (Gái, Trai), tức là 2 phần tử.<br><br>\n            Tổng số phần tử trong không gian mẫu là 4. Vì vậy, xác suất P(A) = 2/4 = 1/2.\n        "
    }
  ],
  "26-2": [
    {
      "question": "\n            Một nhóm học sinh đang khảo sát số điểm của mình trong kỳ thi. Hãy tính xác suất để tổng số điểm của hai học sinh trong nhóm này đạt ít nhất 10 điểm.<br><br>\n            Giả sử mỗi học sinh có thể nhận được điểm trong khoảng từ 1 đến 6, tính xác suất để tổng điểm của hai học sinh này ít nhất là 10.\n        ",
      "answers": [
        "1/6",
        "1/9",
        "1/36",
        "1/12"
      ],
      "explain": "\n            Các kết quả thuận lợi là: (4,6), (5,5), (6,4), (5,6), (6,5), (6,6). Tổng cộng có 6 kết quả thuận lợi.<br><br>\n            Tổng số kết quả có thể có là 36, xác suất là 6/36 = 1/6.\n        "
    },
    {
      "question": "\n            Một cặp đồng hồ được thả ngẫu nhiên để đo thời gian. Xác suất tổng thời gian đo của cả hai đồng hồ lớn hơn hoặc bằng 10 giây là bao nhiêu?<br><br>\n            Giả sử mỗi đồng hồ có thể đo được thời gian từ 1 đến 6 giây, bạn cần tính xác suất tổng thời gian đo được ít nhất là 10 giây.\n        ",
      "answers": [
        "1/6",
        "1/9",
        "1/36",
        "1/12"
      ],
      "explain": "\n            Các kết quả thuận lợi là: (4,6), (5,5), (6,4), (5,6), (6,5), (6,6). Tổng cộng có 6 kết quả thuận lợi.<br><br>\n            Vì tổng số kết quả có thể có là 36, xác suất là 6/36 = 1/6.\n        "
    },
    {
      "question": "\n            Trong một trò chơi quay vòng, bạn cần tính xác suất để tổng điểm của hai vòng quay đạt ít nhất là 10 điểm.<br><br>\n            Giả sử mỗi vòng quay có thể mang lại điểm từ 1 đến 6, bạn cần tính xác suất tổng điểm đạt ít nhất 10 điểm.\n        ",
      "answers": [
        "1/6",
        "1/9",
        "1/36",
        "1/12"
      ],
      "explain": "\n            Các kết quả thuận lợi là: (4,6), (5,5), (6,4), (5,6), (6,5), (6,6). Tổng cộng có 6 kết quả thuận lợi.<br><br>\n            Vì tổng số kết quả có thể có là 36, xác suất là 6/36 = 1/6.\n        "
    }
  ],
  "27-1": [
    {
      "question": "Cho đường tròn (O) với số đo góc ở tâm ghi trực tiếp trên hình vẽ bên. Số đo góc nội tiếp ∠ACB bằng:",
      "answers": [
        "55°",
        "110°",
        "35°",
        "70°"
      ],
      "explain": "Góc ở tâm ∠AOB = 110° ⇒ góc nội tiếp cùng chắn cung AB bằng 110°/2 = 55°.",
      "figure": {
        "type": "circle_angle_chord",
        "params": {
          "mode": "central",
          "central": 110,
          "lblC": "?",
          "tag": "Góc ở tâm & Góc nội tiếp"
        }
      }
    },
    {
      "question": "\n            Cho đường tròn (O) với các điểm A, B, C nằm trên đường tròn. Số đo của góc nội tiếp ∠ABC là 40°. Hãy tính số đo của cung AC.<br><br>\n            Áp dụng định lý góc nội tiếp để giải bài toán.\n        ",
      "answers": [
        "80°",
        "100°",
        "120°",
        "160°"
      ],
      "explain": "\n            Theo định lý góc nội tiếp, số đo của góc nội tiếp bằng một nửa số đo của cung mà góc đó chắn. <br><br> \n            Do đó, cung AC có số đo là 2 * 40° = 80°.\n        "
    },
    {
      "question": "\n            Trong đường tròn (O), góc nội tiếp ∠ABC chắn cung AB có số đo 50°. Hãy tính số đo của góc nội tiếp ∠DEF chắn cung DE nếu hai cung AB và DE có số đo bằng nhau.<br><br>\n            Hãy áp dụng định lý góc nội tiếp để giải bài toán.\n        ",
      "answers": [
        "50°",
        "100°",
        "80°",
        "60°"
      ],
      "explain": "\n            Do hai cung AB và DE có số đo bằng nhau, và góc nội tiếp chắn cung AB có số đo là 50°, <br><br> \n            Ta suy ra góc nội tiếp ∠DEF chắn cung DE cũng có số đo là 50°.\n        "
    },
    {
      "question": "\n            Cho đường tròn (O) với các điểm A, B, C, D nằm trên đường tròn sao cho ∠ABC là góc nội tiếp. Biết rằng số đo góc ∠ABC là 60°. Hãy tính số đo cung AC.<br><br>\n            Áp dụng định lý góc nội tiếp để giải bài toán.\n        ",
      "answers": [
        "120°",
        "150°",
        "180°",
        "200°"
      ],
      "explain": "Theo định lí góc nội tiếp, góc ∠ABC chắn cung AC có số đo bằng nửa số đo cung bị chắn ⇒ cung AC có số đo bằng 2 × 60° = 120°."
    }
  ],
  "28-1": [
    {
      "question": "Cho tam giác ABC vuông tại A có AB = 3 cm, AC = 4 cm và BC = 5 cm. Hãy tính bán kính R của đường tròn ngoại tiếp tam giác ABC.",
      "answers": [
        "2,5 cm",
        "3 cm",
        "4 cm",
        "5 cm"
      ],
      "explain": "Vì tam giác ABC vuông tại A nên tâm đường tròn ngoại tiếp là trung điểm cạnh huyền BC, do đó bán kính R = BC / 2 = 5 / 2 = 2,5 cm."
    },
    {
      "question": "\n            Cho tam giác ABC có AC = 3 cm, AB = 4 cm và BC = 5 cm. Tính bán kính của đường tròn ngoại tiếp tam giác ABC.<br><br>\n            Áp dụng công thức bán kính đường tròn ngoại tiếp tam giác bất kỳ.\n        ",
      "answers": [
        "2.5 cm",
        "3.5 cm",
        "4.5 cm",
        "5 cm"
      ],
      "explain": "Tam giác ABC có 3² + 4² = 5² nên vuông tại C (diện tích S = 1/2 × 3 × 4 = 6 cm²). Áp dụng R = abc / (4S) = (3 × 4 × 5) / (4 × 6) = 2,5 cm."
    }
  ],
  "28-2": [
    {
      "question": "\n            Cho tam giác đều ABC. Đường tròn nội tiếp tam giác ABC có bán kính r. Biết rằng BC = 4 cm, hãy tính bán kính r.<br><br>\n            Áp dụng công thức tính bán kính đường tròn nội tiếp tam giác đều.\n        ",
      "answers": [
        "2√3/3 cm",
        "4√3/3 cm",
        "√3/3 cm",
        "8√3/3 cm"
      ],
      "explain": "Với tam giác đều cạnh a = 4 cm, bán kính đường tròn nội tiếp là r = (a√3)/6 = (4√3)/6 = (2√3)/3 cm."
    },
    {
      "question": "\n            Cho tam giác đều ABC. Đường tròn nội tiếp tam giác ABC có bán kính r. Biết rằng BC = 6 cm, hãy tính bán kính r.<br><br>\n            Áp dụng công thức tính bán kính đường tròn nội tiếp tam giác đều.\n        ",
      "answers": [
        "√3 cm",
        "2√3/3 cm",
        "2√3 cm",
        "√3/3 cm"
      ],
      "explain": "Với tam giác đều cạnh a = 6 cm, bán kính đường tròn nội tiếp là r = (a√3)/6 = (6√3)/6 = √3 cm."
    }
  ],
  "28-3": [
    {
      "question": "\n            Cho tam giác đều ABC. Đường tròn nội tiếp tam giác ABC có bán kính r. Biết rằng BC = 8 cm, hãy tính bán kính r.<br><br>\n            Áp dụng công thức tính bán kính đường tròn nội tiếp tam giác đều.\n        ",
      "answers": [
        "4√3/3 cm",
        "2√3/3 cm",
        "8√3/3 cm",
        "√3/3 cm"
      ],
      "explain": "Với tam giác đều cạnh a = 8 cm, bán kính đường tròn nội tiếp là r = (a√3)/6 = (8√3)/6 = (4√3)/3 cm."
    },
    {
      "question": "\n            Cho tam giác ABC có các cạnh AB = 5 cm, AC = 12 cm và BC = 13 cm. Tính bán kính R của đường tròn ngoại tiếp tam giác ABC.<br><br>\n            Áp dụng công thức R = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">abc</mi><mi style=\"font-weight: 600;\">4S</mi></mfrac></math>, với S là diện tích tam giác.\n        ",
      "answers": [
        "13/2 cm",
        "65/6 cm",
        "39/5 cm",
        "52/5 cm"
      ],
      "explain": "\n            Tam giác ABC là tam giác vuông với cạnh huyền BC = 13 cm. Công thức tính bán kính đường tròn ngoại tiếp tam giác vuông là R = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">c</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math>, trong đó c là cạnh huyền.<br><br>\n            Vậy R = <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi style=\"font-weight: 600;\">13</mi><mi style=\"font-weight: 600;\">2</mi></mfrac></math> cm.<br><br>\n        "
    },
    {
      "question": "\n            Cho tam giác đều ABC. Đường tròn ngoại tiếp tam giác ABC có bán kính R. Biết rằng BC = 6 cm, hãy tính bán kính R.<br><br>\n            Áp dụng công thức tính bán kính đường tròn ngoại tiếp tam giác đều.\n        ",
      "answers": [
        "2√3 cm",
        "√3 cm",
        "3√3 cm",
        "4√3 cm"
      ],
      "explain": "Bán kính đường tròn ngoại tiếp tam giác đều cạnh a là R = a/√3 = (a√3)/3. Với a = 6 cm, ta có R = 6/√3 = 2√3 cm."
    }
  ],
  "29-1": [
    {
      "question": "Cho tứ giác ABCD nội tiếp đường tròn (O) có số đo góc A ghi trực tiếp trên hình vẽ bên. Số đo góc C bằng:",
      "answers": [
        "105°",
        "75°",
        "90°",
        "115°"
      ],
      "explain": "Tổng hai góc đối của tứ giác nội tiếp bằng 180° ⇒ ∠C = 180° − 75° = 105°.",
      "figure": {
        "type": "circle_angle_chord",
        "params": {
          "mode": "cyclic",
          "angA": 75,
          "tag": "Tứ giác nội tiếp đường tròn (O)"
        }
      }
    },
    {
      "question": "\n            Cho tam giác ABC có các đường cao BE, CF. Biết rằng ∠B = 60⁰, ∠C = 80⁰. Tính số đo góc ∠BFE.<br><br>\n            Áp dụng tính chất của tứ giác nội tiếp.\n        ",
      "answers": [
        "100°",
        "50°",
        "80°",
        "60°"
      ],
      "explain": "Tứ giác BFEC có ∠BFC = ∠BEC = 90° nên là tứ giác nội tiếp đường tròn đường kính BC. Hai góc đối nhau là ∠BFE và ∠BCE (= ∠C = 80°) có tổng bằng 180° ⇒ ∠BFE = 180° − 80° = 100°."
    },
    {
      "question": "\n            Cho tam giác ABC có các đường cao BE, CF. Biết rằng ∠B = 60⁰, ∠C = 80⁰. Tính số đo góc ∠CEF.<br><br>\n            Áp dụng tính chất của tứ giác nội tiếp.\n        ",
      "answers": [
        "120°",
        "40°",
        "60°",
        "50°"
      ],
      "explain": "Tương tự, trong tứ giác nội tiếp BFEC, hai góc đối nhau là ∠CEF và ∠CBE (= ∠B = 60°) bù nhau ⇒ ∠CEF = 180° − 60° = 120°."
    }
  ],
  "29-2": [
    {
      "question": "Cho hình vuông ABCD có cạnh bằng 3 cm. Gọi M, N, P, Q lần lượt là trung điểm của AB, BC, CD, DA. Tìm bán kính đường tròn ngoại tiếp của tứ giác MNPQ.",
      "answers": [
        "1,5 cm",
        "3 cm",
        "3√2 cm",
        "√2 cm"
      ],
      "explain": "Vì M, P lần lượt là trung điểm hai cạnh đối AB, CD của hình vuông ABCD cạnh 3 cm nên MNPQ là hình vuông có đường chéo MP = AD = 3 cm.<br>Bán kính đường tròn ngoại tiếp hình vuông MNPQ là R = MP / 2 = 3 / 2 = 1,5 cm."
    }
  ],
  "29-3": [
    {
      "question": "Cho ABCD là tứ giác nội tiếp. Biết rằng A = 60⁰ và B = 80⁰. Tính số đo của các góc còn lại của tứ giác (C và D).<br><br>",
      "answers": [
        "C = 120°, D = 100°",
        "C = 100°, D = 120°",
        "C = 110°, D = 110°",
        "C = 90°, D = 130°"
      ],
      "explain": "Vì ABCD là tứ giác nội tiếp, tổng số đo của hai góc đối diện bằng 180⁰.\n\nTừ đó: C = 180⁰ - A = 180⁰ - 60⁰ = 120⁰.<br><br>D = 180⁰ - B = 180⁰ - 80⁰ = 100⁰.<br><br>Vậy đáp án đúng là: C = 120⁰, D = 100⁰."
    },
    {
      "question": "Cho ABCD là tứ giác nội tiếp. Biết rằng ∠A = 70° và ∠B = 100°. Tính số đo của hai góc còn lại (∠C và ∠D):",
      "answers": [
        "C = 110°, D = 80°",
        "C = 80°, D = 110°",
        "C = 120°, D = 70°",
        "C = 100°, D = 90°"
      ],
      "explain": "Trong tứ giác nội tiếp ABCD, tổng hai góc đối bằng 180° ⇒ ∠C = 180° − ∠A = 180° − 70° = 110° và ∠D = 180° − ∠B = 180° − 100° = 80°."
    },
    {
      "question": "Cho ABCD là tứ giác nội tiếp. Biết rằng ∠B = 80° và ∠C = 120°. Tính số đo của hai góc còn lại (∠A và ∠D):",
      "answers": [
        "A = 60°, D = 100°",
        "A = 100°, D = 60°",
        "A = 80°, D = 120°",
        "A = 90°, D = 90°"
      ],
      "explain": "Trong tứ giác nội tiếp ABCD, tổng hai góc đối bằng 180° ⇒ ∠A = 180° − ∠C = 180° − 120° = 60° và ∠D = 180° − ∠B = 180° − 80° = 100°."
    }
  ],
  "30-1": [
    {
      "question": "Cho M, N, P, Q, K lần lượt là trung điểm của các cạnh AB, BC, CD, DE và EA của ngũ giác đều ABCDE (H.9.44). Hỏi MNPQK có phải là ngũ giác đều hay không?<br><br>\n        <div class=\"container-img\">\n            <img src=\"assets/images/img1.png\">\n        </div>",
      "answers": [
        "Có",
        "Không"
      ],
      "explain": "\n            - Vì ABCDE là ngũ giác đều, nên tất cả các cạnh của ngũ giác này đều bằng nhau và tất cả các góc trong của ngũ giác cũng bằng nhau. <br><br>\n            - Khi nối các trung điểm M, N, P, Q, K, các đoạn thẳng tạo thành các cạnh của ngũ giác MNPQK. <br><br>\n            - Dựa trên tính chất đối xứng của ngũ giác đều ABCDE và việc các trung điểm chia đều mỗi cạnh, các đoạn thẳng MNPQK đều có độ dài bằng nhau. Đồng thời, các góc của ngũ giác MNPQK cũng bằng nhau. <br><br>\n            - Do đó, MNPQK là một ngũ giác đều. <br><br>\n        "
    }
  ],
  "30-2": [
    {
      "question": "Khẳng định nào sau đây là đúng?",
      "answers": [
        "Góc nội tiếp có số đo bằng một nửa số đo cung bị chắn.",
        "Góc nội tiếp có số đo bằng số đo cung bị chắn.",
        "Góc có hai cạnh chứa các dây cung của đường tròn là góc nội tiếp \n            đường tròn đó.",
        "Góc có đỉnh nằm trên đường tròn là góc nội tiếp đường tròn đó."
      ],
      "explain": "Trong một đường tròn, góc nội tiếp có số đo bằng nửa số đo cung bị chắn. Do đó khẳng định đúng là \"Góc nội tiếp có số đo bằng một nửa số đo cung bị chắn.\""
    },
    {
      "question": "\n            Cho tứ giác ABCD nội tiếp trong một đường tròn. Khẳng định nào sau đây là đúng? <br><br>\n        ",
      "answers": [
        "Tổng số đo hai góc đối diện bằng 180⁰.",
        "Tổng số đo hai góc đối diện bằng 90⁰.",
        "Mỗi góc của tứ giác bằng một nửa số đo cung bị chắn.",
        "Các góc đối diện của tứ giác bằng nhau."
      ],
      "explain": "\n            - Trong tứ giác nội tiếp, tổng số đo hai góc đối diện luôn bằng 180⁰. Do đó, phương án A là đúng. <br><br>\n            - Các phương án khác không đúng vì không phù hợp với tính chất của tứ giác nội tiếp. <br><br>\n        "
    },
    {
      "question": "\n            Cho tứ giác ABCD nội tiếp trong một đường tròn. Biết số đo cung bị chắn bởi góc D là 120⁰. Tính số đo góc D. <br><br>\n        ",
      "answers": [
        "D = 60⁰",
        "D = 90⁰",
        "D = 120⁰",
        "D = 45⁰"
      ],
      "explain": "\n            - Số đo góc nội tiếp D bằng một nửa số đo cung bị chắn bởi góc đó. <br><br>\n            - Do cung bị chắn bởi góc D có số đo 120⁰, ta có D = 120⁰ / 2 = 60⁰. Do đó, phương án A là đúng. <br><br>\n        "
    },
    {
      "question": "\n            Cho tứ giác ABCD nội tiếp trong một đường tròn. Biết số đo góc A = 75⁰, số đo góc C bằng bao nhiêu? <br><br>\n        ",
      "answers": [
        "C = 105°",
        "C = 75°",
        "C = 85°",
        "C = 135°"
      ],
      "explain": "Trong tứ giác nội tiếp ABCD, ∠A + ∠C = 180°. Vì ∠A = 75° nên ∠C = 180° − 75° = 105°."
    },
    {
      "question": "Cho tứ giác ABCD nội tiếp trong một đường tròn. Biết số đo cung lớn AC (không chứa điểm B) bằng 240°, tính số đo góc B:",
      "answers": [
        "B = 120°",
        "B = 60°",
        "B = 30°",
        "B = 90°"
      ],
      "explain": "Góc nội tiếp ∠ABC chắn cung lớn AC có số đo bằng nửa số đo cung bị chắn ⇒ ∠B = 240° / 2 = 120°."
    }
  ],
  "31-1": [
    {
      "question": "Một hình trụ có bán kính đáy r và chiều cao h ghi trực tiếp trên hình vẽ bên. Thể tích khối trụ bằng:",
      "answers": [
        "80π cm³",
        "40π cm³",
        "20π cm³",
        "160π cm³"
      ],
      "explain": "Từ hình: r = 4 cm, h = 5 cm ⇒ V = πr²h = π·4²·5 = 80π cm³.",
      "figure": {
        "type": "solid_3d_dims",
        "params": {
          "kind": "cylinder",
          "r": 4,
          "h": 5,
          "tag": "Hình trụ gắn kích thước trực tiếp"
        }
      }
    },
    {
      "question": "\n            Một thùng nước có dạng hình trụ với chiều cao bằng 2 m và bán kính đáy bằng 0,6 m.  \n            Tính diện tích xung quanh của thùng nước. <br><br>\n        ",
      "answers": [
        "Diện tích xung quanh = 2,4π m²",
        "Diện tích xung quanh = 3,6π m²",
        "Diện tích xung quanh = 5,4π m²",
        "Diện tích xung quanh = 1,2π m²"
      ],
      "explain": "Diện tích xung quanh hình trụ: S_xq = 2πrh = 2π × 0,6 × 2 = 2,4π m²."
    },
    {
      "question": "\n            Một thùng nước có dạng hình trụ với chiều cao bằng 1,8 m và bán kính đáy bằng 0,4 m.  \n            Hỏi thùng chứa được bao nhiêu lít nước? (Coi chiều dày của thùng không đáng kể và làm tròn kết quả đến hàng đơn vị của lít) <br><br>\n        ",
      "answers": [
        "Thùng chứa được 905 lít",
        "Thùng chứa được 724 lít",
        "Thùng chứa được 452 lít",
        "Thùng chứa được 1085 lít"
      ],
      "explain": "Thể tích hình trụ: V = πr²h = π × (0,4)² × 1,8 = 0,288π ≈ 0,9048 m³ ≈ 905 lít (làm tròn đến hàng đơn vị)."
    }
  ],
  "31-2": [
    {
      "question": "\n            Người ta đổ muối thu hoạch được trên cánh đồng muối thành từng đống có dạng hình nón với chiều cao khoảng 1 m và đường kính đáy khoảng 1,8 m.  \n            Hỏi mỗi đống muối có bao nhiêu decimét khối muối? (Làm tròn kết quả đến hàng đơn vị). <br><br>\n        ",
      "answers": [
        "Thể tích = 848 dm³",
        "Thể tích = 763 dm³",
        "Thể tích = 942 dm³",
        "Thể tích = 509 dm³"
      ],
      "explain": "Bán kính đáy r = 1,8 / 2 = 0,9 m. Thể tích hình nón V = (1/3)πr²h = (1/3)π × (0,9)² × 1 = 0,27π ≈ 0,8482 m³ ≈ 848 dm³."
    },
    {
      "question": "Người ta đổ muối thu hoạch được trên cánh đồng muối thành từng đống có dạng hình nón với chiều cao 1,2 m và đường kính đáy 2 m. Hỏi mỗi đống muối có bao nhiêu decimét khối muối? (Lấy π ≈ 3,14, làm tròn đến hàng đơn vị).",
      "answers": [
        "Thể tích = 1256 dm³",
        "Thể tích = 15,4 dm³",
        "Thể tích = 22,5 dm³",
        "Thể tích = 28,3 dm³"
      ],
      "explain": "\n            - Thể tích của hình nón được tính theo công thức: V = (1/3)πr²h. <br>\n            - Đường kính đáy là 2 m, nên bán kính đáy r = 1 m. <br>\n            - Thay r = 1 m và h = 1,2 m vào công thức, ta có: V = (1/3)π(1)²(1,2) ≈ 1,256 m³. <br>\n            - 1 m³ = 1000 dm³, vậy thể tích là khoảng 1256 dm³. <br><br>\n        "
    }
  ],
  "31-3": [
    {
      "question": "\n            Một bể chứa nước có dạng hình trụ với chiều cao 4 m và bán kính đáy là 2 m.  \n            Tính diện tích xung quanh của bể chứa nước. <br><br>\n        ",
      "answers": [
        "Diện tích xung quanh = 50,24 m²",
        "Diện tích xung quanh = 100,48 m²",
        "Diện tích xung quanh = 25,12 m²",
        "Diện tích xung quanh = 75,36 m²"
      ],
      "explain": "\n            - Diện tích xung quanh của hình trụ được tính theo công thức: S = 2πrh. <br>\n            - Thay r = 2 m và h = 4 m vào công thức, ta có: S = 2π × 2 × 4 = 50,24 m². Phương án A là đúng. <br><br>\n        "
    },
    {
      "question": "\n            Một đống cát được đổ vào một thùng hình nón với chiều cao 3 m và bán kính đáy 1,5 m.  \n            Tính thể tích của đống cát. <br><br>\n        ",
      "answers": [
        "Thể tích = 21,2 m³",
        "Thể tích = 31,4 m³",
        "Thể tích = 14,5 m³",
        "Thể tích = 23,5 m³"
      ],
      "explain": "\n            - Thể tích của hình nón được tính theo công thức: V = (1/3)πr²h. <br>\n            - Thay r = 1,5 m và h = 3 m vào công thức, ta có: V = (1/3)π(1,5)²(3) ≈ 21,2 m³. Phương án A là đúng. <br><br>\n        "
    },
    {
      "question": "\n            Một ống nước có dạng hình trụ rỗng với chiều cao 2 m và đường kính ngoài là 8 cm, đường kính trong là 6 cm.  \n            Tính thể tích của phần ống nước chứa nước. <br><br>\n        ",
      "answers": [
        "Thể tích = 4398 cm³",
        "Thể tích = 2199 cm³",
        "Thể tích = 1400 cm³",
        "Thể tích = 3770 cm³"
      ],
      "explain": "Đổi h = 2 m = 200 cm; R = 4 cm; r = 3 cm. Thể tích phần vật liệu ống: V = πh(R² − r²) = π × 200 × (16 − 9) = 1400π ≈ 4398 cm³."
    }
  ],
  "32-1": [
    {
      "question": "Quan sát hình nón gắn kích thước bán kính đáy và độ dài đường sinh trực tiếp trên hình vẽ bên. Diện tích xung quanh hình nón bằng:",
      "answers": [
        "30π cm²",
        "60π cm²",
        "15π cm²",
        "48π cm²"
      ],
      "explain": "Từ hình: r = 3 cm, l = 10 cm ⇒ Sxq = πrl = 30π cm².",
      "figure": {
        "type": "solid_3d_dims",
        "params": {
          "kind": "cone",
          "r": 3,
          "l": 10,
          "tag": "Hình nón gắn r và đường sinh l"
        }
      }
    },
    {
      "question": "\n            Người ta thấy rằng lượng sơn cần dùng để sơn kín một mặt cầu bán kính R bằng với lượng sơn cần dùng để sơn kín một hình tròn bán kính 2R (khi độ dày của lớp sơn như nhau) (H.10.24). Từ đó, em hãy dự đoán công thức tính diện tích mặt cầu bán kính R.<br><br>\n            <div class=\"container-img\">\n                <img src=\"assets/images/img1.png\">\n            </div>\n        ",
      "answers": [
        "S = 4πR²",
        "S = 4πR",
        "S = πR²",
        "S = 4R²"
      ],
      "explain": "\n            Diện tích hình tròn bán kính 2R là: S = π . (2R)² = 4πR². <br><br>\n            Ta thấy lượng sơn cần dùng để sơn kín một mặt cầu bán kính R bằng với lượng sơn cần dùng để sơn kín một hình tròn bán kính 2R.<br><br>\n            Do đó, ta dự đoán công thức tính diện tích mặt cầu là bán kính R là: \n            S = 4πR².\n        "
    },
    {
      "question": "\n            Khinh khí cầu đầu tiên được phát minh bởi anh em nhà Montgolfier (người Pháp) vào năm 1782. Chuyến bay đầu tiên của hai anh em trên khinh khí cầu được thực hiện vào ngày 4 tháng 6 năm 1783 trên bầu trời  Place des Cordeliers ở Annonay (nước Pháp) (theo cand.com.vn). Giả sử một khinh khí cầu có dạng hình cầu với đường kính bằng 11 m. Tính diện tích khinh khí cầu đó (làm tròn kết quả đến hàng đơn vị của m²).<br><br>\n            <div class=\"container-img\">\n                <img src=\"assets/images/img2.png\">\n            </div>\n        ",
      "answers": [
        "Khoảng 380m²",
        "Khoảng 390m²",
        "Khoảng 370m²",
        "Khoảng 410m²"
      ],
      "explain": "\n            - Diện tích bề mặt của hình cầu được tính theo công thức: S = 4πr², trong đó r là bán kính. <br>\n            - Đường kính của khinh khí cầu là 11 m, nên bán kính r = 11/2 = \n            5,5 m. <br>\n            - Thay r = 5,5 m vào công thức, ta có: S = 4π(5,5)² ≈ 380 m².<br><br>\n        "
    }
  ],
  "32-2": [
    {
      "question": "Một quả bóng có dạng hình cầu với bán kính 7 cm. Tính thể tích của quả bóng này (lấy π ≈ 3,14, làm tròn kết quả đến hàng đơn vị của cm³).",
      "answers": [
        "Thể tích = 1436 cm³",
        "Thể tích = 1547 cm³",
        "Thể tích = 1098 cm³",
        "Thể tích = 1256 cm³"
      ],
      "explain": "\n            - Thể tích của hình cầu được tính theo công thức: V = (4/3)πr³. <br>\n            - Bán kính của quả bóng là 7 cm, vậy thể tích là: V = (4/3)π(7)³ ≈ 1436 cm³. <br><br>\n        "
    },
    {
      "question": "\n            Một thùng chứa có dạng hình trụ với chiều cao 10 m và bán kính đáy 3 m.  \n            Tính thể tích của thùng chứa này. <br><br>\n        ",
      "answers": [
        "Thể tích = 282,74 m³",
        "Thể tích = 254,47 m³",
        "Thể tích = 314,16 m³",
        "Thể tích = 100,53 m³"
      ],
      "explain": "\n            - Thể tích của hình trụ được tính theo công thức: V = πr²h. <br>\n            - Thay r = 3 m và h = 10 m vào công thức, ta có: V = π(3)²(10) ≈ 282,74 m³. <br><br>\n        "
    },
    {
      "question": "\n            Một đống cát được đổ vào một thùng hình nón với chiều cao 4 m và bán kính đáy 2 m.  \n            Tính thể tích của đống cát này. <br><br>\n        ",
      "answers": [
        "Thể tích = 16,76 m³",
        "Thể tích = 12,57 m³",
        "Thể tích = 18,84 m³",
        "Thể tích = 22,57 m³"
      ],
      "explain": "\n            - Thể tích của hình nón được tính theo công thức: V = (1/3)πr²h. <br>\n            - Thay r = 2 m và h = 4 m vào công thức, ta có: V = (1/3)π(2)²(4) ≈ 16,76 m³. <br><br>\n        "
    }
  ],
  "32-3": [
    {
      "question": "Tứ giác ABCD nội tiếp trong một đường tròn, biết ∠A = 60°, ∠D = 90°. Hỏi số đo của ∠B?",
      "answers": [
        "Góc B = 90°",
        "Góc B = 120°",
        "Góc B = 60°",
        "Góc B = 150°"
      ],
      "explain": "Trong tứ giác nội tiếp, tổng số đo hai góc đối bằng 180° ⇒ ∠B = 180° − ∠D = 180° − 90° = 90°."
    },
    {
      "question": "\n            Trong tam giác vuông ABC, góc A = 30° và cạnh đối diện góc A là 5 cm. Tính độ dài cạnh huyền của tam giác. <br><br>\n        ",
      "answers": [
        "Cạnh huyền = 10 cm",
        "Cạnh huyền = 8 cm",
        "Cạnh huyền = 5√3 cm",
        "Cạnh huyền = 5/√3 cm"
      ],
      "explain": "\n            - Trong tam giác vuông, ta sử dụng công thức sin để tính cạnh huyền: sin(30°) = đối/huyền. <br>\n            - sin(30°) = 1/2, vậy 1/2 = 5/huyền. <br>\n            - Suy ra cạnh huyền = 10 cm. <br><br>\n        "
    },
    {
      "question": "\n            Trong một tứ giác ABCD nội tiếp, biết góc A = 45°, góc B = 90°. Hỏi góc C là bao nhiêu? <br><br>\n        ",
      "answers": [
        "Góc C = 135°",
        "Góc C = 45°",
        "Góc C = 90°",
        "Góc C = 60°"
      ],
      "explain": "\n            - Trong tứ giác nội tiếp, tổng số đo hai góc đối diện bằng 180°. <br>\n            - Góc A = 45° và góc B = 90°, nên góc C = 180° - 45° = 135°. <br><br>\n        "
    },
    {
      "question": "\n            Trong tam giác vuông ABC, với góc B = 90°, cạnh AB = 6 cm và cạnh BC = 8 cm. Tính độ dài cạnh AC. <br><br>\n        ",
      "answers": [
        "Cạnh AC = 10 cm",
        "Cạnh AC = 12 cm",
        "Cạnh AC = 14 cm",
        "Cạnh AC = 7 cm"
      ],
      "explain": "\n            - Trong tam giác vuông, ta sử dụng định lý Pythagoras: AC² = AB² + BC². <br>\n            - AC² = 6² + 8² = 36 + 64 = 100. <br>\n            - AC = √100 = 10 cm. <br><br>\n        "
    },
    {
      "question": "\n            Tính diện tích của một hình tròn có bán kính 4 cm. (Làm tròn kết quả đến hàng đơn vị). <br><br>\n        ",
      "answers": [
        "Diện tích = 50 cm²",
        "Diện tích = 60 cm²",
        "Diện tích = 70 cm²",
        "Diện tích = 40 cm²"
      ],
      "explain": "\n            - Diện tích của hình tròn được tính theo công thức: S = πr². <br>\n            - Với bán kính r = 4 cm, ta có: S = π(4)² ≈ 50,27 cm². Làm tròn đến hàng đơn vị, ta có diện tích = 50 cm². <br><br>\n        "
    }
  ]
};
