// Navegação mobile (hambúrguer)
const btnHamburger = document.getElementById('btnHamburger');
const siteNav = document.getElementById('siteNav');
if (btnHamburger && siteNav) {
  btnHamburger.addEventListener('click', () => {
    siteNav.classList.toggle('open');
  });
}

// Dropdown ARIA toggle (melhora teclado)
document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
  toggle.addEventListener('click', (e) => {
    e.preventDefault();
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
  });
});

// Modal
const openModalButtons = document.querySelectorAll('[data-open-modal]');
const closeModalButtons = document.querySelectorAll('[data-close-modal]');
openModalButtons.forEach(btn => {
  const target = btn.getAttribute('data-open-modal');
  btn.addEventListener('click', () => {
    const modal = document.querySelector(target);
    if (modal) modal.setAttribute('aria-hidden', 'false');
  });
});
closeModalButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const modal = btn.closest('.modal');
    if (modal) modal.setAttribute('aria-hidden', 'true');
  });
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal[aria-hidden="false"]').forEach(m => m.setAttribute('aria-hidden','true'));
  }
});

// Toast
const toastContainer = document.querySelector('.toast-container');
const btnToast = document.getElementById('btnToast');
function showToast(message, timeout=3000) {
  if (!toastContainer) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  toastContainer.appendChild(el);
  setTimeout(() => el.remove(), timeout);
}
if (btnToast) {
  btnToast.addEventListener('click', () => showToast('Olá! Este é um toast de exemplo.'));
}

// Form demo
const demoForm = document.getElementById('demoForm');
if (demoForm) {
  demoForm.addEventListener('submit', (e) => {
    if (!demoForm.checkValidity()) {
      e.preventDefault();
      showToast('Verifique os campos do formulário.', 3500);
    } else {
      e.preventDefault();
      showToast('Formulário enviado com sucesso!', 3500);
      demoForm.reset();
    }
  }, false);
}
