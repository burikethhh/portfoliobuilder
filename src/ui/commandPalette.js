import { SECTION_LABELS } from '../state/store.js';
import { escAttr, escHtml } from './panels/utils.js';

export function buildCommandRegistry({ templates = [], state = {} } = {}) {
  const commands = [
    {
      id: 'nav-templates',
      category: 'Workspace',
      title: 'Templates Catalog',
      subtitle: 'Browse 76 free designs & favorites',
      icon: 'fas fa-th-large',
      actionType: 'open-panel',
      payload: { panel: 'templates' },
      keywords: 'templates gallery themes filter search'
    },
    {
      id: 'nav-design-theme',
      category: 'Workspace',
      title: 'Design · Theme, Colors & Brand Kits',
      subtitle: 'Brand palettes, typography & navigation bar',
      icon: 'fas fa-palette',
      actionType: 'open-panel',
      payload: { panel: 'design', subTab: 'theme' },
      keywords: 'theme colors fonts brand kits design'
    },
    {
      id: 'nav-design-builder',
      category: 'Workspace',
      title: 'Design · Builder Engine Controls',
      subtitle: 'Hero layout, 3D tilt, background grid & custom CSS',
      icon: 'fas fa-sliders',
      actionType: 'open-panel',
      payload: { panel: 'design', subTab: 'builder' },
      keywords: 'builder engine layout 3d physics css grid'
    },
    {
      id: 'nav-design-photos',
      category: 'Workspace',
      title: 'Design · Photo Studio',
      subtitle: 'Upload portrait, focal point, zoom, crop shapes & covers',
      icon: 'fas fa-camera-retro',
      actionType: 'open-panel',
      payload: { panel: 'design', subTab: 'photos' },
      keywords: 'photos upload avatar portrait filters'
    },
    {
      id: 'nav-content-copy',
      category: 'Workspace',
      title: 'Content · Fillable Copy & Profile',
      subtitle: 'Headline, bio, projects, contact & social links',
      icon: 'fas fa-pen-nib',
      actionType: 'open-panel',
      payload: { panel: 'content', subTab: 'copy' },
      keywords: 'content copy bio projects contact email social'
    },
    {
      id: 'nav-content-techstack',
      category: 'Workspace',
      title: 'Content · Tech Stack Designer',
      subtitle: 'Toggle 36+ stack badges & display style',
      icon: 'fas fa-code',
      actionType: 'open-panel',
      payload: { panel: 'content', subTab: 'techstack' },
      keywords: 'tech stack php html css js react badges'
    },
    {
      id: 'nav-layers',
      category: 'Workspace',
      title: 'Layers · Section Navigator',
      subtitle: 'Reorder, lock, duplicate, hide or inspect sections',
      icon: 'fas fa-layer-group',
      actionType: 'open-panel',
      payload: { panel: 'layers' },
      keywords: 'layers sections reorder lock duplicate tree'
    },
    {
      id: 'act-diy',
      category: 'Action',
      title: 'Start DIY Scratch Canvas',
      subtitle: 'Switch to customizable blank canvas builder',
      icon: 'fas fa-hammer',
      actionType: 'action',
      payload: { name: 'start-diy' },
      keywords: 'diy scratch free build your own'
    },
    {
      id: 'act-add-section',
      category: 'Action',
      title: 'Add Custom Section Block',
      subtitle: 'Insert new custom story, column or banner block',
      icon: 'fas fa-plus-circle',
      actionType: 'action',
      payload: { name: 'add-custom-section' },
      keywords: 'add custom section block'
    },
    {
      id: 'act-export',
      category: 'Action',
      title: 'Export Portfolio Package (HTML / CSS / JS / PHP)',
      subtitle: 'Open export & multi-stack deployment downloader',
      icon: 'fas fa-download',
      actionType: 'action',
      payload: { name: 'export' },
      keywords: 'export download zip html php shortcut'
    },
    {
      id: 'act-save',
      category: 'Action',
      title: 'Save Project to Cloud Workspace',
      subtitle: 'Persist current draft & get shareable link',
      icon: 'fas fa-cloud-upload-alt',
      actionType: 'action',
      payload: { name: 'save-cloud' },
      keywords: 'save cloud project url'
    },
    {
      id: 'act-mode-toggle',
      category: 'Action',
      title: 'Toggle Click & Edit / Interactive Preview',
      subtitle: 'Switch between direct canvas inspection and live click testing',
      icon: 'fas fa-arrow-pointer',
      actionType: 'action',
      payload: { name: 'toggle-edit-mode' },
      keywords: 'preview click edit mode toggle'
    },
    {
      id: 'act-shortcuts',
      category: 'Action',
      title: 'Keyboard Shortcuts Cheatsheet',
      subtitle: 'View all Studio hotkeys',
      icon: 'fas fa-keyboard',
      actionType: 'action',
      payload: { name: 'show-shortcuts' },
      keywords: 'keyboard shortcuts help hotkeys ?'
    }
  ];

  // Add Section Inspector jumps
  commands.push({
    id: 'inspect-nav',
    category: 'Inspect Section',
    title: 'Inspect Navigation Bar',
    subtitle: 'Jump to navbar layout, glass blur & logo',
    icon: 'fas fa-compass',
    actionType: 'inspect',
    payload: { kind: 'nav', sectionId: 'nav' },
    keywords: 'inspect nav navbar menu header'
  });

  const order = Array.isArray(state.sectionOrder) ? state.sectionOrder : Object.keys(SECTION_LABELS);
  order.forEach((secId) => {
    const customObj = (state.customSections || []).find((c) => c.id === secId);
    const label = SECTION_LABELS[secId] || customObj?.title;
    if (!label) return;
    commands.push({
      id: `inspect-${secId}`,
      category: 'Inspect Section',
      title: `Inspect ${label}`,
      subtitle: `Open Click & Edit Inspector for ${secId}`,
      icon: 'fas fa-crosshairs',
      actionType: 'inspect',
      payload: { kind: 'section', sectionId: secId },
      keywords: `inspect section ${secId} ${label}`
    });
  });

  commands.push({
    id: 'inspect-footer',
    category: 'Inspect Section',
    title: 'Inspect Footer & Legal',
    subtitle: 'Jump to footer copyright & tagline',
    icon: 'fas fa-shoe-prints',
    actionType: 'inspect',
    payload: { kind: 'footer', sectionId: 'footer' },
    keywords: 'inspect footer copyright'
  });

  templates.forEach((tpl) => {
    const catsLabel = (tpl.categories || []).slice(0, 2).join(', ') || 'portfolio';
    commands.push({
      id: `tpl-${tpl.id}`,
      category: 'Load Template',
      title: tpl.name,
      subtitle: `${catsLabel} · ${tpl.arch || tpl.layoutType || 'editorial'} · Free`,
      icon: 'fas fa-sparkles',
      actionType: 'select-template',
      payload: { templateId: tpl.id },
      keywords: `${tpl.id} ${tpl.name} ${(tpl.categories || []).join(' ')} ${tpl.arch || ''} ${tpl.niche || ''} ${tpl.motion || ''} ${tpl.description || ''}`
    });
  });

  return commands;
}

