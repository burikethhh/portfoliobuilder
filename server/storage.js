import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT_DIR = path.resolve(__dirname, '..');
export const DATA_DIR = path.join(ROOT_DIR, 'data');
export const PORTFOLIOS_DIR = path.join(DATA_DIR, 'portfolios');
export const STATS_FILE = path.join(DATA_DIR, 'stats.json');
export const UPLOADS_DIR = path.join(ROOT_DIR, 'uploads');

export function ensureStorageDirs() {
  fs.mkdirSync(PORTFOLIOS_DIR, { recursive: true });
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

export function isValidId(id) {
  return typeof id === 'string' && /^[a-zA-Z0-9_-]{6,64}$/.test(id);
}

function resolveSafePortfolioPath(id) {
  if (!isValidId(id)) return null;
  const resolved = path.resolve(PORTFOLIOS_DIR, `${id}.json`);
  if (!resolved.startsWith(PORTFOLIOS_DIR + path.sep)) return null;
  return resolved;
}

export function savePortfolio(portfolioData, existingId = null) {
  ensureStorageDirs();
  const id = isValidId(existingId) ? existingId : `pf_${crypto.randomBytes(6).toString('hex')}`;
  const targetPath = resolveSafePortfolioPath(id);
  if (!targetPath) {
    throw new Error('Invalid portfolio ID');
  }

  const record = {
    id,
    updatedAt: new Date().toISOString(),
    data: portfolioData
  };

  fs.writeFileSync(targetPath, JSON.stringify(record, null, 2), 'utf8');
  return record;
}

export function loadPortfolio(id) {
  ensureStorageDirs();
  const targetPath = resolveSafePortfolioPath(id);
  if (!targetPath || !fs.existsSync(targetPath)) return null;

  const raw = fs.readFileSync(targetPath, 'utf8');
  return JSON.parse(raw);
}

export function listPortfolios() {
  ensureStorageDirs();
  const entries = fs.readdirSync(PORTFOLIOS_DIR).filter((f) => f.endsWith('.json'));
  const items = [];
  for (const file of entries) {
    try {
      const fullPath = path.join(PORTFOLIOS_DIR, file);
      const parsed = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
      items.push({
        id: parsed.id,
        updatedAt: parsed.updatedAt,
        projectTitle: parsed.data?.projectTitle || parsed.data?.brand?.brandMark || parsed.data?.personalInfo?.fullName || 'Untitled Portfolio',
        templateId: parsed.data?.templateId || parsed.data?.template || 'alara-sidebar'
      });
    } catch {
      // Skip malformed portfolio entry
    }
  }
  return items.sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt))).slice(0, 30);
}

function defaultStats() {
  return {
    visitors: 0,
    users: 0,
    exports: 0,
    knownUserHashes: [],
    exportsByFormat: {},
    updatedAt: null
  };
}

function hashClientId(clientId) {
  if (typeof clientId !== 'string') return null;
  const trimmed = clientId.trim();
  if (trimmed.length < 4 || trimmed.length > 128) return null;
  return crypto.createHash('sha256').update(trimmed).digest('hex').slice(0, 16);
}

function formatPublicStats(stats) {
  return {
    visitors: Number(stats.visitors || 0),
    users: Number(stats.users || 0),
    exports: Number(stats.exports || 0),
    exportsByFormat: stats.exportsByFormat || {},
    updatedAt: stats.updatedAt || null
  };
}

export function readStats() {
  ensureStorageDirs();
  try {
    if (!fs.existsSync(STATS_FILE)) return defaultStats();
    const raw = fs.readFileSync(STATS_FILE, 'utf8').replace(/^\uFEFF/, '');
    const parsed = JSON.parse(raw);
    return {
      ...defaultStats(),
      ...parsed,
      knownUserHashes: Array.isArray(parsed.knownUserHashes) ? parsed.knownUserHashes : [],
      exportsByFormat:
        parsed.exportsByFormat && typeof parsed.exportsByFormat === 'object'
          ? parsed.exportsByFormat
          : {}
    };
  } catch {
    return defaultStats();
  }
}

function writeStats(stats) {
  ensureStorageDirs();
  fs.writeFileSync(STATS_FILE, JSON.stringify(stats, null, 2), 'utf8');
}

export function getPublicStats() {
  return formatPublicStats(readStats());
}

export function recordVisit(clientId) {
  const stats = readStats();
  stats.visitors = Number(stats.visitors || 0) + 1;
  const uidHash = hashClientId(clientId);
  if (uidHash && !stats.knownUserHashes.includes(uidHash)) {
    stats.knownUserHashes.push(uidHash);
    if (stats.knownUserHashes.length > 50000) {
      stats.knownUserHashes = stats.knownUserHashes.slice(-50000);
    }
    stats.users = Number(stats.users || 0) + 1;
  }
  stats.updatedAt = new Date().toISOString();
  writeStats(stats);
  return formatPublicStats(stats);
}

export function recordExport({ clientId, format } = {}) {
  const stats = readStats();
  stats.exports = Number(stats.exports || 0) + 1;
  const cleanFormat = String(format || 'unknown').trim().toLowerCase().slice(0, 32) || 'unknown';
  stats.exportsByFormat = stats.exportsByFormat || {};
  stats.exportsByFormat[cleanFormat] = Number(stats.exportsByFormat[cleanFormat] || 0) + 1;
  const uidHash = hashClientId(clientId);
  if (uidHash && !stats.knownUserHashes.includes(uidHash)) {
    stats.knownUserHashes.push(uidHash);
    if (stats.knownUserHashes.length > 50000) {
      stats.knownUserHashes = stats.knownUserHashes.slice(-50000);
    }
    stats.users = Number(stats.users || 0) + 1;
  }
  stats.updatedAt = new Date().toISOString();
  writeStats(stats);
  return formatPublicStats(stats);
}
