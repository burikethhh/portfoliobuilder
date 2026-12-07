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

export function buildAlaraSidebar() {
  const styles = `
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    :root {
      --bg: #0c0e14;
      --surface: #141824;
      --primary: #818cf8;
      --secondary: #22d3ee;
      --text: #f3f4f8;
      --muted: #94a3b8;
      --line: rgba(255, 255, 255, 0.09);
      --border-radius: 16px;
    }
    body { font-family: 'Plus Jakarta Sans', sans-serif; background: var(--bg); color: var(--text); line-height: 1.65; overflow-x: hidden; }
    .layout-shell { max-width: 1320px; margin: 0 auto; display: grid; grid-template-columns: 350px 1fr; min-height: 100vh; }
    .sticky-rail {
      position: sticky; top: 0; height: 100vh; overflow-y: auto;
      padding: 2.5rem 2rem; border-right: 1px solid var(--line);
      background: linear-gradient(180deg, rgba(20, 24, 36, 0.92), rgba(12, 14, 20, 0.96));
      display: flex; flex-direction: column; justify-content: space-between; gap: 1.5rem;
    }
    .rail-portrait { width: 112px; height: 112px; border-radius: 24px; border: 2px solid rgba(129, 140, 248, 0.45); margin-bottom: 1.25rem; }
    .brand-name { font-size: 1.35rem; font-weight: 800; letter-spacing: -0.02em; margin-bottom: 0.4rem; }
    .avail-pill {
      display: inline-flex; align-items: center; gap: 8px; padding: 5px 12px; border-radius: 999px;
      background: rgba(16, 185, 129, 0.14); border: 1px solid rgba(16, 185, 129, 0.3);
      color: #6ee7b7; font-size: 0.78rem; font-weight: 600; margin-bottom: 1rem;
    }
    .pulse { width: 7px; height: 7px; border-radius: 50%; background: #10b981; box-shadow: 0 0 10px #10b981; }
    .rail-nav { display: grid; gap: 0.35rem; list-style: none; margin: 1rem 0; }
    .rail-nav a {
      display: flex; align-items: center; justify-content: space-between;
      padding: 0.55rem 0.85rem; border-radius: 10px; color: var(--muted);
      text-decoration: none; font-size: 0.88rem; font-weight: 600; transition: 0.2s;
    }
    .rail-nav a:hover { background: rgba(255, 255, 255, 0.06); color: var(--text); }
    .rail-socials { display: flex; gap: 0.65rem; flex-wrap: wrap; }
    .rail-socials a {
      width: 36px; height: 36px; border-radius: 10px; border: 1px solid var(--line);
      display: grid; place-items: center; color: var(--muted); text-decoration: none;
    }
    .rail-socials a:hover { border-color: var(--primary); color: var(--text); }
    .mobile-topbar { display: none; }
    .menu-toggle { display: none; background: var(--surface); border: 1px solid var(--line); color: var(--text); width: 40px; height: 40px; border-radius: 10px; flex-direction: column; justify-content: center; align-items: center; gap: 4px; cursor: pointer; }
    .menu-toggle span { width: 17px; height: 2px; background: currentColor; }
    .feed-stream { padding: 3.5rem clamp(1.5rem, 4vw, 4rem); }
    section { padding: 3.5rem 0; border-bottom: 1px solid var(--line); }
    section:first-child { padding-top: 0.5rem; }
    .eyebrow { font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.16em; color: var(--primary); font-weight: 700; margin-bottom: 0.65rem; }
    .hero h1 { font-size: clamp(2.5rem, 4.6vw, 3.9rem); font-weight: 800; line-height: 1.07; letter-spacing: -0.03em; margin-bottom: 1rem; }
    .hero-sub { font-size: 1.08rem; color: var(--muted); max-width: 660px; margin-bottom: 1.75rem; }
    .cta-row { display: flex; gap: 0.85rem; flex-wrap: wrap; }
    .kpb-btn-primary { display: inline-flex; align-items: center; gap: 8px; padding: 0.88rem 1.5rem; border-radius: var(--border-radius); background: linear-gradient(135deg, var(--primary), var(--secondary)); color: #090b10; font-weight: 800; text-decoration: none; border: none; cursor: pointer; font-size: 0.9rem; }
    .kpb-btn-secondary { display: inline-flex; align-items: center; gap: 8px; padding: 0.88rem 1.5rem; border-radius: var(--border-radius); border: 1px solid var(--line); color: var(--text); font-weight: 600; text-decoration: none; font-size: 0.9rem; }
    .sec-title { font-size: clamp(1.65rem, 3vw, 2.25rem); font-weight: 800; letter-spacing: -0.02em; margin-bottom: 1.5rem; }
    .about-split { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 2rem; align-items: center; margin-bottom: 2rem; }
    .about-photo-box { border-radius: var(--border-radius); border: 1px solid var(--line); aspect-ratio: 4 / 3; }
    .stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
    .kpb-stat-item { background: var(--surface); border: 1px solid var(--line); border-radius: var(--border-radius); padding: 1.25rem; }
    .kpb-stat-val { font-size: 1.9rem; font-weight: 800; color: var(--secondary); line-height: 1.1; }
    .kpb-stat-lbl { font-size: 0.8rem; color: var(--muted); margin-top: 0.35rem; }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 1.25rem; }
    .kpb-project-card { background: var(--surface); border: 1px solid var(--line); border-radius: var(--border-radius); overflow: hidden; display: flex; flex-direction: column; transition: transform 0.25s, border-color 0.25s; }
    .kpb-project-card:hover { transform: translateY(-4px); border-color: var(--primary); }
    .kpb-project-body { padding: 1.35rem; display: flex; flex-direction: column; gap: 0.7rem; flex: 1; }
    .kpb-project-meta { display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--secondary); font-weight: 700; }
    .kpb-project-title { font-size: 1.18rem; font-weight: 700; }
    .kpb-project-desc { font-size: 0.9rem; color: var(--muted); }
    .kpb-project-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .kpb-tag { font-size: 0.72rem; padding: 3px 9px; border-radius: 999px; background: rgba(129, 140, 248, 0.14); color: #c7d2fe; font-weight: 600; }
    .kpb-project-actions { display: flex; gap: 1rem; align-items: center; margin-top: auto; padding-top: 0.5rem; }
    .kpb-open-case { background: none; border: none; color: var(--primary); font-weight: 700; cursor: pointer; font-family: inherit; font-size: 0.86rem; }
    .kpb-project-actions a { color: var(--muted); text-decoration: none; font-size: 0.84rem; font-weight: 600; }
    .cards-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 1rem; }
    .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card {
      background: var(--surface); border: 1px solid var(--line); border-radius: var(--border-radius); padding: 1.35rem;
    }
    .kpb-service-head, .kpb-skill-top, .kpb-exp-meta, .kpb-edu-meta { display: flex; justify-content: space-between; gap: 0.75rem; margin-bottom: 0.5rem; font-size: 0.84rem; }
    .kpb-service-num, .kpb-exp-period { color: var(--primary); font-weight: 700; }
    .kpb-service-price { color: var(--secondary); font-weight: 700; }
    .kpb-skill-meta { font-size: 0.76rem; color: var(--muted); margin-bottom: 0.65rem; }
    .kpb-skill-bar { height: 6px; border-radius: 999px; background: rgba(255,255,255,0.08); overflow: hidden; }
    .kpb-skill-fill { height: 100%; background: linear-gradient(90deg, var(--primary), var(--secondary)); }
    .kpb-quote { font-size: 0.98rem; color: var(--text); margin-bottom: 0.85rem; }
    .kpb-quote-author { display: flex; flex-direction: column; font-size: 0.82rem; color: var(--muted); }
    .contact-grid { display: grid; grid-template-columns: 1fr 1.15fr; gap: 1.5rem; }
    .contact-form { display: grid; gap: 0.85rem; }
    .contact-form input, .contact-form textarea { width: 100%; padding: 0.85rem 1rem; border-radius: 10px; background: var(--surface); border: 1px solid var(--line); color: var(--text); font-family: inherit; }
    .contact-form textarea { min-height: 110px; }
    footer.site-footer { padding: 2.25rem 0 0; color: var(--muted); font-size: 0.86rem; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 1rem; }
    @media (max-width: 940px) {
      .layout-shell { grid-template-columns: 1fr; }
      .sticky-rail { position: static; height: auto; border-right: none; border-bottom: 1px solid var(--line); }
      .about-split, .contact-grid, .stats-row { grid-template-columns: 1fr; }
      .menu-toggle { display: flex; position: fixed; top: 14px; right: 14px; z-index: 1010; }
      .rail-nav { display: none; }
      .rail-nav.active { display: grid; position: fixed; top: 62px; right: 14px; width: 220px; background: var(--surface); padding: 1rem; border-radius: 14px; border: 1px solid var(--line); z-index: 1005; }
    }
  `;

  return `${headBlock({
    title: 'Alex Rivera — Alara Sidebar Portfolio',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
    themeColor: '#0c0e14',
    styles
  })}
<body>
  <div class="layout-shell">
    <aside class="sticky-rail">
      <div>
        <div class="kpb-portrait-wrap rail-portrait" data-photo-slot="profilePic">
          <img class="kpb-portrait-img" data-slot="profilePic" src="${DEFAULT_PORTRAIT_SVG}" alt="Portrait">
        </div>
        <div class="brand-name" data-editable="brand.brandMark">Alex Rivera</div>
        <div class="avail-pill" data-availability-badge>
          <span class="pulse"></span>
          <span data-editable="brand.availabilityText">Available for Q2 projects</span>
        </div>
        <p style="font-size:0.86rem;color:var(--muted);" data-editable="hero.eyebrow">Full-Stack Product Engineer</p>
        <button type="button" class="menu-toggle" id="menuToggle" aria-label="Toggle navigation" aria-expanded="false"><span></span><span></span><span></span></button>
        <ul class="rail-nav" id="navMenu">
          <li><a href="#hero">Overview <span>&rarr;</span></a></li>
          <li><a href="#projects">Case Studies <span>&rarr;</span></a></li>
          <li><a href="#about">About <span>&rarr;</span></a></li>
          <li><a href="#services">Services <span>&rarr;</span></a></li>
          <li><a href="#experience">Experience <span>&rarr;</span></a></li>
          <li><a href="#contact">Contact <span>&rarr;</span></a></li>
        </ul>
      </div>
      <div class="rail-socials">${socialIconsMarkup()}</div>
    </aside>

    <main class="feed-stream" data-sections-root>
      <section class="hero" id="hero" data-section="hero">
        <div class="eyebrow" data-editable="hero.eyebrow">Full-Stack Product Engineer</div>
        <h1 data-editable="hero.headline">Engineering calm, high-conversion software for ambitious teams.</h1>
        <p class="hero-sub" data-editable="hero.subheadline">I partner with founders to design, architect, and launch fast web products, payment pipelines, and scalable design systems.</p>
        <div class="cta-row">
          <a href="#projects" class="kpb-btn-primary" data-cta="primary"><span data-editable="hero.primaryCtaLabel">Explore Case Studies</span></a>
          <a href="#contact" class="kpb-btn-secondary" data-cta="secondary"><span data-editable="hero.secondaryCtaLabel">Book Intro Call</span></a>
          <a href="#" class="kpb-btn-secondary builder-hidden" data-cta="resume" target="_blank" rel="noopener noreferrer">Download Resume</a>
        </div>
        <div class="kpb-tech-strip" data-hero-tech-strip>${initialHeroTechStripMarkup()}</div>
      </section>

      <section id="techstack" data-section="techstack">
        <div class="eyebrow">Engineering Stack</div>
        <h2 class="sec-title" data-editable="techStack.heading">Technologies &amp; Stack</h2>
        ${initialTechStackMarkup('cards3d', 'brand')}
      </section>

      <section id="projects" data-section="projects">
        <div class="eyebrow">Selected Work</div>
        <h2 class="sec-title">Featured Case Studies</h2>
        <div class="projects-grid" data-list="projects">${initialProjectsMarkup()}</div>
      </section>

      <section id="about" data-section="about">
        <div class="eyebrow">Background</div>
        <h2 class="sec-title" data-editable="about.heading">Craft meets pragmatic architecture.</h2>
        <div class="about-split">
          <div>
            <p style="color:var(--muted);margin-bottom:1rem;" data-editable="about.story">Over the past seven years I have helped seed-to-Series B teams ship polished web products from zero to scale.</p>
            <p style="color:var(--muted);" data-editable="about.extendedBio">Every project blends clear user research, resilient TypeScript systems, and obsessive visual polish.</p>
          </div>
          <div class="kpb-portrait-wrap about-photo-box" data-photo-slot="aboutPic">
            <img class="kpb-portrait-img" src="${DEFAULT_ABOUT_PHOTO_SVG}" alt="Workspace">
          </div>
        </div>
        <div class="stats-row" data-list="stats">${initialStatsMarkup()}</div>
      </section>

      <section id="services" data-section="services">
        <div class="eyebrow">How I Help</div>
        <h2 class="sec-title">Services &amp; Engagement</h2>
        <div class="cards-3" data-list="services">${initialServicesMarkup()}</div>
      </section>

      <section id="skills" data-section="skills">
        <div class="eyebrow">Capabilities</div>
        <h2 class="sec-title">Core Stack</h2>
        <div class="cards-3" data-list="skills">${initialSkillsMarkup()}</div>
      </section>

      <section id="experience" data-section="experience">
        <div class="eyebrow">Career</div>
        <h2 class="sec-title">Experience</h2>
        <div class="cards-3" data-list="experience">${initialExperienceMarkup()}</div>
      </section>

      <section id="education" data-section="education">
        <div class="eyebrow">Credentials</div>
        <h2 class="sec-title">Education</h2>
        <div class="cards-3" data-list="education">${initialEducationMarkup()}</div>
      </section>

      <section id="testimonials" data-section="testimonials">
        <div class="eyebrow">Client Notes</div>
        <h2 class="sec-title">Testimonials</h2>
        <div class="cards-3" data-list="testimonials">${initialTestimonialsMarkup()}</div>
      </section>

      <section id="contact" data-section="contact">
        <div class="eyebrow">Get In Touch</div>
        <h2 class="sec-title" data-editable="contact.heading">Let&apos;s build something memorable.</h2>
        <p style="color:var(--muted);margin-bottom:1.5rem;" data-editable="contact.subheading">Share your project timeline, goals, or role details.</p>
        <div class="contact-grid">
          <div class="kpb-service-card">
            <p style="margin-bottom:0.75rem;"><strong>Email:</strong> <a href="mailto:alex@example.com" data-contact-link="email" data-editable="contact.email" style="color:var(--secondary);">alex@example.com</a></p>
            <p style="margin-bottom:0.75rem;"><strong>Phone:</strong> <a href="tel:+639175550142" data-contact-link="phone" data-editable="contact.phone" style="color:var(--text);">+63 917 555 0142</a></p>
            <p><strong>Location:</strong> <span data-editable="contact.location">Manila, Philippines</span></p>
          </div>
          <form class="contact-form" id="portfolioContactForm">
            <input type="text" placeholder="Your Name" required>
            <input type="email" placeholder="Your Email" required>
            <textarea placeholder="Project brief..." required></textarea>
            <button type="submit" class="kpb-btn-primary" data-editable="contact.ctaButtonText">Send Inquiry</button>
            <p id="contactFeedback" style="display:none;font-size:0.88rem;"></p>
          </form>
        </div>
        <footer class="site-footer">
          <span>&copy; <span class="current-year">2026</span> <span data-editable="footer.copyrightName">Alex Rivera</span></span>
          <span data-editable="footer.tagline">Crafted with precision &amp; clarity.</span>
        </footer>
      </section>
    </main>
  </div>
${bodyTail('#818cf8')}`;
}

