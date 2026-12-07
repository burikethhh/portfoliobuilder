import { composeTemplateHtml } from './archetype-composer.mjs';

export const TEMPLATES_MINIMAL = [
  {
    id: 'zen-whitespace',
    file: 'zen-whitespace.html',
    name: 'Zen Whitespace',
    description: 'Japanese Ma-inspired single-column spine with circular portrait and zero visual noise.',
    categories: ['minimal', 'light', 'portrait', 'editorial'],
    navStyle: 'minimal',
    layoutType: 'minimal',
    palette: ['#fafaf8', '#18181b', '#71717a', '#18181b'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Zen Whitespace',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&family=Newsreader:ital,wght@0,400;1,400&display=swap',
        arch: 'zen-spine',
        theme: {
          bg: '#fafaf8',
          surface: '#f4f3ef',
          primary: '#18181b',
          secondary: '#71717a',
          text: '#18181b',
          muted: '#52525b',
          line: 'rgba(24,24,27,0.12)',
          radius: 8,
          headingFont: "'Newsreader', serif",
          btnText: '#fafaf8'
        },
        techStyle: 'minimal',
        techColorMode: 'mono'
      })
  },
  {
    id: 'dieter-braun',
    file: 'dieter-braun.html',
    name: 'Dieter Rams Lab',
    description: 'Industrial design grid with matte anodized grey panels and signal-orange dials.',
    categories: ['minimal', 'light', 'designer', 'bento'],
    navStyle: 'fixed-solid',
    layoutType: 'minimal',
    palette: ['#e5e7eb', '#ea580c', '#1f2937', '#111827'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Dieter Rams Lab',
        fontsHref: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=IBM+Plex+Mono:wght@400;600&display=swap',
        arch: 'bento-grid',
        theme: {
          bg: '#e5e7eb',
          surface: '#f3f4f6',
          primary: '#ea580c',
          secondary: '#374151',
          text: '#111827',
          muted: '#4b5563',
          line: 'rgba(17,24,39,0.16)',
          radius: 6,
          headingFont: "'DM Sans', sans-serif",
          bodyFont: "'DM Sans', sans-serif",
          monoFont: "'IBM Plex Mono', monospace",
          btnText: '#ffffff'
        },
        extraCss: `
          .bento-tile, .kpb-project-card, .kpb-service-card { box-shadow: inset 0 1px 0 #ffffff, 0 2px 6px rgba(0,0,0,0.06); }
        `
      })
  },
  {
    id: 'kengo-timber',
    file: 'kengo-timber.html',
    name: 'Kengo Stone & Cedar',
    description: 'Warm limestone & charcoal editorial sidebar crafted for architects and industrial leads.',
    categories: ['minimal', 'light', 'editorial', 'portrait'],
    navStyle: 'side',
    layoutType: 'sidebar',
    palette: ['#f4efe8', '#92400e', '#44403c', '#1c1917'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Kengo Stone & Cedar',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Fraunces:wght@500;700&family=Inter:wght@400;500;600&display=swap',
        arch: 'sidebar-split',
        theme: {
          bg: '#f4efe8',
          surface: '#ece4d8',
          primary: '#92400e',
          secondary: '#44403c',
          text: '#1c1917',
          muted: '#57534e',
          line: 'rgba(28,25,23,0.14)',
          radius: 10,
          headingFont: "'Fraunces', serif",
          btnText: '#ffffff'
        },
        techStyle: 'minimal',
        techColorMode: 'accent'
      })
  },
  {
    id: 'mono-index-cv',
    file: 'mono-index-cv.html',
    name: 'Read.cv Index Spine',
    description: 'Ultra-crisp single-column resume index for staff engineers and researchers.',
    categories: ['minimal', 'dark', 'developer'],
    navStyle: 'minimal',
    layoutType: 'minimal',
    palette: ['#0f1014', '#e4e4e7', '#6366f1', '#fafafa'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Read.cv Index Spine',
        fontsHref: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=Inter:wght@400;500;600;700&display=swap',
        arch: 'zen-spine',
        theme: {
          bg: '#0f1014',
          surface: '#17181f',
          primary: '#e4e4e7',
          secondary: '#818cf8',
          text: '#fafafa',
          muted: '#a1a1aa',
          line: 'rgba(255,255,255,0.1)',
          radius: 10,
          headingFont: "'Inter', sans-serif",
          monoFont: "'IBM Plex Mono', monospace",
          btnText: '#0f1014'
        },
        techStyle: 'pills',
        techColorMode: 'mono'
      })
  },
  {
    id: 'obsidian-quiet',
    file: 'obsidian-quiet.html',
    name: 'Obsidian Quiet Glass',
    description: 'Deep matte obsidian canvas with floating dock nav and silver hairline framing.',
    categories: ['minimal', 'dark', 'designer', 'portrait'],
    navStyle: 'centered',
    layoutType: 'minimal',
    palette: ['#09090b', '#d4d4d8', '#71717a', '#fafafa'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Obsidian Quiet Glass',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700&display=swap',
        arch: 'floating-dock',
        theme: {
          bg: '#09090b',
          surface: '#121216',
          primary: '#d4d4d8',
          secondary: '#71717a',
          text: '#fafafa',
          muted: '#a1a1aa',
          line: 'rgba(255,255,255,0.11)',
          radius: 14,
          headingFont: "'Plus Jakarta Sans', sans-serif",
          btnText: '#09090b'
        },
        techStyle: 'minimal',
        techColorMode: 'mono'
      })
  }
];
