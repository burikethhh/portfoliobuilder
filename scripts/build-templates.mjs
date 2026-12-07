import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildAlaraSidebar,
  buildEgnisEditorial,
  buildSwissMonolith,
  buildLuneJournal
} from './templates/set-editorial.mjs';
import {
  buildBentoFolio,
  buildNightframeDev,
  buildNordicAir,
  buildWarmAtelier
} from './templates/set-modern.mjs';
import {
  buildMariqAgency,
  buildCollagistArt,
  buildBrutalistRaw,
  buildTokyoKinetic
} from './templates/set-bold.mjs';
import { TEMPLATES_3D } from './templates/set-3d.mjs';
import { TEMPLATES_MINIMAL } from './templates/set-minimal.mjs';
import { TEMPLATES_BRUTALIST } from './templates/set-brutalist.mjs';
import { TEMPLATES_EDITORIAL_PLUS } from './templates/set-editorial-plus.mjs';
import { TEMPLATES_DEV_RETRO } from './templates/set-dev-retro.mjs';
import { TEMPLATES_BENTO_AGENCY } from './templates/set-bento-agency.mjs';
import { TEMPLATES_CREATIVE } from './templates/set-creative.mjs';
import { TEMPLATES_NICHE } from './templates/set-niche.mjs';
import { TEMPLATES_MOTION } from './templates/set-motion.mjs';
import { TEMPLATES_SEASONAL_THEMES } from './templates/set-seasonal-themes.mjs';
import { buildScratchCanvas } from './templates/scratch-canvas.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const TEMPLATES_DIR = path.join(ROOT_DIR, 'templates');

fs.mkdirSync(TEMPLATES_DIR, { recursive: true });
for (const existing of fs.readdirSync(TEMPLATES_DIR)) {
  if (existing.endsWith('.html')) {
    fs.unlinkSync(path.join(TEMPLATES_DIR, existing));
  }
}

const CORE_TWELVE = [
  {
    id: 'alara-sidebar',
    file: 'alara-sidebar.html',
    layoutType: 'sidebar',
    name: 'Alara Sidebar',
    description: 'Sticky left portrait & identity rail paired with a scrollable case-study feed.',
    categories: ['dark', 'portrait', 'designer', 'developer'],
    navStyle: 'side',
    palette: ['#0c0e14', '#818cf8', '#22d3ee', '#f3f4f8'],
    featured: true,
    build: buildAlaraSidebar
  },
  {
    id: 'egnis-editorial',
    file: 'egnis-editorial.html',
    layoutType: 'editorial-portrait',
    name: 'Egnis Editorial',
    description: 'Full-frame 3:4 portrait showcase, kinetic marquee, and luxury champagne accents.',
    categories: ['dark', 'portrait', 'editorial'],
    navStyle: 'fixed-transparent',
    palette: ['#08080a', '#e5cca0', '#b89860', '#f5f2eb'],
    featured: true,
    build: buildEgnisEditorial
  },
  {
    id: 'swiss-monolith',
    file: 'swiss-monolith.html',
    layoutType: 'swiss',
    name: 'Swiss Monolith',
    description: 'Archival alabaster Swiss grid with Instrument Serif and framed portrait plate.',
    categories: ['light', 'editorial', 'minimal', 'portrait'],
    navStyle: 'fixed-solid',
    palette: ['#f6f3ec', '#c2410c', '#181715', '#181715'],
    featured: true,
    build: buildSwissMonolith
  },
  {
    id: 'lune-journal',
    file: 'lune-journal.html',
    layoutType: 'monograph',
    name: 'Lune Journal',
    description: 'Quiet monochrome monograph built for product leaders and deep-dive writers.',
    categories: ['dark', 'minimal', 'editorial', 'designer'],
    navStyle: 'minimal',
    palette: ['#0c0c0e', '#e4e4e7', '#a1a1aa', '#fafafa'],
    featured: false,
    build: buildLuneJournal
  },
  {
    id: 'bento-folio',
    file: 'bento-folio.html',
    layoutType: 'bento',
    name: 'Bento Folio',
    description: '12-column asymmetric Bento grid with portrait card and glass case-study tiles.',
    categories: ['dark', 'bento', 'designer', 'portrait'],
    navStyle: 'fixed-transparent',
    palette: ['#0b0d14', '#38bdf8', '#a855f7', '#f8fafc'],
    featured: true,
    build: buildBentoFolio
  },
  {
    id: 'nightframe-dev',
    file: 'nightframe-dev.html',
    layoutType: 'developer',
    name: 'Nightframe Dev',
    description: 'Blueprint grid engineer showcase with floating pill nav, portrait badge & stack.',
    categories: ['dark', 'developer', 'minimal'],
    navStyle: 'centered',
    palette: ['#07090e', '#3b82f6', '#10b981', '#f1f5f9'],
    featured: true,
    build: buildNightframeDev
  },
  {
    id: 'nordic-air',
    file: 'nordic-air.html',
    layoutType: 'glass-light',
    name: 'Nordic Air',
    description: 'Sunlit frosted-glass product designer layout with calm Apple-grade spacing.',
    categories: ['light', 'designer', 'minimal', 'portrait'],
    navStyle: 'centered',
    palette: ['#f3f6fb', '#2563eb', '#0ea5e9', '#0f172a'],
    featured: true,
    build: buildNordicAir
  },
  {
    id: 'warm-atelier',
    file: 'warm-atelier.html',
    layoutType: 'arch-portrait',
    name: 'Warm Atelier',
    description: 'Sand & espresso editorial featuring an arched portrait frame and serif titles.',
    categories: ['light', 'portrait', 'editorial', 'designer'],
    navStyle: 'fixed-solid',
    palette: ['#f5efe6', '#b45309', '#0f766e', '#1f1916'],
    featured: true,
    build: buildWarmAtelier
  },
  {
    id: 'mariq-agency',
    file: 'mariq-agency.html',
    layoutType: 'agency',
    name: 'Mariq Agency',
    description: 'High-conversion founder & studio showcase with service packages and client proof.',
    categories: ['dark', 'agency', 'designer'],
    navStyle: 'fixed-transparent',
    palette: ['#0d0c14', '#6366f1', '#bef264', '#fffffe'],
    featured: true,
    build: buildMariqAgency
  },
  {
    id: 'collagist-art',
    file: 'collagist-art.html',
    layoutType: 'gallery',
    name: 'Collagist Art',
    description: 'Expressive art director gallery on crisp off-white with vermilion accents.',
    categories: ['light', 'portrait', 'designer', 'editorial', 'creative'],
    navStyle: 'fixed-solid',
    palette: ['#fafaf9', '#e11d48', '#18181b', '#18181b'],
    featured: false,
    build: buildCollagistArt
  },
  {
    id: 'brutalist-raw',
    file: 'brutalist-raw.html',
    layoutType: 'brutalist',
    name: 'Brutalist Raw',
    description: 'Neo-brutalist bone & black layout with 3px hard shadows and bold blocks.',
    categories: ['light', 'brutalist', 'agency', 'developer'],
    navStyle: 'fixed-solid',
    palette: ['#f8f7f2', '#facc15', '#fb7185', '#111111'],
    featured: false,
    build: buildBrutalistRaw
  },
  {
    id: 'tokyo-kinetic',
    file: 'tokyo-kinetic.html',
    layoutType: 'kinetic',
    name: 'Tokyo Kinetic',
    description: 'Pitch-black & vermilion creative director portfolio with indexed sections.',
    categories: ['dark', 'portrait', 'agency', 'editorial', 'creative'],
    navStyle: 'fixed-solid',
    palette: ['#070707', '#ff3b30', '#ffffff', '#f3f3f4'],
    featured: true,
    build: buildTokyoKinetic
  }
];

