import { composeTemplateHtml } from './archetype-composer.mjs';

export const TEMPLATES_DEV_RETRO = [
  {
    id: 'terminal-shell-os',
    file: 'terminal-shell-os.html',
    name: 'Terminal Bash OS',
    description: 'Interactive Linux shell window hero with emerald TTY prompt and syntax monospace chrome.',
    categories: ['developer', 'dark'],
    navStyle: 'fixed-solid',
    layoutType: 'terminal',
    palette: ['#070b09', '#10b981', '#22d3ee', '#ecfdf5'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Terminal Bash OS',
        fontsHref: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&display=swap',
        arch: 'terminal-cli',
        theme: {
          bg: '#070b09',
          surface: '#0d1511',
          primary: '#10b981',
          secondary: '#22d3ee',
          text: '#ecfdf5',
          muted: '#6ee7b7',
          line: 'rgba(16,185,129,0.28)',
          radius: 10,
          headingFont: "'JetBrains Mono', monospace",
          bodyFont: "'JetBrains Mono', monospace",
          monoFont: "'JetBrains Mono', monospace",
          btnText: '#052e16'
        },
        techStyle: 'terminal',
        techColorMode: 'brand'
      })
  },
  {
    id: 'retro-mac-desktop',
    file: 'retro-mac-desktop.html',
    name: 'Retro Mac System 7',
    description: '1994 Macintosh window chrome on pixel stipple desktop with bold 1-bit shadow cards.',
    categories: ['developer', 'creative', 'light', 'brutalist'],
    navStyle: 'fixed-solid',
    layoutType: 'retro-os',
    palette: ['#d1d5db', '#1d4ed8', '#111827', '#111827'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Retro Mac System 7',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Silkscreen:wght@400;700&family=Space+Mono:wght@400;700&display=swap',
        arch: 'retro-os-window',
        theme: {
          bg: '#d1d5db',
          surface: '#f3f4f6',
          primary: '#1d4ed8',
          secondary: '#111827',
          text: '#111827',
          muted: '#374151',
          line: '#111827',
          radius: 0,
          headingFont: "'Silkscreen', monospace",
          bodyFont: "'Space Mono', monospace",
          monoFont: "'Silkscreen', monospace",
          btnText: '#ffffff'
        },
        extraCss: `
          body {
            background-image: radial-gradient(#6b7280 1px, transparent 1px);
            background-size: 4px 4px;
          }
          .kpb-project-card, .kpb-stat-item, .kpb-service-card { box-shadow: 4px 4px 0 #111827; border: 2px solid #111827; }
        `,
        techStyle: 'brutalist'
      })
  },
  {
    id: 'vscode-ide-folio',
    file: 'vscode-ide-folio.html',
    name: 'IDE Code Workspace',
    description: 'Editor tab bar navigation, numbered code gutter, and dark-plus syntax accent colors.',
    categories: ['developer', 'dark'],
    navStyle: 'fixed-solid',
    layoutType: 'ide',
    palette: ['#1e1e1e', '#569cd6', '#4ec9b0', '#d4d4d4'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'IDE Code Workspace',
        fontsHref: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&family=Inter:wght@400;600&display=swap',
        arch: 'ide-workspace',
        theme: {
          bg: '#1e1e1e',
          surface: '#252526',
          primary: '#569cd6',
          secondary: '#4ec9b0',
          text: '#d4d4d4',
          muted: '#9ca3af',
          line: '#3c3c3c',
          radius: 8,
          headingFont: "'IBM Plex Mono', monospace",
          monoFont: "'IBM Plex Mono', monospace",
          btnText: '#ffffff'
        },
        techStyle: 'terminal'
      })
  },
  {
    id: 'github-pulse-dev',
    file: 'github-pulse-dev.html',
    name: 'GitHub Commit Graph',
    description: 'Repository dark theme with live green contribution blocks header and developer cards.',
    categories: ['developer', 'dark', 'minimal'],
    navStyle: 'fixed-solid',
    layoutType: 'developer',
    palette: ['#0d1117', '#2ea043', '#58a6ff', '#e6edf3'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'GitHub Commit Graph',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=JetBrains+Mono:wght@500;700&display=swap',
        arch: 'bento-grid',
        theme: {
          bg: '#0d1117',
          surface: '#161b22',
          primary: '#2ea043',
          secondary: '#58a6ff',
          text: '#e6edf3',
          muted: '#8b949e',
          line: '#30363d',
          radius: 12,
          headingFont: "'Inter', sans-serif",
          monoFont: "'JetBrains Mono', monospace",
          btnText: '#ffffff'
        },
        heroExtraHtml: `
          <div style="display:flex;gap:4px;margin-bottom:1rem;flex-wrap:wrap;" aria-hidden="true">
            <span style="width:12px;height:12px;border-radius:2px;background:#161b22;border:1px solid #30363d;"></span>
            <span style="width:12px;height:12px;border-radius:2px;background:#0e4429;"></span>
            <span style="width:12px;height:12px;border-radius:2px;background:#006d32;"></span>
            <span style="width:12px;height:12px;border-radius:2px;background:#26a641;"></span>
            <span style="width:12px;height:12px;border-radius:2px;background:#39d353;"></span>
            <span style="width:12px;height:12px;border-radius:2px;background:#26a641;"></span>
            <span style="width:12px;height:12px;border-radius:2px;background:#39d353;"></span>
          </div>
        `
      })
  },
  {
    id: 'cyberpunk-hud',
    file: 'cyberpunk-hud.html',
    name: 'Cyberpunk 2099 HUD',
    description: 'High-voltage yellow and cyan netrunner HUD frames with sharp clipped edges.',
    categories: ['developer', 'brutalist', 'dark', 'creative'],
    navStyle: 'fixed-solid',
    layoutType: 'terminal',
    palette: ['#0a0b10', '#facc15', '#06b6d4', '#f8fafc'],
    featured: true,
    build: () =>
      composeTemplateHtml({
        title: 'Cyberpunk 2099 HUD',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=Share+Tech+Mono&display=swap',
        arch: 'terminal-cli',
        theme: {
          bg: '#0a0b10',
          surface: '#14161f',
          primary: '#facc15',
          secondary: '#06b6d4',
          text: '#f8fafc',
          muted: '#94a3b8',
          line: '#facc15',
          radius: 0,
          headingFont: "'Chakra Petch', sans-serif",
          bodyFont: "'Chakra Petch', sans-serif",
          monoFont: "'Share Tech Mono', monospace",
          btnText: '#0a0b10'
        },
        techStyle: 'brutalist'
      })
  },
  {
    id: 'crt-amber-retro',
    file: 'crt-amber-retro.html',
    name: 'Amber CRT Monitor',
    description: 'Warm monochrome phosphor-amber terminal window with scanline CRT vibe.',
    categories: ['developer', 'dark', 'minimal'],
    navStyle: 'fixed-solid',
    layoutType: 'terminal',
    palette: ['#120d05', '#ffb000', '#ff7b00', '#ffd27d'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Amber CRT Monitor',
        fontsHref: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&display=swap',
        arch: 'retro-os-window',
        theme: {
          bg: '#120d05',
          surface: '#1b1409',
          primary: '#ffb000',
          secondary: '#ff7b00',
          text: '#ffd27d',
          muted: '#b58328',
          line: 'rgba(255,176,0,0.4)',
          radius: 0,
          headingFont: "'IBM Plex Mono', monospace",
          bodyFont: "'IBM Plex Mono', monospace",
          monoFont: "'IBM Plex Mono', monospace",
          btnText: '#120d05'
        },
        extraCss: `
          body { background-image: repeating-linear-gradient(0deg, rgba(255,176,0,0.04) 0px, rgba(255,176,0,0.04) 1px, transparent 1px, transparent 3px); }
        `,
        techStyle: 'terminal',
        techColorMode: 'accent'
      })
  },
  {
    id: 'api-docs-engineer',
    file: 'api-docs-engineer.html',
    name: 'Docs API Reference',
    description: 'Clean Stripe-inspired technical documentation sidebar with crisp slate & violet ink.',
    categories: ['developer', 'light', 'minimal'],
    navStyle: 'side',
    layoutType: 'sidebar',
    palette: ['#f8fafc', '#635bff', '#0ea5e9', '#0a2540'],
    featured: false,
    build: () =>
      composeTemplateHtml({
        title: 'Docs API Reference',
        fontsHref: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=JetBrains+Mono:wght@500&display=swap',
        arch: 'sidebar-split',
        theme: {
          bg: '#f8fafc',
          surface: '#ffffff',
          primary: '#635bff',
          secondary: '#0ea5e9',
          text: '#0a2540',
          muted: '#425466',
          line: '#e2e8f0',
          radius: 10,
          headingFont: "'Inter', sans-serif",
          monoFont: "'JetBrains Mono', monospace",
          btnText: '#ffffff'
        },
        techStyle: 'pills'
      })
  }
];
