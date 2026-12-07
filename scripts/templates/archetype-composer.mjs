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

function buildArchetypeCss(arch, theme) {
  const {
    bg = '#0c0e14',
    surface = '#161a24',
    primary = '#6366f1',
    secondary = '#22d3ee',
    text = '#f8fafc',
    muted = '#94a3b8',
    line = 'rgba(255,255,255,0.12)',
    radius = 16,
    headingFont = "'Space Grotesk', sans-serif",
    bodyFont = "'Inter', sans-serif",
    monoFont = "'JetBrains Mono', monospace",
    btnText = '#ffffff'
  } = theme;

  const base = `
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    :root {
      --bg: ${bg};
      --surface: ${surface};
      --primary: ${primary};
      --secondary: ${secondary};
      --text: ${text};
      --muted: ${muted};
      --line: ${line};
      --border-radius: ${radius}px;
    }
    body {
      font-family: ${bodyFont};
      background: var(--bg);
      color: var(--text);
      line-height: 1.65;
      overflow-x: hidden;
      position: relative;
    }
    h1, h2, h3, .sec-title { font-family: ${headingFont}; }
    .mono { font-family: ${monoFont}; }
    .container { max-width: 1180px; margin: 0 auto; padding: 0 24px; position: relative; z-index: 2; }
    .eyebrow {
      display: inline-flex; align-items: center; gap: 8px;
      font-family: ${monoFont}; font-size: 0.76rem; font-weight: 700;
      text-transform: uppercase; letter-spacing: 0.14em; color: var(--primary); margin-bottom: 0.7rem;
    }
    .sec-title { font-size: clamp(1.85rem, 3.6vw, 2.75rem); line-height: 1.1; margin-bottom: 1.45rem; font-weight: 800; }
    .kpb-btn-primary {
      display: inline-flex; align-items: center; gap: 8px; padding: 0.88rem 1.55rem;
      border-radius: var(--border-radius); background: var(--primary); color: ${btnText};
      font-weight: 700; text-decoration: none; border: none; cursor: pointer; font-size: 0.9rem;
    }
    .kpb-btn-secondary {
      display: inline-flex; align-items: center; gap: 8px; padding: 0.88rem 1.55rem;
      border-radius: var(--border-radius); border: 1px solid var(--line); color: var(--text);
      font-weight: 600; text-decoration: none; font-size: 0.9rem; background: transparent;
    }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 1.25rem; }
    .cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; }
    .kpb-project-card, .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card {
      background: var(--surface); border: 1px solid var(--line); border-radius: var(--border-radius);
    }
    .kpb-project-card { overflow: hidden; display: flex; flex-direction: column; }
    .kpb-project-body { padding: 1.35rem; display: flex; flex-direction: column; gap: 0.65rem; flex: 1; }
    .kpb-project-meta { display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--primary); font-weight: 700; }
    .kpb-project-title { font-size: 1.2rem; font-weight: 700; }
    .kpb-project-desc { font-size: 0.9rem; color: var(--muted); }
    .kpb-project-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .kpb-tag { font-size: 0.72rem; padding: 3px 9px; border-radius: 999px; border: 1px solid var(--line); color: var(--secondary); font-weight: 600; }
    .kpb-project-actions { display: flex; gap: 1rem; margin-top: auto; padding-top: 0.45rem; }
    .kpb-open-case { background: none; border: none; color: var(--primary); font-weight: 700; cursor: pointer; font-family: inherit; }
    .kpb-project-actions a { color: var(--muted); text-decoration: none; font-size: 0.85rem; }
    .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card { padding: 1.35rem; }
    .kpb-stat-val { font-size: 2.1rem; font-weight: 800; color: var(--primary); line-height: 1.1; }
    .kpb-stat-lbl { font-size: 0.82rem; color: var(--muted); margin-top: 0.3rem; }
    .kpb-service-head, .kpb-skill-top, .kpb-exp-meta, .kpb-edu-meta { display: flex; justify-content: space-between; color: var(--primary); font-weight: 700; font-size: 0.82rem; margin-bottom: 0.45rem; }
    .kpb-skill-bar { height: 6px; background: rgba(128,128,128,0.16); border-radius: 999px; margin-top: 0.7rem; overflow: hidden; }
    .kpb-skill-fill { height: 100%; background: linear-gradient(90deg, var(--primary), var(--secondary)); }
    .about-split { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 1.75rem; align-items: center; margin-bottom: 1.75rem; }
    .about-photo-box { aspect-ratio: 4/3; border-radius: var(--border-radius); border: 1px solid var(--line); }
    .contact-grid { display: grid; grid-template-columns: 1fr 1.15fr; gap: 1.5rem; }
    .arch-form { display: grid; gap: 0.85rem; }
    .arch-form input, .arch-form textarea { width: 100%; padding: 0.85rem 1rem; border-radius: var(--border-radius); background: var(--bg); border: 1px solid var(--line); color: var(--text); font-family: inherit; }
    .arch-form textarea { min-height: 110px; }
    .social-row { display: flex; gap: 0.75rem; flex-wrap: wrap; margin-top: 1rem; }
    .social-row a { width: 38px; height: 38px; border-radius: 10px; border: 1px solid var(--line); display: grid; place-items: center; color: var(--text); text-decoration: none; }
    .social-row a:hover { border-color: var(--primary); color: var(--primary); }
    section { padding: 4rem 0; border-bottom: 1px solid var(--line); position: relative; z-index: 2; }
    footer.site-footer { padding: 2.25rem 0; text-align: center; color: var(--muted); font-size: 0.86rem; position: relative; z-index: 2; }
  `;

  let archCss = '';
  if (arch === '3d-stage') {
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: rgba(10,12,20,0.82); backdrop-filter: blur(18px); border-bottom: 1px solid var(--line); }
      .nav-container { max-width: 1180px; margin: 0 auto; padding: 0.9rem 24px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-family: ${headingFont}; font-weight: 800; font-size: 1.15rem; }
      .nav-links { display: flex; list-style: none; gap: 1.5rem; }
      .nav-links a { color: var(--muted); text-decoration: none; font-size: 0.88rem; font-weight: 600; }
      .nav-links a:hover { color: var(--primary); }
      .hero { padding: 4.5rem 0; perspective: 1200px; overflow: hidden; }
      .hero-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 3rem; align-items: center; }
      .hero h1 { font-size: clamp(2.7rem, 5.2vw, 4.5rem); line-height: 1.02; margin-bottom: 1rem; }
      .hero-sub { font-size: 1.06rem; color: var(--muted); margin-bottom: 1.75rem; max-width: 560px; }
      .stage-3d-frame { position: relative; transform-style: preserve-3d; padding: 14px; background: var(--surface); border: 1px solid var(--line); border-radius: calc(var(--border-radius) + 4px); box-shadow: 0 30px 70px rgba(0,0,0,0.45); }
      .stage-portrait { aspect-ratio: 4/5; border-radius: var(--border-radius); }
      .fx-bg-canvas { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; opacity: 0.52; }
    `;
  } else if (arch === 'sidebar-split') {
    archCss = `
      .layout-shell { max-width: 1320px; margin: 0 auto; display: grid; grid-template-columns: 330px 1fr; min-height: 100vh; }
      .sticky-rail { position: sticky; top: 0; height: 100vh; overflow-y: auto; padding: 2.2rem 1.8rem; border-right: 1px solid var(--line); background: var(--surface); display: flex; flex-direction: column; justify-content: space-between; gap: 1.25rem; z-index: 50; }
      .rail-portrait { width: 108px; height: 128px; border-radius: var(--border-radius); border: 2px solid var(--primary); margin-bottom: 1rem; }
      .rail-nav { display: grid; gap: 0.3rem; list-style: none; margin: 1rem 0; }
      .rail-nav a { display: flex; justify-content: space-between; padding: 0.5rem 0.75rem; border-radius: 8px; color: var(--muted); text-decoration: none; font-size: 0.86rem; font-weight: 600; }
      .rail-nav a:hover { background: rgba(128,128,128,0.12); color: var(--text); }
      .feed-stream { padding: 2.5rem clamp(1.4rem, 4vw, 3.5rem); }
      .hero { padding: 1.5rem 0 3.5rem; }
      .hero h1 { font-size: clamp(2.5rem, 4.6vw, 4rem); line-height: 1.05; margin-bottom: 1rem; }
      .hero-sub { font-size: 1.05rem; color: var(--muted); margin-bottom: 1.65rem; max-width: 640px; }
      @media (max-width: 920px) { .layout-shell { grid-template-columns: 1fr; } .sticky-rail { position: static; height: auto; border-right: none; border-bottom: 1px solid var(--line); } }
    `;
  } else if (arch === 'duotone-split') {
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: var(--bg); border-bottom: 2px solid var(--line); }
      .nav-container { max-width: 1180px; margin: 0 auto; padding: 0.95rem 24px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-weight: 800; font-size: 1.2rem; }
      .nav-links { display: flex; list-style: none; gap: 1.5rem; }
      .nav-links a { color: var(--muted); text-decoration: none; font-weight: 600; font-size: 0.88rem; }
      .hero { padding: 0; border-bottom: 2px solid var(--line); }
      .duotone-grid { display: grid; grid-template-columns: 0.85fr 1.15fr; min-height: 540px; }
      .duotone-left { background: var(--primary); color: ${btnText}; padding: 3.5rem 2.5rem; display: flex; flex-direction: column; justify-content: center; gap: 1.25rem; }
      .duotone-right { padding: 3.5rem 3rem; display: flex; flex-direction: column; justify-content: center; background: var(--bg); }
      .hero h1 { font-size: clamp(2.5rem, 4.6vw, 4.1rem); line-height: 1.04; margin-bottom: 1rem; }
      .hero-sub { font-size: 1.04rem; color: var(--muted); margin-bottom: 1.75rem; }
      .duotone-portrait { aspect-ratio: 4/5; max-width: 340px; border-radius: var(--border-radius); border: 2px solid rgba(255,255,255,0.45); }
      @media (max-width: 860px) { .duotone-grid { grid-template-columns: 1fr; } }
    `;
  } else if (arch === 'bento-grid') {
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 12px; z-index: 1000; width: min(1140px, calc(100% - 28px)); margin: 12px auto 0; background: var(--surface); border: 1px solid var(--line); border-radius: 999px; }
      .nav-container { padding: 0.72rem 1.4rem; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-weight: 800; }
      .nav-links { display: flex; list-style: none; gap: 1.35rem; }
      .nav-links a { color: var(--muted); text-decoration: none; font-size: 0.86rem; font-weight: 600; }
      .hero { padding: 2.5rem 0 3.5rem; }
      .bento-hero-grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 1rem; }
      .bento-tile { background: var(--surface); border: 1px solid var(--line); border-radius: var(--border-radius); padding: 1.85rem; }
      .span-8 { grid-column: span 8; } .span-4 { grid-column: span 4; }
      .hero h1 { font-size: clamp(2.3rem, 4.4vw, 3.8rem); line-height: 1.06; margin-bottom: 0.9rem; }
      .hero-sub { color: var(--muted); margin-bottom: 1.5rem; }
      .bento-portrait { aspect-ratio: 4/5; border-radius: calc(var(--border-radius) - 4px); }
      @media (max-width: 860px) { .span-8, .span-4 { grid-column: span 12; } }
    `;
  } else if (arch === 'brutalist-blocks') {
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: var(--primary); color: ${btnText}; border-bottom: 3px solid currentColor; }
      .nav-container { max-width: 1180px; margin: 0 auto; padding: 0.85rem 24px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-family: ${monoFont}; font-weight: 700; text-transform: uppercase; font-size: 1.15rem; }
      .nav-links { display: flex; list-style: none; gap: 1.4rem; }
      .nav-links a { color: ${btnText}; text-decoration: none; font-family: ${monoFont}; font-weight: 700; text-transform: uppercase; font-size: 0.82rem; }
      .hero { padding: 3.5rem 0; border-bottom: 3px solid var(--line); }
      .hero-grid { display: grid; grid-template-columns: 1.25fr 0.75fr; gap: 2.5rem; align-items: center; }
      .hero h1 { font-size: clamp(2.6rem, 5.5vw, 4.8rem); line-height: 0.98; text-transform: uppercase; margin-bottom: 1rem; }
      .hero-sub { font-size: 1.04rem; margin-bottom: 1.65rem; max-width: 560px; }
      .kpb-btn-primary, .kpb-btn-secondary, .kpb-project-card, .kpb-stat-item, .kpb-service-card, .kpb-skill-item, .kpb-exp-item, .kpb-edu-item, .kpb-testimonial-card {
        border: 3px solid var(--line) !important; box-shadow: 6px 6px 0 var(--line);
      }
      .brutal-portrait { aspect-ratio: 4/5; border: 3px solid var(--line); box-shadow: 8px 8px 0 var(--line); background: var(--surface); }
      .ticker-bar { background: var(--text); color: var(--bg); padding: 0.65rem 0; font-family: ${monoFont}; font-size: 0.82rem; font-weight: 700; text-transform: uppercase; overflow: hidden; white-space: nowrap; }
    `;
  } else if (arch === 'editorial-masthead') {
    archCss = `
      .masthead-top { border-bottom: 3px double var(--line); padding: 1.25rem 0 0.85rem; text-align: center; }
      .masthead-meta { display: flex; justify-content: space-between; font-family: ${monoFont}; font-size: 0.75rem; color: var(--muted); border-bottom: 1px solid var(--line); padding-bottom: 0.5rem; margin-bottom: 0.75rem; text-transform: uppercase; }
      .logo { font-family: ${headingFont}; font-size: clamp(2rem, 4vw, 3.1rem); font-weight: 800; letter-spacing: -0.02em; }
      nav[data-element="nav"] { border-bottom: 1px solid var(--line); background: var(--bg); position: sticky; top: 0; z-index: 1000; }
      .nav-container { max-width: 1180px; margin: 0 auto; padding: 0.75rem 24px; display: flex; justify-content: center; align-items: center; gap: 2rem; }
      .nav-links { display: flex; list-style: none; gap: 1.8rem; }
      .nav-links a { color: var(--text); text-decoration: none; font-family: ${monoFont}; font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.08em; }
      .nav-links a:hover { color: var(--primary); }
      .hero { padding: 3.5rem 0; border-bottom: 3px double var(--line); }
      .hero-grid { display: grid; grid-template-columns: 1.3fr 0.7fr; gap: 2.5rem; align-items: center; }
      .hero h1 { font-size: clamp(2.9rem, 5.8vw, 4.9rem); line-height: 0.96; margin-bottom: 1rem; font-weight: 700; }
      .hero-sub { font-size: 1.06rem; color: var(--muted); margin-bottom: 1.75rem; }
      .plate-portrait { aspect-ratio: 3/4; border: 1px solid var(--line); padding: 10px; background: var(--surface); }
    `;
  } else if (arch === 'lookbook-sticky') {
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: var(--bg); border-bottom: 1px solid var(--line); }
      .nav-container { max-width: 1240px; margin: 0 auto; padding: 1rem 24px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-family: ${headingFont}; font-size: 1.65rem; font-style: italic; }
      .nav-links { display: flex; list-style: none; gap: 1.6rem; }
      .nav-links a { color: var(--muted); text-decoration: none; font-size: 0.82rem; letter-spacing: 0.14em; text-transform: uppercase; }
      .hero { padding: 4rem 0; }
      .hero-grid { display: grid; grid-template-columns: 0.82fr 1.18fr; gap: 3.5rem; align-items: center; }
      .lookbook-portrait { aspect-ratio: 3/4; border-radius: var(--border-radius); border: 1px solid var(--line); }
      .hero h1 { font-size: clamp(2.8rem, 5.4vw, 4.7rem); line-height: 0.98; margin-bottom: 1.1rem; }
      .hero-sub { font-size: 1.05rem; color: var(--muted); margin-bottom: 1.75rem; }
    `;
  } else if (arch === 'terminal-cli') {
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: var(--surface); border-bottom: 1px solid var(--line); }
      .nav-container { max-width: 1180px; margin: 0 auto; padding: 0.8rem 24px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-family: ${monoFont}; font-size: 0.95rem; font-weight: 700; color: var(--primary); }
      .nav-links { display: flex; list-style: none; gap: 1.3rem; }
      .nav-links a { font-family: ${monoFont}; font-size: 0.8rem; color: var(--muted); text-decoration: none; }
      .nav-links a:hover { color: var(--primary); }
      .hero { padding: 3.5rem 0; }
      .cli-window { border: 1px solid var(--line); border-radius: 12px; background: var(--surface); overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,0.45); }
      .cli-titlebar { display: flex; align-items: center; justify-content: space-between; padding: 10px 16px; background: rgba(0,0,0,0.28); border-bottom: 1px solid var(--line); font-family: ${monoFont}; font-size: 0.78rem; color: var(--muted); }
      .cli-dots { display: flex; gap: 6px; }
      .cli-dots span { width: 10px; height: 10px; border-radius: 50%; background: var(--line); display: inline-block; }
      .cli-dots span:first-child { background: #ef4444; }
      .cli-dots span:nth-child(2) { background: #f59e0b; }
      .cli-dots span:nth-child(3) { background: #10b981; }
      .cli-body { display: grid; grid-template-columns: 1.25fr 0.75fr; gap: 2rem; padding: 2.2rem; align-items: center; }
      .hero h1 { font-family: ${monoFont}; font-size: clamp(2rem, 4.2vw, 3.3rem); line-height: 1.12; margin-bottom: 1rem; }
      .hero-sub { color: var(--muted); margin-bottom: 1.65rem; font-family: ${monoFont}; font-size: 0.95rem; }
      .cli-portrait { aspect-ratio: 1/1; border: 1px solid var(--primary); border-radius: 10px; }
      @media (max-width: 820px) { .cli-body { grid-template-columns: 1fr; padding: 1.4rem; } }
    `;
  } else if (arch === 'retro-os-window') {
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: var(--surface); border-bottom: 2px solid var(--line); }
      .nav-container { max-width: 1180px; margin: 0 auto; padding: 0.65rem 22px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-family: ${monoFont}; font-weight: 700; display: flex; align-items: center; gap: 8px; }
      .nav-links { display: flex; list-style: none; gap: 1.1rem; }
      .nav-links a { font-family: ${monoFont}; font-size: 0.8rem; color: var(--text); text-decoration: none; padding: 3px 8px; border: 1px solid var(--line); background: var(--bg); }
      .hero { padding: 3rem 0; }
      .os-win { background: var(--surface); border: 2px solid var(--line); box-shadow: 6px 6px 0 rgba(0,0,0,0.45); }
      .os-bar { display: flex; justify-content: space-between; align-items: center; padding: 7px 12px; background: var(--primary); color: ${btnText}; font-family: ${monoFont}; font-size: 0.78rem; font-weight: 700; border-bottom: 2px solid var(--line); }
      .os-content { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 2rem; padding: 2rem; align-items: center; }
      .hero h1 { font-size: clamp(2.1rem, 4.3vw, 3.5rem); line-height: 1.08; margin-bottom: 1rem; }
      .hero-sub { margin-bottom: 1.5rem; color: var(--muted); }
      .os-portrait { aspect-ratio: 4/5; border: 2px solid var(--line); }
      @media (max-width: 820px) { .os-content { grid-template-columns: 1fr; padding: 1.25rem; } }
    `;
  } else if (arch === 'ide-workspace') {
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: var(--surface); border-bottom: 1px solid var(--line); }
      .nav-container { max-width: 1220px; margin: 0 auto; padding: 0.65rem 22px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-family: ${monoFont}; font-size: 0.92rem; color: var(--secondary); font-weight: 700; }
      .nav-links { display: flex; list-style: none; gap: 0.4rem; }
      .nav-links a { font-family: ${monoFont}; font-size: 0.78rem; color: var(--muted); text-decoration: none; padding: 6px 12px; border-radius: 6px 6px 0 0; border: 1px solid var(--line); background: var(--bg); }
      .nav-links a:hover { color: var(--text); border-color: var(--primary); }
      .hero { padding: 3rem 0; }
      .ide-frame { display: grid; grid-template-columns: 46px 1.2fr 0.8fr; gap: 1.5rem; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 2rem 1.5rem; align-items: center; }
      .ide-gutter { font-family: ${monoFont}; font-size: 0.78rem; color: var(--muted); line-height: 2; text-align: right; user-select: none; border-right: 1px solid var(--line); padding-right: 12px; opacity: 0.55; }
      .hero h1 { font-size: clamp(2.1rem, 4.2vw, 3.4rem); line-height: 1.1; margin-bottom: 0.9rem; }
      .hero-sub { color: var(--muted); margin-bottom: 1.5rem; }
      .ide-portrait { aspect-ratio: 4/5; border-radius: 10px; border: 1px solid var(--primary); }
      @media (max-width: 820px) { .ide-frame { grid-template-columns: 1fr; } .ide-gutter { display: none; } }
    `;
  } else if (arch === 'floating-dock') {
    archCss = `
      nav[data-element="nav"] {
        position: fixed; bottom: 18px; left: 50%; transform: translateX(-50%);
        z-index: 1000; background: rgba(18, 20, 30, 0.82); backdrop-filter: blur(22px);
        border: 1px solid rgba(255,255,255,0.18); border-radius: 999px;
        box-shadow: 0 20px 50px rgba(0,0,0,0.5);
      }
      .nav-container { padding: 0.6rem 1.25rem; display: flex; align-items: center; gap: 1.5rem; }
      .logo { font-weight: 800; font-size: 0.92rem; white-space: nowrap; color: #fff; }
      .nav-links { display: flex; list-style: none; gap: 1rem; }
      .nav-links a { color: rgba(255,255,255,0.78); text-decoration: none; font-size: 0.8rem; font-weight: 600; white-space: nowrap; }
      .nav-links a:hover { color: var(--primary); }
      .hero { padding: 5rem 0 4rem; }
      .hero-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 3rem; align-items: center; }
      .hero h1 { font-size: clamp(2.8rem, 5.6vw, 4.8rem); line-height: 1.02; margin-bottom: 1rem; }
      .hero-sub { color: var(--muted); font-size: 1.08rem; margin-bottom: 1.75rem; max-width: 560px; }
      .dock-portrait { aspect-ratio: 4/5; border-radius: 26px; border: 1px solid var(--line); box-shadow: 0 24px 60px rgba(0,0,0,0.35); }
      body { padding-bottom: 76px; }
    `;
  } else if (arch === 'zen-spine') {
    archCss = `
      .container { max-width: 880px; }
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: var(--bg); border-bottom: 1px solid var(--line); }
      .nav-container { max-width: 880px; margin: 0 auto; padding: 0.95rem 24px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-size: 1.08rem; font-weight: 700; }
      .nav-links { display: flex; list-style: none; gap: 1.5rem; }
      .nav-links a { color: var(--muted); text-decoration: none; font-size: 0.85rem; }
      .hero { padding: 5.5rem 0 4rem; }
      .zen-header { display: flex; align-items: center; gap: 1.5rem; margin-bottom: 2rem; flex-wrap: wrap; }
      .zen-portrait { width: 92px; height: 92px; border-radius: 50%; border: 1px solid var(--line); }
      .hero h1 { font-size: clamp(2.5rem, 5vw, 4rem); line-height: 1.08; font-weight: 600; margin-bottom: 1.1rem; }
      .hero-sub { color: var(--muted); font-size: 1.08rem; max-width: 650px; margin-bottom: 1.8rem; }
    `;
  } else if (arch === 'comic-panels') {
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: var(--primary); color: ${btnText}; border-bottom: 4px solid #111; }
      .nav-container { max-width: 1180px; margin: 0 auto; padding: 0.9rem 24px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-family: ${headingFont}; font-size: 1.4rem; text-transform: uppercase; letter-spacing: 0.04em; transform: skewX(-6deg); }
      .nav-links { display: flex; list-style: none; gap: 1.25rem; }
      .nav-links a { color: ${btnText}; text-decoration: none; font-weight: 800; text-transform: uppercase; font-size: 0.84rem; }
      .hero { padding: 3.5rem 0; background-image: radial-gradient(rgba(17,17,17,0.12) 1.5px, transparent 1.5px); background-size: 12px 12px; }
      .hero-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 2.5rem; align-items: center; }
      .hero h1 { font-size: clamp(2.8rem, 5.8vw, 4.9rem); line-height: 0.96; text-transform: uppercase; margin-bottom: 1rem; }
      .hero-sub { font-size: 1.05rem; margin-bottom: 1.65rem; font-weight: 600; }
      .comic-portrait { aspect-ratio: 4/5; border: 4px solid #111; box-shadow: 10px 10px 0 #111; transform: rotate(1.5deg); background: #fff; }
      .kpb-project-card, .kpb-stat-item, .kpb-service-card, .kpb-testimonial-card { border: 3px solid #111 !important; box-shadow: 6px 6px 0 #111; }
    `;
  } else if (arch === 'horizontal-scroll') {
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: var(--bg); border-bottom: 1px solid var(--line); }
      .nav-container { max-width: 1260px; margin: 0 auto; padding: 0.85rem 24px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-family: ${headingFont}; font-weight: 800; font-size: 1.05rem; letter-spacing: 0.04em; }
      .nav-links { display: flex; list-style: none; gap: 1.35rem; }
      .nav-links a { font-family: ${monoFont}; font-size: 0.8rem; color: var(--muted); text-decoration: none; }
      .hero { padding: 3.75rem 0 3rem; }
      .horiz-hero-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 2.5rem; align-items: center; }
      .hero h1 { font-size: clamp(2.5rem, 5vw, 4.4rem); line-height: 1.02; margin-bottom: 1rem; }
      .hero-sub { color: var(--muted); font-size: 1.04rem; margin-bottom: 1.5rem; max-width: 560px; }
      .horiz-track { display: flex; gap: 0.85rem; overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 0.6rem; margin-bottom: 1.4rem; }
      .horiz-chip { flex: 0 0 auto; scroll-snap-align: start; padding: 0.55rem 0.95rem; border-radius: 999px; background: var(--surface); border: 1px solid var(--line); font-family: ${monoFont}; font-size: 0.74rem; color: var(--primary); }
      .horiz-portrait { aspect-ratio: 4/5; border-radius: var(--border-radius); border: 1px solid var(--line); box-shadow: 0 24px 60px rgba(0,0,0,0.35); }
      .projects-grid { display: flex; gap: 1.25rem; overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 1rem; }
      .projects-grid > .kpb-project-card { flex: 0 0 min(360px, 84vw); scroll-snap-align: start; }
      @media (max-width: 860px) { .horiz-hero-grid { grid-template-columns: 1fr; } }
    `;
  } else if (arch === 'split-scroll-pin') {
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: var(--surface); border-bottom: 2px solid var(--primary); }
      .nav-container { max-width: 1220px; margin: 0 auto; padding: 0.9rem 24px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-weight: 800; font-size: 1.12rem; }
      .nav-links { display: flex; list-style: none; gap: 1.45rem; }
      .nav-links a { color: var(--text); text-decoration: none; font-size: 0.86rem; font-weight: 600; }
      .hero { padding: 3.5rem 0; }
      .split-pin-grid { display: grid; grid-template-columns: 0.82fr 1.18fr; gap: 3rem; align-items: start; }
      .split-pin-card { position: sticky; top: 88px; background: var(--surface); border: 1px solid var(--line); border-radius: var(--border-radius); padding: 14px; }
      .split-pin-portrait { aspect-ratio: 3/4; border-radius: calc(var(--border-radius) - 4px); }
      .hero h1 { font-size: clamp(2.5rem, 4.8vw, 4.2rem); line-height: 1.03; margin-bottom: 1rem; }
      .hero-sub { color: var(--muted); font-size: 1.06rem; margin-bottom: 1.75rem; }
      @media (max-width: 860px) { .split-pin-grid { grid-template-columns: 1fr; } .split-pin-card { position: static; } }
    `;
  } else if (arch === 'masonry-gallery') {
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: var(--bg); border-bottom: 1px solid var(--line); }
      .nav-container { max-width: 1280px; margin: 0 auto; padding: 1rem 24px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-family: ${headingFont}; font-size: 1.25rem; letter-spacing: 0.06em; text-transform: uppercase; font-weight: 700; }
      .nav-links { display: flex; list-style: none; gap: 1.5rem; }
      .nav-links a { color: var(--muted); text-decoration: none; font-size: 0.82rem; letter-spacing: 0.08em; text-transform: uppercase; }
      .hero { padding: 3.5rem 0 4rem; text-align: center; }
      .masonry-plaque { max-width: 860px; margin: 0 auto; }
      .hero h1 { font-size: clamp(2.6rem, 5.4vw, 4.6rem); line-height: 1.02; margin-bottom: 1rem; }
      .hero-sub { color: var(--muted); margin: 0 auto 1.75rem; max-width: 620px; }
      .masonry-portrait { width: min(380px, 100%); margin: 2rem auto 0; aspect-ratio: 4/5; border-radius: var(--border-radius); border: 1px solid var(--line); padding: 8px; background: var(--surface); }
      .projects-grid { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); grid-auto-flow: dense; }
      .projects-grid .kpb-project-card:nth-child(odd) .kpb-project-media { aspect-ratio: 4/3; }
      .projects-grid .kpb-project-card:nth-child(even) .kpb-project-media { aspect-ratio: 16/11; }
    `;
  } else if (arch === 'timeline-resume') {
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: var(--surface); border-bottom: 1px solid var(--line); }
      .nav-container { max-width: 1120px; margin: 0 auto; padding: 0.85rem 24px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-weight: 800; font-size: 1.05rem; }
      .nav-links { display: flex; list-style: none; gap: 1.25rem; }
      .nav-links a { font-family: ${monoFont}; font-size: 0.78rem; color: var(--muted); text-decoration: none; }
      .hero { padding: 3.5rem 0; }
      .hero-grid { display: grid; grid-template-columns: 1.22fr 0.78fr; gap: 2.5rem; align-items: center; }
      .hero h1 { font-size: clamp(2.3rem, 4.5vw, 3.9rem); line-height: 1.06; margin-bottom: 0.9rem; }
      .hero-sub { color: var(--muted); margin-bottom: 1.5rem; }
      .timeline-portrait { aspect-ratio: 1/1; max-width: 300px; border-radius: var(--border-radius); border: 2px solid var(--primary); }
      main[data-sections-root] > section:not(#hero) .container { border-left: 2px solid var(--line); padding-left: 32px; }
      main[data-sections-root] > section:not(#hero) .eyebrow::before { content: '◆'; color: var(--secondary); margin-right: 6px; }
      @media (max-width: 720px) { main[data-sections-root] > section:not(#hero) .container { border-left: none; padding-left: 24px; } }
    `;
  } else if (arch === 'card-stack') {
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 10px; z-index: 1000; width: min(1140px, calc(100% - 28px)); margin: 10px auto 0; background: var(--surface); border: 1px solid var(--line); border-radius: 14px; box-shadow: 0 12px 30px rgba(0,0,0,0.22); }
      .nav-container { padding: 0.75rem 1.4rem; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-weight: 800; }
      .nav-links { display: flex; list-style: none; gap: 1.25rem; }
      .nav-links a { color: var(--muted); text-decoration: none; font-size: 0.85rem; font-weight: 600; }
      .hero { padding: 4.25rem 0; }
      .hero-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 3rem; align-items: center; }
      .hero h1 { font-size: clamp(2.4rem, 4.8vw, 4.1rem); line-height: 1.04; margin-bottom: 1rem; }
      .hero-sub { color: var(--muted); margin-bottom: 1.6rem; }
      .card-deck-wrap { position: relative; max-width: 340px; margin: 0 auto; padding: 10px; }
      .card-deck-wrap::before, .card-deck-wrap::after { content: ''; position: absolute; inset: 10px; border-radius: var(--border-radius); border: 1px solid var(--line); background: var(--surface); z-index: 0; }
      .card-deck-wrap::before { transform: rotate(-6deg) translate(-8px, 6px); opacity: 0.55; }
      .card-deck-wrap::after { transform: rotate(5deg) translate(8px, 8px); opacity: 0.75; border-color: var(--primary); }
      .stack-portrait { position: relative; z-index: 2; aspect-ratio: 4/5; border-radius: var(--border-radius); border: 2px solid var(--primary); box-shadow: 0 22px 48px rgba(0,0,0,0.38); }
    `;
  } else if (arch === 'linktree-onepager') {
    archCss = `
      .container { max-width: 800px; }
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: var(--bg); border-bottom: 1px solid var(--line); }
      .nav-container { max-width: 800px; margin: 0 auto; padding: 0.8rem 24px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-weight: 800; font-size: 1rem; }
      .nav-links { display: flex; list-style: none; gap: 1rem; }
      .nav-links a { color: var(--muted); text-decoration: none; font-size: 0.82rem; font-weight: 600; }
      .hero { padding: 4.5rem 0 3.5rem; text-align: center; }
      .linktree-portrait { width: 132px; height: 132px; margin: 0 auto 1.25rem; border-radius: 50%; border: 3px solid var(--primary); }
      .hero h1 { font-size: clamp(2.1rem, 4.4vw, 3.2rem); line-height: 1.08; margin-bottom: 0.85rem; }
      .hero-sub { color: var(--muted); max-width: 540px; margin: 0 auto 1.45rem; }
      .linktree-links { display: grid; gap: 0.6rem; max-width: 440px; margin: 0 auto 1.4rem; }
      .linktree-pill { display: flex; justify-content: space-between; align-items: center; padding: 0.8rem 1.15rem; border-radius: 12px; background: var(--surface); border: 1px solid var(--line); color: var(--text); text-decoration: none; font-weight: 600; font-size: 0.88rem; }
      .linktree-pill:hover { border-color: var(--primary); transform: translateY(-2px); }
    `;
  } else if (arch === 'command-bar') {
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: var(--surface); border-bottom: 1px solid var(--line); }
      .nav-container { max-width: 1180px; margin: 0 auto; padding: 0.78rem 24px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-family: ${monoFont}; font-weight: 700; display: inline-flex; align-items: center; gap: 8px; }
      .nav-links { display: flex; list-style: none; gap: 1.15rem; }
      .nav-links a { font-family: ${monoFont}; font-size: 0.78rem; color: var(--muted); text-decoration: none; }
      .hero { padding: 3.75rem 0; }
      .hero-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 2.5rem; align-items: center; }
      .hero h1 { font-size: clamp(2.4rem, 4.8vw, 4rem); line-height: 1.04; margin-bottom: 0.9rem; }
      .hero-sub { color: var(--muted); margin-bottom: 1.4rem; }
      .cmd-hero-box { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; padding: 0.75rem 1rem; font-family: ${monoFont}; font-size: 0.8rem; color: var(--secondary); margin-bottom: 1.4rem; display: flex; justify-content: space-between; align-items: center; }
      .cmd-portrait { aspect-ratio: 4/5; border-radius: var(--border-radius); border: 1px solid var(--primary); }
    `;
  } else if (arch === 'magazine-spreads') {
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: var(--bg); border-top: 3px solid var(--text); border-bottom: 1px solid var(--line); }
      .nav-container { max-width: 1240px; margin: 0 auto; padding: 0.85rem 24px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-family: ${headingFont}; font-size: 1.45rem; font-weight: 700; letter-spacing: -0.02em; }
      .nav-links { display: flex; list-style: none; gap: 1.5rem; }
      .nav-links a { font-family: ${monoFont}; font-size: 0.76rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text); text-decoration: none; }
      .hero { padding: 3.5rem 0; border-bottom: 2px solid var(--line); }
      .spread-grid { display: grid; grid-template-columns: 1.28fr 0.72fr; gap: 2.8rem; align-items: stretch; }
      .hero h1 { font-size: clamp(2.8rem, 5.8vw, 4.8rem); line-height: 0.96; margin-bottom: 1.15rem; }
      .hero-sub { color: var(--muted); font-size: 1.08rem; margin-bottom: 1.65rem; }
      .hero-sub::first-letter { font-family: ${headingFont}; font-size: 2.2rem; font-weight: 700; color: var(--primary); padding-right: 4px; line-height: 1; }
      .spread-portrait { aspect-ratio: 3/4; border: 1px solid var(--line); }
      @media (max-width: 860px) { .spread-grid { grid-template-columns: 1fr; } }
    `;
  } else if (arch === 'dashboard-widgets') {
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: var(--surface); border-bottom: 1px solid var(--line); }
      .nav-container { max-width: 1240px; margin: 0 auto; padding: 0.8rem 24px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-family: ${monoFont}; font-weight: 700; font-size: 0.96rem; color: var(--primary); }
      .nav-links { display: flex; list-style: none; gap: 1.15rem; }
      .nav-links a { font-size: 0.84rem; font-weight: 600; color: var(--muted); text-decoration: none; }
      .hero { padding: 3rem 0; }
      .dash-grid { display: grid; grid-template-columns: 1.25fr 0.75fr; gap: 1.25rem; }
      .dash-card { background: var(--surface); border: 1px solid var(--line); border-radius: var(--border-radius); padding: 1.6rem; }
      .dash-kpis { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; margin: 1.25rem 0; }
      .dash-kpi { background: var(--bg); border: 1px solid var(--line); border-radius: 10px; padding: 0.75rem; font-variant-numeric: tabular-nums; }
      .dash-kpi strong { display: block; font-size: 1.25rem; color: var(--primary); }
      .dash-kpi span { font-size: 0.72rem; color: var(--muted); }
      .hero h1 { font-size: clamp(2.1rem, 4.2vw, 3.4rem); line-height: 1.06; margin-bottom: 0.8rem; }
      .hero-sub { color: var(--muted); margin-bottom: 1.2rem; }
      .dash-portrait { aspect-ratio: 4/5; border-radius: calc(var(--border-radius) - 4px); }
      @media (max-width: 860px) { .dash-grid { grid-template-columns: 1fr; } .dash-kpis { grid-template-columns: 1fr; } }
    `;
  } else if (arch === 'slideshow-deck') {
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: var(--surface); border-bottom: 1px solid var(--line); }
      .nav-container { max-width: 1220px; margin: 0 auto; padding: 0.85rem 24px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-family: ${monoFont}; font-weight: 700; font-size: 0.96rem; }
      .nav-links { display: flex; list-style: none; gap: 1.35rem; }
      .nav-links a { font-family: ${monoFont}; font-size: 0.8rem; color: var(--muted); text-decoration: none; }
      .hero { padding: 3.25rem 0; }
      .slide-deck-frame { background: var(--surface); border: 2px solid var(--line); border-radius: var(--border-radius); padding: 2.2rem; box-shadow: 0 28px 65px rgba(0,0,0,0.38); }
      .slide-header-bar { display: flex; justify-content: space-between; font-family: ${monoFont}; font-size: 0.74rem; color: var(--primary); border-bottom: 1px solid var(--line); padding-bottom: 0.75rem; margin-bottom: 1.75rem; }
      .hero-grid { display: grid; grid-template-columns: 1.18fr 0.82fr; gap: 2.5rem; align-items: center; }
      .hero h1 { font-size: clamp(2.4rem, 4.8vw, 4.1rem); line-height: 1.03; margin-bottom: 1rem; }
      .hero-sub { color: var(--muted); margin-bottom: 1.5rem; }
      .slide-portrait { aspect-ratio: 4/5; border-radius: var(--border-radius); border: 1px solid var(--line); }
    `;
  } else {
    // 'cinema-widescreen'
    archCss = `
      nav[data-element="nav"] { position: sticky; top: 0; z-index: 1000; background: rgba(7,7,9,0.9); backdrop-filter: blur(12px); border-bottom: 1px solid var(--line); }
      .nav-container { max-width: 1240px; margin: 0 auto; padding: 0.9rem 24px; display: flex; justify-content: space-between; align-items: center; }
      .logo { font-family: ${headingFont}; letter-spacing: 0.14em; text-transform: uppercase; font-size: 1rem; font-weight: 700; }
      .nav-links { display: flex; list-style: none; gap: 1.6rem; }
      .nav-links a { font-family: ${monoFont}; font-size: 0.78rem; color: var(--muted); text-decoration: none; text-transform: uppercase; }
      .hero { padding: 3.5rem 0; }
      .cinema-letterbox { border-top: 8px solid #000; border-bottom: 8px solid #000; padding: 2.5rem; background: var(--surface); border-left: 1px solid var(--line); border-right: 1px solid var(--line); display: grid; grid-template-columns: 1.25fr 0.75fr; gap: 2.5rem; align-items: center; }
      .hero h1 { font-size: clamp(2.6rem, 5.2vw, 4.5rem); line-height: 1.02; margin-bottom: 1rem; }
      .hero-sub { color: var(--muted); margin-bottom: 1.65rem; }
      .cinema-portrait { aspect-ratio: 3/4; border: 1px solid var(--line); }
      @media (max-width: 820px) { .cinema-letterbox { grid-template-columns: 1fr; padding: 1.5rem; } }
    `;
  }

  const responsive = `
    .menu-toggle { display: none; background: var(--surface); border: 1px solid var(--line); color: var(--text); width: 40px; height: 40px; border-radius: 8px; flex-direction: column; justify-content: center; align-items: center; gap: 4px; cursor: pointer; }
    .menu-toggle span { width: 17px; height: 2px; background: currentColor; }
    @media (max-width: 860px) {
      .hero-grid, .about-split, .contact-grid { grid-template-columns: 1fr; }
      .menu-toggle { display: flex; }
      .nav-links, .rail-nav { position: fixed; top: 60px; right: -100%; width: 240px; flex-direction: column; padding: 1.5rem; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; transition: right 0.25s; z-index: 1005; }
      .nav-links.active, .rail-nav.active { right: 14px; }
    }
  `;

  return `${base}\n${archCss}\n${responsive}`;
}

