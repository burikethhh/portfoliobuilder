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

export function buildMariqAgency() {
  const styles = `
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    :root {
      --bg: #0d0c14;
      --surface: #161524;
      --primary: #6366f1;
      --secondary: #bef264;
      --text: #fffffe;
      --muted: #a7a9be;
      --line: rgba(255, 255, 255, 0.1);
      --border-radius: 18px;
    }
    body { font-family: 'Inter', sans-serif; background: var(--bg); color: var(--text); line-height: 1.65; overflow-x: hidden; }
    h1, h2, .logo { font-family: 'Space Grotesk', sans-serif; }
    .container { max-width: 1180px; margin: 0 auto; padding: 0 24px; }
    nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: rgba(13,12,20,0.88); backdrop-filter: blur(16px); border-bottom: 1px solid var(--line); }
    .nav-container { max-width: 1180px; margin: 0 auto; padding: 0.95rem 24px; display: flex; justify-content: space-between; align-items: center; }
    .logo { font-size: 1.25rem; font-weight: 700; display: flex; align-items: center; gap: 8px; }
    .lime-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--secondary); display: inline-block; }
    .nav-links { display: flex; list-style: none; gap: 1.6rem; }
    .nav-links a { color: var(--muted); text-decoration: none; font-size: 0.9rem; font-weight: 600; }
    .nav-links a:hover { color: var(--secondary); }
    .menu-toggle { display: none; background: var(--surface); border: 1px solid var(--line); color: var(--text); width: 40px; height: 40px; border-radius: 10px; flex-direction: column; justify-content: center; align-items: center; gap: 4px; cursor: pointer; }
    .menu-toggle span { width: 17px; height: 2px; background: currentColor; }
    .hero { padding: 4.5rem 0; background: radial-gradient(circle at 82% 20%, rgba(99,102,241,0.22), transparent 45%); border-bottom: 1px solid var(--line); }
    .hero-grid { display: grid; grid-template-columns: 1.25fr 0.75fr; gap: 3rem; align-items: center; }
    .pill { display: inline-flex; align-items: center; gap: 8px; padding: 5px 14px; border-radius: 999px; background: rgba(190,242,100,0.14); color: var(--secondary); font-weight: 700; font-size: 0.8rem; margin-bottom: 1.1rem; }
    .hero h1 { font-size: clamp(2.6rem, 5.4vw, 4.5rem); line-height: 1.03; letter-spacing: -0.03em; margin-bottom: 1rem; }
    .kpb-btn-primary { display: inline-flex; padding: 0.92rem 1.7rem; border-radius: 999px; background: var(--secondary); color: #0d0c14; font-weight: 800; text-decoration: none; border: none; cursor: pointer; }
    .kpb-btn-secondary { display: inline-flex; padding: 0.92rem 1.7rem; border-radius: 999px; border: 1px solid var(--line); color: var(--text); font-weight: 700; text-decoration: none; }
    .agency-portrait { aspect-ratio: 4 / 5; border-radius: 22px; border: 2px solid var(--primary); }
    section { padding: 4rem 0; border-bottom: 1px solid var(--line); }
    .sec-title { font-size: clamp(1.9rem, 3.6vw, 2.75rem); margin-bottom: 1.5rem; }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(295px, 1fr)); gap: 1.25rem; }
    .kpb-project-card, .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { background: var(--surface); border: 1px solid var(--line); border-radius: var(--border-radius); }
    .kpb-project-card { overflow: hidden; display: flex; flex-direction: column; }
    .kpb-project-body { padding: 1.4rem; display: flex; flex-direction: column; gap: 0.65rem; flex: 1; }
    .kpb-project-meta { display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--secondary); font-weight: 700; }
    .kpb-project-title { font-size: 1.25rem; font-weight: 700; }
    .kpb-project-desc { color: var(--muted); font-size: 0.9rem; }
    .kpb-project-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .kpb-tag { font-size: 0.72rem; padding: 3px 9px; border-radius: 999px; background: rgba(99,102,241,0.18); color: #c7d2fe; }
    .kpb-project-actions { display: flex; gap: 1rem; margin-top: auto; }
    .kpb-open-case { background: none; border: none; color: var(--secondary); font-weight: 700; cursor: pointer; font-family: inherit; }
    .kpb-project-actions a { color: var(--muted); text-decoration: none; font-size: 0.85rem; }
    .cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; }
    .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { padding: 1.45rem; }
    .kpb-stat-val { font-family: 'Space Grotesk', sans-serif; font-size: 2.2rem; font-weight: 700; color: var(--secondary); }
    .kpb-stat-lbl { color: var(--muted); font-size: 0.84rem; }
    .kpb-service-head, .kpb-skill-top, .kpb-exp-meta, .kpb-edu-meta { display: flex; justify-content: space-between; color: var(--secondary); font-weight: 700; font-size: 0.82rem; margin-bottom: 0.45rem; }
    .kpb-skill-bar { height: 6px; background: rgba(255,255,255,0.08); border-radius: 999px; margin-top: 0.7rem; overflow: hidden; }
    .kpb-skill-fill { height: 100%; background: linear-gradient(90deg, var(--primary), var(--secondary)); }
    .agency-form { display: grid; gap: 0.85rem; }
    .agency-form input, .agency-form textarea { width: 100%; padding: 0.85rem 1rem; border-radius: 12px; background: var(--bg); border: 1px solid var(--line); color: var(--text); font-family: inherit; }
    .agency-form textarea { min-height: 110px; }
    footer.site-footer { padding: 2.25rem 0; text-align: center; color: var(--muted); font-size: 0.88rem; }
    @media (max-width: 820px) {
      .hero-grid { grid-template-columns: 1fr; }
      .menu-toggle { display: flex; }
      .nav-links { position: fixed; top: 0; right: -100%; width: 240px; height: 100vh; flex-direction: column; padding: 5rem 1.5rem; background: var(--surface); border-left: 1px solid var(--line); transition: right 0.25s; }
      .nav-links.active { right: 0; }
    }
  `;

  return `${headBlock({
    title: 'Alex Rivera — Mariq Agency',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap',
    themeColor: '#0d0c14',
    styles
  })}
<body>
  <header>
    <nav data-element="nav" aria-label="Main navigation">
      <div class="nav-container">
        <div class="logo"><span class="lime-dot"></span><span data-editable="brand.brandMark">Alex Rivera</span></div>
        <button type="button" class="menu-toggle" id="menuToggle" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <ul class="nav-links" id="navMenu">
          <li><a href="#hero">Studio</a></li>
          <li><a href="#services">Packages</a></li>
          <li><a href="#projects">Showreel</a></li>
          <li><a href="#testimonials">Reviews</a></li>
          <li><a href="#contact">Book</a></li>
        </ul>
      </div>
    </nav>
  </header>

  <main data-sections-root>
    <section class="hero" id="hero" data-section="hero">
      <div class="container hero-grid">
        <div>
          <div class="pill" data-availability-badge><span class="lime-dot"></span><span data-editable="brand.availabilityText">2 Sprint Slots Open This Month</span></div>
          <h1 data-editable="hero.headline">High-velocity product sprints for funded founders.</h1>
          <p style="color:var(--muted);font-size:1.06rem;max-width:560px;margin-bottom:1.75rem;" data-editable="hero.subheadline">From brand system to shipped full-stack launch in weeks, not quarters.</p>
          <div style="display:flex;gap:0.85rem;flex-wrap:wrap;">
            <a href="#projects" class="kpb-btn-primary" data-cta="primary"><span data-editable="hero.primaryCtaLabel">See Case Studies</span></a>
            <a href="#contact" class="kpb-btn-secondary" data-cta="secondary"><span data-editable="hero.secondaryCtaLabel">Book Discovery Sprint</span></a>
          </div>
          <div class="kpb-tech-strip" data-hero-tech-strip>${initialHeroTechStripMarkup()}</div>
        </div>
        <div class="kpb-portrait-wrap agency-portrait" data-photo-slot="profilePic">
          <img class="kpb-portrait-img" data-slot="profilePic" src="${DEFAULT_PORTRAIT_SVG}" alt="Founder Portrait">
        </div>
      </div>
    </section>

    <section id="techstack" data-section="techstack"><div class="container"><h2 class="sec-title" data-editable="techStack.heading">Technologies &amp; Stack</h2>${initialTechStackMarkup('cards3d', 'brand')}</div></section>
    <section id="services" data-section="services"><div class="container"><h2 class="sec-title">Studio Packages</h2><div class="cards-grid" data-list="services">${initialServicesMarkup()}</div></div></section>
    <section id="projects" data-section="projects"><div class="container"><h2 class="sec-title">Featured Case Studies</h2><div class="projects-grid" data-list="projects">${initialProjectsMarkup()}</div></div></section>
    <section id="about" data-section="about"><div class="container"><h2 class="sec-title" data-editable="about.heading">Why Founders Partner With Us</h2><p style="color:var(--muted);margin-bottom:1.25rem;" data-editable="about.story">Senior-only design and engineering execution focused on conversion, clarity, and speed.</p><div class="cards-grid" data-list="stats">${initialStatsMarkup()}</div></div></section>
    <section id="skills" data-section="skills"><div class="container"><h2 class="sec-title">Capabilities</h2><div class="cards-grid" data-list="skills">${initialSkillsMarkup()}</div></div></section>
    <section id="experience" data-section="experience"><div class="container"><h2 class="sec-title">Track Record</h2><div class="cards-grid" data-list="experience">${initialExperienceMarkup()}</div></div></section>
    <section id="education" data-section="education"><div class="container"><h2 class="sec-title">Credentials</h2><div class="cards-grid" data-list="education">${initialEducationMarkup()}</div></div></section>
    <section id="testimonials" data-section="testimonials"><div class="container"><h2 class="sec-title">Client Proof</h2><div class="cards-grid" data-list="testimonials">${initialTestimonialsMarkup()}</div></div></section>

    <section id="contact" data-section="contact">
      <div class="container">
        <div class="cards-grid">
          <div class="kpb-service-card">
            <h2 class="sec-title" data-editable="contact.heading">Book a Sprint</h2>
            <p style="margin-bottom:0.75rem;"><strong>Email:</strong> <a href="mailto:alex@example.com" data-contact-link="email" data-editable="contact.email" style="color:var(--secondary);">alex@example.com</a></p>
            <p style="margin-bottom:0.75rem;"><strong>Phone:</strong> <a href="tel:+639175550142" data-contact-link="phone" data-editable="contact.phone" style="color:var(--text);">+63 917 555 0142</a></p>
            <p style="margin-bottom:1.25rem;"><strong>Base:</strong> <span data-editable="contact.location">Manila, Philippines</span></p>
            <div style="display:flex;gap:1rem;">${socialIconsMarkup()}</div>
          </div>
          <div class="kpb-service-card">
            <form class="agency-form" id="portfolioContactForm">
              <input type="text" placeholder="Your Name" required>
              <input type="email" placeholder="Work Email" required>
              <textarea placeholder="Target launch date &amp; goals..." required></textarea>
              <button type="submit" class="kpb-btn-primary" data-editable="contact.ctaButtonText">Request Proposal</button>
              <p id="contactFeedback" style="display:none;font-size:0.88rem;"></p>
            </form>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer"><div class="container">&copy; <span class="current-year">2026</span> <span data-editable="footer.copyrightName">Alex Rivera</span> · <span data-editable="footer.tagline">Mariq Agency</span></div></footer>
${bodyTail('#bef264')}`;
}

