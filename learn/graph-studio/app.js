(function () {
    'use strict';
    const canvas = document.getElementById('graphCanvas');
    const ctx = canvas.getContext('2d');
    const wrapper = canvas.parentElement;

    let originX = 0, originY = 0, scale = 42, isDragging = false, lx = 0, ly = 0;
    let currentMode = 'parabola';
    const params = { a: 1, b: 1, c: 2 };

    function resize() {
        const r = wrapper.getBoundingClientRect();
        canvas.width = r.width; canvas.height = r.height;
        draw();
    }
    window.addEventListener('resize', resize);

    const sx = (x) => canvas.width / 2 + originX + x * scale;
    const sy = (y) => canvas.height / 2 + originY - y * scale;

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const w = canvas.width, h = canvas.height;
        // Grid
        ctx.strokeStyle = 'rgba(148,163,184,0.2)';
        ctx.lineWidth = 1;
        for (let x = -15; x <= 15; x++) {
            ctx.beginPath(); ctx.moveTo(sx(x), 0); ctx.lineTo(sx(x), h); ctx.stroke();
        }
        for (let y = -15; y <= 15; y++) {
            ctx.beginPath(); ctx.moveTo(0, sy(y)); ctx.lineTo(w, sy(y)); ctx.stroke();
        }
        // Axes
        ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(0, sy(0)); ctx.lineTo(w, sy(0)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(sx(0), 0); ctx.lineTo(sx(0), h); ctx.stroke();

        // Parabola y = ax^2
        ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2.8;
        ctx.beginPath();
        for (let px = 0; px <= w; px += 3) {
            const x = (px - (w / 2 + originX)) / scale;
            const y = params.a * x * x;
            const py = sy(y);
            if (px === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const statEl = document.getElementById('statContent');
        if (currentMode === 'parabola') {
            const dir = params.a > 0 ? 'hướng lên (đạt GTNN tại O)' : 'hướng xuống (đạt GTLN tại O)';
            statEl.innerHTML = `
                <div><strong>Parabol:</strong> y = ${params.a}x²</div>
                <div>Bề lõm ${dir}.</div>
                <div>Nhận trục tung Oy làm trục đối xứng.</div>
            `;
        } else {
            // Line y = bx + c
            ctx.strokeStyle = '#f97316'; ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(sx(-12), sy(params.b * (-12) + params.c));
            ctx.lineTo(sx(12), sy(params.b * 12 + params.c));
            ctx.stroke();

            // Solve ax^2 - bx - c = 0
            const delta = params.b * params.b + 4 * params.a * params.c;
            if (Math.abs(params.a) > 0.05 && delta >= 0) {
                const x1 = (params.b - Math.sqrt(delta)) / (2 * params.a);
                const x2 = (params.b + Math.sqrt(delta)) / (2 * params.a);
                const y1 = params.a * x1 * x1;
                const y2 = params.a * x2 * x2;
                [[x1, y1], [x2, y2]].forEach(([ix, iy], i) => {
                    ctx.fillStyle = '#ef4444';
                    ctx.beginPath(); ctx.arc(sx(ix), sy(iy), 5.5, 0, Math.PI * 2); ctx.fill();
                    ctx.font = 'bold 12px sans-serif';
                    ctx.fillText(`(${ix.toFixed(1)}; ${iy.toFixed(1)})`, sx(ix) + 8, sy(iy) - 6);
                });
                statEl.innerHTML = `
                    <div><strong>PT hoành độ:</strong> ${params.a}x² − (${params.b})x − (${params.c}) = 0</div>
                    <div><strong>Δ = ${delta.toFixed(2)}</strong> ⇒ ${delta > 0 ? '2 giao điểm phân biệt' : 'Tiếp xúc tại 1 điểm'}</div>
                    <div>x₁ ≈ ${x1.toFixed(2)}, x₂ ≈ ${x2.toFixed(2)}</div>
                `;
            } else {
                statEl.innerHTML = `<div><strong>Δ = ${delta.toFixed(2)} < 0</strong> ⇒ Đường thẳng và Parabol không giao nhau.</div>`;
            }
        }
    }

    function updateControls() {
        const s = document.getElementById('slidersContainer');
        const sgk = document.getElementById('sgkGraphCard');
        s.innerHTML = `
            <div class="slider-item">
                <div class="slider-label"><span>Hệ số a (y = ax²):</span><span class="slider-val">${params.a}</span></div>
                <input type="range" id="slA" min="-2" max="2" step="0.25" value="${params.a}">
            </div>
            ${currentMode === 'intersection' ? `
            <div class="slider-item">
                <div class="slider-label"><span>Hệ số góc b (y = bx + c):</span><span class="slider-val">${params.b}</span></div>
                <input type="range" id="slB" min="-4" max="4" step="0.5" value="${params.b}">
            </div>
            <div class="slider-item">
                <div class="slider-label"><span>Tung độ gốc c:</span><span class="slider-val">${params.c}</span></div>
                <input type="range" id="slC" min="-5" max="5" step="0.5" value="${params.c}">
            </div>` : ''}
        `;
        document.getElementById('slA')?.addEventListener('input', (e) => { const v = Number(e.target.value); if (v !== 0) { params.a = v; updateControls(); draw(); } });
        document.getElementById('slB')?.addEventListener('input', (e) => { params.b = Number(e.target.value); updateControls(); draw(); });
        document.getElementById('slC')?.addEventListener('input', (e) => { params.c = Number(e.target.value); updateControls(); draw(); });

        if (currentMode === 'parabola') {
            sgk.innerHTML = `<strong>Bài 18. Hàm số y = ax² (a ≠ 0)</strong><div style="margin-top:8px;"><a href="../lesson.html?unit=18&level=1" style="padding:6px 12px;border-radius:8px;background:var(--primary);color:var(--primary-contrast);text-decoration:none;font-size:0.82rem;font-weight:700;">✏️ Luyện tập Bài 18 →</a></div>`;
        } else {
            sgk.innerHTML = `<strong>Bài 19–20. PT bậc hai &amp; Định lí Viète</strong><div style="margin-top:8px;"><a href="../lesson.html?unit=20&level=1" style="padding:6px 12px;border-radius:8px;background:var(--primary);color:var(--primary-contrast);text-decoration:none;font-size:0.82rem;font-weight:700;">✏️ Luyện tập Bài 20 →</a></div>`;
        }
    }

    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentMode = btn.dataset.mode;
            updateControls();
            draw();
        });
    });

    canvas.addEventListener('mousedown', (e) => { isDragging = true; lx = e.clientX; ly = e.clientY; });
    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        originX += e.clientX - lx; originY += e.clientY - ly;
        lx = e.clientX; ly = e.clientY;
        draw();
    });
    window.addEventListener('mouseup', () => { isDragging = false; });
    document.getElementById('zoomInBtn').addEventListener('click', () => { scale = Math.min(90, scale + 8); draw(); });
    document.getElementById('zoomOutBtn').addEventListener('click', () => { scale = Math.max(20, scale - 8); draw(); });
    document.getElementById('resetViewBtn').addEventListener('click', () => { originX = 0; originY = 0; scale = 42; draw(); });

    resize();
    updateControls();
})();