export function composeTemplateHtml(spec) {
  const {
    title,
    metaDesc = '',
    fontsHref,
    arch = '3d-stage',
    theme = {},
    extraCss = '',
    canvasId = '',
    heroBadge = 'Available for Commissions',
    heroHeadline = 'Engineering memorable digital products.',
    heroSub = 'Design-engineered web apps, 3D interfaces, and conversion-focused systems.',
    cta1 = 'Explore Projects',
    cta2 = 'Start Inquiry',
    heroExtraHtml = '',
    techStyle = 'cards3d',
    techColorMode = 'brand',
    navItems = [
      ['#hero', 'Home'],
      ['#techstack', 'Stack'],
      ['#projects', 'Work'],
      ['#about', 'About'],
      ['#contact', 'Contact']
    ],
    extraCanvasScript = ''
  } = spec;

  const styles = `${buildArchetypeCss(arch, theme)}\n${extraCss}`;
  const navLinksHtml = navItems.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('');

  const ctasHtml = `
    <div class="cta-row" style="display:flex;gap:0.85rem;flex-wrap:wrap;align-items:center;">
      <a href="#projects" class="kpb-btn-primary" data-cta="primary"><span data-editable="hero.primaryCtaLabel">${cta1}</span></a>
      <a href="#contact" class="kpb-btn-secondary" data-cta="secondary"><span data-editable="hero.secondaryCtaLabel">${cta2}</span></a>
      <a href="#" class="kpb-btn-secondary builder-hidden" data-cta="resume" target="_blank" rel="noopener noreferrer">Resume</a>
    </div>
    <div class="kpb-tech-strip" data-hero-tech-strip>${initialHeroTechStripMarkup()}</div>
  `;

  const portraitBlock = (extraClass = 'stage-portrait', tilt = false) => `
    <div class="kpb-portrait-wrap ${extraClass}" data-photo-slot="profilePic"${tilt ? ' data-tilt-3d data-tilt-strength="12"' : ''}>
      <img class="kpb-portrait-img" data-slot="profilePic" src="${DEFAULT_PORTRAIT_SVG}" alt="Portfolio Portrait">
    </div>
  `;

  let headerAndMainStart = '';
  let mainEnd = '</main>';

  if (arch === 'sidebar-split') {
    headerAndMainStart = `
  <div class="layout-shell">
    <aside class="sticky-rail">
      <div>
        ${portraitBlock('rail-portrait', true)}
        <div class="logo" style="font-size:1.3rem;font-weight:800;" data-editable="brand.brandMark">Alex Rivera</div>
        <div class="eyebrow" style="margin-top:6px;" data-availability-badge data-editable="brand.availabilityText">${heroBadge}</div>
        <button type="button" class="menu-toggle" id="menuToggle" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <ul class="rail-nav" id="navMenu">${navLinksHtml}</ul>
      </div>
      <div class="social-row">${socialIconsMarkup()}</div>
    </aside>
    <main class="feed-stream" data-sections-root>
      <section class="hero" id="hero" data-section="hero">
        <div class="eyebrow" data-editable="hero.eyebrow">Creative Technologist</div>
        <h1 data-editable="hero.headline">${heroHeadline}</h1>
        <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
        ${heroExtraHtml}
        ${ctasHtml}
      </section>`;
    mainEnd = '</main></div>';
  } else {
    const mastheadBanner =
      arch === 'editorial-masthead'
        ? `<div class="masthead-top"><div class="container"><div class="masthead-meta"><span>PORTFOLIO EDITION</span><span data-availability-badge data-editable="brand.availabilityText">${heroBadge}</span><span>2026</span></div><div class="logo" data-editable="brand.brandMark">Alex Rivera</div></div></div>`
        : '';

    const navHtml = `
  ${mastheadBanner}
  <header>
    <nav data-element="nav" aria-label="Main navigation">
      <div class="nav-container">
        ${arch === 'editorial-masthead' ? '' : '<div class="logo" data-editable="brand.brandMark">Alex Rivera</div>'}
        <button type="button" class="menu-toggle" id="menuToggle" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <ul class="nav-links" id="navMenu">${navLinksHtml}</ul>
      </div>
    </nav>
  </header>
  ${arch === 'brutalist-blocks' ? '<div class="ticker-bar"><div class="container" data-marquee-track><span>HTML5</span> <em>/</em> <span>CSS3</span> <em>/</em> <span>JAVASCRIPT</span> <em>/</em> <span>PHP</span> <em>/</em> <span>THREE.JS</span></div></div>' : ''}`;

    let heroSection = '';
    if (arch === '3d-stage') {
      heroSection = `
      <section class="hero kpb-3d-stage" id="hero" data-section="hero">
        <div class="container hero-grid">
          <div>
            <div class="eyebrow" data-availability-badge data-editable="brand.availabilityText">${heroBadge}</div>
            <h1 data-editable="hero.headline">${heroHeadline}</h1>
            <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
            ${ctasHtml}
          </div>
          <div class="stage-3d-frame" data-tilt-3d data-tilt-strength="12">
            ${heroExtraHtml}
            ${portraitBlock('stage-portrait', false)}
            <div style="display:flex;justify-content:space-between;font-size:0.76rem;color:var(--muted);padding-top:0.65rem;">
              <span data-editable="hero.photoCaption">3D Interactive Stage</span>
              <span data-editable="hero.eyebrow">Creative Engineer</span>
            </div>
          </div>
        </div>
      </section>`;
    } else if (arch === 'duotone-split') {
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="duotone-grid">
          <div class="duotone-left">
            ${portraitBlock('duotone-portrait', true)}
            <div style="font-weight:700;" data-editable="hero.eyebrow">Product &amp; Visual Director</div>
          </div>
          <div class="duotone-right">
            <div class="eyebrow" data-availability-badge data-editable="brand.availabilityText">${heroBadge}</div>
            <h1 data-editable="hero.headline">${heroHeadline}</h1>
            <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
            ${heroExtraHtml}
            ${ctasHtml}
          </div>
        </div>
      </section>`;
    } else if (arch === 'bento-grid') {
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="container bento-hero-grid">
          <div class="bento-tile span-8" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div class="eyebrow" data-availability-badge data-editable="brand.availabilityText">${heroBadge}</div>
              <h1 data-editable="hero.headline">${heroHeadline}</h1>
              <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
            </div>
            <div>${heroExtraHtml}${ctasHtml}</div>
          </div>
          <div class="bento-tile span-4" style="display:flex;flex-direction:column;gap:0.75rem;" data-tilt-3d data-tilt-strength="10">
            ${portraitBlock('bento-portrait', false)}
            <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--muted);">
              <span data-editable="hero.eyebrow">Product Engineer</span>
              <span data-editable="hero.photoCaption">Studio Portrait</span>
            </div>
          </div>
        </div>
      </section>`;
    } else if (arch === 'terminal-cli') {
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="container">
          <div class="cli-window">
            <div class="cli-titlebar">
              <div class="cli-dots"><span></span><span></span><span></span></div>
              <span data-editable="brand.availabilityText">${heroBadge}</span>
            </div>
            <div class="cli-body">
              <div>
                <div class="eyebrow" data-editable="hero.eyebrow">$ ./init --role engineer</div>
                <h1 data-editable="hero.headline">${heroHeadline}</h1>
                <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
                ${heroExtraHtml}
                ${ctasHtml}
              </div>
              <div>${portraitBlock('cli-portrait', true)}</div>
            </div>
          </div>
        </div>
      </section>`;
    } else if (arch === 'retro-os-window') {
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="container">
          <div class="os-win">
            <div class="os-bar">
              <span>PORTFOLIO_EXE // v2026</span>
              <span data-availability-badge data-editable="brand.availabilityText">[${heroBadge}]</span>
            </div>
            <div class="os-content">
              <div>
                <div class="eyebrow" data-editable="hero.eyebrow">System Architect</div>
                <h1 data-editable="hero.headline">${heroHeadline}</h1>
                <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
                ${heroExtraHtml}
                ${ctasHtml}
              </div>
              <div>${portraitBlock('os-portrait', false)}</div>
            </div>
          </div>
        </div>
      </section>`;
    } else if (arch === 'ide-workspace') {
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="container">
          <div class="ide-frame">
            <div class="ide-gutter">01<br>02<br>03<br>04<br>05<br>06<br>07<br>08<br>09</div>
            <div>
              <div class="eyebrow" data-availability-badge data-editable="brand.availabilityText">${heroBadge}</div>
              <h1 data-editable="hero.headline">${heroHeadline}</h1>
              <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
              ${heroExtraHtml}
              ${ctasHtml}
            </div>
            <div>${portraitBlock('ide-portrait', true)}</div>
          </div>
        </div>
      </section>`;
    } else if (arch === 'zen-spine') {
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="container">
          <div class="zen-header">
            ${portraitBlock('zen-portrait', false)}
            <div>
              <div style="font-weight:700;" data-editable="hero.eyebrow">Principal Engineer &amp; Designer</div>
              <div style="font-size:0.84rem;color:var(--muted);" data-availability-badge data-editable="brand.availabilityText">${heroBadge}</div>
            </div>
          </div>
          <h1 data-editable="hero.headline">${heroHeadline}</h1>
          <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
          ${heroExtraHtml}
          ${ctasHtml}
        </div>
      </section>`;
    } else if (arch === 'cinema-widescreen') {
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="container">
          <div class="cinema-letterbox">
            <div>
              <div class="eyebrow" data-availability-badge data-editable="brand.availabilityText">${heroBadge}</div>
              <h1 data-editable="hero.headline">${heroHeadline}</h1>
              <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
              ${heroExtraHtml}
              ${ctasHtml}
            </div>
            <div>${portraitBlock('cinema-portrait', true)}</div>
          </div>
        </div>
      </section>`;
    } else if (arch === 'lookbook-sticky') {
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="container hero-grid">
          <div>${portraitBlock('lookbook-portrait', true)}</div>
          <div>
            <div class="eyebrow" data-availability-badge data-editable="brand.availabilityText">${heroBadge}</div>
            <h1 data-editable="hero.headline">${heroHeadline}</h1>
            <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
            ${heroExtraHtml}
            ${ctasHtml}
          </div>
        </div>
      </section>`;
    } else if (arch === 'horizontal-scroll') {
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="container horiz-hero-grid">
          <div>
            <div class="eyebrow" data-availability-badge data-editable="brand.availabilityText">${heroBadge}</div>
            <h1 data-editable="hero.headline">${heroHeadline}</h1>
            <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
            <div class="horiz-track" aria-label="Spotlight reel">
              <span class="horiz-chip">01 // HORIZONTAL SHOWCASE</span>
              <span class="horiz-chip">02 // INTERACTIVE CASE STUDIES</span>
              <span class="horiz-chip">03 // FULL-STACK SYSTEMS</span>
            </div>
            ${heroExtraHtml}
            ${ctasHtml}
          </div>
          <div>${portraitBlock('horiz-portrait', true)}</div>
        </div>
      </section>`;
    } else if (arch === 'split-scroll-pin') {
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="container split-pin-grid">
          <div class="split-pin-card" data-tilt-3d data-tilt-strength="8">
            ${portraitBlock('split-pin-portrait', false)}
            <div style="display:flex;justify-content:space-between;padding-top:0.65rem;font-size:0.78rem;color:var(--muted);">
              <span data-editable="hero.eyebrow">Pinned Studio Card</span>
              <span data-availability-badge data-editable="brand.availabilityText">${heroBadge}</span>
            </div>
          </div>
          <div>
            <div class="eyebrow">Pinned Narrative</div>
            <h1 data-editable="hero.headline">${heroHeadline}</h1>
            <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
            ${heroExtraHtml}
            ${ctasHtml}
          </div>
        </div>
      </section>`;
    } else if (arch === 'masonry-gallery') {
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="container masonry-plaque">
          <div class="eyebrow" data-availability-badge data-editable="brand.availabilityText">${heroBadge}</div>
          <h1 data-editable="hero.headline">${heroHeadline}</h1>
          <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
          ${heroExtraHtml}
          <div style="display:flex;justify-content:center;">${ctasHtml}</div>
          <div>${portraitBlock('masonry-portrait', false)}</div>
        </div>
      </section>`;
    } else if (arch === 'timeline-resume') {
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="container hero-grid">
          <div>
            <div class="eyebrow" data-availability-badge data-editable="brand.availabilityText">CHRONOLOGY // ${heroBadge}</div>
            <h1 data-editable="hero.headline">${heroHeadline}</h1>
            <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
            ${heroExtraHtml}
            ${ctasHtml}
          </div>
          <div>${portraitBlock('timeline-portrait', false)}</div>
        </div>
      </section>`;
    } else if (arch === 'card-stack') {
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="container hero-grid">
          <div>
            <div class="eyebrow" data-availability-badge data-editable="brand.availabilityText">${heroBadge}</div>
            <h1 data-editable="hero.headline">${heroHeadline}</h1>
            <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
            ${heroExtraHtml}
            ${ctasHtml}
          </div>
          <div class="card-deck-wrap">${portraitBlock('stack-portrait', true)}</div>
        </div>
      </section>`;
    } else if (arch === 'linktree-onepager') {
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="container">
          ${portraitBlock('linktree-portrait', false)}
          <div class="eyebrow" data-availability-badge data-editable="brand.availabilityText">${heroBadge}</div>
          <h1 data-editable="hero.headline">${heroHeadline}</h1>
          <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
          <div class="linktree-links">
            <a class="linktree-pill" href="#projects"><span>Featured Case Studies</span><i class="fas fa-arrow-right"></i></a>
            <a class="linktree-pill" href="#techstack"><span>Technical Capabilities &amp; Stack</span><i class="fas fa-code"></i></a>
            <a class="linktree-pill" href="#contact"><span>Book a Discovery Call</span><i class="fas fa-envelope"></i></a>
          </div>
          ${heroExtraHtml}
          <div style="display:flex;justify-content:center;">${ctasHtml}</div>
        </div>
      </section>`;
    } else if (arch === 'command-bar') {
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="container hero-grid">
          <div>
            <div class="cmd-hero-box">
              <span>&gt; command: showcase --status active</span>
              <span data-availability-badge data-editable="brand.availabilityText">${heroBadge}</span>
            </div>
            <h1 data-editable="hero.headline">${heroHeadline}</h1>
            <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
            ${heroExtraHtml}
            ${ctasHtml}
          </div>
          <div>${portraitBlock('cmd-portrait', true)}</div>
        </div>
      </section>`;
    } else if (arch === 'magazine-spreads') {
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="container spread-grid">
          <div>
            <div class="eyebrow" data-availability-badge data-editable="brand.availabilityText">EDITION 2026 // ${heroBadge}</div>
            <h1 data-editable="hero.headline">${heroHeadline}</h1>
            <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
            ${heroExtraHtml}
            ${ctasHtml}
          </div>
          <div>${portraitBlock('spread-portrait', false)}</div>
        </div>
      </section>`;
    } else if (arch === 'dashboard-widgets') {
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="container dash-grid">
          <div class="dash-card">
            <div class="eyebrow" data-availability-badge data-editable="brand.availabilityText">LIVE TELEMETRY // ${heroBadge}</div>
            <h1 data-editable="hero.headline">${heroHeadline}</h1>
            <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
            <div class="dash-kpis">
              <div class="dash-kpi"><strong>99.98%</strong><span>Prod Uptime</span></div>
              <div class="dash-kpi"><strong>42+</strong><span>Shipped Systems</span></div>
              <div class="dash-kpi"><strong>18ms</strong><span>Edge Latency</span></div>
            </div>
            ${heroExtraHtml}
            ${ctasHtml}
          </div>
          <div class="dash-card" data-tilt-3d data-tilt-strength="8">
            ${portraitBlock('dash-portrait', false)}
          </div>
        </div>
      </section>`;
    } else if (arch === 'slideshow-deck') {
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="container">
          <div class="slide-deck-frame">
            <div class="slide-header-bar">
              <span>SLIDE 01 // PORTFOLIO INTRO</span>
              <span data-availability-badge data-editable="brand.availabilityText">${heroBadge}</span>
            </div>
            <div class="hero-grid">
              <div>
                <h1 data-editable="hero.headline">${heroHeadline}</h1>
                <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
                ${heroExtraHtml}
                ${ctasHtml}
              </div>
              <div>${portraitBlock('slide-portrait', true)}</div>
            </div>
          </div>
        </div>
      </section>`;
    } else {
      const portraitCls =
        arch === 'brutalist-blocks'
          ? 'brutal-portrait'
          : arch === 'editorial-masthead'
            ? 'plate-portrait'
            : arch === 'floating-dock'
              ? 'dock-portrait'
              : 'comic-portrait';
      heroSection = `
      <section class="hero" id="hero" data-section="hero">
        <div class="container hero-grid">
          <div>
            <div class="eyebrow" data-availability-badge data-editable="brand.availabilityText">${heroBadge}</div>
            <h1 data-editable="hero.headline">${heroHeadline}</h1>
            <p class="hero-sub" data-editable="hero.subheadline">${heroSub}</p>
            ${heroExtraHtml}
            ${ctasHtml}
          </div>
          <div>${portraitBlock(portraitCls, arch === 'floating-dock')}</div>
        </div>
      </section>`;
    }

    headerAndMainStart = `${navHtml}\n<main data-sections-root>\n${heroSection}`;
  }

  const wrap = (inner) => (arch === 'sidebar-split' ? inner : `<div class="container">${inner}</div>`);
  const scriptHtml = extraCanvasScript ? `<script>\n${extraCanvasScript}\n</script>` : '';

  return `${headBlock({
    title: `Alex Rivera — ${title}`,
    metaDesc: metaDesc || `${title} — Interactive portfolio design featuring customizable sections, portrait framing, and multi-stack export.`,
    description: metaDesc || `${title} — Interactive portfolio design featuring customizable sections, portrait framing, and multi-stack export.`,
    fontsHref: fontsHref,
    themeColor: theme.bg || '#0c0e14',
    styles
  })}
<body>
  <a href="#hero" class="kpb-skip-link">Skip to content</a>
  ${canvasId ? `<canvas id="${canvasId}" class="fx-bg-canvas" aria-hidden="true"></canvas>` : ''}
  ${headerAndMainStart}

    <section id="techstack" data-section="techstack">
      ${wrap(`
        <div class="eyebrow">Technology Stack</div>
        <h2 class="sec-title" data-editable="techStack.heading">Technologies &amp; Stack</h2>
        <p style="color:var(--muted);margin-bottom:1.25rem;" data-editable="techStack.subheading">Core languages, frameworks, 3D engines, and production tools I ship with.</p>
        ${initialTechStackMarkup(techStyle, techColorMode)}
      `)}
    </section>

    <section id="projects" data-section="projects">
      ${wrap(`
        <div class="eyebrow">Selected Work</div>
        <h2 class="sec-title">Featured Case Studies</h2>
        <div class="projects-grid" data-list="projects">${initialProjectsMarkup()}</div>
      `)}
    </section>

    <section id="about" data-section="about">
      ${wrap(`
        <div class="eyebrow">Background</div>
        <h2 class="sec-title" data-editable="about.heading">Craft meets pragmatic architecture.</h2>
        <div class="about-split">
          <div>
            <p style="color:var(--muted);margin-bottom:1rem;" data-editable="about.story">Over the past seven years I have helped seed-to-Series B teams ship polished web products from zero to scale.</p>
            <p style="color:var(--muted);" data-editable="about.extendedBio">Every project blends clear user research, resilient TypeScript systems, and obsessive visual polish.</p>
          </div>
          <div class="kpb-portrait-wrap about-photo-box" data-photo-slot="aboutPic">
            <img class="kpb-portrait-img" src="${DEFAULT_ABOUT_PHOTO_SVG}" alt="Studio Workspace">
          </div>
        </div>
        <div class="cards-grid" data-list="stats">${initialStatsMarkup()}</div>
      `)}
    </section>

    <section id="services" data-section="services">
      ${wrap(`<div class="eyebrow">Services</div><h2 class="sec-title">How We Work Together</h2><div class="cards-grid" data-list="services">${initialServicesMarkup()}</div>`)}
    </section>

    <section id="skills" data-section="skills">
      ${wrap(`<div class="eyebrow">Proficiency</div><h2 class="sec-title">Core Capabilities</h2><div class="cards-grid" data-list="skills">${initialSkillsMarkup()}</div>`)}
    </section>

    <section id="experience" data-section="experience">
      ${wrap(`<div class="eyebrow">Timeline</div><h2 class="sec-title">Work Experience</h2><div class="cards-grid" data-list="experience">${initialExperienceMarkup()}</div>`)}
    </section>

    <section id="education" data-section="education">
      ${wrap(`<div class="eyebrow">Academic</div><h2 class="sec-title">Education</h2><div class="cards-grid" data-list="education">${initialEducationMarkup()}</div>`)}
    </section>

    <section id="testimonials" data-section="testimonials">
      ${wrap(`<div class="eyebrow">Proof</div><h2 class="sec-title">Client Testimonials</h2><div class="cards-grid" data-list="testimonials">${initialTestimonialsMarkup()}</div>`)}
    </section>

    <section id="contact" data-section="contact">
      ${wrap(`
        <div class="eyebrow">Connect</div>
        <h2 class="sec-title" data-editable="contact.heading">Let&apos;s Build Together</h2>
        <p style="color:var(--muted);margin-bottom:1.5rem;" data-editable="contact.subheading">Share your project timeline, goals, or role details.</p>
        <div class="contact-grid">
          <div class="kpb-service-card">
            <p style="margin-bottom:0.75rem;"><strong>Email:</strong> <a href="mailto:alex@example.com" data-contact-link="email" data-editable="contact.email" style="color:var(--primary);">alex@example.com</a></p>
            <p style="margin-bottom:0.75rem;"><strong>Phone:</strong> <a href="tel:+639175550142" data-contact-link="phone" data-editable="contact.phone" style="color:var(--text);">+63 917 555 0142</a></p>
            <p><strong>Location:</strong> <span data-editable="contact.location">Manila, Philippines</span></p>
            <div class="social-row">${socialIconsMarkup()}</div>
          </div>
          <div class="kpb-service-card">
            <form class="arch-form" id="portfolioContactForm">
              <input type="text" placeholder="Your Name" required>
              <input type="email" placeholder="Your Email" required>
              <textarea placeholder="Project brief..." required></textarea>
              <button type="submit" class="kpb-btn-primary" data-editable="contact.ctaButtonText">Send Inquiry</button>
              <p id="contactFeedback" style="display:none;font-size:0.88rem;"></p>
            </form>
          </div>
        </div>
      `)}
    </section>
  ${mainEnd}

  <footer class="site-footer">
    ${wrap(`&copy; <span class="current-year">2026</span> <span data-editable="footer.copyrightName">Alex Rivera</span> · <span data-editable="footer.tagline">${title}</span>`)}
  </footer>
  ${scriptHtml}
${bodyTail(theme.primary || '#6366f1')}`;
}
