(function () {
    'use strict';
    const canvas = document.getElementById('threeCanvas');
    const ctx = canvas.getContext('2d');
    const wrapper = canvas.parentElement;

    let rotX = -0.35, rotY = 0.5, scale = 54, isDragging = false, lastX = 0, lastY = 0;
    let currentPreset = 'cylinder';
    const params = { r: 2.0, h: 3.5 };

    function resize() {
        const rect = wrapper.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
        draw();
    }
    window.addEventListener('resize', resize);

    function rotatePoint(p) {
        const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
        const x1 = p.x * cosY - p.y * sinY;
        const y1 = p.x * sinY + p.y * cosY;
        const z1 = p.z;
        return { x: x1, y: y1 * cosX - z1 * sinX, z: y1 * sinX + z1 * cosX };
    }

    function project(p3) {
        const p = rotatePoint(p3);
        return {
            x: canvas.width / 2 + p.x * scale,
            y: canvas.height / 2 - p.z * scale + p.y * scale * 0.32
        };
    }

    function line3D(a, b, color = '#94a3b8', w = 2, dashed = false) {
        const p1 = project(a), p2 = project(b);
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = w;
        if (dashed) ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
        ctx.restore();
    }

    function label3D(p3, text, color = '#f8fafc') {
        const s = project(p3);
        ctx.fillStyle = color;
        ctx.font = 'bold 13px sans-serif';
        ctx.fillText(text, s.x + 6, s.y - 4);
    }

    function drawCircleRing(zCenter, r, color = '#38bdf8') {
        const steps = 40;
        for (let i = 0; i < steps; i++) {
            const t1 = (i / steps) * Math.PI * 2;
            const t2 = ((i + 1) / steps) * Math.PI * 2;
            line3D(
                { x: r * Math.cos(t1), y: r * Math.sin(t1), z: zCenter },
                { x: r * Math.cos(t2), y: r * Math.sin(t2), z: zCenter },
                color, 2.2
            );
        }
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const r = params.r, h = params.h;

        if (currentPreset === 'cylinder') {
            drawCircleRing(-h / 2, r, '#10b981');
            drawCircleRing(h / 2, r, '#10b981');
            for (let i = 0; i < 8; i++) {
                const a = (i / 8) * Math.PI * 2;
                line3D({ x: r * Math.cos(a), y: r * Math.sin(a), z: -h / 2 }, { x: r * Math.cos(a), y: r * Math.sin(a), z: h / 2 }, 'rgba(16,185,129,0.55)', 1.6);
            }
            line3D({ x: 0, y: 0, z: -h / 2 }, { x: 0, y: 0, z: h / 2 }, '#f97316', 2.4, true);
            line3D({ x: 0, y: 0, z: -h / 2 }, { x: r, y: 0, z: -h / 2 }, '#38bdf8', 2.4);
            label3D({ x: 0, y: 0, z: 0 }, `h=${h}`, '#f97316');
            label3D({ x: r / 2, y: 0, z: -h / 2 }, `r=${r}`, '#38bdf8');
        } else if (currentPreset === 'cone') {
            drawCircleRing(-h / 2, r, '#10b981');
            const apex = { x: 0, y: 0, z: h / 2 };
            for (let i = 0; i < 12; i++) {
                const a = (i / 12) * Math.PI * 2;
                line3D(apex, { x: r * Math.cos(a), y: r * Math.sin(a), z: -h / 2 }, 'rgba(16,185,129,0.55)', 1.5);
            }
            line3D(apex, { x: 0, y: 0, z: -h / 2 }, '#f97316', 2.4, true);
            line3D({ x: 0, y: 0, z: -h / 2 }, { x: r, y: 0, z: -h / 2 }, '#38bdf8', 2.4);
            line3D(apex, { x: r, y: 0, z: -h / 2 }, '#facc15', 2.4);
            label3D(apex, 'S', '#facc15');
            label3D({ x: 0, y: 0, z: 0 }, `h=${h}`, '#f97316');
            label3D({ x: r / 2, y: 0, z: -h / 2 }, `r=${r}`, '#38bdf8');
        } else if (currentPreset === 'sphere') {
            for (let lat = -2; lat <= 2; lat++) {
                const z = (lat / 3) * r;
                const rr = Math.sqrt(Math.max(0, r * r - z * z));
                drawCircleRing(z, rr, lat === 0 ? '#f97316' : 'rgba(56,189,248,0.65)');
            }
            const steps = 32;
            for (let lon = 0; lon < 6; lon++) {
                const phi = (lon / 6) * Math.PI;
                for (let i = 0; i < steps; i++) {
                    const t1 = (i / steps) * Math.PI * 2, t2 = ((i + 1) / steps) * Math.PI * 2;
                    line3D(
                        { x: r * Math.cos(t1) * Math.cos(phi), y: r * Math.cos(t1) * Math.sin(phi), z: r * Math.sin(t1) },
                        { x: r * Math.cos(t2) * Math.cos(phi), y: r * Math.cos(t2) * Math.sin(phi), z: r * Math.sin(t2) },
                        'rgba(16,185,129,0.55)', 1.4
                    );
                }
            }
            line3D({ x: 0, y: 0, z: 0 }, { x: r, y: 0, z: 0 }, '#facc15', 2.5);
            label3D({ x: r / 2, y: 0, z: 0 }, `R=${r}`, '#facc15');
        }
    }

    function updateUI() {
        const info = document.getElementById('infoContent');
        const sliders = document.getElementById('slidersContainer');
        const sgk = document.getElementById('sgkLinkCard');
        const r = params.r, h = params.h;

        if (currentPreset === 'cylinder') {
            const sxq = (2 * Math.PI * r * h).toFixed(2);
            const v = (Math.PI * r * r * h).toFixed(2);
            info.innerHTML = `
                <div><strong>Hình trụ:</strong> r = ${r} cm, h = ${h} cm</div>
                <div><strong>S xung quanh:</strong> 2πrh ≈ ${sxq} cm²</div>
                <div><strong>Thể tích:</strong> V = πr²h ≈ ${v} cm³</div>
            `;
            sgk.innerHTML = `<strong>Bài 31. Hình trụ và hình nón</strong><br><div style="margin-top:8px;"><a href="../lesson.html?unit=31&level=1" style="padding:6px 12px;border-radius:8px;background:var(--primary);color:var(--primary-contrast);text-decoration:none;font-size:0.82rem;font-weight:700;">✏️ Luyện tập Bài 31 →</a></div>`;
        } else if (currentPreset === 'cone') {
            const l = Math.sqrt(r * r + h * h);
            const sxq = (Math.PI * r * l).toFixed(2);
            const v = ((1 / 3) * Math.PI * r * r * h).toFixed(2);
            info.innerHTML = `
                <div><strong>Hình nón:</strong> r = ${r} cm, h = ${h} cm</div>
                <div><strong>Đường sinh:</strong> l = √(r² + h²) ≈ ${l.toFixed(2)} cm</div>
                <div><strong>S xung quanh:</strong> πrl ≈ ${sxq} cm²</div>
                <div><strong>Thể tích:</strong> V = ⅓πr²h ≈ ${v} cm³</div>
            `;
            sgk.innerHTML = `<strong>Bài 31. Hình trụ và hình nón (Phần Hình nón)</strong><br><div style="margin-top:8px;"><a href="../lesson.html?unit=31&level=2" style="padding:6px 12px;border-radius:8px;background:var(--primary);color:var(--primary-contrast);text-decoration:none;font-size:0.82rem;font-weight:700;">✏️ Luyện tập Hình nón →</a></div>`;
        } else {
            const s = (4 * Math.PI * r * r).toFixed(2);
            const v = ((4 / 3) * Math.PI * r * r * r).toFixed(2);
            info.innerHTML = `
                <div><strong>Hình cầu:</strong> Bán kính R = ${r} cm</div>
                <div><strong>Diện tích mặt cầu:</strong> 4πR² ≈ ${s} cm²</div>
                <div><strong>Thể tích hình cầu:</strong> (4/3)πR³ ≈ ${v} cm³</div>
            `;
            sgk.innerHTML = `<strong>Bài 32. Hình cầu</strong><br><div style="margin-top:8px;"><a href="../lesson.html?unit=32&level=1" style="padding:6px 12px;border-radius:8px;background:var(--primary);color:var(--primary-contrast);text-decoration:none;font-size:0.82rem;font-weight:700;">✏️ Luyện tập Bài 32 →</a></div>`;
        }

        sliders.innerHTML = `
            <div class="slider-item">
                <div class="slider-label"><span>Bán kính r (cm):</span><span class="slider-val" id="valR">${params.r}</span></div>
                <input type="range" id="slR" min="1" max="4" step="0.5" value="${params.r}">
            </div>
            ${currentPreset !== 'sphere' ? `
            <div class="slider-item">
                <div class="slider-label"><span>Chiều cao h (cm):</span><span class="slider-val" id="valH">${params.h}</span></div>
                <input type="range" id="slH" min="1.5" max="5" step="0.5" value="${params.h}">
            </div>` : ''}
        `;
        document.getElementById('slR')?.addEventListener('input', (e) => { params.r = Number(e.target.value); updateUI(); draw(); });
        document.getElementById('slH')?.addEventListener('input', (e) => { params.h = Number(e.target.value); updateUI(); draw(); });
    }

    document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentPreset = btn.dataset.preset;
            updateUI();
            draw();
        });
    });

    canvas.addEventListener('mousedown', (e) => { isDragging = true; lastX = e.clientX; lastY = e.clientY; });
    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        rotY += (e.clientX - lastX) * 0.01;
        rotX += (e.clientY - lastY) * 0.01;
        lastX = e.clientX; lastY = e.clientY;
        draw();
    });
    window.addEventListener('mouseup', () => { isDragging = false; });
    document.getElementById('zoomInBtn').addEventListener('click', () => { scale = Math.min(100, scale + 8); draw(); });
    document.getElementById('zoomOutBtn').addEventListener('click', () => { scale = Math.max(25, scale - 8); draw(); });
    document.getElementById('resetBtn').addEventListener('click', () => { rotX = -0.35; rotY = 0.5; scale = 54; draw(); });

    resize();
    updateUI();
})();
