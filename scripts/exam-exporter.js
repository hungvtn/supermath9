/**
 * SuperMath9 - Exam Exporter & Print Engine
 * 100% Free - Runs purely in the browser.
 * Xuất đề thi chuẩn định dạng Bộ GD&ĐT ra PDF (window.print) hoặc Microsoft Word (.doc).
 */

(function (window) {
    'use strict';

    const ExamExporter = {
        /**
         * Tạo nội dung HTML hoàn chỉnh cho đề thi để in ấn hoặc xuất Word
         */
        buildExamDocumentHTML: function (examData, options = {}) {
            const includeAnswerKey = options.includeAnswerKey !== false;
            const includeBubbleSheet = options.includeBubbleSheet !== false;

            const code = examData.code || 'ĐỀ SỐ 01';
            const title = examData.title || 'ĐỀ THI TỐT NGHIỆP THPT MÔN TOÁN 2026';
            const duration = examData.duration || 90;

            // Helper format
            const fmt = (text) => {
                if (!text) return '';
                if (window.formatMathText) return window.formatMathText(text);
                return text;
            };
            const figHtml = (q) => {
                if (!q || !q.figure || typeof window.renderMath9FigureSvg !== 'function') return '';
                const res = window.renderMath9FigureSvg(q.figure);
                if (!res || !res.svg) return '';
                const svgHtml = typeof res.svg === 'string' ? res.svg : res.svg.outerHTML;
                return `<div class="print-fig-wrap">${svgHtml}</div>`;
            };

            let p1Html = '';
            if (examData.part1 && examData.part1.length > 0) {
                p1Html += `
                    <div class="part-header">
                        <strong>PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.</strong>
                        <em>Thí sinh trả lời từ câu 1 đến câu ${examData.part1.length}. Mỗi câu hỏi thí sinh chỉ chọn một phương án. (Mỗi câu trả lời đúng thí sinh được 0,25 điểm)</em>
                    </div>
                `;
                examData.part1.forEach((q, idx) => {
                    const letters = ['A', 'B', 'C', 'D'];
                    const choices = q.answerChoices || [];
                    let choicesHtml = '<div class="choices-grid">';
                    choices.forEach((c, cIdx) => {
                        choicesHtml += `
                            <div class="choice-item">
                                <strong>${letters[cIdx] || ''}.</strong> <span>${fmt(c)}</span>
                            </div>
                        `;
                    });
                    choicesHtml += '</div>';

                    p1Html += `
                        <div class="question-block">
                            <div class="q-title"><strong>Câu ${idx + 1}.</strong> ${fmt(q.question)}</div>
                            ${figHtml(q)}
                            ${choicesHtml}
                        </div>
                    `;
                });
            }

            let p2Html = '';
            if (examData.part2 && examData.part2.length > 0) {
                p2Html += `
                    <div class="part-header" style="margin-top: 20px;">
                        <strong>PHẦN II. Câu trắc nghiệm đúng sai.</strong>
                        <em>Thí sinh trả lời từ câu 1 đến câu ${examData.part2.length}. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.</em>
                    </div>
                `;
                examData.part2.forEach((q, idx) => {
                    let itemsHtml = '<div class="tf-items">';
                    const items = q.items || [];
                    const subLetters = ['a', 'b', 'c', 'd'];
                    items.forEach((it, itIdx) => {
                        itemsHtml += `
                            <div class="tf-row">
                                <strong>${subLetters[itIdx]})</strong> <span>${fmt(it.text || it)}</span>
                            </div>
                        `;
                    });
                    itemsHtml += '</div>';

                    p2Html += `
                        <div class="question-block">
                            <div class="q-title"><strong>Câu ${idx + 1}.</strong> ${fmt(q.question)}</div>
                            ${figHtml(q)}
                            ${itemsHtml}
                        </div>
                    `;
                });
            }

            let p3Html = '';
            if (examData.part3 && examData.part3.length > 0) {
                p3Html += `
                    <div class="part-header" style="margin-top: 20px;">
                        <strong>PHẦN III. Câu trắc nghiệm trả lời ngắn.</strong>
                        <em>Thí sinh trả lời từ câu 1 đến câu ${examData.part3.length}. (Mỗi câu trả lời đúng thí sinh được 0,5 điểm)</em>
                    </div>
                `;
                examData.part3.forEach((q, idx) => {
                    p3Html += `
                        <div class="question-block">
                            <div class="q-title"><strong>Câu ${idx + 1}.</strong> ${fmt(q.question)}</div>
                            ${figHtml(q)}
                            <div class="short-answer-line"><em>Đáp án: ............................................................</em></div>
                        </div>
                    `;
                });
            }

            let bubbleSheetHtml = '';
            if (includeBubbleSheet) {
                bubbleSheetHtml = `
                    <div class="page-break"></div>
                    <div class="bubble-sheet-container">
                        <div style="text-align: center; font-weight: bold; font-size: 14pt; margin-bottom: 8px;">
                            PHIẾU TRẢ LỜI TRẮC NGHIỆM CHUẨN BỘ GIÁO DỤC VÀ ĐÀO TẠO
                        </div>
                        <div style="display: flex; justify-content: space-between; border: 1px solid #333; padding: 10px; margin-bottom: 12px; font-size: 11pt;">
                            <div>Họ và tên thí sinh: ....................................................</div>
                            <div>Số báo danh: [___|___|___|___|___|___]</div>
                            <div>Mã đề thi: [___|___|___]</div>
                        </div>

                        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px;">
                            <div style="border: 1px solid #666; padding: 8px;">
                                <div style="font-weight: bold; text-align: center; border-bottom: 1px solid #ccc; padding-bottom: 4px; margin-bottom: 6px;">
                                    PHẦN I (12 CÂU)
                                </div>
                                ${Array.from({ length: 12 }).map((_, i) => `
                                    <div style="display: flex; justify-content: space-between; margin-bottom: 4px; font-size: 10pt;">
                                        <strong>Câu ${i + 1}:</strong>
                                        <span>[ A ] [ B ] [ C ] [ D ]</span>
                                    </div>
                                `).join('')}
                            </div>

                            <div style="border: 1px solid #666; padding: 8px;">
                                <div style="font-weight: bold; text-align: center; border-bottom: 1px solid #ccc; padding-bottom: 4px; margin-bottom: 6px;">
                                    PHẦN II (ĐÚNG / SAI)
                                </div>
                                ${Array.from({ length: 4 }).map((_, i) => `
                                    <div style="margin-bottom: 6px; font-size: 10pt; border-bottom: 1px dashed #eee; padding-bottom: 2px;">
                                        <strong>Câu ${i + 1}:</strong><br>
                                        a) [Đ] [S] &nbsp; b) [Đ] [S]<br>
                                        c) [Đ] [S] &nbsp; d) [Đ] [S]
                                    </div>
                                `).join('')}
                            </div>

                            <div style="border: 1px solid #666; padding: 8px;">
                                <div style="font-weight: bold; text-align: center; border-bottom: 1px solid #ccc; padding-bottom: 4px; margin-bottom: 6px;">
                                    PHẦN III (TRẢ LỜI NGẮN)
                                </div>
                                ${Array.from({ length: 6 }).map((_, i) => `
                                    <div style="margin-bottom: 8px; font-size: 10pt;">
                                        <strong>Câu ${i + 1}:</strong> [___|___|___|___]
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                `;
            }

            let answerKeyHtml = '';
            if (includeAnswerKey) {
                let p1Keys = (examData.part1 || []).map((q, i) => `<strong>C${i + 1}:</strong> A`).join(' &nbsp;|&nbsp; ');
                let p2Keys = (examData.part2 || []).map((q, i) => {
                    const ans = (q.items || []).map((it, idx) => ['a', 'b', 'c', 'd'][idx] + (it.answer ? ':Đ' : ':S')).join(', ');
                    return `<div><strong>Câu ${i + 1}:</strong> ${ans}</div>`;
                }).join('');
                let p3Keys = (examData.part3 || []).map((q, i) => `<strong>C${i + 1}:</strong> ${q.answer}`).join(' &nbsp;|&nbsp; ');

                answerKeyHtml = `
                    <div class="page-break"></div>
                    <div class="answer-key-section" style="margin-top: 20px;">
                        <div style="text-align: center; font-weight: bold; font-size: 14pt; margin-bottom: 12px; color: #003366;">
                            ĐÁP ÁN VÀ HƯỚNG DẪN GIẢI CHI TIẾT (${code})
                        </div>
                        <div style="background: #f4f7fb; border: 1px solid #c9d7e8; padding: 12px; border-radius: 6px; margin-bottom: 16px;">
                            <div style="font-weight: bold; margin-bottom: 6px; color: #003366;">1. Bảng đáp án tóm tắt:</div>
                            <div style="margin-bottom: 6px; font-size: 10.5pt;"><strong>Phần I:</strong> ${p1Keys}</div>
                            <div style="margin-bottom: 6px; font-size: 10.5pt;"><strong>Phần II:</strong> ${p2Keys}</div>
                            <div style="font-size: 10.5pt;"><strong>Phần III:</strong> ${p3Keys}</div>
                        </div>
                    </div>
                `;
            }

            return `
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <title>${code} - ${title}</title>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Noto+Serif:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&display=swap">
    <style>
        @page { size: A4; margin: 15mm 15mm 15mm 15mm; }
        body {
            font-family: 'Times New Roman', 'Noto Serif', Times, serif;
            font-size: 12pt;
            line-height: 1.35;
            color: #111;
            margin: 0;
            padding: 20px;
            background: #fff;
        }
        .print-fig-wrap { margin: 6px 0 8px; max-width: 400px; }
        .print-fig-wrap svg { width: 100%; height: auto; display: block; }
        .print-fig-wrap svg text { font-family: 'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif; }
        .print-fig-wrap svg .math-var { font-family: 'Times New Roman', 'Noto Serif', Georgia, serif; font-style: italic; }
        .header-table {
            width: 100%;
            margin-bottom: 16px;
            border-bottom: 1.5px solid #222;
            padding-bottom: 12px;
        }
        .header-left { width: 50%; vertical-align: top; text-align: center; }
        .header-right { width: 50%; vertical-align: top; text-align: center; }
        .part-header {
            font-weight: bold;
            font-size: 12pt;
            margin: 12px 0 8px 0;
            padding: 4px 8px;
            background: #f0f0f0;
            border-left: 4px solid #003366;
        }
        .question-block {
            margin-bottom: 10px;
            page-break-inside: avoid;
        }
        .q-title { margin-bottom: 4px; text-align: justify; }
        .choices-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 8px;
            margin-left: 16px;
        }
        .tf-items { margin-left: 16px; }
        .tf-row { margin-bottom: 3px; }
        .short-answer-line { margin-left: 16px; color: #555; }
        .page-break { page-break-before: always; }
        .bubble-sheet-container { border: 2px solid #222; padding: 16px; }
        
        .frac {
            display: inline-flex;
            flex-direction: column;
            vertical-align: middle;
            text-align: center;
            padding: 0 2px;
            font-size: 0.9em;
        }
        .frac-num { border-bottom: 1px solid currentColor; padding: 0 1px; }
        .frac-den { padding: 0 1px; }

        @media print {
            .no-print { display: none !important; }
            body { padding: 0; }
        }
    </style>
</head>
<body>
    <div class="no-print" style="position: fixed; top: 12px; right: 12px; z-index: 99999; display: flex; gap: 10px; background: rgba(255,255,255,0.95); padding: 8px 14px; border-radius: 8px; box-shadow: 0 4px 16px rgba(0,0,0,0.2);">
        <button onclick="window.print()" style="cursor: pointer; background: #003366; color: white; border: none; padding: 8px 16px; border-radius: 6px; font-weight: bold; font-family: sans-serif;">🖨️ In đề / Lưu PDF</button>
        <button onclick="window.close()" style="cursor: pointer; background: #eee; border: 1px solid #ccc; padding: 8px 14px; border-radius: 6px; font-family: sans-serif;">Đóng</button>
    </div>

    <table class="header-table">
        <tr>
            <td class="header-left">
                <strong>BỘ GIÁO DỤC VÀ ĐÀO TẠO</strong><br>
                <strong>HỆ THỐNG SUPERMATH9</strong><br>
                <em>(Đề thi có ${examData.part1 ? examData.part1.length : 12} câu Phần I, 4 câu Phần II, 6 câu Phần III)</em>
            </td>
            <td class="header-right">
                <strong>KỲ THI TỐT NGHIỆP TRUNG HỌC PHỔ THÔNG 2026</strong><br>
                <strong>Môn thi: TOÁN HỌC</strong><br>
                <em>Thời gian làm bài: ${duration} phút (không kể thời gian phát đề)</em><br>
                <strong>Mã đề thi: ${code}</strong>
            </td>
        </tr>
    </table>

    ${p1Html}
    ${p2Html}
    ${p3Html}
    ${bubbleSheetHtml}
    ${answerKeyHtml}
</body>
</html>
            `;
        },

        /**
         * Mở trang in ấn trực tiếp trong cửa sổ mới
         */
        openPrintWindow: function (examData) {
            const html = this.buildExamDocumentHTML(examData);
            const w = window.open('', '_blank');
            if (w) {
                w.document.open();
                w.document.write(html);
                w.document.close();
            } else {
                alert('Vui lòng cho phép mở cửa sổ popup trên trình duyệt để in đề thi!');
            }
        },

        /**
         * Tải file Word (.doc) hoàn toàn offline không cần máy chủ
         */
        downloadWordFile: function (examData) {
            const html = this.buildExamDocumentHTML(examData);
            const blob = new Blob(['\ufeff' + html], {
                type: 'application/msword;charset=utf-8'
            });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${examData.code || 'De_thi'}_SuperMath12.doc`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }
    };

    window.ExamExporter = ExamExporter;

})(typeof window !== 'undefined' ? window : this);
