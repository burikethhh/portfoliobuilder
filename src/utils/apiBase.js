export function getApiBaseUrl() {
  try {
    const raw =
      (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_BASE_URL) || '';
    return String(raw).trim().replace(/\/+$/, '');
  } catch {
    return '';
  }
}

export function apiUrl(path) {
  const cleanPath = String(path || '').startsWith('/')
    ? String(path)
    : `/${String(path || '')}`;
  const base = getApiBaseUrl();
  return base ? `${base}${cleanPath}` : cleanPath;
}
