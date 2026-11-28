/**
 * SuperMath9 - Learning Analytics & AI Predictive Dashboard
 * Pure JS & Canvas - 100% Free & Offline
 */

(function () {
    'use strict';

    function getExamHistory() {
        try {
            const sess = JSON.parse(localStorage.getItem('supermath_session') || 'null');
            if (sess && Array.isArray(sess.examHistory) && sess.examHistory.length) return sess.examHistory;
            const raw = localStorage.getItem('history_exams');
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    }

    const history = getExamHistory();

    // 1. Calculate Predictive Score
    function calculatePredictiveScore() {
        if (!history || history.length === 0) {
            return {
                predicted: '---',
                message: 'Hãy làm bài thi thử đầu tiên để hệ thống phân tích năng lực và dự đoán điểm cho bạn!'
            };
        }

        const points = history.map(h => Number(h.point) || 0);
        const avg = points.reduce((a, b) => a + b, 0) / points.length;
        const recent = points.slice(-3);
        const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;

        // Weighted trend
        const predictedVal = avg * 0.4 + recentAvg * 0.6;
        const low = Math.max(1, (predictedVal - 0.4)).toFixed(1);
        const high = Math.min(10, (predictedVal + 0.4)).toFixed(1);

        let advice = 'Bạn đang giữ phong độ rất tốt! Hãy tiếp tục duy trì luyện tập các câu hỏi vận dụng cao Phần III.';
        if (predictedVal < 6.5) {
            advice = 'Cần củng cố chắc chắn 12 câu trắc nghiệm Phần I và 4 ý đúng sai Phần II để đạt mốc 7.0 điểm an toàn.';
        } else if (predictedVal >= 8.5) {
            advice = 'Xuất sắc! Năng lực của bạn đang ở nhóm điểm 9+. Hãy tập trung rà soát các bẫy điều kiện xác định và tham số m.';
        }

        return {
            predicted: `${low} – ${high}`,
            message: advice
        };
    }

    // 2. Draw 6-Axis Radar Chart on Canvas
    function drawRadarChart() {
        const canvas = document.getElementById('radarCanvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const w = canvas.width;
        const h = canvas.height;
        const cx = w / 2;
        const cy = h / 2;
        const r = Math.min(cx, cy) - 45;

        ctx.clearRect(0, 0, w, h);

        const axes = [
            'Tư duy logic',
            'Mô hình hóa',
            'Giải quyết VĐ',
            'Giao tiếp toán',
            'Sử dụng công cụ',
            'Tính toán chính xác'
        ];
        const numAxes = axes.length;

        // Dynamic capability scores (scale 0 to 10)
        let baseScore = 0;
        if (history.length > 0) {
            const avg = history.map(h => Number(h.point) || 0).reduce((a, b) => a + b, 0) / history.length;
            baseScore = Math.max(0, Math.min(9.5, avg));
        }

        const scores = history.length === 0 ? [0, 0, 0, 0, 0, 0] : [
            Math.min(10, baseScore + 0.3),
            Math.min(10, Math.max(0, baseScore - 0.4)),
            Math.min(10, baseScore + 0.1),
            Math.min(10, baseScore + 0.5),
            Math.min(10, baseScore + 0.8),
            Math.min(10, Math.max(0, baseScore - 0.2))
        ];

        // Draw background concentric hexagons
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1;
        for (let level = 1; level <= 5; level++) {
            const curR = (r / 5) * level;
            ctx.beginPath();
            for (let i = 0; i < numAxes; i++) {
                const angle = (Math.PI * 2 / numAxes) * i - Math.PI / 2;
                const x = cx + curR * Math.cos(angle);
                const y = cy + curR * Math.sin(angle);
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.stroke();
        }

        // Draw axis spokes & labels
        ctx.font = 'bold 11px sans-serif';
        ctx.fillStyle = '#475569';
        for (let i = 0; i < numAxes; i++) {
            const angle = (Math.PI * 2 / numAxes) * i - Math.PI / 2;
            const x = cx + r * Math.cos(angle);
            const y = cy + r * Math.sin(angle);

            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x, y);
            ctx.stroke();

            // Label offset
            const lx = cx + (r + 20) * Math.cos(angle);
            const ly = cy + (r + 14) * Math.sin(angle);
            ctx.textAlign = 'center';
            ctx.fillText(axes[i], lx, ly);
        }

        // Draw User Score Polygon
        ctx.beginPath();
        for (let i = 0; i < numAxes; i++) {
            const angle = (Math.PI * 2 / numAxes) * i - Math.PI / 2;
            const curR = (r / 10) * scores[i];
            const x = cx + curR * Math.cos(angle);
            const y = cy + curR * Math.sin(angle);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = 'rgba(37, 99, 235, 0.25)';
        ctx.fill();
        ctx.strokeStyle = '#2563eb';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Draw points on vertices
        for (let i = 0; i < numAxes; i++) {
            const angle = (Math.PI * 2 / numAxes) * i - Math.PI / 2;
            const curR = (r / 10) * scores[i];
            const x = cx + curR * Math.cos(angle);
            const y = cy + curR * Math.sin(angle);
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#1e3a8a';
            ctx.fill();
        }
    }

    // 3. Render Topic Mastery Bars
    function renderTopicBars() {
        const container = document.getElementById('topicBarsList');
        if (!container) return;

        let basePct = 0;
        const hasHistory = history.length > 0;
        if (hasHistory) {
            const avg = history.map(h => Number(h.point) || 0).reduce((a, b) => a + b, 0) / history.length;
            basePct = Math.round(avg * 10);
        }

        const topics = [
            { name: 'Hệ phương trình, Bất phương trình & PT bậc hai (Viète)', pct: hasHistory ? Math.min(98, basePct + 6) : 0 },
            { name: 'Căn bậc hai, Căn bậc ba & Rút gọn biểu thức', pct: hasHistory ? Math.min(95, Math.max(0, basePct - 2)) : 0 },
            { name: 'Hệ thức lượng tam giác vuông, Đường tròn & Tứ giác nội tiếp', pct: hasHistory ? Math.min(92, basePct + 3) : 0 },
            { name: 'Thống kê tần số ghép nhóm & Xác suất biến cố', pct: hasHistory ? Math.min(94, basePct + 4) : 0 },
            { name: 'Hình trụ, Hình nón, Hình cầu & Toán thực tế', pct: hasHistory ? Math.min(90, Math.max(0, basePct - 4)) : 0 }
        ];

        container.innerHTML = topics.map(t => `
            <div class="topic-bar-item">
                <div class="topic-bar-header">
                    <span>${t.name}</span>
                    <span style="color:#2563eb;font-weight:bold;">${t.pct}%</span>
                </div>
                <div class="bar-bg">
                    <div class="bar-fill" style="width: ${t.pct}%;"></div>
                </div>
            </div>
        `).join('');
    }

    // Init
    const pred = calculatePredictiveScore();
    const scoreEl = document.getElementById('predScoreVal');
    const msgEl = document.getElementById('predAdviceMsg');
    if (scoreEl) scoreEl.textContent = `${pred.predicted} điểm`;
    if (msgEl) msgEl.textContent = pred.message;

    drawRadarChart();
    renderTopicBars();

})();
