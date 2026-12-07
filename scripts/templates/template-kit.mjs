import {
  DEFAULT_PORTRAIT_SVG,
  DEFAULT_ABOUT_PHOTO_SVG,
  CASE_STUDY_COVERS
} from '../../src/shared/defaultMedia.js';
import { DEFAULT_TECH_STACK_ITEMS } from '../../src/shared/techStacks.js';
import {
  STUDIO_BASE_CSS,
  LIGHTBOX_HTML,
  getTemplateInteractionScript,
  getBuilderApiScript
} from './shared-runtime.mjs';

export { DEFAULT_PORTRAIT_SVG, DEFAULT_ABOUT_PHOTO_SVG, CASE_STUDY_COVERS };

export function headBlock({ title, fontsHref, themeColor, styles, description }) {
  const safeDesc = String(
    description || `${title} — Editable portfolio website crafted in Keth Portfolio Studio.`
  ).replace(/"/g, '&quot;');
  return `<!DOCTYPE html>
<html lang="en" data-builder="ready">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${safeDesc}">
  <meta name="kpb-v3" content="true">
  <meta name="theme-color" content="${themeColor}">
  <title>${title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="${fontsHref}" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <style>
${styles}
  </style>
  ${STUDIO_BASE_CSS}
</head>`;
}

export function bodyTail(accentColor) {
  return `
  ${LIGHTBOX_HTML}
  ${getTemplateInteractionScript(accentColor)}
  ${getBuilderApiScript()}
</body>
</html>`;
}

export function initialProjectsMarkup() {
  const sample = [
    {
      title: 'Apex Telemetry Engine',
      client: 'Northstar Cloud',
      year: '2026',
      category: 'SaaS Product',
      desc: 'Real-time analytics workspace processing 40k events/sec with zero-latency filtering.',
      outcome: 'Reduced diagnostic latency by 64% across 18 enterprise teams.',
      tags: ['TypeScript', 'React', 'WebSockets'],
      img: CASE_STUDY_COVERS[0]
    },
    {
      title: 'Maison Editorial Store',
      client: 'Atelier Aurelia',
      year: '2025',
      category: 'Commerce',
      desc: 'High-fashion editorial storefront blending print-grade typography with 1-click checkout.',
      outcome: 'Lifted mobile checkout conversion by 38% in Q1.',
      tags: ['Next.js', 'PayMongo', 'Motion'],
      img: CASE_STUDY_COVERS[1]
    },
    {
      title: 'PulsePay Mobile Wallet',
      client: 'Veloce Fintech',
      year: '2025',
      category: 'Fintech App',
      desc: 'Biometric mobile payments app connecting GCash, Maya, and instant QR settlements.',
      outcome: 'Scaled cleanly to 120k active monthly merchants.',
      tags: ['React Native', 'Node.js', 'Crypto'],
      img: CASE_STUDY_COVERS[2]
    },
    {
      title: 'Prism Token Architecture',
      client: 'Kinetix Studio',
      year: '2024',
      category: 'Design System',
      desc: 'Multi-brand Figma-to-CSS token pipeline uniting 12 digital products.',
      outcome: 'Cut UI delivery cycles in half across 4 product squads.',
      tags: ['Design Systems', 'Vite', 'AST'],
      img: CASE_STUDY_COVERS[3]
    }
  ];

  return sample
    .map(
      (p, i) => `
    <article class="kpb-project-card"
      data-case-title="${p.title}"
      data-case-client="${p.client}"
      data-case-year="${p.year}"
      data-case-category="${p.category}"
      data-case-desc="${p.desc}"
      data-case-outcome="${p.outcome}"
      data-case-tags="${p.tags.join(',')}"
      data-case-image="${p.img}"
      data-case-live="https://example.com"
      data-case-repo="https://github.com">
      <div class="kpb-project-media" data-photo-slot="projects.${i}.image">
        <img class="kpb-project-cover" src="${p.img}" alt="${p.title}">
      </div>
      <div class="kpb-project-body">
        <div class="kpb-project-meta">
          <span data-editable="projects.${i}.client">${p.client}</span>
          <span data-editable="projects.${i}.year">${p.year}</span>
        </div>
        <h3 class="kpb-project-title" data-editable="projects.${i}.title">${p.title}</h3>
        <p class="kpb-project-desc" data-editable="projects.${i}.description">${p.desc}</p>
        <div class="kpb-project-tags">${p.tags.map((t) => `<span class="kpb-tag">${t}</span>`).join('')}</div>
        <div class="kpb-project-actions">
          <button type="button" class="kpb-open-case">Case Study &rarr;</button>
          <a href="https://example.com" target="_blank" rel="noopener noreferrer">Live</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">Code</a>
        </div>
      </div>
    </article>`
    )
    .join('\n');
}

export function initialStatsMarkup() {
  return `
    <div class="kpb-stat-item"><div class="kpb-stat-val" data-editable="about.stats.0.value">7+</div><div class="kpb-stat-lbl" data-editable="about.stats.0.label">Years Experience</div></div>
    <div class="kpb-stat-item"><div class="kpb-stat-val" data-editable="about.stats.1.value">42</div><div class="kpb-stat-lbl" data-editable="about.stats.1.label">Shipped Products</div></div>
    <div class="kpb-stat-item"><div class="kpb-stat-val" data-editable="about.stats.2.value">99%</div><div class="kpb-stat-lbl" data-editable="about.stats.2.label">Client Satisfaction</div></div>`;
}

export function initialServicesMarkup() {
  return `
    <div class="kpb-service-card"><div class="kpb-service-head"><span class="kpb-service-num">01</span><span class="kpb-service-price" data-editable="services.0.priceTag">From ₱25k</span></div><h3 data-editable="services.0.title">Product UI/UX &amp; Prototyping</h3><p data-editable="services.0.description">End-to-end interface architecture, interactive prototypes, and high-converting design systems.</p></div>
    <div class="kpb-service-card"><div class="kpb-service-head"><span class="kpb-service-num">02</span><span class="kpb-service-price" data-editable="services.1.priceTag">From ₱40k</span></div><h3 data-editable="services.1.title">Full-Stack Web Engineering</h3><p data-editable="services.1.description">Fast, scalable React, Vite, and Node.js applications with payment &amp; API integrations.</p></div>
    <div class="kpb-service-card"><div class="kpb-service-head"><span class="kpb-service-num">03</span><span class="kpb-service-price" data-editable="services.2.priceTag">Retainer</span></div><h3 data-editable="services.2.title">Design System &amp; Speed Audits</h3><p data-editable="services.2.description">Core Web Vitals tuning, accessibility compliance, and component library refactoring.</p></div>`;
}

export function initialSkillsMarkup() {
  return `
    <div class="kpb-skill-item"><div class="kpb-skill-top"><span class="kpb-skill-name" data-editable="skills.0.name">TypeScript &amp; React</span><span class="kpb-skill-pct">95%</span></div><div class="kpb-skill-meta" data-editable="skills.0.category">Frontend</div><div class="kpb-skill-bar"><div class="kpb-skill-fill" style="width:95%"></div></div></div>
    <div class="kpb-skill-item"><div class="kpb-skill-top"><span class="kpb-skill-name" data-editable="skills.1.name">UI Systems &amp; Figma</span><span class="kpb-skill-pct">92%</span></div><div class="kpb-skill-meta" data-editable="skills.1.category">Design</div><div class="kpb-skill-bar"><div class="kpb-skill-fill" style="width:92%"></div></div></div>
    <div class="kpb-skill-item"><div class="kpb-skill-top"><span class="kpb-skill-name" data-editable="skills.2.name">Node.js &amp; Payments</span><span class="kpb-skill-pct">89%</span></div><div class="kpb-skill-meta" data-editable="skills.2.category">Backend</div><div class="kpb-skill-bar"><div class="kpb-skill-fill" style="width:89%"></div></div></div>
    <div class="kpb-skill-item"><div class="kpb-skill-top"><span class="kpb-skill-name" data-editable="skills.3.name">Motion &amp; Web Perf</span><span class="kpb-skill-pct">90%</span></div><div class="kpb-skill-meta" data-editable="skills.3.category">Craft</div><div class="kpb-skill-bar"><div class="kpb-skill-fill" style="width:90%"></div></div></div>`;
}

export function initialExperienceMarkup() {
  return `
    <div class="kpb-exp-item"><div class="kpb-exp-meta"><span class="kpb-exp-company" data-editable="experience.0.company">Northstar Digital</span><span class="kpb-exp-period" data-editable="experience.0.period">2022 — Present</span></div><h3 data-editable="experience.0.role">Lead Product Engineer</h3><p data-editable="experience.0.description">Directed flagship SaaS products, multi-gateway payment suites, and design token systems.</p></div>
    <div class="kpb-exp-item"><div class="kpb-exp-meta"><span class="kpb-exp-company" data-editable="experience.1.company">Studio Vanguard</span><span class="kpb-exp-period" data-editable="experience.1.period">2019 — 2022</span></div><h3 data-editable="experience.1.role">Senior Frontend Developer</h3><p data-editable="experience.1.description">Engineered interactive editorial web applications with 99+ Lighthouse performance.</p></div>`;
}

export function initialEducationMarkup() {
  return `
    <div class="kpb-edu-item"><div class="kpb-edu-meta"><span data-editable="education.0.school">University of Technology</span><span data-editable="education.0.year">2015 — 2019</span></div><h3 data-editable="education.0.degree">B.S. Computer Science</h3><p data-editable="education.0.description">Focused on Human-Computer Interaction, distributed web systems, and software design.</p></div>`;
}

export function initialTestimonialsMarkup() {
  return `
    <blockquote class="kpb-testimonial-card"><p class="kpb-quote" data-editable="testimonials.0.quote">&ldquo;Rare combination of editorial visual taste and razor-sharp engineering delivery.&rdquo;</p><footer class="kpb-quote-author"><strong data-editable="testimonials.0.author">Elena Vance</strong><span data-editable="testimonials.0.role">VP Product, Northstar</span></footer></blockquote>
    <blockquote class="kpb-testimonial-card"><p class="kpb-quote" data-editable="testimonials.1.quote">&ldquo;Doubled our onboarding completion within three weeks of launching the redesign.&rdquo;</p><footer class="kpb-quote-author"><strong data-editable="testimonials.1.author">Marco Reyes</strong><span data-editable="testimonials.1.role">Founder, Veloce</span></footer></blockquote>`;
}

export function initialHeroTechStripMarkup() {
  return DEFAULT_TECH_STACK_ITEMS.slice(0, 8)
    .map(
      (it) =>
        `<span class="kpb-hero-tech-pill" style="--tech-color:${it.color};"><i class="${it.iconClass}" aria-hidden="true"></i> ${it.name}</span>`
    )
    .join('');
}

export function initialTechStackMarkup(displayStyle = 'cards3d', colorMode = 'brand') {
  const cards = DEFAULT_TECH_STACK_ITEMS.map(
    (it, idx) =>
      `<div class="kpb-tech-item" style="--tech-color:${it.color};">` +
      `<div class="kpb-tech-icon"><i class="${it.iconClass}" aria-hidden="true"></i></div>` +
      `<div class="kpb-tech-meta">` +
      `<span class="kpb-tech-name" data-editable="techStack.items.${idx}.name">${it.name}</span>` +
      `<span class="kpb-tech-lvl" data-editable="techStack.items.${idx}.level">${it.level}</span>` +
      `</div></div>`
  ).join('');
  return `<div class="kpb-tech-grid kpb-tech-style-${displayStyle} kpb-tech-color-${colorMode}" data-list="techstack">${cards}</div>`;
}

export function socialIconsMarkup() {
  return `
    <a href="https://linkedin.com" data-social-link="linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i class="fab fa-linkedin-in" aria-hidden="true"></i></a>
    <a href="https://github.com" data-social-link="github" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i class="fab fa-github" aria-hidden="true"></i></a>
    <a href="https://twitter.com" data-social-link="twitter" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><i class="fab fa-twitter" aria-hidden="true"></i></a>
    <a href="https://dribbble.com" data-social-link="dribbble" target="_blank" rel="noopener noreferrer" aria-label="Dribbble"><i class="fab fa-dribbble" aria-hidden="true"></i></a>
    <a href="https://instagram.com" data-social-link="instagram" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fab fa-instagram" aria-hidden="true"></i></a>
    <a href="https://example.com" data-social-link="website" target="_blank" rel="noopener noreferrer" aria-label="Website"><i class="fas fa-globe" aria-hidden="true"></i></a>`;
}
