/* ==========================================================================
   Delish Bakery — Interactive Atelier Scripts
   1. Accessible Mobile Navigation Drawer
   2. Signature Flavors Filter (flavors.html)
   3. Design Your Celebration Cake Builder & Inquiry Form (custom-cakes.html)
   4. Round Rock FAQ Accordion (visit.html)
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     0. Progressive Editorial Scroll Reveals
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

    const groups = [
      { selector: '.craft-pillar', stagger: 60 },
      { selector: '.pathway-card', stagger: 60 },
      { selector: '.tasting-item', stagger: 55 },
      { selector: '.review-card', stagger: 70 },
      { selector: '.stat-box', stagger: 60 },
      { selector: '.info-card', stagger: 70 },
      { selector: '.quote-feature', stagger: 0, heavy: true },
      { selector: '.cta-band', stagger: 0, heavy: true }
    ];

    const targets = [];

    groups.forEach(function (group) {
      const nodes = document.querySelectorAll(group.selector);
      nodes.forEach(function (el, idx) {
        el.classList.add('js-reveal');
        if (group.heavy) el.classList.add('js-reveal--heavy');
        if (group.stagger > 0) {
          const delay = Math.min(idx * group.stagger, 260);
          el.style.setProperty('--reveal-delay', delay + 'ms');
        }
        targets.push(el);
      });
    });

    if (!targets.length) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -32px 0px' }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const toggleBtn = document.querySelector('[data-nav-toggle]');
    const closeBtn = document.querySelector('[data-nav-close]');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.querySelector('[data-drawer-backdrop]');

    if (!toggleBtn || !drawer || !backdrop) return;

    function openDrawer() {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('nav-open');
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
      toggleBtn.focus();
    }

    toggleBtn.addEventListener('click', function () {
      const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      if (expanded) closeDrawer();
      else openDrawer();
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeDrawer);
    }

    backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Signature Flavors Filter (flavors.html)
     ------------------------------------------------------------------------ */
  function initFlavorFilter() {
    const filterButtons = document.querySelectorAll('[data-flavor-filter]');
    const flavorCards = document.querySelectorAll('[data-flavor-card]');
    const statusEl = document.getElementById('flavor-filter-status');

    if (!filterButtons.length || !flavorCards.length) return;

    function applyFilter(filterKey) {
      let visibleCount = 0;

      flavorCards.forEach(function (card) {
        const tags = (card.getAttribute('data-tags') || '').split(/\s+/);
        const matches = filterKey === 'all' || tags.includes(filterKey);
        card.classList.remove('is-filtering-in');
        card.hidden = !matches;
        if (matches) {
          if (!prefersReducedMotion) {
            const delay = Math.min(visibleCount * 35, 175);
            card.style.setProperty('--stagger-delay', delay + 'ms');
            void card.offsetWidth;
            card.classList.add('is-filtering-in');
          }
          visibleCount += 1;
        }
      });

      filterButtons.forEach(function (btn) {
        const isActive = btn.getAttribute('data-flavor-filter') === filterKey;
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      if (statusEl) {
        statusEl.textContent =
          visibleCount === 1
            ? 'Showing 1 signature flavor'
            : 'Showing ' + visibleCount + ' signature flavors';
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-flavor-filter') || 'all');
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Design Your Celebration Cake Builder & Live SVG Visualizer (custom-cakes.html)
     ------------------------------------------------------------------------ */
  const CAKE_PALETTES = {
    'Ras Malai': {
      slug: 'ras-malai',
      body: '#FBF0D9',
      drip: '#E4A73A',
      piping: '#FFF9EC',
      garnishPrimary: '#7A9B57',
      garnishSecondary: '#C85A6B',
      secondaryOpacity: '1',
      topperMain: '#C85A6B',
      topperAccent: '#E89AA7',
      topperLeaf: '#6D8E54',
      topperGem: '#E4A73A',
      glow: '#F7E3B5',
      finishNote: 'Saffron cream, pistachio crumble & rose petals'
    },
    'Lychee Rose': {
      slug: 'lychee-rose',
      body: '#FCE4EA',
      drip: '#E699AC',
      piping: '#FFFDFD',
      garnishPrimary: '#FFFDFD',
      garnishSecondary: '#D87A91',
      secondaryOpacity: '0.88',
      topperMain: '#D97B93',
      topperAccent: '#F4BAC8',
      topperLeaf: '#6F8F6E',
      topperGem: '#FFFDFD',
      glow: '#F9D6DF',
      finishNote: 'Blush pink buttercream & ivory pearl piping'
    },
    'Eggless Butterscotch': {
      slug: 'eggless-butterscotch',
      body: '#F8EAD3',
      drip: '#C87826',
      piping: '#FFF6E8',
      garnishPrimary: '#9E5816',
      garnishSecondary: '#DDA048',
      secondaryOpacity: '0.95',
      topperMain: '#C87826',
      topperAccent: '#E6B260',
      topperLeaf: '#8B5A2B',
      topperGem: '#F3CF8A',
      glow: '#F3D8B0',
      finishNote: 'Warm golden caramel drip & praline crunch'
    },
    'Mango Cardamom': {
      slug: 'mango-cardamom',
      body: '#FFF3CE',
      drip: '#F5A623',
      piping: '#FFFDF3',
      garnishPrimary: '#6B8B4E',
      garnishSecondary: '#F59E1D',
      secondaryOpacity: '0.92',
      topperMain: '#F5A623',
      topperAccent: '#FFD166',
      topperLeaf: '#5F8446',
      topperGem: '#FFF3CE',
      glow: '#FDE6A4',
      finishNote: 'Sunny Alphonso mango glaze & green cardamom'
    },
    'Chocolate Truffle': {
      slug: 'chocolate-truffle',
      body: '#55362B',
      drip: '#291510',
      piping: '#754C3D',
      garnishPrimary: '#D8AE5E',
      garnishSecondary: '#3A1F17',
      secondaryOpacity: '0.9',
      topperMain: '#381E16',
      topperAccent: '#6B4234',
      topperLeaf: '#C99B49',
      topperGem: '#E8C57B',
      glow: '#D8B9A6',
      finishNote: 'Velvety dark cocoa ganache & gold leaf accents'
    },
    'Pistachio Kulfi': {
      slug: 'pistachio-kulfi',
      body: '#E7EFE0',
      drip: '#F3E5C8',
      piping: '#FAFDF7',
      garnishPrimary: '#5D8043',
      garnishSecondary: '#C8A559',
      secondaryOpacity: '0.9',
      topperMain: '#6A8E4E',
      topperAccent: '#A6C08E',
      topperLeaf: '#4F6F52',
      topperGem: '#E7D5A7',
      glow: '#DCE7D2',
      finishNote: 'Reduced kulfi cream & roasted pistachio crumble'
    },
    'Vanilla Berry Chantilly': {
      slug: 'vanilla-berry-chantilly',
      body: '#FFFBF4',
      drip: '#B83F56',
      piping: '#FFFFFF',
      garnishPrimary: '#3D4E7A',
      garnishSecondary: '#C93D56',
      secondaryOpacity: '0.95',
      topperMain: '#C93D56',
      topperAccent: '#465889',
      topperLeaf: '#5B8052',
      topperGem: '#FFFBF4',
      glow: '#F6DCE2',
      finishNote: 'Vanilla bean Chantilly, berry coulis & fresh berries'
    }
  };

  function getCakeArchitecture(guests) {
    if (guests <= 20) {
      return {
        tiers: 1,
        tierLabel: '1-Tier',
        size: '6" Round Single Tier',
        leadTime: '5–7 days notice recommended',
        note: 'Intimate celebration proportion with delicate buttercream or fondant detailing.'
      };
    }
    if (guests <= 30) {
      return {
        tiers: 1,
        tierLabel: '1-Tier',
        size: '8" Round Single Tier',
        leadTime: '5–7 days notice recommended',
        note: 'Manju’s most-requested family gathering size — generous canvas for custom themes.'
      };
    }
    if (guests <= 45) {
      return {
        tiers: 2,
        tierLabel: '2-Tier',
        size: '8" + 6" Two-Tier Atelier Cake',
        leadTime: '10–14 days notice recommended',
        note: 'Elevated two-tier silhouette ideal for 1st birthdays, baby showers, and milestone dinners.'
      };
    }
    if (guests <= 60) {
      return {
        tiers: 2,
        tierLabel: '2-Tier',
        size: '9" + 6" Two-Tier Statement Cake',
        leadTime: '10–14 days notice recommended',
        note: 'Substantial two-tier centerpiece built to serve Round Rock family celebrations.'
      };
    }
    if (guests <= 80) {
      return {
        tiers: 3,
        tierLabel: '3-Tier',
        size: '10" + 8" + 6" Three-Tier Celebration Cake',
        leadTime: '10–14 days notice recommended',
        note: 'Graceful three-tier patisserie showpiece crafted for landmark birthdays and engagements.'
      };
    }
    return {
      tiers: 3,
      tierLabel: '3-Tier',
      size: '12" + 9" + 6" Three-Tier Grand Celebration',
      leadTime: '10–14 days notice recommended',
      note: 'Grand three-tier patisserie showpiece crafted for weddings, anniversaries, and landmark events.'
    };
  }

  function updateCakeVisualizer(flavorName, arch, isUserChange) {
    const viz = document.getElementById('cake-visualizer');
    if (!viz) return;

    const palette = CAKE_PALETTES[flavorName] || CAKE_PALETTES['Ras Malai'];
    const tiers = arch.tiers || 2;
    const prevFlavor = viz.getAttribute('data-flavor');

    viz.setAttribute('data-tiers', String(tiers));
    viz.setAttribute('data-flavor', palette.slug);

    if (isUserChange && prevFlavor !== palette.slug && !prefersReducedMotion) {
      viz.classList.remove('is-flavor-bloom');
      void viz.offsetWidth;
      viz.classList.add('is-flavor-bloom');
    }

    const tier1 = document.getElementById('cake-tier-1');
    const tier2 = document.getElementById('cake-tier-2');
    const tier3 = document.getElementById('cake-tier-3');

    if (tier1) tier1.classList.toggle('is-active', tiers >= 1);
    if (tier2) tier2.classList.toggle('is-active', tiers >= 2);
    if (tier3) tier3.classList.toggle('is-active', tiers >= 3);

    viz.querySelectorAll('.cake-body').forEach(function (el) {
      el.setAttribute('fill', palette.body);
    });
    viz.querySelectorAll('.cake-drip').forEach(function (el) {
      el.setAttribute('fill', palette.drip);
    });
    viz.querySelectorAll('.cake-piping').forEach(function (el) {
      el.setAttribute('fill', palette.piping);
    });
    viz.querySelectorAll('.cake-garnish-primary').forEach(function (el) {
      el.setAttribute('fill', palette.garnishPrimary);
    });
    viz.querySelectorAll('.cake-garnish-secondary').forEach(function (el) {
      el.setAttribute('fill', palette.garnishSecondary);
      el.setAttribute('opacity', palette.secondaryOpacity);
    });
    viz.querySelectorAll('.cake-topper-main').forEach(function (el) {
      el.setAttribute('fill', palette.topperMain);
    });
    viz.querySelectorAll('.cake-topper-accent').forEach(function (el) {
      el.setAttribute('fill', palette.topperAccent);
    });
    viz.querySelectorAll('.cake-topper-leaf').forEach(function (el) {
      el.setAttribute('fill', palette.topperLeaf);
    });
    viz.querySelectorAll('.cake-topper-gem').forEach(function (el) {
      el.setAttribute('fill', palette.topperGem);
    });
    viz.querySelectorAll('.cake-glow-stop').forEach(function (el) {
      el.setAttribute('stop-color', palette.glow);
    });

    const vizTitle = document.getElementById('viz-title');
    const vizFinish = document.getElementById('viz-finish');
    const cakeSvg = document.getElementById('cake-svg');

    if (vizTitle) vizTitle.textContent = flavorName + ' \u00B7 ' + arch.tierLabel;
    if (vizFinish) vizFinish.textContent = palette.finishNote;
    if (cakeSvg) {
      cakeSvg.setAttribute(
        'aria-label',
        'Live preview of a ' + arch.tierLabel + ' ' + flavorName + ' celebration cake: ' + palette.finishNote
      );
    }
  }

  function initCakeBuilder() {
    const builderRoot = document.getElementById('cake-builder');
    if (!builderRoot) return;

    const dietaryBtns = builderRoot.querySelectorAll('[data-dietary-option]');
    const flavorBtns = builderRoot.querySelectorAll('[data-flavor-option]');
    const occasionBtns = builderRoot.querySelectorAll('[data-occasion-option]');
    const guestSlider = document.getElementById('guest-count-slider');

    const readoutGuests = document.getElementById('readout-guests');
    const readoutSize = document.getElementById('readout-size');

    const specDietary = document.getElementById('spec-dietary');
    const specFlavor = document.getElementById('spec-flavor');
    const specGuests = document.getElementById('spec-guests');
    const specSize = document.getElementById('spec-size');
    const specLead = document.getElementById('spec-lead');
    const specOccasion = document.getElementById('spec-occasion');
    const specNote = document.getElementById('spec-note');

    const state = {
      dietary: '100% Eggless',
      flavor: 'Ras Malai',
      guestCount: 35,
      occasion: '1st Birthday'
    };

    // Check URL query param (?flavor=...)
    const params = new URLSearchParams(window.location.search);
    const requestedFlavor = params.get('flavor');
    if (requestedFlavor) {
      const normalized = requestedFlavor.trim().toLowerCase();
      flavorBtns.forEach(function (btn) {
        const val = (btn.getAttribute('data-flavor-option') || '').toLowerCase();
        if (val === normalized) {
          state.flavor = btn.getAttribute('data-flavor-option');
        }
      });
    }

    function updateSpecText(el, nextText, shouldPulse) {
      if (!el) return;
      const changed = el.textContent !== nextText;
      el.textContent = nextText;
      if (shouldPulse && changed && !prefersReducedMotion) {
        el.classList.remove('is-updated');
        void el.offsetWidth;
        el.classList.add('is-updated');
      }
    }

    let hasInitialized = false;

    function renderState() {
      const arch = getCakeArchitecture(state.guestCount);
      const isUserChange = hasInitialized;

      dietaryBtns.forEach(function (btn) {
        const active = btn.getAttribute('data-dietary-option') === state.dietary;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      flavorBtns.forEach(function (btn) {
        const active = btn.getAttribute('data-flavor-option') === state.flavor;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      occasionBtns.forEach(function (btn) {
        const active = btn.getAttribute('data-occasion-option') === state.occasion;
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      if (guestSlider) {
        guestSlider.value = String(state.guestCount);
      }

      if (readoutGuests) readoutGuests.textContent = state.guestCount + ' guests';
      if (readoutSize) readoutSize.textContent = arch.size;

      updateSpecText(specDietary, state.dietary, isUserChange);
      updateSpecText(specFlavor, state.flavor, isUserChange);
      updateSpecText(specGuests, state.guestCount + ' guests', isUserChange);
      updateSpecText(specSize, arch.size, isUserChange);
      updateSpecText(specLead, arch.leadTime, isUserChange);
      updateSpecText(specOccasion, state.occasion, isUserChange);
      if (specNote) specNote.textContent = arch.note;

      updateCakeVisualizer(state.flavor, arch, isUserChange);
      hasInitialized = true;
    }

    dietaryBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.dietary = btn.getAttribute('data-dietary-option') || '100% Eggless';
        renderState();
      });
    });

    flavorBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.flavor = btn.getAttribute('data-flavor-option') || 'Ras Malai';
        renderState();
      });
    });

    occasionBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.occasion = btn.getAttribute('data-occasion-option') || '1st Birthday';
        renderState();
      });
    });

    if (guestSlider) {
      guestSlider.addEventListener('input', function () {
        const parsed = parseInt(guestSlider.value, 10);
        if (!Number.isNaN(parsed)) {
          state.guestCount = parsed;
          renderState();
        }
      });
    }

    renderState();

    // Wire Custom Cake Inquiry Form
    const form = document.getElementById('cake-inquiry-form');
    const submitBtn = document.getElementById('inquiry-submit-btn');
    const successBox = document.getElementById('inquiry-success');
    const errorBox = document.getElementById('inquiry-error');

    if (!form) return;

    form.addEventListener('submit', async function (event) {
      event.preventDefault();

      if (successBox) successBox.hidden = true;
      if (errorBox) {
        errorBox.hidden = true;
        errorBox.classList.remove('is-shaking');
      }
      form.querySelectorAll('.is-invalid').forEach(function (input) {
        input.classList.remove('is-invalid');
      });

      const arch = getCakeArchitecture(state.guestCount);
      const formData = new FormData(form);

      const payload = {
        name: String(formData.get('name') || '').trim(),
        phone: String(formData.get('phone') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        eventDate: String(formData.get('eventDate') || '').trim(),
        dietary: state.dietary,
        flavor: state.flavor,
        guestCount: state.guestCount,
        recommendedSize: arch.size,
        occasion: state.occasion,
        themeNotes: String(formData.get('themeNotes') || '').trim()
      };

      if (!payload.name || !payload.phone || !payload.eventDate) {
        ['name', 'phone', 'eventDate'].forEach(function (fieldName) {
          if (!payload[fieldName]) {
            const input = form.querySelector('[name="' + fieldName + '"]');
            if (input) input.classList.add('is-invalid');
          }
        });
        if (errorBox) {
          errorBox.textContent = 'Please fill in your name, phone number, and celebration date so Manju can check availability.';
          errorBox.hidden = false;
          if (!prefersReducedMotion) {
            void errorBox.offsetWidth;
            errorBox.classList.add('is-shaking');
          }
        }
        return;
      }

      const originalLabel = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.classList.add('is-loading');
        submitBtn.textContent = 'Sending Cake Inquiry…';
      }

      try {
        const response = await fetch('/api/sites/delish-bakery/inquire', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          throw new Error('Request failed with status ' + response.status);
        }

        if (successBox) {
          const checkSvg =
            '<svg class="form-feedback__check" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">' +
            '<path d="M3.5 9.5L7.2 13.2L14.5 5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
            '</svg>';
          successBox.innerHTML =
            '<div class="form-feedback__head">' + checkSvg + '<strong>Inquiry received for ' + escapeHtml(payload.name) + '.</strong></div>' +
            'Cake Spec: ' + escapeHtml(payload.dietary) + ' · ' + escapeHtml(payload.flavor) + ' · ' +
            escapeHtml(payload.recommendedSize) + ' (' + payload.guestCount + ' guests) for ' +
            escapeHtml(payload.occasion) + ' on ' + escapeHtml(payload.eventDate) + '.<br>' +
            'Manju will follow up to confirm design details and pickup timing in Round Rock. Need to share inspiration photos right away? Call or text <a href="tel:+15613447312" style="text-decoration:underline;font-weight:600;">(561) 344-7312</a>.';
          successBox.hidden = false;
          successBox.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
        }

        form.reset();
      } catch (err) {
        if (errorBox) {
          errorBox.innerHTML =
            'We could not submit your inquiry online right now. Please call or text Manju directly at <a href="tel:+15613447312" style="text-decoration:underline;font-weight:600;">(561) 344-7312</a> with your ' +
            escapeHtml(payload.dietary) + ' ' + escapeHtml(payload.flavor) + ' cake details for ' + escapeHtml(payload.eventDate) + '.';
          errorBox.hidden = false;
          if (!prefersReducedMotion) {
            void errorBox.offsetWidth;
            errorBox.classList.add('is-shaking');
          }
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.classList.remove('is-loading');
          submitBtn.textContent = originalLabel || 'Send Custom Cake Inquiry';
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Accessible FAQ Accordion (visit.html)
     ------------------------------------------------------------------------ */
  function initFaqAccordion() {
    const triggers = document.querySelectorAll('[data-faq-trigger]');
    if (!triggers.length) return;

    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;

        trigger.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
        if (panel) {
          panel.setAttribute('data-open', isExpanded ? 'false' : 'true');
        }
      });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  document.addEventListener('DOMContentLoaded', function () {
    initScrollReveals();
    initMobileNav();
    initFlavorFilter();
    initCakeBuilder();
    initFaqAccordion();
  });
})();
