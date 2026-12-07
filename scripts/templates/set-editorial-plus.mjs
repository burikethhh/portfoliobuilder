import { composeTemplateHtml } from './archetype-composer.mjs';

export const TEMPLATES_EDITORIAL_PLUS = [
  {
    id: 'broadsheet-press',
    file: 'broadsheet-press.html',
    name: 'Broadsheet Press',
    description: 'Newspaper masthead header, double editorial hairlines, and archival serif headlines.',
    categories: ['editorial', 'light', 'minimal', 'portrait'],
    navStyle: 'centered',
    layoutType: 'editorial',
    palette: ['#f9f6ef', '#991b1b', '#1c1917', '#18181b'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Broadsheet Press',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,800;1,500&family=Source+Serif+4:wght@400;600&display=swap',
        arch: 'editorial-masthead',
        theme: {
          bg: '#f9f6ef',
          surface: '#f2ede2',
          primary: '#991b1b',
          secondary: '#1c1917',
          text: '#18181b',
          muted: '#57534e',
          line: '#292524',
          radius: 0,
          headingFont: "'Playfair Display', serif",
          bodyFont: "'Source Serif 4', serif",
          btnText: '#ffffff'
        },
        techStyle: 'minimal'
      })
  },
  {
    id: 'polaroid-filmroom',
    file: 'polaroid-filmroom.html',
    name: 'Polaroid Darkroom',
    description: 'Analog 35mm darkroom look with framed Polaroid-style portrait matte and warm amber.',
    categories: ['editorial', 'dark', 'portrait', 'creative'],
    navStyle: 'fixed-transparent',
    layoutType: 'editorial',
    palette: ['#141210', '#f59e0b', '#e7e5e4', '#fafaf9'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Polaroid Darkroom',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;1,600&family=Space+Mono&display=swap',
        arch: 'lookbook-sticky',
        theme: {
          bg: '#141210',
          surface: '#1f1c18',
          primary: '#f59e0b',
          secondary: '#d6d3d1',
          text: '#fafaf9',
          muted: '#a8a29e',
          line: 'rgba(245,158,11,0.22)',
          radius: 4,
          headingFont: "'Cormorant Garamond', serif",
          monoFont: "'Space Mono', monospace",
          btnText: '#141210'
        },
        extraCss: `.lookbook-portrait { padding: 12px 12px 34px; background: #f5f5f4; border-radius: 4px; }`
      })
  },
  {
    id: 'vogue-lookbook',
    file: 'vogue-lookbook.html',
    name: 'Lookbook Noir Fashion',
    description: 'Runway lookbook silhouette featuring asymmetric italic serif display headlines and onyx matte.',
    categories: ['editorial', 'dark', 'portrait', 'designer'],
    navStyle: 'fixed-transparent',
    layoutType: 'editorial',
    palette: ['#09090b', '#fda4af', '#f4f4f5', '#fafafa'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Lookbook Noir Fashion',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,600;1,500&family=DM+Sans:wght@400;600&display=swap',
        arch: 'lookbook-sticky',
        theme: {
          bg: '#09090b',
          surface: '#121216',
          primary: '#fda4af',
          secondary: '#e4e4e7',
          text: '#fafafa',
          muted: '#a1a1aa',
          line: 'rgba(253,164,175,0.22)',
          radius: 0,
          headingFont: "'Bodoni Moda', serif",
          bodyFont: "'DM Sans', sans-serif",
          btnText: '#09090b'
        },
        techStyle: 'minimal'
      })
  },
  {
    id: 'cinema-director',
    file: 'cinema-director.html',
    name: 'Cinema Letterbox 2.39',
    description: 'Anamorphic widescreen film director reel container with timecode metadata and scarlet LED.',
    categories: ['editorial', 'dark', 'creative', 'portrait'],
    navStyle: 'fixed-solid',
    layoutType: 'editorial',
    palette: ['#050507', '#ef4444', '#f8fafc', '#f1f5f9'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Cinema Letterbox 2.39',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=JetBrains+Mono:wght@500&family=Plus+Jakarta+Sans:wght@400;600&display=swap',
        arch: 'cinema-widescreen',
        theme: {
          bg: '#050507',
          surface: '#0e0f14',
          primary: '#ef4444',
          secondary: '#f8fafc',
          text: '#f1f5f9',
          muted: '#94a3b8',
          line: 'rgba(239,68,68,0.28)',
          radius: 4,
          headingFont: "'Cinzel', serif",
          monoFont: "'JetBrains Mono', monospace",
          btnText: '#ffffff'
        },
        heroExtraHtml: `<div class="mono" style="font-size:0.76rem;color:#ef4444;margin-bottom:0.85rem;">● REC 00:24:18:04 · 2.39:1 ANAMORPHIC</div>`
      })
  }
];