export function buildEgnisEditorial() {
  const styles = `
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    :root {
      --bg: #08080a;
      --surface: #111115;
      --primary: #e5cca0;
      --secondary: #b89860;
      --text: #f5f2eb;
      --muted: #9e998e;
      --line: rgba(229, 204, 160, 0.2);
      --border-radius: 14px;
    }
    body { font-family: 'Plus Jakarta Sans', sans-serif; background: var(--bg); color: var(--text); line-height: 1.65; overflow-x: hidden; }
    h1, h2, .serif { font-family: 'Cormorant Garamond', Georgia, serif; }
    .container { max-width: 1220px; margin: 0 auto; padding: 0 26px; }
    nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: rgba(8,8,10,0.86); backdrop-filter: blur(18px); border-bottom: 1px solid var(--line); }
    .nav-container { max-width: 1220px; margin: 0 auto; padding: 1rem 26px; display: flex; justify-content: space-between; align-items: center; }
    .logo { font-family: 'Cormorant Garamond', serif; font-size: 1.65rem; font-weight: 700; color: var(--primary); }
    .nav-links { display: flex; list-style: none; gap: 1.8rem; }
    .nav-links a { color: var(--muted); text-decoration: none; font-size: 0.82rem; text-transform: uppercase; letter-spacing: 0.14em; font-weight: 600; }
    .nav-links a:hover { color: var(--primary); }
    .menu-toggle { display: none; background: transparent; border: 1px solid var(--line); color: var(--primary); width: 40px; height: 40px; border-radius: 8px; flex-direction: column; justify-content: center; align-items: center; gap: 4px; cursor: pointer; }
    .menu-toggle span { width: 17px; height: 1.5px; background: currentColor; }
    .hero { padding: 4.5rem 0 3.5rem; border-bottom: 1px solid var(--line); }
    .hero-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 3.5rem; align-items: center; }
    .eyebrow { display: inline-flex; align-items: center; gap: 10px; font-size: 0.78rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--primary); font-weight: 600; margin-bottom: 1rem; }
    .hero h1 { font-size: clamp(3rem, 6vw, 5.2rem); font-weight: 600; line-height: 0.98; margin-bottom: 1.15rem; }
    .hero-sub { color: var(--muted); font-size: 1.04rem; max-width: 540px; margin-bottom: 2rem; }
    .kpb-btn-primary { display: inline-flex; align-items: center; gap: 8px; padding: 0.92rem 1.75rem; border-radius: var(--border-radius); background: var(--primary); color: #08080a; font-weight: 700; text-decoration: none; border: none; cursor: pointer; }
    .kpb-btn-secondary { display: inline-flex; align-items: center; gap: 8px; padding: 0.92rem 1.75rem; border-radius: var(--border-radius); border: 1px solid var(--line); color: var(--text); font-weight: 600; text-decoration: none; }
    .portrait-card { background: var(--surface); border: 1px solid var(--line); border-radius: calc(var(--border-radius) + 4px); padding: 14px; }
    .portrait-slot { aspect-ratio: 3 / 4; border-radius: var(--border-radius); }
    .portrait-cap { display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--muted); padding: 0.85rem 0.25rem 0.2rem; }
    .marquee-strip { padding: 1.1rem 0; border-bottom: 1px solid var(--line); overflow: hidden; white-space: nowrap; color: var(--primary); font-family: 'Cormorant Garamond', serif; font-size: 1.35rem; font-style: italic; }
    .marquee-track { display: inline-flex; gap: 1.5rem; }
    .marquee-track em { color: var(--muted); font-style: normal; }
    section { padding: 4.5rem 0; border-bottom: 1px solid rgba(255,255,255,0.06); }
    .sec-title { font-size: clamp(2.1rem, 4vw, 3.1rem); font-weight: 600; margin-bottom: 2rem; }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(310px, 1fr)); gap: 1.5rem; }
    .kpb-project-card { background: var(--surface); border: 1px solid var(--line); border-radius: var(--border-radius); overflow: hidden; display: flex; flex-direction: column; }
    .kpb-project-body { padding: 1.5rem; display: flex; flex-direction: column; gap: 0.65rem; flex: 1; }
    .kpb-project-meta { display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--primary); letter-spacing: 0.08em; text-transform: uppercase; }
    .kpb-project-title { font-family: 'Cormorant Garamond', serif; font-size: 1.6rem; font-weight: 600; }
    .kpb-project-desc { color: var(--muted); font-size: 0.92rem; }
    .kpb-project-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .kpb-tag { font-size: 0.74rem; padding: 3px 10px; border-radius: 999px; border: 1px solid var(--line); color: var(--primary); }
    .kpb-project-actions { display: flex; gap: 1rem; margin-top: auto; padding-top: 0.6rem; }
    .kpb-open-case { background: none; border: none; color: var(--primary); font-weight: 700; cursor: pointer; font-family: inherit; }
    .kpb-project-actions a { color: var(--muted); text-decoration: none; font-size: 0.86rem; }
    .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.25rem; }
    .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { background: var(--surface); border: 1px solid var(--line); border-radius: var(--border-radius); padding: 1.5rem; }
    .kpb-stat-val { font-family: 'Cormorant Garamond', serif; font-size: 2.5rem; color: var(--primary); font-weight: 700; }
    .kpb-stat-lbl { color: var(--muted); font-size: 0.84rem; }
    .kpb-service-head, .kpb-skill-top, .kpb-exp-meta, .kpb-edu-meta { display: flex; justify-content: space-between; color: var(--primary); font-size: 0.84rem; margin-bottom: 0.5rem; }
    .kpb-skill-bar { height: 5px; background: rgba(255,255,255,0.08); border-radius: 999px; margin-top: 0.75rem; overflow: hidden; }
    .kpb-skill-fill { height: 100%; background: var(--primary); }
    .contact-grid { display: grid; grid-template-columns: 1fr 1.15fr; gap: 2rem; }
    .luxe-form { display: grid; gap: 0.9rem; }
    .luxe-form input, .luxe-form textarea { width: 100%; padding: 0.9rem 1rem; border-radius: 10px; background: var(--surface); border: 1px solid var(--line); color: var(--text); font-family: inherit; }
    .luxe-form textarea { min-height: 115px; }
    footer.site-footer { padding: 2.5rem 0; text-align: center; color: var(--muted); font-size: 0.88rem; }
    @media (max-width: 860px) {
      .hero-grid, .contact-grid { grid-template-columns: 1fr; }
      .menu-toggle { display: flex; }
      .nav-links { position: fixed; top: 0; right: -100%; width: 250px; height: 100vh; flex-direction: column; padding: 5rem 2rem; background: var(--surface); border-left: 1px solid var(--line); transition: right 0.25s; }
      .nav-links.active { right: 0; }
    }
  `;

  return `${headBlock({
    title: 'Alex Rivera — Egnis Editorial',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
    themeColor: '#08080a',
    styles
  })}
<body>
  <header>
    <nav data-element="nav" aria-label="Main navigation">
      <div class="nav-container">
        <div class="logo" data-editable="brand.brandMark">Alex Rivera</div>
        <button type="button" class="menu-toggle" id="menuToggle" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <ul class="nav-links" id="navMenu">
          <li><a href="#hero">Editorial</a></li>
          <li><a href="#projects">Gallery</a></li>
          <li><a href="#about">Profile</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Inquire</a></li>
        </ul>
      </div>
    </nav>
  </header>

  <div class="marquee-strip">
    <div class="container marquee-track" data-marquee-track>
      <span>Art Direction</span> <em>/</em> <span>Product Systems</span> <em>/</em> <span>Editorial Web</span> <em>/</em> <span>Brand Craft</span>
    </div>
  </div>

  <main data-sections-root>
    <section class="hero" id="hero" data-section="hero">
      <div class="container hero-grid">
        <div>
          <div class="eyebrow" data-availability-badge data-editable="brand.availabilityText">Available for select commissions</div>
          <h1 data-editable="hero.headline">Visual systems &amp; software told like cinema.</h1>
          <p class="hero-sub" data-editable="hero.subheadline">Creative director and engineer crafting bespoke digital flagships, editorial storefronts, and interactive stories.</p>
          <div style="display:flex;gap:1rem;flex-wrap:wrap;">
            <a href="#projects" class="kpb-btn-primary" data-cta="primary"><span data-editable="hero.primaryCtaLabel">View Exhibition</span></a>
            <a href="#contact" class="kpb-btn-secondary" data-cta="secondary"><span data-editable="hero.secondaryCtaLabel">Commission Work</span></a>
          </div>
          <div class="kpb-tech-strip" data-hero-tech-strip>${initialHeroTechStripMarkup()}</div>
        </div>
        <div class="portrait-card">
          <div class="kpb-portrait-wrap portrait-slot" data-photo-slot="profilePic">
            <img class="kpb-portrait-img" data-slot="profilePic" src="${DEFAULT_PORTRAIT_SVG}" alt="Editorial Portrait">
          </div>
          <div class="portrait-cap">
            <span data-editable="hero.photoCaption">35mm Portrait Series · Manila</span>
            <span data-editable="hero.eyebrow">Creative Director</span>
          </div>
        </div>
      </div>
    </section>

    <section id="techstack" data-section="techstack">
      <div class="container">
        <div class="eyebrow">Capabilities Matrix</div>
        <h2 class="sec-title" data-editable="techStack.heading">Technologies &amp; Stack</h2>
        ${initialTechStackMarkup('minimal', 'accent')}
      </div>
    </section>

    <section id="projects" data-section="projects">
      <div class="container">
        <div class="eyebrow">Exhibition</div>
        <h2 class="sec-title">Selected Works</h2>
        <div class="projects-grid" data-list="projects">${initialProjectsMarkup()}</div>
      </div>
    </section>

    <section id="about" data-section="about">
      <div class="container">
        <div class="eyebrow">Monograph</div>
        <h2 class="sec-title" data-editable="about.heading">Deliberate pacing. Timeless utility.</h2>
        <div class="grid-3" style="margin-bottom:2rem;align-items:center;">
          <p style="color:var(--muted);" data-editable="about.story">I merge print editorial sensibilities with modern engineering so brands command attention without visual noise.</p>
          <p style="color:var(--muted);" data-editable="about.extendedBio">Previously led digital launches for architecture studios, luxury retail houses, and SaaS startups.</p>
          <div class="kpb-portrait-wrap" style="aspect-ratio:4/3;border-radius:14px;border:1px solid var(--line);" data-photo-slot="aboutPic">
            <img class="kpb-portrait-img" src="${DEFAULT_ABOUT_PHOTO_SVG}" alt="Studio">
          </div>
        </div>
        <div class="grid-3" data-list="stats">${initialStatsMarkup()}</div>
      </div>
    </section>

    <section id="services" data-section="services">
      <div class="container"><div class="eyebrow">Practice</div><h2 class="sec-title">Offerings</h2><div class="grid-3" data-list="services">${initialServicesMarkup()}</div></div>
    </section>

    <section id="skills" data-section="skills">
      <div class="container"><div class="eyebrow">Disciplines</div><h2 class="sec-title">Expertise</h2><div class="grid-3" data-list="skills">${initialSkillsMarkup()}</div></div>
    </section>

    <section id="experience" data-section="experience">
      <div class="container"><div class="eyebrow">Tenure</div><h2 class="sec-title">Experience</h2><div class="grid-3" data-list="experience">${initialExperienceMarkup()}</div></div>
    </section>

    <section id="education" data-section="education">
      <div class="container"><div class="eyebrow">Studies</div><h2 class="sec-title">Education</h2><div class="grid-3" data-list="education">${initialEducationMarkup()}</div></div>
    </section>

    <section id="testimonials" data-section="testimonials">
      <div class="container"><div class="eyebrow">Endorsements</div><h2 class="sec-title">Client Words</h2><div class="grid-3" data-list="testimonials">${initialTestimonialsMarkup()}</div></div>
    </section>

    <section id="contact" data-section="contact">
      <div class="container">
        <div class="eyebrow">Desk</div>
        <h2 class="sec-title" data-editable="contact.heading">Begin a Dialogue</h2>
        <p style="color:var(--muted);margin-bottom:1.5rem;" data-editable="contact.subheading">For commissions, creative direction, or advisory roles.</p>
        <div class="contact-grid">
          <div class="kpb-service-card">
            <p style="margin-bottom:0.8rem;"><strong>Email:</strong> <a href="mailto:alex@example.com" data-contact-link="email" data-editable="contact.email" style="color:var(--primary);">alex@example.com</a></p>
            <p style="margin-bottom:0.8rem;"><strong>Phone:</strong> <a href="tel:+639175550142" data-contact-link="phone" data-editable="contact.phone" style="color:var(--text);">+63 917 555 0142</a></p>
            <p style="margin-bottom:1.25rem;"><strong>Studio:</strong> <span data-editable="contact.location">Manila, Philippines</span></p>
            <div style="display:flex;gap:1rem;font-size:1.1rem;">${socialIconsMarkup()}</div>
          </div>
          <form class="luxe-form" id="portfolioContactForm">
            <input type="text" placeholder="Your Full Name" required>
            <input type="email" placeholder="Your Email" required>
            <textarea placeholder="Project vision &amp; timeline..." required></textarea>
            <button type="submit" class="kpb-btn-primary" data-editable="contact.ctaButtonText">Send Inquiry</button>
            <p id="contactFeedback" style="display:none;font-size:0.88rem;"></p>
          </form>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">&copy; <span class="current-year">2026</span> <span data-editable="footer.copyrightName">Alex Rivera</span> · <span data-editable="footer.tagline">Egnis Editorial Edition</span></div>
  </footer>
${bodyTail('#e5cca0')}`;
}

