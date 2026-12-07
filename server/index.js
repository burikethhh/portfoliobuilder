import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {
  ROOT_DIR,
  UPLOADS_DIR,
  ensureStorageDirs,
  listPortfolios,
  loadPortfolio,
  savePortfolio,
  getPublicStats,
  recordVisit,
  recordExport
} from './storage.js';
import { findAvailablePort } from './portUtils.js';

const MIME_TO_EXT = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/gif': 'gif',
  'image/webp': 'webp'
};

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

function parseCorsRules() {
  const raw = process.env.CORS_ORIGINS || '*';
  return raw
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function matchOrigin(origin, rules) {
  if (!origin) return null;
  if (rules.includes('*')) return '*';
  for (const rule of rules) {
    if (rule === origin) return origin;
    if (rule.includes('*')) {
      const escaped = rule.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
      if (new RegExp(`^${escaped}$`, 'i').test(origin)) {
        return origin;
      }
    }
  }
  return null;
}

function isPrivateOrLoopbackIp(ip) {
  const clean = String(ip || '').replace(/^::ffff:/, '');
  if (!clean) return false;
  if (clean === '127.0.0.1' || clean === '::1') return true;
  if (clean.startsWith('10.') || clean.startsWith('192.168.')) return true;
  const m172 = clean.match(/^172\.(\d+)\./);
  if (m172) {
    const second = Number(m172[1]);
    if (second >= 16 && second <= 31) return true;
  }
  return false;
}

function isAuthorizedStatsViewer(req) {
  const adminKey = String(process.env.ADMIN_STATS_KEY || '').trim();
  if (adminKey) {
    const provided = String(req.query?.key || req.get('x-admin-key') || '').trim();
    if (!provided || provided.length !== adminKey.length) return false;
    return crypto.timingSafeEqual(Buffer.from(provided), Buffer.from(adminKey));
  }
  if (req.get('cf-connecting-ip') || req.get('x-forwarded-for')) {
    return false;
  }
  return isPrivateOrLoopbackIp(req.socket?.remoteAddress || req.ip);
}

function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function createApp() {
  ensureStorageDirs();

  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use((req, res, next) => {
    const rules = parseCorsRules();
    const origin = req.get('origin');
    const allowed = matchOrigin(origin, rules);

    if (allowed) {
      res.setHeader('Access-Control-Allow-Origin', allowed);
      if (allowed !== '*') {
        res.setHeader('Vary', 'Origin');
      }
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    } else if (rules.includes('*')) {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    }

    if (req.method === 'OPTIONS') {
      return res.sendStatus(204);
    }
    return next();
  });

  app.use(
    express.json({
      limit: '6mb',
      verify: (req, _res, buf) => {
        req.rawBody = buf;
      }
    })
  );

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'keth-portfolio-builder', timestamp: new Date().toISOString() });
  });

  app.get('/api/stats', (req, res) => {
    if (!isAuthorizedStatsViewer(req)) {
      return res.status(404).json({ success: false, message: 'Not found.' });
    }
    res.setHeader('Cache-Control', 'no-store');
    return res.json({ success: true, ...getPublicStats() });
  });

  app.post('/api/stats/visit', (req, res) => {
    const { clientId } = req.body || {};
    recordVisit(clientId);
    res.json({ success: true });
  });

  app.post('/api/stats/export', (req, res) => {
    const { clientId, format } = req.body || {};
    recordExport({ clientId, format });
    res.json({ success: true });
  });

  app.get('/admin/stats', (req, res) => {
    if (!isAuthorizedStatsViewer(req)) {
      return res.status(404).send('Not Found');
    }
    res.setHeader('Cache-Control', 'no-store');
    const stats = getPublicStats();
    const formats = Object.entries(stats.exportsByFormat || {});
    const fmt = (n) => new Intl.NumberFormat('en-US').format(Number(n || 0));
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Owner Stats — Keth Studio</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: system-ui, -apple-system, sans-serif; background: #0e1017; color: #f3f4f8; padding: 36px 20px; }
    .wrap { max-width: 780px; margin: 0 auto; }
    .top { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 24px; flex-wrap: wrap; }
    h1 { font-size: 1.35rem; font-weight: 700; }
    .badge { font-size: 0.72rem; padding: 4px 10px; border-radius: 999px; background: rgba(16,185,129,0.16); color: #6ee7b7; border: 1px solid rgba(16,185,129,0.35); }
    .btn { border: 1px solid rgba(255,255,255,0.16); background: #181c29; color: #f3f4f8; padding: 8px 14px; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 0.84rem; text-decoration: none; }
    .btn:hover { border-color: #38bdf8; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; margin-bottom: 22px; }
    .card { background: #151926; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 18px; }
    .val { font-size: 2rem; font-weight: 800; color: #38bdf8; line-height: 1.1; font-variant-numeric: tabular-nums; }
    .lbl { font-size: 0.78rem; color: #94a3b8; margin-top: 6px; text-transform: uppercase; letter-spacing: 0.08em; }
    .panel { background: #151926; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 18px; }
    .panel h2 { font-size: 0.92rem; margin-bottom: 12px; color: #cbd5e1; }
    .row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.06); font-size: 0.88rem; }
    .row:last-child { border-bottom: none; }
    .meta { margin-top: 14px; font-size: 0.78rem; color: #64748b; }
  </style>
</head>
<body>
  <main class="wrap">
    <div class="top">
      <div>
        <h1>Private Owner Analytics</h1>
        <span class="badge">Owner-Only Monitor</span>
      </div>
      <a href="" class="btn">Refresh</a>
    </div>
    <div class="grid">
      <div class="card"><div class="val">${fmt(stats.visitors)}</div><div class="lbl">Total Visitors</div></div>
      <div class="card"><div class="val">${fmt(stats.users)}</div><div class="lbl">Unique Users</div></div>
      <div class="card"><div class="val">${fmt(stats.exports)}</div><div class="lbl">Total Exports</div></div>
    </div>
    <div class="panel">
      <h2>Exports by Format</h2>
      ${
        formats.length
          ? formats
              .map(([k, v]) => `<div class="row"><span>${escHtml(k)}</span><strong>${fmt(v)}</strong></div>`)
              .join('')
          : '<div class="row"><span>No exports recorded yet</span><strong>0</strong></div>'
      }
      <div class="meta">Last activity: ${escHtml(stats.updatedAt || 'Never')} · Stored in <code>data/stats.json</code></div>
    </div>
  </main>
</body>
</html>`;
    return res.send(html);
  });

  app.post('/api/portfolios', (req, res) => {
    try {
      const { portfolioData, id } = req.body || {};
      if (!portfolioData || typeof portfolioData !== 'object') {
        return res.status(400).json({ success: false, message: 'Invalid portfolio payload.' });
      }
      const saved = savePortfolio(portfolioData, id || null);
      return res.json({ success: true, ...saved });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  });

  app.get('/api/portfolios', (_req, res) => {
    res.json({ success: true, items: listPortfolios() });
  });

  app.get('/api/portfolios/:id', (req, res) => {
    const item = loadPortfolio(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Portfolio not found.' });
    }
    return res.json({ success: true, ...item });
  });

  app.post('/api/upload', (req, res) => {
    try {
      const { dataUrl } = req.body || {};
      if (typeof dataUrl !== 'string') {
        return res.status(400).json({ success: false, message: 'Missing image dataUrl.' });
      }
      const match = dataUrl.match(/^data:(image\/(?:jpeg|png|gif|webp));base64,([A-Za-z0-9+/=]+)$/);
      if (!match) {
        return res.status(400).json({
          success: false,
          message: 'Unsupported image format. Allowed: JPEG, PNG, GIF, WebP.'
        });
      }
      const mimeType = match[1];
      const buffer = Buffer.from(match[2], 'base64');
      if (buffer.length > MAX_IMAGE_BYTES) {
        return res.status(413).json({
          success: false,
          message: 'Image exceeds 5MB maximum limit.'
        });
      }

      const ext = MIME_TO_EXT[mimeType];
      const filename = `avatar_${crypto.randomBytes(8).toString('hex')}.${ext}`;
      const destPath = path.resolve(UPLOADS_DIR, filename);
      if (!destPath.startsWith(UPLOADS_DIR + path.sep)) {
        return res.status(400).json({ success: false, message: 'Invalid destination path.' });
      }
      fs.writeFileSync(destPath, buffer);
      return res.json({
        success: true,
        filename,
        url: `/uploads/${filename}`
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  });

  app.use('/uploads', express.static(UPLOADS_DIR, { maxAge: '7d' }));

  const distDir = path.join(ROOT_DIR, 'dist');
  const templatesDir = path.join(ROOT_DIR, 'templates');
  const generatedDir = path.join(ROOT_DIR, 'templates-generated');

  app.use('/templates', express.static(templatesDir));
  if (fs.existsSync(generatedDir)) {
    app.use('/templates-generated', express.static(generatedDir));
  }
  app.get('/template-list.json', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.sendFile(path.join(ROOT_DIR, 'template-list.json'));
  });

  if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('/', (_req, res) => {
      res.sendFile(path.join(distDir, 'getting-started.html'));
    });
  } else {
    app.get('/', (req, res) => {
      if (isAuthorizedStatsViewer(req) && !String(process.env.ADMIN_STATS_KEY || '').trim()) {
        return res.redirect(302, '/admin/stats');
      }
      return res.json({
        ok: true,
        service: 'keth-portfolio-builder-api',
        app: 'https://portfolio.keth.website'
      });
    });
  }

  return app;
}

export async function listenOnAvailablePort(app, startPort = 3001, maxAttempts = 50) {
  const initialPort = Number(startPort) || 3001;
  let candidate = await findAvailablePort(initialPort, maxAttempts);

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      const server = await new Promise((resolve, reject) => {
        const srv = app.listen(candidate, '0.0.0.0', () => resolve(srv));
        srv.once('error', (err) => reject(err));
      });
      if (candidate !== initialPort) {
        console.warn(`Port ${initialPort} is in use; switched API server to http://0.0.0.0:${candidate}`);
      }
      console.log(`Keth Portfolio Builder API listening on http://0.0.0.0:${candidate}`);
      return { server, port: candidate };
    } catch (err) {
      if (err && (err.code === 'EADDRINUSE' || err.code === 'EACCES') && attempt + 1 < maxAttempts) {
        candidate = await findAvailablePort(candidate + 1, maxAttempts - attempt - 1);
        continue;
      }
      throw err;
    }
  }
  throw new Error(`Unable to bind API server starting at port ${initialPort}`);
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPathPath());

function fileURLToPathPath() {
  return new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
}

if (isDirectRun) {
  const port = Number(process.env.PORT || 3001);
  const app = createApp();
  listenOnAvailablePort(app, port).catch((err) => {
    console.error('Failed to start API server:', err);
    process.exit(1);
  });
}