const PREMIUM_TEMPLATES = [
  ...CORE_TWELVE,
  ...TEMPLATES_3D,
  ...TEMPLATES_MINIMAL,
  ...TEMPLATES_BRUTALIST,
  ...TEMPLATES_EDITORIAL_PLUS,
  ...TEMPLATES_DEV_RETRO,
  ...TEMPLATES_BENTO_AGENCY,
  ...TEMPLATES_CREATIVE,
  ...TEMPLATES_NICHE,
  ...TEMPLATES_MOTION,
  ...TEMPLATES_SEASONAL_THEMES
].map((tpl) => ({
  id: tpl.id,
  file: tpl.file,
  folder: 'templates',
  source: 'curated',
  layoutType: tpl.layoutType,
  arch: tpl.arch || tpl.layoutType || 'custom',
  niche: tpl.niche || null,
  motion: tpl.motion || (tpl.categories?.includes('3d') || tpl.categories?.includes('motion') ? 'rich' : 'subtle'),
  complexity: tpl.complexity || 'balanced',
  name: tpl.name,
  description: tpl.description,
  categories: tpl.categories,
  navStyle: tpl.navStyle,
  tier: 'free',
  pricePHP: 0,
  palette: tpl.palette,
  featured: Boolean(tpl.featured),
  build: tpl.build
}));

function ensureSkipLink(html) {
  if (!html || html.includes('class="kpb-skip-link"')) return html;
  return html.replace(/<body([^>]*)>/i, '<body$1>\n  <a href="#hero" class="kpb-skip-link">Skip to content</a>');
}

for (const tpl of PREMIUM_TEMPLATES) {
  fs.writeFileSync(path.join(TEMPLATES_DIR, tpl.file), ensureSkipLink(tpl.build()), 'utf8');
}

const DIY_CANVAS = {
  id: 'scratch-canvas',
  file: 'scratch-canvas.html',
  folder: 'templates',
  source: 'diy-engine',
  layoutType: '3d-stage',
  name: 'Build Your Own (DIY Canvas)',
  description: 'Modular blank Builder Engine canvas with live 3D tilt, grid patterns, tech stack & custom CSS.',
  categories: ['diy', '3d', 'minimal'],
  navStyle: 'fixed-transparent',
  tier: 'free',
  isDiy: true,
  pricePHP: 0,
  palette: ['#0b0e14', '#06b6d4', '#8b5cf6', '#f8fafc'],
  featured: true
};

fs.writeFileSync(path.join(TEMPLATES_DIR, DIY_CANVAS.file), ensureSkipLink(buildScratchCanvas()), 'utf8');

const catalog = {
  version: '6.0.0',
  total: PREMIUM_TEMPLATES.length,
  diyCanvas: DIY_CANVAS,
  templates: PREMIUM_TEMPLATES.map(({ build, ...meta }) => meta)
};

fs.writeFileSync(
  path.join(ROOT_DIR, 'template-list.json'),
  JSON.stringify(catalog, null, 2) + '\n',
  'utf8'
);

console.log(
  `Built ${PREMIUM_TEMPLATES.length} unique free templates + 1 DIY Scratch Canvas and updated template-list.json.`
);
