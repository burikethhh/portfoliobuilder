import { composeTemplateHtml } from './archetype-composer.mjs';

export const TEMPLATES_NICHE = [
  {
    id: 'fintech-ledger',
    file: 'fintech-ledger.html',
    name: 'Fintech Ledger',
    description: 'High-trust financial engineering telemetry dashboard with tabular KPIs and dark emerald accents.',
    metaDesc: 'Fintech & payments engineering portfolio featuring live metric cards, case studies, and exportable layout.',
    categories: ['niche', 'developer', 'dark', 'bento'],
    niche: 'fintech',
    arch: 'dashboard-widgets',
    motion: 'subtle',
    complexity: 'dense',
    navStyle: 'fixed-solid',
    layoutType: 'dashboard-widgets',
    palette: ['#080d16', '#34d399', '#38bdf8', '#f1f5f9'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Fintech Ledger',
        metaDesc: 'Fintech & payments systems engineer portfolio with KPI telemetry widgets and audit-grade typography.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=JetBrains+Mono:wght@500;700&display=swap',
        arch: 'dashboard-widgets',
        theme: {
          bg: '#080d16',
          surface: '#101827',
          primary: '#34d399',
          secondary: '#38bdf8',
          text: '#f1f5f9',
          muted: '#94a3b8',
          line: 'rgba(52,211,153,0.22)',
          headingFont: "'Inter', sans-serif",
          btnText: '#052e16'
        },
        heroBadge: 'Principal Payments Architect',
        heroHeadline: 'Low-latency settlement systems engineered for trust.',
        heroSub: 'Architecting PCI-compliant payment switches, double-entry ledgers, and multi-rail wallet APIs.',
        extraCss: `
          body { background-image: linear-gradient(180deg, rgba(16,185,129,0.06), transparent 360px); }
          .dash-kpi strong { font-family: 'JetBrains Mono', monospace; }
        `
      })
  },
  {
    id: 'ai-ml-lab',
    file: 'ai-ml-lab.html',
    name: 'AI & ML Research Lab',
    description: 'Command-bar powered machine learning researcher showcase for model cards, papers, and benchmarks.',
    metaDesc: 'AI/ML research engineer portfolio with command bar header, interactive evaluations, and stack badges.',
    categories: ['niche', 'developer', 'dark', 'minimal'],
    niche: 'ai-ml',
    arch: 'command-bar',
    motion: 'subtle',
    complexity: 'balanced',
    navStyle: 'fixed-transparent',
    layoutType: 'command-bar',
    palette: ['#090915', '#818cf8', '#22d3ee', '#f8fafc'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'AI & ML Research Lab',
        metaDesc: 'Applied AI, LLM orchestration, and inference infrastructure portfolio built for researchers and ML engineers.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=JetBrains+Mono:wght@500;700&display=swap',
        arch: 'command-bar',
        theme: {
          bg: '#090915',
          surface: '#12132a',
          primary: '#818cf8',
          secondary: '#22d3ee',
          text: '#f8fafc',
          muted: '#94a3b8',
          line: 'rgba(129,140,248,0.26)',
          headingFont: "'Space Grotesk', sans-serif",
          btnText: '#0f172a'
        },
        heroBadge: 'Applied AI Systems Lab',
        heroHeadline: 'Evaluating foundation models from weights to production.',
        heroSub: 'CUDA inference pipelines, agentic evaluation harnesses, and reproducible benchmark tooling.',
        extraCss: `
          body { background-image: radial-gradient(circle at 82% 14%, rgba(34,211,238,0.14), transparent 40%); }
          .cmd-hero-box { box-shadow: 0 0 28px rgba(129,140,248,0.18); }
        `
      })
  },
  {
    id: 'game-dev-shader',
    file: 'game-dev-shader.html',
    name: 'Game Dev & Shader Reel',
    description: 'Horizontal project strip showcase crafted for WebGL shader authors, technical artists, and engine programmers.',
    metaDesc: 'Game developer & graphics programmer portfolio with horizontal reel cards and dark neon contrast.',
    categories: ['niche', '3d', 'dark', 'creative'],
    niche: 'game-dev',
    arch: 'horizontal-scroll',
    motion: 'subtle',
    complexity: 'dense',
    navStyle: 'fixed-transparent',
    layoutType: 'horizontal-scroll',
    palette: ['#0a0a0f', '#a855f7', '#f43f5e', '#f8fafc'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Game Dev & Shader Reel',
        metaDesc: 'Real-time graphics, WebGPU/GLSL shaders, and gameplay systems showcase in a horizontal reel layout.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=JetBrains+Mono:wght@500;700&display=swap',
        arch: 'horizontal-scroll',
        theme: {
          bg: '#0a0a0f',
          surface: '#151320',
          primary: '#a855f7',
          secondary: '#f43f5e',
          text: '#f8fafc',
          muted: '#a1a1aa',
          line: 'rgba(168,85,247,0.28)',
          headingFont: "'Syne', sans-serif",
          btnText: '#ffffff'
        },
        heroBadge: '60 FPS Graphics Engineer',
        heroHeadline: 'Real-time worlds shaped in shaders & physics.',
        heroSub: 'Custom render graphs, procedural geometry, and multiplayer game feel engineered for native and web.',
        extraCss: `
          .horiz-portrait { box-shadow: 0 0 42px rgba(244,63,94,0.22); }
          .horiz-chip { border-color: rgba(168,85,247,0.45); }
        `
      })
  },
  {
    id: 'arch-cad-blueprint',
    file: 'arch-cad-blueprint.html',
    name: 'Architectural Blueprint',
    description: 'Drafting-paper grid aesthetic with sticky left plate tailored for architects and industrial designers.',
    metaDesc: 'Architect & industrial CAD portfolio featuring pinned project plate and drafting paper styling.',
    categories: ['niche', 'editorial', 'light', 'minimal'],
    niche: 'architecture',
    arch: 'split-scroll-pin',
    motion: 'none',
    complexity: 'balanced',
    navStyle: 'fixed-solid',
    layoutType: 'split-scroll-pin',
    palette: ['#f5f2ea', '#1d4ed8', '#b45309', '#18181b'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Architectural Blueprint',
        metaDesc: 'Spatial design, parametric facade studies, and architectural portfolio built on archival drafting grids.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Inter:wght@400;600;700&family=JetBrains+Mono:wght@500&display=swap',
        arch: 'split-scroll-pin',
        theme: {
          bg: '#f5f2ea',
          surface: '#ebe6da',
          primary: '#1d4ed8',
          secondary: '#b45309',
          text: '#18181b',
          muted: '#52525b',
          line: 'rgba(24,24,27,0.18)',
          radius: 4,
          headingFont: "'Instrument Serif', serif",
          btnText: '#ffffff'
        },
        heroBadge: 'RIBA / CAD Spatial Practice',
        heroHeadline: 'Timber, concrete & daylight studied in scale.',
        heroSub: 'Civic pavilions, adaptive reuse commissions, and parametric environmental facade modeling.',
        extraCss: `
          body { background-image: linear-gradient(rgba(29,78,216,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(29,78,216,0.06) 1px, transparent 1px); background-size: 40px 40px; }
        `
      })
  },
  {
    id: 'legal-executive',
    file: 'legal-executive.html',
    name: 'Counsel & Advisory',
    description: 'Authoritative timeline CV showcase built for corporate counsel, policy fellows, and executives.',
    metaDesc: 'Executive & legal advisory resume portfolio featuring chronological career spine and serif typography.',
    categories: ['niche', 'editorial', 'light', 'minimal'],
    niche: 'legal-executive',
    arch: 'timeline-resume',
    motion: 'none',
    complexity: 'compact',
    navStyle: 'minimal',
    layoutType: 'timeline-resume',
    palette: ['#f7f5f0', '#1e3a8a', '#92400e', '#111827'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Counsel & Advisory',
        metaDesc: 'Structured executive, policy, and legal counsel curriculum vitae portfolio with timeline markers.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,600;6..72,700&family=Inter:wght@400;600;700&display=swap',
        arch: 'timeline-resume',
        theme: {
          bg: '#f7f5f0',
          surface: '#ffffff',
          primary: '#1e3a8a',
          secondary: '#92400e',
          text: '#111827',
          muted: '#4b5563',
          line: 'rgba(17,24,39,0.16)',
          radius: 8,
          headingFont: "'Newsreader', serif",
          btnText: '#ffffff'
        },
        heroBadge: 'IP & Technology Counsel',
        heroHeadline: 'Strategic governance for high-growth ventures.',
        heroSub: 'Advising founders and institutional boards on licensing, data regulation, and cross-border M&A.',
        extraCss: `
          .sec-title { font-weight: 700; letter-spacing: -0.015em; }
        `
      })
  },
  {
    id: 'medical-clinical',
    file: 'medical-clinical.html',
    name: 'Clinical & HealthTech',
    description: 'Calm clinical card-stack portfolio designed for physicians, biomedical researchers, and HealthTech leads.',
    metaDesc: 'Clinical researcher and HealthTech product lead portfolio with card stack depth and crisp readability.',
    categories: ['niche', 'minimal', 'light'],
    niche: 'medical',
    arch: 'card-stack',
    motion: 'subtle',
    complexity: 'balanced',
    navStyle: 'fixed-solid',
    layoutType: 'card-stack',
    palette: ['#f3f7fa', '#0284c7', '#0f766e', '#0f172a'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Clinical & HealthTech',
        metaDesc: 'Evidence-driven medical research and digital therapeutics portfolio built in clean daylight tones.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&family=Inter:wght@400;600&display=swap',
        arch: 'card-stack',
        theme: {
          bg: '#f3f7fa',
          surface: '#ffffff',
          primary: '#0284c7',
          secondary: '#0f766e',
          text: '#0f172a',
          muted: '#475569',
          line: 'rgba(15,23,42,0.12)',
          radius: 18,
          headingFont: "'Plus Jakarta Sans', sans-serif",
          btnText: '#ffffff'
        },
        heroBadge: 'Clinical Informatics MD',
        heroHeadline: 'Translating clinical trials into human-first care.',
        heroSub: 'Building diagnostic triage software, EHR interoperability, and digital patient outcomes platforms.',
        extraCss: `
          .card-deck-wrap::after { background: #e0f2fe; }
        `
      })
  },
  {
    id: 'photo-cinema-reel',
    file: 'photo-cinema-reel.html',
    name: 'Darkroom Cinema Gallery',
    description: 'Masonry gallery plaque layout crafted for photographers, colorists, and film directors.',
    metaDesc: 'Photography and cinema colorist masonry gallery portfolio with warm amber darkroom accents.',
    categories: ['niche', 'creative', 'editorial', 'dark'],
    niche: 'photography',
    arch: 'masonry-gallery',
    motion: 'subtle',
    complexity: 'dense',
    navStyle: 'minimal',
    layoutType: 'masonry-gallery',
    palette: ['#09090b', '#f59e0b', '#e4e4e7', '#fafafa'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Darkroom Cinema Gallery',
        metaDesc: 'Visual director & editorial photography archive featuring varied aspect-ratio masonry plates.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Inter:wght@400;600&display=swap',
        arch: 'masonry-gallery',
        theme: {
          bg: '#09090b',
          surface: '#141418',
          primary: '#f59e0b',
          secondary: '#e4e4e7',
          text: '#fafafa',
          muted: '#a1a1aa',
          line: 'rgba(255,255,255,0.14)',
          radius: 6,
          headingFont: "'Cormorant Garamond', serif",
          btnText: '#09090b'
        },
        heroBadge: 'Director of Photography',
        heroHeadline: '35mm grain, shadow study & narrative frames.',
        heroSub: 'Commercial campaigns, documentary cinema reels, and archival silver-halide prints worldwide.',
        extraCss: `
          .masonry-portrait { box-shadow: 0 30px 70px rgba(0,0,0,0.65); }
        `
      })
  },
  {
    id: 'audio-sound-stage',
    file: 'audio-sound-stage.html',
    name: 'Audio & Mastering Stage',
    description: 'Studio rack console aesthetic with horizontal track showcase for sound designers and mixing engineers.',
    metaDesc: 'Audio producer & Spatial Sound portfolio with horizontal discography reel and studio console accents.',
    categories: ['niche', 'creative', 'dark'],
    niche: 'audio-music',
    arch: 'horizontal-scroll',
    motion: 'subtle',
    complexity: 'balanced',
    navStyle: 'fixed-transparent',
    layoutType: 'horizontal-scroll',
    palette: ['#0b0e13', '#14b8a6', '#fb923c', '#f8fafc'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Audio & Mastering Stage',
        metaDesc: 'Dolby Atmos mixing, Foley design, and interactive WebAudio engineering portfolio.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=JetBrains+Mono:wght@500;700&display=swap',
        arch: 'horizontal-scroll',
        theme: {
          bg: '#0b0e13',
          surface: '#151b24',
          primary: '#14b8a6',
          secondary: '#fb923c',
          text: '#f8fafc',
          muted: '#94a3b8',
          line: 'rgba(20,184,166,0.24)',
          headingFont: "'Space Grotesk', sans-serif",
          btnText: '#042f2e'
        },
        heroBadge: 'Spatial Sound & Mixing',
        heroHeadline: 'Tactile frequency landscapes built for cinema & games.',
        heroSub: 'Interactive FMOD banks, analog-modeled synthesis, and broadcast mastering workflows.',
        extraCss: `
          body { background-image: radial-gradient(circle at 12% 24%, rgba(20,184,166,0.14), transparent 38%); }
        `
      })
  },
  {
    id: 'product-pm-deck',
    file: 'product-pm-deck.html',
    name: 'Product PM Keynote',
    description: 'Slideshow deck aesthetic presenting product strategy, roadmaps, and revenue growth stories cleanly.',
    metaDesc: 'Principal Product Manager portfolio shaped as a clean executive pitch deck.',
    categories: ['niche', 'agency', 'light', 'minimal'],
    niche: 'product-management',
    arch: 'slideshow-deck',
    motion: 'subtle',
    complexity: 'balanced',
    navStyle: 'fixed-solid',
    layoutType: 'slideshow-deck',
    palette: ['#f4f5f7', '#4f46e5', '#0891b2', '#111827'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Product PM Keynote',
        metaDesc: 'Group Product Manager case-study deck focused on monetization, retention experiments, and 0-to-1 launches.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;800&family=Inter:wght@400;600&display=swap',
        arch: 'slideshow-deck',
        theme: {
          bg: '#f4f5f7',
          surface: '#ffffff',
          primary: '#4f46e5',
          secondary: '#0891b2',
          text: '#111827',
          muted: '#4b5563',
          line: 'rgba(17,24,39,0.12)',
          radius: 14,
          headingFont: "'Plus Jakarta Sans', sans-serif",
          btnText: '#ffffff'
        },
        heroBadge: 'Group Product Manager',
        heroHeadline: 'Turning ambiguous user friction into ARR velocity.',
        heroSub: 'Led B2B PLG transformation scaling self-serve activation +46% across APAC enterprise teams.',
        extraCss: `
          .slide-deck-frame { border-color: rgba(79,70,229,0.25); }
        `
      })
  },
  {
    id: 'educator-course-hub',
    file: 'educator-course-hub.html',
    name: 'Creator & Educator Hub',
    description: 'Centered one-pager linktree layout connecting workshops, cohorts, books, and client advisory links.',
    metaDesc: 'Educator, author & creator linktree one-pager portfolio with stacked CTA links and bio.',
    categories: ['niche', 'creative', 'light', 'minimal'],
    niche: 'creator-educator',
    arch: 'linktree-onepager',
    motion: 'none',
    complexity: 'compact',
    navStyle: 'minimal',
    layoutType: 'linktree-onepager',
    palette: ['#fbf8f3', '#c2410c', '#0d9488', '#1c1917'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Creator & Educator Hub',
        metaDesc: 'Independent instructor and technical writer hub with stacked action pills and cohort links.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&family=Inter:wght@400;600;700&display=swap',
        arch: 'linktree-onepager',
        theme: {
          bg: '#fbf8f3',
          surface: '#ffffff',
          primary: '#c2410c',
          secondary: '#0d9488',
          text: '#1c1917',
          muted: '#57534e',
          line: 'rgba(28,25,23,0.14)',
          radius: 16,
          headingFont: "'Fraunces', serif",
          btnText: '#ffffff'
        },
        heroBadge: 'Author & Cohort Lead',
        heroHeadline: 'Teaching 28,000+ engineers practical architecture.',
        heroSub: 'Weekly deep-dives, interactive UI workshops, and team training engagements.',
        extraCss: `
          .linktree-pill { box-shadow: 0 4px 12px rgba(28,25,23,0.06); }
        `
      })
  }
];
