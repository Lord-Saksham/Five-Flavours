/**
 * Five Flavours Cafe — Interactive Vanilla JavaScript
 * Handles mobile navigation, scroll reveals, menu category filters,
 * gallery filtering & lightbox preview, map/poster switch, live IST hours,
 * smooth anchor navigation, and copy address.
 */

import {
  matchesCategory,
  normalizeAddressText,
  getCafeOpenStatus,
} from './cafe-utils.js';

(function () {
  'use strict';

  // Enable progressive enhancement animations only when JS runs
  document.documentElement.classList.add('js-ready');

  /* ------------------------------------------------------------------------
     1. Mobile Hamburger Menu
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function setDrawerOpen(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
    mobileDrawer.hidden = !isOpen;
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!expanded);
    });

    const mobileLinks = mobileDrawer.querySelectorAll('a');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1060) {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Smooth Anchor Navigation with Sticky Header Offset
     ------------------------------------------------------------------------ */
  const header = document.getElementById('top');
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(function (anchor) {
    anchor.addEventListener('click', function (event) {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const targetTop =
        targetEl.getBoundingClientRect().top + window.scrollY - headerHeight;

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  });

  /* ------------------------------------------------------------------------
     3. Scroll-Triggered Reveals (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ------------------------------------------------------------------------
     4. Active Nav Link Highlighting on Scroll
     ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const observedSections = document.querySelectorAll('main section[id]');

  if (
    'IntersectionObserver' in window &&
    navLinks.length > 0 &&
    observedSections.length > 0
  ) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            const matches = link.getAttribute('href') === '#' + id;
            link.classList.toggle('is-active', matches);
          });
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
      }
    );

    observedSections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }

  /* ------------------------------------------------------------------------
     5. Menu Category Filter Tabs (Home & Full Menu Page)
     ------------------------------------------------------------------------ */
  const filterTabs = document.querySelectorAll('[data-filter]');
  const filterItems = document.querySelectorAll('[data-category]');

  if (filterTabs.length > 0 && filterItems.length > 0) {
    filterTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const selected = tab.getAttribute('data-filter') || 'all';

        filterTabs.forEach(function (btn) {
          const isCurrent = btn === tab;
          btn.classList.toggle('is-active', isCurrent);
          btn.setAttribute('aria-selected', String(isCurrent));
        });

        filterItems.forEach(function (item) {
          const category = item.getAttribute('data-category') || '';
          const shouldShow = matchesCategory(category, selected);
          item.hidden = !shouldShow;
          if (shouldShow) {
            item.classList.add('is-visible');
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     5b. Gallery Media Filter Tabs (All / Café & Food / Jaipur Art)
     ------------------------------------------------------------------------ */
  const galleryFilterTabs = document.querySelectorAll('[data-gallery-filter]');
  const galleryFrames = document.querySelectorAll('.gallery-frame[data-kind]');

  if (galleryFilterTabs.length > 0 && galleryFrames.length > 0) {
    galleryFilterTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const selected = tab.getAttribute('data-gallery-filter') || 'all';

        galleryFilterTabs.forEach(function (btn) {
          const isCurrent = btn === tab;
          btn.classList.toggle('is-active', isCurrent);
          btn.setAttribute('aria-selected', String(isCurrent));
        });

        galleryFrames.forEach(function (frame) {
          const kind = frame.getAttribute('data-kind') || '';
          const shouldShow = matchesCategory(kind, selected);
          frame.hidden = !shouldShow;
          if (shouldShow) {
            frame.classList.add('is-visible');
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Gallery Lightbox Preview Modal
     ------------------------------------------------------------------------ */
  const galleryTriggers = document.querySelectorAll('.gallery-trigger');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  let lastFocusedTrigger = null;

  function openLightbox(trigger) {
    if (!lightboxModal || !lightboxImg || !lightboxTitle || !lightboxCaption) {
      return;
    }
    const figure = trigger.closest('.gallery-frame');
    const imgEl = trigger.querySelector('img');
    if (!figure || !imgEl) return;

    lastFocusedTrigger = trigger;
    lightboxImg.src = imgEl.getAttribute('src') || '';
    lightboxImg.alt = imgEl.getAttribute('alt') || '';
    lightboxTitle.textContent = figure.getAttribute('data-title') || '';
    lightboxCaption.textContent = figure.getAttribute('data-caption') || '';

    lightboxModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lightboxClose) {
      lightboxClose.focus();
    }
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.hidden = true;
    if (lightboxImg) {
      lightboxImg.src =
        'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
      lightboxImg.alt = '';
    }
    document.body.style.overflow = '';
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  galleryTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      openLightbox(trigger);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', function (event) {
      if (event.target === lightboxModal) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (lightboxModal && !lightboxModal.hidden) {
      closeLightbox();
    } else if (menuToggle && menuToggle.getAttribute('aria-expanded') === 'true') {
      setDrawerOpen(false);
      menuToggle.focus();
    }
  });

  /* ------------------------------------------------------------------------
     7. Visit Section: Interactive Map / Jaipur Poster View Switch & Live Hours
     ------------------------------------------------------------------------ */
  const posterTabs = document.querySelectorAll('[data-visit-view]');
  const mapView = document.getElementById('visitMapView');
  const artView = document.getElementById('visitArtView');

  if (posterTabs.length > 0 && mapView && artView) {
    posterTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const view = tab.getAttribute('data-visit-view');
        posterTabs.forEach(function (btn) {
          const active = btn === tab;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', String(active));
        });
        mapView.hidden = view !== 'map';
        artView.hidden = view !== 'art';
      });
    });
  }

  const hoursBadge = document.getElementById('hoursStatusBadge');
  if (hoursBadge) {
    const status = getCafeOpenStatus();
    hoursBadge.textContent = status.label;
  }

  /* ------------------------------------------------------------------------
     8. Copy Address Utility Button
     ------------------------------------------------------------------------ */
  const copyAddressBtn = document.getElementById('copyAddressBtn');
  const cafeAddressEl = document.getElementById('cafeAddress');
  const copyFeedbackEl = document.getElementById('copyFeedback');

  if (copyAddressBtn && cafeAddressEl && copyFeedbackEl) {
    copyAddressBtn.addEventListener('click', function () {
      const addressText = normalizeAddressText(cafeAddressEl.textContent || '');
      if (!addressText) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(addressText)
          .then(function () {
            copyFeedbackEl.textContent = 'Address copied to clipboard.';
          })
          .catch(function () {
            copyFeedbackEl.textContent = 'Address ready: ' + addressText;
          });
      } else {
        copyFeedbackEl.textContent = 'Address: ' + addressText;
      }
    });
  }
})();
