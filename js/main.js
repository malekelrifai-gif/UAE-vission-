/* ============================================================
   NeuroCity 2050 — Main JS
   Loading screen, page fade-in, nav active state,
   hamburger toggle, nav scroll state
   ============================================================ */

(function () {
  'use strict';

  /* ── Page Fade-In ─────────────────────────────────────────── */
  // Add loading class immediately (before paint)
  document.documentElement.classList.add('js-loaded');
  document.body.classList.add('page-loading');

  document.addEventListener('DOMContentLoaded', function () {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        document.body.classList.remove('page-loading');
        document.body.classList.add('page-ready');
      });
    });
  });

  /* ── Loading Screen ───────────────────────────────────────── */
  var VISITED_KEY = 'nc2050_visited';

  function initLoadingScreen() {
    var screen = document.getElementById('loading-screen');
    if (!screen) return;

    var alreadyVisited = sessionStorage.getItem(VISITED_KEY);

    if (alreadyVisited) {
      // Skip animation on repeat visits within session
      screen.style.display = 'none';
      return;
    }

    // First visit — show loading screen, hide on window load
    window.addEventListener('load', function () {
      sessionStorage.setItem(VISITED_KEY, '1');
      screen.classList.add('hidden');
      setTimeout(function () {
        if (screen.parentNode) screen.parentNode.removeChild(screen);
      }, 700);
    });

    // Fallback: hide after 3 seconds even if load event is slow
    setTimeout(function () {
      if (!screen.classList.contains('hidden')) {
        screen.classList.add('hidden');
        setTimeout(function () {
          if (screen.parentNode) screen.parentNode.removeChild(screen);
        }, 700);
      }
    }, 3000);
  }

  /* ── Active Nav Link ──────────────────────────────────────── */
  function initActiveNavLink() {
    var pathname = window.location.pathname;
    var currentFile = pathname.split('/').pop() || 'index.html';
    if (currentFile === '') currentFile = 'index.html';

    // Handle both desktop and mobile nav links
    var allNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

    allNavLinks.forEach(function (link) {
      var href = link.getAttribute('href') || '';
      var linkFile = href.split('/').pop();

      if (
        linkFile === currentFile ||
        (currentFile === 'index.html' && (href === './' || href === '/' || linkFile === 'index.html'))
      ) {
        link.classList.add('active');
      }
    });
  }

  /* ── Hamburger Toggle ────────────────────────────────────── */
  function initHamburger() {
    var btn = document.getElementById('hamburger-btn');
    var menu = document.getElementById('mobile-menu');
    var nav = document.getElementById('main-nav');

    if (!btn || !menu) return;

    function openMenu() {
      btn.classList.add('open');
      menu.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      btn.classList.remove('open');
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    function toggleMenu() {
      if (menu.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleMenu();
    });

    // Close on mobile nav link click
    var mobileLinks = menu.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (
        menu.classList.contains('open') &&
        !nav.contains(e.target) &&
        !menu.contains(e.target)
      ) {
        closeMenu();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  /* ── Nav Scroll Effect ───────────────────────────────────── */
  function initNavScrollEffect() {
    var nav = document.getElementById('main-nav');
    if (!nav) return;

    function onScroll() {
      if (window.scrollY > 20) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load
  }

  /* ── Link Transition (outgoing page fade) ────────────────── */
  function initLinkTransitions() {
    var links = document.querySelectorAll('a[href]');

    links.forEach(function (link) {
      var href = link.getAttribute('href');

      // Only internal .html links, not anchors or external
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('http') ||
        href.startsWith('mailto') ||
        href.startsWith('tel') ||
        link.hasAttribute('target')
      ) {
        return;
      }

      link.addEventListener('click', function (e) {
        var destination = link.href;

        // Don't transition to same page
        if (destination === window.location.href) return;

        e.preventDefault();
        document.body.classList.remove('page-ready');
        document.body.classList.add('page-loading');

        setTimeout(function () {
          window.location.href = destination;
        }, 280);
      });
    });
  }

  /* ── Init ────────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    initLoadingScreen();
    initActiveNavLink();
    initHamburger();
    initNavScrollEffect();
    initLinkTransitions();
  });

})();
