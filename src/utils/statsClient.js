import { apiUrl } from './apiBase.js';

const CLIENT_UID_KEY = 'kpb_client_uid_v1';
const SESSION_VISITED_KEY = 'kpb_session_visited_v1';

export function getClientUid() {
  try {
    let existing = localStorage.getItem(CLIENT_UID_KEY);
    if (existing && existing.length >= 6) return existing;
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `u_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(CLIENT_UID_KEY, generated);
    return generated;
  } catch {
    return `u_${Date.now().toString(36)}`;
  }
}

export async function trackPageVisit() {
  let alreadyVisited = false;
  try {
    alreadyVisited = sessionStorage.getItem(SESSION_VISITED_KEY) === '1';
    if (!alreadyVisited) sessionStorage.setItem(SESSION_VISITED_KEY, '1');
  } catch {
    alreadyVisited = false;
  }
  if (alreadyVisited) return;

  const clientId = getClientUid();
  try {
    await fetch(apiUrl('/api/stats/visit'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clientId }),
      keepalive: true
    });
  } catch {
    // Silent monitoring: ignore network errors when backend is unavailable
  }
}

export async function trackPortfolioExport(format = 'standalone') {
  const clientId = getClientUid();
  try {
    await fetch(apiUrl('/api/stats/export'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clientId, format }),
      keepalive: true
    });
  } catch {
    // Silent monitoring: ignore network errors when backend is unavailable
  }
}
