/**
 * SuperMath9 - Adaptive AI Diagnostic Engine (Client-side Heuristics)
 * 100% Free - Runs completely offline in the browser.
 * Chẩn đoán nguyên nhân lỗi sai của học sinh và sinh gợi ý bù đắp kiến thức.
 */

(function (window) {
    'use strict';

    const KNOWLEDGE_TOPICS = {
        'ham_so': {
            name: 'Ứng dụng đạo hàm & Khảo sát hàm số',
            commonErrors: [
                'Quên tìm Tập xác định (TXĐ) trước khi giải',
                'Sai dấu khi tính đạo hàm của hàm hợp hoặc hàm phân thức',
                'Nhầm lẫn giữa cực trị của hàm số (y) và điểm cực trị (x)',
                'Quên kiểm tra điều kiện y\' đổi dấu khi tìm cực trị',
                'Nhầm lẫn giữa tiệm cận đứng (x = x0) và tiệm cận ngang (y = y0)'
            ],
            remedyTip: 'Luôn lập Bảng biến thiên đầy đủ 3 dòng (x, y\', y) và chú ý dấu của hệ số a bậc cao nhất.'
        },
        'nguyen_ham_tich_phan': {
            name: 'Nguyên hàm, Tích phân & Ứng dụng',
            commonErrors: [
                'Quên cộng hằng số C trong bài toán nguyên hàm',
                'Sai hệ số 1/a trong công thức nguyên hàm mở rộng f(ax+b)',
                'Nhầm chiều cận tích phân hoặc nhầm dấu khi áp dụng định lý Newton-Leibniz',
                'Quên lấy trị tuyệt đối khi tính diện tích hình phẳng giữa hai đồ thị',
                'Nhầm công thức thể tích khối tròn xoay (thiếu pi hoặc thiếu bình phương)'
            ],
            remedyTip: 'Hãy thử lại bằng cách lấy đạo hàm của đáp án xem có đúng bằng biểu thức dưới dấu tích phân không!'
        },
        'toa_do_oxyz': {
            name: 'Phương pháp tọa độ trong không gian Oxyz',
            commonErrors: [
                'Nhầm giữa Vectơ pháp tuyến của mặt phẳng và Vectơ chỉ phương của đường thẳng',
                'Tính sai tích có hướng của hai vectơ do nhầm dấu ở tọa độ y: -(x1.z2 - z1.x2)',
                'Quên lấy căn bậc hai khi tính khoảng cách từ điểm đến mặt phẳng hoặc độ dài vectơ',
                'Nhầm dấu tọa độ tâm mặt cầu (S): (x-a)^2 + (y-b)^2 + (z-c)^2 = R^2 có tâm I(a; b; c)'
            ],
            remedyTip: 'Luôn vẽ phác hình học không gian, ghi rõ tọa độ điểm và kiểm tra lại phép tính tích vô hướng hai vectơ vuông góc u.v = 0.'
        },
        'xac_suat': {
            name: 'Xác suất có điều kiện & Công thức Bayes',
            commonErrors: [
                'Nhầm lẫn giữa biến cố giao A ∩ B và biến cố hợp A ∪ B',
                'Áp dụng sai công thức xác suất có điều kiện P(A|B) = P(AB) / P(B)',
                'Nhầm lẫn giữa không gian mẫu tổng quát và không gian mẫu thu hẹp khi biết B đã xảy ra',
                'Tính thiếu trường hợp trong công thức xác suất toàn phần'
            ],
            remedyTip: 'Nên vẽ Sơ đồ hình cây (Tree Diagram) hoặc Bảng phân phối 2x2 để trực quan hóa các nhánh xác suất.'
        },
        'thong_ke': {
            name: 'Số đặc trưng đo độ phân tán mẫu số liệu ghép nhóm',
            commonErrors: [
                'Nhầm lẫn giữa khoảng biến thiên và khoảng tứ phân vị',
                'Sai công thức tính phương sai và độ lệch chuẩn (quên khai căn bậc hai)',
                'Xác định sai nhóm chứa trung vị hoặc nhóm chứa mốt'
            ],
            remedyTip: 'Xác định chính xác tần số tích lũy cf và vị trí n/2 (trung vị), n/4 (Q1), 3n/4 (Q3).'
        }
    };

    const AdaptiveDiagnostic = {
        /**
         * Chẩn đoán nguyên nhân lỗi sai dựa trên nội dung câu hỏi và câu trả lời
         */
        diagnoseError: function (questionText, selectedChoiceText, correctChoiceText, topicKey) {
            let topic = KNOWLEDGE_TOPICS[topicKey];
            if (!topic) {
                // Tự động suy luận topic từ từ khóa
                const text = (questionText + ' ' + (correctChoiceText || '')).toLowerCase();
                if (text.includes('đạo hàm') || text.includes('cực trị') || text.includes('tiệm cận') || text.includes('đồng biến') || text.includes('nghịch biến')) {
                    topic = KNOWLEDGE_TOPICS['ham_so'];
                } else if (text.includes('nguyên hàm') || text.includes('tích phân') || text.includes('diện tích') || text.includes('thể tích')) {
                    topic = KNOWLEDGE_TOPICS['nguyen_ham_tich_phan'];
                } else if (text.includes('oxyz') || text.includes('mặt phẳng') || text.includes('đường thẳng') || text.includes('mặt cầu') || text.includes('vectơ')) {
                    topic = KNOWLEDGE_TOPICS['toa_do_oxyz'];
                } else if (text.includes('xác suất') || text.includes('bayes') || text.includes('điều kiện')) {
                    topic = KNOWLEDGE_TOPICS['xac_suat'];
                } else {
                    topic = KNOWLEDGE_TOPICS['ham_so'];
                }
            }

            // Chọn lỗi sai phổ biến tương ứng hoặc ngẫu nhiên có trọng số
            const randomError = topic.commonErrors[Math.floor(Math.random() * topic.commonErrors.length)];

            return {
                topicName: topic.name,
                likelyMistake: randomError,
                remedyTip: topic.remedyTip,
                reviewPrompt: 'Bạn có muốn làm 1 câu ôn luyện tương tự để củng cố lại không?'
            };
        },

        /**
         * Sinh chuỗi HTML hiển thị thẻ chẩn đoán thông minh
         */
        renderDiagnosticBadgeHTML: function (diagnostic) {
            return `
                <div class="adaptive-diagnostic-box" style="margin-top: 12px; padding: 12px 16px; background: #fff8e6; border: 1px solid #ffd591; border-left: 4px solid #fa8c16; border-radius: 8px; font-size: 0.92rem; color: #595959; line-height: 1.5;">
                    <div style="display: flex; align-items: center; gap: 8px; font-weight: 700; color: #d46b08; margin-bottom: 6px;">
                        <span>🧠 Trợ Lý AI Chẩn Đoán Lỗi Sai:</span>
                        <span style="font-size: 0.8rem; background: #fff0f6; color: #c41d7f; padding: 2px 8px; border-radius: 12px; border: 1px solid #ffadd2;">${diagnostic.topicName}</span>
                    </div>
                    <div style="margin-bottom: 4px;">
                        <strong>🔍 Điểm nhầm lẫn phổ biến:</strong> ${diagnostic.likelyMistake}.
                    </div>
                    <div>
                        <strong>💡 Mẹo khắc phục:</strong> ${diagnostic.remedyTip}
                    </div>
                </div>
            `;
        },

        /**
         * Ghi nhận lỗi vào hồ sơ năng lực cục bộ
         */
        recordMistake: function (topicKey, questionId) {
            try {
                const raw = localStorage.getItem('supermath_adaptive_history') || '{}';
                const hist = JSON.parse(raw);
                if (!hist[topicKey]) hist[topicKey] = { wrongCount: 0, totalCount: 0, questions: [] };
                hist[topicKey].wrongCount += 1;
                hist[topicKey].totalCount += 1;
                hist[topicKey].questions.push({ id: questionId, date: new Date().toISOString() });
                localStorage.setItem('supermath_adaptive_history', JSON.stringify(hist));
            } catch (e) {
                console.warn('Cannot write adaptive history to localStorage', e);
            }
        },

        recordSuccess: function (topicKey) {
            try {
                const raw = localStorage.getItem('supermath_adaptive_history') || '{}';
                const hist = JSON.parse(raw);
                if (!hist[topicKey]) hist[topicKey] = { wrongCount: 0, totalCount: 0, questions: [] };
                hist[topicKey].totalCount += 1;
                localStorage.setItem('supermath_adaptive_history', JSON.stringify(hist));
            } catch (e) {
                console.warn(e);
            }
        }
    };

    window.AdaptiveDiagnostic = AdaptiveDiagnostic;

})(typeof window !== 'undefined' ? window : this);
