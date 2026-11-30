/* ==========================================================================
   micro-interactions.js — Camada de polimento interativo (desktop only)

   1. Tilt 3D suave nos cards (.model-card, .service-card)
   2. Indicador de seção ativa no nav desktop (scrollspy)
   3. Efeito magnético em botões primários (.btn-primary, .model-cta)
   4. Sheen diagonal nos cards (luz que atravessa ao hover)

   Tudo respeita prefers-reduced-motion e desabilita em touch devices.
   ========================================================================== */

(function () {
  'use strict';

  // -------------------------------------------------------------------------
  // Detecção: só roda em desktop com mouse e sem reduced-motion
  // -------------------------------------------------------------------------
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isCoarsePointer = window.matchMedia('(pointer: coarse)').matches; // touch
  var isSmallScreen = window.matchMedia('(max-width: 1024px)').matches;

  // Tilt e magnetic só em desktop sem touch
  var enableHoverFX = !prefersReduced && !isCoarsePointer && !isSmallScreen;

  // -------------------------------------------------------------------------
  // 1. TILT 3D NOS CARDS
  // -------------------------------------------------------------------------
  function setupTilt(card, options) {
    options = options || {};
    var maxTilt = options.maxTilt || 6;         // graus
    var scale = options.scale || 1.0;            // não escala (já tem efeito na imagem)
    var perspective = options.perspective || 1000;

    var rect;
    var raf;

    function onMove(e) {
      if (!rect) rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var cx = rect.width / 2;
      var cy = rect.height / 2;

      // Inclinação proporcional à distância do centro
      var rotY = ((x - cx) / cx) * maxTilt;
      var rotX = -((y - cy) / cy) * maxTilt;

      // Sheen: posição da luz acompanha o cursor
      var sheenX = (x / rect.width) * 100;
      var sheenY = (y / rect.height) * 100;

      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        card.style.transform =
          'perspective(' + perspective + 'px) ' +
          'rotateX(' + rotX.toFixed(2) + 'deg) ' +
          'rotateY(' + rotY.toFixed(2) + 'deg) ' +
          'scale(' + scale + ')';
        card.style.setProperty('--sheen-x', sheenX + '%');
        card.style.setProperty('--sheen-y', sheenY + '%');
      });
    }

    function onEnter() {
      rect = card.getBoundingClientRect();
      card.classList.add('is-tilting');
    }

    function onLeave() {
      if (raf) cancelAnimationFrame(raf);
      card.style.transform = '';
      card.classList.remove('is-tilting');
      rect = null;
    }

    // Recalcula rect em resize (caso layout mude)
    window.addEventListener('resize', function () { rect = null; }, { passive: true });

    card.addEventListener('mouseenter', onEnter);
    card.addEventListener('mousemove', onMove);
    card.addEventListener('mouseleave', onLeave);
  }

  if (enableHoverFX) {
    document.querySelectorAll('.model-card, .service-card').forEach(function (card) {
      setupTilt(card, { maxTilt: 5 });
    });
  }

  // -------------------------------------------------------------------------
  // 2. INDICADOR DE SEÇÃO ATIVA NO NAV DESKTOP
  // -------------------------------------------------------------------------
  var navLinks = document.querySelectorAll('.nav-desktop a[href^="#"]');
  var sectionMap = {}; // id → link
  var sections = [];

  navLinks.forEach(function (link) {
    var href = link.getAttribute('href');
    if (href && href.length > 1) {
      var id = href.slice(1);
      var section = document.getElementById(id);
      if (section) {
        sectionMap[id] = link;
        sections.push(section);
      }
    }
  });

  if (sections.length && 'IntersectionObserver' in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var id = entry.target.id;
        var link = sectionMap[id];
        if (!link) return;
        if (entry.isIntersecting) {
          // Limpa outros, marca o atual
          navLinks.forEach(function (l) { l.classList.remove('is-current'); });
          link.classList.add('is-current');
        }
      });
    }, {
      rootMargin: '-30% 0px -50% 0px', // dispara quando a seção está no terço superior
      threshold: 0
    });

    sections.forEach(function (s) { navObserver.observe(s); });
  }

  // -------------------------------------------------------------------------
  // 3. BOTÕES MAGNÉTICOS (cursor "puxa" o botão)
  // -------------------------------------------------------------------------
  function setupMagnetic(btn, strength) {
    strength = strength || 0.25; // fração do deslocamento (0.25 = 25% do movimento do cursor)
    var rect;
    var raf;

    function onMove(e) {
      if (!rect) rect = btn.getBoundingClientRect();
      var x = e.clientX - (rect.left + rect.width / 2);
      var y = e.clientY - (rect.top + rect.height / 2);

      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        btn.style.transform =
          'translate3d(' + (x * strength).toFixed(1) + 'px, ' +
          (y * strength).toFixed(1) + 'px, 0)';
      });
    }

    function onEnter() { rect = btn.getBoundingClientRect(); }
    function onLeave() {
      if (raf) cancelAnimationFrame(raf);
      btn.style.transform = '';
      rect = null;
    }

    window.addEventListener('resize', function () { rect = null; }, { passive: true });
    btn.addEventListener('mouseenter', onEnter);
    btn.addEventListener('mousemove', onMove);
    btn.addEventListener('mouseleave', onLeave);
  }

  if (enableHoverFX) {
    // Botões primários do hero, header e CTAs principais
    document.querySelectorAll(
      '.hero-actions .btn-primary, ' +
      '.header-cta, ' +
      '.btn-primary[href="#contato"]'
    ).forEach(function (btn) {
      setupMagnetic(btn, 0.22);
    });
  }
})();
