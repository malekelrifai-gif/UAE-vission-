/* ============================================================
   NeuroCity 2050 — Scroll JS
   IntersectionObserver scroll-reveal, parallax hero,
   counter animations, progress bars & energy rings
   ============================================================ */

(function () {
  'use strict';

  /* ── Scroll-Reveal Observer ──────────────────────────────── */
  function initScrollReveal() {
    if (!('IntersectionObserver' in window)) {
      // Fallback: show all immediately
      document.querySelectorAll(
        '.reveal, .reveal-left, .reveal-right, .reveal-scale'
      ).forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    var options = {
      threshold: 0.12,
      rootMargin: '0px 0px -48px 0px'
    };

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, options);

    document.querySelectorAll(
      '.reveal, .reveal-left, .reveal-right, .reveal-scale'
    ).forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ── Parallax Hero ───────────────────────────────────────── */
  function initParallax() {
    var heroBg = document.querySelector('.hero-bg');
    if (!heroBg) return;

    heroBg.style.willChange = 'transform';

    var ticking = false;

    function updateParallax() {
      var scrolled = window.scrollY;
      heroBg.style.transform = 'translateY(' + (scrolled * 0.38) + 'px)';
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
  }

  /* ── Counter Animation ───────────────────────────────────── */
  function animateCounter(el) {
    var raw = el.dataset.target || '0';
    // Extract numeric part and suffix (e.g. "500K+" → 500, "K+")
    var match = raw.match(/^([\d.]+)(.*)$/);
    if (!match) return;

    var targetNum = parseFloat(match[1]);
    var suffix = match[2] || '';
    var isFloat = raw.indexOf('.') !== -1;
    var duration = 1600;
    var startTime = null;

    function easeOutQuart(t) {
      return 1 - Math.pow(1 - t, 4);
    }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var elapsed = timestamp - startTime;
      var progress = Math.min(elapsed / duration, 1);
      var eased = easeOutQuart(progress);
      var current = targetNum * eased;

      el.textContent = (isFloat
        ? current.toFixed(1)
        : Math.floor(current).toString()
      ) + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = (isFloat
          ? targetNum.toFixed(1)
          : targetNum.toString()
        ) + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  function initCounters() {
    if (!('IntersectionObserver' in window)) return;

    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number[data-target]').forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  /* ── Progress Bar Animation ──────────────────────────────── */
  function initProgressBars() {
    if (!('IntersectionObserver' in window)) return;

    var progressObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var targetWidth = el.dataset.width || '0';
          // Set CSS custom property and add visible class
          el.style.setProperty('--target-width', targetWidth + '%');
          el.classList.add('visible');
          progressObserver.unobserve(el);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.progress-fill[data-width]').forEach(function (el) {
      progressObserver.observe(el);
    });

    // Chart bars (workforce page)
    var chartObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var targetWidth = el.dataset.width || '0';
          el.style.setProperty('--target-width', targetWidth + '%');
          el.classList.add('visible');
          chartObserver.unobserve(el);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.chart-bar-fill[data-width]').forEach(function (el) {
      chartObserver.observe(el);
    });
  }

  /* ── Energy Ring Animation (SVG stroke-dashoffset) ──────── */
  function initEnergyRings() {
    if (!('IntersectionObserver' in window)) return;

    var ringObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var percent = parseFloat(el.dataset.percent || '0');
          var r = parseFloat(el.getAttribute('r') || '45');
          var circumference = 2 * Math.PI * r;
          var offset = circumference * (1 - percent / 100);

          el.style.strokeDasharray = circumference;
          el.style.strokeDashoffset = circumference; // start full offset

          // Trigger animation after a brief delay
          setTimeout(function () {
            el.style.transition = 'stroke-dashoffset 1.6s cubic-bezier(0.4, 0, 0.2, 1)';
            el.style.strokeDashoffset = offset;
          }, 100);

          ringObserver.unobserve(el);
        }
      });
    }, { threshold: 0.4 });

    document.querySelectorAll('.ring-progress[data-percent]').forEach(function (el) {
      var r = parseFloat(el.getAttribute('r') || '45');
      var circumference = 2 * Math.PI * r;
      el.style.strokeDasharray = circumference;
      el.style.strokeDashoffset = circumference;
      ringObserver.observe(el);
    });
  }

  /* ── Sticky Section Labels (optional enhancement) ──────── */
  function initSectionHighlight() {
    var sections = document.querySelectorAll('section[id]');
    if (sections.length === 0) return;

    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Could be used to update breadcrumbs or a floating indicator
          // Currently a no-op placeholder
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });

    sections.forEach(function (s) { sectionObserver.observe(s); });
  }

  /* ── Comparison Bars (sustainability page) ──────────────── */
  function initComparisonBars() {
    if (!('IntersectionObserver' in window)) return;

    var compObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          compObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.comparison').forEach(function (el) {
      compObs.observe(el);
    });
  }

  /* ── Init All ────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    initScrollReveal();
    initParallax();
    initCounters();
    initProgressBars();
    initEnergyRings();
    initComparisonBars();
    initSectionHighlight();
  });

})();