export function buildCollagistArt() {
  const styles = `
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    :root {
      --bg: #fafaf9;
      --surface: #ffffff;
      --primary: #e11d48;
      --secondary: #18181b;
      --text: #18181b;
      --muted: #52525b;
      --line: rgba(24, 24, 27, 0.12);
      --border-radius: 18px;
    }
    body { font-family: 'Plus Jakarta Sans', sans-serif; background: var(--bg); color: var(--text); line-height: 1.65; overflow-x: hidden; }
    h1, h2 { font-family: 'Syne', sans-serif; }
    .container { max-width: 1180px; margin: 0 auto; padding: 0 24px; }
    nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: rgba(250,250,249,0.92); backdrop-filter: blur(12px); border-bottom: 1px solid var(--line); }
    .nav-container { max-width: 1180px; margin: 0 auto; padding: 0.95rem 24px; display: flex; justify-content: space-between; align-items: center; }
    .logo { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.25rem; }
    .nav-links { display: flex; list-style: none; gap: 1.6rem; }
    .nav-links a { color: var(--muted); text-decoration: none; font-weight: 600; font-size: 0.9rem; }
    .nav-links a:hover { color: var(--primary); }
    .menu-toggle { display: none; background: #fff; border: 1px solid var(--line); width: 40px; height: 40px; border-radius: 10px; flex-direction: column; justify-content: center; align-items: center; gap: 4px; cursor: pointer; }
    .menu-toggle span { width: 17px; height: 2px; background: var(--text); }
    .hero { padding: 4.5rem 0; border-bottom: 1px solid var(--line); }
    .collage-hero { display: grid; grid-template-columns: 1.25fr 0.75fr; gap: 3rem; align-items: center; }
    .sticker { display: inline-block; padding: 5px 12px; border-radius: 999px; background: rgba(225,29,72,0.1); color: var(--primary); font-weight: 700; font-size: 0.8rem; margin-bottom: 1rem; }
    .hero h1 { font-size: clamp(2.8rem, 5.8vw, 4.9rem); line-height: 0.98; letter-spacing: -0.03em; margin-bottom: 1rem; }
    .kpb-btn-primary { display: inline-flex; padding: 0.9rem 1.65rem; border-radius: 999px; background: var(--primary); color: #fff; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
    .kpb-btn-secondary { display: inline-flex; padding: 0.9rem 1.65rem; border-radius: 999px; border: 1px solid var(--line); color: var(--text); font-weight: 700; text-decoration: none; }
    .collage-portrait { aspect-ratio: 4 / 5; border-radius: 26px; border: 1px solid var(--line); box-shadow: 0 24px 60px rgba(24,24,27,0.1); }
    section { padding: 4rem 0; border-bottom: 1px solid var(--line); }
    .sec-title { font-size: clamp(1.9rem, 3.6vw, 2.8rem); margin-bottom: 1.5rem; }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.4rem; }
    .kpb-project-card, .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { background: var(--surface); border: 1px solid var(--line); border-radius: var(--border-radius); }
    .kpb-project-card { overflow: hidden; display: flex; flex-direction: column; }
    .kpb-project-body { padding: 1.4rem; display: flex; flex-direction: column; gap: 0.65rem; flex: 1; }
    .kpb-project-meta { display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--primary); font-weight: 700; }
    .kpb-project-title { font-family: 'Syne', sans-serif; font-size: 1.25rem; font-weight: 700; }
    .kpb-project-desc { color: var(--muted); font-size: 0.9rem; }
    .kpb-project-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .kpb-tag { font-size: 0.72rem; padding: 3px 9px; border-radius: 999px; background: #f4f4f5; }
    .kpb-project-actions { display: flex; gap: 1rem; margin-top: auto; }
    .kpb-open-case { background: none; border: none; color: var(--primary); font-weight: 700; cursor: pointer; font-family: inherit; }
    .kpb-project-actions a { color: var(--muted); text-decoration: none; font-size: 0.85rem; }
    .cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; }
    .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { padding: 1.4rem; }
    .kpb-stat-val { font-family: 'Syne', sans-serif; font-size: 2.2rem; color: var(--primary); font-weight: 800; }
    .kpb-stat-lbl { color: var(--muted); font-size: 0.84rem; }
    .kpb-service-head, .kpb-skill-top, .kpb-exp-meta, .kpb-edu-meta { display: flex; justify-content: space-between; color: var(--primary); font-weight: 700; font-size: 0.82rem; margin-bottom: 0.45rem; }
    .kpb-skill-bar { height: 5px; background: #e4e4e7; border-radius: 999px; margin-top: 0.7rem; }
    .kpb-skill-fill { height: 100%; background: var(--primary); }
    .art-form { display: grid; gap: 0.85rem; }
    .art-form input, .art-form textarea { width: 100%; padding: 0.85rem 1rem; border-radius: 12px; background: var(--bg); border: 1px solid var(--line); font-family: inherit; }
    .art-form textarea { min-height: 110px; }
    footer.site-footer { padding: 2.25rem 0; text-align: center; color: var(--muted); font-size: 0.88rem; }
    @media (max-width: 820px) {
      .collage-hero { grid-template-columns: 1fr; }
      .menu-toggle { display: flex; }
      .nav-links { position: fixed; top: 0; right: -100%; width: 240px; height: 100vh; flex-direction: column; padding: 5rem 1.5rem; background: #fff; border-left: 1px solid var(--line); transition: right 0.25s; }
      .nav-links.active { right: 0; }
    }
  `;

  return `${headBlock({
    title: 'Alex Rivera — Collagist Art',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Syne:wght@700;800&display=swap',
    themeColor: '#fafaf9',
    styles
  })}
<body>
  <header>
    <nav data-element="nav" aria-label="Main navigation">
      <div class="nav-container">
        <div class="logo" data-editable="brand.brandMark">Alex Rivera</div>
        <button type="button" class="menu-toggle" id="menuToggle" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <ul class="nav-links" id="navMenu">
          <li><a href="#hero">Studio</a></li>
          <li><a href="#projects">Gallery</a></li>
          <li><a href="#about">Story</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Inquire</a></li>
        </ul>
      </div>
    </nav>
  </header>

  <main data-sections-root>
    <section class="hero" id="hero" data-section="hero">
      <div class="container collage-hero">
        <div>
          <span class="sticker" data-availability-badge data-editable="brand.availabilityText">Art Direction &amp; Brand Design</span>
          <h1 data-editable="hero.headline">Expressive visuals crafted for bold cultural brands.</h1>
          <p style="color:var(--muted);font-size:1.06rem;max-width:560px;margin-bottom:1.75rem;" data-editable="hero.subheadline">Editorial art direction, photography curation, and kinetic web experiences.</p>
          <div style="display:flex;gap:0.85rem;flex-wrap:wrap;">
            <a href="#projects" class="kpb-btn-primary" data-cta="primary"><span data-editable="hero.primaryCtaLabel">Explore Gallery</span></a>
            <a href="#contact" class="kpb-btn-secondary" data-cta="secondary"><span data-editable="hero.secondaryCtaLabel">Collaborate</span></a>
          </div>
          <div class="kpb-tech-strip" data-hero-tech-strip>${initialHeroTechStripMarkup()}</div>
        </div>
        <div class="kpb-portrait-wrap collage-portrait" data-photo-slot="profilePic">
          <img class="kpb-portrait-img" data-slot="profilePic" src="${DEFAULT_PORTRAIT_SVG}" alt="Art Director Portrait">
        </div>
      </div>
    </section>

    <section id="techstack" data-section="techstack"><div class="container"><h2 class="sec-title" data-editable="techStack.heading">Technologies &amp; Stack</h2>${initialTechStackMarkup('marquee', 'brand')}</div></section>
    <section id="projects" data-section="projects"><div class="container"><h2 class="sec-title">Curated Gallery</h2><div class="projects-grid" data-list="projects">${initialProjectsMarkup()}</div></div></section>
    <section id="about" data-section="about"><div class="container"><h2 class="sec-title" data-editable="about.heading">Visual Philosophy</h2><p style="color:var(--muted);margin-bottom:1.25rem;" data-editable="about.story">Blending tactile print composition with interactive motion and crisp typography.</p><div class="cards-grid" data-list="stats">${initialStatsMarkup()}</div></div></section>
    <section id="services" data-section="services"><div class="container"><h2 class="sec-title">Creative Services</h2><div class="cards-grid" data-list="services">${initialServicesMarkup()}</div></div></section>
    <section id="skills" data-section="skills"><div class="container"><h2 class="sec-title">Disciplines</h2><div class="cards-grid" data-list="skills">${initialSkillsMarkup()}</div></div></section>
    <section id="experience" data-section="experience"><div class="container"><h2 class="sec-title">Experience</h2><div class="cards-grid" data-list="experience">${initialExperienceMarkup()}</div></div></section>
    <section id="education" data-section="education"><div class="container"><h2 class="sec-title">Education</h2><div class="cards-grid" data-list="education">${initialEducationMarkup()}</div></div></section>
    <section id="testimonials" data-section="testimonials"><div class="container"><h2 class="sec-title">Client Praise</h2><div class="cards-grid" data-list="testimonials">${initialTestimonialsMarkup()}</div></div></section>

    <section id="contact" data-section="contact">
      <div class="container">
        <div class="cards-grid">
          <div class="kpb-service-card">
            <h2 class="sec-title" data-editable="contact.heading">Inquire</h2>
            <p style="margin-bottom:0.75rem;"><strong>Email:</strong> <a href="mailto:alex@example.com" data-contact-link="email" data-editable="contact.email" style="color:var(--primary);">alex@example.com</a></p>
            <p style="margin-bottom:0.75rem;"><strong>Phone:</strong> <a href="tel:+639175550142" data-contact-link="phone" data-editable="contact.phone" style="color:var(--text);">+63 917 555 0142</a></p>
            <p style="margin-bottom:1.25rem;"><strong>Base:</strong> <span data-editable="contact.location">Manila, Philippines</span></p>
            <div style="display:flex;gap:1rem;">${socialIconsMarkup()}</div>
          </div>
          <div class="kpb-service-card">
            <form class="art-form" id="portfolioContactForm">
              <input type="text" placeholder="Your Name" required>
              <input type="email" placeholder="Your Email" required>
              <textarea placeholder="Tell me about your campaign..." required></textarea>
              <button type="submit" class="kpb-btn-primary" data-editable="contact.ctaButtonText">Send Note</button>
              <p id="contactFeedback" style="display:none;font-size:0.88rem;"></p>
            </form>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer"><div class="container">&copy; <span class="current-year">2026</span> <span data-editable="footer.copyrightName">Alex Rivera</span> · <span data-editable="footer.tagline">Collagist Art</span></div></footer>
${bodyTail('#e11d48')}`;
}

