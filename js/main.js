/* =========================================================
   Paula Beasley — Portfolio scripts
   ========================================================= */

/* ---------- Dark mode toggle (remembers your choice) ---------- */
(function () {
  const root = document.documentElement;
  const btn = document.getElementById('themeToggle');
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(saved || (prefersDark ? 'dark' : 'light'));

  function setTheme(theme) {
    root.setAttribute('data-bs-theme', theme);
    if (btn) {
      btn.querySelector('i').className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
      const label = btn.querySelector('span');
      if (label) label.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
    }
  }
  if (btn) {
    btn.addEventListener('click', function () {
      const next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }
})();

/* ---------- Navbar shadow + back-to-top on scroll ---------- */
const nav = document.getElementById('mainNav');
const toTop = document.getElementById('backToTop');
function onScroll() {
  const y = window.scrollY > 40;
  if (nav) nav.classList.toggle('scrolled', y);
  if (toTop) toTop.classList.toggle('show', window.scrollY > 600);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Close the mobile menu after tapping a link ---------- */
document.querySelectorAll('#navLinks .nav-link').forEach(function (link) {
  link.addEventListener('click', function () {
    const menu = document.getElementById('navLinks');
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

/* ---------- Fade-up animation when sections scroll into view ---------- */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(function (el) { io.observe(el); });
} else {
  revealEls.forEach(function (el) { el.classList.add('visible'); });
}

/* ---------- Contact form: Bootstrap validation + alert ---------- */
const form = document.getElementById('contactForm');
if (form) {
  const alertBox = document.getElementById('formAlert');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }
    alertBox.classList.remove('d-none');
    form.reset();
    form.classList.remove('was-validated');
  });
  alertBox.querySelector('.btn-close').addEventListener('click', function () {
    alertBox.classList.add('d-none');
  });
}
