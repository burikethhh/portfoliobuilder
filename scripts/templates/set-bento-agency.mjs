import { composeTemplateHtml } from './archetype-composer.mjs';

export const TEMPLATES_BENTO_AGENCY = [
  {
    id: 'bento-pastel-clay',
    file: 'bento-pastel-clay.html',
    name: 'Lavender Pastel Bento',
    description: 'Soft lavender & mint SaaS bento cards with airy whitespace and crisp dark ink.',
    categories: ['bento', 'light', 'designer', 'portrait'],
    navStyle: 'centered',
    layoutType: 'bento',
    palette: ['#f5f3ff', '#7c3aed', '#0d9488', '#1e1b4b'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Lavender Pastel Bento',
        fontsHref: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap',
        arch: 'bento-grid',
        theme: {
          bg: '#f5f3ff',
          surface: '#ffffff',
          primary: '#7c3aed',
          secondary: '#0d9488',
          text: '#1e1b4b',
          muted: '#4c4675',
          line: 'rgba(124,58,237,0.16)',
          radius: 22,
          headingFont: "'Plus Jakarta Sans', sans-serif",
          btnText: '#ffffff'
        },
        techStyle: 'pills'
      })
  },
  {
    id: 'aurora-mesh-saas',
    file: 'aurora-mesh-saas.html',
    name: 'Aurora Glass Agency',
    description: 'Northern-lights gradient canvas with frosted dark glass bento widgets and teal highlights.',
    categories: ['bento', 'agency', 'dark', 'designer'],
    navStyle: 'centered',
    layoutType: 'bento',
    palette: ['#070b14', '#2dd4bf', '#a855f7', '#f8fafc'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Aurora Glass Agency',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Space+Grotesk:wght@700&display=swap',
        arch: 'bento-grid',
        theme: {
          bg: '#070b14',
          surface: 'rgba(17,24,39,0.72)',
          primary: '#2dd4bf',
          secondary: '#a855f7',
          text: '#f8fafc',
          muted: '#94a3b8',
          line: 'rgba(45,212,191,0.22)',
          radius: 20,
          headingFont: "'Space Grotesk', sans-serif",
          btnText: '#042f2e'
        },
        extraCss: `
          body {
            background-image:
              radial-gradient(circle at 12% 18%, rgba(45,212,191,0.24), transparent 40%),
              radial-gradient(circle at 86% 14%, rgba(168,85,247,0.26), transparent 44%);
          }
          .bento-tile, .kpb-project-card { backdrop-filter: blur(18px); }
        `
      })
  },
  {
    id: 'split-duotone-studio',
    file: 'split-duotone-studio.html',
    name: 'Duotone Emerald Split',
    description: 'Bold 45/55 split screen pairing deep forest emerald portrait rail with ivory showcase.',
    categories: ['agency', 'light', 'portrait', 'designer'],
    navStyle: 'fixed-solid',
    layoutType: 'duotone',
    palette: ['#fafaf7', '#065f46', '#d97706', '#111827'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Duotone Emerald Split',
        fontsHref: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600&family=Fraunces:wght@600;700&display=swap',
        arch: 'duotone-split',
        theme: {
          bg: '#fafaf7',
          surface: '#ffffff',
          primary: '#065f46',
          secondary: '#d97706',
          text: '#111827',
          muted: '#4b5563',
          line: 'rgba(6,95,70,0.2)',
          radius: 14,
          headingFont: "'Fraunces', serif",
          btnText: '#ffffff'
        }
      })
  }
];
