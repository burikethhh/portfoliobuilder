export function escAttr(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export const FILTER_CSS_MAP = {
  none: 'none',
  bw: 'grayscale(100%) contrast(1.1)',
  moody: 'contrast(1.14) saturate(0.84) brightness(0.95)',
  warm: 'sepia(18%) saturate(1.15) contrast(1.04)',
  soft: 'brightness(1.04) contrast(0.95) saturate(1.04)'
};

export function renderSubTabsHtml(tabs, activeId) {
  const cols = Math.max(2, Math.min(4, tabs.length));
  return `
    <div class="subtabs-bar" style="grid-template-columns:repeat(${cols},1fr);" role="tablist">
      ${tabs
        .map(
          (t) =>
            `<button type="button" role="tab" aria-selected="${activeId === t.id ? 'true' : 'false'}" class="subtab-btn ${activeId === t.id ? 'active' : ''}" data-subtab="${escAttr(t.id)}">${t.icon ? `<i class="${escAttr(t.icon)}" aria-hidden="true"></i> ` : ''}${escHtml(t.label)}</button>`
        )
        .join('')}
    </div>
  `;
}

export function bindSubTabs(container, onChange) {
  container.querySelectorAll('[data-subtab]').forEach((btn) => {
    btn.addEventListener('click', () => onChange?.(btn.dataset.subtab));
  });
}
