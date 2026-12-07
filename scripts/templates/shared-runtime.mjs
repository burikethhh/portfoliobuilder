import {
  DEFAULT_PORTRAIT_SVG,
  DEFAULT_ABOUT_PHOTO_SVG,
  CASE_STUDY_COVERS
} from '../../src/shared/defaultMedia.js';

export const STUDIO_BASE_CSS = `
<style id="portfolio-paid-polish">
.builder-hidden { display: none !important; }
html { scroll-behavior: smooth; }
img { max-width: 100%; }

:root {
  --photo-pos-x: 50%;
  --photo-pos-y: 20%;
  --photo-zoom: 1;
  --photo-filter: none;
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 1rem;
  --space-4: 1.5rem;
  --space-5: 3rem;
  --type-scale: 1;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --focus-ring: 0 0 0 3px rgba(56, 189, 248, 0.45);
}

.kpb-portrait-wrap {
  overflow: hidden;
  position: relative;
}

.kpb-portrait-img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: var(--photo-pos-x, 50%) var(--photo-pos-y, 20%);
  transform: scale(var(--photo-zoom, 1));
  filter: var(--photo-filter, none);
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), filter 0.3s ease;
}

body.photo-shape-portrait .kpb-portrait-wrap { aspect-ratio: 3 / 4 !important; border-radius: var(--border-radius, 14px) !important; }
body.photo-shape-editorial .kpb-portrait-wrap { aspect-ratio: 4 / 5 !important; border-radius: var(--border-radius, 16px) !important; }
body.photo-shape-square .kpb-portrait-wrap { aspect-ratio: 1 / 1 !important; border-radius: var(--border-radius, 16px) !important; }
body.photo-shape-circle .kpb-portrait-wrap { aspect-ratio: 1 / 1 !important; border-radius: 50% !important; }
body.photo-shape-arch .kpb-portrait-wrap { aspect-ratio: 3 / 4 !important; border-radius: 999px 999px 18px 18px !important; }

.kpb-project-media {
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  background: rgba(128, 128, 128, 0.08);
}

.kpb-project-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.kpb-project-card:hover .kpb-project-cover {
  transform: scale(1.04);
}

/* Case Study Lightbox */
.kpb-lightbox {
  position: fixed;
  inset: 0;
  z-index: 9500;
  background: rgba(8, 10, 15, 0.84);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.kpb-lightbox.open {
  display: flex;
}

.kpb-lightbox-card {
  width: 100%;
  max-width: 820px;
  max-height: 90vh;
  overflow-y: auto;
  background: #141722;
  color: #f4f4f6;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 18px;
  box-shadow: 0 32px 90px rgba(0, 0, 0, 0.65);
}

.kpb-lightbox-media {
  position: relative;
  aspect-ratio: 16 / 9;
  background: #0d1018;
  overflow: hidden;
}

.kpb-lightbox-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.kpb-lightbox-close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 38px;
  height: 38px;
  border-radius: 999px;
  background: rgba(12, 14, 20, 0.82);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.25);
  font-size: 1.1rem;
  cursor: pointer;
  display: grid;
  place-items: center;
}

.kpb-lightbox-body {
  padding: 26px;
}

.kpb-lightbox-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 0.82rem;
  color: #9ca3b8;
  margin-bottom: 10px;
}

.kpb-lightbox-title {
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 800;
  margin-bottom: 10px;
}

.kpb-lightbox-desc {
  color: #cbd5e1;
  line-height: 1.7;
  margin-bottom: 16px;
}

.kpb-lightbox-outcome {
  padding: 12px 16px;
  border-radius: 10px;
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.3);
  color: #6ee7b7;
  font-size: 0.92rem;
  margin-bottom: 16px;
}

.kpb-lightbox-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.kpb-lightbox-tags span {
  font-size: 0.78rem;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: #e2e8f0;
}

.kpb-lightbox-links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.kpb-lightbox-links a {
  padding: 10px 18px;
  border-radius: 10px;
  font-weight: 700;
  font-size: 0.88rem;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.kpb-lightbox-links a.primary {
  background: var(--primary, #6366f1);
  color: #ffffff;
}

.kpb-lightbox-links a.secondary {
  border: 1px solid rgba(255, 255, 255, 0.22);
  color: #f8fafc;
}

/* Custom Injected Sections */
[data-custom-section="true"] {
  padding: 4.5rem 24px;
}
[data-custom-section="true"] .kpb-custom-inner {
  max-width: 1140px;
  margin: 0 auto;
}
[data-custom-section="true"] .kpb-custom-card {
  padding: 2rem;
  border-radius: var(--border-radius, 16px);
  border: 1px solid rgba(128, 128, 128, 0.22);
  background: rgba(128, 128, 128, 0.06);
  display: grid;
  gap: 1.5rem;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

@media print {
  nav, .menu-toggle, .nav-overlay, .kpb-lightbox, .kpb-photo-edit-btn, .kpb-sec-pill {
    display: none !important;
  }
  body { background: #ffffff !important; color: #111827 !important; }
  section { break-inside: avoid; page-break-inside: avoid; }
}

/* Tech Stack Strip & Designer Grid */
.kpb-tech-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 1.25rem;
}
.kpb-hero-tech-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 11px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 700;
  border: 1px solid rgba(128, 128, 128, 0.25);
  background: rgba(128, 128, 128, 0.08);
  color: inherit;
  backdrop-filter: blur(8px);
}
.kpb-hero-tech-pill i {
  color: var(--tech-color, var(--primary, #6366f1));
}

.kpb-tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
  gap: 12px;
}
.kpb-tech-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 15px;
  border-radius: var(--border-radius, 12px);
  border: 1px solid rgba(128, 128, 128, 0.2);
  background: rgba(128, 128, 128, 0.06);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}
.kpb-tech-item:hover {
  transform: translateY(-2px);
  border-color: var(--tech-color, var(--primary, #6366f1));
}
.kpb-tech-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  font-size: 1.15rem;
  flex-shrink: 0;
  background: rgba(128, 128, 128, 0.12);
  color: var(--tech-color, var(--primary, #6366f1));
}
.kpb-tech-meta {
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.kpb-tech-name {
  font-weight: 700;
  font-size: 0.92rem;
  line-height: 1.25;
}
.kpb-tech-lvl {
  font-size: 0.73rem;
  opacity: 0.7;
}

.kpb-tech-style-cards3d .kpb-tech-item {
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.16);
}
.kpb-tech-style-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.kpb-tech-style-pills .kpb-tech-item {
  border-radius: 999px;
  padding: 8px 16px;
}
.kpb-tech-style-pills .kpb-tech-icon {
  width: 26px;
  height: 26px;
  font-size: 0.95rem;
}
.kpb-tech-style-brutalist .kpb-tech-item {
  border-radius: 0 !important;
  border: 2px solid currentColor !important;
  box-shadow: 4px 4px 0 currentColor;
}
.kpb-tech-style-minimal .kpb-tech-item {
  border-radius: 0;
  border: none;
  border-bottom: 1px solid rgba(128, 128, 128, 0.25);
  background: transparent;
  padding: 10px 4px;
}
.kpb-tech-style-terminal .kpb-tech-item {
  font-family: 'JetBrains Mono', 'Space Mono', monospace;
  background: rgba(15, 23, 42, 0.72);
  color: #e2e8f0;
  border: 1px solid rgba(56, 189, 248, 0.35);
}
.kpb-tech-style-terminal .kpb-tech-name::before {
  content: '$ ';
  color: var(--tech-color, #22d3ee);
}
.kpb-tech-style-marquee-wrap {
  overflow: hidden;
  width: 100%;
  mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
}
.kpb-tech-style-marquee {
  display: flex;
  gap: 12px;
  width: max-content;
  animation: kpbTechMarquee 26s linear infinite;
}
.kpb-tech-style-marquee .kpb-tech-item {
  flex-shrink: 0;
  min-width: 175px;
}
@keyframes kpbTechMarquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.kpb-tech-color-accent .kpb-tech-icon,
.kpb-tech-color-accent .kpb-hero-tech-pill i {
  color: var(--primary, #6366f1) !important;
}
.kpb-tech-color-mono .kpb-tech-icon,
.kpb-tech-color-mono .kpb-hero-tech-pill i {
  color: currentColor !important;
}

/* 3D Perspective Stage & Interactive Hover Physics */
.kpb-3d-stage {
  perspective: 1100px;
}
[data-tilt-3d],
body.kpb-hover-tilt3d .kpb-project-card,
body.kpb-hover-tilt3d .kpb-tech-item,
body.kpb-hover-tilt3d .kpb-service-card {
  transform-style: preserve-3d;
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
  will-change: transform;
}
body.kpb-hover-glow .kpb-project-card:hover,
body.kpb-hover-glow .kpb-service-card:hover {
  box-shadow: 0 0 36px color-mix(in srgb, var(--primary, #6366f1) 38%, transparent);
  transform: translateY(-3px);
}
body.kpb-hover-scale .kpb-project-card:hover,
body.kpb-hover-scale .kpb-service-card:hover {
  transform: scale(1.028);
}
body.kpb-hover-none .kpb-project-card:hover,
body.kpb-hover-none .kpb-service-card:hover {
  transform: none !important;
}

@keyframes kpbSpin3d {
  0% { transform: rotateX(-16deg) rotateY(0deg); }
  100% { transform: rotateX(-16deg) rotateY(360deg); }
}

/* Custom Section Layout Variants */
[data-custom-section="true"] .kpb-custom-layout-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: center;
}
[data-custom-section="true"] .kpb-custom-layout-columns {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
}
[data-custom-section="true"] .kpb-custom-layout-banner {
  text-align: center;
  padding: 3rem 2rem;
  border-radius: var(--border-radius, 18px);
  background: linear-gradient(135deg, var(--primary, #6366f1), var(--secondary, #06b6d4));
  color: #ffffff;
}
@media (max-width: 780px) {
  [data-custom-section="true"] .kpb-custom-layout-split {
    grid-template-columns: 1fr;
  }
}

/* Accessibility skip link & focus ring */
.kpb-skip-link {
  position: fixed;
  top: -120px;
  left: 14px;
  z-index: 12000;
  padding: 10px 16px;
  border-radius: 10px;
  background: var(--primary, #6366f1);
  color: #ffffff;
  font-weight: 700;
  font-size: 0.85rem;
  text-decoration: none;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.35);
  transition: top 0.16s var(--ease-out, ease);
}
.kpb-skip-link:focus {
  top: 14px;
  outline: none;
  box-shadow: var(--focus-ring);
}
:where(a, button, input, textarea, select, [tabindex]):focus-visible {
  outline: 2px solid var(--primary, #38bdf8);
  outline-offset: 2px;
}

/* Scroll reveal runtime (paused inside Studio edit mode or reduced motion) */
[data-reveal] {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.6s var(--ease-out, ease), transform 0.6s var(--ease-out, ease);
}
[data-reveal].revealed,
body[data-kpb-edit-mode="true"] [data-reveal] {
  opacity: 1 !important;
  transform: none !important;
}
@media (prefers-reduced-motion: reduce) {
  [data-reveal] {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
}
</style>`;

