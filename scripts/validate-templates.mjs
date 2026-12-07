import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

function parseHexRgb(hex) {
  let c = String(hex || '').replace('#', '').trim();
  if (c.length === 3) {
    c = c
      .split('')
      .map((x) => x + x)
      .join('');
  }
  if (!/^[0-9a-fA-F]{6}$/.test(c)) return null;
  return [
    parseInt(c.slice(0, 2), 16),
    parseInt(c.slice(2, 4), 16),
    parseInt(c.slice(4, 6), 16)
  ];
}

function relLuminance(rgb) {
  const [r, g, b] = rgb.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hex1, hex2) {
  const a = parseHexRgb(hex1);
  const b = parseHexRgb(hex2);
  if (!a || !b) return 21;
  const l1 = relLuminance(a);
  const l2 = relLuminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const rawList = fs.readFileSync(path.join(ROOT_DIR, 'template-list.json'), 'utf8');
const errors = [];

if (rawList.charCodeAt(0) === 0xfeff) {
  errors.push('template-list.json must not have a UTF-8 BOM');
}

const catalog = JSON.parse(rawList);
const items = catalog.templates || [];
const diyCanvas = catalog.diyCanvas;

if (items.length < 76) {
  errors.push(`Expected at least 76 premium templates, found ${items.length}`);
}

for (const item of items) {
  if (item.tier !== 'free') {
    errors.push(`${item.id}: expected tier="free", got "${item.tier}"`);
  }
  if ((item.pricePHP ?? 0) !== 0) {
    errors.push(`${item.id}: expected pricePHP=0, got ${item.pricePHP}`);
  }
  if (Array.isArray(item.palette) && item.palette.length >= 4) {
    const cr = contrastRatio(item.palette[0], item.palette[3]);
    if (cr < 4.5) {
      errors.push(
        `${item.id}: WCAG text/background contrast ${cr.toFixed(2)}:1 is below 4.5:1 (${item.palette[0]} vs ${item.palette[3]})`
      );
    }
  }
}

if (
  !diyCanvas ||
  diyCanvas.id !== 'scratch-canvas' ||
  diyCanvas.tier !== 'free' ||
  (diyCanvas.pricePHP ?? 0) !== 0
) {
  errors.push(
    'Missing or invalid diyCanvas metadata (expected scratch-canvas, tier="free", pricePHP=0)'
  );
}

// Enforce archetype spread cap (<= 12% of catalog)
const archCounts = new Map();
for (const item of items) {
  const key = item.arch || item.layoutType || 'custom';
  archCounts.set(key, (archCounts.get(key) || 0) + 1);
}
const maxArchAllowed = Math.max(2, Math.ceil(items.length * 0.12));
for (const [archName, count] of archCounts.entries()) {
  if (count > maxArchAllowed) {
    errors.push(
      `Archetype "${archName}" has ${count} templates (${((count / items.length) * 100).toFixed(1)}%), exceeding 12% cap (${maxArchAllowed})`
    );
  }
}

const allEntries = [...items, ...(diyCanvas ? [diyCanvas] : [])];
const diskFiles = new Set(
  fs.readdirSync(path.join(ROOT_DIR, 'templates')).filter((f) => f.endsWith('.html'))
);

const cssFingerprints = new Map();
const structFingerprints = new Map();
const titlesSeen = new Map();

for (const item of allEntries) {
  if (!diskFiles.has(item.file)) {
    errors.push(`Missing template file: templates/${item.file}`);
    continue;
  }
  const html = fs.readFileSync(path.join(ROOT_DIR, item.folder, item.file), 'utf8');

  // 1. Check CSS brace balance
  for (const sm of html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) {
    const css = sm[1].replace(/\/\*[\s\S]*?\*\//g, '');
    const opens = (css.match(/\{/g) || []).length;
    const closes = (css.match(/\}/g) || []).length;
    if (opens !== closes) {
      errors.push(`${item.file}: unbalanced CSS braces (opens=${opens}, closes=${closes})`);
    }
  }

  // 2. Check JS syntax
  let sIdx = 0;
  for (const scm of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)) {
    sIdx++;
    try {
      new Function(scm[1]);
    } catch (e) {
      errors.push(`${item.file}: JS syntax error in script #${sIdx}: ${e.message}`);
    }
  }

  // 3. No unresolved {{...}} tokens
  if (/\{\{[a-zA-Z0-9_#/]+\}\}/.test(html)) {
    errors.push(`${item.file}: contains unresolved {{...}} token`);
  }

  // 4. Unique <title> and non-empty <meta name="description">
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const titleText = (titleMatch?.[1] || '').trim();
  if (!titleText) {
    errors.push(`${item.file}: missing <title>`);
  } else if (item.id !== 'scratch-canvas') {
    if (titlesSeen.has(titleText)) {
      errors.push(`${item.file}: duplicate <title> "${titleText}" also used in ${titlesSeen.get(titleText)}`);
    } else {
      titlesSeen.set(titleText, item.file);
    }
  }

  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
  if (!descMatch || !descMatch[1].trim()) {
    errors.push(`${item.file}: missing or empty <meta name="description">`);
  }

  // 5. Skip link, portrait, project covers, tech stack & lightbox checks
  if (!html.includes('class="kpb-skip-link"')) {
    errors.push(`${item.file}: missing skip-link anchor`);
  }
  if (!html.includes('kpb-portrait-img') || !html.includes('data-photo-slot="profilePic"')) {
    errors.push(`${item.file}: missing portrait photo slot`);
  }
  if (!html.includes('kpb-project-cover') || !html.includes('id="kpbLightbox"')) {
    errors.push(`${item.file}: missing project cover images or case study lightbox`);
  }
  if (!html.includes('data-editable="hero.headline"') || !html.includes('data-editable="contact.email"')) {
    errors.push(`${item.file}: missing inline data-editable hooks`);
  }
  if (!html.includes('id="portfolio-builder-api"')) {
    errors.push(`${item.file}: missing Studio Bridge v3 script`);
  }
  if (!html.includes('data-list="techstack"') || !html.includes('data-hero-tech-strip')) {
    errors.push(`${item.file}: missing techstack grid or hero tech strip`);
  }

  const requiredSections = [
    'hero',
    'techstack',
    'projects',
    'about',
    'services',
    'skills',
    'experience',
    'education',
    'testimonials',
    'contact'
  ];
  for (const sec of requiredSections) {
    if (!html.includes(`data-section="${sec}"`)) {
      errors.push(`${item.file}: missing section "${sec}"`);
    }
  }

  // 6. Duplicate IDs check
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/gi)].map((m) => m[1]);
  const dupIds = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
  if (dupIds.length) {
    errors.push(`${item.file}: duplicate IDs: ${dupIds.join(', ')}`);
  }

  // 7. Uniqueness fingerprint check across ready-to-export templates (CSS + Nav + Hero markup)
  if (item.id !== 'scratch-canvas') {
    const firstStyle = (html.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || '').trim();
    const cssFp = crypto.createHash('sha256').update(firstStyle).digest('hex');
    if (cssFingerprints.has(cssFp)) {
      errors.push(`${item.file} has identical visual CSS to ${cssFingerprints.get(cssFp)}`);
    } else {
      cssFingerprints.set(cssFp, item.file);
    }

    const navPart = html.match(/<nav[\s\S]*?<\/nav>/i)?.[0] || '';
    const heroPart = html.match(/<section[^>]*id=["']hero["'][\s\S]*?<\/section>/i)?.[0] || '';
    const structFp = crypto
      .createHash('sha256')
      .update(`${firstStyle}::${navPart}::${heroPart}`)
      .digest('hex');
    if (structFingerprints.has(structFp)) {
      errors.push(`${item.file} has identical structural signature to ${structFingerprints.get(structFp)}`);
    } else {
      structFingerprints.set(structFp, item.file);
    }
  }
}

for (const file of diskFiles) {
  if (!allEntries.some((i) => i.file === file)) {
    errors.push(`Orphan HTML file in templates/: ${file}`);
  }
}

if (errors.length) {
  console.error('VALIDATION FAILED:\n' + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}

console.log(
  `SUCCESS: All ${items.length} unique free templates + ${diyCanvas.id} passed strict Studio v6 validation!`
);
