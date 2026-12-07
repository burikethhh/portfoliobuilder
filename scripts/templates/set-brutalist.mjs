import { composeTemplateHtml } from './archetype-composer.mjs';

export const TEMPLATES_BRUTALIST = [
  {
    id: 'zine-punk-cutout',
    file: 'zine-punk-cutout.html',
    name: 'Punk Zine Cutout',
    description: 'Xerox newsprint brutalism with hot-magenta cutouts, skewed labels, and hard ink borders.',
    categories: ['brutalist', 'light', 'creative', 'portrait'],
    navStyle: 'fixed-solid',
    layoutType: 'brutalist',
    palette: ['#f4f1ea', '#e11d48', '#facc15', '#111111'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Punk Zine Cutout',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Archivo+Black&family=Space+Mono:wght@400;700&display=swap',
        arch: 'brutalist-blocks',
        theme: {
          bg: '#f4f1ea',
          surface: '#ffffff',
          primary: '#e11d48',
          secondary: '#facc15',
          text: '#111111',
          muted: '#27272a',
          line: '#111111',
          radius: 0,
          headingFont: "'Archivo Black', sans-serif",
          bodyFont: "'Space Mono', monospace",
          monoFont: "'Space Mono', monospace",
          btnText: '#ffffff'
        },
        techStyle: 'brutalist',
        extraCss: `.hero h1 { background: #facc15; color: #111111; display: inline-block; padding: 6px 12px; border: 3px solid #111111; transform: rotate(-1deg); }`
      })
  },
  {
    id: 'acid-rave-grid',
    file: 'acid-rave-grid.html',
    name: 'Acid Rave Brutal',
    description: 'Electric lime on jet black neo-brutalism with sharp tables and condensed poster type.',
    categories: ['brutalist', 'dark', 'agency', 'developer'],
    navStyle: 'fixed-solid',
    layoutType: 'brutalist',
    palette: ['#050505', '#bef264', '#22d3ee', '#fafafa'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Acid Rave Brutal',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Oswald:wght@600;700&family=Space+Mono:wght@400;700&display=swap',
        arch: 'brutalist-blocks',
        theme: {
          bg: '#050505',
          surface: '#121212',
          primary: '#bef264',
          secondary: '#22d3ee',
          text: '#fafafa',
          muted: '#a1a1aa',
          line: '#bef264',
          radius: 0,
          headingFont: "'Oswald', sans-serif",
          monoFont: "'Space Mono', monospace",
          btnText: '#050505'
        },
        techStyle: 'brutalist',
        techColorMode: 'accent'
      })
  },
  {
    id: 'gumroad-pop',
    file: 'gumroad-pop.html',
    name: 'Gumroad Pop Blocks',
    description: 'High-converting creator storefront style with bubble-pink accents and crisp black shadows.',
    categories: ['brutalist', 'light', 'designer', 'agency'],
    navStyle: 'fixed-solid',
    layoutType: 'brutalist',
    palette: ['#fffdf7', '#ff90e8', '#ffc900', '#000000'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Gumroad Pop Blocks',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;800&family=Space+Mono:wght@700&display=swap',
        arch: 'brutalist-blocks',
        theme: {
          bg: '#fffdf7',
          surface: '#ffffff',
          primary: '#ff90e8',
          secondary: '#ffc900',
          text: '#000000',
          muted: '#333333',
          line: '#000000',
          radius: 8,
          headingFont: "'Plus Jakarta Sans', sans-serif",
          monoFont: "'Space Mono', monospace",
          btnText: '#000000'
        },
        techStyle: 'brutalist',
        extraCss: `.kpb-service-card:nth-child(even) { background: #ffc900; }`
      })
  },
  {
    id: 'concrete-monolith',
    file: 'concrete-monolith.html',
    name: 'Concrete Monolith',
    description: 'Raw industrial gray concrete split rail with vermilion stencil numbering and heavy rules.',
    categories: ['brutalist', 'light', 'editorial', 'portrait'],
    navStyle: 'side',
    layoutType: 'sidebar',
    palette: ['#d6d3ce', '#dc2626', '#1c1917', '#171717'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Concrete Monolith',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Archivo+Black&family=IBM+Plex+Mono:wght@500;700&display=swap',
        arch: 'sidebar-split',
        theme: {
          bg: '#d6d3ce',
          surface: '#e5e2dd',
          primary: '#dc2626',
          secondary: '#1c1917',
          text: '#171717',
          muted: '#44403c',
          line: '#171717',
          radius: 0,
          headingFont: "'Archivo Black', sans-serif",
          bodyFont: "'IBM Plex Mono', monospace",
          monoFont: "'IBM Plex Mono', monospace",
          btnText: '#ffffff'
        },
        techStyle: 'brutalist',
        techColorMode: 'mono'
      })
  },
  {
    id: 'sticker-bomb-folio',
    file: 'sticker-bomb-folio.html',
    name: 'Sticker Studio Pop',
    description: 'Playful brutalist cobalt & tangerine hero with tilted badge stickers and bold comic shadows.',
    categories: ['brutalist', 'light', 'creative', 'designer'],
    navStyle: 'fixed-solid',
    layoutType: 'brutalist',
    palette: ['#f8fafc', '#2563eb', '#f97316', '#0f172a'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Sticker Studio Pop',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Space+Mono:wght@700&display=swap',
        arch: 'comic-panels',
        theme: {
          bg: '#f8fafc',
          surface: '#ffffff',
          primary: '#2563eb',
          secondary: '#f97316',
          text: '#0f172a',
          muted: '#334155',
          line: '#0f172a',
          radius: 14,
          headingFont: "'Bricolage Grotesque', sans-serif",
          btnText: '#ffffff'
        },
        techStyle: 'cards3d'
      })
  },
  {
    id: 'blueprint-brutal',
    file: 'blueprint-brutal.html',
    name: 'Drafting Blueprint',
    description: 'Cobalt CAD engineer blueprint grid with crisp white technical rules and monospace specs.',
    categories: ['brutalist', 'dark', 'developer'],
    navStyle: 'fixed-solid',
    layoutType: 'brutalist',
    palette: ['#0c2d6b', '#facc15', '#ffffff', '#ffffff'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Drafting Blueprint',
        fontsHref: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&family=Space+Grotesk:wght@700&display=swap',
        arch: 'brutalist-blocks',
        theme: {
          bg: '#0c2d6b',
          surface: '#113a88',
          primary: '#facc15',
          secondary: '#93c5fd',
          text: '#ffffff',
          muted: '#bfdbfe',
          line: 'rgba(255,255,255,0.45)',
          radius: 0,
          headingFont: "'Space Grotesk', sans-serif",
          bodyFont: "'IBM Plex Mono', monospace",
          monoFont: "'IBM Plex Mono', monospace",
          btnText: '#0c2d6b'
        },
        extraCss: `
          body {
            background-image: linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px);
            background-size: 32px 32px;
          }
        `,
        techStyle: 'terminal'
      })
  },
  {
    id: 'bauhaus-primary',
    file: 'bauhaus-primary.html',
    name: 'Bauhaus Primary Grid',
    description: 'Modernist Weimar geometric split using primary red, yellow, cobalt, and bold stark rules.',
    categories: ['brutalist', 'light', 'creative', 'designer'],
    navStyle: 'fixed-solid',
    layoutType: 'duotone',
    palette: ['#f5f2eb', '#dc2626', '#2563eb', '#111111'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Bauhaus Primary Grid',
        fontsHref: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;700&family=Syne:wght@800&display=swap',
        arch: 'duotone-split',
        theme: {
          bg: '#f5f2eb',
          surface: '#ffffff',
          primary: '#dc2626',
          secondary: '#2563eb',
          text: '#111111',
          muted: '#404040',
          line: '#111111',
          radius: 0,
          headingFont: "'Syne', sans-serif",
          btnText: '#ffffff'
        },
        heroExtraHtml: `
          <div style="display:flex;gap:8px;margin-bottom:1rem;">
            <span style="width:20px;height:20px;border-radius:50%;background:#facc15;border:2px solid #111;display:inline-block;"></span>
            <span style="width:20px;height:20px;background:#2563eb;border:2px solid #111;display:inline-block;"></span>
            <span style="width:20px;height:20px;background:#dc2626;border:2px solid #111;display:inline-block;"></span>
          </div>
        `,
        techStyle: 'brutalist'
      })
  }
];
