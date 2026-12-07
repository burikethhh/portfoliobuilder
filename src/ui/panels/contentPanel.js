import { escAttr, escHtml } from './utils.js';

export function renderContentPanel(container, { state, store, onPreviewSync, onOpenSectionModal }) {
  const brand = state.brand || {};
  const hero = state.hero || {};
  const about = state.about || {};
  const contact = state.contact || {};
  const socials = state.socialLinks || {};
  const footer = state.footer || {};

  container.innerHTML = `
    <div class="panel-section">
      <div class="panel-heading">Identity &amp; Availability</div>
      <div class="field-group">
        <label class="field-label">Your Name / Brand Logo</label>
        <input type="text" class="studio-input" data-path="brand.brandMark" value="${escAttr(brand.brandMark)}">
      </div>
      <label class="toggle-row">
        <span>Show availability badge</span>
        <input type="checkbox" id="availEnabledToggle" ${brand.availabilityEnabled !== false ? 'checked' : ''}>
      </label>
      <div class="field-group">
        <label class="field-label">Availability Badge Text</label>
        <input type="text" class="studio-input" data-path="brand.availabilityText" value="${escAttr(brand.availabilityText)}">
      </div>
    </div>

    <div class="panel-section">
      <div class="panel-heading">Hero Copy &amp; Buttons</div>
      <div class="field-group">
        <label class="field-label">Role / Eyebrow Tag</label>
        <input type="text" class="studio-input" data-path="hero.eyebrow" value="${escAttr(hero.eyebrow)}">
      </div>
      <div class="field-group">
        <label class="field-label">Main Headline</label>
        <textarea class="studio-textarea" data-path="hero.headline" style="min-height:68px;">${escHtml(hero.headline)}</textarea>
      </div>
      <div class="field-group">
        <label class="field-label">Subheadline Intro</label>
        <textarea class="studio-textarea" data-path="hero.subheadline">${escHtml(hero.subheadline)}</textarea>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <div class="field-group">
          <label class="field-label">Primary Button</label>
          <input type="text" class="studio-input" data-path="hero.primaryCtaLabel" value="${escAttr(hero.primaryCtaLabel)}">
        </div>
        <div class="field-group">
          <label class="field-label">Primary Link</label>
          <input type="text" class="studio-input" data-path="hero.primaryCtaHref" value="${escAttr(hero.primaryCtaHref)}">
        </div>
        <div class="field-group">
          <label class="field-label">Secondary Button</label>
          <input type="text" class="studio-input" data-path="hero.secondaryCtaLabel" value="${escAttr(hero.secondaryCtaLabel)}">
        </div>
        <div class="field-group">
          <label class="field-label">Secondary Link</label>
          <input type="text" class="studio-input" data-path="hero.secondaryCtaHref" value="${escAttr(hero.secondaryCtaHref)}">
        </div>
      </div>
      <div class="field-group">
        <label class="field-label">Resume / CV PDF Link <span class="field-hint">Optional</span></label>
        <input type="url" class="studio-input" data-path="hero.resumeUrl" value="${escAttr(hero.resumeUrl)}" placeholder="https://example.com/cv.pdf">
      </div>
      <div class="field-group">
        <label class="field-label">Marquee / Discipline Ticker <span class="field-hint">Comma-separated</span></label>
        <input type="text" class="studio-input" data-path="hero.marqueeItems" value="${escAttr(hero.marqueeItems)}">
      </div>
    </div>

    <div class="panel-section">
      <div class="panel-heading">About Story</div>
      <div class="field-group">
        <label class="field-label">About Heading</label>
        <input type="text" class="studio-input" data-path="about.heading" value="${escAttr(about.heading)}">
      </div>
      <div class="field-group">
        <label class="field-label">Primary Narrative</label>
        <textarea class="studio-textarea" data-path="about.story">${escHtml(about.story)}</textarea>
      </div>
      <div class="field-group">
        <label class="field-label">Extended Bio</label>
        <textarea class="studio-textarea" data-path="about.extendedBio">${escHtml(about.extendedBio)}</textarea>
      </div>
      <button type="button" class="btn-ghost" data-quick-sec="about" style="width:100%;justify-content:center;font-size:0.78rem;">
        <i class="fas fa-chart-simple"></i> Edit 3 Key Metrics (${(about.stats || []).length})
      </button>
    </div>

    <div class="panel-section">
      <div class="panel-heading">Portfolio Lists &amp; Case Studies</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;">
        <button type="button" class="btn-ghost" data-quick-sec="projects" style="justify-content:flex-start;font-size:0.78rem;">
          <i class="fas fa-folder-open"></i> Projects (${(state.projects || []).length})
        </button>
        <button type="button" class="btn-ghost" data-quick-sec="services" style="justify-content:flex-start;font-size:0.78rem;">
          <i class="fas fa-briefcase"></i> Services (${(state.services || []).length})
        </button>
        <button type="button" class="btn-ghost" data-quick-sec="skills" style="justify-content:flex-start;font-size:0.78rem;">
          <i class="fas fa-code"></i> Skills (${(state.skills || []).length})
        </button>
        <button type="button" class="btn-ghost" data-quick-sec="experience" style="justify-content:flex-start;font-size:0.78rem;">
          <i class="fas fa-building"></i> Experience (${(state.experience || []).length})
        </button>
        <button type="button" class="btn-ghost" data-quick-sec="education" style="justify-content:flex-start;font-size:0.78rem;">
          <i class="fas fa-graduation-cap"></i> Education (${(state.education || []).length})
        </button>
        <button type="button" class="btn-ghost" data-quick-sec="testimonials" style="justify-content:flex-start;font-size:0.78rem;">
          <i class="fas fa-quote-left"></i> Reviews (${(state.testimonials || []).length})
        </button>
      </div>
    </div>

    <div class="panel-section">
      <div class="panel-heading">Contact &amp; Footer</div>
      <div class="field-group">
        <label class="field-label">Contact Heading</label>
        <input type="text" class="studio-input" data-path="contact.heading" value="${escAttr(contact.heading)}">
      </div>
      <div class="field-group">
        <label class="field-label">Contact Subheading</label>
        <input type="text" class="studio-input" data-path="contact.subheading" value="${escAttr(contact.subheading)}">
      </div>
      <div class="field-group">
        <label class="field-label">Contact Email</label>
        <input type="email" class="studio-input" data-path="contact.email" id="contactEmailInput" value="${escAttr(contact.email)}">
        <div class="field-error" id="contactEmailErr">Enter a valid email address</div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <div class="field-group">
          <label class="field-label">Phone</label>
          <input type="tel" class="studio-input" data-path="contact.phone" value="${escAttr(contact.phone)}">
        </div>
        <div class="field-group">
          <label class="field-label">Location</label>
          <input type="text" class="studio-input" data-path="contact.location" value="${escAttr(contact.location)}">
        </div>
      </div>
      <div class="field-group">
        <label class="field-label">Form Button Text</label>
        <input type="text" class="studio-input" data-path="contact.ctaButtonText" value="${escAttr(contact.ctaButtonText)}">
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <div class="field-group">
          <label class="field-label">Footer Name</label>
          <input type="text" class="studio-input" data-path="footer.copyrightName" value="${escAttr(footer.copyrightName)}">
        </div>
        <div class="field-group">
          <label class="field-label">Footer Tagline</label>
          <input type="text" class="studio-input" data-path="footer.tagline" value="${escAttr(footer.tagline)}">
        </div>
      </div>
    </div>

    <div class="panel-section">
      <div class="panel-heading">Social Links</div>
      <div class="field-group">
        <label class="field-label">GitHub</label>
        <input type="url" class="studio-input" data-path="socialLinks.github" value="${escAttr(socials.github)}">
      </div>
      <div class="field-group">
        <label class="field-label">LinkedIn</label>
        <input type="url" class="studio-input" data-path="socialLinks.linkedin" value="${escAttr(socials.linkedin)}">
      </div>
      <div class="field-group">
        <label class="field-label">Twitter / X</label>
        <input type="url" class="studio-input" data-path="socialLinks.twitter" value="${escAttr(socials.twitter)}">
      </div>
      <div class="field-group">
        <label class="field-label">Dribbble / Behance</label>
        <input type="url" class="studio-input" data-path="socialLinks.dribbble" value="${escAttr(socials.dribbble)}">
      </div>
      <div class="field-group">
        <label class="field-label">Instagram</label>
        <input type="url" class="studio-input" data-path="socialLinks.instagram" value="${escAttr(socials.instagram)}">
      </div>
      <div class="field-group">
        <label class="field-label">Personal Website</label>
        <input type="url" class="studio-input" data-path="socialLinks.website" value="${escAttr(socials.website)}">
      </div>
    </div>
  `;

  container.querySelector('#availEnabledToggle')?.addEventListener('change', (e) => {
    store.setByPath('brand.availabilityEnabled', e.target.checked);
    onPreviewSync();
  });

  container.querySelectorAll('[data-path]').forEach((inp) => {
    inp.addEventListener('input', () => {
      const path = inp.dataset.path;
      const val = inp.value;
      if (path === 'contact.email') {
        const valid = !val.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
        container.querySelector('#contactEmailErr')?.classList.toggle('visible', !valid);
        if (!valid) return;
      }
      store.setByPath(path, val);
      onPreviewSync();
    });
  });

  container.querySelectorAll('[data-quick-sec]').forEach((btn) => {
    btn.addEventListener('click', () => onOpenSectionModal?.(btn.dataset.quickSec));
  });
}
