// ── Language Toggle ────────────────────────────────────────────────────────────
// Persists across every page via localStorage.
// Every element with data-en + data-mm attributes gets swapped on toggle.

let currentLang = localStorage.getItem('rnLang') || 'en';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('rnLang', lang);

  // Swap every tagged element
  document.querySelectorAll('[data-en][data-mm]').forEach(el => {
    el.textContent = lang === 'mm' ? el.dataset.mm : el.dataset.en;
  });

  // Update toggle button appearance
  const flag  = document.getElementById('lang-flag');
  const label = document.getElementById('lang-label');
  if (flag)  flag.textContent  = lang === 'mm' ? '🇬🇧' : '🇲🇲';
  if (label) label.textContent = lang === 'mm' ? 'English' : 'မြန်မာ';

  // Update <html lang> attribute for accessibility
  document.documentElement.lang = lang === 'mm' ? 'my' : 'en';
}

function toggleLanguage() {
  applyLanguage(currentLang === 'en' ? 'mm' : 'en');
}

// ── Viber Chat ─────────────────────────────────────────────────────────────────
// Replace the values below with your real Viber details:
//   VIBER_URI  → your Viber public chat URI
//   VIBER_NUM  → your phone number in international format (digits only, no +)

const VIBER_URI = 'viber://pa?chatURI=YourRoyalNestURI&text=';
const VIBER_NUM = 'viber://chat?number=%2B959XXXXXXXXX';  // e.g. %2B959123456789

function buildViberMsg(productName, source) {
  const name = productName ? ` ${productName}` : '';
  const src  = source      ? ` via ${source}`  : '';
  return encodeURIComponent(`Hi, I would like to order${name}${src}.`);
}

// ── Certificate Modal ──────────────────────────────────────────────────────────
function openCert() {
  const modal   = document.getElementById('certificate-modal');
  const overlay = document.getElementById('certificate-overlay');
  if (!modal || !overlay) return;
  modal.classList.remove('opacity-0', 'pointer-events-none', 'scale-95');
  overlay.classList.remove('opacity-0', 'pointer-events-none');
}

function closeCert() {
  const modal   = document.getElementById('certificate-modal');
  const overlay = document.getElementById('certificate-overlay');
  if (!modal || !overlay) return;
  modal.classList.add('opacity-0', 'pointer-events-none', 'scale-95');
  overlay.classList.add('opacity-0', 'pointer-events-none');
}

// ── Bootstrap ──────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  // 1. Apply saved language immediately so there's no flash
  applyLanguage(currentLang);

  // 2. Viber order buttons
  document.querySelectorAll('.js-order-viber').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const explicit  = btn.dataset.productName;
      const cardName  = btn.closest('[data-product-name]')?.dataset.productName || '';
      const pageName  = document.querySelector('[data-page-product-name]')?.dataset.pageProductName || '';
      const product   = explicit || cardName || pageName || '';
      const source    = btn.dataset.source    || 'Royal Nest website';
      const linkType  = btn.dataset.viberType || 'pa';
      const href      = linkType === 'number'
        ? VIBER_NUM
        : `${VIBER_URI}${buildViberMsg(product, source)}`;
      window.location.href = href;
    });
  });

  // 3. Certificate modal
  document.querySelectorAll('.js-open-cert').forEach(btn =>
    btn.addEventListener('click', e => { e.preventDefault(); openCert(); })
  );
  document.querySelectorAll('.js-close-cert').forEach(btn =>
    btn.addEventListener('click', e => { e.preventDefault(); closeCert(); })
  );
  document.getElementById('certificate-overlay')
    ?.addEventListener('click', closeCert);

  // 4. Mobile nav toggle
  const navToggle     = document.getElementById('nav-toggle');
  const navMenuMobile = document.getElementById('nav-menu-mobile');
  navToggle?.addEventListener('click', () =>
    navMenuMobile?.classList.toggle('hidden')
  );

});