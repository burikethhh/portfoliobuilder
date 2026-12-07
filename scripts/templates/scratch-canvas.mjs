import { composeTemplateHtml } from './archetype-composer.mjs';

export function buildScratchCanvas() {
  return composeTemplateHtml({
    title: 'DIY Scratch Engine Canvas',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&family=JetBrains+Mono:wght@500;700&display=swap',
    arch: '3d-stage',
    theme: {
      bg: '#0b0e14',
      surface: '#141926',
      primary: '#06b6d4',
      secondary: '#8b5cf6',
      text: '#f8fafc',
      muted: '#94a3b8',
      line: 'rgba(148,163,184,0.2)',
      radius: 16,
      headingFont: "'Plus Jakarta Sans', sans-serif",
      bodyFont: "'Inter', sans-serif",
      btnText: '#ffffff'
    },
    heroBadge: 'DIY Builder Canvas · Customize Every Pixel',
    heroHeadline: 'Your custom-engineered portfolio, built your way.',
    heroSub: 'Use the Builder Engine to switch Hero layouts, 3D card tilt, typography, CSS grid patterns, Tech Stack badges, and custom CSS.',
    cta1: 'View My Work',
    cta2: 'Start a Project',
    techStyle: 'cards3d',
    techColorMode: 'brand'
  });
}
