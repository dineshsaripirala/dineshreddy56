/* ═══════════════════════════════════════════════════════════
   STACKLY AIRLINES — navigation.js
   Highlights the active nav link based on current page
════════════════════════════════════════════════════════════ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  // Map filename → nav link id
  const pageMap = {
    'index.html':    'nav-flights',
    'hotels.html':   'nav-hotels',
    'packages.html': 'nav-packages',
    'mytrips.html':  'nav-mytrips',
    'deals.html':    'nav-deals',
    'about.html':    'nav-about',
    'contact.html':  'nav-contact',
  };

  // Get current filename (default to index.html)
  const path = window.location.pathname;
  const file = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
  const activeId = pageMap[file] || 'nav-flights';

  const activeLink = document.getElementById(activeId);
  if (activeLink) activeLink.classList.add('active');
});