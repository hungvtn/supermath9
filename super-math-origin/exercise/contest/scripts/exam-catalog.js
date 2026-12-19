// Danh mục 80 đề thi thực tế Toán 9 (GK1, CK1, GK2, CK2, Tuyển sinh vào 10)
export const EXAM_CATEGORIES = [
  {
    "id": "gk1",
    "label": "Đề Giữa kì 1 (10)",
    "shortLabel": "Giữa kì 1",
    "duration": 90,
    "count": 10
  },
  {
    "id": "ck1",
    "label": "Đề Cuối kì 1 (10)",
    "shortLabel": "Cuối kì 1",
    "duration": 90,
    "count": 10
  },
  {
    "id": "gk2",
    "label": "Đề Giữa kì 2 (10)",
    "shortLabel": "Giữa kì 2",
    "duration": 90,
    "count": 10
  },
  {
    "id": "ck2",
    "label": "Đề Cuối kì 2 (10)",
    "shortLabel": "Cuối kì 2",
    "duration": 90,
    "count": 10
  },
  {
    "id": "ts10",
    "label": "Đề Thi vào 10 (40)",
    "shortLabel": "Thi vào 10",
    "duration": 120,
    "count": 40
  }
];

export const EXAM_CATALOG = [
  {
    "id": "gk1-1",
    "category": "gk1",
    "order": 1,
    "title": "Đề số 1",
    "desc": "Trường THCS Tam Hiệp - Hà Nội",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1jP7XYY_g8ADHETy_q89iPTtNEeEy_p7L/preview",
    "docViewUrl": "https://drive.google.com/file/d/1jP7XYY_g8ADHETy_q89iPTtNEeEy_p7L/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1k_wdKCHuejdthReF1VJSCJYiSBYknB6K/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1k_wdKCHuejdthReF1VJSCJYiSBYknB6K/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1vynDjjZR8rO25tsVdT37p2GR25f7cb_O/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (5 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.5,
              "prompt": "Nhập nghiệm dương lớn nhất của phương trình ở câu b"
            },
            {
              "label": "Bài 2",
              "points": 1.5,
              "prompt": "Nhập hoành độ x trong nghiệm (x; y) của hệ phương trình câu a"
            },
            {
              "label": "Bài 3",
              "points": 3.0,
              "prompt": "Nhập số hộp bút bi tối đa Dũng có thể mua ở câu 1"
            },
            {
              "label": "Bài 4",
              "points": 3.5,
              "prompt": "Nhập quãng đường AC ở câu 1a (làm tròn đến hàng đơn vị)"
            },
            {
              "label": "Bài 5",
              "points": 0.5,
              "prompt": "Nhập số tiền cần tăng thêm (nghìn đồng) để doanh thu lớn nhất"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "2",
        "2",
        "5",
        "563",
        "50"
      ]
    }
  },
  {
    "id": "gk1-2",
    "category": "gk1",
    "order": 2,
    "title": "Đề số 2",
    "desc": "Trường THCS Nguyễn Du - Đà Nẵng",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1hFR23cIwJ8Kn5E5gWpnGDgeNnHDJGWsc/preview",
    "docViewUrl": "https://drive.google.com/file/d/1hFR23cIwJ8Kn5E5gWpnGDgeNnHDJGWsc/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1DHWWbfPV46qJG-TpHRmu5nZrLNlDuHty/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1DHWWbfPV46qJG-TpHRmu5nZrLNlDuHty/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1kSmFYzzqFXuEJNINVUOr85GA9sso2Gxo/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (8 câu)",
          "count": 8,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "Phần II · Trắc nghiệm Đúng / Sai (1 câu)",
          "count": 1,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "Phần III · Trắc nghiệm trả lời ngắn (1 câu)",
          "count": 1,
          "pointsPerQ": 0.5,
          "prompts": [
            "Nhập từ điền vào chỗ trống quy luật nhân bất đẳng thức với số âm"
          ]
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (6 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.0,
              "prompt": "Nhập tổng giá trị x + y của cặp nghiệm thỏa mãn phương trình"
            },
            {
              "label": "Bài 2",
              "points": 1.0,
              "prompt": "Nhập giá trị căn bậc hai dương của 45,9 làm tròn 1 chữ số thập phân"
            },
            {
              "label": "Bài 3",
              "points": 2.0,
              "prompt": "Nhập tổng các nghiệm x của phương trình ở câu a"
            },
            {
              "label": "Bài 4",
              "points": 0.5,
              "prompt": "Nhập số ngày đội 1 hoàn thành công việc khi làm riêng"
            },
            {
              "label": "Bài 5",
              "points": 1.5,
              "prompt": "Nhập nghiệm nguyên nhỏ nhất thỏa mãn bất phương trình ở câu b"
            },
            {
              "label": "Bài 6",
              "points": 1.0,
              "prompt": "Nhập giá trị biểu thức thu gọn của câu a khi tính toán"
            }
          ],
          "count": 6
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "B",
        "D",
        "A",
        "C",
        "D",
        "B",
        "C",
        "B"
      ],
      "tf": [
        [
          "S",
          "Đ",
          "S"
        ]
      ],
      "short": [
        "-1",
        "2",
        "6,8",
        "-5",
        "20",
        "4",
        "3"
      ]
    }
  },
  {
    "id": "gk1-3",
    "category": "gk1",
    "order": 3,
    "title": "Đề số 3",
    "desc": "Trường THCS Lý Tự Trọng - Đà Nẵng",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1n8JL-8xccFTMum2E8uFhCW41eNxqG9O1/preview",
    "docViewUrl": "https://drive.google.com/file/d/1n8JL-8xccFTMum2E8uFhCW41eNxqG9O1/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1vYEJmhlJlpRlKCRTu9HsjK3coISvBci-/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1vYEJmhlJlpRlKCRTu9HsjK3coISvBci-/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1wzuiX7FWjboOCDIEjJKVA-Wj9xhL0p3g/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (5 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.0,
              "prompt": "Nhập giá trị số nguyên của bất đẳng thức x"
            },
            {
              "label": "Bài 2",
              "points": 1.5,
              "prompt": "Nhập số nghiệm của hệ phương trình ở câu a"
            },
            {
              "label": "Bài 3",
              "points": 1.5,
              "prompt": "Nhập giá trị x trong nghiệm của hệ phương trình câu a"
            },
            {
              "label": "Bài 4",
              "points": 2.0,
              "prompt": "Nhập nghiệm lớn nhất của phương trình ở câu a"
            },
            {
              "label": "Bài 5",
              "points": 1.0,
              "prompt": "Nhập thể tích dung dịch HCl 8% cần dùng (ml, làm tròn 1 chữ số thập phân)"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "B",
        "D",
        "B",
        "A",
        "B",
        "D",
        "A",
        "C",
        "A",
        "C",
        "C",
        "D"
      ],
      "tf": [],
      "short": [
        "-2",
        "0",
        "1",
        "3",
        "15,9"
      ]
    }
  },
  {
    "id": "gk1-4",
    "category": "gk1",
    "order": 4,
    "title": "Đề số 4",
    "desc": "Trường THCS Lý Thường Kiệt - TP HCM",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1F2EFBLYWKdWaSSgCRteSJSNML-AUodsE/preview",
    "docViewUrl": "https://drive.google.com/file/d/1F2EFBLYWKdWaSSgCRteSJSNML-AUodsE/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1fLgUGEaxHUMEgkuQooyPI1b91WH_XNPi/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1fLgUGEaxHUMEgkuQooyPI1b91WH_XNPi/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1koP6AgUC6s_7f-7Qfzuzg-ja-4VLzQkK/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (4 câu)",
          "count": 4,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "Phần II · Trắc nghiệm Đúng / Sai (1 câu)",
          "count": 1,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "Phần III · Trắc nghiệm trả lời ngắn (4 câu)",
          "count": 4,
          "pointsPerQ": 0.5,
          "prompts": [
            "Nhập nghiệm lớn nhất của phương trình 2x(3x – 1) + 6x – 2 = 0",
            "Nhập hệ số của a sau khi nhân hai vế bất đẳng thức với -7",
            "Trong tam giác ABC vuông tại B, nhập tỉ số lượng giác sinA",
            "Cho tam giác ABC vuông tại A có AB = 3, BC = 5. Nhập giá trị tanC"
          ]
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (5 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.0,
              "prompt": "Nhập hoành độ x của nghiệm hệ phương trình trong Bài 1"
            },
            {
              "label": "Bài 2",
              "points": 2.0,
              "prompt": "Nhập nghiệm nguyên lớn nhất của bất phương trình ở Bài 2c"
            },
            {
              "label": "Bài 3",
              "points": 1.0,
              "prompt": "Nhập số học sinh nam của lớp 9A"
            },
            {
              "label": "Bài 4",
              "points": 2.0,
              "prompt": "Nhập chiều cao của cây trong Bài 4b (m, làm tròn 1 chữ số thập phân)"
            },
            {
              "label": "Bài 5",
              "points": 1.0,
              "prompt": "Nhập nghiệm của phương trình ở Bài 5"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "D",
        "B",
        "A",
        "C"
      ],
      "tf": [
        [
          "Đ",
          "S",
          "Đ",
          "S"
        ]
      ],
      "short": [
        "1",
        "-7",
        "0,6",
        "0,75",
        "1",
        "-8",
        "28",
        "3,3",
        "225"
      ]
    }
  },
  {
    "id": "gk1-5",
    "category": "gk1",
    "order": 5,
    "title": "Đề số 5",
    "desc": "Trường THCS Quế Thuận - Đà Nẵng",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1l2s4BHe-N51-KT-fxL0bVqtbQ1xhVdZO/preview",
    "docViewUrl": "https://drive.google.com/file/d/1l2s4BHe-N51-KT-fxL0bVqtbQ1xhVdZO/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1BaC5TNZTnY8ZkNGOk4oZnTfvX_dS-zhr/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1BaC5TNZTnY8ZkNGOk4oZnTfvX_dS-zhr/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1u_NvpFDRKb44uXbYymBMbd9kec90gw5q/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (5 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.0,
              "prompt": "Nhập hệ số a của phương trình bậc nhất hai ẩn"
            },
            {
              "label": "Bài 2",
              "points": 2.0,
              "prompt": "Nhập số sách ở ngăn thứ nhất lúc đầu"
            },
            {
              "label": "Bài 3",
              "points": 1.0,
              "prompt": "Nhập giá trị biểu thức chứng minh"
            },
            {
              "label": "Bài 4",
              "points": 1.0,
              "prompt": "Nhập số lượng tỉ số lượng giác cần biến đổi"
            },
            {
              "label": "Bài 5",
              "points": 2.0,
              "prompt": "Nhập độ dài đường cao AH (cm)"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "C",
        "D",
        "B",
        "A",
        "D",
        "D",
        "C",
        "C",
        "B",
        "A",
        "D",
        "D"
      ],
      "tf": [],
      "short": [
        "2",
        "180",
        "1",
        "4",
        "4,8"
      ]
    }
  },
  {
    "id": "gk1-6",
    "category": "gk1",
    "order": 6,
    "title": "Đề số 6",
    "desc": "Trường THCS Ngô Gia Tự - Hà Nội",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1u_NzQxAuG4CZ83vxQkQZDiwiXAGFuLRR/preview",
    "docViewUrl": "https://drive.google.com/file/d/1u_NzQxAuG4CZ83vxQkQZDiwiXAGFuLRR/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1itP_DIp9nr-4Q23qS3oD755-cTshqQ-j/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1itP_DIp9nr-4Q23qS3oD755-cTshqQ-j/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1pxX7CC8fVykS3IiU3AfjAxj-Tfd0I7Ed/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (5 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 3.0,
              "prompt": "Giải phương trình 2x + 1 = 0 (trả lời nghiệm x dưới dạng số, nếu có nhiều nghiệm chọn nghiệm nguyên dương hoặc nghiệm lớn hơn)"
            },
            {
              "label": "Bài 2",
              "points": 3.0,
              "prompt": "Tính số áo mà tổ phải may theo dự định ở Bài 2.1 (làm tròn đến hàng đơn vị)"
            },
            {
              "label": "Bài 3",
              "points": 1.0,
              "prompt": "Tính chiều cao tháp Eiffel ở Bài 3 (làm tròn đến hàng đơn vị)"
            },
            {
              "label": "Bài 4",
              "points": 2.5,
              "prompt": "Tính độ dài cạnh BC trong Bài 4a (làm tròn đến hàng đơn vị)"
            },
            {
              "label": "Bài 5",
              "points": 0.5,
              "prompt": "Tìm chiều rộng x để diện tích vườn hoa lớn nhất trong Bài 5 (làm tròn đến hàng đơn vị)"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "3",
        "1250",
        "323",
        "10",
        "15"
      ]
    }
  },
  {
    "id": "gk1-7",
    "category": "gk1",
    "order": 7,
    "title": "Đề số 7",
    "desc": "Trường TH&THCS Nguyễn Du - Quảng Nam",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1LoWL3uIZJB4M8ZOv8HMd4NtCfXb-Jkmw/preview",
    "docViewUrl": "https://drive.google.com/file/d/1LoWL3uIZJB4M8ZOv8HMd4NtCfXb-Jkmw/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1M8guxeUNbI8sA04RBvJCami0k0da3b6D/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1M8guxeUNbI8sA04RBvJCami0k0da3b6D/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1VwNgE1e1IFXEmfQISMMJEv6xhrpgJCq4/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (4 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu 1",
              "points": 2.0,
              "prompt": "Nhập nghiệm lớn nhất của phương trình ở câu c dưới dạng số thập phân tối giản"
            },
            {
              "label": "Câu 2",
              "points": 2.0,
              "prompt": "Nhập giá tiền của một cuốn sách mới (đơn vị nghìn đồng)"
            },
            {
              "label": "Câu 3",
              "points": 2.5,
              "prompt": "Nhập độ dài đoạn thẳng EF (cm)"
            },
            {
              "label": "Câu 4",
              "points": 0.5,
              "prompt": "Nhập giá trị biểu thức x^2+y^2-2xy khi x=2 và y=2"
            }
          ],
          "count": 4
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "A",
        "C",
        "B",
        "B",
        "D",
        "D",
        "B",
        "C",
        "D",
        "C",
        "A",
        "B"
      ],
      "tf": [],
      "short": [
        "2,25",
        "20",
        "2,4",
        "0"
      ]
    }
  },
  {
    "id": "gk1-8",
    "category": "gk1",
    "order": 8,
    "title": "Đề số 8",
    "desc": "Trường THCS Phan Bội Châu - Quảng Nam",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1_OA-_ESr7Mg4XMNAR06NkLscsKYlNiHn/preview",
    "docViewUrl": "https://drive.google.com/file/d/1_OA-_ESr7Mg4XMNAR06NkLscsKYlNiHn/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1NGZ5Als5T3a-nEQBfYy4HqAxIsZrCAd8/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1NGZ5Als5T3a-nEQBfYy4HqAxIsZrCAd8/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1SHiUOeKxCW8kyxYL_S8MoQMipVIkNh-B/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (6 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.0,
              "prompt": "Nhập giá trị hệ số a của phương trình bậc nhất hai ẩn trong câu a"
            },
            {
              "label": "Bài 2",
              "points": 1.5,
              "prompt": "Nhập hoành độ x trong nghiệm của hệ phương trình ở câu b (dưới dạng phân số tối giản)"
            },
            {
              "label": "Bài 3",
              "points": 1.0,
              "prompt": "Nhập nghiệm x của phương trình đã cho"
            },
            {
              "label": "Bài 4",
              "points": 1.5,
              "prompt": "Nhập nghiệm nguyên nhỏ nhất thỏa mãn bất phương trình ở câu b"
            },
            {
              "label": "Bài 5",
              "points": 1.0,
              "prompt": "Nhập giá trị số nguyên đứng trước căn của biểu thức A sau khi tính"
            },
            {
              "label": "Bài 6",
              "points": 1.0,
              "prompt": "Nhập số học sinh dự thi của trường A"
            }
          ],
          "count": 6
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "B",
        "C",
        "C",
        "B",
        "C",
        "D",
        "D",
        "C",
        "D",
        "C",
        "C",
        "C"
      ],
      "tf": [],
      "short": [
        "1,5",
        "-0,8",
        "0",
        "4",
        "2",
        "150"
      ]
    }
  },
  {
    "id": "gk1-9",
    "category": "gk1",
    "order": 9,
    "title": "Đề số 9",
    "desc": "Trường THCS Thạch Khê - Hà Tĩnh",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1doHcnf7C2S7taPrR5VjPvXnn-WzxM3cD/preview",
    "docViewUrl": "https://drive.google.com/file/d/1doHcnf7C2S7taPrR5VjPvXnn-WzxM3cD/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/114VoLWv7hpTWYjzoQzWiUxxJbzPEHgzE/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/114VoLWv7hpTWYjzoQzWiUxxJbzPEHgzE/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1GE86cBEQvkkjRiIdXZCyiQCR8xaFljOz/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (8 câu)",
          "count": 8,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (6 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu 9",
              "points": 2.0,
              "prompt": "Nhập hoành độ x của nghiệm hệ phương trình"
            },
            {
              "label": "Câu 10",
              "points": 2.0,
              "prompt": "Nhập nghiệm x của phương trình phân thức"
            },
            {
              "label": "Câu 11",
              "points": 2.0,
              "prompt": "Nhập số quyển sách học sinh đã mua"
            },
            {
              "label": "Câu 12",
              "points": 1.0,
              "prompt": "Nhập độ dài MH (làm tròn đến hàng phần trăm)"
            },
            {
              "label": "Câu 13",
              "points": 0.5,
              "prompt": "Nhập độ dài BC của cây cầu (làm tròn đến hàng phần trăm, làm tròn đến hàng đơn vị do giới hạn kí tự)"
            },
            {
              "label": "Câu 14",
              "points": 0.5,
              "prompt": "Nhập chi phí thuê nhân công thấp nhất tính theo triệu đồng"
            }
          ],
          "count": 6
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "B",
        "D",
        "D",
        "C",
        "A",
        "A",
        "C",
        "B"
      ],
      "tf": [],
      "short": [
        "1",
        "1",
        "12",
        "1,99",
        "73",
        "135"
      ]
    }
  },
  {
    "id": "gk1-10",
    "category": "gk1",
    "order": 10,
    "title": "Đề số 10",
    "desc": "Trường THCS Hoài Nhơn Bắc - Gia Lai",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1Nn5G9B-QhBsKO6Xnf6pHLRP2c7FVCLZb/preview",
    "docViewUrl": "https://drive.google.com/file/d/1Nn5G9B-QhBsKO6Xnf6pHLRP2c7FVCLZb/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1yq_g3EN5PfOkS0zD_0QHy_o0AD3eSXDx/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1yq_g3EN5PfOkS0zD_0QHy_o0AD3eSXDx/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1STTLlfmH4cgC0Ftg8aJpmDwURdiBxKUv/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (32 câu)",
          "count": 32,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "Phần II · Trắc nghiệm Đúng / Sai (4 câu)",
          "count": 4,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "Phần III · Trắc nghiệm trả lời ngắn (8 câu)",
          "count": 8,
          "pointsPerQ": 0.5,
          "prompts": [
            "",
            "",
            "Hỏi một người có 120 nghìn đồng thì có thể di chuyển được tối đa bao nhiêu kilômét?",
            "Hỏi chân thang cách chân tường bao nhiêu mét?",
            "",
            "",
            "Hỏi một người có 120 nghìn đồng thì có thể di chuyển được tối đa bao nhiêu kilômét?",
            "Hỏi chân thang cách chân tường bao nhiêu mét?"
          ]
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (4 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu 19",
              "points": 1.5,
              "prompt": "Hỏi theo kế hoạch, tổ A phải làm bao nhiêu sản phẩm?"
            },
            {
              "label": "Câu 20",
              "points": 1.5,
              "prompt": "Tính độ dài cạnh AC (làm tròn đến hàng đơn vị)"
            },
            {
              "label": "Câu 19",
              "points": 1.5,
              "prompt": "Hỏi theo kế hoạch, tổ A phải làm bao nhiêu sản phẩm?"
            },
            {
              "label": "Câu 20",
              "points": 1.5,
              "prompt": "Tính độ dài cạnh AC (làm tròn đến hàng đơn vị)"
            }
          ],
          "count": 4
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "A",
        "D",
        "C",
        "B",
        "C",
        "B",
        "A",
        "C",
        "B",
        "A",
        "D",
        "D",
        "C",
        "B",
        "A",
        "D",
        "C",
        "B",
        "A",
        "D",
        "C",
        "B",
        "A",
        "D",
        "D",
        "D",
        "A",
        "A",
        "C",
        "B",
        "C",
        "B"
      ],
      "tf": [
        [
          "Đ",
          "Đ",
          "S",
          "S"
        ],
        [
          "S",
          "Đ",
          "S",
          "Đ"
        ],
        [
          "S",
          "S",
          "Đ",
          "Đ"
        ],
        [
          "Đ",
          "S",
          "Đ",
          "S"
        ]
      ],
      "short": [
        "4",
        "3",
        "7",
        "1,7",
        "3",
        "4",
        "8",
        "1,7",
        "300",
        "6",
        "300",
        "6"
      ]
    }
  },
  {
    "id": "ck1-1",
    "category": "ck1",
    "order": 1,
    "title": "Đề số 1",
    "desc": "Trường THCS Tân Triều - Hà Nội",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1AEtnn_tc6xLQH4Hbk2rkS8ImnnJuUYx6/preview",
    "docViewUrl": "https://drive.google.com/file/d/1AEtnn_tc6xLQH4Hbk2rkS8ImnnJuUYx6/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1p3X08CJHQ5tnjszIM-BXc74HeBty0EN0/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1p3X08CJHQ5tnjszIM-BXc74HeBty0EN0/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1eCuaB-_OOh-uK4jeBm2Vfn1A1ZCtmeZF/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (5 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu 1",
              "points": 1.0,
              "prompt": "Nhập số lượng câu hỏi trong bài 1"
            },
            {
              "label": "Câu 2",
              "points": 2.0,
              "prompt": "Nhập giá trị x nguyên lớn nhất"
            },
            {
              "label": "Câu 3",
              "points": 2.5,
              "prompt": "Nhập số tuần cần duy trì ít nhất để đạt mục tiêu"
            },
            {
              "label": "Câu 4",
              "points": 4.0,
              "prompt": "Nhập diện tích lối đi hình vành khăn (m2, làm tròn đến hàng đơn vị)"
            },
            {
              "label": "Câu 5",
              "points": 0.5,
              "prompt": "Nhập mức giá vé mới để rạp phim đạt doanh thu lớn nhất (nghìn đồng)"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "2",
        "3",
        "9",
        "1728",
        "125"
      ]
    }
  },
  {
    "id": "ck1-2",
    "category": "ck1",
    "order": 2,
    "title": "Đề số 2",
    "desc": "Trường THCS Nghĩa An - Nghệ An",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1NjRj2mKFJ5Bss_ZkUo331AqXFOwqgDIN/preview",
    "docViewUrl": "https://drive.google.com/file/d/1NjRj2mKFJ5Bss_ZkUo331AqXFOwqgDIN/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1hvvjMdJVS23J1RKXvvBCtI6rb5qpnJ-N/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1hvvjMdJVS23J1RKXvvBCtI6rb5qpnJ-N/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1NFNk1Iv0zn31aIExYWMEs6egfG78Ya1J/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (10 câu)",
          "count": 10,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "Phần II · Trắc nghiệm Đúng / Sai (1 câu)",
          "count": 1,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "Phần III · Trắc nghiệm trả lời ngắn (1 câu)",
          "count": 1,
          "pointsPerQ": 0.5
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (4 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu 1",
              "points": 2.5,
              "prompt": "Nhập nghiệm của bất phương trình ở câu c (nhập giá trị nguyên)"
            },
            {
              "label": "Câu 2",
              "points": 1.0,
              "prompt": "Nhập số cuốn sách lớp 9A đã quyên góp"
            },
            {
              "label": "Câu 3",
              "points": 2.0,
              "prompt": "Nhập độ dài bán kính R nếu cho AH = 3 và AO = 12 (ví dụ số nguyên)"
            },
            {
              "label": "Câu 4",
              "points": 0.5,
              "prompt": "Nhập số máy móc công ty nên sử dụng để chi phí thấp nhất"
            }
          ],
          "count": 4
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "A",
        "A",
        "A",
        "A",
        "B",
        "A",
        "A",
        "A",
        "A",
        "A"
      ],
      "tf": [
        [
          "Đ",
          "Đ",
          "S",
          "S"
        ]
      ],
      "short": [
        "2",
        "1",
        "140",
        "6",
        "5"
      ]
    }
  },
  {
    "id": "ck1-3",
    "category": "ck1",
    "order": 3,
    "title": "Đề số 3",
    "desc": "Trường THCS Tương Bình Hiệp - TP HCM",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1NKF4tE4foaokQAk-Vnvnevks3XjG4Aij/preview",
    "docViewUrl": "https://drive.google.com/file/d/1NKF4tE4foaokQAk-Vnvnevks3XjG4Aij/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1gtcicVKzQXybJOly2mdfSnVVwOkUJPO0/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1gtcicVKzQXybJOly2mdfSnVVwOkUJPO0/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1oWhJnVH9NelTFAIFWKujChdIP7_kurqc/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (8 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu 1",
              "points": 0.5,
              "prompt": "Nhap so luong gia tri la nghiem cua bat phuong trinh"
            },
            {
              "label": "Câu 2",
              "points": 0.75,
              "prompt": "Nhap so luong dieu kien nguyen duong cua x"
            },
            {
              "label": "Câu 3",
              "points": 0.25,
              "prompt": "Nhap so nghiem cua phuong trinh"
            },
            {
              "label": "Câu 4",
              "points": 2.5,
              "prompt": "Nhap gia tri cau a (lam tron den hang don vi)"
            },
            {
              "label": "Câu 5",
              "points": 1.25,
              "prompt": "Tinh do dai canh NP theo cm"
            },
            {
              "label": "Câu 6",
              "points": 1.25,
              "prompt": "Tinh so do goc BOD theo do"
            },
            {
              "label": "Câu 7",
              "points": 1.0,
              "prompt": "Tinh van toc xe oto theo km/h"
            },
            {
              "label": "Câu 8",
              "points": 2.5,
              "prompt": "Nhap so do goc DOE theo do"
            }
          ],
          "count": 8
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "1",
        "0",
        "2",
        "0",
        "5",
        "80",
        "55",
        "90"
      ]
    }
  },
  {
    "id": "ck1-4",
    "category": "ck1",
    "order": 4,
    "title": "Đề số 4",
    "desc": "Trường THCS Nguyễn Du - Đà Nẵng",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1VAU3OByG8JF9u6_jDDT65_x_EXwqHqus/preview",
    "docViewUrl": "https://drive.google.com/file/d/1VAU3OByG8JF9u6_jDDT65_x_EXwqHqus/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1vZOq_VMhlWq5kCRk-CJkX9k4lZBBTKIk/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1vZOq_VMhlWq5kCRk-CJkX9k4lZBBTKIk/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1xG4Y-Fu99KnszxPgMHbED56tEOjeRRUi/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (6 câu)",
          "count": 6,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "Phần II · Trắc nghiệm Đúng / Sai (1 câu)",
          "count": 1,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (6 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.5,
              "prompt": "Nhập giá trị của hệ số a trong phương trình bậc nhất hai ẩn"
            },
            {
              "label": "Bài 2",
              "points": 2.0,
              "prompt": "Nhập giá trị của cos 53 độ 16 phút (làm tròn 1 chữ số thập phân)"
            },
            {
              "label": "Bài 3",
              "points": 1.0,
              "prompt": "Nhập số đo của cung lớn EH bằng độ"
            },
            {
              "label": "Bài 4",
              "points": 1.0,
              "prompt": "Nhập kết quả giá trị của biểu thức ở câu b"
            },
            {
              "label": "Bài 5",
              "points": 0.75,
              "prompt": "Nhập khoảng cách giữa hai xe thu gom phế thải theo mét (làm tròn hàng đơn vị)"
            },
            {
              "label": "Bài 6",
              "points": 0.75,
              "prompt": "Nhập số lượng các đại lượng cần biết của nêm góc để tính diện tích"
            }
          ],
          "count": 6
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "B",
        "B",
        "A",
        "B",
        "C",
        "C"
      ],
      "tf": [
        [
          "Đ",
          "S",
          "S"
        ]
      ],
      "short": [
        "-1",
        "0,6",
        "300",
        "5",
        "45",
        "3"
      ]
    }
  },
  {
    "id": "ck1-5",
    "category": "ck1",
    "order": 5,
    "title": "Đề số 5",
    "desc": "Trường THCS Lý Tự Trọng - Đà Nẵng",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/19zN_hhjkdYGDyLgMqkDNw0U5LLIMdTD8/preview",
    "docViewUrl": "https://drive.google.com/file/d/19zN_hhjkdYGDyLgMqkDNw0U5LLIMdTD8/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/12uZHucU-zLPVqA-DdAV9xkjE-vtZYg0Z/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/12uZHucU-zLPVqA-DdAV9xkjE-vtZYg0Z/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1cCVyYbHFRJcNDz7ifsrTVhRwmniY6IgX/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (5 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 2.0,
              "prompt": "Nhập giá trị số nguyên tối thiểu của x thỏa mãn điều kiện xác định"
            },
            {
              "label": "Bài 2",
              "points": 1.0,
              "prompt": "Nhập kết quả rút gọn của biểu thức b với 1 < x < 5"
            },
            {
              "label": "Bài 3",
              "points": 1.0,
              "prompt": "Nhập độ dài cạnh huyền BC (cm, làm tròn 1 chữ số thập phân)"
            },
            {
              "label": "Bài 4",
              "points": 2.0,
              "prompt": "Nhập diện tích miếng bánh pizza quạt tròn (cm2, làm tròn 1 chữ số thập phân)"
            },
            {
              "label": "Bài 5",
              "points": 1.0,
              "prompt": "Nhập số ki-lô-mét độ dài đường mới giảm so với đường cũ (làm tròn 2 chữ số thập phân)"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "C",
        "D",
        "A",
        "B",
        "B",
        "C",
        "A",
        "D",
        "C",
        "B",
        "D",
        "A"
      ],
      "tf": [],
      "short": [
        "-2",
        "4",
        "6,3",
        "75,4",
        "9,44"
      ]
    }
  },
  {
    "id": "ck1-6",
    "category": "ck1",
    "order": 6,
    "title": "Đề số 6",
    "desc": "Sở GD&ĐT Bắc Ninh",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1dTcD2CwyAkM-8mMFMOAT5WS7CSrabA38/preview",
    "docViewUrl": "https://drive.google.com/file/d/1dTcD2CwyAkM-8mMFMOAT5WS7CSrabA38/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/158RG4aLSL7aP4my8RNHiElpYlbtxYC42/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/158RG4aLSL7aP4my8RNHiElpYlbtxYC42/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1bbrJWrrwnAXJgH_vzU5KnWb1BqimXzog/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (16 câu)",
          "count": 16,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (4 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu 1",
              "points": 2.5,
              "prompt": "Nhập giá trị của x thỏa mãn phương trình ở câu a"
            },
            {
              "label": "Câu 2",
              "points": 1.0,
              "prompt": "Tính số học sinh nộp bài kiểm tra bằng hai tờ giấy"
            },
            {
              "label": "Câu 3",
              "points": 2.0,
              "prompt": "Nhập số câu hỏi hoặc giữ chỗ phần hình học"
            },
            {
              "label": "Câu 4",
              "points": 0.5,
              "prompt": "Hỏi hợp tác xã nên định mức giá bán mới là bao nhiêu nghìn đồng để đạt doanh thu lớn nhất?"
            }
          ],
          "count": 4
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "B",
        "A",
        "C",
        "B",
        "A",
        "D",
        "B",
        "A",
        "D",
        "A",
        "B",
        "A",
        "A",
        "B",
        "C",
        "C"
      ],
      "tf": [],
      "short": [
        "10",
        "9",
        "0",
        "15"
      ]
    }
  },
  {
    "id": "ck1-7",
    "category": "ck1",
    "order": 7,
    "title": "Đề số 7",
    "desc": "Trường THCS Nguyễn Trãi - Quảng Nam",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1O7naALxMnllhdhFyyTleMvIftm0zbgQC/preview",
    "docViewUrl": "https://drive.google.com/file/d/1O7naALxMnllhdhFyyTleMvIftm0zbgQC/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1n4GTVTSlh9bkd3VI8xe4dTuS0r2ECCC6/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1n4GTVTSlh9bkd3VI8xe4dTuS0r2ECCC6/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1wkck1J2XJRBDAK56fzEcpzLYz77J2kDk/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (4 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 2.0,
              "prompt": "Nhập giá trị số nguyên lớn nhất thỏa mãn nghiệm của bất phương trình"
            },
            {
              "label": "Bài 2",
              "points": 2.5,
              "prompt": "Nhập chiều rộng của khúc sông (mét, làm tròn đến số nguyên)"
            },
            {
              "label": "Bài 3",
              "points": 1.5,
              "prompt": "Nhập độ dài cung tròn 120 độ (cm, làm tròn 1 chữ số thập phân)"
            },
            {
              "label": "Bài 4",
              "points": 1.0,
              "prompt": "Nhập giá trị của biểu thức P khi x thỏa mãn điều kiện"
            }
          ],
          "count": 4
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "A",
        "B",
        "B",
        "D",
        "D",
        "C",
        "C",
        "B",
        "C",
        "A",
        "D",
        "A"
      ],
      "tf": [],
      "short": [
        "2",
        "282",
        "20,9",
        "1"
      ]
    }
  },
  {
    "id": "ck1-8",
    "category": "ck1",
    "order": 8,
    "title": "Đề số 8",
    "desc": "Trường THCS Mỹ Tiến - Nam Định",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1vYGOAPW6_KhCi-Ud_wxN5y-ReOREXqHR/preview",
    "docViewUrl": "https://drive.google.com/file/d/1vYGOAPW6_KhCi-Ud_wxN5y-ReOREXqHR/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1EjxfjCTOUrT3yl5YpGzEuYfvn4KYhrkY/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1EjxfjCTOUrT3yl5YpGzEuYfvn4KYhrkY/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1Rv85INBUhySadqoAiZartweMr1tTA8AE/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (8 câu)",
          "count": 8,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "Phần II · Trắc nghiệm Đúng / Sai (1 câu)",
          "count": 1,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (6 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.5,
              "prompt": "Nhập giá trị biểu thức sau khi rút gọn câu a"
            },
            {
              "label": "Bài 2",
              "points": 1.5,
              "prompt": "Nhập thời gian vòi thứ nhất chảy một mình đầy bể (giờ)"
            },
            {
              "label": "Bài 4.1",
              "points": 1.0,
              "prompt": "Nhập diện tích phần tô đậm làm tròn một chữ số thập phân"
            },
            {
              "label": "Bài 4.2a",
              "points": 1.0,
              "prompt": "Nhập độ dài đoạn thẳng OH khi bán kính bằng 5 và OA bằng 10"
            },
            {
              "label": "Bài 4.2b",
              "points": 1.0,
              "prompt": "Nhập độ dài đoạn thẳng BC khi bán kính bằng 5"
            },
            {
              "label": "Bài 5",
              "points": 1.0,
              "prompt": "Nhập nghiệm của phương trình đã cho"
            }
          ],
          "count": 6
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "D",
        "D",
        "B",
        "A",
        "C",
        "B",
        "D",
        "A"
      ],
      "tf": [
        [
          "Đ",
          "Đ",
          "S",
          "Đ"
        ]
      ],
      "short": [
        "0",
        "12",
        "5,2",
        "5",
        "8,6",
        "2"
      ]
    }
  },
  {
    "id": "ck1-9",
    "category": "ck1",
    "order": 9,
    "title": "Đề số 9",
    "desc": "Trường TH&THCS Ninh Đông - Khánh Hòa",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1hGqzWWq5x02p6z5ybR3r13IulJWyZUwe/preview",
    "docViewUrl": "https://drive.google.com/file/d/1hGqzWWq5x02p6z5ybR3r13IulJWyZUwe/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/130dt1X1KA5mCGKdVV-VvU-5ccxkFiNLt/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/130dt1X1KA5mCGKdVV-VvU-5ccxkFiNLt/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/10ZNrQ_iBoswPArrESfrc4B4wL6DcrTVF/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (7 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu 1",
              "points": 0.5,
              "prompt": "Nhập tổng hệ số của a sau khi rút gọn so sánh"
            },
            {
              "label": "Câu 2",
              "points": 2.0,
              "prompt": "Nhập kết quả câu a của bài rút gọn"
            },
            {
              "label": "Câu 3",
              "points": 0.75,
              "prompt": "Nhập giá trị vế phải của phương trình khi thay nghiệm"
            },
            {
              "label": "Câu 4",
              "points": 2.0,
              "prompt": "Nhập nghiệm x lớn nhất trong câu a"
            },
            {
              "label": "Câu 5",
              "points": 1.0,
              "prompt": "Nhập số chiếc bút các bạn khối 9 đã mua"
            },
            {
              "label": "Câu 6",
              "points": 1.25,
              "prompt": "Nhập khoảng cách OC theo cm"
            },
            {
              "label": "Câu 7",
              "points": 2.5,
              "prompt": "Nhập tổng số đo các góc của tam giác vuông bằng độ"
            }
          ],
          "count": 7
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "2",
        "2",
        "4",
        "3",
        "400",
        "7",
        "180"
      ]
    }
  },
  {
    "id": "ck1-10",
    "category": "ck1",
    "order": 10,
    "title": "Đề số 10",
    "desc": "Trường THCS Quán Toan - Hải Phòng",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1u7e-TdeNUzDoILbkv5gB3iE_yjoHt7LZ/preview",
    "docViewUrl": "https://drive.google.com/file/d/1u7e-TdeNUzDoILbkv5gB3iE_yjoHt7LZ/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1Tu3q91kiFMqhOl_4xmXDTE1ixa33lu1y/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1Tu3q91kiFMqhOl_4xmXDTE1ixa33lu1y/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1ng_PE2BFxS2kbZRQpZYDJXKMulWgVyQG/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "Phần II · Trắc nghiệm Đúng / Sai (4 câu)",
          "count": 4,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "Phần III · Trắc nghiệm trả lời ngắn (6 câu)",
          "count": 6,
          "pointsPerQ": 0.5
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "A",
        "B",
        "C",
        "A",
        "B",
        "D",
        "A",
        "D",
        "B",
        "C",
        "A",
        "D"
      ],
      "tf": [
        [
          "Đ",
          "S",
          "Đ",
          "S"
        ],
        [
          "Đ",
          "S",
          "Đ",
          "Đ"
        ],
        [
          "S",
          "Đ",
          "Đ",
          "S"
        ],
        [
          "Đ",
          "Đ",
          "S",
          "S"
        ]
      ],
      "short": [
        "113",
        "2,25",
        "3,46",
        "5",
        "7,3",
        "2,5"
      ]
    }
  },
  {
    "id": "gk2-1",
    "category": "gk2",
    "order": 1,
    "title": "Đề số 1",
    "desc": "Trường THCS Động Đạt 1 - Thái Nguyên",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1fOo_7p2rl11ZAQjvji4DEjFEsxCTORhO/preview",
    "docViewUrl": "https://drive.google.com/file/d/1fOo_7p2rl11ZAQjvji4DEjFEsxCTORhO/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1-T0wHbry_GYWq5XgdFeTJHUAQBxs0MGn/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1-T0wHbry_GYWq5XgdFeTJHUAQBxs0MGn/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1yFory_IMkpPCFPmMt5BxDnXaCochEsF2/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (8 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.5,
              "prompt": "Nhập số lượng các điểm thuộc parabol (P) có tung độ bằng 4"
            },
            {
              "label": "Bài 2",
              "points": 1.0,
              "prompt": "Nhập nghiệm lớn nhất của phương trình ở câu b"
            },
            {
              "label": "Bài 3",
              "points": 1.0,
              "prompt": "Nhập nghiệm lớn nhất của phương trình (1) khi m = 2"
            },
            {
              "label": "Bài 4",
              "points": 1.5,
              "prompt": "Hỏi theo kế hoạch, mỗi ngày xưởng phải may bao nhiêu chiếc áo"
            },
            {
              "label": "Bài 5",
              "points": 1.5,
              "prompt": "Nhập số đo góc DHC theo độ"
            },
            {
              "label": "Bài 6",
              "points": 1.0,
              "prompt": "Nhập bình phương bán kính đường tròn ngoại tiếp tam giác đều ABC"
            },
            {
              "label": "Bài 7",
              "points": 2.0,
              "prompt": "Nhập số điểm chung của đường thẳng AO và đoạn thẳng MN"
            },
            {
              "label": "Bài 8",
              "points": 0.5,
              "prompt": "Nhập giá trị nhỏ nhất của biểu thức A"
            }
          ],
          "count": 8
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "2",
        "5",
        "3",
        "50",
        "100",
        "12",
        "1",
        "2"
      ]
    }
  },
  {
    "id": "gk2-2",
    "category": "gk2",
    "order": 2,
    "title": "Đề số 2",
    "desc": "Trường THCS Quế Thuận - Đà Nẵng",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1fIzjH3m9aYFHXSkqSidlDHBgSFKR_wTo/preview",
    "docViewUrl": "https://drive.google.com/file/d/1fIzjH3m9aYFHXSkqSidlDHBgSFKR_wTo/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1eoqLYydugRvKgIu-5M4_dt00-vnvBXw-/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1eoqLYydugRvKgIu-5M4_dt00-vnvBXw-/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1IeM3UpeHlPUYI8rikEkBZPjsylxhAQJ7/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (4 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 2.0,
              "prompt": "Tìm giá trị hoành độ dương của điểm thuộc đồ thị hàm số y = -x^2 có tung độ bằng 6 (làm tròn đến hàng đơn vị)"
            },
            {
              "label": "Bài 2",
              "points": 1.75,
              "prompt": "Cho phương trình x^2 + 5x - 6 = 0. Tính giá trị biểu thức 3x1 + 3x2 - 2x1x2 với x1, x2 là hai nghiệm"
            },
            {
              "label": "Bài 3",
              "points": 1.0,
              "prompt": "Một hình chữ nhật có chiều dài hơn chiều rộng 3m và diện tích bằng 40m2. Nhập chiều dài hình chữ nhật"
            },
            {
              "label": "Bài 4",
              "points": 2.25,
              "prompt": "Cho đường tròn tâm O đường kính AB. Số đo góc nội tiếp chắn nửa đường tròn bằng bao nhiêu độ?"
            }
          ],
          "count": 4
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "A",
        "B",
        "A",
        "B",
        "D",
        "A",
        "B",
        "C",
        "A",
        "D",
        "B",
        "C"
      ],
      "tf": [],
      "short": [
        "2",
        "-3",
        "8",
        "90"
      ]
    }
  },
  {
    "id": "gk2-3",
    "category": "gk2",
    "order": 3,
    "title": "Đề số 3",
    "desc": "Trường THCS Nguyễn Du - Đà Nẵng",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1hf2_6JGdmDJOmzmLz_njt1xXFmNsk9bn/preview",
    "docViewUrl": "https://drive.google.com/file/d/1hf2_6JGdmDJOmzmLz_njt1xXFmNsk9bn/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/16Y_Ior3Tv6YU8E6M4BrwJrE1TbtiZN6l/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/16Y_Ior3Tv6YU8E6M4BrwJrE1TbtiZN6l/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1Vh_U-vyhyyyFGVZX96S-Y8szXIt0KL3A/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (10 câu)",
          "count": 10,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "Phần II · Trắc nghiệm Đúng / Sai (1 câu)",
          "count": 1,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "Phần III · Trắc nghiệm trả lời ngắn (1 câu)",
          "count": 1,
          "pointsPerQ": 0.5,
          "prompts": [
            "Nhập hệ số k trong độ dài bán kính R = k.a của đường tròn ngoại tiếp tam giác đều cạnh a (làm tròn 2 chữ số thập phân)"
          ]
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (5 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.5,
              "prompt": "Nhập khoảng cách AB từ cột mốc biển báo đến bờ hồ (m, làm tròn 2 chữ số thập phân)"
            },
            {
              "label": "Bài 2",
              "points": 2.0,
              "prompt": "Nhập tích các nghiệm x1.x2 của phương trình x2 - 5x + 3 = 0"
            },
            {
              "label": "Bài 3",
              "points": 0.75,
              "prompt": "Nhập chiều dài mới của bức ảnh sau khi phóng to (cm)"
            },
            {
              "label": "Bài 4",
              "points": 1.0,
              "prompt": "Nhập số đo góc x trong tứ giác nội tiếp (độ)"
            },
            {
              "label": "Bài 5",
              "points": 1.75,
              "prompt": "Nhập số đo góc giữa hai đường thẳng AM và ED khi chúng vuông góc (độ)"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "B",
        "C",
        "A",
        "D",
        "B",
        "C",
        "A",
        "A",
        "C",
        "D"
      ],
      "tf": [
        [
          "S",
          "Đ"
        ]
      ],
      "short": [
        "0,58",
        "8,22",
        "3",
        "16",
        "76",
        "90"
      ]
    }
  },
  {
    "id": "gk2-4",
    "category": "gk2",
    "order": 4,
    "title": "Đề số 4",
    "desc": "Trường THCS Nguyễn Huệ - Đà Nẵng",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1YlMoiyQ6AOGayIIyeyS-3fHWi0oHsoek/preview",
    "docViewUrl": "https://drive.google.com/file/d/1YlMoiyQ6AOGayIIyeyS-3fHWi0oHsoek/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/16f0sLCbr0HeIGFCLsR8cpqh0KAGV10an/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/16f0sLCbr0HeIGFCLsR8cpqh0KAGV10an/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1_kl57yooKyeIK3LJ50qonjjd2LRFnKSz/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "Phần II · Trắc nghiệm Đúng / Sai (1 câu)",
          "count": 1,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "Phần III · Trắc nghiệm trả lời ngắn (2 câu)",
          "count": 2,
          "pointsPerQ": 0.5,
          "prompts": [
            "Nhập số lượng lý do chính giúp định lý Viète giải nhanh bài toán nghiệm",
            "Nhập số đo cung bị chắn theo độ"
          ]
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (5 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.5,
              "prompt": "Nhập giá trị y của hàm số tại x = 2"
            },
            {
              "label": "Bài 2",
              "points": 1.0,
              "prompt": "Nhập tích hai nghiệm của phương trình"
            },
            {
              "label": "Bài 3",
              "points": 1.0,
              "prompt": "Nhập số đo góc ADC theo độ"
            },
            {
              "label": "Bài 4",
              "points": 0.5,
              "prompt": "Nhập số đo góc của phép quay thuận chiều thứ nhất tâm O (độ)"
            },
            {
              "label": "Bài 5",
              "points": 1.0,
              "prompt": "Nhập chu vi hình chữ nhật ban đầu (cm)"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "D",
        "A",
        "C",
        "B",
        "A",
        "C",
        "D",
        "A",
        "B",
        "D",
        "B",
        "C"
      ],
      "tf": [
        [
          "Đ",
          "S",
          "S",
          "Đ"
        ]
      ],
      "short": [
        "1",
        "80",
        "8",
        "-2",
        "80",
        "120",
        "32"
      ]
    }
  },
  {
    "id": "gk2-5",
    "category": "gk2",
    "order": 5,
    "title": "Đề số 5",
    "desc": "Trường THCS Lý Tự Trọng - Đà Nẵng",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1DKodXshF4iksvzePI_9iAB1kVj0Yqz2h/preview",
    "docViewUrl": "https://drive.google.com/file/d/1DKodXshF4iksvzePI_9iAB1kVj0Yqz2h/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1RqQgIGVoi0Dt3fJhQ7IU0wFiWDqTmCRl/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1RqQgIGVoi0Dt3fJhQ7IU0wFiWDqTmCRl/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1HRrv6nq_k0rbCDhQOklHW3OSxj2L0QTW/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (4 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.0,
              "prompt": "Nhập giá trị của tổng hai nghiệm x1 + x2 dựa vào định lí Viète cho phương trình x^2 - 5x + 6 = 0"
            },
            {
              "label": "Bài 2",
              "points": 1.0,
              "prompt": "Nhập tung độ đỉnh của parabol y = ax^2 khi x = 0"
            },
            {
              "label": "Bài 3",
              "points": 2.5,
              "prompt": "Nhập thời gian (giờ) học sinh khối lớp 9 làm riêng xong công việc"
            },
            {
              "label": "Bài 4",
              "points": 2.5,
              "prompt": "Nhập tổng số học sinh tham gia chạy cự li 100 mét"
            }
          ],
          "count": 4
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "A",
        "D",
        "C",
        "B",
        "B",
        "C",
        "B",
        "A",
        "B",
        "D",
        "B",
        "D"
      ],
      "tf": [],
      "short": [
        "5",
        "0",
        "2",
        "40"
      ]
    }
  },
  {
    "id": "gk2-6",
    "category": "gk2",
    "order": 6,
    "title": "Đề số 6",
    "desc": "Trường Ban Mai School - Hà Nội",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1Gw8JUFxdFkD_uEVxoGVkxQFrtDGVaUSF/preview",
    "docViewUrl": "https://drive.google.com/file/d/1Gw8JUFxdFkD_uEVxoGVkxQFrtDGVaUSF/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1wlMfOvWClnpei1E06h72ZDkjM4vPX06y/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1wlMfOvWClnpei1E06h72ZDkjM4vPX06y/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1opDMIdRqUEGDL30TwxdYxJSl-ytL--gJ/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (5 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 0.5,
              "prompt": "Hỏi lớp 9B có bao nhiêu học sinh?"
            },
            {
              "label": "Bài 2",
              "points": 2.0,
              "prompt": "Tìm số nguyên tố x thỏa mãn điều kiện của bài toán."
            },
            {
              "label": "Bài 3",
              "points": 1.5,
              "prompt": "Tính năng suất dự kiến theo kế hoạch ban đầu (số sản phẩm/giờ)."
            },
            {
              "label": "Bài 4",
              "points": 3.5,
              "prompt": "Tính số tiền doanh nghiệp cần chi để sản xuất 400 thùng (đơn vị nghìn đồng, làm tròn đến hàng đơn vị)."
            },
            {
              "label": "Bài 5",
              "points": 0.5,
              "prompt": "Bác Nghĩa phải bán với giá bao nhiêu (triệu đồng) để lợi nhuận cao nhất?"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "48",
        "2",
        "30",
        "1004",
        "21"
      ]
    }
  },
  {
    "id": "gk2-7",
    "category": "gk2",
    "order": 7,
    "title": "Đề số 7",
    "desc": "Trường THCS Mai Dịch - Hà Nội",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1_8iHOwK9914jtlp7JmnOSDHILqKPWfhU/preview",
    "docViewUrl": "https://drive.google.com/file/d/1_8iHOwK9914jtlp7JmnOSDHILqKPWfhU/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/19DkvXui6CrySuS069JiByyzkoUddC-KV/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/19DkvXui6CrySuS069JiByyzkoUddC-KV/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1u4LQ8YUltZzFJJoz1yROKdpDBbossVBg/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (5 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 2.0,
              "prompt": "Tìm giá trị số nguyên của x để P < 1"
            },
            {
              "label": "Bài 2",
              "points": 2.0,
              "prompt": "Hỏi theo kế hoạch, mỗi ngày bạn Quân phải làm bao nhiêu bài tập?"
            },
            {
              "label": "Bài 3",
              "points": 1.5,
              "prompt": "Sau bao lâu (giây) vật đó rơi xuống mặt đất"
            },
            {
              "label": "Bài 4",
              "points": 4.0,
              "prompt": "Quãng đường từ nhà Nam tới trường dài bao nhiêu mét (làm tròn đến hàng đơn vị)"
            },
            {
              "label": "Bài 5",
              "points": 0.5,
              "prompt": "Độ dài đoạn thẳng AM bằng bao nhiêu cm để diện tích trồng rau lớn nhất"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "3",
        "8",
        "10",
        "2210",
        "5"
      ]
    }
  },
  {
    "id": "gk2-8",
    "category": "gk2",
    "order": 8,
    "title": "Đề số 8",
    "desc": "Trường THCS Tuy Phước - Gia Lai",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1bSKwSS2EILCD8cCFwSOs9zRBKzMym4AH/preview",
    "docViewUrl": "https://drive.google.com/file/d/1bSKwSS2EILCD8cCFwSOs9zRBKzMym4AH/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/17ChML2i-tE3coWOd2oReZCSpQ5oFF7vH/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/17ChML2i-tE3coWOd2oReZCSpQ5oFF7vH/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1WeBgtWjknNbOHX4Yt6q5qZX9JYmrlZxx/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "Phần II · Trắc nghiệm Đúng / Sai (2 câu)",
          "count": 2,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "Phần III · Trắc nghiệm trả lời ngắn (4 câu)",
          "count": 4,
          "pointsPerQ": 0.5
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (3 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu 19",
              "points": 1.0,
              "prompt": "Nhập cỡ giày có tần số lớn nhất trong bảng tần số"
            },
            {
              "label": "Câu 20",
              "points": 0.5,
              "prompt": "Tìm giá trị x trong bảng số liệu"
            },
            {
              "label": "Câu 21",
              "points": 1.5,
              "prompt": "Nhập số đỉnh của đa giác tạo bởi tứ giác ABEF nội tiếp"
            }
          ],
          "count": 3
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "C",
        "B",
        "A",
        "D",
        "A",
        "D",
        "B",
        "A",
        "B",
        "C",
        "A",
        "C"
      ],
      "tf": [
        [
          "Đ",
          "Đ",
          "Đ",
          "S"
        ],
        [
          "Đ",
          "S",
          "S",
          "Đ"
        ]
      ],
      "short": [
        "18",
        "36",
        "120",
        "40",
        "38",
        "11",
        "4"
      ]
    }
  },
  {
    "id": "gk2-9",
    "category": "gk2",
    "order": 9,
    "title": "Đề số 9",
    "desc": "Trường THCS Phước Thạnh - TP HCM",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1wDAygC_-hfcZyYO24Gu7yLKemeKrUwHN/preview",
    "docViewUrl": "https://drive.google.com/file/d/1wDAygC_-hfcZyYO24Gu7yLKemeKrUwHN/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1uu2M3ISGMrdhbJ6sn7TDC8h24ZQFSHJq/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1uu2M3ISGMrdhbJ6sn7TDC8h24ZQFSHJq/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1auDoKrFa04lgI9y_ARP3p9vpITHQ_Saq/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (7 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu 1",
              "points": 1.5,
              "prompt": "Nhập tổng số hệ số a, b, c của phương trình x^2 - 5x + 6 = 0"
            },
            {
              "label": "Câu 2",
              "points": 1.0,
              "prompt": "Nhập tổng số câu hỏi nhỏ trong câu 2"
            },
            {
              "label": "Câu 3",
              "points": 1.5,
              "prompt": "Nhập số lượng tứ giác nội tiếp là hình vuông và hình chữ nhật"
            },
            {
              "label": "Câu 4",
              "points": 1.5,
              "prompt": "Nhập tung độ y của điểm thuộc đồ thị có hoành độ bằng 2"
            },
            {
              "label": "Câu 5",
              "points": 1.5,
              "prompt": "Tính giá trị biểu thức x1^2 + x2^2 cho phương trình x^2 - 3x + 1 = 0"
            },
            {
              "label": "Câu 6",
              "points": 1.0,
              "prompt": "Nhập giá trị của x (mét) để diện tích làm nhà là 108 m2"
            },
            {
              "label": "Câu 7",
              "points": 2.0,
              "prompt": "Nhập số giao điểm của đoạn thẳng AO với đường tròn (O)"
            }
          ],
          "count": 7
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "2",
        "2",
        "2",
        "4",
        "7",
        "3",
        "1"
      ]
    }
  },
  {
    "id": "gk2-10",
    "category": "gk2",
    "order": 10,
    "title": "Đề số 10",
    "desc": "Trường THCS Viện Lúa - Cần Thơ",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1jLfBZdsECCVwAEGbigjx6r1-v5jFkc58/preview",
    "docViewUrl": "https://drive.google.com/file/d/1jLfBZdsECCVwAEGbigjx6r1-v5jFkc58/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1IC3FvvMvAlZR9RSqWSwirwJtslMA_tzv/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1IC3FvvMvAlZR9RSqWSwirwJtslMA_tzv/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/17id0RRFGPWz9g5yaQJ607nabt2JApT6g/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (16 câu)",
          "count": 16,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "Phần II · Trắc nghiệm Đúng / Sai (2 câu)",
          "count": 2,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (3 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.0,
              "prompt": "Nhập hoành độ của điểm thuộc đồ thị hàm số có tung độ bằng 8 (ghi giá trị dương)"
            },
            {
              "label": "Bài 2",
              "points": 1.0,
              "prompt": "Nhập chiều rộng của khu vườn hình chữ nhật (mét)"
            },
            {
              "label": "Bài 3",
              "points": 2.0,
              "prompt": "Nhập số góc vuông trong tứ giác nội tiếp OACM ở câu a"
            }
          ],
          "count": 3
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "C",
        "A",
        "B",
        "C",
        "A",
        "B",
        "B",
        "A",
        "C",
        "C",
        "A",
        "B",
        "A",
        "B",
        "B",
        "C"
      ],
      "tf": [
        [
          "Đ",
          "S",
          "Đ",
          "S"
        ],
        [
          "Đ",
          "Đ",
          "S",
          "Đ"
        ]
      ],
      "short": [
        "2",
        "15",
        "2"
      ]
    }
  },
  {
    "id": "ck2-1",
    "category": "ck2",
    "order": 1,
    "title": "Đề số 1",
    "desc": "Trường THCS Kim Đồng - Đà Nẵng",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1twyZpY61dOiDlRyfZ_FYXpS8-Y-Ec1GD/preview",
    "docViewUrl": "https://drive.google.com/file/d/1twyZpY61dOiDlRyfZ_FYXpS8-Y-Ec1GD/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1aGaH9cf-efRGzg5ou7SDKq-wVX_x7pB8/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1aGaH9cf-efRGzg5ou7SDKq-wVX_x7pB8/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1I3a1tGoNAuVmmRMCVvcoITXEjwo3N4Y_/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (27 câu)",
          "count": 27,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (20 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.5,
              "prompt": "Nhập tung độ của điểm M trên đồ thị có hoành độ x = -3 (làm tròn 1 chữ số thập phân)"
            },
            {
              "label": "Bài 2",
              "points": 1.5,
              "prompt": "Nhập giá trị của biểu thức A đã tính"
            },
            {
              "label": "Bài 3",
              "points": 1.5,
              "prompt": "Nhập số nhóm số liệu trong bảng tần số tương đối của đề bài"
            },
            {
              "label": "Bài 4",
              "points": 1.0,
              "prompt": "Nhập số phần tử của không gian mẫu trong bài toán bốc thăm"
            },
            {
              "label": "Bài 5",
              "points": 1.5,
              "prompt": "Nhập diện tích phần lát gạch xung quanh bể bơi tính bằng mét vuông"
            },
            {
              "label": "Bài 1",
              "points": 1.5,
              "prompt": "Nhập chiều rộng nhỏ hơn của kích thước bể bơi tính bằng mét"
            },
            {
              "label": "Bài 2",
              "points": 1.5,
              "prompt": "Nhập số hàng dự kiến ban đầu của đơn vị quân đội"
            },
            {
              "label": "Bài 3",
              "points": 1.5,
              "prompt": "Nhập số lượng nhóm số liệu lương công nhân"
            },
            {
              "label": "Bài 4",
              "points": 1.0,
              "prompt": "Nhập số phần tử của không gian mẫu trong phép thử bốc thăm"
            },
            {
              "label": "Bài 5",
              "points": 1.5,
              "prompt": "Nhập diện tích phần lát gạch xung quanh bể bơi tính bằng mét vuông"
            },
            {
              "label": "Bài 1",
              "points": 1.5,
              "prompt": "Nhập tung độ của điểm M trên đồ thị có hoành độ x = 3 (làm tròn 1 chữ số thập phân)"
            },
            {
              "label": "Bài 2",
              "points": 1.5,
              "prompt": "Nhập giá trị của biểu thức A đã tính"
            },
            {
              "label": "Bài 3",
              "points": 1.5,
              "prompt": "Nhập số nhóm số liệu trong bảng tần số tương đối của đề bài"
            },
            {
              "label": "Bài 4",
              "points": 1.0,
              "prompt": "Nhập số phần tử của không gian mẫu trong bài toán bốc thăm"
            },
            {
              "label": "Bài 5",
              "points": 1.5,
              "prompt": "Nhập diện tích phần lát gạch xung quanh bể bơi tính bằng mét vuông"
            },
            {
              "label": "Bài 1",
              "points": 1.5,
              "prompt": "Nhập chiều rộng nhỏ hơn của kích thước bể bơi tính bằng mét"
            },
            {
              "label": "Bài 2",
              "points": 1.5,
              "prompt": "Nhập số hàng dự kiến ban đầu của đơn vị quân đội"
            },
            {
              "label": "Bài 3",
              "points": 1.5,
              "prompt": "Nhập số lượng nhóm số liệu lương công nhân"
            },
            {
              "label": "Bài 4",
              "points": 1.0,
              "prompt": "Nhập số phần tử của không gian mẫu trong phép thử bốc thăm"
            },
            {
              "label": "Bài 5",
              "points": 1.5,
              "prompt": "Nhập diện tích phần lát gạch xung quanh bể bơi tính bằng mét vuông"
            }
          ],
          "count": 20
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "C",
        "B",
        "A",
        "D",
        "B",
        "B",
        "D",
        "C",
        "C",
        "A",
        "A",
        "B",
        "B",
        "A",
        "B",
        "A",
        "D",
        "C",
        "B",
        "A",
        "B",
        "A",
        "D",
        "C",
        "C",
        "B",
        "A"
      ],
      "tf": [],
      "short": [
        "4,5",
        "-14",
        "5",
        "6",
        "32",
        "8",
        "8",
        "5",
        "6",
        "32",
        "-4,5",
        "12",
        "5",
        "6",
        "48",
        "10",
        "10",
        "5",
        "6",
        "48"
      ]
    }
  },
  {
    "id": "ck2-2",
    "category": "ck2",
    "order": 2,
    "title": "Đề số 2",
    "desc": "Trường THCS Phúc Trìu - Thái Nguyên",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1JOywNDqSddPomBxr74dc4Wt4Zhyg2wYb/preview",
    "docViewUrl": "https://drive.google.com/file/d/1JOywNDqSddPomBxr74dc4Wt4Zhyg2wYb/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1suB1Tvi-uxgCEz1pA64mDTSRrl4nYs40/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1suB1Tvi-uxgCEz1pA64mDTSRrl4nYs40/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1WNludie0xTQ9uCFcfWo3o86m0ZB5SM0M/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (6 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu 13",
              "points": 0.5,
              "prompt": "Nhập tổng hai nghiệm của phương trình đã cho"
            },
            {
              "label": "Câu 14",
              "points": 1.0,
              "prompt": "Nhập thời gian Hà làm một mình xong công việc tính bằng giờ"
            },
            {
              "label": "Câu 15",
              "points": 1.5,
              "prompt": "Nhập tần số tương đối của hoạt động thể thao tính bằng phần trăm"
            },
            {
              "label": "Câu 16",
              "points": 1.0,
              "prompt": "Nhập số kết quả có thể xảy ra của không gian mẫu"
            },
            {
              "label": "Câu 17",
              "points": 1.5,
              "prompt": "Nhập số góc vuông trong tam giác tạo bởi các đường cao"
            },
            {
              "label": "Câu 18",
              "points": 1.5,
              "prompt": "Nhập thể tích lòng bể nước làm tròn đến hàng đơn vị"
            }
          ],
          "count": 6
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "D",
        "A",
        "B",
        "C",
        "D",
        "B",
        "D",
        "B",
        "D",
        "D",
        "C",
        "D"
      ],
      "tf": [],
      "short": [
        "5",
        "6",
        "40",
        "4",
        "2",
        "4867"
      ]
    }
  },
  {
    "id": "ck2-3",
    "category": "ck2",
    "order": 3,
    "title": "Đề số 3",
    "desc": "Trường THCS Ngô Gia Tự - Hà Nội",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1_L7zQI7nK-APT5ov4GyhzGItPjxLxxB3/preview",
    "docViewUrl": "https://drive.google.com/file/d/1_L7zQI7nK-APT5ov4GyhzGItPjxLxxB3/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1ghoWE8frb7STiUOIOUQcI-ZDZi6Y9D4k/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1ghoWE8frb7STiUOIOUQcI-ZDZi6Y9D4k/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/14yefWtS8tuRTUlvTsgcdmxtGtbfxx2qr/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (12 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1.a,b",
              "points": 1.0,
              "prompt": "Nhập nhóm có số hộ thu hoạch ngô nhiều nhất (ví dụ ghi số đầu của nhóm):"
            },
            {
              "label": "Bài 1.c,d",
              "points": 1.0,
              "prompt": "Nhập tần số tương đối ghép nhóm (ghi phần trăm dưới dạng số nguyên):"
            },
            {
              "label": "Bài 2.a,b,c",
              "points": 1.5,
              "prompt": "Nhập số phần tử của không gian mẫu:"
            },
            {
              "label": "Bài 2.d",
              "points": 1.0,
              "prompt": "Nhập xác suất của biến cố A dưới dạng số thập phân (làm tròn 2 chữ số):"
            },
            {
              "label": "Bài 4.2.a",
              "points": 0.5,
              "prompt": "Nhập số giao điểm của đường thẳng và parabol:"
            },
            {
              "label": "Bài 4.2.a,b",
              "points": 1.0,
              "prompt": "Nhập hoành độ giao điểm lớn hơn của đường thẳng và parabol:"
            },
            {
              "label": "Bài 4.2.c",
              "points": 1.0,
              "prompt": "Nhập tỉ số độ dài đoạn EH và IH (EH/IH):"
            },
            {
              "label": "Bài 1",
              "points": 1.0,
              "prompt": "Nhập tần số tương đối của nhóm nhiều nhất (chỉ ghi số nguyên phần trăm):"
            },
            {
              "label": "Bài 2",
              "points": 1.5,
              "prompt": "Nhập số kết quả thuận lợi cho biến cố A:"
            },
            {
              "label": "Bài 3",
              "points": 3.5,
              "prompt": "Nhập vận tốc của ca nô khi nước yên lặng (km/h):"
            },
            {
              "label": "Bài 4",
              "points": 3.5,
              "prompt": "Nhập diện tích phần giấy thủ công dán lên các nan quạt (làm tròn hàng đơn vị):"
            },
            {
              "label": "Bài 5",
              "points": 0.5,
              "prompt": "Nhập chiều dài cạnh AB để diện tích hình chữ nhật lớn nhất (làm tròn đến hàng đơn vị):"
            }
          ],
          "count": 12
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "30",
        "25",
        "20",
        "0,15",
        "2",
        "3",
        "2",
        "25",
        "3",
        "20",
        "314",
        "4"
      ]
    }
  },
  {
    "id": "ck2-4",
    "category": "ck2",
    "order": 4,
    "title": "Đề số 4",
    "desc": "Trường THCS Nguyễn Du - Đà Nẵng",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1XGlu7PcGWQrjNRXSNu8p0TelFY5LmmD5/preview",
    "docViewUrl": "https://drive.google.com/file/d/1XGlu7PcGWQrjNRXSNu8p0TelFY5LmmD5/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1Yw2CAXQog6wZv9Opg8TA5VZ3tp8GNATw/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1Yw2CAXQog6wZv9Opg8TA5VZ3tp8GNATw/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1TBE6JlvRlNrG__p8uVpDxXIks6dCtVDS/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (10 câu)",
          "count": 10,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "Phần II · Trắc nghiệm Đúng / Sai (1 câu)",
          "count": 1,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "Phần III · Trắc nghiệm trả lời ngắn (1 câu)",
          "count": 1,
          "pointsPerQ": 0.5
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (6 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.5,
              "prompt": "Nhập hoành độ nguyên dương của điểm thuộc parabol (P) có tung độ bằng 16"
            },
            {
              "label": "Bài 2",
              "points": 1.0,
              "prompt": "Nhập số lượng đường sinh được liệt kê của hình nón trong đề"
            },
            {
              "label": "Bài 3",
              "points": 1.0,
              "prompt": "Nhập giá trị của biểu thức Q tính được ở câu b"
            },
            {
              "label": "Bài 4",
              "points": 0.75,
              "prompt": "Nhập vận tốc của xe khách (km/h)"
            },
            {
              "label": "Bài 5",
              "points": 0.75,
              "prompt": "Nhập tổng diện tích lá thực tế cần dùng (làm tròn đến hàng đơn vị)"
            },
            {
              "label": "Bài 6",
              "points": 2.0,
              "prompt": "Nhập số lượng xe 7 chỗ ngồi bán được trong năm 2024"
            }
          ],
          "count": 6
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "A",
        "C",
        "C",
        "B",
        "A",
        "B",
        "B",
        "A",
        "B",
        "A"
      ],
      "tf": [
        [
          "Đ",
          "S",
          "S"
        ]
      ],
      "short": [
        "200",
        "2",
        "2",
        "9",
        "80",
        "2490",
        "20"
      ]
    }
  },
  {
    "id": "ck2-5",
    "category": "ck2",
    "order": 5,
    "title": "Đề số 5",
    "desc": "Trường THCS Nguyễn Huệ - Đà Nẵng",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1Kggg58eKmltah3dfZBl8TAkkfi8f9e-X/preview",
    "docViewUrl": "https://drive.google.com/file/d/1Kggg58eKmltah3dfZBl8TAkkfi8f9e-X/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1QV084rL9ZEs75-F4x0CyxuOQM1cWY2xK/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1QV084rL9ZEs75-F4x0CyxuOQM1cWY2xK/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1yMTPknJZhGpNZDByyj4ms2muNpaRiUyO/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "Phần II · Trắc nghiệm Đúng / Sai (1 câu)",
          "count": 1,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "Phần III · Trắc nghiệm trả lời ngắn (4 câu)",
          "count": 4,
          "pointsPerQ": 0.5,
          "prompts": [
            "Quy ước mã số đường sinh hình trụ: nhập 1 nếu là AB, 2 nếu là OO', 3 nếu là OA",
            "Quy ước mã số bán kính đáy hình trụ: nhập 1 nếu là OA, 2 nếu là OB, 3 nếu là AB",
            "Nhập hệ số đứng trước pi của diện tích xung quanh hình nón (cm2):",
            "Nhập hệ số đứng trước pi của diện tích mặt cầu (cm2):"
          ]
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (5 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.0,
              "prompt": "Nhập giá trị tung độ y của parabol y = 0,5x^2 khi x = 2:"
            },
            {
              "label": "Bài 2",
              "points": 0.5,
              "prompt": "Nhập giá trị kết quả A của biểu thức trong bài 2:"
            },
            {
              "label": "Bài 3",
              "points": 1.0,
              "prompt": "Nhập tần số tương đối ứng với điểm số thấp nhất (5 điểm) trong bài 3 (tính theo %):"
            },
            {
              "label": "Bài 4",
              "points": 1.0,
              "prompt": "Nhập chiều dài lúc đầu của mảnh vườn hình chữ nhật (m):"
            },
            {
              "label": "Bài 5",
              "points": 1.5,
              "prompt": "Nhập hệ số đứng trước pi của thể tích hình nón trong câu 5a (cm3):"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "B",
        "C",
        "B",
        "D",
        "D",
        "B",
        "D",
        "D",
        "A",
        "B",
        "A",
        "A"
      ],
      "tf": [
        [
          "Đ",
          "S"
        ]
      ],
      "short": [
        "1",
        "2",
        "10",
        "400",
        "2",
        "5",
        "20",
        "52",
        "324"
      ]
    }
  },
  {
    "id": "ck2-6",
    "category": "ck2",
    "order": 6,
    "title": "Đề số 6",
    "desc": "Trường THCS Lý Tự Trọng - Đà Nẵng",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/11uJDFxp2nwD9h028wYkm8VL8o1YSE2sW/preview",
    "docViewUrl": "https://drive.google.com/file/d/11uJDFxp2nwD9h028wYkm8VL8o1YSE2sW/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1QqJMOvEGDIq9M7Ao-XPd1WmKWIBglzZY/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1QqJMOvEGDIq9M7Ao-XPd1WmKWIBglzZY/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1gg29E5cBrByQE9KNo2XKkqcRFJSbtW8-/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (4 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.0,
              "prompt": "Nhập nghiệm lớn của phương trình (làm tròn đến hai chữ số thập phân)"
            },
            {
              "label": "Bài 2",
              "points": 4.0,
              "prompt": "Nhập số phần tử của không gian mẫu"
            },
            {
              "label": "Bài 3",
              "points": 1.0,
              "prompt": "Nhập số đo góc BAC của tam giác ABC theo độ"
            },
            {
              "label": "Bài 4",
              "points": 1.0,
              "prompt": "Nhập vận tốc của tàu cá theo km/h"
            }
          ],
          "count": 4
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "B",
        "C",
        "A",
        "A",
        "A",
        "C",
        "B",
        "C",
        "D",
        "D",
        "D",
        "B"
      ],
      "tf": [],
      "short": [
        "2,03",
        "6",
        "40",
        "24"
      ]
    }
  },
  {
    "id": "ck2-7",
    "category": "ck2",
    "order": 7,
    "title": "Đề số 7",
    "desc": "Trường THCS Trần Quang Diệu - Gia Lai",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1klOym-hRDmAfM_rOTeb_xGYKAaquKLOt/preview",
    "docViewUrl": "https://drive.google.com/file/d/1klOym-hRDmAfM_rOTeb_xGYKAaquKLOt/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1AQLJijy0BWRW1oLDcH13fIejziVthAFr/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1AQLJijy0BWRW1oLDcH13fIejziVthAFr/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1KKMRfejybF0fTXRiYL-6f6jsvwvke5uT/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "Phần II · Trắc nghiệm Đúng / Sai (2 câu)",
          "count": 2,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "Phần III · Trắc nghiệm trả lời ngắn (4 câu)",
          "count": 4,
          "pointsPerQ": 0.5,
          "prompts": [
            "",
            "",
            "Nhập giá trị độ dài chiều cao hình nón (làm tròn đến hàng đơn vị)",
            "Nhập giá trị diện tích mặt cầu (làm tròn đến hàng đơn vị)"
          ]
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (3 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu 20",
              "points": 1.0,
              "prompt": "Nhập tần số của nhóm cự li nhảy xa từ 2,5 đến dưới 3,0 mét"
            },
            {
              "label": "Câu 19",
              "points": 1.25,
              "prompt": "Nhập tốc độ của tàu thứ nhất tính theo km/h"
            },
            {
              "label": "Câu 21",
              "points": 0.75,
              "prompt": "Nhập số lượng giao điểm của đường thẳng OD và đường tròn ngoại tiếp"
            }
          ],
          "count": 3
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "B",
        "C",
        "B",
        "D",
        "A",
        "A",
        "B",
        "C",
        "A",
        "B",
        "C",
        "D"
      ],
      "tf": [
        [
          "Đ",
          "S",
          "Đ",
          "Đ"
        ],
        [
          "Đ",
          "S",
          "Đ",
          "Đ"
        ]
      ],
      "short": [
        "0,25",
        "0,4",
        "1",
        "113",
        "10",
        "15",
        "2"
      ]
    }
  },
  {
    "id": "ck2-8",
    "category": "ck2",
    "order": 8,
    "title": "Đề số 8",
    "desc": "Trường THCS Đông Cương - Thanh Hóa",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1hPqgMU3Q8W_y1_cu75X9SP2vyuapMRvR/preview",
    "docViewUrl": "https://drive.google.com/file/d/1hPqgMU3Q8W_y1_cu75X9SP2vyuapMRvR/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1s9zQ2GosgdWZedgF1wEygns0i6sYj2e5/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1s9zQ2GosgdWZedgF1wEygns0i6sYj2e5/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1EJ5bbJZYOj6j6KmhHdwDACoKWEVr_jD6/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (8 câu)",
          "count": 8,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (7 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 9",
              "points": 1.0,
              "prompt": "Nhập nghiệm lớn hơn trong hai nghiệm của phương trình (nếu cần nhập số thập phân)"
            },
            {
              "label": "Bài 10",
              "points": 1.0,
              "prompt": "Nhập giá trị của tử thức sau khi rút gọn hoàn toàn tại x = 16"
            },
            {
              "label": "Bài 11",
              "points": 1.0,
              "prompt": "Nhập giá trị của tham số m thỏa mãn yêu cầu bài toán"
            },
            {
              "label": "Bài 12",
              "points": 1.5,
              "prompt": "Nhập vận tốc của xe thứ nhất (km/h)"
            },
            {
              "label": "Bài 13",
              "points": 1.0,
              "prompt": "Nhập tổng diện tích vải cần làm mũ (làm tròn đến hàng đơn vị, cm2)"
            },
            {
              "label": "Bài 14",
              "points": 2.0,
              "prompt": "Nhập số lượng giao điểm của đường thẳng AD với đường tròn (O)"
            },
            {
              "label": "Bài 15",
              "points": 0.5,
              "prompt": "Nhập tử số của phân số tối giản biểu diễn giá trị nhỏ nhất Q"
            }
          ],
          "count": 7
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "C",
        "D",
        "A",
        "D",
        "C",
        "A",
        "A",
        "B"
      ],
      "tf": [],
      "short": [
        "1",
        "5",
        "-34",
        "72",
        "2610",
        "2",
        "317"
      ]
    }
  },
  {
    "id": "ck2-9",
    "category": "ck2",
    "order": 9,
    "title": "Đề số 9",
    "desc": "Trường THCS Trần Phú - Hải Phòng",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1xOPvjZldmLOKn4fjyeN2P-Z0VkP20jL0/preview",
    "docViewUrl": "https://drive.google.com/file/d/1xOPvjZldmLOKn4fjyeN2P-Z0VkP20jL0/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1PIJKvBXCG0Ld6LQXPDj0lhWQd-nsw_Yd/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1PIJKvBXCG0Ld6LQXPDj0lhWQd-nsw_Yd/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1xcCpNDE7n0w1brLvRlQ2vJxjQ8XXm003/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "Phần II · Trắc nghiệm Đúng / Sai (4 câu)",
          "count": 4,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "Phần III · Trắc nghiệm trả lời ngắn (6 câu)",
          "count": 6,
          "pointsPerQ": 0.5
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "D",
        "A",
        "C",
        "C",
        "B",
        "A",
        "C",
        "C",
        "B",
        "A",
        "C",
        "C"
      ],
      "tf": [
        [
          "Đ",
          "S",
          "Đ",
          "S"
        ],
        [
          "Đ",
          "Đ",
          "S",
          "S"
        ],
        [
          "Đ",
          "S",
          "Đ",
          "Đ"
        ],
        [
          "S",
          "S",
          "Đ",
          "Đ"
        ]
      ],
      "short": [
        "50",
        "0,5",
        "0,06",
        "500",
        "20",
        "30"
      ]
    }
  },
  {
    "id": "ck2-10",
    "category": "ck2",
    "order": 10,
    "title": "Đề số 10",
    "desc": "Trường THCS Chu Văn An - Gia Lai",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1ScCzmUg8Up6dCzuic-S_pzkkef3CjO0h/preview",
    "docViewUrl": "https://drive.google.com/file/d/1ScCzmUg8Up6dCzuic-S_pzkkef3CjO0h/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1jlIGdm6IJyK8Oizc4I7BMioBOYXIESD6/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1jlIGdm6IJyK8Oizc4I7BMioBOYXIESD6/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1-fAlPshU6ImN0LI8O54BP_TEA9bVXC3t/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "Phần II · Trắc nghiệm Đúng / Sai (2 câu)",
          "count": 2,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "Phần III · Trắc nghiệm trả lời ngắn (4 câu)",
          "count": 4,
          "pointsPerQ": 0.5,
          "prompts": [
            "",
            "",
            "",
            "Tính thể tích lon nước ngọt hình trụ (làm tròn đến hàng đơn vị)"
          ]
        },
        {
          "type": "short",
          "id": "p4",
          "title": "Phần Tự luận (2 câu) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.5,
              "prompt": "Tính xác suất để học sinh được chọn có chiều cao từ 168cm trở lên theo dạng số thập phân"
            },
            {
              "label": "Bài 2",
              "points": 1.5,
              "prompt": "Cho biết độ dài đoạn thẳng AB trong bài toán với bán kính bằng 2"
            }
          ],
          "count": 2
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "B",
        "A",
        "A",
        "C",
        "D",
        "B",
        "D",
        "C",
        "B",
        "A",
        "B",
        "B"
      ],
      "tf": [
        [
          "Đ",
          "S",
          "Đ",
          "S"
        ],
        [
          "Đ",
          "S",
          "S",
          "Đ"
        ]
      ],
      "short": [
        "39",
        "0,6",
        "100",
        "386",
        "0,35",
        "4"
      ]
    }
  },
  {
    "id": "ts10-1",
    "category": "ts10",
    "order": 1,
    "title": "Đề số 1",
    "desc": "Sở GD&ĐT Đồng Tháp - Đề minh họa TS10 (2026 - 2027, 50 câu TN)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1GyDLQYqsU8X1p9mJLJ8d-msHCsxitI9Z/preview",
    "docViewUrl": "https://drive.google.com/file/d/1GyDLQYqsU8X1p9mJLJ8d-msHCsxitI9Z/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/10okKjShgz6MCWiqqcEjGj7VC0qDm_TMo/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/10okKjShgz6MCWiqqcEjGj7VC0qDm_TMo/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/187gnFQNGUOfWxDszBnDmD0wd13pWjCme/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "mcq_only",
      "durationMin": 120,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Trắc nghiệm khách quan (50 câu)",
          "count": 50,
          "pointsPerQ": 0.2
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "B",
        "C",
        "D",
        "A",
        "B",
        "B",
        "B",
        "D",
        "D",
        "B",
        "B",
        "A",
        "A",
        "A",
        "D",
        "A",
        "C",
        "B",
        "D",
        "C",
        "C",
        "B",
        "C",
        "C",
        "B",
        "C",
        "B",
        "B",
        "A",
        "B",
        "D",
        "A",
        "D",
        "D",
        "D",
        "B",
        "A",
        "D",
        "A",
        "A",
        "D",
        "C",
        "A",
        "C",
        "B",
        "D",
        "A",
        "B",
        "D",
        "C"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/1unv4evanuxKoJs4brylf_9S5hBoFrwGC/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-minh-hoa-tuyen-sinh-lop-10-mon-toan-nam-2026-2027-so-gddt-dong.docx"
  },
  {
    "id": "ts10-2",
    "category": "ts10",
    "order": 2,
    "title": "Đề số 2",
    "desc": "THCS Hậu Giang (Minh Phụng) - TS10 2026 (7 bài TL)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1tgdogh25ouMLDihyIuR89ooAdgy3bTPg/preview",
    "docViewUrl": "https://drive.google.com/file/d/1tgdogh25ouMLDihyIuR89ooAdgy3bTPg/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1NxaxjXqQj-XjLvh6kaMCYwtSOwND5cMY/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1NxaxjXqQj-XjLvh6kaMCYwtSOwND5cMY/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1ZWOWLZ7ZJDaewst61nbid3yX4azf8jRl/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "essay_only",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Đề thi Tự luận (7 bài - 120 phút) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.5,
              "prompt": "Nhập hoành độ x của điểm M thuộc parabol có tổng hoành độ và tung độ bằng 12"
            },
            {
              "label": "Bài 2",
              "points": 1.0,
              "prompt": "Tính giá trị của biểu thức A theo hệ thức Vi-ét"
            },
            {
              "label": "Bài 3",
              "points": 1.5,
              "prompt": "Nhập giá trị xác suất dưới dạng số thập phân tối giản hoặc phân số rút gọn (ví dụ 0,75)"
            },
            {
              "label": "Bài 4",
              "points": 1.0,
              "prompt": "Tính bán kính x của bồn hoa hình tròn (m)"
            },
            {
              "label": "Bài 5",
              "points": 1.0,
              "prompt": "Nhập số viên vitamin C tối đa có thể chứa trong ống"
            },
            {
              "label": "Bài 6",
              "points": 1.0,
              "prompt": "Tính thời gian cuộc đua kéo dài theo phút"
            },
            {
              "label": "Bài 7",
              "points": 3.0,
              "prompt": "Nhập hệ số nguyên của pi trong công thức diện tích phần hình giới hạn"
            }
          ],
          "count": 7
        }
      ]
    },
    "answerKey": {
      "short": [
        "4",
        "4043",
        "0,75",
        "3",
        "259",
        "70",
        "6"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/17-cGuOLyfNawB8UxFTHJ7uR3ND-7O9Ha/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-thi-thu-tuyen-sinh-lop-10-mon-toan-nam-2026-truong-thcs-hau-gi.docx"
  },
  {
    "id": "ts10-3",
    "category": "ts10",
    "order": 3,
    "title": "Đề số 3",
    "desc": "Thanh Hóa (Nobel School II) - KSCL TS10 2026 - 2027 (TN + TL)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1ZHql4wqGV3njquC07CSMUAmHURF2nFxz/preview",
    "docViewUrl": "https://drive.google.com/file/d/1ZHql4wqGV3njquC07CSMUAmHURF2nFxz/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1eeAmq3emdHSB-xuaRm2wffgI3iYY16gs/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1eeAmq3emdHSB-xuaRm2wffgI3iYY16gs/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1DfgVdYdBVephWsFR5mz8Wz7LSxfIcHhg/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "ts10_2part",
      "durationMin": 120,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm (8 câu)",
          "count": 8,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p2",
          "title": "Phần II · Tự luận (5 bài - làm & đối chiếu đáp án) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.6,
              "prompt": "Nhập nghiệm lớn nhất của phương trình ở câu a"
            },
            {
              "label": "Bài 2",
              "points": 1.6,
              "prompt": "Nhập giá trị của biểu thức P khi x = 4"
            },
            {
              "label": "Bài 3",
              "points": 1.6,
              "prompt": "Nhập giá trị của tham số m thỏa mãn yêu cầu bài toán"
            },
            {
              "label": "Bài 4",
              "points": 1.6,
              "prompt": "Nhập số kWh điện nhà bạn A dùng trong tháng 2"
            },
            {
              "label": "Bài 5",
              "points": 1.6,
              "prompt": "Nhập diện tích xung quanh khối nón (làm tròn đến hàng đơn vị)"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "A",
        "D",
        "C",
        "B",
        "A",
        "C",
        "B",
        "C"
      ],
      "short": [
        "3",
        "0,33",
        "-3",
        "120",
        "84"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/140SNDwcNIy19OVOgoBb9Zgj3DbRmLMSi/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-kscl-toan-tuyen-sinh-lop-10-nam-2026-2027-truong-nobel-school-.docx"
  },
  {
    "id": "ts10-4",
    "category": "ts10",
    "order": 4,
    "title": "Đề số 4",
    "desc": "THCS Hải Hòa - TS10 2026 - 2027 (Tự luận)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1OS9FVWd3GQNBPD61rEolinJ-Ha6PgoUD/preview",
    "docViewUrl": "https://drive.google.com/file/d/1OS9FVWd3GQNBPD61rEolinJ-Ha6PgoUD/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1a73mO0fFEuOorVgkvT-eWL64FNBrk6zH/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1a73mO0fFEuOorVgkvT-eWL64FNBrk6zH/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1aaRLCTVxtVB52wGIAhr4qDH3r-8xqKX2/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "essay_only",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Đề thi Tự luận (5 bài - 120 phút) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu 1",
              "points": 1.5,
              "prompt": "Nhập tần số nhóm [8; 11) và tần số tương đối nhóm [11; 14) (gộp liền hoặc viết ý a)"
            },
            {
              "label": "Câu 2",
              "points": 2.0,
              "prompt": "Tìm giá trị của a trong câu c"
            },
            {
              "label": "Câu 3",
              "points": 2.5,
              "prompt": "Tìm số x trong câu a"
            },
            {
              "label": "Câu 4",
              "points": 3.0,
              "prompt": "Nhập số lượng khẳng định đúng hoặc câu hỏi phụ"
            },
            {
              "label": "Câu 5",
              "points": 1.0,
              "prompt": "Tính thể tích lượng nước trong ly (làm tròn đến hàng đơn vị)"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "short": [
        "16",
        "-1",
        "10",
        "3",
        "22"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/1Z8KalCs8W7jh6odiI8T-52bG-nlTsPya/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-thi-thu-tuyen-sinh-lop-10-mon-toan-nam-2026-2027-truong-thcs-h.docx"
  },
  {
    "id": "ts10-5",
    "category": "ts10",
    "order": 5,
    "title": "Đề số 5",
    "desc": "Cụm trường THCS Số 06 - TS10 2026 - 2027 (TN + TL)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1tHtY_mzxqY-03YBvB2UnwM1tr8esRTpV/preview",
    "docViewUrl": "https://drive.google.com/file/d/1tHtY_mzxqY-03YBvB2UnwM1tr8esRTpV/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1TJ5LVzMJhtKbw3UJ-hebZKiCdTwnHKgM/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1TJ5LVzMJhtKbw3UJ-hebZKiCdTwnHKgM/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1idUZg8eSASjflQSVYFb_qJnAgY1BYCdN/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "ts10_2part",
      "durationMin": 120,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm (8 câu)",
          "count": 8,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p2",
          "title": "Phần II · Tự luận (6 bài - làm & đối chiếu đáp án) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.5,
              "prompt": "Nhập giá trị của biểu thức A sau khi rút gọn"
            },
            {
              "label": "Bài 2",
              "points": 1.0,
              "prompt": "Nhận định của Minh đúng hay sai (1 là đúng, 0 là sai)"
            },
            {
              "label": "Bài 3",
              "points": 1.5,
              "prompt": "Nhập giá trị của hệ số a trong câu 3.1"
            },
            {
              "label": "Bài 4",
              "points": 1.0,
              "prompt": "Nhập vận tốc của xe du lịch lúc đi (km/h)"
            },
            {
              "label": "Bài 5",
              "points": 2.0,
              "prompt": "Nhập thể tích của cái ly (làm tròn đến hàng đơn vị)"
            },
            {
              "label": "Bài 6",
              "points": 1.0,
              "prompt": "Nhập diện tích phần vườn cỏ được tưới bởi cả hai vòi (m2)"
            }
          ],
          "count": 6
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "D",
        "A",
        "D",
        "C",
        "C",
        "D",
        "B",
        "B"
      ],
      "short": [
        "1",
        "0",
        "1",
        "40",
        "117",
        "130"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/1-ofBNUog2rRsDYCIenBT954VNsbcka5x/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-thi-thu-tuyen-sinh-lop-10-mon-toan-nam-2026-2027-cum-thcs-so-6.docx"
  },
  {
    "id": "ts10-6",
    "category": "ts10",
    "order": 6,
    "title": "Đề số 6",
    "desc": "Sở GD&ĐT Ninh Bình - Cụm THCS Số 18 (Lần 2, TN + TL)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1Dv23czz9s5aU22w_J4L2hjLF8aqyettT/preview",
    "docViewUrl": "https://drive.google.com/file/d/1Dv23czz9s5aU22w_J4L2hjLF8aqyettT/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1Pa-jmUIVdzg87kw58Wke6GukhtpwHw6L/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1Pa-jmUIVdzg87kw58Wke6GukhtpwHw6L/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/12aDc-souFjgitk6ErAqwIQyfrqGKn5BR/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "ts10_2part",
      "durationMin": 120,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm (8 câu)",
          "count": 8,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p2",
          "title": "Phần II · Tự luận (6 bài - làm & đối chiếu đáp án) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 1.5,
              "prompt": "Rút gọn biểu thức A, nhập giá trị tử số khi mẫu số là (can(x) + 1)"
            },
            {
              "label": "Bài 2",
              "points": 1.0,
              "prompt": "Thống kê thâm niên, nhập tổng số nhân viên N"
            },
            {
              "label": "Bài 3",
              "points": 1.5,
              "prompt": "Cho phương trình, tính giá trị biểu thức A"
            },
            {
              "label": "Bài 4",
              "points": 1.0,
              "prompt": "Tính giá niêm yết của bàn ủi (nghìn đồng)"
            },
            {
              "label": "Bài 5",
              "points": 1.5,
              "prompt": "Cho nửa đường tròn, nhập số giao điểm của đường thẳng B, I, C"
            },
            {
              "label": "Bài 6",
              "points": 1.5,
              "prompt": "Tính chiều cao h của tháp Hải Đăng (làm tròn đến hàng đơn vị)"
            }
          ],
          "count": 6
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "D",
        "C",
        "B",
        "A",
        "C",
        "D",
        "A",
        "B"
      ],
      "short": [
        "1",
        "33",
        "10",
        "250",
        "3",
        "103"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/16l7o0l1vg5nSc0c1g5SF5gGYUoOR3Sq9/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-thi-thu-tuyen-sinh-lop-10-mon-toan-lan-2-nam-2026-2027-cum-thc.docx"
  },
  {
    "id": "ts10-7",
    "category": "ts10",
    "order": 7,
    "title": "Đề số 7",
    "desc": "THCS Thạch Linh (Thành Sen) - Thi thử TS10 Lần 1 (TN + TL)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1chaZ4V_YZDJOLYHD0Sq9eq3lIulsw827/preview",
    "docViewUrl": "https://drive.google.com/file/d/1chaZ4V_YZDJOLYHD0Sq9eq3lIulsw827/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1ZGfMx4Y1SYpalRA8ckS0YB3t3AppvEjR/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1ZGfMx4Y1SYpalRA8ckS0YB3t3AppvEjR/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1AOSO78e9YGiP6adA-bnk9UW9wjB4J8nr/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "ts10_2part",
      "durationMin": 120,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm (8 câu)",
          "count": 8,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p2",
          "title": "Phần II · Tự luận (6 bài - làm & đối chiếu đáp án) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu 9",
              "points": 1.0,
              "prompt": "Nhập giá trị số nghiệm của biểu thức P khi x=1"
            },
            {
              "label": "Câu 10",
              "points": 2.0,
              "prompt": "Nhập giá trị biểu thức P ở câu b"
            },
            {
              "label": "Câu 11",
              "points": 1.0,
              "prompt": "Nhập giá trị x của nghiệm hệ phương trình"
            },
            {
              "label": "Câu 12",
              "points": 1.0,
              "prompt": "Nhập vận tốc của người đó khi đi từ A đến B (km/h)"
            },
            {
              "label": "Câu 13",
              "points": 2.0,
              "prompt": "Nhập số giao điểm của đường tròn ngoại tiếp"
            },
            {
              "label": "Câu 14",
              "points": 1.0,
              "prompt": "Nhập giá trị nhỏ nhất của biểu thức P ở câu b"
            }
          ],
          "count": 6
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "D",
        "B",
        "D",
        "C",
        "B",
        "B",
        "A",
        "A"
      ],
      "short": [
        "1",
        "15",
        "2",
        "36",
        "2",
        "2040"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/1EmTqv1HQ3bunzoGeoS-fKq3vsPjlgWWY/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-thi-thu-vao-lop-10-lan-1-mon-toan-nam-2026-2027-truong-thcs-th.docx"
  },
  {
    "id": "ts10-8",
    "category": "ts10",
    "order": 8,
    "title": "Đề số 8",
    "desc": "Ngọc Hồi (Hà Nội) - Khảo sát Toán 9 Tháng 5/2026 (Tự luận)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1hiTVH1nLmmo48ozDKlgMbCbs_ork7RNn/preview",
    "docViewUrl": "https://drive.google.com/file/d/1hiTVH1nLmmo48ozDKlgMbCbs_ork7RNn/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1DAgH1YnHzzhy1MY4AXrHP33PQGh0bjh3/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1DAgH1YnHzzhy1MY4AXrHP33PQGh0bjh3/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1b7mPc3rXl2Vwwcahazdi6agsOvzEsHPi/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "essay_only",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Đề thi Tự luận (5 bài - 120 phút) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài I",
              "points": 1.5,
              "prompt": "Nhập tần số của nhóm [10;20) trong bảng thống kê"
            },
            {
              "label": "Bài II",
              "points": 1.5,
              "prompt": "Nhập giá trị nhỏ nhất của biểu thức P (làm tròn đến hàng đơn vị)"
            },
            {
              "label": "Bài III",
              "points": 2.5,
              "prompt": "Nhập giá trị của biểu thức T trong câu 3"
            },
            {
              "label": "Bài IV",
              "points": 4.0,
              "prompt": "Nhập thời gian tính bằng giây để cột nước cách miệng bình 5 cm (làm tròn đến hàng phần mười)"
            },
            {
              "label": "Bài V",
              "points": 0.5,
              "prompt": "Nhập diện tích lớn nhất của hình chữ nhật MNPQ (làm tròn đến hàng đơn vị)"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "short": [
        "18",
        "-3",
        "45",
        "74,2",
        "42"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/1NZRoKGAarBIeWdIZxC-mWTAVzHAgjUGu/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-kiem-tra-khao-sat-toan-9-thang-5-nam-2026-xa-ngoc-hoi-ha-noi.docx"
  },
  {
    "id": "ts10-9",
    "category": "ts10",
    "order": 9,
    "title": "Đề số 9",
    "desc": "THCS Nguyễn Tri Phương (Ba Đình) - Khảo sát Toán 9 (Tự luận)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1pLyWRo26IFf_Yav09UAuUlrEJRBzd3Uo/preview",
    "docViewUrl": "https://drive.google.com/file/d/1pLyWRo26IFf_Yav09UAuUlrEJRBzd3Uo/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/15rR89pTCh2MnRPcs_g4yBGSKmkEFGKzR/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/15rR89pTCh2MnRPcs_g4yBGSKmkEFGKzR/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1lcigHU7Su_9uIuQP3qPuu-Kd_uc09ITv/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "essay_only",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Đề thi Tự luận (5 bài - 120 phút) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài I",
              "points": 1.5,
              "prompt": "Nhập tổng số học sinh đã tham gia cuộc khảo sát"
            },
            {
              "label": "Bài II",
              "points": 1.5,
              "prompt": "Nhập giá trị của x để B chia A nhỏ hơn hoặc bằng 1"
            },
            {
              "label": "Bài III",
              "points": 2.5,
              "prompt": "Nhập số chiếc áo phông ít nhất doanh nghiệp phải bán"
            },
            {
              "label": "Bài IV",
              "points": 4.0,
              "prompt": "Nhập bán kính của quả cầu theo cm (làm tròn đến hàng phần trăm)"
            },
            {
              "label": "Bài V",
              "points": 0.5,
              "prompt": "Nhập tổng chi phí thuê xe thấp nhất theo triệu đồng"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "short": [
        "300",
        "9",
        "1715",
        "4,22",
        "104"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/1NQSdQDV-q-fDx0ZCFROwQkuykPIxN7ZD/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-khao-sat-toan-9-nam-2025-2026-truong-thcs-nguyen-tri-phuong-ha.docx"
  },
  {
    "id": "ts10-10",
    "category": "ts10",
    "order": 10,
    "title": "Đề số 10",
    "desc": "THCS Gia Quất (Long Biên) - KSCL Tháng 4/2026 (Tự luận)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/10s1J-25YGRAAgev08Wq54sDVg-dmON4B/preview",
    "docViewUrl": "https://drive.google.com/file/d/10s1J-25YGRAAgev08Wq54sDVg-dmON4B/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1SXGmkGjd4yS9Gc42soJjIdal6FV83Bc6/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1SXGmkGjd4yS9Gc42soJjIdal6FV83Bc6/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1E9pqc24n9C1VOQguvlwyR1DQ3JZyIM9K/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "essay_only",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Đề thi Tự luận (5 bài - 120 phút) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài I",
              "points": 1.5,
              "prompt": "Nhập số học sinh đạt điểm trong nhóm [6;8)."
            },
            {
              "label": "Bài II",
              "points": 1.5,
              "prompt": "Nhập giá trị của x để biểu thức nhận giá trị nguyên."
            },
            {
              "label": "Bài III",
              "points": 2.5,
              "prompt": "Nhập giá trị của tham số m thỏa mãn yêu cầu bài toán."
            },
            {
              "label": "Bài IV",
              "points": 4.0,
              "prompt": "Nhập diện tích nhôm làm vỏ lon (làm tròn đến hàng đơn vị)."
            },
            {
              "label": "Bài V",
              "points": 0.5,
              "prompt": "Nhập số máy móc công ty nên sử dụng để chi phí thấp nhất."
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "short": [
        "48",
        "25",
        "-2",
        "207",
        "25"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/1SkKq0CJZJh1GTFHHLa0aQWJqjoVQGs_W/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-kscl-toan-9-thang-4-nam-2026-truong-thcs-gia-quat-ngoc-thuy-ha.docx"
  },
  {
    "id": "ts10-11",
    "category": "ts10",
    "order": 11,
    "title": "Đề số 11",
    "desc": "THCS&THPT Thống Nhất (Thanh Hóa) - Khảo sát Lần 1 (TN + TL)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1aJUkjbMGy-mzBdOD5unhn4sVHoGbs43D/preview",
    "docViewUrl": "https://drive.google.com/file/d/1aJUkjbMGy-mzBdOD5unhn4sVHoGbs43D/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1qN5fMxLK1bwJ4Sd2k2Xl2lyq6cC9yHF2/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1qN5fMxLK1bwJ4Sd2k2Xl2lyq6cC9yHF2/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1po1C77hypfxD1mkndent-pT_bQw797T4/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "ts10_2part",
      "durationMin": 120,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm (8 câu)",
          "count": 8,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p2",
          "title": "Phần II · Tự luận (6 bài - làm & đối chiếu đáp án) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu 9",
              "points": 1.5,
              "prompt": "Nhập tổng các nghiệm của phương trình (chỉ điền số nhỏ hơn nếu có nhiều nghiệm, hoặc điền số nghiệm)"
            },
            {
              "label": "Câu 10",
              "points": 1.0,
              "prompt": "Nhập tử số của kết quả rút gọn biểu thức A"
            },
            {
              "label": "Câu 11",
              "points": 1.0,
              "prompt": "Nhập giá trị lớn của tham số m thỏa mãn yêu cầu bài toán"
            },
            {
              "label": "Câu 12",
              "points": 1.0,
              "prompt": "Nhập vận tốc của xe khách (km/h)"
            },
            {
              "label": "Câu 13",
              "points": 1.0,
              "prompt": "Nhập số quả cam nguyên cần dùng để đủ nước ép"
            },
            {
              "label": "Câu 14",
              "points": 2.0,
              "prompt": "Nhập tổng số điểm hỏi trong các ý a, b, c (nhập số 3)"
            }
          ],
          "count": 6
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "C",
        "D",
        "B",
        "D",
        "B",
        "A",
        "C",
        "A"
      ],
      "short": [
        "-3",
        "2",
        "11",
        "60",
        "10",
        "3"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/1aB5qTWesvy7Ao3YwMbTupEzgqXUHkbL8/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-khao-sat-toan-9-lan-1-nam-2025-2026-truong-thong-nhat-thanh-ho.docx"
  },
  {
    "id": "ts10-12",
    "category": "ts10",
    "order": 12,
    "title": "Đề số 12",
    "desc": "THCS Nguyễn Trường Tộ (Ô Chợ Dừa) - KSCL Tháng 4/2026 (Tự luận)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/11EcKi72AT70xr_GASKtIMs8ZwvX43U4Q/preview",
    "docViewUrl": "https://drive.google.com/file/d/11EcKi72AT70xr_GASKtIMs8ZwvX43U4Q/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1TdFpJ9qdkSYRRTM_7HmE83qUH9m2orZM/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1TdFpJ9qdkSYRRTM_7HmE83qUH9m2orZM/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1a7xvIkc8tyXKGf4TA6vNCBE-xCG99A53/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "essay_only",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Đề thi Tự luận (4 bài - 120 phút) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu I",
              "points": 1.5,
              "prompt": "Nhập tần số của nhóm ngày có lượng mưa từ 10 đến dưới 15 mm"
            },
            {
              "label": "Câu II",
              "points": 1.5,
              "prompt": "Tìm số nguyên tố x thỏa mãn điều kiện bài toán"
            },
            {
              "label": "Câu III",
              "points": 2.5,
              "prompt": "Tính giá trị của biểu thức M trong bài toán"
            },
            {
              "label": "Câu V",
              "points": 0.5,
              "prompt": "Tìm giá trị lớn nhất của biểu thức S"
            }
          ],
          "count": 4
        }
      ]
    },
    "answerKey": {
      "short": [
        "12",
        "2",
        "35",
        "12"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/1wxf9pD7qIAyfm4A6tEj-BjGcnHFqt9Sz/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-khao-sat-toan-9-thang-4-nam-2026-truong-thcs-nguyen-truong-to-.docx"
  },
  {
    "id": "ts10-13",
    "category": "ts10",
    "order": 13,
    "title": "Đề số 13",
    "desc": "PGD&ĐT Diễn Châu - THCS Thị trấn (Thi thử TS10, Tự luận)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1kSjwNPqadjEgnm_f-e1vroPbocUgYviO/preview",
    "docViewUrl": "https://drive.google.com/file/d/1kSjwNPqadjEgnm_f-e1vroPbocUgYviO/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1UPyIf1m3NMysM5HmfiefIW4V5DUAUAkr/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1UPyIf1m3NMysM5HmfiefIW4V5DUAUAkr/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1Ba9HAHy6LHuDanpPIZ2VxLx03VzFyrOC/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "essay_only",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Đề thi Tự luận (5 bài - 120 phút) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu 1",
              "points": 1.5,
              "prompt": "Nhập tần số của nhóm [450; 600)"
            },
            {
              "label": "Câu 2",
              "points": 2.0,
              "prompt": "Nhập giá trị của biểu thức A ở câu a (làm tròn đến hàng đơn vị)"
            },
            {
              "label": "Câu 3",
              "points": 2.5,
              "prompt": "Nhập thời điểm (giờ) hai xe đến B"
            },
            {
              "label": "Câu 4",
              "points": 3.0,
              "prompt": "Nhập số giao điểm của đường thẳng và đường tròn ở hình vẽ"
            },
            {
              "label": "Câu 5",
              "points": 1.5,
              "prompt": "Nhập tỷ lệ giảm giá tối ưu (%) để đạt doanh thu cao nhất"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "short": [
        "38",
        "2024",
        "12",
        "2",
        "45"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/1ZZj5_fDREKKJfuApwhDvonYafxLMnt_4/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-thi-thu-toan-vao-10-nam-2025-2026-truong-thcs-thi-tran-dien-ch.docx"
  },
  {
    "id": "ts10-14",
    "category": "ts10",
    "order": 14,
    "title": "Đề số 14",
    "desc": "PGD&ĐT Yên Thủy (Hòa Bình) - Thi thử TS10 (TN + TL)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1eGRuVSoKDULwPAlC00QbiuGnKakgUCV8/preview",
    "docViewUrl": "https://drive.google.com/file/d/1eGRuVSoKDULwPAlC00QbiuGnKakgUCV8/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/19tkUUbqu5WTVl2j331XI-E_Dux2nSq-n/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/19tkUUbqu5WTVl2j331XI-E_Dux2nSq-n/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1FjWa4XZtD5nYC4HSoV9d56Ywfcal3PQv/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "ts10_2part",
      "durationMin": 120,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm (8 câu)",
          "count": 8,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p2",
          "title": "Phần II · Tự luận (4 bài - làm & đối chiếu đáp án) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài 1",
              "points": 2.0,
              "prompt": "Nhập giá trị của biểu thức ở câu 1"
            },
            {
              "label": "Bài 2",
              "points": 3.0,
              "prompt": "Nhập giá trị biểu thức A ở câu 1"
            },
            {
              "label": "Bài 3",
              "points": 2.5,
              "prompt": "Nhập chiều dài mặt cầu ở câu 1"
            },
            {
              "label": "Bài 4",
              "points": 1.0,
              "prompt": "Nhập giá trị nhỏ nhất min M ở câu 2"
            }
          ],
          "count": 4
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "A",
        "B",
        "C",
        "D",
        "A",
        "B",
        "C",
        "D"
      ],
      "short": [
        "-1",
        "38",
        "130",
        "18"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/136nWqADgvC0B375rJ4VY8A9_gI5LuKB4/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-thi-thu-toan-vao-lop-10-nam-2025-2026-phong-gddt-yen-thuy-hoa-.docx"
  },
  {
    "id": "ts10-15",
    "category": "ts10",
    "order": 15,
    "title": "Đề số 15",
    "desc": "THCS Hồng Bàng (Hải Phòng) - Thi thử Lần 4 2026 (3 phần GDPT 2018)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/19MO27iLg5xnAH5q3sSYoemKvf8_zuqrF/preview",
    "docViewUrl": "https://drive.google.com/file/d/19MO27iLg5xnAH5q3sSYoemKvf8_zuqrF/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1Ks1oBHHtB3Bp8rwz5Ksy2J9xTvcPK7wr/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1Ks1oBHHtB3Bp8rwz5Ksy2J9xTvcPK7wr/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1dC76gqgebWjlbYZ7PLzq69r32Y4uSZwn/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "gdpt2018_3part",
      "durationMin": 120,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "Phần II · Trắc nghiệm Đúng / Sai (a, b, c, d)",
          "count": 4,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "Phần III · Trắc nghiệm trả lời ngắn",
          "count": 6,
          "pointsPerQ": 0.5
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "C",
        "A",
        "B",
        "C",
        "A",
        "B",
        "D",
        "A",
        "A",
        "B",
        "C",
        "C"
      ],
      "tf": [
        [
          "Đ",
          "Đ",
          "S",
          "S"
        ],
        [
          "Đ",
          "S",
          "Đ",
          "Đ"
        ],
        [
          "Đ",
          "Đ",
          "Đ",
          "Đ"
        ],
        [
          "Đ",
          "S",
          "S",
          "Đ"
        ]
      ],
      "short": [
        "1",
        "25",
        "5",
        "0",
        "3,08",
        "0,5"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/19pJmbr8LrOq7bWV7S8yxr16Xti3wVuff/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-thi-thu-vao-lop-10-mon-toan-lan-4-nam-2026-truong-thcs-hong-ba.docx"
  },
  {
    "id": "ts10-16",
    "category": "ts10",
    "order": 16,
    "title": "Đề số 16",
    "desc": "THCS Vĩnh Niệm (Hải Phòng) - Đề luyện TS10 2026 (3 phần GDPT 2018)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1XNdX8LR9VVMHajPAEWLCQUvfkZ6UEPZy/preview",
    "docViewUrl": "https://drive.google.com/file/d/1XNdX8LR9VVMHajPAEWLCQUvfkZ6UEPZy/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/10OYwOpoIRiMXGn5qMuVjnsuBMNoDcBum/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/10OYwOpoIRiMXGn5qMuVjnsuBMNoDcBum/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1GJips2v5lsFvcDZ_o3wqC3xKWJ14m3C1/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "gdpt2018_3part",
      "durationMin": 120,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "Phần I · Trắc nghiệm nhiều lựa chọn",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "Phần II · Trắc nghiệm Đúng / Sai (a, b, c, d)",
          "count": 4,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "Phần III · Trắc nghiệm trả lời ngắn",
          "count": 6,
          "pointsPerQ": 0.5
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "B",
        "C",
        "A",
        "B",
        "A",
        "B",
        "B",
        "B",
        "D",
        "D",
        "A",
        "A"
      ],
      "tf": [
        [
          "Đ",
          "S",
          "Đ",
          "Đ"
        ],
        [
          "S",
          "S",
          "Đ",
          "S"
        ],
        [
          "S",
          "Đ",
          "S",
          "S"
        ],
        [
          "S",
          "Đ",
          "Đ",
          "S"
        ]
      ],
      "short": [
        "3",
        "356",
        "0,07",
        "1",
        "250",
        "2,83"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/1rJziTsHNuG_rY2gV3LGqeKYWXy8G6Jro/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-thi-thu-vao-lop-10-mon-toan-nam-2026-truong-thcs-vinh-niem-hai.docx"
  },
  {
    "id": "ts10-17",
    "category": "ts10",
    "order": 17,
    "title": "Đề số 17",
    "desc": "Phường Tây Tựu (Hà Nội) - Thi thử TS10 Tháng 4/2026 (Tự luận)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1rgo0k_fel8fGG24FG1-tCi6f6l-7RW34/preview",
    "docViewUrl": "https://drive.google.com/file/d/1rgo0k_fel8fGG24FG1-tCi6f6l-7RW34/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1uXs4hPoEAou9zrGtgiERxEzHhaQa70RH/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1uXs4hPoEAou9zrGtgiERxEzHhaQa70RH/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1OQbf4Hv7b2uYCZVXTAICiFbStL6osDT0/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "essay_only",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Đề thi Tự luận (5 bài - 120 phút) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài I",
              "points": 1.5,
              "prompt": "Nhập tỉ lệ phần trăm tháng 3 (làm tròn đến hàng đơn vị) và xác suất câu 2 dưới dạng phân số hoặc số thập phân"
            },
            {
              "label": "Bài II",
              "points": 1.5,
              "prompt": "Nhập giá trị x nguyên ở câu 3"
            },
            {
              "label": "Bài III",
              "points": 2.5,
              "prompt": "Nhập số ngày tối thiểu ở câu 1 và trọng tải xe nhỏ ở câu 2"
            },
            {
              "label": "Bài IV",
              "points": 4.0,
              "prompt": "Nhập số lần đổ nước ít nhất ở câu 1b"
            },
            {
              "label": "Bài V",
              "points": 0.5,
              "prompt": "Nhập chiều cao của thùng giấy"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "short": [
        "22",
        "9",
        "36",
        "51",
        "1,5"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/14_2rjtAy2FhhSrLi3-DzmfcUsZzANMcJ/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-thi-thu-vao-lop-10-mon-toan-thang-4-nam-2026-phuong-tay-tuu-ha.docx"
  },
  {
    "id": "ts10-18",
    "category": "ts10",
    "order": 18,
    "title": "Đề số 18",
    "desc": "THCS Ngô Gia Tự (Hà Nội) - KSCL Tháng 2/2026 (Tự luận)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1_r1W0lhgkUYI-fS2GJrU0nK3h5EBgUBV/preview",
    "docViewUrl": "https://drive.google.com/file/d/1_r1W0lhgkUYI-fS2GJrU0nK3h5EBgUBV/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1E4qfhL1Ap12hWONhKSk7nHKVrbVARWlD/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1E4qfhL1Ap12hWONhKSk7nHKVrbVARWlD/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1f4e7ivQd-DXAngfcL0l6vAF3RaM-k-vI/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "essay_only",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Đề thi Tự luận (5 bài - 120 phút) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Bài I",
              "points": 1.5,
              "prompt": "Tìm giá trị của x để biểu thức P đạt giá trị nguyên nhỏ nhất"
            },
            {
              "label": "Bài II",
              "points": 2.5,
              "prompt": "Hỏi lúc đầu ban đầu có bao nhiêu người tham gia trồng cây?"
            },
            {
              "label": "Bài III",
              "points": 1.5,
              "prompt": "Tìm giá trị của a trong phương trình thỏa mãn điều kiện bài toán"
            },
            {
              "label": "Bài IV",
              "points": 4.0,
              "prompt": "Tính diện tích mặt bàn hình tròn (làm tròn đến hàng đơn vị)"
            },
            {
              "label": "Bài V",
              "points": 0.5,
              "prompt": "Tìm số lượng hàng hóa cần đặt mỗi lần để tối thiểu hóa tổng chi phí (làm tròn đến hàng đơn vị)"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "short": [
        "9",
        "24",
        "20",
        "1",
        "224"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/1S58stNG8warNjPOhflMQqaw4feS5qlq7/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-khao-sat-toan-9-thang-2-nam-2026-truong-thcs-ngo-gia-tu-ha-noi.docx"
  },
  {
    "id": "ts10-19",
    "category": "ts10",
    "order": 19,
    "title": "Đề số 19",
    "desc": "PGD&ĐT Thị xã Hoàng Mai - Thi thử TS10 Đợt 2 (Tự luận)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1p13XEVFjBG_3X0Hi9MoZ1yR2cl0hLZc0/preview",
    "docViewUrl": "https://drive.google.com/file/d/1p13XEVFjBG_3X0Hi9MoZ1yR2cl0hLZc0/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1MW3Up1Cb-OoWF8zhANto8FFXUjxnOunX/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1MW3Up1Cb-OoWF8zhANto8FFXUjxnOunX/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1kVdIeyo_9DBrMAW8yDjl5aLuoo16V1FX/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "essay_only",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Đề thi Tự luận (5 bài - 120 phút) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu 1",
              "points": 1.5,
              "prompt": "Nhập xác suất P dưới dạng số thập phân (làm tròn đến 2 chữ số thập phân)"
            },
            {
              "label": "Câu 2",
              "points": 2.0,
              "prompt": "Nhập giá trị của hệ số a dưới dạng phân số tối giản viết dưới dạng số thập phân"
            },
            {
              "label": "Câu 3",
              "points": 2.0,
              "prompt": "Nhập vận tốc dự định theo km/h"
            },
            {
              "label": "Câu 4",
              "points": 3.0,
              "prompt": "Nhập số lượng giao điểm của đường thẳng và đường tròn trong câu c"
            },
            {
              "label": "Câu 5",
              "points": 1.5,
              "prompt": "Nhập thể tích phần trống (làm tròn đến hàng đơn vị)"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "short": [
        "0,05",
        "0,56",
        "50",
        "2",
        "262"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/1FVn-u9snfVknWPD9iyIjyU8hGb36wdkP/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-thi-thu-toan-vao-lop-10-dot-2-nam-2025-phong-gddt-hoang-mai-ng.docx"
  },
  {
    "id": "ts10-20",
    "category": "ts10",
    "order": 20,
    "title": "Đề số 20",
    "desc": "PGD&ĐT Huyện Anh Sơn - Thi thử TS10 2025 - 2026 (Tự luận)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1ac6ZmTjWaPSORa2cu_7w7pBGAzo6bMl6/preview",
    "docViewUrl": "https://drive.google.com/file/d/1ac6ZmTjWaPSORa2cu_7w7pBGAzo6bMl6/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1LyKu-opxcbPcMgrxrStZtHqfJQtP7GxD/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1LyKu-opxcbPcMgrxrStZtHqfJQtP7GxD/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/17zjufzMMh11BPXh4ovG_fTw6NK6EsqF_/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "essay_only",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Đề thi Tự luận (5 bài - 120 phút) (Trả lời ngắn ≤ 4 kí tự)",
          "items": [
            {
              "label": "Câu 1",
              "points": 1.5,
              "prompt": "Nhập số nhóm máu trong dữ liệu trên"
            },
            {
              "label": "Câu 2",
              "points": 2.0,
              "prompt": "Nhập giá trị của tham số b trong câu c"
            },
            {
              "label": "Câu 3",
              "points": 2.0,
              "prompt": "Nhập số dãy ghế ban đầu của hội trường"
            },
            {
              "label": "Câu 4",
              "points": 3.0,
              "prompt": "Nhập số kí tự minh họa câu hỏi hình học"
            },
            {
              "label": "Câu 5",
              "points": 1.5,
              "prompt": "Nhập chiều cao của bể cá để tiết kiệm nhất"
            }
          ],
          "count": 5
        }
      ]
    },
    "answerKey": {
      "short": [
        "4",
        "6",
        "20",
        "0",
        "1"
      ]
    },
    "driveUrl": "https://docs.google.com/document/d/1B3dzjdDYgQD2ylSLiM7xEVgPWPufwfKH/edit?usp=drivesdk&ouid=114641641259879975559&rtpof=true&sd=true",
    "driveFileName": "Toan9-TS10-de-thi-thu-toan-tuyen-sinh-lop-10-nam-2025-2026-phong-gddt-anh-so.docx"
  },
  {
    "id": "ts10-21",
    "category": "ts10",
    "order": 21,
    "title": "Đề số 21",
    "desc": "Sở GD&ĐT Hà Nội - Đề thi chính thức vào 10 (2026 - 2027)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1RIeMpm5aXFvmMD7GmRUtqdki2m-XSkoN/preview",
    "docViewUrl": "https://drive.google.com/file/d/1RIeMpm5aXFvmMD7GmRUtqdki2m-XSkoN/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/12JwxhDn0opavsVDsg80pzQJiVCgfrwbV/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/12JwxhDn0opavsVDsg80pzQJiVCgfrwbV/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1Om3WXivcBjHFrmI0r38ncdAfxjnwld0n/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 5,
          "items": [
            {
              "label": "Câu I",
              "points": 1.5,
              "prompt": "Tính xác suất của biến cố A trong ý 2, viết dưới dạng phân số tối giản a/b dạng a,b hoặc số thập phân làm tròn."
            },
            {
              "label": "Câu II",
              "points": 1.5,
              "prompt": "Tìm giá trị của biểu thức A tại x = 25 (ý 1), viết dưới dạng phân số tối giản hoặc số thập phân."
            },
            {
              "label": "Câu III",
              "points": 2.5,
              "prompt": "Hỏi theo kế hoạch, mỗi ngày tổ sản xuất may bao nhiêu chiếc áo? Nhập số lượng áo."
            },
            {
              "label": "Câu IV",
              "points": 4.0,
              "prompt": "Hỏi cần múc ít nhất bao nhiêu xô để đổ đầy bể ở ý b, nhập số nguyên."
            },
            {
              "label": "Câu V",
              "points": 0.5,
              "prompt": "Hỏi công ty nên thuê kho xưởng trong bao nhiêu ngày? Nhập số ngày."
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "0,5",
        "0,2",
        "30",
        "17",
        "8"
      ]
    },
    "driveFileName": "ts10_21_h-n-i_2026-2027-DeBai.pdf"
  },
  {
    "id": "ts10-22",
    "category": "ts10",
    "order": 22,
    "title": "Đề số 22",
    "desc": "Sở GD&ĐT Thành phố Hồ Chí Minh - Đề thi chính thức vào 10 (2026 - 2027)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1gNJihoTj_s65cxNCDbFVK0PrX6AsIMtl/preview",
    "docViewUrl": "https://drive.google.com/file/d/1gNJihoTj_s65cxNCDbFVK0PrX6AsIMtl/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1Aw1ZTxDLOCfaR0XG0EnbO1K1pdknsKvd/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1Aw1ZTxDLOCfaR0XG0EnbO1K1pdknsKvd/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1ZoXC18_yfys4pZqHPZ4jeG0UDbcTFJ4w/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 7,
          "items": [
            {
              "label": "Bài 1",
              "points": 1.5,
              "prompt": "Nhập tung độ của điểm M thuộc đồ thị có hoành độ bằng 6."
            },
            {
              "label": "Bài 2",
              "points": 1.0,
              "prompt": "Nhập giá trị của biểu thức A đã cho."
            },
            {
              "label": "Bài 3",
              "points": 1.5,
              "prompt": "Nhập xác suất của biến cố B dưới dạng số thập phân."
            },
            {
              "label": "Bài 4",
              "points": 1.0,
              "prompt": "Nhập chiều rộng của mảnh đất theo mét."
            },
            {
              "label": "Bài 5",
              "points": 1.0,
              "prompt": "Nhập chi phí sơn bình tính theo nghìn đồng."
            },
            {
              "label": "Bài 6",
              "points": 1.0,
              "prompt": "Nhập số ngày hai đội cùng làm xong công việc."
            },
            {
              "label": "Bài 7",
              "points": 3.0,
              "prompt": "Nhập tử số của diện tích tam giác IHJ theo R (biết mẫu là 12)."
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "9",
        "7",
        "0,7",
        "16",
        "14",
        "4",
        "1"
      ]
    },
    "driveFileName": "ts10_22_tp-hcm_2026-2027-DeBai.pdf"
  },
  {
    "id": "ts10-23",
    "category": "ts10",
    "order": 23,
    "title": "Đề số 23",
    "desc": "Sở GD&ĐT Đà Nẵng - Đề thi chính thức vào 10 (2026 - 2027)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1tPdmR2OyxGxQQ-OfbSbltBhxNj0RhY72/preview",
    "docViewUrl": "https://drive.google.com/file/d/1tPdmR2OyxGxQQ-OfbSbltBhxNj0RhY72/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1nGyJCFj1BNJ4-EMb5HIWiUxOHNFCOwgx/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1nGyJCFj1BNJ4-EMb5HIWiUxOHNFCOwgx/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/14jNa6Fvk2PxbPBVW1ZSZCrc-kUgK8EuI/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 6,
          "items": [
            {
              "label": "Câu 1",
              "points": 1.5,
              "prompt": "Tính giá trị biểu thức A và tổng doanh thu du lịch các địa phương"
            },
            {
              "label": "Câu 2",
              "points": 2.0,
              "prompt": "Tính giá trị biểu thức P của phương trình bậc hai"
            },
            {
              "label": "Câu 3",
              "points": 1.0,
              "prompt": "Tính xác suất biến cố rút tấm thẻ thỏa mãn điều kiện bài toán"
            },
            {
              "label": "Câu 4",
              "points": 1.5,
              "prompt": "Tính khoảng cách từ ô tô đến tòa nhà làm tròn đến chữ số thập phân thứ nhất"
            },
            {
              "label": "Câu 5",
              "points": 2.0,
              "prompt": "Tính số bộ đồng phục mỗi ngày cơ sở may được theo kế hoạch"
            },
            {
              "label": "Câu 6",
              "points": 2.0,
              "prompt": "Nhập số 1 xác nhận hoàn thành phần hình học"
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "6",
        "-8",
        "0,4",
        "20,2",
        "30",
        "1"
      ]
    },
    "driveFileName": "ts10_23_n-ng_2026-2027-DeBai.pdf"
  },
  {
    "id": "ts10-24",
    "category": "ts10",
    "order": 24,
    "title": "Đề số 24",
    "desc": "Sở GD&ĐT Hải Phòng - Đề thi chính thức vào 10 (2026 - 2027)",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1UDmsKbwD04wIQKLUYz0hRKVk-l1tmY3m/preview",
    "docViewUrl": "https://drive.google.com/file/d/1UDmsKbwD04wIQKLUYz0hRKVk-l1tmY3m/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1TC7Nqanf1fJeNAXenYWXAgRrmAlDYW3v/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1TC7Nqanf1fJeNAXenYWXAgRrmAlDYW3v/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1RLdpzh-HNCyDotJyM4ZVFJdNMNIjD_27/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "I. Trắc nghiệm (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "II. Đúng / Sai (4 câu)",
          "count": 4,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "III. Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 6,
          "items": [
            {
              "label": "Câu 1",
              "points": 1.0,
              "prompt": "Tìm giá trị của k6 từ diện tích tứ giác ABOC là S = kR^2 cm2. Nhập k6 nguyên"
            },
            {
              "label": "Câu 2",
              "points": 1.0,
              "prompt": "Tính tần số tương đối của dữ liệu điểm 10 theo phần trăm. Nhập số phần trăm không kèm %"
            },
            {
              "label": "Câu 3",
              "points": 1.0,
              "prompt": "Tính diện tích phần tô đậm làm tròn đến hàng phần mười. Nhập số thập phân"
            },
            {
              "label": "Câu 4",
              "points": 1.0,
              "prompt": "Tính chiều dài quãng đường AB theo km. Nhập số nguyên"
            },
            {
              "label": "Câu 5",
              "points": 1.0,
              "prompt": "Tính tổng a + b của biểu thức kết quả P. Nhập số nguyên"
            },
            {
              "label": "Câu 6",
              "points": 1.0,
              "prompt": "Tìm nghiệm nguyên lớn nhất của bất phương trình. Nhập số nguyên"
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "D",
        "D",
        "D",
        "A",
        "C",
        "D",
        "A",
        "C",
        "C",
        "D",
        "C",
        "C"
      ],
      "tf": [
        [
          "Đ",
          "S",
          "Đ",
          "S"
        ],
        [
          "Đ",
          "S",
          "Đ",
          "S"
        ],
        [
          "S",
          "S",
          "Đ",
          "Đ"
        ],
        [
          "Đ",
          "Đ",
          "S",
          "Đ"
        ]
      ],
      "short": [
        "27",
        "22,5",
        "20,3",
        "200",
        "309",
        "8"
      ]
    },
    "driveFileName": "ts10_24_h-i-ph-ng_2026-2027-DeBai.pdf"
  },
  {
    "id": "ts10-25",
    "category": "ts10",
    "order": 25,
    "title": "Đề số 25",
    "desc": "Sở GD&ĐT Nghệ An - Đề thi chính thức vào 10 (2026 - 2027)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1MCUHHfgP7zZyCFz-OKL-EeDir4eklfVT/preview",
    "docViewUrl": "https://drive.google.com/file/d/1MCUHHfgP7zZyCFz-OKL-EeDir4eklfVT/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1WgxxDYSOeXmnfwmlg44kqQ8g1cdLGD4t/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1WgxxDYSOeXmnfwmlg44kqQ8g1cdLGD4t/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1JZXkqnoLkCF55auiea39lyhXqpgRS5OU/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 5,
          "items": [
            {
              "label": "Câu 1",
              "points": 1.5,
              "prompt": "Nhập tần số tương đối của nhóm [17; 18) theo phần trăm dưới dạng số nguyên:"
            },
            {
              "label": "Câu 2",
              "points": 2.0,
              "prompt": "Nhập giá trị của tham số a trong hàm số:"
            },
            {
              "label": "Câu 3",
              "points": 2.5,
              "prompt": "Nhập giá trị của biểu thức P đã rút gọn:"
            },
            {
              "label": "Câu 4",
              "points": 3.0,
              "prompt": "Nhập chứng minh hình học cho câu này:"
            },
            {
              "label": "Câu 5",
              "points": 1.0,
              "prompt": "Nhập giá trị lớn nhất của thể tích vật trang trí làm tròn đến phần nguyên:"
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "30",
        "1,5",
        "3,5",
        "0",
        "261"
      ]
    },
    "driveFileName": "ts10_25_ngh-an_2026-2027-DeBai.pdf"
  },
  {
    "id": "ts10-26",
    "category": "ts10",
    "order": 26,
    "title": "Đề số 26",
    "desc": "Sở GD&ĐT Thanh Hóa - Đề thi chính thức vào 10 (2026 - 2027)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1SBRSLHugedPRBznWcuc-RlOpaPYK97dC/preview",
    "docViewUrl": "https://drive.google.com/file/d/1SBRSLHugedPRBznWcuc-RlOpaPYK97dC/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1OmIESwna4Vu-wSv7ZplF9-MfFxQRM5WA/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1OmIESwna4Vu-wSv7ZplF9-MfFxQRM5WA/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1L7Fk1VJNVIdl6-xX2ue1fdZRjk00YMc9/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 120,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "I. Trắc nghiệm (8 câu)",
          "count": 8,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p2",
          "title": "III. Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 7,
          "items": [
            {
              "label": "Câu 9",
              "points": 1.5,
              "prompt": "Tính tổng các nghiệm của phương trình ở câu a và câu b, làm tròn đến phần nguyên."
            },
            {
              "label": "Câu 10",
              "points": 1.0,
              "prompt": "Tính giá trị của biểu thức A khi x bằng 4."
            },
            {
              "label": "Câu 11",
              "points": 1.0,
              "prompt": "Tìm giá trị của m thỏa mãn yêu cầu bài toán."
            },
            {
              "label": "Câu 12",
              "points": 1.0,
              "prompt": "Tính số tiền hộ kinh doanh vay ở ngân hàng X theo triệu đồng."
            },
            {
              "label": "Câu 13",
              "points": 1.0,
              "prompt": "Tính bán kính của mỗi viên bi làm tròn đến hàng phần trăm."
            },
            {
              "label": "Câu 14",
              "points": 2.0,
              "prompt": "Nhập số 0 vì đây là câu hỏi hình học chứng minh thuần túy."
            },
            {
              "label": "Câu 15",
              "points": 2.0,
              "prompt": "Tính chu vi của mảnh đất ABCD theo mét."
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "A",
        "B",
        "C",
        "D",
        "C",
        "C",
        "D",
        "B"
      ],
      "tf": [],
      "short": [
        "3",
        "5",
        "5",
        "500",
        "1,65",
        "0",
        "1040"
      ]
    },
    "driveFileName": "ts10_26_thanh-h-a_2026-2027-DeBai.pdf"
  },
  {
    "id": "ts10-27",
    "category": "ts10",
    "order": 27,
    "title": "Đề số 27",
    "desc": "Sở GD&ĐT Bắc Ninh - Đề thi chính thức vào 10 (2026 - 2027)",
    "duration": 50,
    "docPreviewUrl": "https://drive.google.com/file/d/1QE4VRzKFAy_rkX-ghdm96YyA0SD4a8-B/preview",
    "docViewUrl": "https://drive.google.com/file/d/1QE4VRzKFAy_rkX-ghdm96YyA0SD4a8-B/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1laAe6AjM1Nqel7iIrSc3l2v_HprPLdgG/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1laAe6AjM1Nqel7iIrSc3l2v_HprPLdgG/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1OaSFR4eSuk0vvq3V2IMhlqIAlZggRZhl/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 50,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "I. Trắc nghiệm (32 câu)",
          "count": 32,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p2",
          "title": "III. Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 10,
          "items": [
            {
              "label": "Câu 1a",
              "points": 0.5,
              "prompt": "Giải bất phương trình 5x - 20 <= 0, tìm giá trị lớn nhất của x đạt được."
            },
            {
              "label": "Câu 1b",
              "points": 0.5,
              "prompt": "Tìm nghiệm x của phương trình đã cho."
            },
            {
              "label": "Câu 1c",
              "points": 0.5,
              "prompt": "Tính giá trị của biểu thức rút gọn tại x = 4."
            },
            {
              "label": "Câu 2",
              "points": 1.0,
              "prompt": "Tính giá trị niêm yết của cái cặp sách (đơn vị nghìn đồng)."
            },
            {
              "label": "Câu 3a",
              "points": 0.5,
              "prompt": "Tìm tổng các nghiệm của phương trình với m = -7."
            },
            {
              "label": "Câu 3b",
              "points": 0.5,
              "prompt": "Tìm giá trị của tham số m thỏa mãn điều kiện bài toán."
            },
            {
              "label": "Câu 4a",
              "points": 0.75,
              "prompt": "Số điểm thuộc đường tròn được chứng minh trong câu a."
            },
            {
              "label": "Câu 4b",
              "points": 0.75,
              "prompt": "Tính biểu thức AD.AE + BH.BA theo R với R = 1."
            },
            {
              "label": "Câu 4c",
              "points": 0.5,
              "prompt": "Giá trị nhỏ nhất của T nhân với R khi C di động (làm tròn lấy phần nguyên)."
            },
            {
              "label": "Câu 5",
              "points": 0.5,
              "prompt": "Tìm giá trị lớn nhất của biểu thức P."
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "B",
        "B",
        "C",
        "A",
        "A",
        "A",
        "C",
        "A",
        "C",
        "C",
        "A",
        "D",
        "D",
        "C",
        "A",
        "D",
        "B",
        "C",
        "A",
        "B",
        "D",
        "A",
        "C",
        "B",
        "D",
        "B",
        "A",
        "D",
        "B",
        "B",
        "C",
        "C"
      ],
      "tf": [],
      "short": [
        "4",
        "3",
        "12",
        "350",
        "2",
        "1",
        "4",
        "4",
        "2",
        "1"
      ]
    },
    "driveFileName": "ts10_27_b-c-ninh_2026-2027-DeBai.pdf"
  },
  {
    "id": "ts10-28",
    "category": "ts10",
    "order": 28,
    "title": "Đề số 28",
    "desc": "Sở GD&ĐT Quảng Ninh - Đề thi chính thức vào 10 (2026 - 2027)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1Fnh0aKryVswEXbxb1CIqSi0SnabXzGhi/preview",
    "docViewUrl": "https://drive.google.com/file/d/1Fnh0aKryVswEXbxb1CIqSi0SnabXzGhi/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/12RvretgwBaFLB3MVzPcU24vQ0wiivIv4/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/12RvretgwBaFLB3MVzPcU24vQ0wiivIv4/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1Te61f9BeMz59oN4jiqt-h-E0F0kPoCff/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 120,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "I. Trắc nghiệm (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p2",
          "title": "III. Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 7,
          "items": [
            {
              "label": "Câu 1",
              "points": 0.75,
              "prompt": "Tính giá trị biểu thức P khi x = 4, viết kết quả dưới dạng số thập phân."
            },
            {
              "label": "Câu 2",
              "points": 0.75,
              "prompt": "Tìm nghiệm x của hệ phương trình, viết giá trị x."
            },
            {
              "label": "Câu 3",
              "points": 0.75,
              "prompt": "Tìm giá trị nguyên nhỏ nhất của x thỏa mãn bất phương trình."
            },
            {
              "label": "Câu 4",
              "points": 0.75,
              "prompt": "Tính giá trị của biểu thức P đã cho."
            },
            {
              "label": "Câu 5",
              "points": 1.0,
              "prompt": "Tính thời gian máy bơm thứ nhất bơm riêng đầy bể theo giờ."
            },
            {
              "label": "Câu 6",
              "points": 2.5,
              "prompt": "Điền mã định danh bài toán hình học tự luận."
            },
            {
              "label": "Câu 7",
              "points": 0.5,
              "prompt": "Tìm khoảng cách BH tính bằng km để thời gian đi nhỏ nhất."
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "B",
        "D",
        "C",
        "A",
        "B",
        "C",
        "D",
        "B",
        "A",
        "A",
        "C",
        "D"
      ],
      "tf": [],
      "short": [
        "1,2",
        "4",
        "0",
        "-5",
        "8",
        "6",
        "3"
      ]
    },
    "driveFileName": "ts10_28_qu-ng-ninh_2026-2027-DeBai.pdf"
  },
  {
    "id": "ts10-29",
    "category": "ts10",
    "order": 29,
    "title": "Đề số 29",
    "desc": "Sở GD&ĐT Thành phố Cần Thơ - Đề thi chính thức vào 10 (2026 - 2027)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1eyLrh1boMae4p4870Pz8NcyZQacylvaF/preview",
    "docViewUrl": "https://drive.google.com/file/d/1eyLrh1boMae4p4870Pz8NcyZQacylvaF/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1KTY295bhoTW8BvOMLSehrkY0VCO0IYHi/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1KTY295bhoTW8BvOMLSehrkY0VCO0IYHi/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1RJptlTD3d02JCK9HBjEAkOk19Y5EzV1h/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 120,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "I. Trắc nghiệm (20 câu)",
          "count": 20,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "II. Đúng / Sai (2 câu)",
          "count": 2,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "III. Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 5,
          "items": [
            {
              "label": "Câu 23a",
              "points": 0.5,
              "prompt": "Rút gọn biểu thức M = 3√147 - 4√12 - 2√27, nhập giá trị của M viết dưới dạng tích a√3 thì điền hệ số a"
            },
            {
              "label": "Câu 24a",
              "points": 0.5,
              "prompt": "Cho phương trình x² - 3x - 9 = 0 có hai nghiệm x1, x2. Tính giá trị của biểu thức P = x1/(x2 - 5) + x2/(x1 - 5)"
            },
            {
              "label": "Câu 24b",
              "points": 0.5,
              "prompt": "Hỏi thực tế bác Năm phải trả bao nhiêu tiền vật liệu cho mỗi mét vuông xây dựng (triệu đồng)?"
            },
            {
              "label": "Câu 25",
              "points": 0.5,
              "prompt": "Tính xác suất để tích các số ghi trên hai tấm thẻ được lấy ra là số lẻ, viết dưới dạng phân số tối giản a/b thì điền kết quả dưới dạng số thập phân"
            },
            {
              "label": "Câu 26c",
              "points": 0.5,
              "prompt": "Tính diện tích tứ giác ANOC theo R, nhập hệ số của R²√3 dưới dạng phân số thập phân hoặc số nguyên"
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "A",
        "B",
        "A",
        "C",
        "C",
        "B",
        "D",
        "A",
        "D",
        "C",
        "A",
        "C",
        "D",
        "B",
        "B",
        "A",
        "D",
        "D",
        "B",
        "C"
      ],
      "tf": [
        [
          "Đ",
          "S",
          "S",
          "Đ"
        ],
        [
          "Đ",
          "Đ",
          "Đ",
          "S"
        ]
      ],
      "short": [
        "7",
        "12",
        "6,6",
        "0,5",
        "0,75"
      ]
    },
    "driveFileName": "ts10_29_c-n-th_2026-2027-DeBai.pdf"
  },
  {
    "id": "ts10-30",
    "category": "ts10",
    "order": 30,
    "title": "Đề số 30",
    "desc": "Sở GD&ĐT Phú Thọ - Đề thi chính thức vào 10 (2026 - 2027)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1H6kKHQUzfKV7Ew4j7A5dOQ8MpcDGx5Wp/preview",
    "docViewUrl": "https://drive.google.com/file/d/1H6kKHQUzfKV7Ew4j7A5dOQ8MpcDGx5Wp/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1XdVwJBMUc9cf8Qtl7SMU8TpjSBFqVZwu/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1XdVwJBMUc9cf8Qtl7SMU8TpjSBFqVZwu/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1VfqAevZqezp6O8KoCdybRc7Vw6YWOf8F/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 120,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "I. Trắc nghiệm (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p2",
          "title": "III. Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 6,
          "items": [
            {
              "label": "Bài 1",
              "points": 1.5,
              "prompt": "Nhập giá trị số x trong nghiệm duy nhất của hệ phương trình."
            },
            {
              "label": "Bài 2",
              "points": 0.5,
              "prompt": "Nhập giá trị tử số phân số tối giản của xác suất biến cố A."
            },
            {
              "label": "Bài 3",
              "points": 0.5,
              "prompt": "Nhập giá trị chiều cao mực nước sau khi thả viên bi làm tròn đến chữ số thập phân thứ nhất."
            },
            {
              "label": "Bài 4",
              "points": 1.0,
              "prompt": "Nhập số lượng máy công ty phải sử dụng để thực hiện xong đơn hàng."
            },
            {
              "label": "Bài 5",
              "points": 3.0,
              "prompt": "Nhập giá trị diện tích lớn nhất của tam giác BST với R = 1."
            },
            {
              "label": "Bài 6",
              "points": 0.5,
              "prompt": "Nhập giá trị tử số phân số tối giản của giá trị lớn nhất biểu thức P nhân 4."
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "C",
        "D",
        "C",
        "B",
        "D",
        "A",
        "B",
        "D",
        "A",
        "A",
        "B",
        "C"
      ],
      "tf": [],
      "short": [
        "3",
        "1",
        "10,3",
        "25",
        "0",
        "9"
      ]
    },
    "driveFileName": "ts10_30_ph-th_2026-2027-DeBai.pdf"
  },
  {
    "id": "ts10-31",
    "category": "ts10",
    "order": 31,
    "title": "Đề số 31",
    "desc": "Sở GD&ĐT Khánh Hòa - Đề thi chính thức vào 10 (2026 - 2027)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1TAhX_BzL6vXp9LZa6-ZH89lAzVwy5bxY/preview",
    "docViewUrl": "https://drive.google.com/file/d/1TAhX_BzL6vXp9LZa6-ZH89lAzVwy5bxY/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1bCgexjCH726pL21CR3uAX8vLrUNeRxqo/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1bCgexjCH726pL21CR3uAX8vLrUNeRxqo/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/16ylh0HpbZwekckLnmLL8yKi1tLVtb_VP/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 120,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "I. Trắc nghiệm (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "II. Đúng / Sai (2 câu)",
          "count": 2,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "III. Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 4,
          "items": [
            {
              "label": "Câu 15",
              "points": 0.5,
              "prompt": "Tính giá trị biểu thức P"
            },
            {
              "label": "Câu 16",
              "points": 0.5,
              "prompt": "Ông A sẽ trả hết nợ vào tháng mấy năm 2026"
            },
            {
              "label": "Câu 17",
              "points": 0.5,
              "prompt": "Diện tích xung quanh của hình nón là bao nhiêu cm2 làm tròn đến phần mười"
            },
            {
              "label": "Câu 18",
              "points": 0.5,
              "prompt": "Tính diện tích phần gỗ còn lại làm tròn đến hàng phần trăm"
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "A",
        "B",
        "A",
        "B",
        "C",
        "A",
        "C",
        "C",
        "A",
        "B",
        "C",
        "A"
      ],
      "tf": [
        [
          "Đ",
          "Đ",
          "S",
          "Đ"
        ],
        [
          "Đ",
          "S",
          "S",
          "S"
        ]
      ],
      "short": [
        "5",
        "9",
        "35,3",
        "3,48"
      ]
    },
    "driveFileName": "ts10_31_kh-nh-h-a_2026-2027-DeBai.pdf"
  },
  {
    "id": "ts10-32",
    "category": "ts10",
    "order": 32,
    "title": "Đề số 32",
    "desc": "Sở GD&ĐT Thành phố Huế - Đề thi chính thức vào 10 (2026 - 2027)",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1UmeU3B7y04aLA3yOfKNVqTgve5NuaNeA/preview",
    "docViewUrl": "https://drive.google.com/file/d/1UmeU3B7y04aLA3yOfKNVqTgve5NuaNeA/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1Xn9h9HjU0CuO7sGopgq7tsGku9lx2Lg5/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1Xn9h9HjU0CuO7sGopgq7tsGku9lx2Lg5/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1pj_QSOr50Ki7rd0rYIl1mSjWyE8_4s_u/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 7,
          "items": [
            {
              "label": "Câu 1",
              "points": 1.5,
              "prompt": "Nhập giá trị của biểu thức C sau khi rút gọn tại x = 4."
            },
            {
              "label": "Câu 2",
              "points": 1.0,
              "prompt": "Nhập giá trị của biểu thức P."
            },
            {
              "label": "Câu 3",
              "points": 1.5,
              "prompt": "Nhập số người đi bộ từ 2 km đến dưới 4 km."
            },
            {
              "label": "Câu 4",
              "points": 1.0,
              "prompt": "Nhập số tiền vé đoàn khách phải trả theo đơn vị nghìn đồng."
            },
            {
              "label": "Câu 5",
              "points": 1.0,
              "prompt": "Nhập số phần quà nhóm tình nguyện dự định gói mỗi ngày."
            },
            {
              "label": "Câu 6",
              "points": 3.0,
              "prompt": "Nhập số 1 để hoàn thành bài toán hình học."
            },
            {
              "label": "Câu 7",
              "points": 1.0,
              "prompt": "Nhập chiều cao lượng nước trong ly thứ hai làm tròn đến hàng đơn vị."
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "4",
        "9",
        "24",
        "2480",
        "60",
        "1",
        "8"
      ]
    },
    "driveFileName": "ts10_32_hu_2026-2027-DeBai.pdf"
  },
  {
    "id": "ts10-33",
    "category": "ts10",
    "order": 33,
    "title": "Đề số 33",
    "desc": "Sở GD&ĐT Hưng Yên - Đề thi chính thức vào 10 (2026 - 2027)",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1VFn2jMquBil6T7eNuJrJObqPq2-OiiGX/preview",
    "docViewUrl": "https://drive.google.com/file/d/1VFn2jMquBil6T7eNuJrJObqPq2-OiiGX/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1t016OGyXnkVT8Mp7P-GfzHrWDTTCIolU/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1t016OGyXnkVT8Mp7P-GfzHrWDTTCIolU/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1swDevVSdmzDoc49FBqok2xfRt08dJEIR/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "I. Trắc nghiệm (26 câu)",
          "count": 26,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "II. Đúng / Sai (2 câu)",
          "count": 2,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "III. Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 6,
          "items": [
            {
              "label": "Bài 1",
              "points": 1.0,
              "prompt": "Tổng các giá trị nguyên âm của x thỏa mãn bất phương trình là bao nhiêu?"
            },
            {
              "label": "Bài 2",
              "points": 1.0,
              "prompt": "Hỏi trong tháng 3, tổ A sản xuất được bao nhiêu sản phẩm?"
            },
            {
              "label": "Bài 3",
              "points": 1.0,
              "prompt": "Chiều cao của ngọn núi bằng bao nhiêu mét làm tròn đến chữ số thập phân thứ nhất?"
            },
            {
              "label": "Bài 4",
              "points": 1.0,
              "prompt": "Diện tích phần lát gạch trong vòng xuyến là bao nhiêu mét vuông?"
            },
            {
              "label": "Bài 5",
              "points": 1.0,
              "prompt": "Giá trị của biểu thức m + n bằng bao nhiêu?"
            },
            {
              "label": "Bài 6",
              "points": 1.0,
              "prompt": "Thể tích của quả bóng đá là bao nhiêu dm³ làm tròn đến hàng phần trăm?"
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "B",
        "D",
        "A",
        "D",
        "A",
        "B",
        "A",
        "C",
        "C",
        "D",
        "B",
        "D",
        "B",
        "C",
        "B",
        "A",
        "D",
        "D",
        "C",
        "A",
        "D",
        "A",
        "C",
        "B",
        "D",
        "B"
      ],
      "tf": [
        [
          "Đ",
          "Đ",
          "Đ",
          "S"
        ],
        [
          "Đ",
          "S",
          "S",
          "Đ"
        ]
      ],
      "short": [
        "-15",
        "320",
        "69,1",
        "99",
        "2",
        "5,57"
      ]
    },
    "driveFileName": "ts10_33_h-ng-y-n_2026-2027-DeBai.pdf"
  },
  {
    "id": "ts10-34",
    "category": "ts10",
    "order": 34,
    "title": "Đề số 34",
    "desc": "Sở GD&ĐT Hà Tĩnh - Đề thi chính thức vào 10 (2026 - 2027)",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/17_2csIwPV3do8qOcVdmTT_jNA2DShFEo/preview",
    "docViewUrl": "https://drive.google.com/file/d/17_2csIwPV3do8qOcVdmTT_jNA2DShFEo/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1T1Sd6Pvj-szd3pP7xapRJsd62NC_HN2o/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1T1Sd6Pvj-szd3pP7xapRJsd62NC_HN2o/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1URPy_47jyTwad7F_t6PbhKd-jQK7s_KL/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "I. Trắc nghiệm (8 câu)",
          "count": 8,
          "pointsPerQ": 0.25
        },
        {
          "type": "short",
          "id": "p2",
          "title": "III. Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 8,
          "items": [
            {
              "label": "Cau 9",
              "points": 1.0,
              "prompt": "Hay nhap gia tri cua mau so da rut gon (tu so la 1) cua bieu thuc A."
            },
            {
              "label": "Cau 10",
              "points": 1.0,
              "prompt": "Hay nhap gia tri cua bieu thuc T sau khi da tinh toan."
            },
            {
              "label": "Cau 11",
              "points": 1.0,
              "prompt": "Hay nhap tong gia tri x + y cua he phuong trinh."
            },
            {
              "label": "Cau 12a",
              "points": 1.0,
              "prompt": "Hay nhap tu so cua xac suat bien co A."
            },
            {
              "label": "Cau 12b",
              "points": 1.0,
              "prompt": "Hay nhap van toc ban dau cua o to."
            },
            {
              "label": "Cau 13",
              "points": 1.0,
              "prompt": "Nhap so 1 neu da hoan thanh chung minh hinh hoc."
            },
            {
              "label": "Cau 14a",
              "points": 0.5,
              "prompt": "Nhap chieu cao cua hinh non dat the tich lon nhat."
            },
            {
              "label": "Cau 14b",
              "points": 0.5,
              "prompt": "Nhap gia tri nho nhat cua bieu thuc P nhan 2 (de la so nguyen)."
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "C",
        "A",
        "C",
        "D",
        "B",
        "A",
        "D",
        "B"
      ],
      "tf": [],
      "short": [
        "3",
        "-24",
        "3",
        "5",
        "60",
        "1",
        "8",
        "6"
      ]
    },
    "driveFileName": "ts10_34_h-t-nh_2026-2027-DeBai.pdf"
  },
  {
    "id": "ts10-35",
    "category": "ts10",
    "order": 35,
    "title": "Đề số 35",
    "desc": "Sở GD&ĐT Đồng Nai - Đề thi chính thức vào 10 (2026 - 2027)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1R5v7IIOH5Gisqp48E69HDMRSdVYJmiWv/preview",
    "docViewUrl": "https://drive.google.com/file/d/1R5v7IIOH5Gisqp48E69HDMRSdVYJmiWv/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/10aK6GllUqvaoAx3SqragyBRKn8VZ0qNH/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/10aK6GllUqvaoAx3SqragyBRKn8VZ0qNH/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1FLxDM2EV9q80Kqh9NgOAjC83fQBKCJMD/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 6,
          "items": [
            {
              "label": "Bài 1",
              "points": 1.5,
              "prompt": "Nhập nghiệm lớn nhất của phương trình x^2 + 6x - 7 = 0."
            },
            {
              "label": "Bài 2",
              "points": 1.0,
              "prompt": "Nhập giá trị của biểu thức P = √25 + ∛(-27)."
            },
            {
              "label": "Bài 3",
              "points": 2.5,
              "prompt": "Nhập giá trị của biểu thức M = x1^2 + x2^2 với x1, x2 là nghiệm của x^2 + 7x + 3 = 0."
            },
            {
              "label": "Bài 4",
              "points": 1.5,
              "prompt": "Nhập giá trị phần trăm (không kí tự %) của tần số tương đối nhóm [14;21)."
            },
            {
              "label": "Bài 5",
              "points": 1.5,
              "prompt": "Nhập thể tích hình trụ theo đề bài (làm tròn đến hàng đơn vị)."
            },
            {
              "label": "Bài 6",
              "points": 2.0,
              "prompt": "Nhập tổng số điểm tối đa của đề thi này."
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "1",
        "2",
        "43",
        "40",
        "1413",
        "10"
      ]
    },
    "driveFileName": "ts10_35_ng-nai_2026-2027-DeBai.pdf"
  },
  {
    "id": "ts10-36",
    "category": "ts10",
    "order": 36,
    "title": "Đề số 36",
    "desc": "Sở GD&ĐT Thái Nguyên - Đề thi chính thức vào 10 (2026 - 2027)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1cctj-q9X33BXueRIAUWCMQM8xy-LoKDm/preview",
    "docViewUrl": "https://drive.google.com/file/d/1cctj-q9X33BXueRIAUWCMQM8xy-LoKDm/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1kkc5YGpfFKU0267D_NjZqb78GSQQCHeL/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1kkc5YGpfFKU0267D_NjZqb78GSQQCHeL/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/13DfLU3uDQbmiCm3ptlRz8RV2DounW9Mq/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 7,
          "items": [
            {
              "label": "Câu 1",
              "points": 1.0,
              "prompt": "Tính giá trị của biểu thức P đã rút gọn."
            },
            {
              "label": "Câu 2",
              "points": 2.0,
              "prompt": "Nhập tổng các nghiệm của phương trình ở phần a và nghiệm y của hệ phần b (ví dụ 3+4+1=8)."
            },
            {
              "label": "Câu 3",
              "points": 1.0,
              "prompt": "Tính chiều dài xương chày t theo cm của người đó."
            },
            {
              "label": "Câu 4",
              "points": 1.0,
              "prompt": "Tính số học sinh đạt danh hiệu học sinh giỏi của lớp 9A."
            },
            {
              "label": "Câu 5",
              "points": 1.5,
              "prompt": "Tính số lượng người có nhóm máu phổ biến nhất trong cuộc khảo sát."
            },
            {
              "label": "Câu 6",
              "points": 2.0,
              "prompt": "Tính độ dài cạnh BC của tam giác ABC làm tròn đến phần nguyên."
            },
            {
              "label": "Câu 7",
              "points": 1.5,
              "prompt": "Nhập giá trị độ dài HK nhân HQ bằng tích HP và HC nhân 2, điền số 2."
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "3",
        "8",
        "35",
        "21",
        "80",
        "7",
        "2"
      ]
    },
    "driveFileName": "ts10_36_th-i-nguy-n_2026-2027-DeBai.pdf"
  },
  {
    "id": "ts10-37",
    "category": "ts10",
    "order": 37,
    "title": "Đề số 37",
    "desc": "Sở GD&ĐT Tuyên Quang - Đề thi chính thức vào 10 (2026 - 2027)",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/113b9zpn47B0Qe6A2U-NW8-b2biZCVRGA/preview",
    "docViewUrl": "https://drive.google.com/file/d/113b9zpn47B0Qe6A2U-NW8-b2biZCVRGA/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1kdeQ3DE4g8baOCvIk4TsdKbEeuN79Grj/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1kdeQ3DE4g8baOCvIk4TsdKbEeuN79Grj/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1emOZIQM1y6JLQDaAGXwLoHpnYmECnTMd/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "I. Trắc nghiệm (40 câu)",
          "count": 40,
          "pointsPerQ": 0.25
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "D",
        "B",
        "D",
        "D",
        "C",
        "A",
        "B",
        "A",
        "D",
        "A",
        "D",
        "C",
        "B",
        "A",
        "B",
        "C",
        "C",
        "A",
        "C",
        "B",
        "A",
        "D",
        "D",
        "A",
        "D",
        "C",
        "B",
        "B",
        "D",
        "D",
        "B",
        "D",
        "A",
        "C",
        "A",
        "D",
        "B",
        "D",
        "B",
        "D"
      ],
      "tf": [],
      "short": []
    },
    "driveFileName": "ts10_37_tuyen-quang_2026-2027-DeBai.pdf"
  },
  {
    "id": "ts10-38",
    "category": "ts10",
    "order": 38,
    "title": "Đề số 38",
    "desc": "Sở GD&ĐT Đà Nẵng - Đề thi chính thức vào 10 (2025 - 2026)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/131TvaW0XpatMd9z7xiUgiJHzBnyM4o8f/preview",
    "docViewUrl": "https://drive.google.com/file/d/131TvaW0XpatMd9z7xiUgiJHzBnyM4o8f/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1vu4rL4gXufMdgAF0R1504XHcs8UiKqEo/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1vu4rL4gXufMdgAF0R1504XHcs8UiKqEo/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1eSjK83wVXDYE3MOPDu0RO1_NvfDmIWkM/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 6,
          "items": [
            {
              "label": "Câu 1",
              "points": 2.0,
              "prompt": "Tính giá trị biểu thức A và nhập khoảng cách AB làm tròn đến chữ số thập phân thứ nhất theo mét:"
            },
            {
              "label": "Câu 2",
              "points": 2.0,
              "prompt": "Giải phương trình nhận nghiệm và tính giá trị vé niêm yết mỗi người lớn:"
            },
            {
              "label": "Câu 3",
              "points": 2.0,
              "prompt": "Tính chiều dài bể bơi và diện tích phần lát gạch:"
            },
            {
              "label": "Câu 4",
              "points": 2.0,
              "prompt": "Tính diện tích hình quạt tròn ứng với cung nhỏ BC làm tròn đến chữ số thập phân thứ hai:"
            },
            {
              "label": "Câu 5",
              "points": 1.0,
              "prompt": "Tính số viên bi ít nhất cần thả vào bình để nước dâng lên mức tối thiểu:"
            },
            {
              "label": "Câu 6",
              "points": 1.0,
              "prompt": "Tính số phần tử của không gian mẫu trong bài toán bốc thăm:"
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "12,1",
        "1",
        "40",
        "9,42",
        "12",
        "6"
      ]
    },
    "driveFileName": "ts10_38_n-ng_2025-2026-DeBai.pdf"
  },
  {
    "id": "ts10-39",
    "category": "ts10",
    "order": 39,
    "title": "Đề số 39",
    "desc": "Sở GD&ĐT Hải Phòng - Đề thi chính thức vào 10 (2025 - 2026)",
    "duration": 90,
    "docPreviewUrl": "https://drive.google.com/file/d/1nwYWqMJW3VfB-rUsiqkPksiQVUEPPlPD/preview",
    "docViewUrl": "https://drive.google.com/file/d/1nwYWqMJW3VfB-rUsiqkPksiQVUEPPlPD/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1jH2xkbA2rtIk8ppbtsysvDbnsMDap80E/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1jH2xkbA2rtIk8ppbtsysvDbnsMDap80E/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1j6ht7J0H6dpCyrKTkRKp4oa7KBlgvtQM/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 90,
      "sections": [
        {
          "type": "mcq",
          "id": "p1",
          "title": "I. Trắc nghiệm (12 câu)",
          "count": 12,
          "pointsPerQ": 0.25
        },
        {
          "type": "tf",
          "id": "p2",
          "title": "II. Đúng / Sai (4 câu)",
          "count": 4,
          "pointsPerQ": 1.0
        },
        {
          "type": "short",
          "id": "p3",
          "title": "III. Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 6,
          "items": [
            {
              "label": "Câu 1",
              "points": 0.5,
              "prompt": "Tính độ dài đường sinh của hình nón làm tròn đến hàng phần mười."
            },
            {
              "label": "Câu 2",
              "points": 0.5,
              "prompt": "Tìm giá trị lớn nhất của chu vi hình chữ nhật ABCD."
            },
            {
              "label": "Câu 3",
              "points": 0.5,
              "prompt": "Tính giá trị của biểu thức A bằng bao nhiêu?"
            },
            {
              "label": "Câu 4",
              "points": 0.5,
              "prompt": "Tính giá trị của biểu thức B bằng bao nhiêu?"
            },
            {
              "label": "Câu 5",
              "points": 0.5,
              "prompt": "Tính khoảng cách từ cảng A đến vị trí điểm E theo kilômét."
            },
            {
              "label": "Câu 6",
              "points": 0.5,
              "prompt": "Tìm số câu trả lời chính xác ít nhất ở vòng sơ tuyển."
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [
        "A",
        "B",
        "D",
        "C",
        "C",
        "B",
        "A",
        "D",
        "D",
        "A",
        "B",
        "B"
      ],
      "tf": [
        [
          "Đ",
          "Đ",
          "S",
          "S"
        ],
        [
          "Đ",
          "S",
          "S",
          "Đ"
        ],
        [
          "Đ",
          "Đ",
          "S",
          "Đ"
        ],
        [
          "Đ",
          "Đ",
          "S",
          "S"
        ]
      ],
      "short": [
        "40,3",
        "8,9",
        "2",
        "28",
        "31,5",
        "8"
      ]
    },
    "driveFileName": "ts10_39_h-i-ph-ng_2025-2026-DeBai.pdf"
  },
  {
    "id": "ts10-40",
    "category": "ts10",
    "order": 40,
    "title": "Đề số 40",
    "desc": "Sở GD&ĐT Nghệ An - Đề thi chính thức vào 10 (2025 - 2026)",
    "duration": 120,
    "docPreviewUrl": "https://drive.google.com/file/d/1mqjTilcPNWKfic0A53BuhwLLCIcF1iTd/preview",
    "docViewUrl": "https://drive.google.com/file/d/1mqjTilcPNWKfic0A53BuhwLLCIcF1iTd/view",
    "solutionPreviewUrl": "https://drive.google.com/file/d/1Y-4MP3kIWqdyUgWtrvCI3mmXZi49yocV/preview",
    "solutionViewUrl": "https://drive.google.com/file/d/1Y-4MP3kIWqdyUgWtrvCI3mmXZi49yocV/view",
    "solutionDocxUrl": "https://drive.google.com/file/d/1grzMvo7dhW0yAau3ZygJOC-FYoJYx8bd/view?usp=sharing",
    "hasSolution": true,
    "sheetConfig": {
      "layout": "school_split",
      "durationMin": 120,
      "sections": [
        {
          "type": "short",
          "id": "p1",
          "title": "Tự luận (Trả lời ngắn ≤ 4 kí tự)",
          "count": 4,
          "items": [
            {
              "label": "Câu 1",
              "points": 1.5,
              "prompt": "Nhập tần số tương đối của nhóm có tần số nhỏ nhất theo đơn vị phần trăm"
            },
            {
              "label": "Câu 2",
              "points": 2.0,
              "prompt": "Nhập giá trị của biểu thức A sau khi tính toán gọn gàng"
            },
            {
              "label": "Câu 3",
              "points": 2.5,
              "prompt": "Nhập giá trị của x trong bài toán sản xuất ô tô"
            },
            {
              "label": "Câu 5",
              "points": 1.0,
              "prompt": "Nhập chiều cao của viên kẹo trong câu 5b"
            }
          ]
        }
      ]
    },
    "answerKey": {
      "mcq": [],
      "tf": [],
      "short": [
        "12",
        "9",
        "10",
        "3"
      ]
    },
    "driveFileName": "ts10_40_ngh-an_2025-2026-DeBai.pdf"
  }
];
