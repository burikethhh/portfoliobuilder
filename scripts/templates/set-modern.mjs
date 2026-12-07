import {
  DEFAULT_PORTRAIT_SVG,
  DEFAULT_ABOUT_PHOTO_SVG,
  headBlock,
  bodyTail,
  initialProjectsMarkup,
  initialHeroTechStripMarkup,
  initialTechStackMarkup,
  initialStatsMarkup,
  initialServicesMarkup,
  initialSkillsMarkup,
  initialExperienceMarkup,
  initialEducationMarkup,
  initialTestimonialsMarkup,
  socialIconsMarkup
} from './template-kit.mjs';

export function buildBentoFolio() {
  const styles = `
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    :root {
      --bg: #0b0d14;
      --tile: rgba(23, 26, 40, 0.88);
      --primary: #38bdf8;
      --secondary: #a855f7;
      --text: #f8fafc;
      --muted: #94a3b8;
      --line: rgba(255, 255, 255, 0.1);
      --border-radius: 20px;
    }
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background:
        radial-gradient(circle at 12% 10%, rgba(56, 189, 248, 0.15), transparent 36%),
        radial-gradient(circle at 86% 18%, rgba(168, 85, 247, 0.15), transparent 36%),
        var(--bg);
      color: var(--text); line-height: 1.65; overflow-x: hidden;
    }
    .container { max-width: 1180px; margin: 0 auto; padding: 0 22px; }
    nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: rgba(11,13,20,0.84); backdrop-filter: blur(18px); border-bottom: 1px solid var(--line); }
    .nav-container { max-width: 1180px; margin: 0 auto; padding: 0.9rem 22px; display: flex; justify-content: space-between; align-items: center; }
    .logo { font-weight: 800; font-size: 1.1rem; background: linear-gradient(90deg, var(--primary), var(--secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .nav-links { display: flex; list-style: none; gap: 1.5rem; }
    .nav-links a { color: var(--muted); text-decoration: none; font-size: 0.88rem; font-weight: 600; }
    .nav-links a:hover { color: var(--text); }
    .menu-toggle { display: none; background: var(--tile); border: 1px solid var(--line); color: var(--text); width: 38px; height: 38px; border-radius: 10px; flex-direction: column; justify-content: center; align-items: center; gap: 4px; cursor: pointer; }
    .menu-toggle span { width: 16px; height: 2px; background: currentColor; }
    .bento-hero { padding: 2.5rem 0 1.5rem; }
    .bento-grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 1rem; }
    .bento-tile { background: var(--tile); border: 1px solid var(--line); border-radius: var(--border-radius); padding: 1.75rem; }
    .span-8 { grid-column: span 8; }
    .span-4 { grid-column: span 4; }
    .span-6 { grid-column: span 6; }
    .avail { display: inline-flex; align-items: center; gap: 7px; padding: 5px 12px; border-radius: 999px; background: rgba(16,185,129,0.14); color: #34d399; font-size: 0.78rem; font-weight: 700; margin-bottom: 1rem; }
    .hero h1 { font-size: clamp(2.4rem, 4.8vw, 3.8rem); font-weight: 800; line-height: 1.07; letter-spacing: -0.03em; margin-bottom: 0.85rem; }
    .kpb-btn-primary { display: inline-flex; padding: 0.85rem 1.45rem; border-radius: 12px; background: linear-gradient(135deg, var(--primary), var(--secondary)); color: #080b12; font-weight: 800; text-decoration: none; border: none; cursor: pointer; }
    .kpb-btn-secondary { display: inline-flex; padding: 0.85rem 1.45rem; border-radius: 12px; border: 1px solid var(--line); color: var(--text); font-weight: 700; text-decoration: none; }
    .bento-portrait { aspect-ratio: 4 / 5; border-radius: 16px; border: 1px solid rgba(56,189,248,0.4); }
    section { padding: 3rem 0; }
    .sec-title { font-size: 1.85rem; font-weight: 800; margin-bottom: 1.25rem; letter-spacing: -0.02em; }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 1rem; }
    .kpb-project-card { background: var(--tile); border: 1px solid var(--line); border-radius: var(--border-radius); overflow: hidden; display: flex; flex-direction: column; }
    .kpb-project-body { padding: 1.35rem; display: flex; flex-direction: column; gap: 0.65rem; flex: 1; }
    .kpb-project-meta { display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--primary); font-weight: 700; }
    .kpb-project-title { font-size: 1.15rem; font-weight: 700; }
    .kpb-project-desc { color: var(--muted); font-size: 0.9rem; }
    .kpb-project-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .kpb-tag { font-size: 0.72rem; padding: 3px 9px; border-radius: 999px; background: rgba(56,189,248,0.12); color: var(--primary); }
    .kpb-project-actions { display: flex; gap: 1rem; margin-top: auto; }
    .kpb-open-case { background: none; border: none; color: var(--primary); font-weight: 700; cursor: pointer; font-family: inherit; }
    .kpb-project-actions a { color: var(--muted); text-decoration: none; font-size: 0.85rem; }
    .cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; }
    .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { background: var(--tile); border: 1px solid var(--line); border-radius: var(--border-radius); padding: 1.35rem; }
    .kpb-stat-val { font-size: 2rem; font-weight: 800; color: var(--primary); }
    .kpb-stat-lbl { font-size: 0.82rem; color: var(--muted); }
    .kpb-service-head, .kpb-skill-top, .kpb-exp-meta, .kpb-edu-meta { display: flex; justify-content: space-between; font-size: 0.82rem; color: var(--primary); font-weight: 700; margin-bottom: 0.45rem; }
    .kpb-skill-bar { height: 6px; background: rgba(255,255,255,0.08); border-radius: 999px; margin-top: 0.7rem; overflow: hidden; }
    .kpb-skill-fill { height: 100%; background: linear-gradient(90deg, var(--primary), var(--secondary)); }
    .bento-form { display: grid; gap: 0.85rem; }
    .bento-form input, .bento-form textarea { width: 100%; padding: 0.85rem 1rem; border-radius: 12px; background: var(--bg); border: 1px solid var(--line); color: var(--text); font-family: inherit; }
    .bento-form textarea { min-height: 110px; }
    footer.site-footer { padding: 2.25rem 0; text-align: center; color: var(--muted); border-top: 1px solid var(--line); margin-top: 1.5rem; }
    @media (max-width: 860px) {
      .span-8, .span-4, .span-6 { grid-column: span 12; }
      .menu-toggle { display: flex; }
      .nav-links { position: fixed; top: 0; right: -100%; width: 240px; height: 100vh; flex-direction: column; padding: 5rem 1.5rem; background: #10131e; transition: right 0.25s; }
      .nav-links.active { right: 0; }
    }
  `;

  return `${headBlock({
    title: 'Alex Rivera — Bento Folio',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
    themeColor: '#0b0d14',
    styles
  })}
<body>
  <header>
    <nav data-element="nav" aria-label="Main navigation">
      <div class="nav-container">
        <div class="logo" data-editable="brand.brandMark">Alex Rivera</div>
        <button type="button" class="menu-toggle" id="menuToggle" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <ul class="nav-links" id="navMenu">
          <li><a href="#hero">Bento</a></li>
          <li><a href="#projects">Work</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  </header>

  <main data-sections-root>
    <section class="hero bento-hero" id="hero" data-section="hero">
      <div class="container bento-grid">
        <div class="bento-tile span-8" style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="avail" data-availability-badge data-editable="brand.availabilityText">Available for select builds</div>
            <h1 data-editable="hero.headline">Modular digital craft built for modern startups.</h1>
            <p style="color:var(--muted);max-width:600px;margin-bottom:1.75rem;" data-editable="hero.subheadline">Full-stack engineer and UI architect designing Bento-grade interfaces, payment rails, and scalable systems.</p>
          </div>
          <div style="display:flex;gap:0.85rem;flex-wrap:wrap;align-items:center;">
            <a href="#projects" class="kpb-btn-primary" data-cta="primary"><span data-editable="hero.primaryCtaLabel">Explore Projects</span></a>
            <a href="#contact" class="kpb-btn-secondary" data-cta="secondary"><span data-editable="hero.secondaryCtaLabel">Hire Me</span></a>
          </div>
          <div class="kpb-tech-strip" data-hero-tech-strip>${initialHeroTechStripMarkup()}</div>
        </div>
        <div class="bento-tile span-4" style="display:flex;flex-direction:column;gap:0.75rem;">
          <div class="kpb-portrait-wrap bento-portrait" data-photo-slot="profilePic">
            <img class="kpb-portrait-img" data-slot="profilePic" src="${DEFAULT_PORTRAIT_SVG}" alt="Portrait">
          </div>
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;color:var(--muted);">
            <span data-editable="hero.eyebrow">Product Engineer</span>
            <span data-editable="contact.location">Manila, PH</span>
          </div>
        </div>
      </div>
    </section>

    <section id="about" data-section="about">
      <div class="container bento-grid">
        <div class="bento-tile span-6">
          <h2 class="sec-title" data-editable="about.heading">Behind the Grid</h2>
          <p style="color:var(--muted);margin-bottom:0.85rem;" data-editable="about.story">I combine visual restraint with pragmatic full-stack engineering to launch reliable digital products quickly.</p>
          <p style="color:var(--muted);" data-editable="about.extendedBio">Focused on TypeScript, React, Vite, and seamless user conversion flows.</p>
        </div>
        <div class="bento-tile span-6" style="display:grid;gap:1rem;">
          <div class="kpb-portrait-wrap" style="aspect-ratio:16/9;border-radius:14px;" data-photo-slot="aboutPic">
            <img class="kpb-portrait-img" src="${DEFAULT_ABOUT_PHOTO_SVG}" alt="Workspace">
          </div>
          <div class="cards-grid" data-list="stats">${initialStatsMarkup()}</div>
        </div>
      </div>
    </section>

    <section id="techstack" data-section="techstack"><div class="container"><h2 class="sec-title" data-editable="techStack.heading">Technologies &amp; Stack</h2>${initialTechStackMarkup('cards3d', 'brand')}</div></section>
    <section id="projects" data-section="projects"><div class="container"><h2 class="sec-title">Featured Case Studies</h2><div class="projects-grid" data-list="projects">${initialProjectsMarkup()}</div></div></section>
    <section id="services" data-section="services"><div class="container"><h2 class="sec-title">Services</h2><div class="cards-grid" data-list="services">${initialServicesMarkup()}</div></div></section>
    <section id="skills" data-section="skills"><div class="container"><h2 class="sec-title">Core Stack</h2><div class="cards-grid" data-list="skills">${initialSkillsMarkup()}</div></div></section>
    <section id="experience" data-section="experience"><div class="container"><h2 class="sec-title">Experience</h2><div class="cards-grid" data-list="experience">${initialExperienceMarkup()}</div></div></section>
    <section id="education" data-section="education"><div class="container"><h2 class="sec-title">Education</h2><div class="cards-grid" data-list="education">${initialEducationMarkup()}</div></div></section>
    <section id="testimonials" data-section="testimonials"><div class="container"><h2 class="sec-title">Testimonials</h2><div class="cards-grid" data-list="testimonials">${initialTestimonialsMarkup()}</div></div></section>

    <section id="contact" data-section="contact">
      <div class="container bento-grid">
        <div class="bento-tile span-6">
          <h2 class="sec-title" data-editable="contact.heading">Let&apos;s Collaborate</h2>
          <p style="color:var(--muted);margin-bottom:1.25rem;" data-editable="contact.subheading">Reach out for product builds, sprints, or advisory.</p>
          <p style="margin-bottom:0.65rem;"><strong>Email:</strong> <a href="mailto:alex@example.com" data-contact-link="email" data-editable="contact.email" style="color:var(--primary);">alex@example.com</a></p>
          <p style="margin-bottom:0.65rem;"><strong>Phone:</strong> <a href="tel:+639175550142" data-contact-link="phone" data-editable="contact.phone" style="color:var(--text);">+63 917 555 0142</a></p>
          <p style="margin-bottom:1.25rem;"><strong>Location:</strong> <span data-editable="contact.location">Manila, Philippines</span></p>
          <div style="display:flex;gap:1rem;font-size:1.1rem;">${socialIconsMarkup()}</div>
        </div>
        <div class="bento-tile span-6">
          <form class="bento-form" id="portfolioContactForm">
            <input type="text" placeholder="Your Name" required>
            <input type="email" placeholder="Your Email" required>
            <textarea placeholder="Tell me about your build..." required></textarea>
            <button type="submit" class="kpb-btn-primary" data-editable="contact.ctaButtonText">Send Message</button>
            <p id="contactFeedback" style="display:none;font-size:0.88rem;"></p>
          </form>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer"><div class="container">&copy; <span class="current-year">2026</span> <span data-editable="footer.copyrightName">Alex Rivera</span> · <span data-editable="footer.tagline">Bento Folio</span></div></footer>
${bodyTail('#38bdf8')}`;
}