export function searchCommandRegistry(registry, query = '', limit = 16) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) {
    return registry.slice(0, limit);
  }
  const tokens = q.split(/\s+/).filter(Boolean);
  const scored = [];

  for (const item of registry) {
    const title = item.title.toLowerCase();
    const hay = `${title} ${item.subtitle.toLowerCase()} ${item.category.toLowerCase()} ${item.keywords.toLowerCase()}`;
    if (!tokens.every((t) => hay.includes(t))) continue;

    let score = 0;
    if (title === q) score += 120;
    else if (title.startsWith(q)) score += 90;
    else if (title.includes(q)) score += 60;
    else score += 30;
    if (item.category === 'Workspace' || item.category === 'Action') score += 8;
    scored.push({ item, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((entry) => entry.item);
}

export function openCommandPalette({ registry, onExecute }) {
  document.getElementById('kpbCmdPaletteOverlay')?.remove();

  const overlay = document.createElement('div');
  overlay.id = 'kpbCmdPaletteOverlay';
  overlay.className = 'cmd-palette-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Command Palette');

  overlay.innerHTML = `
    <div class="cmd-palette-box">
      <div class="cmd-palette-search">
        <i class="fas fa-magnifying-glass" aria-hidden="true"></i>
        <input type="text" id="cmdPaletteInput" placeholder="Type a template, section, tool or command... (Esc to close)" autocomplete="off">
        <kbd class="cmd-kbd">ESC</kbd>
      </div>
      <div class="cmd-palette-list" id="cmdPaletteList" role="listbox"></div>
      <div class="cmd-palette-foot">
        <span><kbd class="cmd-kbd">↑↓</kbd> Navigate</span>
        <span><kbd class="cmd-kbd">↵</kbd> Run Command</span>
        <span><kbd class="cmd-kbd">Ctrl+K</kbd> Toggle</span>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  const inputEl = overlay.querySelector('#cmdPaletteInput');
  const listEl = overlay.querySelector('#cmdPaletteList');

  let activeIdx = 0;
  let visibleItems = searchCommandRegistry(registry, '');

  const close = () => {
    window.removeEventListener('keydown', onKeyDown, true);
    overlay.remove();
  };

  const renderList = () => {
    if (!visibleItems.length) {
      listEl.innerHTML = `<div class="cmd-palette-empty">No matching commands or templates found.</div>`;
      return;
    }
    if (activeIdx >= visibleItems.length) activeIdx = 0;
    listEl.innerHTML = visibleItems
      .map(
        (cmd, idx) => `
        <button type="button" role="option" aria-selected="${idx === activeIdx ? 'true' : 'false'}" class="cmd-palette-item ${idx === activeIdx ? 'active' : ''}" data-cmd-idx="${idx}">
          <span class="cmd-item-icon"><i class="${escAttr(cmd.icon)}" aria-hidden="true"></i></span>
          <span class="cmd-item-text">
            <strong>${escHtml(cmd.title)}</strong>
            <small>${escHtml(cmd.subtitle)}</small>
          </span>
          <span class="cmd-item-cat">${escHtml(cmd.category)}</span>
        </button>
      `
      )
      .join('');

    listEl.querySelectorAll('.cmd-palette-item').forEach((btn) => {
      btn.addEventListener('mouseenter', () => {
        activeIdx = Number(btn.dataset.cmdIdx);
        listEl.querySelectorAll('.cmd-palette-item').forEach((el, i) => {
          el.classList.toggle('active', i === activeIdx);
        });
      });
      btn.addEventListener('click', () => {
        const chosen = visibleItems[Number(btn.dataset.cmdIdx)];
        close();
        if (chosen) onExecute?.(chosen);
      });
    });
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (visibleItems.length) {
        activeIdx = (activeIdx + 1) % visibleItems.length;
        renderList();
        listEl.querySelector('.cmd-palette-item.active')?.scrollIntoView({ block: 'nearest' });
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (visibleItems.length) {
        activeIdx = (activeIdx - 1 + visibleItems.length) % visibleItems.length;
        renderList();
        listEl.querySelector('.cmd-palette-item.active')?.scrollIntoView({ block: 'nearest' });
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = visibleItems[activeIdx];
      close();
      if (chosen) onExecute?.(chosen);
    }
  };

  window.addEventListener('keydown', onKeyDown, true);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  inputEl?.addEventListener('input', () => {
    visibleItems = searchCommandRegistry(registry, inputEl.value);
    activeIdx = 0;
    renderList();
  });

  renderList();
  setTimeout(() => inputEl?.focus(), 20);
}