export const LIGHTBOX_HTML = `
<div class="kpb-lightbox" id="kpbLightbox" role="dialog" aria-modal="true" aria-labelledby="kpbLightboxTitle">
  <div class="kpb-lightbox-card">
    <div class="kpb-lightbox-media">
      <img id="kpbLightboxImg" src="" alt="Case study preview">
      <button type="button" class="kpb-lightbox-close" id="kpbLightboxClose" aria-label="Close case study">&times;</button>
    </div>
    <div class="kpb-lightbox-body">
      <div class="kpb-lightbox-meta" id="kpbLightboxMeta"></div>
      <h3 class="kpb-lightbox-title" id="kpbLightboxTitle"></h3>
      <p class="kpb-lightbox-desc" id="kpbLightboxDesc"></p>
      <div class="kpb-lightbox-outcome" id="kpbLightboxOutcome"></div>
      <div class="kpb-lightbox-tags" id="kpbLightboxTags"></div>
      <div class="kpb-lightbox-links" id="kpbLightboxLinks"></div>
    </div>
  </div>
</div>`;

export function getTemplateInteractionScript(feedbackAccent = '#10b981') {
  return `<script>
(function() {
  'use strict';

  var toggle = document.getElementById('menuToggle') || document.querySelector('.menu-toggle');
  var menu = document.getElementById('navMenu') || document.querySelector('nav ul, .nav-links');
  if (toggle && menu && !toggle.dataset.kpbBound) {
    toggle.dataset.kpbBound = '1';
    var overlay = document.querySelector('.nav-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'nav-overlay';
      document.body.appendChild(overlay);
    }
    var setOpen = function(open) {
      toggle.classList.toggle('active', open);
      menu.classList.toggle('active', open);
      overlay.classList.toggle('active', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    toggle.addEventListener('click', function(e) {
      e.stopPropagation();
      setOpen(!menu.classList.contains('active'));
    });
    overlay.addEventListener('click', function() { setOpen(false); });
    menu.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', function() { setOpen(false); });
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && menu.classList.contains('active')) setOpen(false);
    });
  }

  var form = document.getElementById('portfolioContactForm');
  var feedback = document.getElementById('contactFeedback');
  if (form && feedback) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      feedback.textContent = 'Message prepared! Your inquiry is ready to send.';
      feedback.style.color = '${feedbackAccent}';
      feedback.style.display = 'block';
      form.reset();
    });
  }

  var lightbox = document.getElementById('kpbLightbox');
  var closeBtn = document.getElementById('kpbLightboxClose');

  function openLightboxFromCard(card) {
    if (!lightbox || !card) return;
    var titleEl = document.getElementById('kpbLightboxTitle');
    var descEl = document.getElementById('kpbLightboxDesc');
    var metaEl = document.getElementById('kpbLightboxMeta');
    var outEl = document.getElementById('kpbLightboxOutcome');
    var tagsEl = document.getElementById('kpbLightboxTags');
    var linksEl = document.getElementById('kpbLightboxLinks');
    var imgEl = document.getElementById('kpbLightboxImg');

    var d = card.dataset;
    if (imgEl) imgEl.src = d.caseImage || (card.querySelector('img') ? card.querySelector('img').src : '');
    if (titleEl) titleEl.textContent = d.caseTitle || 'Project Case Study';
    if (descEl) descEl.textContent = d.caseDesc || '';
    if (metaEl) {
      metaEl.innerHTML = [d.caseClient, d.caseYear, d.caseCategory]
        .filter(Boolean)
        .map(function(x) { return '<span>' + x + '</span>'; })
        .join(' · ');
    }
    if (outEl) {
      outEl.style.display = d.caseOutcome ? 'block' : 'none';
      outEl.textContent = d.caseOutcome ? 'Outcome: ' + d.caseOutcome : '';
    }
    if (tagsEl) {
      var tags = (d.caseTags || '').split(',').map(function(t) { return t.trim(); }).filter(Boolean);
      tagsEl.innerHTML = tags.map(function(t) { return '<span>' + t + '</span>'; }).join('');
    }
    if (linksEl) {
      var links = [];
      if (d.caseLive && d.caseLive !== '#') {
        links.push('<a class="primary" href="' + d.caseLive + '" target="_blank" rel="noopener noreferrer">Live Showcase</a>');
      }
      if (d.caseRepo && d.caseRepo !== '#') {
        links.push('<a class="secondary" href="' + d.caseRepo + '" target="_blank" rel="noopener noreferrer">Source Repository</a>');
      }
      linksEl.innerHTML = links.join('');
    }
    lightbox.classList.add('open');
  }

  document.addEventListener('click', function(e) {
    var openTrigger = e.target.closest('.kpb-open-case');
    if (openTrigger) {
      e.preventDefault();
      e.stopPropagation();
      openLightboxFromCard(openTrigger.closest('.kpb-project-card'));
      return;
    }
    if (document.body.dataset.kpbEditMode === 'true') return;
    if (e.target.closest('a, button, .kpb-photo-edit-btn')) return;
    var card = e.target.closest('.kpb-project-card');
    if (card) {
      openLightboxFromCard(card);
    }
  });

  if (closeBtn && lightbox) {
    closeBtn.addEventListener('click', function() { lightbox.classList.remove('open'); });
    lightbox.addEventListener('click', function(e) {
      if (e.target === lightbox) lightbox.classList.remove('open');
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') lightbox.classList.remove('open');
    });
  }

  // Interactive 3D perspective card/stage mouse tilt (works in studio preview + exports)
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    var activeTiltEl = null;
    document.addEventListener('mousemove', function(e) {
      var allowGlobalTilt = document.body.dataset.hoverEffect === 'tilt3d';
      var selector = allowGlobalTilt
        ? '[data-tilt-3d], .kpb-project-card, .kpb-tech-item, .kpb-service-card'
        : '[data-tilt-3d]';
      var target = e.target && e.target.closest ? e.target.closest(selector) : null;
      if (activeTiltEl && activeTiltEl !== target) {
        activeTiltEl.style.transform = '';
      }
      activeTiltEl = target;
      if (!target) return;
      var rect = target.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var maxDeg = Number(target.dataset.tiltStrength || document.body.dataset.tiltStrength || 10);
      var px = (e.clientX - rect.left) / rect.width - 0.5;
      var py = (e.clientY - rect.top) / rect.height - 0.5;
      var rx = (-py * maxDeg * 2).toFixed(2);
      var ry = (px * maxDeg * 2).toFixed(2);
      target.style.transform = 'perspective(900px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateZ(8px)';
    });
    document.addEventListener('mouseleave', function() {
      if (activeTiltEl) {
        activeTiltEl.style.transform = '';
        activeTiltEl = null;
      }
    });
  }

  // IntersectionObserver scroll-reveal (safe fallback prevents hidden sections)
  if (!reduceMotion && 'IntersectionObserver' in window && window.parent === window) {
    var revealTargets = document.querySelectorAll('[data-section], .kpb-project-card, .kpb-service-card, .kpb-skill-card, .kpb-exp-item, .kpb-edu-item, .kpb-review-card');
    if (revealTargets.length) {
      var io = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
      revealTargets.forEach(function(el) {
        if (!el.hasAttribute('data-reveal') && el.getAttribute('data-section') !== 'hero') {
          el.setAttribute('data-reveal', '');
          io.observe(el);
        }
      });
      setTimeout(function() {
        document.querySelectorAll('[data-reveal]:not(.revealed)').forEach(function(el) {
          el.classList.add('revealed');
        });
      }, 1100);
    }
  }
})();
</script>`;
}