export function buildNightframeDev() {
  const styles = `
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    :root {
      --bg: #07090e;
      --surface: #10141f;
      --primary: #3b82f6;
      --secondary: #10b981;
      --text: #f1f5f9;
      --muted: #94a3b8;
      --line: rgba(148, 163, 184, 0.14);
      --border-radius: 14px;
    }
    body {
      font-family: 'Inter', sans-serif;
      background-color: var(--bg);
      background-image: linear-gradient(rgba(59,130,246,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.05) 1px, transparent 1px);
      background-size: 40px 40px;
      color: var(--text); line-height: 1.65; overflow-x: hidden;
    }
    .mono { font-family: 'JetBrains Mono', monospace; }
    .container { max-width: 1140px; margin: 0 auto; padding: 0 22px; }
    nav[data-element="nav"] {
      position: sticky; top: 14px; z-index: 1000;
      width: min(1096px, calc(100% - 28px)); margin: 14px auto 0;
      background: rgba(16, 20, 31, 0.85); backdrop-filter: blur(18px);
      border: 1px solid var(--line); border-radius: 999px;
    }
    .nav-container { padding: 0.72rem 1.35rem; display: flex; justify-content: space-between; align-items: center; }
    .logo { font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 0.96rem; color: var(--text); }
    .nav-links { display: flex; list-style: none; gap: 1.4rem; }
    .nav-links a { font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; color: var(--muted); text-decoration: none; }
    .nav-links a:hover { color: var(--primary); }
    .menu-toggle { display: none; background: var(--surface); border: 1px solid var(--line); color: var(--text); width: 38px; height: 38px; border-radius: 999px; flex-direction: column; justify-content: center; align-items: center; gap: 4px; cursor: pointer; }
    .menu-toggle span { width: 16px; height: 2px; background: currentColor; }
    .hero { padding: 4.5rem 0 3.5rem; }
    .hero-panel { display: grid; grid-template-columns: 1.25fr 0.75fr; gap: 2.5rem; align-items: center; background: rgba(16, 20, 31, 0.78); border: 1px solid var(--line); border-radius: 20px; padding: 2.5rem; }
    .dev-badge { display: inline-flex; align-items: center; gap: 8px; padding: 4px 12px; border-radius: 8px; background: rgba(59,130,246,0.14); border: 1px solid rgba(59,130,246,0.35); color: #93c5fd; font-family: 'JetBrains Mono', monospace; font-size: 0.78rem; margin-bottom: 1rem; }
    .hero h1 { font-size: clamp(2.4rem, 4.8vw, 3.8rem); font-weight: 800; line-height: 1.08; letter-spacing: -0.03em; margin-bottom: 0.9rem; }
    .kpb-btn-primary { display: inline-flex; padding: 0.85rem 1.45rem; border-radius: 10px; background: var(--primary); color: #fff; font-weight: 700; text-decoration: none; border: none; cursor: pointer; font-size: 0.9rem; }
    .kpb-btn-secondary { display: inline-flex; padding: 0.85rem 1.45rem; border-radius: 10px; border: 1px solid var(--line); color: var(--text); font-weight: 600; text-decoration: none; font-size: 0.9rem; }
    .dev-portrait { aspect-ratio: 1 / 1; border-radius: 18px; border: 1px solid rgba(59,130,246,0.4); }
    section { padding: 3.5rem 0; }
    .sec-title { font-size: 1.8rem; font-weight: 800; margin-bottom: 1.35rem; }
    .sec-title::before { content: '// '; color: var(--primary); font-family: 'JetBrains Mono', monospace; }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 1rem; }
    .kpb-project-card { background: var(--surface); border: 1px solid var(--line); border-radius: var(--border-radius); overflow: hidden; display: flex; flex-direction: column; }
    .kpb-project-body { padding: 1.35rem; display: flex; flex-direction: column; gap: 0.65rem; flex: 1; }
    .kpb-project-meta { display: flex; justify-content: space-between; font-family: 'JetBrains Mono', monospace; font-size: 0.76rem; color: var(--secondary); }
    .kpb-project-title { font-size: 1.15rem; font-weight: 700; }
    .kpb-project-desc { color: var(--muted); font-size: 0.9rem; }
    .kpb-project-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .kpb-tag { font-family: 'JetBrains Mono', monospace; font-size: 0.72rem; padding: 3px 8px; border-radius: 6px; background: rgba(59,130,246,0.12); color: #93c5fd; }
    .kpb-project-actions { display: flex; gap: 1rem; margin-top: auto; }
    .kpb-open-case { background: none; border: none; color: var(--primary); font-weight: 700; cursor: pointer; font-family: inherit; }
    .kpb-project-actions a { color: var(--muted); text-decoration: none; font-size: 0.85rem; }
    .cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; }
    .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { background: var(--surface); border: 1px solid var(--line); border-radius: var(--border-radius); padding: 1.35rem; }
    .kpb-stat-val { font-family: 'JetBrains Mono', monospace; font-size: 2rem; font-weight: 800; color: var(--secondary); }
    .kpb-stat-lbl { font-size: 0.82rem; color: var(--muted); }
    .kpb-service-head, .kpb-skill-top, .kpb-exp-meta, .kpb-edu-meta { display: flex; justify-content: space-between; font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; color: var(--primary); margin-bottom: 0.45rem; }
    .kpb-skill-bar { height: 6px; background: rgba(255,255,255,0.08); border-radius: 999px; margin-top: 0.7rem; overflow: hidden; }
    .kpb-skill-fill { height: 100%; background: linear-gradient(90deg, var(--primary), var(--secondary)); }
    .dev-form { display: grid; gap: 0.85rem; }
    .dev-form input, .dev-form textarea { width: 100%; padding: 0.85rem 1rem; border-radius: 10px; background: var(--bg); border: 1px solid var(--line); color: var(--text); font-family: 'JetBrains Mono', monospace; font-size: 0.88rem; }
    .dev-form textarea { min-height: 110px; }
    footer.site-footer { padding: 2.25rem 0; text-align: center; color: var(--muted); font-family: 'JetBrains Mono', monospace; font-size: 0.82rem; border-top: 1px solid var(--line); }
    @media (max-width: 820px) {
      .hero-panel { grid-template-columns: 1fr; padding: 1.5rem; }
      .menu-toggle { display: flex; }
      .nav-links { position: fixed; top: 68px; right: -100%; width: 240px; flex-direction: column; padding: 1.5rem; background: var(--surface); border-radius: 16px; border: 1px solid var(--line); transition: right 0.25s; }
      .nav-links.active { right: 14px; }
    }
  `;

  return `${headBlock({
    title: 'Alex Rivera — Nightframe Dev',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap',
    themeColor: '#07090e',
    styles
  })}
<body>
  <header>
    <nav data-element="nav" aria-label="Main navigation">
      <div class="nav-container">
        <div class="logo">&lt;<span data-editable="brand.brandMark">Alex Rivera</span> /&gt;</div>
        <button type="button" class="menu-toggle" id="menuToggle" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <ul class="nav-links" id="navMenu">
          <li><a href="#hero">init</a></li>
          <li><a href="#projects">builds</a></li>
          <li><a href="#skills">stack</a></li>
          <li><a href="#experience">log</a></li>
          <li><a href="#contact">ping</a></li>
        </ul>
      </div>
    </nav>
  </header>

  <main data-sections-root>
    <section class="hero" id="hero" data-section="hero">
      <div class="container">
        <div class="hero-panel">
          <div>
            <div class="dev-badge" data-availability-badge data-editable="brand.availabilityText">status: open_to_collaborate</div>
            <h1 data-editable="hero.headline">Full-Stack Engineer shipping fast, resilient web systems.</h1>
            <p style="color:var(--muted);margin-bottom:1.65rem;" data-editable="hero.subheadline">Architecting TypeScript frontends, payment APIs, and scalable cloud tools with zero bloat.</p>
            <div style="display:flex;gap:0.85rem;flex-wrap:wrap;">
              <a href="#projects" class="kpb-btn-primary" data-cta="primary"><span data-editable="hero.primaryCtaLabel">View Builds</span></a>
              <a href="#contact" class="kpb-btn-secondary" data-cta="secondary"><span data-editable="hero.secondaryCtaLabel">Contact</span></a>
            </div>
            <div class="kpb-tech-strip" data-hero-tech-strip>${initialHeroTechStripMarkup()}</div>
          </div>
          <div class="kpb-portrait-wrap dev-portrait" data-photo-slot="profilePic">
            <img class="kpb-portrait-img" data-slot="profilePic" src="${DEFAULT_PORTRAIT_SVG}" alt="Developer Portrait">
          </div>
        </div>
      </div>
    </section>

    <section id="techstack" data-section="techstack"><div class="container"><h2 class="sec-title" data-editable="techStack.heading">Technologies &amp; Stack</h2>${initialTechStackMarkup('terminal', 'brand')}</div></section>
    <section id="projects" data-section="projects"><div class="container"><h2 class="sec-title">Featured Builds</h2><div class="projects-grid" data-list="projects">${initialProjectsMarkup()}</div></div></section>
    <section id="about" data-section="about"><div class="container"><h2 class="sec-title" data-editable="about.heading">System Specs</h2><p style="color:var(--muted);margin-bottom:1.25rem;" data-editable="about.story">Building reliable software infrastructure, developer tools, and fast interactive interfaces.</p><div class="cards-grid" data-list="stats">${initialStatsMarkup()}</div></div></section>
    <section id="services" data-section="services"><div class="container"><h2 class="sec-title">Engineering Services</h2><div class="cards-grid" data-list="services">${initialServicesMarkup()}</div></div></section>
    <section id="skills" data-section="skills"><div class="container"><h2 class="sec-title">Tech Stack</h2><div class="cards-grid" data-list="skills">${initialSkillsMarkup()}</div></div></section>
    <section id="experience" data-section="experience"><div class="container"><h2 class="sec-title">Changelog</h2><div class="cards-grid" data-list="experience">${initialExperienceMarkup()}</div></div></section>
    <section id="education" data-section="education"><div class="container"><h2 class="sec-title">Education</h2><div class="cards-grid" data-list="education">${initialEducationMarkup()}</div></div></section>
    <section id="testimonials" data-section="testimonials"><div class="container"><h2 class="sec-title">Peer Reviews</h2><div class="cards-grid" data-list="testimonials">${initialTestimonialsMarkup()}</div></div></section>

    <section id="contact" data-section="contact">
      <div class="container">
        <h2 class="sec-title" data-editable="contact.heading">Open Socket</h2>
        <div class="cards-grid">
          <div class="kpb-service-card">
            <p class="mono" style="margin-bottom:0.75rem;">email: <a href="mailto:alex@example.com" data-contact-link="email" data-editable="contact.email" style="color:var(--primary);">alex@example.com</a></p>
            <p class="mono" style="margin-bottom:0.75rem;">tel: <a href="tel:+639175550142" data-contact-link="phone" data-editable="contact.phone" style="color:var(--text);">+63 917 555 0142</a></p>
            <p class="mono" style="margin-bottom:1.25rem;">loc: <span data-editable="contact.location">Manila, Philippines</span></p>
            <div style="display:flex;gap:1rem;">${socialIconsMarkup()}</div>
          </div>
          <div class="kpb-service-card">
            <form class="dev-form" id="portfolioContactForm">
              <input type="text" placeholder="sender_name" required>
              <input type="email" placeholder="sender@domain.dev" required>
              <textarea placeholder="message_payload" required></textarea>
              <button type="submit" class="kpb-btn-primary" data-editable="contact.ctaButtonText">Transmit</button>
              <p id="contactFeedback" style="display:none;font-size:0.86rem;"></p>
            </form>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer"><div class="container">&copy; <span class="current-year">2026</span> <span data-editable="footer.copyrightName">Alex Rivera</span> · <span data-editable="footer.tagline">Nightframe Dev</span></div></footer>
${bodyTail('#10b981')}`;
}

