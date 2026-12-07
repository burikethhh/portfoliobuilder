import { composeTemplateHtml } from './archetype-composer.mjs';

export const TEMPLATES_CREATIVE = [
  {
    id: 'botanical-organic',
    file: 'botanical-organic.html',
    name: 'Botanical Sage Studio',
    description: 'Earthy organic sage & terracotta curves crafted for lifestyle brands and art directors.',
    categories: ['creative', 'light', 'editorial', 'portrait'],
    navStyle: 'fixed-solid',
    layoutType: 'lookbook',
    palette: ['#f3f4ee', '#3f6212', '#c2410c', '#1a2e05'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Botanical Sage Studio',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=DM+Sans:wght@400;600&display=swap',
        arch: 'lookbook-sticky',
        theme: {
          bg: '#f3f4ee',
          surface: '#ffffff',
          primary: '#3f6212',
          secondary: '#c2410c',
          text: '#1a2e05',
          muted: '#4d5d38',
          line: 'rgba(63,98,18,0.18)',
          radius: 24,
          headingFont: "'Cormorant Garamond', serif",
          btnText: '#ffffff'
        },
        extraCss: `.lookbook-portrait { border-radius: 999px 999px 24px 24px; }`
      })
  },
  {
    id: 'gold-noir-exec',
    file: 'gold-noir-exec.html',
    name: 'Midnight Brass Executive',
    description: 'Obsidian navy & brushed antique brass executive boardroom lookbook for founders & CTOs.',
    categories: ['creative', 'dark', 'editorial', 'portrait'],
    navStyle: 'side',
    layoutType: 'sidebar',
    palette: ['#090c14', '#d4af37', '#93c5fd', '#f8fafc'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Midnight Brass Executive',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Plus+Jakarta+Sans:wght@400;600&display=swap',
        arch: 'sidebar-split',
        theme: {
          bg: '#090c14',
          surface: '#101524',
          primary: '#d4af37',
          secondary: '#93c5fd',
          text: '#f8fafc',
          muted: '#94a3b8',
          line: 'rgba(212,175,55,0.28)',
          radius: 12,
          headingFont: "'Cinzel', serif",
          btnText: '#090c14'
        },
        techStyle: 'minimal',
        techColorMode: 'accent'
      })
  },
  {
    id: 'neon-glass-music',
    file: 'neon-glass-music.html',
    name: 'Equalizer Audio Visual',
    description: 'Vibrant violet & rose sound designer layout featuring animated equalizer waveform bars.',
    categories: ['creative', 'dark', '3d', 'designer'],
    navStyle: 'centered',
    layoutType: 'dock',
    palette: ['#0c0617', '#e879f9', '#38bdf8', '#fdf4ff'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Equalizer Audio Visual',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&family=Syne:wght@700;800&display=swap',
        arch: 'floating-dock',
        theme: {
          bg: '#0c0617',
          surface: '#190f2e',
          primary: '#e879f9',
          secondary: '#38bdf8',
          text: '#fdf4ff',
          muted: '#c4b5fd',
          line: 'rgba(232,121,249,0.26)',
          radius: 20,
          headingFont: "'Syne', sans-serif",
          btnText: '#0c0617'
        },
        heroExtraHtml: `
          <div style="display:flex;align-items:flex-end;gap:5px;height:28px;margin-bottom:1.1rem;" aria-hidden="true">
            <span style="width:5px;height:40%;background:#e879f9;border-radius:3px;"></span>
            <span style="width:5px;height:90%;background:#38bdf8;border-radius:3px;"></span>
            <span style="width:5px;height:65%;background:#e879f9;border-radius:3px;"></span>
            <span style="width:5px;height:100%;background:#38bdf8;border-radius:3px;"></span>
            <span style="width:5px;height:50%;background:#e879f9;border-radius:3px;"></span>
            <span style="width:5px;height:80%;background:#38bdf8;border-radius:3px;"></span>
          </div>
        `
      })
  },
  {
    id: 'comic-panel-creator',
    file: 'comic-panel-creator.html',
    name: 'Ink Comic Issue #01',
    description: 'Halftone comic panel framing with cyan/crimson inks and skewed title banners.',
    categories: ['creative', 'light', 'brutalist', 'designer'],
    navStyle: 'fixed-solid',
    layoutType: 'comic',
    palette: ['#fffbeb', '#ef4444', '#06b6d4', '#111111'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Ink Comic Issue #01',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Bangers&family=Space+Grotesk:wght@500;700&display=swap',
        arch: 'comic-panels',
        theme: {
          bg: '#fffbeb',
          surface: '#ffffff',
          primary: '#ef4444',
          secondary: '#06b6d4',
          text: '#111111',
          muted: '#374151',
          line: '#111111',
          radius: 4,
          headingFont: "'Bangers', sans-serif",
          btnText: '#ffffff'
        },
        extraCss: `.sec-title { letter-spacing: 0.05em; }`
      })
  },
  {
    id: 'swiss-dark-rail',
    file: 'swiss-dark-rail.html',
    name: 'International Dark Grid',
    description: 'Charcoal Swiss modernist split sidebar with crimson international typographic accents.',
    categories: ['creative', 'dark', 'editorial', 'minimal'],
    navStyle: 'side',
    layoutType: 'sidebar',
    palette: ['#121212', '#ef4444', '#f4f4f5', '#f4f4f5'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'International Dark Grid',
        fontsHref: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&family=Oswald:wght@600;700&display=swap',
        arch: 'sidebar-split',
        theme: {
          bg: '#121212',
          surface: '#1b1b1e',
          primary: '#ef4444',
          secondary: '#e4e4e7',
          text: '#f4f4f5',
          muted: '#a1a1aa',
          line: 'rgba(255,255,255,0.14)',
          radius: 2,
          headingFont: "'Oswald', sans-serif",
          btnText: '#ffffff'
        },
        techStyle: 'minimal'
      })
  },
  {
    id: 'floating-dock-macos',
    file: 'floating-dock-macos.html',
    name: 'Dock Studio Matte',
    description: 'Translucent pill navigation dock pinned cleanly over a deep midnight gradient canvas.',
    categories: ['creative', 'dark', 'designer', 'bento'],
    navStyle: 'centered',
    layoutType: 'dock',
    palette: ['#0f172a', '#38bdf8', '#f43f5e', '#f8fafc'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Dock Studio Matte',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&display=swap',
        arch: 'floating-dock',
        theme: {
          bg: '#0f172a',
          surface: '#1e293b',
          primary: '#38bdf8',
          secondary: '#f43f5e',
          text: '#f8fafc',
          muted: '#94a3b8',
          line: 'rgba(148,163,184,0.2)',
          radius: 18,
          headingFont: "'Plus Jakarta Sans', sans-serif",
          btnText: '#0f172a'
        },
        extraCss: `
          body { background-image: radial-gradient(circle at 20% 20%, rgba(56,189,248,0.16), transparent 40%), radial-gradient(circle at 80% 80%, rgba(244,63,94,0.14), transparent 40%); }
        `
      })
  }
];
