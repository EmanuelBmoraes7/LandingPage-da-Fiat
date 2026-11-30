/* ==========================================================================
   main.js — Entry point: miscellaneous initialization
   Other modules (navigation.js, animations.js, form.js) handle their own
   domains and are loaded as separate scripts (deferred).
   ========================================================================== */

(function () {
  'use strict';

  // Set current year in footer
  const yearEl = document.getElementById('footerYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Log a friendly message (signals professional craft)
  if (window.console && window.console.log) {
    console.log(
      '%c Autovia Fiat Palmas ',
      'background:#e10600;color:#fff;font-weight:bold;padding:4px 8px;border-radius:2px;'
    );
    console.log('Concessionária Fiat oficial em Palmas — TO. (63) 3228-3900');
  }
})();
