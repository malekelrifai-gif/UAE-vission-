/* ============================================================
   NeuroCity 2050 — City Map JS
   SVG zone tooltips, hover highlights, zone detail panel
   ============================================================ */

(function () {
  'use strict';

  /* ── Zone Data ───────────────────────────────────────────── */
  var zones = {
    'zone-ai-labs': {
      name: 'AI Research Labs',
      icon: '<svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
      color: '#7b2fff',
      description: 'The innovation core of NeuroCity. Home to quantum computing facilities, machine learning research centers, and advanced robotics testing grounds. Over 200 startups and research institutions collaborate here.',
      stats: [
        { label: 'Research Centers', value: '48' },
        { label: 'AI Startups', value: '200+' },
        { label: 'Patents Filed/Year', value: '1,200' }
      ]
    },
    'zone-smart-homes': {
      name: 'Smart Residential District',
      icon: '<svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
      color: '#00d4ff',
      description: 'Fully integrated smart homes featuring AI-powered energy management, autonomous security systems, and personalized climate control. Each home connects to the city\'s central AI grid.',
      stats: [
        { label: 'Residential Units', value: '85,000' },
        { label: 'Energy Saving', value: '70%' },
        { label: 'Residents', value: '250K' }
      ]
    },
    'zone-green-energy': {
      name: 'Green Energy Hub',
      icon: '<svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
      color: '#00ff88',
      description: 'A massive solar array combined with wind turbines and green hydrogen production facilities powers the entire city with 100% renewable energy. Excess energy is stored in advanced battery systems.',
      stats: [
        { label: 'Solar Capacity', value: '15 GW' },
        { label: 'Wind Turbines', value: '320' },
        { label: 'Carbon Offset', value: '12M tonnes' }
      ]
    },
    'zone-transport': {
      name: 'Autonomous Transport Hub',
      icon: '<svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
      color: '#0066ff',
      description: 'The nerve center of NeuroCity\'s mobility network. Hyperloop terminals, autonomous vehicle dispatch, drone delivery coordination, and electric bus depots converge in this zero-emission transport nexus.',
      stats: [
        { label: 'Daily Trips', value: '2.4M' },
        { label: 'Emission Reduction', value: '95%' },
        { label: 'Avg. Commute', value: '< 12 min' }
      ]
    },
    'zone-commerce': {
      name: 'Innovation Commerce Zone',
      icon: '<svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
      color: '#ff6b35',
      description: 'A thriving economic district housing global tech corporations, UAE-founded unicorns, innovation accelerators, and digital financial services. Fully cashless with biometric payment systems.',
      stats: [
        { label: 'Businesses', value: '12,000+' },
        { label: 'GDP Contribution', value: 'AED 180B' },
        { label: 'Jobs Created', value: '400K' }
      ]
    },
    'zone-education': {
      name: 'Knowledge & Education Campus',
      icon: '<svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
      color: '#00d4ff',
      description: 'World-class AI universities, vocational training centers, research institutes, and lifelong learning hubs aligned with UAE Vision 2031. All programs integrate hands-on technology and Emiratisation principles.',
      stats: [
        { label: 'Universities', value: '8' },
        { label: 'Students', value: '60,000' },
        { label: 'MOHRE Certified Programs', value: '120+' }
      ]
    },
    'zone-healthcare': {
      name: 'Smart Healthcare District',
      icon: '<svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="10" y1="11" x2="14" y2="11"/></svg>',
      color: '#ff2d9b',
      description: 'AI-assisted diagnostics, robotic surgery suites, personalized genomics clinics, and real-time health monitoring through wearables and smart home sensors. Predictive healthcare prevents illness before it occurs.',
      stats: [
        { label: 'Hospitals & Clinics', value: '24' },
        { label: 'AI Diagnostics Accuracy', value: '98.5%' },
        { label: 'Response Time', value: '< 4 min' }
      ]
    },
    'zone-park': {
      name: 'Bio-Integrated Green Spaces',
      icon: '<svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 22C2 22 8 16 12 12C16 8 22 4 22 2C22 2 14 2 10 6C6 10 2 16 2 22Z"/></svg>',
      color: '#39d353',
      description: 'Lush urban parks, vertical gardens, and biodiversity corridors woven throughout the city. Smart irrigation, native plant ecosystems, and air-purification groves maintain natural balance in the urban environment.',
      stats: [
        { label: 'Green Coverage', value: '35%' },
        { label: 'Tree Species', value: '180+' },
        { label: 'Air Quality Index', value: 'Excellent' }
      ]
    }
  };

  /* ── Tooltip ─────────────────────────────────────────────── */
  var tooltip = null;

  function createTooltip() {
    tooltip = document.createElement('div');
    tooltip.id = 'map-tooltip';
    tooltip.setAttribute('aria-hidden', 'true');
    document.body.appendChild(tooltip);
  }

  function showTooltip(e, data) {
    if (!tooltip) return;
    tooltip.innerHTML =
      '<div class="tooltip-icon">' + data.icon + '</div>' +
      '<div class="tooltip-name">' + data.name + '</div>' +
      '<div class="tooltip-hint">Click for details</div>';
    tooltip.classList.add('visible');
    moveTooltip(e);
  }

  function moveTooltip(e) {
    if (!tooltip || !tooltip.classList.contains('visible')) return;

    var x = e.clientX + 18;
    var y = e.clientY + 18;
    var tw = tooltip.offsetWidth || 180;
    var th = tooltip.offsetHeight || 70;

    // Clamp to viewport
    if (x + tw > window.innerWidth - 10)  x = e.clientX - tw - 18;
    if (y + th > window.innerHeight - 10) y = e.clientY - th - 18;
    if (x < 10) x = 10;
    if (y < 10) y = 10;

    tooltip.style.left = x + 'px';
    tooltip.style.top  = y + 'px';
  }

  function hideTooltip() {
    if (!tooltip) return;
    tooltip.classList.remove('visible');
  }

  /* ── Zone Detail Panel ───────────────────────────────────── */
  var panel = null;
  var overlay = null;

  function createPanel() {
    // Panel
    panel = document.createElement('aside');
    panel.id = 'zone-panel';
    panel.setAttribute('aria-label', 'Zone detail panel');
    panel.setAttribute('role', 'dialog');
    panel.innerHTML =
      '<div class="zone-panel-accent" id="zone-panel-accent"></div>' +
      '<div class="zone-panel-body">' +
        '<button class="zone-panel-close" id="zone-panel-close" aria-label="Close panel">✕</button>' +
        '<div id="zone-panel-content"></div>' +
      '</div>';
    document.body.appendChild(panel);

    // Overlay (mobile fullscreen backdrop)
    overlay = document.createElement('div');
    overlay.id = 'zone-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    document.body.appendChild(overlay);

    // Close button
    document.getElementById('zone-panel-close').addEventListener('click', closePanel);
    overlay.addEventListener('click', closePanel);

    // Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closePanel();
    });
  }

  function openPanel(data) {
    if (!panel) return;

    // Set accent color
    var accent = document.getElementById('zone-panel-accent');
    if (accent) accent.style.background = data.color;

    // Build content
    var statsHTML = data.stats.map(function (s) {
      return (
        '<div class="panel-stat">' +
          '<div class="panel-stat-value">' + s.value + '</div>' +
          '<div class="panel-stat-label">' + s.label + '</div>' +
        '</div>'
      );
    }).join('');

    var content = document.getElementById('zone-panel-content');
    if (content) {
      content.innerHTML =
        '<div class="panel-icon" style="color:' + data.color + '">' + data.icon + '</div>' +
        '<h2 class="panel-name">' + data.name + '</h2>' +
        '<p class="panel-description">' + data.description + '</p>' +
        '<div class="panel-stats">' + statsHTML + '</div>';
    }

    panel.classList.add('open');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    hideTooltip();
  }

  function closePanel() {
    if (!panel) return;
    panel.classList.remove('open');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  /* ── Bind Zone Events ────────────────────────────────────── */
  function bindZones() {
    Object.keys(zones).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;

      var data = zones[id];

      el.addEventListener('mouseenter', function (e) {
        showTooltip(e, data);
        // Highlight color
        var paths = el.querySelectorAll('rect, path, polygon, circle');
        paths.forEach(function (p) {
          p.style.filter = 'brightness(1.6) drop-shadow(0 0 10px ' + data.color + ')';
        });
      });

      el.addEventListener('mousemove', moveTooltip);

      el.addEventListener('mouseleave', function () {
        hideTooltip();
        var paths = el.querySelectorAll('rect, path, polygon, circle');
        paths.forEach(function (p) {
          p.style.filter = '';
        });
      });

      el.addEventListener('click', function () {
        openPanel(data);
      });

      // Touch support
      el.addEventListener('touchend', function (e) {
        e.preventDefault();
        openPanel(data);
      });

      // Keyboard support
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', data.name + ' — click for details');
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openPanel(data);
        }
      });
    });
  }

  /* ── Map Legend Click (highlight zone) ───────────────────── */
  function initLegendClicks() {
    var legendItems = document.querySelectorAll('.legend-item[data-zone]');
    legendItems.forEach(function (item) {
      item.addEventListener('click', function () {
        var zoneId = item.dataset.zone;
        var zoneEl = document.getElementById(zoneId);
        if (zoneEl && zones[zoneId]) {
          openPanel(zones[zoneId]);
          // Scroll map into view
          var mapWrapper = document.querySelector('.map-wrapper');
          if (mapWrapper) {
            mapWrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
      });
      item.style.cursor = 'pointer';
    });
  }

  /* ── Init ────────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    var cityMap = document.getElementById('city-map');
    if (!cityMap) return; // Only run on city-layout page

    createTooltip();
    createPanel();
    bindZones();
    initLegendClicks();
  });

})();
