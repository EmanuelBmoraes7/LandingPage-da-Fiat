/* ==========================================================================
   animations.js — Scroll-triggered reveal animations via IntersectionObserver
   ========================================================================== */

(function () {
  'use strict';

  // Respect user's reduced-motion preference
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    document.querySelectorAll('.reveal, .reveal-line').forEach(el => {
      el.classList.add('is-visible');
    });
    return;
  }

  /**
   * Apply per-element animation delay from data-delay attribute.
   * Falls back to 0 if not present.
   */
  function applyDelay(element) {
    const delay = element.dataset.delay || 0;
    element.style.setProperty('--reveal-delay', `${delay}ms`);
  }

  /**
   * Create an observer that adds .is-visible when an element enters viewport.
   */
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -10% 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        // Once visible, no need to observe further
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all reveal elements
  document.querySelectorAll('.reveal, .reveal-line, .stagger').forEach(el => {
    applyDelay(el);
    observer.observe(el);
  });

  // Hero reveals trigger immediately (above the fold)
  // Use a small timeout for staggered cinematic entrance
  window.addEventListener('load', () => {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    hero.querySelectorAll('.reveal, .reveal-line').forEach(el => {
      // Already observed; force visible to make sure it triggers above the fold
      el.classList.add('is-visible');
    });
  });
})();
