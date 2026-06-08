/**
 * BBS Preview — site.js
 */

let currentCar   = '';
let currentWheel = 'default';
let carSelected  = false;

// ── INIT ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    // Починаємо з intro overlay — основний інтерфейс прихований
    // нічого додатково робити не треба, CSS/HTML вже налаштовані
});

// ── INTRO OVERLAY ─────────────────────────────────────
// Кнопка «Переглянути» — ховає intro, показує основний інтерфейс
function enterApp() {
    const overlay = document.getElementById('introOverlay');
    const shell   = document.getElementById('appShell');

    overlay.classList.add('intro-hiding');
    setTimeout(() => {
        overlay.style.display = 'none';
        shell.style.display   = 'flex';
        // welcome screen всередині preview вже видимий (авто не вибрано)
    }, 420);
}

// ── WELCOME (всередині preview-panel) ─────────────────
function showWelcome() {
    document.getElementById('welcomeScreen').style.display = 'flex';
    document.getElementById('carImage').style.display      = 'none';
}

function hideWelcome() {
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('carImage').style.display      = 'block';
}

// ── TABS ──────────────────────────────────────────────
function switchTab(tabName, clickedBtn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    clickedBtn.classList.add('active');
    document.querySelectorAll('.tab-content').forEach(p => p.classList.remove('active'));
    document.getElementById('tab-' + tabName)?.classList.add('active');
}

// ── CAR SELECTION ─────────────────────────────────────
function selectCar(carId, displayName, btn) {
    currentCar  = carId;
    carSelected = true;
    document.getElementById('selectedCar').value = carId;

    document.querySelectorAll('[data-car]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    hideWelcome();
    updateImage();
}

// ── WHEEL SELECTION ───────────────────────────────────
function selectWheel(wheelId, displayName, btn) {
    if (!carSelected) {
        showModal();
        return;
    }

    if (currentWheel === wheelId) return;

    currentWheel = wheelId;
    document.getElementById('selectedWheel').value = wheelId;

    document.querySelectorAll('[data-wheel]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    updateImage();
}

// ── RESET (тільки диски, авто залишається) ────────────
function resetSelection() {
    currentWheel = 'default';
    document.getElementById('selectedWheel').value = 'default';

    document.querySelectorAll('[data-wheel]').forEach(b => {
        b.classList.toggle('active', b.dataset.wheel === 'default');
    });

    if (carSelected) {
        updateImage();
    }
}

// ── IMAGE UPDATE WITH FALLBACK ────────────────────────
function updateImage() {
    if (!carSelected || !currentCar) return;

    const img          = document.getElementById('carImage');
    const imagePath    = `/images/${currentCar}_${currentWheel}.png`;
    const fallbackPath = `/images/${currentCar}_default.png`;

    img.classList.remove('loaded');
    img.classList.add('loading');

    const test = new Image();

    test.onload = () => {
        img.src = imagePath;
        img.dataset.fallback = fallbackPath;
        img.classList.remove('loading');
        img.classList.add('loaded');
    };

    test.onerror = () => {
        if (imagePath !== fallbackPath) {
            const fb = new Image();
            fb.onload = () => {
                img.src = fallbackPath;
                img.classList.remove('loading');
                img.classList.add('loaded');
                showToast('Зображення не знайдено — показано стандарт');
            };
            fb.onerror = () => {
                img.classList.remove('loading');
                img.classList.add('loaded');
                showToast('Зображення відсутнє');
            };
            fb.src = fallbackPath;
        } else {
            img.classList.remove('loading');
            img.classList.add('loaded');
        }
    };

    test.src = imagePath;
}

function handleImageError(imgEl) {
    const fallback = imgEl.dataset.fallback;
    if (fallback && !imgEl.src.endsWith(fallback)) imgEl.src = fallback;
}

// ── MODAL ─────────────────────────────────────────────
function showModal() {
    document.getElementById('noCarModal').classList.add('visible');
}

function closeModal() {
    document.getElementById('noCarModal').classList.remove('visible');
}

function closeModalAndGoToCars() {
    closeModal();
    const btn = document.querySelector('[data-tab="cars"]');
    if (btn) switchTab('cars', btn);
}

// ── TOAST ─────────────────────────────────────────────
let toastTimeout = null;
function showToast(message) {
    document.getElementById('bbs-toast')?.remove();
    if (toastTimeout) clearTimeout(toastTimeout);
    const toast = document.createElement('div');
    toast.id = 'bbs-toast';
    toast.textContent = message;
    toast.style.cssText = `
        position:fixed;bottom:24px;left:50%;
        transform:translateX(-50%) translateY(16px);
        background:#333;color:#fff;padding:10px 20px;
        border-radius:40px;font-family:'Inter',sans-serif;
        font-size:13px;z-index:9999;
        opacity:0;transition:opacity .3s,transform .3s;
        white-space:nowrap;
    `;
    document.body.appendChild(toast);
    requestAnimationFrame(() => requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
    }));
    toastTimeout = setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}
