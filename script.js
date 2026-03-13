/* =============================================
   CSIRT Website – script.js
   ============================================= */

// ---------- Mobile nav toggle ----------
const menuToggle = document.getElementById('menuToggle');
const navLinks   = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const icon = menuToggle.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-xmark');
});

// Close nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const icon = menuToggle.querySelector('i');
    icon.classList.add('fa-bars');
    icon.classList.remove('fa-xmark');
  });
});


// ---------- Animated counters ----------
function animateCounter(el) {
  const target   = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const step     = Math.ceil(target / (duration / 16));
  let   current  = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current.toLocaleString();
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.stat-number[data-target]').forEach(el => {
  counterObserver.observe(el);
});


// ---------- Scroll-reveal animations ----------
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.card, .service-item, .alert-item, .contact-card, .stat-card'
).forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity .5s ease ${i * 60}ms, transform .5s ease ${i * 60}ms`;
  revealObserver.observe(el);
});

// Add revealed state via CSS rule injected once
const style = document.createElement('style');
style.textContent = '.revealed { opacity: 1 !important; transform: translateY(0) !important; }';
document.head.appendChild(style);


// ---------- Incident report form ----------
const form        = document.getElementById('incidentForm');
const formSuccess = document.getElementById('formSuccess');
const ticketId    = document.getElementById('ticketId');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Basic client-side validation
  let valid = true;
  form.querySelectorAll('[required]').forEach(field => {
    field.classList.remove('field-error');
    if (!field.value.trim() || (field.type === 'checkbox' && !field.checked)) {
      field.classList.add('field-error');
      valid = false;
    }
  });

  if (!valid) {
    const firstError = form.querySelector('.field-error');
    if (firstError) firstError.focus();
    showToast('Por favor completa todos los campos requeridos.', 'error');
    return;
  }

  // Simulate submission (replace with real fetch() call)
  const submitBtn = form.querySelector('[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando…';

  setTimeout(() => {
    const ticket = 'CSIRT-' + Date.now().toString(36).toUpperCase().slice(-6);
    ticketId.textContent = ticket;
    form.hidden        = true;
    formSuccess.hidden = false;
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 1500);
});

// Remove error highlight on input
form.querySelectorAll('input, select, textarea').forEach(field => {
  field.addEventListener('input', () => field.classList.remove('field-error'));
});


// ---------- Toast notification ----------
function showToast(message, type = 'info') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<i class="fa-solid ${type === 'error' ? 'fa-circle-xmark' : 'fa-circle-check'}"></i> ${message}`;
  document.body.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('toast-visible'));
  setTimeout(() => {
    toast.classList.remove('toast-visible');
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

// Toast styles injected dynamically
const toastStyle = document.createElement('style');
toastStyle.textContent = `
  .toast {
    position: fixed; bottom: 24px; right: 24px; z-index: 9999;
    display: flex; align-items: center; gap: 10px;
    padding: 14px 20px; border-radius: 8px;
    font-size: .9rem; font-weight: 500;
    background: #1e2a45; border: 1px solid rgba(255,255,255,.1);
    color: #e8edf5; box-shadow: 0 8px 32px rgba(0,0,0,.5);
    opacity: 0; transform: translateY(12px);
    transition: opacity .3s ease, transform .3s ease;
    max-width: 360px;
  }
  .toast-visible { opacity: 1; transform: translateY(0); }
  .toast-error i   { color: #ff8389; }
  .toast-success i { color: #42be65; }
  .field-error {
    border-color: #da1e28 !important;
    box-shadow: 0 0 0 2px rgba(218,30,40,.2);
  }
`;
document.head.appendChild(toastStyle);


// ---------- Active nav link on scroll ----------
const sections = document.querySelectorAll('section[id]');
const links    = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(link => {
        link.classList.toggle(
          'nav-active',
          link.getAttribute('href') === '#' + entry.target.id
        );
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

// Inject active link style
const navActiveStyle = document.createElement('style');
navActiveStyle.textContent = '.nav-links a.nav-active { color: #fff !important; background: rgba(255,255,255,.06); }';
document.head.appendChild(navActiveStyle);
