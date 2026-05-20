/* ═══════════════════════════════════════════════════════════
   STACKLY AIRLINES — 404.js
   Reusable 404 overlay: show, close, keyboard, delegation
════════════════════════════════════════════════════════════ */

'use strict';

// ── REUSABLE FUNCTIONS ───────────────────────────────────
function show404Page() {
  const overlay = document.getElementById('error404Overlay');
  if (!overlay) { window.location.href = '404.html'; return; }
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function close404Page() {
  const overlay = document.getElementById('error404Overlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

// Legacy aliases so any remaining onclick="show404()" still work
function show404()  { show404Page(); }
function close404() { close404Page(); }

// ── EVENT BINDINGS ───────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const overlay   = document.getElementById('error404Overlay');
  const goHomeBtn = document.getElementById('error404GoHome');

  if (!overlay) return; // standalone 404.html doesn't have overlay

  // "Go Home" → index.html
  if (goHomeBtn) {
    goHomeBtn.addEventListener('click', () => {
      close404Page();
      window.location.href = 'index.html';
    });
  }

  // Click backdrop → close
  overlay.addEventListener('click', e => {
    if (e.target === overlay) close404Page();
  });

  // ESC key → close
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) close404Page();
  });

  // Event delegation — any element with data-404 triggers overlay
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-404]');
    if (el) { e.preventDefault(); show404Page(); }
  });
});