export function getBuilderApiScript() {
  const defaultPortraitJson = JSON.stringify(DEFAULT_PORTRAIT_SVG);
  const defaultAboutJson = JSON.stringify(DEFAULT_ABOUT_PHOTO_SVG);
  const coversJson = JSON.stringify(CASE_STUDY_COVERS);

  return `<script id="portfolio-builder-api">
(function() {
  'use strict';

  var DEFAULT_PORTRAIT = ${defaultPortraitJson};
  var DEFAULT_ABOUT = ${defaultAboutJson};
  var DEFAULT_COVERS = ${coversJson};
  var editMode = window.parent !== window;
  var selectedSectionId = null;
  var selectedPhotoSlot = null;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hexToRgba(color, opacityPercent) {
    var alpha = Math.max(0, Math.min(1, Number(opacityPercent == null ? 92 : opacityPercent) / 100));
    var raw = String(color || '').trim();
    if (!raw || raw === 'transparent') return 'rgba(15, 23, 42, ' + alpha + ')';
    if (raw.indexOf('rgb') === 0) return raw;
    var hex = raw.replace('#', '');
    if (hex.length === 3) {
      hex = hex.split('').map(function(c) { return c + c; }).join('');
    }
    if (!/^[0-9a-fA-F]{6}$/.test(hex)) return 'rgba(15, 23, 42, ' + alpha + ')';
    var r = parseInt(hex.slice(0, 2), 16);
    var g = parseInt(hex.slice(2, 4), 16);
    var b = parseInt(hex.slice(4, 6), 16);
    return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + alpha + ')';
  }

  function ensureStyleTag(id) {
    var el = document.getElementById(id);
    if (!el) {
      el = document.createElement('style');
      el.id = id;
      document.head.appendChild(el);
    }
    return el;
  }

  function loadGoogleFont(fontFamily) {
    if (!fontFamily) return;
    var primaryFont = String(fontFamily).split(',')[0].replace(/['"]/g, '').trim();
    var sys = ['Arial', 'Helvetica', 'Georgia', 'Courier New', 'Times New Roman', 'system-ui', 'sans-serif', 'serif', 'monospace'];
    if (!primaryFont || sys.indexOf(primaryFont) !== -1) return;
    var linkId = 'builder-font-' + primaryFont.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    if (document.getElementById(linkId)) return;
    var link = document.createElement('link');
    link.id = linkId;
    link.rel = 'stylesheet';
    var encoded = encodeURIComponent(primaryFont).replace(/%20/g, '+');
    link.href = 'https://fonts.googleapis.com/css2?family=' + encoded + ':wght@300;400;500;600;700;800&display=swap';
    document.head.appendChild(link);
  }

  function getByPath(obj, pathStr) {
    var parts = String(pathStr || '').split('.');
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function setEditableText(el, value) {
    if (document.activeElement === el) return;
    var str = value == null ? '' : String(value);
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.value = str;
    } else {
      el.textContent = str;
    }
  }

  function syncSimpleEditableFields(state) {
    document.querySelectorAll('[data-editable]').forEach(function(el) {
      var pathStr = el.getAttribute('data-editable');
      if (!pathStr) return;
      var val = getByPath(state, pathStr);
      if (val !== undefined) {
        setEditableText(el, val);
      }
    });

    // Update email / phone / CTA hrefs
    var emailVal = state.contact && state.contact.email;
    if (emailVal) {
      document.querySelectorAll('a[data-contact-link="email"]').forEach(function(a) {
        a.href = 'mailto:' + emailVal;
      });
    }
    var phoneVal = state.contact && state.contact.phone;
    if (phoneVal) {
      document.querySelectorAll('a[data-contact-link="phone"]').forEach(function(a) {
        a.href = 'tel:' + phoneVal;
      });
    }

    var hero = state.hero || {};
    document.querySelectorAll('[data-cta="primary"]').forEach(function(a) {
      if (hero.primaryCtaHref) a.href = hero.primaryCtaHref;
    });
    document.querySelectorAll('[data-cta="secondary"]').forEach(function(a) {
      if (hero.secondaryCtaHref) a.href = hero.secondaryCtaHref;
    });
    document.querySelectorAll('[data-cta="resume"]').forEach(function(a) {
      if (hero.resumeUrl) {
        a.href = hero.resumeUrl;
        a.classList.remove('builder-hidden');
      } else {
        a.classList.add('builder-hidden');
      }
    });

    // Availability pill
    var brand = state.brand || {};
    document.querySelectorAll('[data-availability-badge]').forEach(function(b) {
      b.classList.toggle('builder-hidden', brand.availabilityEnabled === false);
    });

    // Marquee track if present
    if (hero.marqueeItems) {
      var items = String(hero.marqueeItems).split(',').map(function(s) { return s.trim(); }).filter(Boolean);
      document.querySelectorAll('[data-marquee-track]').forEach(function(track) {
        if (items.length) {
          var unit = items.map(function(x) { return '<span>' + esc(x) + '</span>'; }).join(' <em>/</em> ');
          track.innerHTML = unit + ' <em>/</em> ' + unit;
        }
      });
    }

    // Social links
    var socials = state.socialLinks || {};
    document.querySelectorAll('[data-social-link]').forEach(function(a) {
      var key = a.getAttribute('data-social-link');
      var url = socials[key];
      if (url && String(url).trim()) {
        a.href = url;
        a.classList.remove('builder-hidden');
      } else {
        a.classList.add('builder-hidden');
      }
    });

    // Update page title
    var fullName = state.brand && state.brand.brandMark ? state.brand.brandMark : (state.hero && state.hero.headline);
    var role = state.hero && state.hero.eyebrow;
    if (fullName) {
      document.title = role ? (fullName + ' — ' + role) : fullName;
    }
  }

  function applyPhotoConfig(photo) {
    if (!photo) return;
    var root = document.documentElement;
    root.style.setProperty('--photo-pos-x', (photo.posX == null ? 50 : photo.posX) + '%');
    root.style.setProperty('--photo-pos-y', (photo.posY == null ? 20 : photo.posY) + '%');
    root.style.setProperty('--photo-zoom', String(photo.zoom == null ? 1 : photo.zoom));

    var filterMap = {
      none: 'none',
      bw: 'grayscale(100%) contrast(1.1)',
      moody: 'contrast(1.14) saturate(0.84) brightness(0.95)',
      warm: 'sepia(18%) saturate(1.15) contrast(1.04)',
      soft: 'brightness(1.04) contrast(0.95) saturate(1.04)'
    };
    root.style.setProperty('--photo-filter', filterMap[photo.filter || 'none'] || 'none');

    document.body.classList.remove(
      'photo-shape-portrait',
      'photo-shape-editorial',
      'photo-shape-square',
      'photo-shape-circle',
      'photo-shape-arch'
    );
    if (photo.shape && photo.shape !== 'auto') {
      document.body.classList.add('photo-shape-' + photo.shape);
    }

    var profileSrc = photo.profilePic && !photo.profilePic.includes('{{') ? photo.profilePic : DEFAULT_PORTRAIT;
    document.querySelectorAll('[data-photo-slot="profilePic"] img, img.kpb-portrait-img[data-slot="profilePic"]').forEach(function(img) {
      if (img.src !== profileSrc) img.src = profileSrc;
    });

    var aboutSrc = photo.aboutPic && !photo.aboutPic.includes('{{') ? photo.aboutPic : (photo.profilePic || DEFAULT_ABOUT);
    document.querySelectorAll('[data-photo-slot="aboutPic"] img').forEach(function(img) {
      if (img.src !== aboutSrc) img.src = aboutSrc;
    });
  }

  function renderDynamicLists(state) {
    var activePath = (document.activeElement && document.activeElement.getAttribute)
      ? (document.activeElement.getAttribute('data-editable') || '')
      : '';

    // 1. About Stats
    if (Array.isArray(state.about && state.about.stats) && activePath.indexOf('about.stats.') !== 0) {
      document.querySelectorAll('[data-list="stats"]').forEach(function(box) {
        box.innerHTML = state.about.stats.map(function(st, idx) {
          return '<div class="kpb-stat-item">' +
            '<div class="kpb-stat-val" data-editable="about.stats.' + idx + '.value">' + esc(st.value) + '</div>' +
            '<div class="kpb-stat-lbl" data-editable="about.stats.' + idx + '.label">' + esc(st.label) + '</div>' +
          '</div>';
        }).join('');
      });
    }

    // 2. Services
    if (Array.isArray(state.services) && activePath.indexOf('services.') !== 0) {
      document.querySelectorAll('[data-list="services"]').forEach(function(box) {
        box.innerHTML = state.services.map(function(srv, idx) {
          return '<div class="kpb-service-card">' +
            '<div class="kpb-service-head">' +
              '<span class="kpb-service-num">0' + (idx + 1) + '</span>' +
              '<span class="kpb-service-price" data-editable="services.' + idx + '.priceTag">' + esc(srv.priceTag || '') + '</span>' +
            '</div>' +
            '<h3 data-editable="services.' + idx + '.title">' + esc(srv.title) + '</h3>' +
            '<p data-editable="services.' + idx + '.description">' + esc(srv.description) + '</p>' +
          '</div>';
        }).join('');
      });
    }

    // 3. Skills
    if (Array.isArray(state.skills) && activePath.indexOf('skills.') !== 0) {
      document.querySelectorAll('[data-list="skills"]').forEach(function(box) {
        box.innerHTML = state.skills.map(function(sk, idx) {
          var lvl = Math.max(0, Math.min(100, Number(sk.level == null ? 85 : sk.level)));
          return '<div class="kpb-skill-item">' +
            '<div class="kpb-skill-top">' +
              '<span class="kpb-skill-name" data-editable="skills.' + idx + '.name">' + esc(sk.name) + '</span>' +
              '<span class="kpb-skill-pct">' + lvl + '%</span>' +
            '</div>' +
            '<div class="kpb-skill-meta" data-editable="skills.' + idx + '.category">' + esc(sk.category || 'Core') + '</div>' +
            '<div class="kpb-skill-bar"><div class="kpb-skill-fill" style="width:' + lvl + '%"></div></div>' +
          '</div>';
        }).join('');
      });
    }

    // 4. Projects (Photo-First Case Studies + Lightbox Attributes)
    if (Array.isArray(state.projects) && activePath.indexOf('projects.') !== 0) {
      document.querySelectorAll('[data-list="projects"]').forEach(function(box) {
        box.innerHTML = state.projects.map(function(proj, idx) {
          var cover = proj.image && !proj.image.includes('{{') ? proj.image : DEFAULT_COVERS[idx % DEFAULT_COVERS.length];
          var tags = Array.isArray(proj.technologies) ? proj.technologies : [];
          return '<article class="kpb-project-card" ' +
            'data-case-title="' + esc(proj.title) + '" ' +
            'data-case-client="' + esc(proj.client || '') + '" ' +
            'data-case-year="' + esc(proj.year || '') + '" ' +
            'data-case-category="' + esc(proj.category || '') + '" ' +
            'data-case-desc="' + esc(proj.description || '') + '" ' +
            'data-case-outcome="' + esc(proj.outcome || '') + '" ' +
            'data-case-tags="' + esc(tags.join(',')) + '" ' +
            'data-case-image="' + esc(cover) + '" ' +
            'data-case-live="' + esc(proj.liveUrl || '') + '" ' +
            'data-case-repo="' + esc(proj.repoUrl || '') + '">' +
            '<div class="kpb-project-media" data-photo-slot="projects.' + idx + '.image">' +
              '<img class="kpb-project-cover" src="' + esc(cover) + '" alt="' + esc(proj.title) + '">' +
            '</div>' +
            '<div class="kpb-project-body">' +
              '<div class="kpb-project-meta">' +
                '<span data-editable="projects.' + idx + '.client">' + esc(proj.client || 'Featured') + '</span>' +
                '<span data-editable="projects.' + idx + '.year">' + esc(proj.year || '2026') + '</span>' +
              '</div>' +
              '<h3 class="kpb-project-title" data-editable="projects.' + idx + '.title">' + esc(proj.title) + '</h3>' +
              '<p class="kpb-project-desc" data-editable="projects.' + idx + '.description">' + esc(proj.description) + '</p>' +
              (tags.length ? '<div class="kpb-project-tags">' + tags.map(function(t) { return '<span class="kpb-tag">' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
              '<div class="kpb-project-actions">' +
                '<button type="button" class="kpb-open-case">Case Study &rarr;</button>' +
                (proj.liveUrl && proj.liveUrl !== '#' ? '<a href="' + esc(proj.liveUrl) + '" target="_blank" rel="noopener noreferrer">Live</a>' : '') +
                (proj.repoUrl && proj.repoUrl !== '#' ? '<a href="' + esc(proj.repoUrl) + '" target="_blank" rel="noopener noreferrer">Code</a>' : '') +
              '</div>' +
            '</div>' +
          '</article>';
        }).join('');
      });
    }

    // 5. Experience
    if (Array.isArray(state.experience) && activePath.indexOf('experience.') !== 0) {
      document.querySelectorAll('[data-list="experience"]').forEach(function(box) {
        box.innerHTML = state.experience.map(function(exp, idx) {
          return '<div class="kpb-exp-item">' +
            '<div class="kpb-exp-meta">' +
              '<span class="kpb-exp-company" data-editable="experience.' + idx + '.company">' + esc(exp.company) + '</span>' +
              '<span class="kpb-exp-period" data-editable="experience.' + idx + '.period">' + esc(exp.period) + '</span>' +
            '</div>' +
            '<h3 data-editable="experience.' + idx + '.role">' + esc(exp.role) + '</h3>' +
            '<p data-editable="experience.' + idx + '.description">' + esc(exp.description) + '</p>' +
          '</div>';
        }).join('');
      });
    }

    // 6. Education
    if (Array.isArray(state.education) && activePath.indexOf('education.') !== 0) {
      document.querySelectorAll('[data-list="education"]').forEach(function(box) {
        box.innerHTML = state.education.map(function(edu, idx) {
          return '<div class="kpb-edu-item">' +
            '<div class="kpb-edu-meta">' +
              '<span data-editable="education.' + idx + '.school">' + esc(edu.school) + '</span>' +
              '<span data-editable="education.' + idx + '.year">' + esc(edu.year) + '</span>' +
            '</div>' +
            '<h3 data-editable="education.' + idx + '.degree">' + esc(edu.degree) + '</h3>' +
            '<p data-editable="education.' + idx + '.description">' + esc(edu.description) + '</p>' +
          '</div>';
        }).join('');
      });
    }

    // 7. Testimonials
    if (Array.isArray(state.testimonials) && activePath.indexOf('testimonials.') !== 0) {
      document.querySelectorAll('[data-list="testimonials"]').forEach(function(box) {
        box.innerHTML = state.testimonials.map(function(tm, idx) {
          return '<blockquote class="kpb-testimonial-card">' +
            '<p class="kpb-quote" data-editable="testimonials.' + idx + '.quote">&ldquo;' + esc(tm.quote) + '&rdquo;</p>' +
            '<footer class="kpb-quote-author">' +
              '<strong data-editable="testimonials.' + idx + '.author">' + esc(tm.author) + '</strong>' +
              '<span data-editable="testimonials.' + idx + '.role">' + esc(tm.role) + '</span>' +
            '</footer>' +
          '</blockquote>';
        }).join('');
      });
    }

    // 8. Tech Stack Designer + Compact Hero Strip
    renderTechStack(state, activePath);
  }

  function renderTechStack(state, activePath) {
    var ts = state.techStack || {};
    var items = Array.isArray(ts.items) ? ts.items : [];
    var styleMode = ts.displayStyle || 'cards3d';
    var colorMode = ts.colorMode || 'brand';

    document.querySelectorAll('[data-hero-tech-strip]').forEach(function(strip) {
      if (ts.showInHero === false || !items.length) {
        strip.classList.add('builder-hidden');
        strip.innerHTML = '';
        return;
      }
      strip.classList.remove('builder-hidden', 'kpb-tech-color-brand', 'kpb-tech-color-accent', 'kpb-tech-color-mono');
      strip.classList.add('kpb-tech-color-' + colorMode);
      strip.innerHTML = items.slice(0, 8).map(function(it) {
        var c = esc(it.color || '#6366f1');
        var ic = esc(it.iconClass || 'fas fa-code');
        return '<span class="kpb-hero-tech-pill" style="--tech-color:' + c + ';">' +
          '<i class="' + ic + '" aria-hidden="true"></i> ' + esc(it.name) +
        '</span>';
      }).join('');
    });

    if (activePath && activePath.indexOf('techStack.') === 0) return;

    document.querySelectorAll('[data-list="techstack"]').forEach(function(box) {
      box.className = 'kpb-tech-grid kpb-tech-style-' + styleMode + ' kpb-tech-color-' + colorMode;
      var cardHtml = function(it, idx) {
        var c = esc(it.color || '#6366f1');
        var ic = esc(it.iconClass || 'fas fa-code');
        return '<div class="kpb-tech-item" style="--tech-color:' + c + ';">' +
          '<div class="kpb-tech-icon"><i class="' + ic + '" aria-hidden="true"></i></div>' +
          '<div class="kpb-tech-meta">' +
            '<span class="kpb-tech-name" data-editable="techStack.items.' + idx + '.name">' + esc(it.name) + '</span>' +
            '<span class="kpb-tech-lvl" data-editable="techStack.items.' + idx + '.level">' + esc(it.level || it.category || 'Stack') + '</span>' +
          '</div>' +
        '</div>';
      };

      if (styleMode === 'marquee' && items.length) {
        var row = items.map(cardHtml).join('');
        box.className = 'kpb-tech-style-marquee-wrap kpb-tech-color-' + colorMode;
        box.innerHTML = '<div class="kpb-tech-style-marquee">' + row + row + '</div>';
      } else {
        box.innerHTML = items.map(cardHtml).join('');
      }
    });
  }

  function applyBuilderEngine(builder, state) {
    var existing = document.getElementById('builder-engine-overrides');
    if (!builder || typeof builder !== 'object') {
      if (existing) existing.remove();
      return;
    }

    var hover = builder.hoverEffect || 'lift';
    document.body.dataset.hoverEffect = hover;
    document.body.dataset.tiltStrength = String(builder.tilt3dStrength == null ? 10 : builder.tilt3dStrength);
    document.body.classList.remove('kpb-hover-lift', 'kpb-hover-tilt3d', 'kpb-hover-glow', 'kpb-hover-scale', 'kpb-hover-none');
    document.body.classList.add('kpb-hover-' + hover);

    var isActive = Boolean(
      builder.enabledOverrides ||
      (builder.heroLayout && builder.heroLayout !== 'default') ||
      (builder.bgPattern && builder.bgPattern !== 'default') ||
      (builder.bgImage && String(builder.bgImage).trim()) ||
      (builder.headingFont && String(builder.headingFont).trim()) ||
      (builder.bodyFont && String(builder.bodyFont).trim()) ||
      (builder.fontScale != null && Number(builder.fontScale) !== 100) ||
      (builder.containerWidth != null && Number(builder.containerWidth) !== 1180) ||
      (builder.sectionSpacing != null && Number(builder.sectionSpacing) !== 76) ||
      (builder.cardStyle && builder.cardStyle !== 'default') ||
      (builder.projectColumns && builder.projectColumns !== 'auto') ||
      (builder.buttonShape && builder.buttonShape !== 'default') ||
      (builder.customCss && String(builder.customCss).trim())
    );

    if (!isActive) {
      if (existing) existing.remove();
      return;
    }

    var el = existing || ensureStyleTag('builder-engine-overrides');
    var rules = [];

    if (builder.headingFont) {
      loadGoogleFont(builder.headingFont);
      rules.push('h1, h2, h3, h4, .hero h1, .sec-title, .kpb-stat-val { font-family: ' + builder.headingFont + ' !important; }');
    }
    if (builder.bodyFont) {
      loadGoogleFont(builder.bodyFont);
      rules.push('body, p, li, input, textarea, select, button { font-family: ' + builder.bodyFont + ' !important; }');
    }
    if (builder.fontScale && Number(builder.fontScale) !== 100) {
      rules.push('html { font-size: ' + Number(builder.fontScale) + '% !important; }');
    }
    if (builder.containerWidth && Number(builder.containerWidth) !== 1180) {
      var cw = Number(builder.containerWidth) + 'px';
      rules.push('.container, .inner, .wrap, .content-wrap, .layout-shell, [data-custom-section] .kpb-custom-inner { max-width: ' + cw + ' !important; }');
    }
    if (builder.sectionSpacing != null && Number(builder.sectionSpacing) !== 76) {
      var sp = Number(builder.sectionSpacing) + 'px';
      rules.push('section[data-section], [data-custom-section] { padding-top: ' + sp + ' !important; padding-bottom: ' + sp + ' !important; }');
    }
    if (builder.projectColumns && builder.projectColumns !== 'auto') {
      var cols = Math.max(1, Math.min(3, Number(builder.projectColumns) || 2));
      rules.push('[data-list="projects"] { display: grid !important; grid-template-columns: repeat(' + cols + ', minmax(0, 1fr)) !important; }');
    }

    // Background image + pattern overlay
    var bgAlpha = Math.max(0, Math.min(0.95, Number(builder.bgOverlayOpacity == null ? 72 : builder.bgOverlayOpacity) / 100)).toFixed(2);
    if (builder.bgImage) {
      var safeBgUrl = String(builder.bgImage).replace(/["'()]/g, '');
      rules.push('body { background-image: linear-gradient(rgba(10,12,18,' + bgAlpha + '), rgba(10,12,18,' + bgAlpha + ')), url("' + safeBgUrl + '") !important; background-size: cover !important; background-attachment: fixed !important; background-position: center !important; }');
    } else if (builder.bgPattern && builder.bgPattern !== 'default') {
      var patMap = {
        none: 'background-image: none !important;',
        grid: 'background-image: linear-gradient(rgba(148,163,184,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.09) 1px, transparent 1px) !important; background-size: 38px 38px !important;',
        dots: 'background-image: radial-gradient(rgba(148,163,184,0.22) 1.25px, transparent 1.25px) !important; background-size: 22px 22px !important;',
        mesh: 'background-image: radial-gradient(circle at 15% 15%, rgba(139,92,246,0.22), transparent 42%), radial-gradient(circle at 85% 25%, rgba(6,182,212,0.2), transparent 40%), radial-gradient(circle at 50% 88%, rgba(236,72,153,0.14), transparent 42%) !important;',
        perspective3d: 'background-image: linear-gradient(to bottom, transparent 45%, rgba(56,189,248,0.08) 100%), linear-gradient(rgba(56,189,248,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.12) 1px, transparent 1px) !important; background-size: 100% 100%, 48px 48px, 48px 48px !important;',
        grain: 'background-image: radial-gradient(rgba(255,255,255,0.05) 1px, transparent 0) !important; background-size: 4px 4px !important;',
        diagonal: 'background-image: repeating-linear-gradient(-45deg, rgba(148,163,184,0.07) 0, rgba(148,163,184,0.07) 1px, transparent 1px, transparent 14px) !important;'
      };
      if (patMap[builder.bgPattern]) {
        rules.push('body { ' + patMap[builder.bgPattern] + ' }');
      }
    }

    // Hero Layout overrides
    if (builder.heroLayout && builder.heroLayout !== 'default') {
      if (builder.heroLayout === 'centered') {
        rules.push('[data-section="hero"] .hero-grid, [data-section="hero"] .hero-inner { grid-template-columns: 1fr !important; text-align: center !important; justify-items: center !important; } [data-section="hero"] .cta-row, [data-section="hero"] .kpb-tech-strip { justify-content: center !important; }');
      } else if (builder.heroLayout === 'split-left') {
        rules.push('[data-section="hero"] .hero-grid { grid-template-columns: 0.9fr 1.1fr !important; } [data-section="hero"] [data-photo-slot="profilePic"], [data-section="hero"] .hero-visual { order: -1 !important; }');
      } else if (builder.heroLayout === 'split-right') {
        rules.push('[data-section="hero"] .hero-grid { grid-template-columns: 1.15fr 0.85fr !important; } [data-section="hero"] [data-photo-slot="profilePic"], [data-section="hero"] .hero-visual { order: 2 !important; }');
      } else if (builder.heroLayout === '3d-stage') {
        rules.push('[data-section="hero"] { perspective: 1200px !important; } [data-section="hero"] .kpb-portrait-wrap { transform: rotateY(-10deg) rotateX(4deg) !important; box-shadow: 18px 24px 55px rgba(0,0,0,0.45) !important; transition: transform 0.35s ease !important; } [data-section="hero"] .kpb-portrait-wrap:hover { transform: rotateY(0deg) rotateX(0deg) !important; }');
      } else if (builder.heroLayout === 'bento') {
        rules.push('[data-section="hero"] .hero-grid { padding: 28px !important; border-radius: 22px !important; border: 1px solid rgba(148,163,184,0.22) !important; background: rgba(148,163,184,0.05) !important; }');
      } else if (builder.heroLayout === 'editorial-band') {
        rules.push('[data-section="hero"] h1 { font-size: clamp(2.8rem, 6vw, 5rem) !important; line-height: 0.96 !important; letter-spacing: -0.04em !important; }');
      }
    }

    // Card Style overrides
    var cardSelector = '.kpb-project-card, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card, .kpb-tech-item';
    if (builder.cardStyle === 'flat') {
      rules.push(cardSelector + ' { box-shadow: none !important; border: 1px solid rgba(148,163,184,0.16) !important; }');
    } else if (builder.cardStyle === 'elevated') {
      rules.push(cardSelector + ' { box-shadow: 0 18px 42px rgba(0,0,0,0.28) !important; }');
    } else if (builder.cardStyle === 'glass') {
      rules.push(cardSelector + ' { background: rgba(255,255,255,0.06) !important; backdrop-filter: blur(18px) !important; -webkit-backdrop-filter: blur(18px) !important; border: 1px solid rgba(255,255,255,0.16) !important; }');
    } else if (builder.cardStyle === 'brutalist') {
      rules.push(cardSelector + ' { border-radius: 0 !important; border: 2px solid currentColor !important; box-shadow: 6px 6px 0 currentColor !important; }');
    } else if (builder.cardStyle === '3d-tilt') {
      rules.push(cardSelector + ' { box-shadow: 0 22px 46px rgba(0,0,0,0.34) !important; transform-style: preserve-3d !important; }');
    } else if (builder.cardStyle === 'outline') {
      rules.push(cardSelector + ' { background: transparent !important; border: 1.5px dashed rgba(148,163,184,0.45) !important; box-shadow: none !important; }');
    }

    // Button Shape overrides
    var btnSelector = '.kpb-btn-primary, .kpb-btn-secondary, button[type="submit"], .kpb-open-case';
    if (builder.buttonShape === 'sharp') {
      rules.push(btnSelector + ' { border-radius: 0 !important; }');
    } else if (builder.buttonShape === 'rounded') {
      rules.push(btnSelector + ' { border-radius: 10px !important; }');
    } else if (builder.buttonShape === 'pill') {
      rules.push(btnSelector + ' { border-radius: 999px !important; }');
    } else if (builder.buttonShape === 'brutalist') {
      rules.push(btnSelector + ' { border-radius: 0 !important; border: 2px solid currentColor !important; box-shadow: 4px 4px 0 currentColor !important; }');
    }

    if (builder.customCss) {
      rules.push(String(builder.customCss).replace(new RegExp('<' + '/style', 'gi'), ''));
    }

    el.textContent = rules.join('\\n');
  }

  function applySectionStyles(sectionStyles) {
    var existing = document.getElementById('builder-section-styles');
    if (!sectionStyles || typeof sectionStyles !== 'object') {
      if (existing) existing.remove();
      return;
    }

    var safeRx = new RegExp('[^a-zA-Z0-9_-]', 'g');
    var rules = [];

    Object.keys(sectionStyles).forEach(function(rawId) {
      var st = sectionStyles[rawId];
      if (!st || typeof st !== 'object') return;
      var safeId = String(rawId || '').replace(safeRx, '');
      if (!safeId) return;

      var sel =
        safeId === 'nav'
          ? 'nav[data-element="nav"]'
          : safeId === 'footer'
            ? 'footer.site-footer'
            : '[data-section="' + safeId + '"]';

      if (st.bgColor) {
        rules.push(sel + ' { background: ' + st.bgColor + ' !important; }');
      }
      if (st.textColor) {
        rules.push(
          sel + ', ' + sel + ' h1, ' + sel + ' h2, ' + sel + ' h3, ' + sel + ' h4, ' + sel + ' p, ' + sel + ' span, ' + sel + ' a { color: ' + st.textColor + '; }'
        );
      }
      if (st.accentColor) {
        rules.push(
          sel + ' { --primary: ' + st.accentColor + '; }\\n' +
          sel + ' .eyebrow, ' + sel + ' .kpb-stat-val, ' + sel + ' .kpb-open-case { color: ' + st.accentColor + ' !important; }\\n' +
          sel + ' .kpb-btn-primary, ' + sel + ' button[type="submit"] { background: ' + st.accentColor + ' !important; }'
        );
      }
      if (st.paddingY !== undefined && st.paddingY !== '' && st.paddingY !== null) {
        var py = Number(st.paddingY);
        rules.push(sel + ' { padding-top: ' + py + 'px !important; padding-bottom: ' + py + 'px !important; }');
      }
      if (st.align && st.align !== 'default') {
        rules.push(sel + ' { text-align: ' + st.align + ' !important; }');
      }
      if (st.columns && st.columns !== 'auto') {
        var cols = Math.max(1, Math.min(3, Number(st.columns) || 2));
        rules.push(sel + ' [data-list] { display: grid !important; grid-template-columns: repeat(' + cols + ', minmax(0, 1fr)) !important; }');
      }
      if (st.borderRadius !== undefined && st.borderRadius !== '' && st.borderRadius !== null) {
        var rad = Number(st.borderRadius) + 'px';
        var cRadSel = sel + ' .kpb-project-card, ' + sel + ' .kpb-service-card, ' + sel + ' .kpb-skill-item, ' + sel + ' .kpb-exp-item, ' + sel + ' .kpb-edu-item, ' + sel + ' .kpb-testimonial-card, ' + sel + ' .kpb-tech-item';
        rules.push(sel + ' { --border-radius: ' + rad + '; } ' + cRadSel + ' { border-radius: ' + rad + ' !important; }');
      }
      if (st.cardStyle && st.cardStyle !== 'default') {
        var cSel = sel + ' .kpb-project-card, ' + sel + ' .kpb-service-card, ' + sel + ' .kpb-skill-item, ' + sel + ' .kpb-exp-item, ' + sel + ' .kpb-edu-item, ' + sel + ' .kpb-testimonial-card, ' + sel + ' .kpb-tech-item';
        if (st.cardStyle === 'flat') {
          rules.push(cSel + ' { box-shadow: none !important; border: 1px solid rgba(148,163,184,0.18) !important; }');
        } else if (st.cardStyle === 'elevated') {
          rules.push(cSel + ' { box-shadow: 0 18px 42px rgba(0,0,0,0.32) !important; }');
        } else if (st.cardStyle === 'glass') {
          rules.push(cSel + ' { background: rgba(255,255,255,0.07) !important; backdrop-filter: blur(18px) !important; -webkit-backdrop-filter: blur(18px) !important; border: 1px solid rgba(255,255,255,0.18) !important; }');
        } else if (st.cardStyle === 'brutalist') {
          rules.push(cSel + ' { border-radius: 0 !important; border: 2px solid currentColor !important; box-shadow: 6px 6px 0 currentColor !important; }');
        } else if (st.cardStyle === 'outline') {
          rules.push(cSel + ' { background: transparent !important; border: 1.5px dashed rgba(148,163,184,0.45) !important; box-shadow: none !important; }');
        }
      }
    });

    if (!rules.length) {
      if (existing) existing.remove();
      return;
    }
    var el = existing || ensureStyleTag('builder-section-styles');
    el.textContent = rules.join('\\n');
  }

  function applyTheme(theme) {
    if (!theme) return;
    var root = document.documentElement;
    if (theme.borderRadius !== undefined) {
      root.style.setProperty('--border-radius', theme.borderRadius + 'px');
    }
    if (theme.fontFamily) {
      loadGoogleFont(theme.fontFamily);
      document.body.style.fontFamily = theme.fontFamily;
    }

    var customEl = document.getElementById('builder-custom-colors');
    if (theme.useCustomColors) {
      var el = customEl || ensureStyleTag('builder-custom-colors');
      var bg = theme.bgColor || '#0f172a';
      var text = theme.textColor || '#f8fafc';
      var primary = theme.primaryColor || '#6366f1';
      var secondary = theme.secondaryColor || '#06b6d4';
      var rad = (theme.borderRadius == null ? 14 : theme.borderRadius) + 'px';
      el.textContent =
        ':root { --bg: ' + bg + '; --text: ' + text + '; --primary: ' + primary + '; --secondary: ' + secondary + '; --border-radius: ' + rad + '; }\\n' +
        'body { background: ' + bg + ' !important; color: ' + text + ' !important; }\\n' +
        'h1, h2, h3, h4 { color: ' + text + '; }\\n' +
        '.kpb-btn-primary, button[type="submit"] { background: ' + primary + ' !important; color: #ffffff !important; border-radius: ' + rad + ' !important; }\\n' +
        '.kpb-skill-fill { background: linear-gradient(90deg, ' + primary + ', ' + secondary + ') !important; }\\n' +
        '.kpb-project-card, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { border-radius: ' + rad + ' !important; }';
    } else if (customEl) {
      customEl.remove();
    }

    if (theme.animationStyle) {
      var animEl = ensureStyleTag('builder-animation-style');
      var kfMap = {
        fade: 'from { opacity: 0; } to { opacity: 1; }',
        slide: 'from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); }',
        zoom: 'from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: scale(1); }',
        bounce: '0% { opacity: 0; transform: translateY(20px); } 65% { opacity: 1; transform: translateY(-4px); } 100% { opacity: 1; transform: translateY(0); }',
        none: ''
      };
      var kf = kfMap[theme.animationStyle] || '';
      animEl.textContent = kf
        ? '@keyframes kpbReveal { ' + kf + ' } section, .kpb-project-card, .kpb-service-card { animation: kpbReveal 0.45s ease both; }'
        : '';
    }
  }

  function applyNavigation(nav) {
    if (!nav) return;
    var existing = document.getElementById('builder-nav-override');
    if ((!nav.style || nav.style === 'default') && !nav.forceCustomColors) {
      if (existing) existing.remove();
      return;
    }
    var el = existing || ensureStyleTag('builder-nav-override');
    var bgRgba = hexToRgba(nav.bgColor || '#0f172a', nav.opacity);
    var txt = nav.textColor || '#ffffff';
    var blur = nav.blur !== false
      ? 'backdrop-filter: blur(16px) !important; -webkit-backdrop-filter: blur(16px) !important;'
      : 'backdrop-filter: none !important;';

    var layout = '';
    if (nav.style === 'fixed-transparent' || nav.style === 'fixed-solid') {
      layout = 'nav[data-element="nav"] { position: sticky !important; top: 0 !important; width: 100% !important; z-index: 1000 !important; }';
    } else if (nav.style === 'centered') {
      layout = 'nav[data-element="nav"] .nav-container { justify-content: center !important; gap: 2rem !important; flex-wrap: wrap !important; }';
    } else if (nav.style === 'minimal') {
      layout = 'nav[data-element="nav"] { background: transparent !important; border-bottom: 1px solid rgba(128,128,128,0.18) !important; }';
    }
    var colors = (nav.style === 'minimal' && !nav.forceCustomColors)
      ? 'nav[data-element="nav"] a { color: ' + txt + ' !important; }'
      : 'nav[data-element="nav"] { background: ' + (nav.style === 'fixed-solid' ? (nav.bgColor || '#0f172a') : bgRgba) + ' !important; color: ' + txt + ' !important; ' + blur + ' } nav[data-element="nav"] a, nav[data-element="nav"] .logo { color: ' + txt + ' !important; }';

    el.textContent = layout + '\\n' + colors;
  }

  function applySectionsAndOrder(state) {
    var container = document.querySelector('[data-sections-root]') || document.querySelector('main');
    if (container && Array.isArray(state.sectionOrder)) {
      state.sectionOrder.forEach(function(secId) {
        var el = container.querySelector('[data-section="' + secId + '"]');
        if (el && el.parentNode === container) {
          container.appendChild(el);
        }
      });
    }

    var lockedMap = state.lockedSections || {};
    var navElLock = document.querySelector('nav[data-element="nav"]');
    if (navElLock) navElLock.setAttribute('data-kpb-locked', lockedMap.nav ? 'true' : 'false');
    var footElLock = document.querySelector('footer.site-footer');
    if (footElLock) footElLock.setAttribute('data-kpb-locked', lockedMap.footer ? 'true' : 'false');

    if (state.sections) {
      Object.keys(state.sections).forEach(function(secId) {
        var el = document.querySelector('[data-section="' + secId + '"]');
        if (el) {
          el.classList.toggle('builder-hidden', state.sections[secId].enabled === false);
          el.setAttribute('data-kpb-locked', lockedMap[secId] ? 'true' : 'false');
        }
      });
    }

    var activePath = (document.activeElement && document.activeElement.getAttribute)
      ? (document.activeElement.getAttribute('data-editable') || '')
      : '';
    if (Array.isArray(state.customSections) && activePath.indexOf('customSections.') !== 0) {
      var activeIds = {};
      state.customSections.forEach(function(cs, idx) {
        if (!cs || !cs.id) return;
        activeIds[cs.id] = true;
        var sec = document.querySelector('[data-section="' + cs.id + '"]');
        if (!sec) {
          sec = document.createElement('section');
          sec.id = cs.id;
          sec.setAttribute('data-section', cs.id);
          sec.setAttribute('data-custom-section', 'true');
          var contactEl = document.querySelector('[data-section="contact"]');
          if (contactEl && contactEl.parentNode) {
            contactEl.parentNode.insertBefore(sec, contactEl);
          } else if (container) {
            container.appendChild(sec);
          }
        }
        var layout = cs.layout || 'card';
        var innerBody = '';
        if (layout === 'embed') {
          innerBody = '<div class="kpb-custom-card kpb-custom-layout-embed">' + String(cs.content || '') + '</div>';
        } else if (layout === 'banner') {
          innerBody = '<div class="kpb-custom-layout-banner"><p style="white-space:pre-line;font-size:1.12rem;line-height:1.7;" data-editable="customSections.' + idx + '.content">' + esc(cs.content) + '</p></div>';
        } else if (layout === 'columns') {
          var parts = String(cs.content || '').split(/\\n\\n+/).filter(Boolean);
          innerBody = '<div class="kpb-custom-card kpb-custom-layout-columns" data-editable="customSections.' + idx + '.content">' +
            (parts.length ? parts.map(function(p) { return '<p style="line-height:1.7;">' + esc(p) + '</p>'; }).join('') : esc(cs.content)) +
          '</div>';
        } else {
          var wrapCls = layout === 'split' && cs.image ? 'kpb-custom-card kpb-custom-layout-split' : 'kpb-custom-card';
          innerBody = '<div class="' + wrapCls + '">' +
            (cs.image ? '<div class="kpb-project-media" style="border-radius:12px;" data-photo-slot="customSections.' + idx + '.image"><img class="kpb-project-cover" src="' + esc(cs.image) + '" alt="' + esc(cs.title) + '"></div>' : '') +
            '<p style="white-space:pre-line;line-height:1.75;" data-editable="customSections.' + idx + '.content">' + esc(cs.content) + '</p>' +
          '</div>';
        }
        sec.innerHTML =
          '<div class="kpb-custom-inner">' +
            '<div style="font-size:0.78rem;text-transform:uppercase;letter-spacing:0.14em;color:var(--primary,#6366f1);font-weight:700;margin-bottom:0.4rem;" data-editable="customSections.' + idx + '.eyebrow">' + esc(cs.eyebrow || 'Featured') + '</div>' +
            '<h2 style="font-size:clamp(1.75rem,3vw,2.4rem);font-weight:700;margin-bottom:1.25rem;" data-editable="customSections.' + idx + '.title">' + esc(cs.title) + '</h2>' +
            innerBody +
          '</div>';
        sec.classList.toggle('builder-hidden', cs.enabled === false);
        sec.setAttribute('data-kpb-locked', lockedMap[cs.id] ? 'true' : 'false');
      });

      document.querySelectorAll('[data-custom-section="true"]').forEach(function(sec) {
        if (!activeIds[sec.getAttribute('data-section')]) sec.remove();
      });
    }
  }

  function findTargetElement(sectionId) {
    if (!sectionId) return null;
    if (sectionId === 'nav') return document.querySelector('nav[data-element="nav"]');
    if (sectionId === 'footer') return document.querySelector('footer.site-footer');
    return document.querySelector('[data-section="' + sectionId + '"]');
  }

  function setSelectedVisual(sectionId, photoSlot, shouldScroll) {
    selectedSectionId = sectionId || null;
    selectedPhotoSlot = photoSlot || null;

    document.querySelectorAll('.kpb-selected').forEach(function(node) {
      node.classList.remove('kpb-selected');
    });
    document.querySelectorAll('.kpb-selected-badge, .kpb-float-bar').forEach(function(node) {
      node.remove();
    });

    if (!editMode || window.parent === window) return;

    var secEl = findTargetElement(selectedSectionId);
    if (secEl) {
      secEl.classList.add('kpb-selected');
      var isLocked = secEl.getAttribute('data-kpb-locked') === 'true';
      var isHidden = secEl.classList.contains('builder-hidden');
      var isReorderable = selectedSectionId !== 'nav' && selectedSectionId !== 'footer';

      var badge = document.createElement('span');
      badge.className = 'kpb-selected-badge';
      badge.textContent = (isLocked ? 'Locked: ' : 'Selected: ') + selectedSectionId;
      secEl.appendChild(badge);

      var bar = document.createElement('div');
      bar.className = 'kpb-float-bar';
      var btns = [];
      if (isReorderable) {
        btns.push({ action: 'move-up', label: '↑ Up', title: 'Move section up' });
        btns.push({ action: 'move-down', label: '↓ Down', title: 'Move section down' });
        btns.push({ action: 'toggle-hide', label: isHidden ? 'Show' : 'Hide', title: 'Toggle section visibility' });
        btns.push({ action: 'duplicate', label: 'Duplicate', title: 'Duplicate section as editable block' });
      }
      btns.push({ action: 'toggle-lock', label: isLocked ? 'Unlock' : 'Lock', title: isLocked ? 'Unlock section' : 'Lock section' });
      btns.push({ action: 'inspect', label: 'Design', title: 'Open Inspector' });

      btns.forEach(function(b) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('data-float-action', b.action);
        btn.title = b.title;
        btn.textContent = b.label;
        btn.addEventListener('click', function(ev) {
          ev.preventDefault();
          ev.stopPropagation();
          window.parent.postMessage({
            type: 'builder-action',
            action: b.action,
            sectionId: selectedSectionId
          }, '*');
        });
        bar.appendChild(btn);
      });
      secEl.appendChild(bar);
    }

    var photoEl = null;
    if (selectedPhotoSlot) {
      photoEl = document.querySelector('[data-photo-slot="' + selectedPhotoSlot + '"]');
      if (photoEl) {
        photoEl.classList.add('kpb-selected');
      }
    }

    if (shouldScroll && (photoEl || secEl)) {
      (photoEl || secEl).scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function applyDirectEditOverlays() {
    if (window.parent === window) return;
    document.body.dataset.kpbEditMode = editMode ? 'true' : 'false';

    var overlayStyle = ensureStyleTag('builder-edit-overlays');
    if (!editMode) {
      overlayStyle.textContent = '';
      document.querySelectorAll('[contenteditable]').forEach(function(el) {
        el.removeAttribute('contenteditable');
        el.removeAttribute('spellcheck');
      });
      document.querySelectorAll('.kpb-photo-edit-btn, .kpb-sec-pill, .kpb-selected-badge, .kpb-float-bar').forEach(function(el) {
        el.remove();
      });
      document.querySelectorAll('.kpb-selected').forEach(function(el) {
        el.classList.remove('kpb-selected');
      });
      return;
    }

    overlayStyle.textContent =
      '[data-editable]:hover { outline: 1.5px dashed rgba(6, 182, 212, 0.78); outline-offset: 3px; border-radius: 4px; cursor: text; }\\n' +
      '[data-editable]:focus { outline: 2px solid #06b6d4; outline-offset: 3px; border-radius: 4px; background: rgba(6, 182, 212, 0.08); }\\n' +
      '[data-section], nav[data-element="nav"], footer.site-footer { position: relative; cursor: pointer; }\\n' +
      '[data-section]:hover, nav[data-element="nav"]:hover, footer.site-footer:hover { outline: 1.5px dashed rgba(139, 92, 246, 0.52); outline-offset: -2px; }\\n' +
      '[data-kpb-locked="true"] { outline: 1.5px dashed rgba(245, 158, 11, 0.55) !important; outline-offset: -2px; }\\n' +
      '[data-kpb-locked="true"] [data-editable] { cursor: not-allowed !important; }\\n' +
      '.kpb-selected { outline: 2px solid #06b6d4 !important; outline-offset: -2px; }\\n' +
      '[data-photo-slot].kpb-selected { outline: 2.5px solid #06b6d4 !important; outline-offset: 2px; }\\n' +
      '.kpb-selected-badge { position: absolute; top: 8px; left: 10px; z-index: 620; padding: 3px 9px; border-radius: 999px; background: #06b6d4; color: #042f49; font-family: Inter, sans-serif; font-size: 10px; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase; pointer-events: none; box-shadow: 0 4px 12px rgba(0,0,0,0.35); }\\n' +
      '.kpb-float-bar { position: absolute; top: 8px; right: 12px; z-index: 635; display: inline-flex; flex-wrap: wrap; gap: 4px; padding: 4px; border-radius: 999px; background: rgba(15, 17, 25, 0.94); border: 1px solid rgba(6, 182, 212, 0.65); box-shadow: 0 10px 26px rgba(0,0,0,0.48); font-family: Inter, sans-serif; }\\n' +
      '.kpb-float-bar button { border: none; background: rgba(255,255,255,0.08); color: #f8fafc; font-family: inherit; font-size: 11px; font-weight: 700; padding: 4px 9px; border-radius: 999px; cursor: pointer; line-height: 1.2; white-space: nowrap; }\\n' +
      '.kpb-float-bar button:hover { background: #06b6d4; color: #082f49; }\\n' +
      '.kpb-sec-pill { position: absolute; top: 10px; right: 12px; z-index: 600; display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px; background: rgba(20, 22, 32, 0.92); color: #f3f4f8; border: 1px solid rgba(139, 92, 246, 0.55); font-family: Inter, sans-serif; font-size: 11px; font-weight: 700; cursor: pointer; opacity: 0; transition: opacity 0.15s; box-shadow: 0 6px 18px rgba(0,0,0,0.35); }\\n' +
      '.kpb-selected > .kpb-sec-pill { display: none !important; }\\n' +
      '[data-section]:hover > .kpb-sec-pill, nav[data-element="nav"]:hover > .kpb-sec-pill, footer.site-footer:hover > .kpb-sec-pill { opacity: 1; }\\n' +
      '[data-photo-slot] { position: relative; cursor: pointer; }\\n' +
      '.kpb-photo-edit-btn { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 610; padding: 8px 14px; border-radius: 999px; background: rgba(15, 17, 25, 0.9); color: #ffffff; border: 1.5px solid #06b6d4; font-family: Inter, sans-serif; font-size: 12px; font-weight: 700; cursor: pointer; opacity: 0; transition: opacity 0.16s, transform 0.16s; white-space: nowrap; box-shadow: 0 10px 26px rgba(0,0,0,0.45); }\\n' +
      '[data-photo-slot]:hover .kpb-photo-edit-btn { opacity: 1; }\\n' +
      '.kpb-photo-edit-btn:hover { background: #06b6d4; color: #082f49; }';

    document.querySelectorAll('[data-editable]').forEach(function(el) {
      if (el.closest('[data-kpb-locked="true"]')) {
        el.removeAttribute('contenteditable');
        el.removeAttribute('spellcheck');
      } else {
        el.setAttribute('contenteditable', 'true');
        el.setAttribute('spellcheck', 'false');
      }
    });

    document.querySelectorAll('[data-photo-slot]').forEach(function(wrap) {
      if (wrap.querySelector('.kpb-photo-edit-btn')) return;
      var slot = wrap.getAttribute('data-photo-slot');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'kpb-photo-edit-btn';
      btn.textContent = 'Change Photo';
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        var hostSec = wrap.closest('[data-section]');
        if ((hostSec && hostSec.getAttribute('data-kpb-locked') === 'true') || wrap.closest('[data-kpb-locked="true"]')) {
          var lockedHostId = hostSec ? hostSec.getAttribute('data-section') : null;
          setSelectedVisual(lockedHostId, slot, false);
          window.parent.postMessage({
            type: 'builder-inspect',
            target: { kind: 'section', sectionId: lockedHostId, fieldPath: null }
          }, '*');
          return;
        }
        var hostId = hostSec ? hostSec.getAttribute('data-section') : null;
        setSelectedVisual(hostId, slot, false);
        window.parent.postMessage({ type: 'builder-request-photo', slot: slot }, '*');
      });
      wrap.appendChild(btn);
    });

    document.querySelectorAll('[data-section]').forEach(function(sec) {
      if (sec.querySelector(':scope > .kpb-sec-pill')) return;
      var secId = sec.getAttribute('data-section');
      var pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'kpb-sec-pill';
      pill.textContent = 'Design ' + secId;
      pill.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        setSelectedVisual(secId, null, false);
        window.parent.postMessage({
          type: 'builder-inspect',
          target: { kind: 'section', sectionId: secId, fieldPath: null }
        }, '*');
      });
      sec.appendChild(pill);
    });

    if (selectedSectionId || selectedPhotoSlot) {
      setSelectedVisual(selectedSectionId, selectedPhotoSlot, false);
    }
  }

  var inlineTimer = null;
  document.addEventListener('input', function(e) {
    if (!editMode || window.parent === window) return;
    var el = e.target.closest('[data-editable]');
    if (!el || el.closest('[data-kpb-locked="true"]')) return;
    var pathStr = el.getAttribute('data-editable');
    if (!pathStr) return;
    var val = (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') ? el.value : el.textContent;
    clearTimeout(inlineTimer);
    inlineTimer = setTimeout(function() {
      window.parent.postMessage({ type: 'builder-inline-edit', path: pathStr, value: val }, '*');
    }, 120);
  });

  document.addEventListener('click', function(e) {
    if (!editMode || window.parent === window) return;
    if (e.target.closest('#kpbLightbox, .kpb-photo-edit-btn, .kpb-sec-pill, .kpb-float-bar')) return;

    var clickedAnchor = e.target.closest('a');
    if (clickedAnchor) {
      e.preventDefault();
    }

    var editableEl = e.target.closest('[data-editable]');
    var fieldPath = editableEl ? editableEl.getAttribute('data-editable') : null;

    var photoEl = e.target.closest('[data-photo-slot]');
    if (photoEl) {
      var slot = photoEl.getAttribute('data-photo-slot');
      var hostSec = photoEl.closest('[data-section]');
      var hostId = hostSec ? hostSec.getAttribute('data-section') : null;
      setSelectedVisual(hostId, slot, false);
      window.parent.postMessage({
        type: 'builder-inspect',
        target: { kind: 'photo', slot: slot, sectionId: hostId, fieldPath: fieldPath }
      }, '*');
      return;
    }

    var navEl = e.target.closest('nav[data-element="nav"]');
    if (navEl) {
      setSelectedVisual('nav', null, false);
      window.parent.postMessage({
        type: 'builder-inspect',
        target: { kind: 'nav', sectionId: 'nav', fieldPath: fieldPath }
      }, '*');
      return;
    }

    var footerEl = e.target.closest('footer.site-footer');
    if (footerEl) {
      setSelectedVisual('footer', null, false);
      window.parent.postMessage({
        type: 'builder-inspect',
        target: { kind: 'footer', sectionId: 'footer', fieldPath: fieldPath }
      }, '*');
      return;
    }

    var secEl = e.target.closest('[data-section]');
    if (secEl) {
      var secId = secEl.getAttribute('data-section');
      setSelectedVisual(secId, null, false);
      window.parent.postMessage({
        type: 'builder-inspect',
        target: { kind: 'section', sectionId: secId, fieldPath: fieldPath }
      }, '*');
    }
  });

  var api = {
    hydrateAll: function(state) {
      if (!state) return;
      if (state.theme) applyTheme(state.theme);
      if (state.navigation) applyNavigation(state.navigation);
      renderDynamicLists(state);
      syncSimpleEditableFields(state);
      applyPhotoConfig(state.photo);
      applySectionsAndOrder(state);
      applyBuilderEngine(state.builder, state);
      applySectionStyles(state.sectionStyles);
      applyDirectEditOverlays();
    },
    setEditMode: function(enabled) {
      editMode = Boolean(enabled);
      applyDirectEditOverlays();
    }
  };

  window.builderAPI = api;

  window.addEventListener('message', function(event) {
    var msg = event.data;
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'builder-ping') {
      if (window.parent !== window) {
        window.parent.postMessage({ type: 'builder-ready' }, '*');
      }
    } else if (msg.type === 'builder-hydrate') {
      if (typeof msg.editMode === 'boolean') editMode = msg.editMode;
      api.hydrateAll(msg.state);
    } else if (msg.type === 'builder-set-mode') {
      api.setEditMode(msg.editMode);
    } else if (msg.type === 'builder-highlight-section') {
      setSelectedVisual(msg.sectionId || null, null, Boolean(msg.scroll));
    }
  });

  function boot() {
    applyDirectEditOverlays();
    if (window.parent !== window) {
      window.parent.postMessage({ type: 'builder-ready' }, '*');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
</script>`;
}
