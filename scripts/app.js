/**
 * app.js
 * Handles: splash redirect, dynamic year options, form helpers
 */

/* ── Splash screen auto-redirect ────────────────────────── */
function initLoader() {
  const page = document.body.classList;
  if (!page.contains('loader-page')) return;

  const DELAY_MS = 2400;

  setTimeout(() => {
    document.body.style.transition = 'opacity 0.35s ease';
    document.body.style.opacity   = '0';
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 360);
  }, DELAY_MS);
}

/* ── Populate birth-year <select> ───────────────────────── */
function populateBirthYear() {
  const yearSelect = document.getElementById('birth-year');
  if (!yearSelect) return;

  const currentYear = new Date().getFullYear();
  const oldestYear  = 1905;

  // Default placeholder
  const placeholder = new Option('Year', '');
  placeholder.disabled = true;
  placeholder.selected = true;
  yearSelect.appendChild(placeholder);

  for (let y = currentYear; y >= oldestYear; y--) {
    yearSelect.appendChild(new Option(y, y));
  }
}

/* ── Populate birth-day <select> ────────────────────────── */
function populateBirthDay() {
  const daySelect = document.getElementById('birth-day');
  if (!daySelect) return;

  const placeholder = new Option('Day', '');
  placeholder.disabled = true;
  placeholder.selected = true;
  daySelect.appendChild(placeholder);

  for (let d = 1; d <= 31; d++) {
    daySelect.appendChild(new Option(d, d));
  }
}

/* ── Basic login form feedback ───────────────────────────── */
function initLoginForm() {
  const form = document.querySelector('.login-card__form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const inputs = form.querySelectorAll('.form-input');
    let valid = true;

    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.style.borderColor = '#FA3E3E';
        valid = false;
      } else {
        input.style.borderColor = '';
      }
    });

    if (valid) {
      const btn = form.querySelector('.btn--primary');
      btn.textContent = 'Logging in…';
      btn.disabled = true;
    }
  });
}

/* ── Basic signup form feedback ─────────────────────────── */
function initSignupForm() {
  const form = document.querySelector('.signup-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const required = form.querySelectorAll('[required]');
    let valid = true;

    required.forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = '#FA3E3E';
        valid = false;
      } else {
        field.style.borderColor = '';
      }
    });

    if (valid) {
      const btn = form.querySelector('.btn--green');
      btn.textContent = 'Creating account…';
      btn.disabled = true;
    }
  });

  // Clear red border on input
  form.querySelectorAll('input, select').forEach(el => {
    el.addEventListener('input', () => { el.style.borderColor = ''; });
  });
}

/* ── Bootstrap ──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  populateBirthYear();
  populateBirthDay();
  initLoginForm();
  initSignupForm();
});