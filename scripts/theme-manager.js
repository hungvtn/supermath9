// SuperMath9 Theme Manager — 10 Themes (5 Light + 5 Dark)
export const THEMES = [
    { id: 'emerald-light', name: 'Ngọc', mode: 'light', bg: '#f3f8f6', primary: '#10b981' },
    { id: 'ocean-light',   name: 'Biển', mode: 'light', bg: '#f0f7ff', primary: '#0ea5e9' },
    { id: 'violet-light',  name: 'Tím',  mode: 'light', bg: '#f7f4ff', primary: '#8b5cf6' },
    { id: 'amber-light',   name: 'Nắng', mode: 'light', bg: '#fffbf2', primary: '#f59e0b' },
    { id: 'rose-light',    name: 'Hồng', mode: 'light', bg: '#fff5f7', primary: '#f43f5e' },
    { id: 'slate-dark',    name: 'Slate',    mode: 'dark', bg: '#0b1120', primary: '#34d399' },
    { id: 'midnight-dark', name: 'Đêm',      mode: 'dark', bg: '#060913', primary: '#22d3ee' },
    { id: 'forest-dark',   name: 'Rừng',     mode: 'dark', bg: '#06130e', primary: '#4ade80' },
    { id: 'nebula-dark',   name: 'Tinh vân', mode: 'dark', bg: '#100c22', primary: '#a78bfa' },
    { id: 'graphite-dark', name: 'Than',     mode: 'dark', bg: '#121215', primary: '#fbbf24' }
];

const STORAGE_KEY = 'supermath_theme';

export function getCurrentTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && THEMES.some(t => t.id === saved)) return saved;
    return 'emerald-light';
}

export function applyTheme(themeId) {
    const valid = THEMES.some(t => t.id === themeId) ? themeId : 'emerald-light';
    document.documentElement.setAttribute('data-theme', valid);
    localStorage.setItem(STORAGE_KEY, valid);

    document.querySelectorAll('.theme-swatch').forEach(el => {
        el.classList.toggle('active', el.dataset.themeId === valid);
    });
    const label = document.querySelector('.theme-current-label');
    if (label) {
        const info = THEMES.find(t => t.id === valid);
        label.textContent = info ? `${info.name}` : 'Giao diện';
    }
}

export function mountThemeSwitcher(targetSelector) {
    applyTheme(getCurrentTheme());
    const container = typeof targetSelector === 'string'
        ? document.querySelector(targetSelector)
        : targetSelector;
    if (!container || container.querySelector('.theme-switcher-wrap')) return;

    const current = THEMES.find(t => t.id === getCurrentTheme()) || THEMES[0];
    const wrap = document.createElement('div');
    wrap.className = 'theme-switcher-wrap';

    const lightSwatches = THEMES.filter(t => t.mode === 'light').map(renderSwatch).join('');
    const darkSwatches = THEMES.filter(t => t.mode === 'dark').map(renderSwatch).join('');

    wrap.innerHTML = `
        <button type="button" class="theme-toggle-btn" title="Đổi giao diện (10 chủ đề)">
            <span class="theme-dot-preview"></span>
            <span class="theme-current-label">${current.name}</span>
            <span style="font-size:0.7rem;opacity:0.7;">▾</span>
        </button>
        <div class="theme-popover" role="dialog" aria-label="Chọn giao diện">
            <div class="theme-group-title">☀️ 5 Giao diện Sáng</div>
            <div class="theme-grid">${lightSwatches}</div>
            <div class="theme-group-title">🌙 5 Giao diện Tối</div>
            <div class="theme-grid">${darkSwatches}</div>
        </div>
    `;

    container.appendChild(wrap);

    const toggleBtn = wrap.querySelector('.theme-toggle-btn');
    const popover = wrap.querySelector('.theme-popover');

    toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = popover.classList.toggle('open');
        if (isOpen) {
            const rect = toggleBtn.getBoundingClientRect();
            const pw = Math.min(280, window.innerWidth - 16);
            popover.style.position = 'fixed';
            popover.style.width = pw + 'px';
            popover.style.right = 'auto';
            popover.style.bottom = 'auto';
            const ph = popover.offsetHeight || 260;
            const preferRight = rect.left > window.innerWidth / 2;
            const leftPos = preferRight ? rect.right - pw : rect.left;
            const safeLeft = Math.max(8, Math.min(window.innerWidth - pw - 8, leftPos));
            const safeTop = (rect.bottom + ph + 10 <= window.innerHeight)
                ? rect.bottom + 8
                : Math.max(8, rect.top - ph - 8);
            popover.style.left = safeLeft + 'px';
            popover.style.top = safeTop + 'px';
        }
    });

    wrap.querySelectorAll('.theme-swatch').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            applyTheme(btn.dataset.themeId);
        });
    });

    document.addEventListener('click', (e) => {
        if (!wrap.contains(e.target)) {
            popover.classList.remove('open');
        }
    });
}

function renderSwatch(t) {
    const isActive = t.id === getCurrentTheme() ? 'active' : '';
    return `
        <button type="button" class="theme-swatch ${isActive}" data-theme-id="${t.id}" title="${t.name} (${t.mode})">
            <span class="theme-swatch-circle" style="background: linear-gradient(135deg, ${t.bg} 45%, ${t.primary} 45%);"></span>
            <span class="theme-swatch-name">${t.name}</span>
        </button>
    `;
}

// Auto-apply immediately when module loads
applyTheme(getCurrentTheme());

export function initOrientationWarning() {
    if (typeof document === 'undefined') return;
    const DISMISS_KEY = 'superapp_hide_rotate_warning';
    if (sessionStorage.getItem(DISMISS_KEY) === '1') return;

    const mount = () => {
        if (!document.body || document.querySelector('.rotate-warning-banner')) return;
        const banner = document.createElement('div');
        banner.className = 'rotate-warning-banner visible';
        banner.setAttribute('role', 'status');
        banner.setAttribute('aria-live', 'polite');
        banner.innerHTML = `
            <span class="rotate-warning-icon" aria-hidden="true">📱</span>
            <div class="rotate-warning-text">
                <strong>Xoay ngang điện thoại</strong>
                Hãy xoay ngang màn hình để học bài, xem Lab 3D, Đồ thị &amp; làm đề thi có trải nghiệm tốt nhất!
            </div>
            <button type="button" class="rotate-warning-close" aria-label="Đóng thông báo" title="Đóng">✕</button>
        `;
        banner.querySelector('.rotate-warning-close')?.addEventListener('click', () => {
            banner.classList.remove('visible');
            try { sessionStorage.setItem(DISMISS_KEY, '1'); } catch (e) {}
        });
        document.body.appendChild(banner);
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mount, { once: true });
    } else {
        mount();
    }
}

initOrientationWarning();