export function buildSwissMonolith() {
  const styles = `
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    :root {
      --bg: #f6f3ec;
      --surface: #ece7dc;
      --primary: #c2410c;
      --secondary: #181715;
      --text: #181715;
      --muted: #5c574d;
      --rule: rgba(24, 23, 21, 0.16);
      --border-radius: 10px;
    }
    body { font-family: 'DM Sans', sans-serif; background: var(--bg); color: var(--text); line-height: 1.65; overflow-x: hidden; }
    h1, h2 { font-family: 'Instrument Serif', Georgia, serif; font-weight: 400; }
    .container { max-width: 1180px; margin: 0 auto; padding: 0 24px; }
    nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: rgba(246,243,236,0.92); backdrop-filter: blur(12px); border-bottom: 1px solid var(--rule); }
    .nav-container { max-width: 1180px; margin: 0 auto; padding: 0.95rem 24px; display: flex; justify-content: space-between; align-items: center; }
    .logo { font-family: 'Instrument Serif', serif; font-size: 1.7rem; }
    .nav-links { display: flex; list-style: none; gap: 1.75rem; }
    .nav-links a { color: var(--muted); text-decoration: none; font-size: 0.88rem; font-weight: 500; }
    .nav-links a:hover { color: var(--primary); }
    .menu-toggle { display: none; background: transparent; border: 1px solid var(--rule); width: 40px; height: 40px; border-radius: 8px; flex-direction: column; justify-content: center; align-items: center; gap: 4px; cursor: pointer; }
    .menu-toggle span { width: 17px; height: 1.5px; background: var(--text); }
    .hero { padding: 4.5rem 0 4rem; border-bottom: 1px solid var(--rule); }
    .hero-grid { display: grid; grid-template-columns: 1.3fr 0.7fr; gap: 3rem; align-items: center; }
    .eyebrow { font-size: 0.76rem; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--primary); margin-bottom: 0.75rem; }
    .hero h1 { font-size: clamp(3.1rem, 6.2vw, 5.4rem); line-height: 0.97; margin-bottom: 1rem; }
    .hero-sub { font-size: 1.05rem; color: var(--muted); max-width: 560px; margin-bottom: 1.75rem; }
    .kpb-btn-primary { display: inline-flex; padding: 0.9rem 1.65rem; border-radius: var(--border-radius); background: var(--text); color: var(--bg); font-weight: 600; text-decoration: none; border: none; cursor: pointer; }
    .kpb-btn-primary:hover { background: var(--primary); }
    .kpb-btn-secondary { display: inline-flex; padding: 0.9rem 1.65rem; border-radius: var(--border-radius); border: 1px solid var(--rule); color: var(--text); font-weight: 600; text-decoration: none; }
    .swiss-frame { background: var(--surface); border: 1px solid var(--rule); padding: 12px; border-radius: var(--border-radius); }
    .swiss-portrait { aspect-ratio: 4 / 5; border-radius: calc(var(--border-radius) - 4px); }
    section { padding: 4rem 0; border-bottom: 1px solid var(--rule); }
    .swiss-head { display: grid; grid-template-columns: 220px 1fr; gap: 2rem; margin-bottom: 2rem; align-items: baseline; }
    .sec-title { font-size: clamp(2rem, 3.8vw, 3rem); }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.25rem; }
    .kpb-project-card { background: #fff; border: 1px solid var(--rule); border-radius: var(--border-radius); overflow: hidden; display: flex; flex-direction: column; }
    .kpb-project-body { padding: 1.4rem; display: flex; flex-direction: column; gap: 0.65rem; flex: 1; }
    .kpb-project-meta { display: flex; justify-content: space-between; font-size: 0.76rem; font-weight: 700; color: var(--primary); text-transform: uppercase; }
    .kpb-project-title { font-family: 'Instrument Serif', serif; font-size: 1.6rem; }
    .kpb-project-desc { color: var(--muted); font-size: 0.92rem; }
    .kpb-project-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .kpb-tag { font-size: 0.72rem; padding: 3px 9px; border-radius: 999px; background: var(--surface); border: 1px solid var(--rule); }
    .kpb-project-actions { display: flex; gap: 1rem; margin-top: auto; padding-top: 0.5rem; }
    .kpb-open-case { background: none; border: none; color: var(--primary); font-weight: 700; cursor: pointer; font-family: inherit; }
    .kpb-project-actions a { color: var(--muted); text-decoration: none; font-size: 0.86rem; }
    .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; }
    .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { background: #fff; border: 1px solid var(--rule); border-radius: var(--border-radius); padding: 1.4rem; }
    .kpb-stat-val { font-family: 'Instrument Serif', serif; font-size: 2.5rem; color: var(--primary); }
    .kpb-stat-lbl { font-size: 0.84rem; color: var(--muted); }
    .kpb-service-head, .kpb-skill-top, .kpb-exp-meta, .kpb-edu-meta { display: flex; justify-content: space-between; color: var(--primary); font-size: 0.82rem; font-weight: 700; margin-bottom: 0.5rem; }
    .kpb-skill-bar { height: 4px; background: var(--surface); margin-top: 0.75rem; }
    .kpb-skill-fill { height: 100%; background: var(--primary); }
    .contact-grid { display: grid; grid-template-columns: 1fr 1.15fr; gap: 2rem; }
    .swiss-form { display: grid; gap: 0.85rem; }
    .swiss-form input, .swiss-form textarea { width: 100%; padding: 0.85rem 1rem; background: #fff; border: 1px solid var(--rule); border-radius: var(--border-radius); font-family: inherit; }
    .swiss-form textarea { min-height: 115px; }
    footer.site-footer { padding: 2.25rem 0; text-align: center; color: var(--muted); font-size: 0.88rem; }
    @media (max-width: 840px) {
      .hero-grid, .swiss-head, .contact-grid { grid-template-columns: 1fr; }
      .menu-toggle { display: flex; }
      .nav-links { position: fixed; top: 0; right: -100%; width: 250px; height: 100vh; flex-direction: column; padding: 5rem 1.75rem; background: var(--bg); border-left: 1px solid var(--rule); transition: right 0.25s; }
      .nav-links.active { right: 0; }
    }
  `;

  return `${headBlock({
    title: 'Alex Rivera — Swiss Monolith',
    fontsHref: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Instrument+Serif:ital@0;1&display=swap',
    themeColor: '#f6f3ec',
    styles
  })}
<body>
  <header>
    <nav data-element="nav" aria-label="Main navigation">
      <div class="nav-container">
        <div class="logo" data-editable="brand.brandMark">Alex Rivera</div>
        <button type="button" class="menu-toggle" id="menuToggle" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <ul class="nav-links" id="navMenu">
          <li><a href="#hero">Index</a></li>
          <li><a href="#projects">Archive</a></li>
          <li><a href="#about">Profile</a></li>
          <li><a href="#experience">Ledger</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  </header>

  <main data-sections-root>
    <section class="hero" id="hero" data-section="hero">
      <div class="container hero-grid">
        <div>
          <div class="eyebrow" data-availability-badge data-editable="brand.availabilityText">Monograph Edition · Open for Commissions</div>
          <h1 data-editable="hero.headline">Structured digital craft for modern brands.</h1>
          <p class="hero-sub" data-editable="hero.subheadline">Design technologist &amp; full-stack engineer focused on Swiss grid clarity, lasting utility, and editorial interfaces.</p>
          <div style="display:flex;gap:0.85rem;flex-wrap:wrap;">
            <a href="#projects" class="kpb-btn-primary" data-cta="primary"><span data-editable="hero.primaryCtaLabel">Explore Plates</span></a>
            <a href="#contact" class="kpb-btn-secondary" data-cta="secondary"><span data-editable="hero.secondaryCtaLabel">Get in Touch</span></a>
          </div>
          <div class="kpb-tech-strip" data-hero-tech-strip>${initialHeroTechStripMarkup()}</div>
        </div>
        <div class="swiss-frame">
          <div class="kpb-portrait-wrap swiss-portrait" data-photo-slot="profilePic">
            <img class="kpb-portrait-img" data-slot="profilePic" src="${DEFAULT_PORTRAIT_SVG}" alt="Portrait">
          </div>
          <div style="padding-top:0.65rem;font-size:0.78rem;color:var(--muted);display:flex;justify-content:space-between;">
            <span data-editable="hero.photoCaption">Plate 00 · Portrait</span>
            <span data-editable="hero.eyebrow">Design Engineer</span>
          </div>
        </div>
      </div>
    </section>

    <section id="techstack" data-section="techstack">
      <div class="container">
        <div class="swiss-head"><span class="eyebrow">00 / Stack</span><h2 class="sec-title" data-editable="techStack.heading">Technologies &amp; Stack</h2></div>
        ${initialTechStackMarkup('minimal', 'mono')}
      </div>
    </section>

    <section id="projects" data-section="projects">
      <div class="container">
        <div class="swiss-head"><span class="eyebrow">01 / Archive</span><h2 class="sec-title">Published Works</h2></div>
        <div class="projects-grid" data-list="projects">${initialProjectsMarkup()}</div>
      </div>
    </section>

    <section id="about" data-section="about">
      <div class="container">
        <div class="swiss-head"><span class="eyebrow">02 / Profile</span><h2 class="sec-title" data-editable="about.heading">Quiet precision in every pixel.</h2></div>
        <div class="grid-3" style="margin-bottom:1.5rem;align-items:center;">
          <p style="color:var(--muted);" data-editable="about.story">Building software that respects reader attention through disciplined grid geometry and fast load times.</p>
          <p style="color:var(--muted);" data-editable="about.extendedBio">Trusted by design teams and technical founders across three continents.</p>
          <div class="kpb-portrait-wrap" style="aspect-ratio:4/3;border-radius:10px;border:1px solid var(--rule);" data-photo-slot="aboutPic">
            <img class="kpb-portrait-img" src="${DEFAULT_ABOUT_PHOTO_SVG}" alt="Studio">
          </div>
        </div>
        <div class="grid-3" data-list="stats">${initialStatsMarkup()}</div>
      </div>
    </section>

    <section id="services" data-section="services"><div class="container"><div class="swiss-head"><span class="eyebrow">03 / Practice</span><h2 class="sec-title">Services</h2></div><div class="grid-3" data-list="services">${initialServicesMarkup()}</div></div></section>
    <section id="skills" data-section="skills"><div class="container"><div class="swiss-head"><span class="eyebrow">04 / Tools</span><h2 class="sec-title">Capabilities</h2></div><div class="grid-3" data-list="skills">${initialSkillsMarkup()}</div></div></section>
    <section id="experience" data-section="experience"><div class="container"><div class="swiss-head"><span class="eyebrow">05 / Ledger</span><h2 class="sec-title">Experience</h2></div><div class="grid-3" data-list="experience">${initialExperienceMarkup()}</div></div></section>
    <section id="education" data-section="education"><div class="container"><div class="swiss-head"><span class="eyebrow">06 / Studies</span><h2 class="sec-title">Education</h2></div><div class="grid-3" data-list="education">${initialEducationMarkup()}</div></div></section>
    <section id="testimonials" data-section="testimonials"><div class="container"><div class="swiss-head"><span class="eyebrow">07 / Notes</span><h2 class="sec-title">Testimonials</h2></div><div class="grid-3" data-list="testimonials">${initialTestimonialsMarkup()}</div></div></section>

    <section id="contact" data-section="contact">
      <div class="container">
        <div class="swiss-head"><span class="eyebrow">08 / Contact</span><h2 class="sec-title" data-editable="contact.heading">Correspondence</h2></div>
        <div class="contact-grid">
          <div class="kpb-service-card">
            <p style="margin-bottom:0.8rem;"><strong>Email:</strong> <a href="mailto:alex@example.com" data-contact-link="email" data-editable="contact.email" style="color:var(--primary);">alex@example.com</a></p>
            <p style="margin-bottom:0.8rem;"><strong>Phone:</strong> <a href="tel:+639175550142" data-contact-link="phone" data-editable="contact.phone" style="color:var(--text);">+63 917 555 0142</a></p>
            <p style="margin-bottom:1.25rem;"><strong>Base:</strong> <span data-editable="contact.location">Manila, Philippines</span></p>
            <div style="display:flex;gap:1rem;">${socialIconsMarkup()}</div>
          </div>
          <form class="swiss-form" id="portfolioContactForm">
            <input type="text" placeholder="Your Name" required>
            <input type="email" placeholder="Your Email" required>
            <textarea placeholder="Write your message..." required></textarea>
            <button type="submit" class="kpb-btn-primary" data-editable="contact.ctaButtonText">Send Note</button>
            <p id="contactFeedback" style="display:none;font-size:0.88rem;"></p>
          </form>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer"><div class="container">&copy; <span class="current-year">2026</span> <span data-editable="footer.copyrightName">Alex Rivera</span> · <span data-editable="footer.tagline">Swiss Monolith Edition</span></div></footer>
${bodyTail('#c2410c')}`;
}

