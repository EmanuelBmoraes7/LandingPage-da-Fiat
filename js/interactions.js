/* ==========================================================================
   interactions.js — Filter buttons (models) + animated number counters
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* 1. MODEL CATEGORY FILTERS                                          */
  /* ------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const modelCards = document.querySelectorAll('.model-card[data-category]');

  if (filterButtons.length && modelCards.length) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;

        // Update active state
        filterButtons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        // Filter cards
        modelCards.forEach(card => {
          const category = card.dataset.category;
          const shouldShow = filter === 'all' || category === filter;
          card.classList.toggle('hidden', !shouldShow);
        });
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* 2. ANIMATED COUNTERS (hero stats, about stats)                     */
  /* ------------------------------------------------------------------ */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * Animate a number from 0 to target, preserving any prefix/suffix
   * detected on the element's original text.
   */
  function animateCounter(el, duration = 1400) {
    const original = el.textContent.trim();
    const match = original.match(/([^\d]*)(\d+(?:[\.,]\d+)?)([^\d]*)/);
    if (!match) return;

    const prefix = match[1] || '';
    const target = parseFloat(match[2].replace(',', '.'));
    const suffix = match[3] || '';
    if (isNaN(target)) return;

    if (prefersReduced) {
      // Just set the final value without animating
      el.textContent = original;
      return;
    }

    let start;
    const isInteger = !match[2].includes(',') && !match[2].includes('.');

    function frame(timestamp) {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;

      if (isInteger) {
        el.textContent = prefix + Math.floor(value) + suffix;
      } else {
        el.textContent = prefix + value.toFixed(1).replace('.', ',') + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = original; // Snap to exact original
      }
    }

    requestAnimationFrame(frame);
  }

  // Observe stat elements and animate them when they enter the viewport
  const statTargets = document.querySelectorAll('.hero-stat dd, .stat-num');
  if (statTargets.length && 'IntersectionObserver' in window) {
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          statObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statTargets.forEach(el => statObserver.observe(el));
  }

  /* ------------------------------------------------------------------ */
  /* 3. PARALLAX ON HERO BACKGROUND (subtle, GPU-only)                  */
  /* ------------------------------------------------------------------ */
  const heroBg = document.querySelector('.hero-bg img');
  if (heroBg && !prefersReduced) {
    let ticking = false;

    function updateParallax() {
      const scrollY = window.scrollY;
      const offset = Math.min(scrollY * 0.3, 120);
      heroBg.style.transform = `translate3d(0, ${offset}px, 0) scale(1.05)`;
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking && window.scrollY < window.innerHeight) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------ */
  /* 4. MODEL DETAILS DIALOG                                            */
  /* ------------------------------------------------------------------ */
  const dialog = document.getElementById('modelDialog');
  const dialogClose = document.getElementById('modelDialogClose');
  const modelsData = window.AUTOVIA_MODELS;

  if (dialog && modelsData) {
    const elTitle = document.getElementById('modelDialogTitle');
    const elCategory = document.getElementById('modelDialogCategory');
    const elPrice = document.getElementById('modelDialogPrice');
    const elImg = document.getElementById('modelDialogImg');
    const elDesc = document.getElementById('modelDialogDescription');
    const elSpecs = document.getElementById('modelDialogSpecs');
    const elVersions = document.getElementById('modelDialogVersions');
    const elHighlights = document.getElementById('modelDialogHighlights');
    const elWhatsapp = document.getElementById('modelDialogWhatsapp');

    /**
     * Populate the dialog with the data of the given model key.
     */
    function populateDialog(key) {
      const data = modelsData[key];
      if (!data) return;

      elTitle.textContent = data.name;
      elCategory.textContent = data.category;
      elPrice.textContent = data.price;
      elImg.src = data.image;
      elImg.alt = 'Fiat ' + data.name;
      elDesc.textContent = data.description;

      // Specs
      elSpecs.innerHTML = '';
      Object.entries(data.specs).forEach(([k, v]) => {
        const dt = document.createElement('dt');
        dt.textContent = k;
        const dd = document.createElement('dd');
        dd.textContent = v;
        elSpecs.appendChild(dt);
        elSpecs.appendChild(dd);
      });

      // Versions
      elVersions.innerHTML = '';
      data.versions.forEach(v => {
        const li = document.createElement('li');
        const strong = document.createElement('strong');
        strong.textContent = v.name;
        const span = document.createElement('span');
        span.textContent = v.detail;
        li.appendChild(strong);
        li.appendChild(span);
        elVersions.appendChild(li);
      });

      // Highlights
      elHighlights.innerHTML = '';
      data.highlights.forEach(h => {
        const li = document.createElement('li');
        li.textContent = h;
        elHighlights.appendChild(li);
      });

      // WhatsApp deep link
      const text = `Olá! Tenho interesse no Fiat ${data.name}. Pode me enviar mais detalhes sobre versões e condições?`;
      elWhatsapp.href = `https://wa.me/556332283900?text=${encodeURIComponent(text)}`;
    }

    /**
     * Open the dialog with the chosen model. Uses native showModal() with
     * a fallback to .is-open class for older browsers.
     */
    function openDialog(key) {
      populateDialog(key);

      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      dialog.classList.add('is-open');
      document.body.classList.add('dialog-open');
    }

    function closeDialog() {
      dialog.classList.remove('is-open');
      document.body.classList.remove('dialog-open');
      // Wait for transition before closing the dialog itself
      setTimeout(() => {
        if (typeof dialog.close === 'function' && dialog.open) {
          dialog.close();
        } else {
          dialog.removeAttribute('open');
        }
      }, 220);
    }

    // Bind clicks on every model card
    document.querySelectorAll('.model-card[data-model]').forEach(card => {
      const model = card.dataset.model;

      // Click anywhere on the card (except on .model-cta which goes to WhatsApp)
      card.addEventListener('click', (e) => {
        if (e.target.closest('.model-cta')) return;
        openDialog(model);
      });

      // Keyboard activation (Enter or Space)
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.closest('.model-cta')) return;
          e.preventDefault();
          openDialog(model);
        }
      });
    });

    // Close handlers
    dialogClose.addEventListener('click', closeDialog);

    // Click on backdrop closes
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) closeDialog();
    });

    // ESC handler (in addition to native)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && dialog.classList.contains('is-open')) {
        e.preventDefault();
        closeDialog();
      }
    });

    // "Agendar test drive" inside dialog navigates to #contato AND closes dialog
    dialog.querySelectorAll('[data-dialog-link]').forEach(link => {
      link.addEventListener('click', () => closeDialog());
    });
  }

  /* ------------------------------------------------------------------ */
  /* 5. SERVICE DETAILS DIALOG                                          */
  /* ------------------------------------------------------------------ */
  const serviceDialog = document.getElementById('serviceDialog');
  const serviceDialogClose = document.getElementById('serviceDialogClose');
  const servicesData = window.AUTOVIA_SERVICES;

  if (serviceDialog && servicesData) {
    const sNum = document.getElementById('serviceDialogNum');
    const sSubtitle = document.getElementById('serviceDialogSubtitle');
    const sTitle = document.getElementById('serviceDialogTitle');
    const sDesc = document.getElementById('serviceDialogDescription');
    const sBody = document.getElementById('serviceDialogBody');
    const sWa = document.getElementById('serviceDialogWhatsapp');
    const sCta = document.getElementById('serviceDialogCta');

    /**
     * Populate the service dialog with the data of the given service key.
     */
    function populateServiceDialog(key) {
      const data = servicesData[key];
      if (!data) return;

      sNum.textContent = data.num;
      sSubtitle.textContent = data.subtitle;
      sTitle.textContent = data.title;
      sDesc.textContent = data.description;
      sCta.textContent = data.cta;

      // Build body sections
      sBody.innerHTML = '';
      data.sections.forEach(section => {
        const sec = document.createElement('section');
        sec.className = 'service-dialog-section';

        const h = document.createElement('h3');
        h.className = 'service-dialog-section-title';
        h.textContent = section.heading;
        sec.appendChild(h);

        if (section.type === 'list' && Array.isArray(section.items)) {
          const ul = document.createElement('ul');
          ul.className = 'service-dialog-list';
          section.items.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            ul.appendChild(li);
          });
          sec.appendChild(ul);
        } else if (section.type === 'text' && section.text) {
          const p = document.createElement('p');
          p.className = 'service-dialog-text';
          p.textContent = section.text;
          sec.appendChild(p);
        }

        sBody.appendChild(sec);
      });

      // WhatsApp link
      sWa.href = `https://wa.me/556332283900?text=${encodeURIComponent(data.whatsappMessage)}`;
    }

    function openServiceDialog(key) {
      populateServiceDialog(key);
      if (typeof serviceDialog.showModal === 'function') {
        serviceDialog.showModal();
      } else {
        serviceDialog.setAttribute('open', '');
      }
      serviceDialog.classList.add('is-open');
      document.body.classList.add('dialog-open');
    }

    function closeServiceDialog() {
      serviceDialog.classList.remove('is-open');
      document.body.classList.remove('dialog-open');
      setTimeout(() => {
        if (typeof serviceDialog.close === 'function' && serviceDialog.open) {
          serviceDialog.close();
        } else {
          serviceDialog.removeAttribute('open');
        }
      }, 220);
    }

    // Bind clicks on every service card
    document.querySelectorAll('.service-card[data-service]').forEach(card => {
      const service = card.dataset.service;

      card.addEventListener('click', () => openServiceDialog(service));

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openServiceDialog(service);
        }
      });
    });

    // Close handlers
    serviceDialogClose.addEventListener('click', closeServiceDialog);

    serviceDialog.addEventListener('click', (e) => {
      if (e.target === serviceDialog) closeServiceDialog();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && serviceDialog.classList.contains('is-open')) {
        e.preventDefault();
        closeServiceDialog();
      }
    });

    // "Falar com consultor" closes dialog before scrolling to #contato
    serviceDialog.querySelectorAll('[data-service-dialog-link]').forEach(link => {
      link.addEventListener('click', () => closeServiceDialog());
    });
  }
})();