export function buildBrutalistRaw() {
  const styles = `
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    :root {
      --bg: #f8f7f2;
      --surface: #ffffff;
      --primary: #facc15;
      --secondary: #fb7185;
      --text: #111111;
      --muted: #3f3f46;
      --border: 3px solid #111111;
      --shadow: 6px 6px 0 #111111;
      --border-radius: 6px;
    }
    body { font-family: 'Space Grotesk', sans-serif; background: var(--bg); color: var(--text); line-height: 1.55; overflow-x: hidden; }
    .mono { font-family: 'Space Mono', monospace; }
    .container { max-width: 1180px; margin: 0 auto; padding: 0 22px; }
    nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: var(--primary); border-bottom: var(--border); }
    .nav-container { max-width: 1180px; margin: 0 auto; padding: 0.85rem 22px; display: flex; justify-content: space-between; align-items: center; }
    .logo { font-family: 'Space Mono', monospace; font-weight: 700; font-size: 1.15rem; text-transform: uppercase; }
    .nav-links { display: flex; list-style: none; gap: 1.4rem; }
    .nav-links a { color: var(--text); text-decoration: none; font-family: 'Space Mono', monospace; font-weight: 700; font-size: 0.84rem; text-transform: uppercase; }
    .menu-toggle { display: none; background: #fff; border: var(--border); width: 40px; height: 40px; flex-direction: column; justify-content: center; align-items: center; gap: 4px; cursor: pointer; }
    .menu-toggle span { width: 17px; height: 2.5px; background: #111; }
    .hero { padding: 4rem 0; border-bottom: var(--border); }
    .hero-grid { display: grid; grid-template-columns: 1.25fr 0.75fr; gap: 2.5rem; align-items: center; }
    .brutal-badge { display: inline-block; padding: 5px 12px; background: var(--secondary); border: var(--border); box-shadow: 3px 3px 0 #111; font-family: 'Space Mono', monospace; font-size: 0.78rem; font-weight: 700; margin-bottom: 1.2rem; }
    .hero h1 { font-size: clamp(2.6rem, 5.5vw, 4.6rem); line-height: 1.02; font-weight: 700; text-transform: uppercase; margin-bottom: 1rem; }
    .kpb-btn-primary { display: inline-flex; padding: 0.9rem 1.6rem; background: var(--primary); color: #111; border: var(--border); box-shadow: var(--shadow); font-weight: 700; text-decoration: none; cursor: pointer; text-transform: uppercase; font-family: 'Space Mono', monospace; font-size: 0.86rem; }
    .kpb-btn-secondary { display: inline-flex; padding: 0.9rem 1.6rem; background: #fff; color: #111; border: var(--border); box-shadow: var(--shadow); font-weight: 700; text-decoration: none; text-transform: uppercase; font-family: 'Space Mono', monospace; font-size: 0.86rem; }
    .brutal-portrait { aspect-ratio: 4 / 5; border: var(--border); box-shadow: var(--shadow); background: #fff; }
    section { padding: 4rem 0; border-bottom: var(--border); }
    .sec-title { font-size: clamp(1.9rem, 3.6vw, 2.8rem); text-transform: uppercase; margin-bottom: 1.5rem; }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(295px, 1fr)); gap: 1.25rem; }
    .kpb-project-card, .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { background: var(--surface); border: var(--border); box-shadow: var(--shadow); }
    .kpb-project-card { display: flex; flex-direction: column; }
    .kpb-project-media { border-bottom: var(--border); }
    .kpb-project-body { padding: 1.25rem; display: flex; flex-direction: column; gap: 0.65rem; flex: 1; }
    .kpb-project-meta { display: flex; justify-content: space-between; font-family: 'Space Mono', monospace; font-size: 0.76rem; font-weight: 700; }
    .kpb-project-title { font-size: 1.25rem; font-weight: 700; text-transform: uppercase; }
    .kpb-project-desc { color: var(--muted); font-size: 0.9rem; }
    .kpb-project-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .kpb-tag { font-family: 'Space Mono', monospace; font-size: 0.72rem; padding: 3px 8px; background: var(--primary); border: 2px solid #111; font-weight: 700; }
    .kpb-project-actions { display: flex; gap: 1rem; margin-top: auto; }
    .kpb-open-case { background: #111; color: #fff; border: none; padding: 6px 12px; font-weight: 700; cursor: pointer; font-family: 'Space Mono', monospace; font-size: 0.78rem; }
    .kpb-project-actions a { color: #111; font-weight: 700; text-decoration: underline; font-size: 0.84rem; align-self: center; }
    .cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.15rem; }
    .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { padding: 1.35rem; }
    .kpb-stat-val { font-family: 'Space Mono', monospace; font-size: 2.2rem; font-weight: 700; }
    .kpb-stat-lbl { font-size: 0.84rem; font-weight: 600; }
    .kpb-service-head, .kpb-skill-top, .kpb-exp-meta, .kpb-edu-meta { display: flex; justify-content: space-between; font-family: 'Space Mono', monospace; font-size: 0.8rem; font-weight: 700; margin-bottom: 0.5rem; }
    .kpb-skill-bar { height: 10px; background: #e4e4e7; border: 2px solid #111; margin-top: 0.7rem; }
    .kpb-skill-fill { height: 100%; background: var(--secondary); }
    .brutal-form { display: grid; gap: 0.85rem; }
    .brutal-form input, .brutal-form textarea { width: 100%; padding: 0.85rem 1rem; background: #fff; border: var(--border); font-family: 'Space Mono', monospace; }
    .brutal-form textarea { min-height: 110px; }
    footer.site-footer { padding: 2rem 0; text-align: center; font-family: 'Space Mono', monospace; font-weight: 700; font-size: 0.85rem; }
    @media (max-width: 820px) {
      .hero-grid { grid-template-columns: 1fr; }
      .menu-toggle { display: flex; }
      .nav-links { position: fixed; top: 0; right: -100%; width: 240px; height: 100vh; flex-direction: column; padding: 5rem 1.5rem; background: var(--primary); border-left: var(--border); transition: right 0.25s; }
      .nav-links.active { right: 0; }
    }
  `;

  return `${headBlock({
    title: 'Alex Rivera — Brutalist Raw',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Space+Mono:wght@400;700&display=swap',
    themeColor: '#f8f7f2',
    styles
  })}
<body>
  <header>
    <nav data-element="nav" aria-label="Main navigation">
      <div class="nav-container">
        <div class="logo" data-editable="brand.brandMark">ALEX RIVERA</div>
        <button type="button" class="menu-toggle" id="menuToggle" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <ul class="nav-links" id="navMenu">
          <li><a href="#hero">TOP</a></li>
          <li><a href="#projects">WORK</a></li>
          <li><a href="#services">SERVICES</a></li>
          <li><a href="#skills">STACK</a></li>
          <li><a href="#contact">PING</a></li>
        </ul>
      </div>
    </nav>
  </header>

  <main data-sections-root>
    <section class="hero" id="hero" data-section="hero">
      <div class="container hero-grid">
        <div>
          <span class="brutal-badge" data-availability-badge data-editable="brand.availabilityText">READY TO SHIP // 2026</span>
          <h1 data-editable="hero.headline">UNAPOLOGETIC WEB PRODUCTS THAT CONVERT.</h1>
          <p style="font-size:1.05rem;max-width:560px;margin-bottom:1.75rem;" data-editable="hero.subheadline">Raw engineering power, stark clarity, and fast launches for teams tired of generic templates.</p>
          <div style="display:flex;gap:1rem;flex-wrap:wrap;">
            <a href="#projects" class="kpb-btn-primary" data-cta="primary"><span data-editable="hero.primaryCtaLabel">VIEW WORK</span></a>
            <a href="#contact" class="kpb-btn-secondary" data-cta="secondary"><span data-editable="hero.secondaryCtaLabel">HIRE ME</span></a>
          </div>
          <div class="kpb-tech-strip" data-hero-tech-strip>${initialHeroTechStripMarkup()}</div>
        </div>
        <div class="kpb-portrait-wrap brutal-portrait" data-photo-slot="profilePic">
          <img class="kpb-portrait-img" data-slot="profilePic" src="${DEFAULT_PORTRAIT_SVG}" alt="Portrait">
        </div>
      </div>
    </section>

    <section id="techstack" data-section="techstack"><div class="container"><h2 class="sec-title" data-editable="techStack.heading">Technologies &amp; Stack</h2>${initialTechStackMarkup('brutalist', 'mono')}</div></section>
    <section id="projects" data-section="projects"><div class="container"><h2 class="sec-title">Featured Projects</h2><div class="projects-grid" data-list="projects">${initialProjectsMarkup()}</div></div></section>
    <section id="about" data-section="about"><div class="container"><h2 class="sec-title" data-editable="about.heading">About The Builder</h2><p style="margin-bottom:1.25rem;" data-editable="about.story">Full-stack craft with zero fluff, high accessibility, and instant performance.</p><div class="cards-grid" data-list="stats">${initialStatsMarkup()}</div></div></section>
    <section id="services" data-section="services"><div class="container"><h2 class="sec-title">Services</h2><div class="cards-grid" data-list="services">${initialServicesMarkup()}</div></div></section>
    <section id="skills" data-section="skills"><div class="container"><h2 class="sec-title">Arsenal</h2><div class="cards-grid" data-list="skills">${initialSkillsMarkup()}</div></div></section>
    <section id="experience" data-section="experience"><div class="container"><h2 class="sec-title">Experience</h2><div class="cards-grid" data-list="experience">${initialExperienceMarkup()}</div></div></section>
    <section id="education" data-section="education"><div class="container"><h2 class="sec-title">Education</h2><div class="cards-grid" data-list="education">${initialEducationMarkup()}</div></div></section>
    <section id="testimonials" data-section="testimonials"><div class="container"><h2 class="sec-title">Receipts</h2><div class="cards-grid" data-list="testimonials">${initialTestimonialsMarkup()}</div></div></section>

    <section id="contact" data-section="contact">
      <div class="container">
        <div class="cards-grid">
          <div class="kpb-service-card">
            <h2 class="sec-title" data-editable="contact.heading">LET&apos;S TALK</h2>
            <p style="margin-bottom:0.75rem;"><strong>EMAIL:</strong> <a href="mailto:alex@example.com" data-contact-link="email" data-editable="contact.email" style="color:#111;">alex@example.com</a></p>
            <p style="margin-bottom:0.75rem;"><strong>PHONE:</strong> <a href="tel:+639175550142" data-contact-link="phone" data-editable="contact.phone" style="color:#111;">+63 917 555 0142</a></p>
            <p style="margin-bottom:1.25rem;"><strong>BASE:</strong> <span data-editable="contact.location">Manila, Philippines</span></p>
            <div style="display:flex;gap:1rem;">${socialIconsMarkup()}</div>
          </div>
          <div class="kpb-service-card">
            <form class="brutal-form" id="portfolioContactForm">
              <input type="text" placeholder="YOUR NAME" required>
              <input type="email" placeholder="YOUR EMAIL" required>
              <textarea placeholder="WHAT ARE WE BUILDING?" required></textarea>
              <button type="submit" class="kpb-btn-primary" data-editable="contact.ctaButtonText">SEND IT</button>
              <p id="contactFeedback" style="display:none;font-size:0.86rem;"></p>
            </form>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer"><div class="container">&copy; <span class="current-year">2026</span> <span data-editable="footer.copyrightName">ALEX RIVERA</span> // <span data-editable="footer.tagline">BRUTALIST RAW</span></div></footer>
${bodyTail('#111111')}`;
}