export function buildLuneJournal() {
  const styles = `
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    :root {
      --bg: #0c0c0e;
      --surface: #141418;
      --primary: #e4e4e7;
      --secondary: #a1a1aa;
      --text: #fafafa;
      --muted: #9ca3af;
      --line: rgba(255, 255, 255, 0.1);
      --border-radius: 14px;
    }
    body { font-family: 'Inter', sans-serif; background: var(--bg); color: var(--text); line-height: 1.7; overflow-x: hidden; }
    h1, h2 { font-family: 'Newsreader', Georgia, serif; font-weight: 500; }
    .container { max-width: 960px; margin: 0 auto; padding: 0 24px; }
    nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: rgba(12,12,14,0.88); backdrop-filter: blur(14px); border-bottom: 1px solid var(--line); }
    .nav-container { max-width: 960px; margin: 0 auto; padding: 0.9rem 24px; display: flex; justify-content: space-between; align-items: center; }
    .logo { font-family: 'Newsreader', serif; font-size: 1.45rem; }
    .nav-links { display: flex; list-style: none; gap: 1.5rem; }
    .nav-links a { color: var(--muted); text-decoration: none; font-size: 0.86rem; }
    .nav-links a:hover { color: var(--text); }
    .menu-toggle { display: none; background: var(--surface); border: 1px solid var(--line); color: var(--text); width: 38px; height: 38px; border-radius: 8px; flex-direction: column; justify-content: center; align-items: center; gap: 4px; cursor: pointer; }
    .menu-toggle span { width: 16px; height: 1.5px; background: currentColor; }
    .hero { padding: 5rem 0 4rem; border-bottom: 1px solid var(--line); }
    .hero-top { display: flex; align-items: center; gap: 1.5rem; margin-bottom: 2rem; flex-wrap: wrap; }
    .lune-avatar { width: 88px; height: 88px; border-radius: 50%; border: 1px solid var(--line); }
    .hero h1 { font-size: clamp(2.6rem, 5.4vw, 4.3rem); line-height: 1.06; margin-bottom: 1rem; }
    .hero-sub { font-size: 1.08rem; color: var(--muted); max-width: 680px; margin-bottom: 2rem; }
    .kpb-btn-primary { display: inline-flex; padding: 0.85rem 1.5rem; border-radius: 999px; background: var(--text); color: var(--bg); font-weight: 700; text-decoration: none; border: none; cursor: pointer; font-size: 0.88rem; }
    .kpb-btn-secondary { display: inline-flex; padding: 0.85rem 1.5rem; border-radius: 999px; border: 1px solid var(--line); color: var(--text); font-weight: 600; text-decoration: none; font-size: 0.88rem; }
    section { padding: 4rem 0; border-bottom: 1px solid var(--line); }
    .eyebrow { font-size: 0.76rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); margin-bottom: 0.5rem; }
    .sec-title { font-size: clamp(1.9rem, 3.4vw, 2.6rem); margin-bottom: 1.75rem; }
    .projects-stack { display: grid; gap: 1.5rem; }
    .kpb-project-card { background: var(--surface); border: 1px solid var(--line); border-radius: var(--border-radius); overflow: hidden; display: grid; grid-template-columns: 1fr 1.1fr; }
    .kpb-project-body { padding: 1.65rem; display: flex; flex-direction: column; gap: 0.7rem; }
    .kpb-project-meta { display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--muted); }
    .kpb-project-title { font-family: 'Newsreader', serif; font-size: 1.65rem; }
    .kpb-project-desc { color: var(--muted); font-size: 0.92rem; }
    .kpb-project-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .kpb-tag { font-size: 0.72rem; padding: 3px 9px; border-radius: 999px; border: 1px solid var(--line); color: var(--secondary); }
    .kpb-project-actions { display: flex; gap: 1rem; margin-top: auto; }
    .kpb-open-case { background: none; border: none; color: var(--text); font-weight: 700; cursor: pointer; font-family: inherit; }
    .kpb-project-actions a { color: var(--muted); text-decoration: none; font-size: 0.86rem; }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; }
    .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { background: var(--surface); border: 1px solid var(--line); border-radius: var(--border-radius); padding: 1.4rem; }
    .kpb-stat-val { font-family: 'Newsreader', serif; font-size: 2.3rem; }
    .kpb-stat-lbl { color: var(--muted); font-size: 0.84rem; }
    .kpb-service-head, .kpb-skill-top, .kpb-exp-meta, .kpb-edu-meta { display: flex; justify-content: space-between; font-size: 0.82rem; color: var(--muted); margin-bottom: 0.5rem; }
    .kpb-skill-bar { height: 4px; background: rgba(255,255,255,0.08); margin-top: 0.75rem; }
    .kpb-skill-fill { height: 100%; background: var(--text); }
    .lune-form { display: grid; gap: 0.85rem; }
    .lune-form input, .lune-form textarea { width: 100%; padding: 0.85rem 1rem; background: var(--surface); border: 1px solid var(--line); border-radius: 10px; color: var(--text); font-family: inherit; }
    .lune-form textarea { min-height: 110px; }
    footer.site-footer { padding: 2.25rem 0; text-align: center; color: var(--muted); font-size: 0.86rem; }
    @media (max-width: 780px) {
      .kpb-project-card { grid-template-columns: 1fr; }
      .menu-toggle { display: flex; }
      .nav-links { position: fixed; top: 0; right: -100%; width: 240px; height: 100vh; flex-direction: column; padding: 5rem 1.5rem; background: var(--surface); border-left: 1px solid var(--line); transition: right 0.25s; }
      .nav-links.active { right: 0; }
    }
  `;

  return `${headBlock({
    title: 'Alex Rivera — Lune Journal',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&display=swap',
    themeColor: '#0c0c0e',
    styles
  })}
<body>
  <header>
    <nav data-element="nav" aria-label="Main navigation">
      <div class="nav-container">
        <div class="logo" data-editable="brand.brandMark">Alex Rivera</div>
        <button type="button" class="menu-toggle" id="menuToggle" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <ul class="nav-links" id="navMenu">
          <li><a href="#hero">Journal</a></li>
          <li><a href="#projects">Case Studies</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Timeline</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  </header>

  <main data-sections-root>
    <section class="hero" id="hero" data-section="hero">
      <div class="container">
        <div class="hero-top">
          <div class="kpb-portrait-wrap lune-avatar" data-photo-slot="profilePic">
            <img class="kpb-portrait-img" data-slot="profilePic" src="${DEFAULT_PORTRAIT_SVG}" alt="Portrait">
          </div>
          <div>
            <div style="font-weight:700;" data-editable="hero.eyebrow">Staff Product Designer &amp; Engineer</div>
            <div style="font-size:0.86rem;color:var(--muted);" data-availability-badge data-editable="brand.availabilityText">Available for select advisory &amp; builds</div>
          </div>
        </div>
        <h1 data-editable="hero.headline">Writing code and shaping calm product narratives.</h1>
        <p class="hero-sub" data-editable="hero.subheadline">Focused on deep case-study craftsmanship, typography, and fast full-stack execution.</p>
        <div style="display:flex;gap:0.85rem;flex-wrap:wrap;">
          <a href="#projects" class="kpb-btn-primary" data-cta="primary"><span data-editable="hero.primaryCtaLabel">Read Case Studies</span></a>
          <a href="#contact" class="kpb-btn-secondary" data-cta="secondary"><span data-editable="hero.secondaryCtaLabel">Get in Touch</span></a>
        </div>
        <div class="kpb-tech-strip" data-hero-tech-strip>${initialHeroTechStripMarkup()}</div>
      </div>
    </section>

    <section id="techstack" data-section="techstack"><div class="container"><div class="eyebrow">Stack</div><h2 class="sec-title" data-editable="techStack.heading">Technologies &amp; Stack</h2>${initialTechStackMarkup('pills', 'accent')}</div></section>
    <section id="projects" data-section="projects"><div class="container"><div class="eyebrow">Works</div><h2 class="sec-title">Featured Case Studies</h2><div class="projects-stack" data-list="projects">${initialProjectsMarkup()}</div></div></section>
    <section id="about" data-section="about"><div class="container"><div class="eyebrow">Essay</div><h2 class="sec-title" data-editable="about.heading">Practice &amp; Notes</h2><p style="color:var(--muted);margin-bottom:1.5rem;" data-editable="about.story">Quiet software puts the reader and customer first—eliminating visual friction across every interaction.</p><div class="grid-2" data-list="stats">${initialStatsMarkup()}</div></div></section>
    <section id="services" data-section="services"><div class="container"><div class="eyebrow">Advisory</div><h2 class="sec-title">Services</h2><div class="grid-2" data-list="services">${initialServicesMarkup()}</div></div></section>
    <section id="skills" data-section="skills"><div class="container"><div class="eyebrow">Craft</div><h2 class="sec-title">Capabilities</h2><div class="grid-2" data-list="skills">${initialSkillsMarkup()}</div></div></section>
    <section id="experience" data-section="experience"><div class="container"><div class="eyebrow">Log</div><h2 class="sec-title">Experience</h2><div class="grid-2" data-list="experience">${initialExperienceMarkup()}</div></div></section>
    <section id="education" data-section="education"><div class="container"><div class="eyebrow">Education</div><h2 class="sec-title">Academic Notes</h2><div class="grid-2" data-list="education">${initialEducationMarkup()}</div></div></section>
    <section id="testimonials" data-section="testimonials"><div class="container"><div class="eyebrow">Kind Words</div><h2 class="sec-title">Testimonials</h2><div class="grid-2" data-list="testimonials">${initialTestimonialsMarkup()}</div></div></section>

    <section id="contact" data-section="contact">
      <div class="container">
        <div class="eyebrow">Contact</div>
        <h2 class="sec-title" data-editable="contact.heading">Say Hello</h2>
        <div class="grid-2">
          <div class="kpb-service-card">
            <p style="margin-bottom:0.8rem;"><strong>Email:</strong> <a href="mailto:alex@example.com" data-contact-link="email" data-editable="contact.email" style="color:var(--text);">alex@example.com</a></p>
            <p style="margin-bottom:0.8rem;"><strong>Phone:</strong> <a href="tel:+639175550142" data-contact-link="phone" data-editable="contact.phone" style="color:var(--text);">+63 917 555 0142</a></p>
            <p style="margin-bottom:1.25rem;"><strong>Location:</strong> <span data-editable="contact.location">Manila, Philippines</span></p>
            <div style="display:flex;gap:1rem;">${socialIconsMarkup()}</div>
          </div>
          <form class="lune-form" id="portfolioContactForm">
            <input type="text" placeholder="Your Name" required>
            <input type="email" placeholder="Your Email" required>
            <textarea placeholder="Message..." required></textarea>
            <button type="submit" class="kpb-btn-primary" data-editable="contact.ctaButtonText">Send Message</button>
            <p id="contactFeedback" style="display:none;font-size:0.88rem;"></p>
          </form>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer"><div class="container">&copy; <span class="current-year">2026</span> <span data-editable="footer.copyrightName">Alex Rivera</span> · <span data-editable="footer.tagline">Lune Journal</span></div></footer>
${bodyTail('#e4e4e7')}`;
}