export function buildNordicAir() {
  const styles = `
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    :root {
      --bg: #f3f6fb;
      --glass: rgba(255, 255, 255, 0.78);
      --primary: #2563eb;
      --secondary: #0ea5e9;
      --text: #0f172a;
      --muted: #475569;
      --border: rgba(255, 255, 255, 0.9);
      --border-radius: 22px;
    }
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background:
        radial-gradient(circle at 12% 14%, rgba(147, 197, 253, 0.55), transparent 40%),
        radial-gradient(circle at 86% 20%, rgba(165, 243, 252, 0.58), transparent 42%),
        var(--bg);
      color: var(--text); line-height: 1.65; overflow-x: hidden;
    }
    .container { max-width: 1140px; margin: 0 auto; padding: 0 22px; }
    nav[data-element="nav"] { position: sticky; top: 14px; z-index: 1000; width: min(1096px, calc(100% - 28px)); margin: 14px auto 0; background: var(--glass); backdrop-filter: blur(20px); border: 1px solid var(--border); border-radius: 999px; box-shadow: 0 10px 30px rgba(15,23,42,0.06); }
    .nav-container { padding: 0.75rem 1.45rem; display: flex; justify-content: space-between; align-items: center; }
    .logo { font-weight: 800; font-size: 1.04rem; }
    .nav-links { display: flex; list-style: none; gap: 1.5rem; }
    .nav-links a { color: var(--muted); text-decoration: none; font-size: 0.88rem; font-weight: 600; }
    .nav-links a:hover { color: var(--primary); }
    .menu-toggle { display: none; background: #fff; border: 1px solid rgba(15,23,42,0.1); width: 38px; height: 38px; border-radius: 999px; flex-direction: column; justify-content: center; align-items: center; gap: 4px; cursor: pointer; }
    .menu-toggle span { width: 16px; height: 2px; background: var(--text); }
    .hero { padding: 3.5rem 0; }
    .glass-hero { background: var(--glass); backdrop-filter: blur(24px); border: 1px solid var(--border); border-radius: 28px; padding: 3rem; display: grid; grid-template-columns: 1.25fr 0.75fr; gap: 2.5rem; align-items: center; box-shadow: 0 22px 60px rgba(15,23,42,0.07); }
    .pill { display: inline-block; padding: 5px 12px; border-radius: 999px; background: rgba(37,99,235,0.1); color: var(--primary); font-weight: 700; font-size: 0.8rem; margin-bottom: 1rem; }
    .hero h1 { font-size: clamp(2.4rem, 4.8vw, 3.9rem); font-weight: 800; line-height: 1.07; letter-spacing: -0.03em; margin-bottom: 0.85rem; }
    .kpb-btn-primary { display: inline-flex; padding: 0.88rem 1.55rem; border-radius: 999px; background: linear-gradient(135deg, var(--primary), var(--secondary)); color: #fff; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
    .kpb-btn-secondary { display: inline-flex; padding: 0.88rem 1.55rem; border-radius: 999px; background: #fff; color: var(--text); font-weight: 700; text-decoration: none; border: 1px solid rgba(15,23,42,0.08); }
    .air-portrait { aspect-ratio: 1 / 1; border-radius: 26px; box-shadow: 0 18px 44px rgba(15,23,42,0.12); }
    section { padding: 3rem 0; }
    .sec-title { font-size: 1.9rem; font-weight: 800; letter-spacing: -0.02em; margin-bottom: 1.35rem; }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 1.15rem; }
    .kpb-project-card, .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { background: var(--glass); backdrop-filter: blur(20px); border: 1px solid var(--border); border-radius: var(--border-radius); box-shadow: 0 12px 32px rgba(15,23,42,0.05); }
    .kpb-project-card { overflow: hidden; display: flex; flex-direction: column; }
    .kpb-project-body { padding: 1.35rem; display: flex; flex-direction: column; gap: 0.65rem; flex: 1; }
    .kpb-project-meta { display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--primary); font-weight: 700; }
    .kpb-project-title { font-size: 1.15rem; font-weight: 700; }
    .kpb-project-desc { color: var(--muted); font-size: 0.9rem; }
    .kpb-project-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .kpb-tag { font-size: 0.74rem; padding: 3px 9px; border-radius: 999px; background: rgba(37,99,235,0.1); color: var(--primary); font-weight: 600; }
    .kpb-project-actions { display: flex; gap: 1rem; margin-top: auto; }
    .kpb-open-case { background: none; border: none; color: var(--primary); font-weight: 700; cursor: pointer; font-family: inherit; }
    .kpb-project-actions a { color: var(--muted); text-decoration: none; font-size: 0.85rem; }
    .cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; }
    .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { padding: 1.45rem; }
    .kpb-stat-val { font-size: 2rem; font-weight: 800; color: var(--primary); }
    .kpb-stat-lbl { font-size: 0.84rem; color: var(--muted); }
    .kpb-service-head, .kpb-skill-top, .kpb-exp-meta, .kpb-edu-meta { display: flex; justify-content: space-between; color: var(--primary); font-weight: 700; font-size: 0.82rem; margin-bottom: 0.45rem; }
    .kpb-skill-bar { height: 6px; background: rgba(15,23,42,0.08); border-radius: 999px; margin-top: 0.7rem; overflow: hidden; }
    .kpb-skill-fill { height: 100%; background: linear-gradient(90deg, var(--primary), var(--secondary)); }
    .air-form { display: grid; gap: 0.85rem; }
    .air-form input, .air-form textarea { width: 100%; padding: 0.85rem 1rem; border-radius: 14px; background: rgba(255,255,255,0.9); border: 1px solid rgba(15,23,42,0.1); font-family: inherit; }
    .air-form textarea { min-height: 110px; }
    footer.site-footer { padding: 2.25rem 0; text-align: center; color: var(--muted); font-size: 0.88rem; }
    @media (max-width: 820px) {
      .glass-hero { grid-template-columns: 1fr; padding: 1.75rem; }
      .menu-toggle { display: flex; }
      .nav-links { position: fixed; top: 68px; right: -100%; width: 240px; flex-direction: column; padding: 1.5rem; background: rgba(255,255,255,0.96); border-radius: 20px; box-shadow: 0 20px 40px rgba(0,0,0,0.12); transition: right 0.25s; }
      .nav-links.active { right: 14px; }
    }
  `;

  return `${headBlock({
    title: 'Alex Rivera — Nordic Air',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
    themeColor: '#f3f6fb',
    styles
  })}
<body>
  <header>
    <nav data-element="nav" aria-label="Main navigation">
      <div class="nav-container">
        <div class="logo" data-editable="brand.brandMark">Alex Rivera</div>
        <button type="button" class="menu-toggle" id="menuToggle" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <ul class="nav-links" id="navMenu">
          <li><a href="#hero">Home</a></li>
          <li><a href="#projects">Work</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  </header>

  <main data-sections-root>
    <section class="hero" id="hero" data-section="hero">
      <div class="container">
        <div class="glass-hero">
          <div>
            <span class="pill" data-availability-badge data-editable="brand.availabilityText">Available for Product Teams</span>
            <h1 data-editable="hero.headline">Designing calm interfaces that feel effortless.</h1>
            <p style="color:var(--muted);margin-bottom:1.65rem;" data-editable="hero.subheadline">Product designer and frontend engineer crafting crisp consumer apps and thoughtful web systems.</p>
            <div style="display:flex;gap:0.85rem;flex-wrap:wrap;">
              <a href="#projects" class="kpb-btn-primary" data-cta="primary"><span data-editable="hero.primaryCtaLabel">View Case Studies</span></a>
              <a href="#contact" class="kpb-btn-secondary" data-cta="secondary"><span data-editable="hero.secondaryCtaLabel">Say Hello</span></a>
            </div>
            <div class="kpb-tech-strip" data-hero-tech-strip>${initialHeroTechStripMarkup()}</div>
          </div>
          <div class="kpb-portrait-wrap air-portrait" data-photo-slot="profilePic">
            <img class="kpb-portrait-img" data-slot="profilePic" src="${DEFAULT_PORTRAIT_SVG}" alt="Portrait">
          </div>
        </div>
      </div>
    </section>

    <section id="techstack" data-section="techstack"><div class="container"><h2 class="sec-title" data-editable="techStack.heading">Technologies &amp; Stack</h2>${initialTechStackMarkup('pills', 'brand')}</div></section>
    <section id="projects" data-section="projects"><div class="container"><h2 class="sec-title">Selected Case Studies</h2><div class="projects-grid" data-list="projects">${initialProjectsMarkup()}</div></div></section>
    <section id="about" data-section="about"><div class="container"><h2 class="sec-title" data-editable="about.heading">About</h2><p style="color:var(--muted);margin-bottom:1.25rem;" data-editable="about.story">Human-centered UX paired with clean React &amp; TypeScript execution.</p><div class="cards-grid" data-list="stats">${initialStatsMarkup()}</div></div></section>
    <section id="services" data-section="services"><div class="container"><h2 class="sec-title">Services</h2><div class="cards-grid" data-list="services">${initialServicesMarkup()}</div></div></section>
    <section id="skills" data-section="skills"><div class="container"><h2 class="sec-title">Skills</h2><div class="cards-grid" data-list="skills">${initialSkillsMarkup()}</div></div></section>
    <section id="experience" data-section="experience"><div class="container"><h2 class="sec-title">Experience</h2><div class="cards-grid" data-list="experience">${initialExperienceMarkup()}</div></div></section>
    <section id="education" data-section="education"><div class="container"><h2 class="sec-title">Education</h2><div class="cards-grid" data-list="education">${initialEducationMarkup()}</div></div></section>
    <section id="testimonials" data-section="testimonials"><div class="container"><h2 class="sec-title">Client Notes</h2><div class="cards-grid" data-list="testimonials">${initialTestimonialsMarkup()}</div></div></section>

    <section id="contact" data-section="contact">
      <div class="container">
        <div class="cards-grid">
          <div class="kpb-service-card">
            <h2 class="sec-title" data-editable="contact.heading">Connect</h2>
            <p style="margin-bottom:0.75rem;"><strong>Email:</strong> <a href="mailto:alex@example.com" data-contact-link="email" data-editable="contact.email" style="color:var(--primary);">alex@example.com</a></p>
            <p style="margin-bottom:0.75rem;"><strong>Phone:</strong> <a href="tel:+639175550142" data-contact-link="phone" data-editable="contact.phone" style="color:var(--text);">+63 917 555 0142</a></p>
            <p style="margin-bottom:1.25rem;"><strong>Location:</strong> <span data-editable="contact.location">Manila, Philippines</span></p>
            <div style="display:flex;gap:1rem;">${socialIconsMarkup()}</div>
          </div>
          <div class="kpb-service-card">
            <form class="air-form" id="portfolioContactForm">
              <input type="text" placeholder="Your Name" required>
              <input type="email" placeholder="Your Email" required>
              <textarea placeholder="Tell me about your project..." required></textarea>
              <button type="submit" class="kpb-btn-primary" data-editable="contact.ctaButtonText">Send Note</button>
              <p id="contactFeedback" style="display:none;font-size:0.88rem;"></p>
            </form>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer"><div class="container">&copy; <span class="current-year">2026</span> <span data-editable="footer.copyrightName">Alex Rivera</span> · <span data-editable="footer.tagline">Nordic Air</span></div></footer>
${bodyTail('#2563eb')}`;
}