export function buildTokyoKinetic() {
  const styles = `
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    :root {
      --bg: #070707;
      --surface: #111113;
      --primary: #ff3b30;
      --secondary: #ffffff;
      --text: #f3f3f4;
      --muted: #8e8e98;
      --line: rgba(255, 255, 255, 0.14);
      --border-radius: 6px;
    }
    body { font-family: 'Space Grotesk', sans-serif; background: var(--bg); color: var(--text); line-height: 1.6; overflow-x: hidden; }
    h1, h2 { font-family: 'Syne', sans-serif; text-transform: uppercase; }
    .mono { font-family: 'JetBrains Mono', monospace; }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
    nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: rgba(7,7,7,0.9); backdrop-filter: blur(14px); border-bottom: 1px solid var(--line); }
    .nav-container { max-width: 1200px; margin: 0 auto; padding: 0.95rem 24px; display: flex; justify-content: space-between; align-items: center; }
    .logo { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 1.15rem; display: flex; align-items: center; gap: 10px; }
    .red-sq { width: 12px; height: 12px; background: var(--primary); display: inline-block; }
    .nav-links { display: flex; list-style: none; gap: 1.6rem; }
    .nav-links a { font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; color: var(--muted); text-decoration: none; text-transform: uppercase; }
    .nav-links a:hover { color: var(--primary); }
    .menu-toggle { display: none; background: var(--surface); border: 1px solid var(--line); color: var(--text); width: 40px; height: 40px; flex-direction: column; justify-content: center; align-items: center; gap: 4px; cursor: pointer; }
    .menu-toggle span { width: 17px; height: 2px; background: currentColor; }
    .hero { padding: 5rem 0 4rem; border-bottom: 1px solid var(--line); }
    .hero-grid { display: grid; grid-template-columns: 1.35fr 0.75fr; gap: 3rem; align-items: end; }
    .jp-kicker { font-family: 'JetBrains Mono', monospace; color: var(--primary); font-size: 0.82rem; letter-spacing: 0.14em; margin-bottom: 1rem; }
    .hero h1 { font-size: clamp(2.9rem, 6.4vw, 5.4rem); line-height: 0.95; margin-bottom: 1.15rem; }
    .kpb-btn-primary { display: inline-flex; padding: 0.92rem 1.7rem; background: var(--primary); color: #fff; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; font-size: 0.82rem; text-decoration: none; border: none; cursor: pointer; }
    .kpb-btn-secondary { display: inline-flex; padding: 0.92rem 1.7rem; border: 1px solid var(--line); color: var(--text); font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; font-size: 0.82rem; text-decoration: none; }
    .noir-portrait { aspect-ratio: 3 / 4; border: 1px solid var(--line); }
    section { padding: 4rem 0; border-bottom: 1px solid var(--line); }
    .sec-title { font-size: clamp(1.9rem, 3.8vw, 2.9rem); margin-bottom: 1.65rem; }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.25rem; }
    .kpb-project-card, .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { background: var(--surface); border: 1px solid var(--line); border-radius: var(--border-radius); }
    .kpb-project-card { overflow: hidden; display: flex; flex-direction: column; }
    .kpb-project-body { padding: 1.4rem; display: flex; flex-direction: column; gap: 0.65rem; flex: 1; }
    .kpb-project-meta { display: flex; justify-content: space-between; font-family: 'JetBrains Mono', monospace; font-size: 0.76rem; color: var(--primary); }
    .kpb-project-title { font-family: 'Syne', sans-serif; font-size: 1.25rem; }
    .kpb-project-desc { color: var(--muted); font-size: 0.9rem; }
    .kpb-project-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .kpb-tag { font-family: 'JetBrains Mono', monospace; font-size: 0.72rem; border: 1px solid var(--line); padding: 3px 8px; color: var(--muted); }
    .kpb-project-actions { display: flex; gap: 1rem; margin-top: auto; }
    .kpb-open-case { background: none; border: none; color: var(--primary); font-weight: 700; cursor: pointer; font-family: 'JetBrains Mono', monospace; }
    .kpb-project-actions a { color: var(--muted); text-decoration: none; font-size: 0.85rem; }
    .cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; }
    .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { padding: 1.4rem; }
    .kpb-stat-val { font-family: 'Syne', sans-serif; font-size: 2.2rem; color: var(--primary); }
    .kpb-stat-lbl { color: var(--muted); font-size: 0.84rem; }
    .kpb-service-head, .kpb-skill-top, .kpb-exp-meta, .kpb-edu-meta { display: flex; justify-content: space-between; font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; color: var(--primary); margin-bottom: 0.45rem; }
    .kpb-skill-bar { height: 4px; background: rgba(255,255,255,0.1); margin-top: 0.7rem; }
    .kpb-skill-fill { height: 100%; background: var(--primary); }
    .tk-form { display: grid; gap: 0.85rem; }
    .tk-form input, .tk-form textarea { width: 100%; padding: 0.85rem 1rem; background: var(--bg); border: 1px solid var(--line); color: var(--text); font-family: inherit; }
    .tk-form textarea { min-height: 110px; }
    footer.site-footer { padding: 2.25rem 0; text-align: center; color: var(--muted); font-family: 'JetBrains Mono', monospace; font-size: 0.82rem; }
    @media (max-width: 820px) {
      .hero-grid { grid-template-columns: 1fr; }
      .menu-toggle { display: flex; }
      .nav-links { position: fixed; top: 0; right: -100%; width: 240px; height: 100vh; flex-direction: column; padding: 5rem 1.5rem; background: var(--surface); border-left: 1px solid var(--line); transition: right 0.25s; }
      .nav-links.active { right: 0; }
    }
  `;

  return `${headBlock({
    title: 'Alex Rivera — Tokyo Kinetic',
    fontsHref: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Space+Grotesk:wght@400;600;700&family=Syne:wght@700;800&display=swap',
    themeColor: '#070707',
    styles
  })}
<body>
  <header>
    <nav data-element="nav" aria-label="Main navigation">
      <div class="nav-container">
        <div class="logo"><span class="red-sq"></span><span data-editable="brand.brandMark">ALEX RIVERA</span></div>
        <button type="button" class="menu-toggle" id="menuToggle" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <ul class="nav-links" id="navMenu">
          <li><a href="#hero">00.TOP</a></li>
          <li><a href="#projects">01.WORKS</a></li>
          <li><a href="#services">02.CRAFT</a></li>
          <li><a href="#experience">03.LOG</a></li>
          <li><a href="#contact">04.SIGNAL</a></li>
        </ul>
      </div>
    </nav>
  </header>

  <main data-sections-root>
    <section class="hero" id="hero" data-section="hero">
      <div class="container hero-grid">
        <div>
          <div class="jp-kicker" data-availability-badge>// <span data-editable="brand.availabilityText">CREATIVE TECHNOLOGIST · OPEN Q2</span></div>
          <h1 data-editable="hero.headline">Razor-Sharp Web Architecture.</h1>
          <p style="color:var(--muted);max-width:560px;margin-bottom:1.75rem;" data-editable="hero.subheadline">High-contrast digital experiences, kinetic storytelling, and dependable TypeScript engineering.</p>
          <div style="display:flex;gap:0.85rem;flex-wrap:wrap;">
            <a href="#projects" class="kpb-btn-primary" data-cta="primary"><span data-editable="hero.primaryCtaLabel">Explore Works</span></a>
            <a href="#contact" class="kpb-btn-secondary" data-cta="secondary"><span data-editable="hero.secondaryCtaLabel">Initiate Signal</span></a>
          </div>
          <div class="kpb-tech-strip" data-hero-tech-strip>${initialHeroTechStripMarkup()}</div>
        </div>
        <div class="kpb-portrait-wrap noir-portrait" data-photo-slot="profilePic">
          <img class="kpb-portrait-img" data-slot="profilePic" src="${DEFAULT_PORTRAIT_SVG}" alt="Portrait">
        </div>
      </div>
    </section>

    <section id="techstack" data-section="techstack"><div class="container"><h2 class="sec-title" data-editable="techStack.heading">00 / Arsenal Stack</h2>${initialTechStackMarkup('brutalist', 'accent')}</div></section>
    <section id="projects" data-section="projects"><div class="container"><h2 class="sec-title">01 / Selected Works</h2><div class="projects-grid" data-list="projects">${initialProjectsMarkup()}</div></div></section>
    <section id="about" data-section="about"><div class="container"><h2 class="sec-title" data-editable="about.heading">02 / Manifesto</h2><p style="color:var(--muted);margin-bottom:1.25rem;" data-editable="about.story">Building high-contrast digital landmarks without bloat.</p><div class="cards-grid" data-list="stats">${initialStatsMarkup()}</div></div></section>
    <section id="services" data-section="services"><div class="container"><h2 class="sec-title">03 / Services</h2><div class="cards-grid" data-list="services">${initialServicesMarkup()}</div></div></section>
    <section id="skills" data-section="skills"><div class="container"><h2 class="sec-title">04 / Arsenal</h2><div class="cards-grid" data-list="skills">${initialSkillsMarkup()}</div></div></section>
    <section id="experience" data-section="experience"><div class="container"><h2 class="sec-title">05 / Chronicle</h2><div class="cards-grid" data-list="experience">${initialExperienceMarkup()}</div></div></section>
    <section id="education" data-section="education"><div class="container"><h2 class="sec-title">06 / Education</h2><div class="cards-grid" data-list="education">${initialEducationMarkup()}</div></div></section>
    <section id="testimonials" data-section="testimonials"><div class="container"><h2 class="sec-title">07 / Endorsements</h2><div class="cards-grid" data-list="testimonials">${initialTestimonialsMarkup()}</div></div></section>

    <section id="contact" data-section="contact">
      <div class="container">
        <div class="cards-grid">
          <div class="kpb-service-card">
            <h2 class="sec-title" data-editable="contact.heading">08 / Signal</h2>
            <p class="mono" style="margin-bottom:0.75rem;">MAIL: <a href="mailto:alex@example.com" data-contact-link="email" data-editable="contact.email" style="color:var(--primary);">alex@example.com</a></p>
            <p class="mono" style="margin-bottom:0.75rem;">TEL: <a href="tel:+639175550142" data-contact-link="phone" data-editable="contact.phone" style="color:var(--text);">+63 917 555 0142</a></p>
            <p class="mono" style="margin-bottom:1.25rem;">BASE: <span data-editable="contact.location">Manila, Philippines</span></p>
            <div style="display:flex;gap:1rem;">${socialIconsMarkup()}</div>
          </div>
          <div class="kpb-service-card">
            <form class="tk-form" id="portfolioContactForm">
              <input type="text" placeholder="NAME" required>
              <input type="email" placeholder="EMAIL" required>
              <textarea placeholder="PROJECT BRIEF" required></textarea>
              <button type="submit" class="kpb-btn-primary" data-editable="contact.ctaButtonText">Transmit Signal</button>
              <p id="contactFeedback" style="display:none;font-size:0.86rem;"></p>
            </form>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer"><div class="container">&copy; <span class="current-year">2026</span> <span data-editable="footer.copyrightName">ALEX RIVERA</span> // <span data-editable="footer.tagline">TOKYO KINETIC</span></div></footer>
${bodyTail('#ff3b30')}`;
}
