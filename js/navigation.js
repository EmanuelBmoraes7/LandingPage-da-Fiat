/* ==========================================================================
   navigation.js — Mobile menu toggle, header scroll state
   ========================================================================== */

(function () {
  'use strict';

  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navMobile = document.getElementById('navMobile');
  const body = document.body;

  if (!header || !navToggle || !navMobile) return;

  /**
   * Open / close mobile menu.
   * Manages aria-expanded, hidden attribute and body scroll lock.
   */
  function toggleMobileMenu(forceState) {
    const isOpen = typeof forceState === 'boolean'
      ? forceState
      : navToggle.getAttribute('aria-expanded') !== 'true';

    navToggle.setAttribute('aria-expanded', String(isOpen));

    if (isOpen) {
      navMobile.removeAttribute('hidden');
      // Force reflow for animation
      void navMobile.offsetWidth;
      navMobile.classList.add('open');
      body.classList.add('nav-open');
    } else {
      navMobile.classList.remove('open');
      body.classList.remove('nav-open');
      // Wait for animation before hiding for accessibility
      setTimeout(() => {
        if (!navMobile.classList.contains('open')) {
          navMobile.setAttribute('hidden', '');
        }
      }, 300);
    }
  }

  // Toggle on button click
  navToggle.addEventListener('click', () => toggleMobileMenu());

  // Close on any mobile nav link click
  navMobile.querySelectorAll('[data-nav-close]').forEach(link => {
    link.addEventListener('click', () => toggleMobileMenu(false));
  });

  // Close on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
      toggleMobileMenu(false);
      navToggle.focus();
    }
  });

  // Header scrolled state (background gets more opaque)
  let lastScrollY = window.scrollY;
  let ticking = false;

  function updateHeaderState() {
    const scrolled = window.scrollY > 40;
    header.classList.toggle('scrolled', scrolled);
    lastScrollY = window.scrollY;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateHeaderState);
      ticking = true;
    }
  }, { passive: true });

  // Initialize state on load
  updateHeaderState();

  // Smooth scroll for in-page anchors (with header offset)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId.length < 2) return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerHeight = header.offsetHeight;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetPos,
        behavior: 'smooth'
      });
    });
  });
})();
