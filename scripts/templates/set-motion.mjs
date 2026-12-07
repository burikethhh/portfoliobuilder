import { composeTemplateHtml } from './archetype-composer.mjs';

export const TEMPLATES_MOTION = [
  {
    id: 'kinetic-marquee-strip',
    file: 'kinetic-marquee-strip.html',
    name: 'Kinetic Marquee Strip',
    description: 'High-energy horizontal scrolling portfolio reel with bold citrus accents and live motion rhythm.',
    metaDesc: 'Kinetic horizontal scroll portfolio designed for motion directors and creative developers.',
    categories: ['motion', 'creative', 'dark'],
    niche: 'motion-design',
    arch: 'horizontal-scroll',
    motion: 'rich',
    complexity: 'dense',
    navStyle: 'fixed-transparent',
    layoutType: 'horizontal-scroll',
    palette: ['#090b10', '#f97316', '#38bdf8', '#f8fafc'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Kinetic Marquee Strip',
        metaDesc: 'Kinetic horizontal scrolling showcase with high-contrast citrus gradients and interactive cards.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@400;600&display=swap',
        arch: 'horizontal-scroll',
        theme: {
          bg: '#090b10',
          surface: '#141822',
          primary: '#f97316',
          secondary: '#38bdf8',
          text: '#f8fafc',
          muted: '#94a3b8',
          line: 'rgba(249,115,22,0.28)',
          headingFont: "'Syne', sans-serif",
          btnText: '#111827'
        },
        heroBadge: 'Kinetic Interactive Studio',
        heroHeadline: 'Fluid interfaces built to respond at 120Hz.',
        heroSub: 'Choreographed transitions, horizontal case feeds, and micro-interaction libraries.',
        extraCss: `
          .horiz-chip { animation: kpbPulseChip 4s ease-in-out infinite alternate; }
          @keyframes kpbPulseChip { from { border-color: rgba(249,115,22,0.3); } to { border-color: rgba(56,189,248,0.65); } }
        `
      })
  },
  {
    id: 'scroll-pin-narrative',
    file: 'scroll-pin-narrative.html',
    name: 'Scroll Pin Narrative',
    description: 'Sticky split storytelling showcase pairing a pinned portrait stage with editorial prose.',
    metaDesc: 'Split-scroll pinned portfolio layout for design engineers and storytelling leads.',
    categories: ['motion', 'editorial', 'dark', 'portrait'],
    niche: 'design-engineering',
    arch: 'split-scroll-pin',
    motion: 'rich',
    complexity: 'balanced',
    navStyle: 'fixed-solid',
    layoutType: 'split-scroll-pin',
    palette: ['#0c0f17', '#22d3ee', '#a855f7', '#f1f5f9'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Scroll Pin Narrative',
        metaDesc: 'Sticky split narrative canvas pairing a pinned studio portrait frame with scrollable story sections.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Inter:wght@400;600&display=swap',
        arch: 'split-scroll-pin',
        theme: {
          bg: '#0c0f17',
          surface: '#151b29',
          primary: '#22d3ee',
          secondary: '#a855f7',
          text: '#f1f5f9',
          muted: '#94a3b8',
          line: 'rgba(34,211,238,0.25)',
          headingFont: "'Space Grotesk', sans-serif",
          btnText: '#082f49'
        },
        heroBadge: 'Pinned Narrative Architecture',
        heroHeadline: 'Interactive storytelling with zero scroll fatigue.',
        heroSub: 'Combining pinned visual anchors with modular narrative blocks for memorable product launches.',
        extraCss: `
          .split-pin-card { box-shadow: 0 28px 65px rgba(34,211,238,0.16); }
        `
      })
  },
  {
    id: 'parallax-prism-layers',
    file: 'parallax-prism-layers.html',
    name: 'Parallax Prism Stack',
    description: 'Layered 3D tilted deck cards with ambient prism glow and mouse-depth parallax.',
    metaDesc: '3D layered card-stack portfolio with interactive depth tilt and luminous indigo gradients.',
    categories: ['motion', '3d', 'dark', 'creative'],
    niche: '3d-motion',
    arch: 'card-stack',
    motion: 'rich',
    complexity: 'balanced',
    navStyle: 'centered',
    layoutType: 'card-stack',
    palette: ['#070a12', '#60a5fa', '#f472b6', '#f8fafc'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Parallax Prism Stack',
        metaDesc: 'Stacked parallax card deck showcase engineered for 3D motion designers and brand studios.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@400;600&display=swap',
        arch: 'card-stack',
        theme: {
          bg: '#070a12',
          surface: '#111728',
          primary: '#60a5fa',
          secondary: '#f472b6',
          text: '#f8fafc',
          muted: '#94a3b8',
          line: 'rgba(96,165,250,0.28)',
          headingFont: "'Syne', sans-serif",
          btnText: '#0f172a'
        },
        heroBadge: 'Prism Depth Engine',
        heroHeadline: 'Multi-layered spatial identity for forward brands.',
        heroSub: 'Interactive perspective stacks, tactile hover physics, and bold display typography.',
        extraCss: `
          body { background-image: radial-gradient(circle at 76% 18%, rgba(244,114,182,0.16), transparent 40%); }
        `
      })
  },
  {
    id: 'cyber-radar-hud',
    file: 'cyber-radar-hud.html',
    name: 'Cyber Telemetry HUD',
    description: 'Live animated canvas grid backdrop driving a precision telemetry KPI dashboard hero.',
    metaDesc: 'Motion-enabled engineering telemetry dashboard portfolio with animated background canvas.',
    categories: ['motion', 'developer', 'dark', '3d'],
    niche: 'infrastructure',
    arch: 'dashboard-widgets',
    motion: 'rich',
    complexity: 'dense',
    navStyle: 'fixed-solid',
    layoutType: 'dashboard-widgets',
    palette: ['#050a0e', '#2dd4bf', '#38bdf8', '#ecfeff'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Cyber Telemetry HUD',
        metaDesc: 'High-contrast telemetry HUD portfolio featuring live grid motion and KPI metrics.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=JetBrains+Mono:wght@500;700&display=swap',
        arch: 'dashboard-widgets',
        canvasId: 'hudGridCanvas',
        theme: {
          bg: '#050a0e',
          surface: '#0c161f',
          primary: '#2dd4bf',
          secondary: '#38bdf8',
          text: '#ecfeff',
          muted: '#94a3b8',
          line: 'rgba(45,212,191,0.25)',
          headingFont: "'Space Grotesk', sans-serif",
          btnText: '#042f2e'
        },
        heroBadge: 'Distributed Systems HUD',
        heroHeadline: 'Observability, edge compute & fault-tolerant pipelines.',
        heroSub: 'Instrumenting mission-critical APIs with sub-millisecond telemetry and resilience dashboards.',
        extraCss: `
          .fx-bg-canvas { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; opacity: 0.42; }
        `,
        extraCanvasScript: `
          (function(){
            var c = document.getElementById('hudGridCanvas');
            if(!c || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
            var ctx = c.getContext('2d');
            function size(){ c.width = window.innerWidth; c.height = window.innerHeight; }
            size(); window.addEventListener('resize', size);
            var tick = 0;
            function frame(){
              ctx.clearRect(0,0,c.width,c.height);
              ctx.strokeStyle = 'rgba(45,212,191,0.16)';
              ctx.lineWidth = 1;
              var step = 64, off = (tick * 0.45) % step;
              for(var x=off; x<c.width; x+=step){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,c.height); ctx.stroke(); }
              for(var y=off; y<c.height; y+=step){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(c.width,y); ctx.stroke(); }
              tick++; requestAnimationFrame(frame);
            }
            requestAnimationFrame(frame);
          })();
        `
      })
  },
  {
    id: 'aurora-fluid-canvas',
    file: 'aurora-fluid-canvas.html',
    name: 'Aurora Fluid Gallery',
    description: 'Drifting aurora wave mesh paired with an asymmetric masonry project exhibition grid.',
    metaDesc: 'Motion aurora wave gallery portfolio built for creative technologists and digital artists.',
    categories: ['motion', 'creative', 'dark', '3d'],
    niche: 'creative-tech',
    arch: 'masonry-gallery',
    motion: 'rich',
    complexity: 'dense',
    navStyle: 'fixed-transparent',
    layoutType: 'masonry-gallery',
    palette: ['#070b14', '#818cf8', '#34d399', '#f8fafc'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Aurora Fluid Gallery',
        metaDesc: 'Luminous aurora particle ribbon canvas hosting a multi-column masonry portfolio grid.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Inter:wght@400;600;700&display=swap',
        arch: 'masonry-gallery',
        theme: {
          bg: '#070b14',
          surface: '#111729',
          primary: '#818cf8',
          secondary: '#34d399',
          text: '#f8fafc',
          muted: '#94a3b8',
          line: 'rgba(129,140,248,0.24)',
          headingFont: "'Instrument Serif', serif",
          btnText: '#0f172a'
        },
        heroBadge: 'Generative Web Art',
        heroHeadline: 'Chromatic waves, shaders & luminous archives.',
        heroSub: 'Interactive installations blending generative canvas motion with structured editorial galleries.',
        extraCss: `
          body { background-image: radial-gradient(circle at 25% 12%, rgba(129,140,248,0.26), transparent 45%), radial-gradient(circle at 78% 18%, rgba(52,211,153,0.18), transparent 42%); }
          .masonry-portrait { border-color: rgba(52,211,153,0.45); }
        `
      })
  },
  {
    id: 'spotlight-cmd-flux',
    file: 'spotlight-cmd-flux.html',
    name: 'Spotlight Command Flux',
    description: 'Animated neon command prompt interface engineered for DevTools founders and UI architects.',
    metaDesc: 'DevTools & command-palette themed portfolio with vivid magenta-cyan motion accents.',
    categories: ['motion', 'developer', 'dark'],
    niche: 'devtools',
    arch: 'command-bar',
    motion: 'rich',
    complexity: 'balanced',
    navStyle: 'fixed-transparent',
    layoutType: 'command-bar',
    palette: ['#08090d', '#e879f9', '#22d3ee', '#f8fafc'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Spotlight Command Flux',
        metaDesc: 'Command-palette native portfolio tailored for DX engineers, SDK authors, and CLI creators.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=JetBrains+Mono:wght@500;700&display=swap',
        arch: 'command-bar',
        theme: {
          bg: '#08090d',
          surface: '#141521',
          primary: '#e879f9',
          secondary: '#22d3ee',
          text: '#f8fafc',
          muted: '#a1a1aa',
          line: 'rgba(232,121,249,0.26)',
          headingFont: "'Space Grotesk', sans-serif",
          btnText: '#1e1b4b'
        },
        heroBadge: 'Developer Experience Architect',
        heroHeadline: 'Keyboard-first products with zero latency overhead.',
        heroSub: 'Designing CLI workflows, compiler plugins, and blazing-fast editor ecosystems.',
        extraCss: `
          .cmd-hero-box { border-color: rgba(232,121,249,0.42); }
        `
      })
  },
  {
    id: 'broadsheet-kinetic',
    file: 'broadsheet-kinetic.html',
    name: 'Broadsheet Kinetic',
    description: 'High-impact daylight magazine spread mixing classical drop-caps with kinetic hover motion.',
    metaDesc: 'Editorial magazine spread portfolio in warm cream, vermilion ink, and royal cobalt.',
    categories: ['motion', 'editorial', 'light'],
    niche: 'editorial-director',
    arch: 'magazine-spreads',
    motion: 'rich',
    complexity: 'dense',
    navStyle: 'fixed-solid',
    layoutType: 'magazine-spreads',
    palette: ['#faf6ef', '#be123c', '#1d4ed8', '#18181b'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Broadsheet Kinetic',
        metaDesc: 'Print-inspired broadsheet magazine spread brought alive with responsive motion states.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Inter:wght@400;600;700&display=swap',
        arch: 'magazine-spreads',
        theme: {
          bg: '#faf6ef',
          surface: '#ffffff',
          primary: '#be123c',
          secondary: '#1d4ed8',
          text: '#18181b',
          muted: '#52525b',
          line: 'rgba(24,24,27,0.18)',
          radius: 4,
          headingFont: "'Playfair Display', serif",
          btnText: '#ffffff'
        },
        heroBadge: 'Editorial Creative Lead',
        heroHeadline: 'Print sensibility meets fluid web choreography.',
        heroSub: 'Art direction, flagship cultural essays, and interactive digital monographs.',
        extraCss: `
          .kpb-project-card { transition: transform 0.28s cubic-bezier(0.22,1,0.36,1), box-shadow 0.28s; }
          .kpb-project-card:hover { transform: translateY(-6px); box-shadow: 0 22px 44px rgba(190,18,60,0.14); }
        `
      })
  },
  {
    id: 'deck-presentation-pro',
    file: 'deck-presentation-pro.html',
    name: 'Keynote Slide Stage',
    description: 'Dark-room widescreen slide frame designed for design pitches, keynote demos, and agency reels.',
    metaDesc: 'Keynote widescreen slide deck portfolio with gold-cyan contrast and calibrated slide chrome.',
    categories: ['motion', 'agency', 'dark', '3d'],
    niche: 'keynote-pitch',
    arch: 'slideshow-deck',
    motion: 'rich',
    complexity: 'balanced',
    navStyle: 'fixed-solid',
    layoutType: 'slideshow-deck',
    palette: ['#0a0c12', '#fbbf24', '#38bdf8', '#f8fafc'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Keynote Slide Stage',
        metaDesc: 'Presentation-calibrated hero slide frame designed for product demos and founding designers.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=JetBrains+Mono:wght@500;700&display=swap',
        arch: 'slideshow-deck',
        theme: {
          bg: '#0a0c12',
          surface: '#141824',
          primary: '#fbbf24',
          secondary: '#38bdf8',
          text: '#f8fafc',
          muted: '#94a3b8',
          line: 'rgba(251,191,36,0.24)',
          headingFont: "'Space Grotesk', sans-serif",
          btnText: '#111827'
        },
        heroBadge: 'Keynote Storyteller',
        heroHeadline: 'High-conviction product stories framed like film.',
        heroSub: 'Brand launches, interactive pitch decks, and conversion-focused marketing systems.',
        extraCss: `
          .slide-deck-frame { box-shadow: 0 32px 72px rgba(251,191,36,0.12); }
        `
      })
  },
  {
    id: 'pulse-creator-orbit',
    file: 'pulse-creator-orbit.html',
    name: 'Pulse Creator Orbit',
    description: 'Focused one-pager creator portal with animated glow ring portrait and stacked action links.',
    metaDesc: 'Dark neon creator link-in-bio portfolio with pulsing avatar halo and case study blocks.',
    categories: ['motion', 'creative', 'dark'],
    niche: 'creator-hub',
    arch: 'linktree-onepager',
    motion: 'rich',
    complexity: 'compact',
    navStyle: 'minimal',
    layoutType: 'linktree-onepager',
    palette: ['#090d16', '#a78bfa', '#34d399', '#f8fafc'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Pulse Creator Orbit',
        metaDesc: 'Focused creator linktree hub paired with interactive project lightboxes and stacked CTA links.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@400;600&display=swap',
        arch: 'linktree-onepager',
        theme: {
          bg: '#090d16',
          surface: '#12192b',
          primary: '#a78bfa',
          secondary: '#34d399',
          text: '#f8fafc',
          muted: '#94a3b8',
          line: 'rgba(167,139,250,0.28)',
          headingFont: "'Syne', sans-serif",
          btnText: '#111827'
        },
        heroBadge: 'Indie Maker & Creator',
        heroHeadline: 'Shipping micro-SaaS, open-source UI & visual tools.',
        heroSub: 'All active launches, consulting slots, and technical notes in one curated orbit.',
        extraCss: `
          .linktree-portrait { box-shadow: 0 0 34px rgba(167,139,250,0.45); }
        `
      })
  },
  {
    id: 'chronos-motion-cv',
    file: 'chronos-motion-cv.html',
    name: 'Chronos Dark Resume',
    description: 'Sleek dark chronology portfolio uniting left timeline spine rules with electric sky highlights.',
    metaDesc: 'Dark-mode interactive timeline resume portfolio with animated hover highlights.',
    categories: ['motion', 'developer', 'dark', 'minimal'],
    niche: 'staff-engineer',
    arch: 'timeline-resume',
    motion: 'rich',
    complexity: 'balanced',
    navStyle: 'fixed-solid',
    layoutType: 'timeline-resume',
    palette: ['#080b11', '#38bdf8', '#f59e0b', '#f8fafc'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Chronos Dark Resume',
        metaDesc: 'Chronological dark resume website highlighting staff engineering milestones and shipped impact.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=JetBrains+Mono:wght@500;700&display=swap',
        arch: 'timeline-resume',
        theme: {
          bg: '#080b11',
          surface: '#101622',
          primary: '#38bdf8',
          secondary: '#f59e0b',
          text: '#f8fafc',
          muted: '#94a3b8',
          line: 'rgba(56,189,248,0.24)',
          headingFont: "'Space Grotesk', sans-serif",
          btnText: '#082f49'
        },
        heroBadge: 'Staff Software Engineer',
        heroHeadline: 'Ten years of scaling cloud architecture & product craft.',
        heroSub: 'Clear chronological trajectory across distributed storage, web frameworks, and engineering leadership.',
        extraCss: `
          .timeline-portrait { box-shadow: 0 0 32px rgba(56,189,248,0.25); }
        `
      })
  }
];
