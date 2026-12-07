import {
  TECH_STACK_CATALOG,
  TECH_DISPLAY_STYLES,
  TECH_COLOR_MODES
} from '../../shared/techStacks.js';
import { showToast } from '../modals.js';
import { escAttr, escHtml } from './utils.js';

export function renderTechStackPanel(container, { state, store, onPreviewSync, onRerender }) {
  const ts = state.techStack || {};
  const activeItems = Array.isArray(ts.items) ? ts.items : [];
  const activeIds = new Set(activeItems.map((it) => it.id || it.name.toLowerCase()));

  const categories = [...new Set(TECH_STACK_CATALOG.map((item) => item.category))];

  container.innerHTML = `
    <div class="panel-section">
      <div class="panel-heading">Tech Stack Section Copy</div>
      <div class="field-group">
        <label class="field-label">Section Heading</label>
        <input type="text" class="studio-input" id="tsHeadingInput" value="${escAttr(ts.heading || 'Technologies & Stack')}">
      </div>
      <div class="field-group">
        <label class="field-label">Subheading</label>
        <textarea class="studio-textarea" id="tsSubInput" style="min-height:60px;">${escHtml(ts.subheading || '')}</textarea>
      </div>
      <label class="toggle-row">
        <span>Show compact stack strip in Hero</span>
        <input type="checkbox" id="tsShowHeroToggle" ${ts.showInHero !== false ? 'checked' : ''}>
      </label>
    </div>

    <div class="panel-section">
      <div class="panel-heading">Visual Style &amp; Coloring</div>
      <div class="builder-preset-grid" style="margin-bottom:8px;">
        ${TECH_DISPLAY_STYLES.map(
          (st) => `<button type="button" class="pill-tab ${(ts.displayStyle || 'cards3d') === st.id ? 'active' : ''}" data-ts-style="${st.id}">${st.label}</button>`
        ).join('')}
      </div>
      <div class="source-pills" style="grid-template-columns:repeat(3,1fr);">
        ${TECH_COLOR_MODES.map(
          (cm) => `<button type="button" class="pill-tab ${(ts.colorMode || 'brand') === cm.id ? 'active' : ''}" data-ts-color="${cm.id}">${cm.label}</button>`
        ).join('')}
      </div>
    </div>

    <div class="panel-section">
      <div class="panel-heading">Select Tech Stacks (${activeItems.length} active)</div>
      ${categories
        .map(
          (cat) => `
        <div style="margin-bottom:12px;">
          <div class="field-hint" style="margin-bottom:5px;font-weight:700;">${escHtml(cat)}</div>
          <div class="stack-chip-grid">
            ${TECH_STACK_CATALOG.filter((item) => item.category === cat)
              .map((item) => {
                const selected = activeIds.has(item.id);
                return `
                  <button type="button" class="stack-chip ${selected ? 'selected' : ''}" data-toggle-tech="${escAttr(item.id)}">
                    <i class="${escAttr(item.iconClass)}" style="color:${escAttr(item.color)};"></i>
                    <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(item.name)}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      `
        )
        .join('')}
    </div>

    <div class="panel-section">
      <div class="panel-heading">Add Custom Tool / Language</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
        <input type="text" class="studio-input" id="customTechName" placeholder="e.g., Rust / HTMX">
        <input type="text" class="studio-input" id="customTechLevel" placeholder="e.g., Systems / Edge">
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        <input type="color" class="color-swatch-input" id="customTechColor" value="#38bdf8" title="Badge color">
        <button type="button" class="btn-primary" id="addCustomTechBtn" style="flex:1;justify-content:center;">
          <i class="fas fa-plus"></i> Add Custom Tech
        </button>
      </div>
    </div>
  `;

  container.querySelector('#tsHeadingInput')?.addEventListener('input', (e) => {
    store.setByPath('techStack.heading', e.target.value);
    onPreviewSync();
  });

  container.querySelector('#tsSubInput')?.addEventListener('input', (e) => {
    store.setByPath('techStack.subheading', e.target.value);
    onPreviewSync();
  });

  container.querySelector('#tsShowHeroToggle')?.addEventListener('change', (e) => {
    store.setByPath('techStack.showInHero', e.target.checked);
    onPreviewSync();
  });

  container.querySelectorAll('[data-ts-style]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.setByPath('techStack.displayStyle', btn.dataset.tsStyle);
      onPreviewSync();
      onRerender();
    });
  });

  container.querySelectorAll('[data-ts-color]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.setByPath('techStack.colorMode', btn.dataset.tsColor);
      onPreviewSync();
      onRerender();
    });
  });

  container.querySelectorAll('[data-toggle-tech]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleTech;
      const catalogItem = TECH_STACK_CATALOG.find((x) => x.id === id);
      if (!catalogItem) return;
      store.update((draft) => {
        const list = draft.techStack.items || [];
        const existingIdx = list.findIndex((it) => it.id === id);
        if (existingIdx >= 0) {
          list.splice(existingIdx, 1);
        } else {
          list.push(structuredClone(catalogItem));
        }
        draft.techStack.items = list;
      });
      onPreviewSync();
      onRerender();
    });
  });

  container.querySelector('#addCustomTechBtn')?.addEventListener('click', () => {
    const name = container.querySelector('#customTechName')?.value.trim();
    const level = container.querySelector('#customTechLevel')?.value.trim() || 'Production';
    const color = container.querySelector('#customTechColor')?.value || '#38bdf8';
    if (!name) {
      showToast('Enter a technology name first', 'error');
      return;
    }
    const id = `custom-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    store.update((draft) => {
      draft.techStack.items = draft.techStack.items || [];
      draft.techStack.items.push({
        id,
        name,
        category: 'Custom',
        color,
        iconClass: 'fas fa-terminal',
        level
      });
    });
    onPreviewSync();
    onRerender();
    showToast(`Added ${name} to stack`, 'success');
  });
}