export function buildWarmAtelier() {
  const styles = `
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    :root {
      --bg: #f5efe6;
      --surface: #fbf8f3;
      --primary: #b45309;
      --secondary: #0f766e;
      --text: #1f1916;
      --muted: #655b52;
      --rule: rgba(31, 25, 22, 0.14);
      --border-radius: 16px;
    }
    body { font-family: 'Plus Jakarta Sans', sans-serif; background: var(--bg); color: var(--text); line-height: 1.65; overflow-x: hidden; }
    h1, h2 { font-family: 'Playfair Display', Georgia, serif; }
    .container { max-width: 1160px; margin: 0 auto; padding: 0 24px; }
    nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: rgba(245,239,230,0.92); backdrop-filter: blur(12px); border-bottom: 1px solid var(--rule); }
    .nav-container { max-width: 1160px; margin: 0 auto; padding: 1rem 24px; display: flex; justify-content: space-between; align-items: center; }
    .logo { font-family: 'Playfair Display', serif; font-size: 1.55rem; font-weight: 700; color: var(--text); }
    .nav-links { display: flex; list-style: none; gap: 1.6rem; }
    .nav-links a { color: var(--muted); text-decoration: none; font-size: 0.9rem; font-weight: 600; }
    .nav-links a:hover { color: var(--primary); }
    .menu-toggle { display: none; background: var(--surface); border: 1px solid var(--rule); width: 40px; height: 40px; border-radius: 10px; flex-direction: column; justify-content: center; align-items: center; gap: 4px; cursor: pointer; }
    .menu-toggle span { width: 17px; height: 2px; background: var(--text); }
    .hero { padding: 4.5rem 0; border-bottom: 1px solid var(--rule); }
    .hero-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 3.5rem; align-items: center; }
    .warm-tag { display: inline-block; font-size: 0.8rem; font-weight: 700; color: var(--primary); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 0.9rem; }
    .hero h1 { font-size: clamp(2.8rem, 5.4vw, 4.6rem); line-height: 1.05; margin-bottom: 1rem; }
    .kpb-btn-primary { display: inline-flex; padding: 0.9rem 1.65rem; border-radius: 999px; background: var(--primary); color: #fff; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
    .kpb-btn-secondary { display: inline-flex; padding: 0.9rem 1.65rem; border-radius: 999px; border: 1px solid var(--rule); color: var(--text); font-weight: 700; text-decoration: none; }
    .arch-portrait { aspect-ratio: 3 / 4; border-radius: 999px 999px 20px 20px; border: 2px solid rgba(180,83,9,0.28); }
    section { padding: 4rem 0; border-bottom: 1px solid var(--rule); }
    .sec-title { font-size: clamp(1.9rem, 3.6vw, 2.75rem); margin-bottom: 1.6rem; }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 1.25rem; }
    .kpb-project-card, .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { background: var(--surface); border: 1px solid var(--rule); border-radius: var(--border-radius); }
    .kpb-project-card { overflow: hidden; display: flex; flex-direction: column; }
    .kpb-project-body { padding: 1.4rem; display: flex; flex-direction: column; gap: 0.65rem; flex: 1; }
    .kpb-project-meta { display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--primary); font-weight: 700; }
    .kpb-project-title { font-family: 'Playfair Display', serif; font-size: 1.45rem; }
    .kpb-project-desc { color: var(--muted); font-size: 0.92rem; }
    .kpb-project-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .kpb-tag { font-size: 0.74rem; padding: 3px 9px; border-radius: 999px; background: var(--bg); border: 1px solid var(--rule); }
    .kpb-project-actions { display: flex; gap: 1rem; margin-top: auto; }
    .kpb-open-case { background: none; border: none; color: var(--primary); font-weight: 700; cursor: pointer; font-family: inherit; }
    .kpb-project-actions a { color: var(--muted); text-decoration: none; font-size: 0.85rem; }
    .cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; }
    .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { padding: 1.4rem; }
    .kpb-stat-val { font-family: 'Playfair Display', serif; font-size: 2.3rem; color: var(--primary); }
    .kpb-stat-lbl { color: var(--muted); font-size: 0.84rem; }
    .kpb-service-head, .kpb-skill-top, .kpb-exp-meta, .kpb-edu-meta { display: flex; justify-content: space-between; color: var(--primary); font-weight: 700; font-size: 0.82rem; margin-bottom: 0.45rem; }
    .kpb-skill-bar { height: 5px; background: rgba(31,25,22,0.1); border-radius: 999px; margin-top: 0.7rem; }
    .kpb-skill-fill { height: 100%; background: var(--primary); }
    .warm-form { display: grid; gap: 0.85rem; }
    .warm-form input, .warm-form textarea { width: 100%; padding: 0.85rem 1rem; border-radius: 12px; background: #fff; border: 1px solid var(--rule); font-family: inherit; }
    .warm-form textarea { min-height: 110px; }
    footer.site-footer { padding: 2.25rem 0; text-align: center; color: var(--muted); font-size: 0.88rem; }
    @media (max-width: 820px) {
      .hero-grid { grid-template-columns: 1fr; }
      .menu-toggle { display: flex; }
      .nav-links { position: fixed; top: 0; right: -100%; width: 240px; height: 100vh; flex-direction: column; padding: 5rem 1.5rem; background: var(--surface); border-left: 1px solid var(--rule); transition: right 0.25s; }
      .nav-links.active { right: 0; }
    }
  `;

  return `${headBlock({
    title: 'Alex Rivera — Warm Atelier',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
    themeColor: '#f5efe6',
    styles
  })}
<body>
  <header>
    <nav data-element="nav" aria-label="Main navigation">
      <div class="nav-container">
        <div class="logo" data-editable="brand.brandMark">Alex Rivera</div>
        <button type="button" class="menu-toggle" id="menuToggle" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <ul class="nav-links" id="navMenu">
          <li><a href="#hero">Atelier</a></li>
          <li><a href="#projects">Works</a></li>
          <li><a href="#about">Story</a></li>
          <li><a href="#services">Offerings</a></li>
          <li><a href="#contact">Inquire</a></li>
        </ul>
      </div>
    </nav>
  </header>

  <main data-sections-root>
    <section class="hero" id="hero" data-section="hero">
      <div class="container hero-grid">
        <div>
          <span class="warm-tag" data-availability-badge data-editable="brand.availabilityText">Brand &amp; Product Studio · Open Q2</span>
          <h1 data-editable="hero.headline">Human-warm software &amp; tactile brand worlds.</h1>
          <p style="color:var(--muted);font-size:1.06rem;max-width:560px;margin-bottom:1.75rem;" data-editable="hero.subheadline">Crafting inviting digital spaces, editorial storefronts, and responsive web applications.</p>
          <div style="display:flex;gap:0.85rem;flex-wrap:wrap;">
            <a href="#projects" class="kpb-btn-primary" data-cta="primary"><span data-editable="hero.primaryCtaLabel">Explore Selected Works</span></a>
            <a href="#contact" class="kpb-btn-secondary" data-cta="secondary"><span data-editable="hero.secondaryCtaLabel">Book Discovery Call</span></a>
          </div>
          <div class="kpb-tech-strip" data-hero-tech-strip>${initialHeroTechStripMarkup()}</div>
        </div>
        <div class="kpb-portrait-wrap arch-portrait" data-photo-slot="profilePic">
          <img class="kpb-portrait-img" data-slot="profilePic" src="${DEFAULT_PORTRAIT_SVG}" alt="Portrait">
        </div>
      </div>
    </section>

    <section id="techstack" data-section="techstack"><div class="container"><h2 class="sec-title" data-editable="techStack.heading">Technologies &amp; Stack</h2>${initialTechStackMarkup('minimal', 'accent')}</div></section>
    <section id="projects" data-section="projects"><div class="container"><h2 class="sec-title">Featured Projects</h2><div class="projects-grid" data-list="projects">${initialProjectsMarkup()}</div></div></section>
    <section id="about" data-section="about"><div class="container"><h2 class="sec-title" data-editable="about.heading">Philosophy</h2><p style="color:var(--muted);margin-bottom:1.25rem;" data-editable="about.story">Warm typography, clear pacing, and reliable full-stack delivery.</p><div class="cards-grid" data-list="stats">${initialStatsMarkup()}</div></div></section>
    <section id="services" data-section="services"><div class="container"><h2 class="sec-title">Services</h2><div class="cards-grid" data-list="services">${initialServicesMarkup()}</div></div></section>
    <section id="skills" data-section="skills"><div class="container"><h2 class="sec-title">Capabilities</h2><div class="cards-grid" data-list="skills">${initialSkillsMarkup()}</div></div></section>
    <section id="experience" data-section="experience"><div class="container"><h2 class="sec-title">Experience</h2><div class="cards-grid" data-list="experience">${initialExperienceMarkup()}</div></div></section>
    <section id="education" data-section="education"><div class="container"><h2 class="sec-title">Education</h2><div class="cards-grid" data-list="education">${initialEducationMarkup()}</div></div></section>
    <section id="testimonials" data-section="testimonials"><div class="container"><h2 class="sec-title">Client Words</h2><div class="cards-grid" data-list="testimonials">${initialTestimonialsMarkup()}</div></div></section>

    <section id="contact" data-section="contact">
      <div class="container">
        <div class="cards-grid">
          <div class="kpb-service-card">
            <h2 class="sec-title" data-editable="contact.heading">Let&apos;s Talk</h2>
            <p style="margin-bottom:0.75rem;"><strong>Email:</strong> <a href="mailto:alex@example.com" data-contact-link="email" data-editable="contact.email" style="color:var(--primary);">alex@example.com</a></p>
            <p style="margin-bottom:0.75rem;"><strong>Phone:</strong> <a href="tel:+639175550142" data-contact-link="phone" data-editable="contact.phone" style="color:var(--text);">+63 917 555 0142</a></p>
            <p style="margin-bottom:1.25rem;"><strong>Studio:</strong> <span data-editable="contact.location">Manila, Philippines</span></p>
            <div style="display:flex;gap:1rem;">${socialIconsMarkup()}</div>
          </div>
          <div class="kpb-service-card">
            <form class="warm-form" id="portfolioContactForm">
              <input type="text" placeholder="Your Name" required>
              <input type="email" placeholder="Your Email" required>
              <textarea placeholder="Project goals..." required></textarea>
              <button type="submit" class="kpb-btn-primary" data-editable="contact.ctaButtonText">Send Message</button>
              <p id="contactFeedback" style="display:none;font-size:0.88rem;"></p>
            </form>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer"><div class="container">&copy; <span class="current-year">2026</span> <span data-editable="footer.copyrightName">Alex Rivera</span> · <span data-editable="footer.tagline">Warm Atelier</span></div></footer>
${bodyTail('#b45309')}`;
}
