import { composeTemplateHtml } from './archetype-composer.mjs';

export const TEMPLATES_SEASONAL_THEMES = [
  {
    id: 'monsoon-neon-slate',
    file: 'monsoon-neon-slate.html',
    name: 'Monsoon Neon Slate',
    description: 'Deep sapphire-storm telemetry surface accented with rain-soaked cyan and electric teal contrast.',
    metaDesc: 'Deep sapphire slate dashboard portfolio built with WCAG-verified contrast and glass metrics.',
    categories: ['developer', 'dark', 'bento'],
    niche: 'cloud-architect',
    arch: 'dashboard-widgets',
    motion: 'subtle',
    complexity: 'balanced',
    navStyle: 'fixed-transparent',
    layoutType: 'dashboard-widgets',
    palette: ['#08111e', '#38bdf8', '#2dd4bf', '#f1f5f9'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Monsoon Neon Slate',
        metaDesc: 'Monsoon sapphire dark-mode developer dashboard template with accessible typography and live metrics.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;800&family=JetBrains+Mono:wght@500;700&display=swap',
        arch: 'dashboard-widgets',
        theme: {
          bg: '#08111e',
          surface: '#101d31',
          primary: '#38bdf8',
          secondary: '#2dd4bf',
          text: '#f1f5f9',
          muted: '#94a3b8',
          line: 'rgba(56,189,248,0.26)',
          headingFont: "'Plus Jakarta Sans', sans-serif",
          btnText: '#082f49'
        },
        heroBadge: 'Atmospheric Cloud Studio',
        heroHeadline: 'Resilient systems forged for high-throughput teams.',
        heroSub: 'Clean instrumentation, predictable deployment pipelines, and crisp front-end craftsmanship.',
        extraCss: `
          body { background-image: radial-gradient(circle at 18% 15%, rgba(56,189,248,0.18), transparent 44%); }
        `
      })
  },
  {
    id: 'terracotta-clay-press',
    file: 'terracotta-clay-press.html',
    name: 'Terracotta Clay Press',
    description: 'Sunbaked Mediterranean paper spread with burnt sienna headings and emerald serif detail.',
    metaDesc: 'Warm terracotta editorial broadsheet portfolio crafted for brand strategists and designers.',
    categories: ['editorial', 'light', 'portrait'],
    niche: 'brand-director',
    arch: 'magazine-spreads',
    motion: 'subtle',
    complexity: 'balanced',
    navStyle: 'fixed-solid',
    layoutType: 'magazine-spreads',
    palette: ['#f8f1e9', '#b93815', '#0f766e', '#1c1917'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Terracotta Clay Press',
        metaDesc: 'Warm earthy terracotta and espresso editorial magazine portfolio.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&family=Inter:wght@400;600;700&display=swap',
        arch: 'magazine-spreads',
        theme: {
          bg: '#f8f1e9',
          surface: '#fffcf8',
          primary: '#b93815',
          secondary: '#0f766e',
          text: '#1c1917',
          muted: '#57534e',
          line: 'rgba(28,25,23,0.16)',
          radius: 10,
          headingFont: "'Fraunces', serif",
          btnText: '#ffffff'
        },
        heroBadge: 'Warm Brand Atelier',
        heroHeadline: 'Tactile identity, editorial rhythm & timeless craft.',
        heroSub: 'Partnering with hospitality, consumer lifestyle, and cultural makers on bespoke digital flagships.',
        extraCss: `
          .spread-portrait { border-radius: 14px; border: 2px solid rgba(185,56,21,0.28); }
        `
      })
  },
  {
    id: 'matcha-ivory-paper',
    file: 'matcha-ivory-paper.html',
    name: 'Matcha Ivory Paper',
    description: 'Botanical studio aesthetic blending serene matcha greens, ochre rules, and pinned split cards.',
    metaDesc: 'Organic botanical split-scroll portfolio in ivory paper and deep forest matcha.',
    categories: ['minimal', 'light', 'editorial', 'portrait'],
    niche: 'sustainable-design',
    arch: 'split-scroll-pin',
    motion: 'none',
    complexity: 'compact',
    navStyle: 'minimal',
    layoutType: 'split-scroll-pin',
    palette: ['#f2f5ee', '#2f6b3c', '#a16207', '#142217'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Matcha Ivory Paper',
        metaDesc: 'Calm minimalist split-scroll portfolio plated on botanical ivory paper with deep forest green ink.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Inter:wght@400;600&display=swap',
        arch: 'split-scroll-pin',
        theme: {
          bg: '#f2f5ee',
          surface: '#ffffff',
          primary: '#2f6b3c',
          secondary: '#a16207',
          text: '#142217',
          muted: '#4d5c50',
          line: 'rgba(20,34,23,0.16)',
          radius: 14,
          headingFont: "'Cormorant Garamond', serif",
          btnText: '#ffffff'
        },
        heroBadge: 'Botanical Product Craft',
        heroHeadline: 'Intentional software built with quiet permanence.',
        heroSub: 'Accessible interfaces, carbon-light architecture, and enduring design systems.',
        extraCss: `
          .split-pin-card { background: #fbfdf9; }
        `
      })
  },
  {
    id: 'midnight-copper-folio',
    file: 'midnight-copper-folio.html',
    name: 'Midnight Copper Folio',
    description: 'Obsidian dark charcoal stage layered with brushed copper amber deck accents.',
    metaDesc: 'Obsidian and brushed copper stacked-card portfolio with high-contrast amber buttons.',
    categories: ['dark', 'creative', 'agency'],
    niche: 'luxury-studio',
    arch: 'card-stack',
    motion: 'subtle',
    complexity: 'balanced',
    navStyle: 'fixed-transparent',
    layoutType: 'card-stack',
    palette: ['#0d0a09', '#f59e0b', '#fb7185', '#fafaf9'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Midnight Copper Folio',
        metaDesc: 'Luxury studio stacked-deck portfolio featuring warm copper accents over obsidian surface tones.',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Inter:wght@400;600;700&display=swap',
        arch: 'card-stack',
        theme: {
          bg: '#0d0a09',
          surface: '#191412',
          primary: '#f59e0b',
          secondary: '#fb7185',
          text: '#fafaf9',
          muted: '#a8a29e',
          line: 'rgba(245,158,11,0.28)',
          radius: 14,
          headingFont: "'Instrument Serif', serif",
          btnText: '#1c1917'
        },
        heroBadge: 'Founding Partner & Creative',
        heroHeadline: 'Crafted digital experiences in obsidian & brass.',
        heroSub: 'High-craft design direction, flagship web applications, and bespoke commerce systems.',
        extraCss: `
          .card-deck-wrap::after { background: #261b14; }
        `
      })
  }
];
