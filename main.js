/* ═══════════════════════════════════════════════════════════
   STACKLY AIRLINES — main.js
   Shared utilities: auth, toast, mobile menu, scroll reveal
════════════════════════════════════════════════════════════ */

'use strict';

// ── SHARED STATE ─────────────────────────────────────────
let currentUser = null;

// ── TOAST ────────────────────────────────────────────────
let toastTimer;
function showToast(msg, icon = '✓') {
  const t = document.getElementById('toast');
  if (!t) return;
  document.getElementById('toastMsg').textContent = msg;
  document.getElementById('toastIcon').textContent = icon;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

// ── MOBILE MENU ──────────────────────────────────────────
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const btn  = document.getElementById('hamburger');
  if (!menu || !btn) return;
  const open = menu.classList.toggle('open');
  btn.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}
function closeMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const btn  = document.getElementById('hamburger');
  if (!menu || !btn) return;
  menu.classList.remove('open');
  btn.classList.remove('open');
  document.body.style.overflow = '';
}

// ── AUTH MODAL ───────────────────────────────────────────
function openModal() {
  document.getElementById('modalOverlay').classList.add('open');
  hideMsg();
}
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}
function closeModalOutside(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}
function switchAuthTab(tab) {
  document.getElementById('signinTab').classList.toggle('active', tab === 'signin');
  document.getElementById('signupTab').classList.toggle('active', tab === 'signup');
  document.getElementById('signinForm').style.display  = tab === 'signin' ? 'block' : 'none';
  document.getElementById('signupForm').style.display  = tab === 'signup' ? 'block' : 'none';
  document.getElementById('modalTitle').textContent    = tab === 'signin' ? 'Welcome back' : 'Create account';
  document.getElementById('modalSubtitle').textContent = tab === 'signin'
    ? 'Sign in to access your trips and miles'
    : 'Join 4 million Stackly travellers';
  hideMsg();
}
function showError(msg) {
  const e = document.getElementById('modalError');
  e.textContent = msg; e.style.display = 'block';
  document.getElementById('modalSuccessMsg').style.display = 'none';
}
function showSuccessMsg(msg) {
  const e = document.getElementById('modalSuccessMsg');
  e.textContent = msg; e.style.display = 'block';
  document.getElementById('modalError').style.display = 'none';
}
function hideMsg() {
  document.getElementById('modalError').style.display = 'none';
  document.getElementById('modalSuccessMsg').style.display = 'none';
}
function doSignIn() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass  = document.getElementById('loginPass').value;
  if (!email || !pass) { showError('Please enter your email and password.'); return; }
  if (!email.includes('@')) { showError('Please enter a valid email.'); return; }
  if (pass.length < 6) { showError('Password must be at least 6 characters.'); return; }
  signInUser(email.split('@')[0], email);
}
function doSignUp() {
  const name  = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pass  = document.getElementById('regPass').value;
  if (!name || !email || !pass) { showError('Please fill in all fields.'); return; }
  if (!email.includes('@')) { showError('Please enter a valid email.'); return; }
  if (pass.length < 8) { showError('Password must be at least 8 characters.'); return; }
  

  showSuccessMsg('Account created! Signing you in…');
  setTimeout(() => signInUser(name, email), 800);
}
function socialSignIn(provider) {
  signInUser(provider + ' User', provider.toLowerCase() + '@example.com');
}
function signInUser(name, email) {
  currentUser = { name, email, miles: Math.floor(Math.random() * 50000) + 5000 };
  const signInBtn  = document.getElementById('signInBtn');
  const userBtn    = document.getElementById('userBtn');
  const mobSignIn  = document.getElementById('mobSignIn');
  if (signInBtn)  signInBtn.style.display = 'none';
  if (userBtn) {
    userBtn.style.display = 'inline-flex';
    document.getElementById('userInitials').textContent = name.charAt(0).toUpperCase();
  }
  if (mobSignIn) mobSignIn.style.display = 'none';
  document.getElementById('ddName').textContent  = name;
  document.getElementById('ddEmail').textContent = email;
  document.getElementById('ddMiles').textContent = currentUser.miles.toLocaleString('en-IN');
  closeModal();
  showToast(`Welcome, ${name}! ✦ ${currentUser.miles.toLocaleString('en-IN')} miles`, '🎉');
  if (typeof renderTrips === 'function') renderTrips();
}
function signOut() {
  currentUser = null;
  const signInBtn = document.getElementById('signInBtn');
  const userBtn   = document.getElementById('userBtn');
  const mobSignIn = document.getElementById('mobSignIn');
  if (signInBtn) signInBtn.style.display = 'inline-block';
  if (userBtn)   userBtn.style.display   = 'none';
  if (mobSignIn) mobSignIn.style.display = 'block';
  document.getElementById('userDropdown').classList.remove('open');
  showToast('You have been signed out.', '👋');
  if (typeof renderTrips === 'function') renderTrips();
}
function toggleUserMenu() {
  document.getElementById('userDropdown').classList.toggle('open');
}

// ── SCROLL REVEAL ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const els = document.querySelectorAll(
    '.scroll-reveal,.route-card,.img-card,.deal-full-card,.feature-item,.about-stat,.value-card,.team-card,.faq-item'
  );
  function reveal() {
    els.forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight - 60) el.classList.add('active');
    });
  }
  window.addEventListener('scroll', reveal, { passive: true });
  reveal();

  // Close user dropdown when clicking outside
  document.addEventListener('click', e => {
    const w = document.getElementById('userMenuWrap');
    if (w && !w.contains(e.target)) {
      document.getElementById('userDropdown').classList.remove('open');
    }
  });
});