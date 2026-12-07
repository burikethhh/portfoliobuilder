import './styles/studio.css';
import { StudioStore } from './state/store.js';
import { PreviewBridge } from './engine/previewBridge.js';
import {
  extractCleanExportHtml,
  downloadZipPackage,
  downloadStandaloneHtml,
  downloadProjectJson
} from './engine/exporter.js';
import { processImageFile } from './utils/imageProcessor.js';
import { apiUrl } from './utils/apiBase.js';
import {
  trackPageVisit,
  trackPortfolioExport
} from './utils/statsClient.js';
import { openStudioModal, closeStudioModal, showToast } from './ui/modals.js';
import {
  renderSubTabsHtml,
  bindSubTabs,
  renderTemplatesPanel,
  renderPhotosPanel,
  renderDesignPanel,
  renderBuilderPanel,
  renderTechStackPanel,
  renderContentPanel,
  renderLayersPanel
} from './ui/renderPanels.js';
import { duplicateSectionInStore } from './ui/layersPanel.js';
import { buildCommandRegistry, openCommandPalette } from './ui/commandPalette.js';
import { openSectionEditorModal, openCustomSectionModal } from './ui/sectionEditorModal.js';
import { renderSectionInspectorPanel, getInspectorTitle } from './ui/inspectorPanel.js';
import { escHtml, escAttr } from './ui/panels/utils.js';

const PANEL_META = {
  templates: {
    title: 'Templates',
    subtitle: '76 free unique designs + DIY Builder Engine'
  },
  design: {
    title: 'Design Studio',
    subtitle: 'Theme presets, Builder Engine & Photo framing'
  },
  content: {
    title: 'Content & Stack',
    subtitle: 'Fillable copy, projects, bio & 36+ tech badges'
  },
  layers: {
    title: 'Layers Navigator',
    subtitle: 'Drag-to-reorder, lock, duplicate & nested jumps'
  }
};

function loadJsonPref(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJsonPref(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // ignore storage quota
  }
}

class PortfolioStudioApp {
  constructor() {
    this.store = new StudioStore();
    this.allTemplates = [];
    this.diyCanvas = {
      id: 'scratch-canvas',
      file: 'scratch-canvas.html',
      folder: 'templates',
      name: 'Build Your Own (DIY Canvas)',
      tier: 'free',
      isDiy: true,
      pricePHP: 0
    };
    this.activePanel = 'templates';
    this.previousPanel = 'templates';
    this.subTabs = { design: 'theme', content: 'copy' };
    this.selectedTarget = null;
    this.filters = { search: '', category: 'all', tier: 'all', motion: 'all' };
    this.favorites = loadJsonPref('kpb_tpl_favorites', []);
    this.recents = loadJsonPref('kpb_tpl_recents', []);
    this.pendingPhotoSlot = null;
    this.ambientRaf = null;
    this.ambientActive = false;

    this.iframe = document.getElementById('previewFrame');
    this.drawerEl = document.getElementById('studioDrawer');
    this.drawerBackdrop = document.getElementById('drawerBackdrop');
    this.drawerBody = document.getElementById('drawerBody');

    this.previewBridge = new PreviewBridge(this.iframe, {
      onStatusChange: (connected, label) => {
        const badge = document.getElementById('connectionBadge');
        const txt = document.getElementById('connectionText');
        badge?.classList.toggle('connected', connected);
        if (txt) txt.textContent = label || (connected ? 'Click & Edit Active' : 'Loading...');
      },
      onInlineEdit: (path, value) => {
        if (!path) return;
        this.store.setByPath(path, value, { recordHistory: true, reason: 'inline' });
        // Keep previewBridge.pendingState synced without pushing a hydration frame that could disrupt focus
        this.previewBridge.pendingState = structuredClone(this.store.state);

        // Sync matching input inside open drawer if present without full re-render
        const matchingInput = this.drawerBody?.querySelector(`[data-path="${CSS.escape(path)}"]`);
        if (matchingInput && document.activeElement !== matchingInput) {
          matchingInput.value = value;
        }
      },
      onRequestPhoto: (slot) => {
        this.pendingPhotoSlot = slot || 'profilePic';
        const picker = document.getElementById('canvasPhotoUploadInput');
        if (picker) {
          picker.value = '';
          picker.click();
        }
      },
      onSelectSection: (sectionId) => {
        if (!sectionId) return;
        this.openInspectorForTarget({ kind: 'section', sectionId });
      },
      onInspectTarget: (target) => {
        if (!target) return;
        this.openInspectorForTarget(target);
      },
      onCanvasAction: (action, sectionId) => {
        this.handleCanvasAction(action, sectionId);
      }
    });
  }

  getActiveTemplate() {
    if (this.store.state.buildMode === 'scratch' || this.store.state.templateId === 'scratch-canvas') {
      return this.diyCanvas;
    }
    return (
      this.allTemplates.find((t) => t.id === this.store.state.templateId) ||
      this.allTemplates[0] || {
        id: 'alara-sidebar',
        file: 'alara-sidebar.html',
        folder: 'templates',
        name: 'Alara Sidebar',
        tier: 'free',
        pricePHP: 0
      }
    );
  }

  async init() {
    this.bindChromeEvents();
    this.subscribeStores();

    await this.loadCatalog();
    await this.handleUrlParameters();

    const tpl = this.getActiveTemplate();
    this.updateActiveTemplatePill(tpl);
    this.updateHistoryButtons();
    this.syncProjectTitleInput();
    this.openPanel(this.activePanel);
    this.renderCanvasBreadcrumb();
    this.previewBridge.applyViewportLayout();
    trackPageVisit();

    await this.selectTemplate(tpl, { resetCustomColors: false, silent: true });
  }

  async loadCatalog() {
    try {
      const resp = await fetch('/template-list.json', { cache: 'no-store' });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      this.allTemplates = Array.isArray(data.templates) ? data.templates : [];
      if (data.diyCanvas) {
        this.diyCanvas = data.diyCanvas;
      }
    } catch (err) {
      showToast(`Could not load template catalog: ${err.message}`, 'error');
      this.allTemplates = [
        {
          id: 'alara-sidebar',
          file: 'alara-sidebar.html',
          folder: 'templates',
          name: 'Alara Sidebar',
          tier: 'free',
          pricePHP: 0
        }
      ];
    }
  }

  async handleUrlParameters() {
    const params = new URLSearchParams(window.location.search);

    const cloudId = params.get('id');
    if (cloudId) {
      try {
        const resp = await fetch(apiUrl(`/api/portfolios/${encodeURIComponent(cloudId)}`), {
          cache: 'no-store'
        });
        const data = await resp.json();
        if (resp.ok && data.success && data.data) {
          this.store.replaceFromImport(data.data);
          showToast('Loaded portfolio from cloud workspace!', 'success');
        }
      } catch {
        showToast('Could not load saved project ID from server', 'error');
      }
    }

    const reqMode = params.get('mode');
    const reqTplId = params.get('template');
    if (reqMode === 'scratch' || reqTplId === 'scratch-canvas') {
      this.store.update(
        (d) => {
          d.buildMode = 'scratch';
          d.templateId = this.diyCanvas.id;
          d.templateFolder = this.diyCanvas.folder;
        },
        { recordHistory: false, reason: 'url-scratch' }
      );
      this.activePanel = 'design';
      this.subTabs.design = 'builder';
    } else if (reqTplId) {
      const found = this.allTemplates.find((t) => t.id === reqTplId);
      if (found) {
        this.store.update(
          (d) => {
            d.buildMode = 'template';
            d.templateId = found.id;
            d.templateFolder = found.folder;
          },
          { recordHistory: false, reason: 'url-template' }
        );
      }
    }
  }

  subscribeStores() {
    this.store.subscribe((state, meta) => {
      this.updateHistoryButtons();
      const pill = document.getElementById('autosavePill');
      if (pill) {
        pill.innerHTML =
          meta.reason === 'reset'
            ? '<i class="fas fa-rotate-left"></i> Reset'
            : '<i class="fas fa-check-circle"></i> Autosaved';
      }
      if (meta.reason === 'history' || meta.reason === 'import' || meta.reason === 'reset') {
        this.syncProjectTitleInput();
        this.previewBridge.syncStateImmediate(state);
        this.renderActivePanel();
      }
    });
  }

  bindChromeEvents() {
    // Canva Icon Rail panel switching
    document.querySelectorAll('.rail-btn[data-panel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.panel;
        if (this.activePanel === target && !this.drawerEl?.classList.contains('collapsed')) {
          return;
        }
        this.openPanel(target);
      });
    });

    document.getElementById('collapseDrawerBtn')?.addEventListener('click', () => {
      this.drawerEl?.classList.add('collapsed');
      this.drawerBackdrop?.classList.remove('visible');
    });

    document.getElementById('reopenDrawerBtn')?.addEventListener('click', () => {
      this.drawerEl?.classList.remove('collapsed');
      if (window.innerWidth <= 960) {
        this.drawerBackdrop?.classList.add('visible');
      }
    });

    this.drawerBackdrop?.addEventListener('click', () => {
      this.drawerEl?.classList.add('collapsed');
      this.drawerBackdrop?.classList.remove('visible');
    });

    // Project Title
    document.getElementById('projectTitleInput')?.addEventListener('input', (e) => {
      this.store.setByPath('projectTitle', e.target.value, { recordHistory: false, reason: 'title' });
    });

    // Undo / Redo
    document.getElementById('undoBtn')?.addEventListener('click', () => this.store.undo());
    document.getElementById('redoBtn')?.addEventListener('click', () => this.store.redo());

    // Device & Zoom controls
    document.querySelectorAll('[data-device]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-device]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.previewBridge.setDevice(btn.dataset.device);
      });
    });

    document.querySelectorAll('[data-zoom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-zoom]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.previewBridge.setZoom(btn.dataset.zoom);
      });
    });

    // Click & Edit vs Interactive Preview mode
    const directBtn = document.getElementById('modeDirectEditBtn');
    const previewBtn = document.getElementById('modePreviewBtn');
    directBtn?.addEventListener('click', () => {
      directBtn.classList.add('active');
      previewBtn?.classList.remove('active');
      this.previewBridge.setEditMode(true);
      showToast('Click & Edit active — click any section or photo on canvas to open its Design panel', 'info', 2500);
    });
    previewBtn?.addEventListener('click', () => {
      previewBtn.classList.add('active');
      directBtn?.classList.remove('active');
      this.previewBridge.setEditMode(false);
      showToast('Interactive Preview — test links, buttons & case study popups', 'info', 2200);
    });

    // Direct canvas photo upload picker
    document.getElementById('canvasPhotoUploadInput')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const slot = this.pendingPhotoSlot || 'profilePic';
      const targetPath =
        slot === 'profilePic'
          ? 'photo.profilePic'
          : slot === 'aboutPic'
            ? 'photo.aboutPic'
            : slot;
      try {
        const res = await processImageFile(file);
        this.store.setByPath(targetPath, res.dataUrl);
        this.previewBridge.syncStateImmediate(this.store.state);
        if (this.activePanel === 'photos') {
          this.renderActivePanel();
        }
        showToast(`Photo updated (${res.width}x${res.height}, ${res.sizeKB}KB)`, 'success');
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    // Topbar actions
    document.getElementById('ambientFxBtn')?.addEventListener('click', (e) => {
      this.toggleAmbientCanvas(e.currentTarget);
    });

    document.getElementById('fullscreenBtn')?.addEventListener('click', () => {
      const stage = document.getElementById('previewStage');
      if (!document.fullscreenElement) {
        stage?.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    document.getElementById('openNewTabBtn')?.addEventListener('click', () => {
      try {
        const cleanHtml = extractCleanExportHtml(this.iframe, this.previewBridge.getActiveRawHtml());
        const blob = new Blob([cleanHtml], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank', 'noopener');
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    document.getElementById('saveCloudBtn')?.addEventListener('click', () => this.saveToServer());
    document.getElementById('exportMainBtn')?.addEventListener('click', () => this.openExportFlow());

    // Rail utilities: Import JSON & Reset
    document.getElementById('importProjectBtn')?.addEventListener('click', () => {
      const inp = document.getElementById('importJsonInput');
      if (inp) {
        inp.value = '';
        inp.click();
      }
    });

    document.getElementById('importJsonInput')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        this.store.replaceFromImport(parsed);
        const tpl = this.getActiveTemplate();
        await this.selectTemplate(tpl, { resetCustomColors: false, silent: true });
        showToast('Project backup imported!', 'success');
      } catch {
        showToast('Invalid portfolio JSON file.', 'error');
      }
    });

    document.getElementById('resetStudioBtn')?.addEventListener('click', () => {
      openStudioModal({
        title: 'Reset Workspace?',
        renderBody: () =>
          `<p style="color:#cbd5e1;line-height:1.6;">This clears your local edits and restores the default studio portfolio content. Uploaded photos in the current draft will be removed.</p>`,
        buttons: [
          { label: 'Cancel', className: 'btn-ghost' },
          {
            label: 'Reset Everything',
            className: 'btn-danger-outline',
            onClick: async () => {
              this.store.resetWorkspace();
              closeStudioModal();
              const tpl = this.getActiveTemplate();
              await this.selectTemplate(tpl, { resetCustomColors: false, silent: true });
              showToast('Workspace reset to default studio content', 'info');
            }
          }
        ]
      });
    });

    // Command Palette & Keyboard Shortcuts modal triggers
    document.getElementById('openPaletteBtn')?.addEventListener('click', () => this.openQuickPalette());
    document.getElementById('shortcutsHelpBtn')?.addEventListener('click', () => this.openShortcutsModal());

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      const mod = e.ctrlKey || e.metaKey;
      const inInput =
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName) ||
        document.activeElement?.isContentEditable;

      if (mod && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.openQuickPalette();
        return;
      }
      if (mod && e.key.toLowerCase() === 's') {
        e.preventDefault();
        this.saveToServer();
        return;
      }
      if (mod && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        this.openExportFlow();
        return;
      }
      if (mod && e.key.toLowerCase() === 'z' && !inInput) {
        e.preventDefault();
        if (e.shiftKey) this.store.redo();
        else this.store.undo();
        return;
      }
      if (inInput) return;

      if (e.key === '[' || e.key === ']') {
        e.preventDefault();
        this.stepSelectedSection(e.key === ']' ? 1 : -1);
      } else if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
        if (this.selectedTarget?.sectionId) {
          e.preventDefault();
          this.handleCanvasAction(
            e.key === 'ArrowUp' ? 'move-up' : 'move-down',
            this.selectedTarget.sectionId
          );
        }
      } else if (e.key === '?' && !mod) {
        e.preventDefault();
        this.openShortcutsModal();
      } else if (e.key === 'Escape' && this.activePanel === 'inspector') {
        this.openPanel(this.previousPanel || 'layers');
      }
    });

    window.addEventListener('resize', () => this.previewBridge.applyViewportLayout());
  }

  openPanel(panelId) {
    const aliasMap = {
      builder: ['design', 'builder'],
      photos: ['design', 'photos'],
      techstack: ['content', 'techstack'],
      sections: ['layers', null]
    };
    if (aliasMap[panelId]) {
      const [targetPanel, targetSub] = aliasMap[panelId];
      if (targetSub) this.subTabs[targetPanel] = targetSub;
      panelId = targetPanel;
    }

    if (panelId !== 'inspector') {
      this.selectedTarget = null;
      this.previewBridge.highlightSection(null);
      this.previousPanel = panelId;
    }
    this.activePanel = panelId;
    document.querySelectorAll('.rail-btn[data-panel]').forEach((b) => {
      const active = b.dataset.panel === panelId;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    this.drawerEl?.classList.remove('collapsed');
    if (window.innerWidth <= 960) {
      this.drawerBackdrop?.classList.add('visible');
    }

    const meta = PANEL_META[panelId] || PANEL_META.templates;
    const titleEl = document.getElementById('drawerTitle');
    const subEl = document.getElementById('drawerSubtitle');
    if (titleEl) titleEl.textContent = meta.title;
    if (subEl) subEl.textContent = meta.subtitle;

    this.renderCanvasBreadcrumb();
    this.renderActivePanel();
  }

  openInspectorForTarget(target) {
    if (!target) return;
    if (this.activePanel !== 'inspector') {
      this.previousPanel = this.activePanel;
    }
    this.selectedTarget = target;
    this.activePanel = 'inspector';

    document.querySelectorAll('.rail-btn[data-panel]').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });

    this.drawerEl?.classList.remove('collapsed');
    if (window.innerWidth <= 960) {
      this.drawerBackdrop?.classList.add('visible');
    }

    const titleEl = document.getElementById('drawerTitle');
    const subEl = document.getElementById('drawerSubtitle');
    if (titleEl) titleEl.textContent = getInspectorTitle(target, this.store.state);
    if (subEl) subEl.textContent = 'Section Design & Content Inspector';

    this.renderCanvasBreadcrumb();
    this.renderActivePanel();
  }

  renderCanvasBreadcrumb() {
    const bar = document.getElementById('canvasBreadcrumb');
    if (!bar) return;
    const tpl = this.getActiveTemplate();
    const sel = this.selectedTarget;
    const parts = [
      `<button type="button" class="crumb-item" data-crumb-panel="templates">Template: <strong>${escHtml(tpl?.name || 'Studio')}</strong></button>`
    ];

    if (sel?.sectionId) {
      parts.push('<span class="crumb-sep">›</span>');
      parts.push(
        `<button type="button" class="crumb-item active" data-crumb-sec="${escAttr(sel.sectionId)}">${escHtml(getInspectorTitle({ kind: sel.kind || 'section', sectionId: sel.sectionId }, this.store.state))}</button>`
      );
      if (sel.slot || sel.fieldPath) {
        parts.push('<span class="crumb-sep">›</span>');
        parts.push(
          `<span class="crumb-item">${escHtml(sel.slot ? `Photo (${sel.slot})` : sel.fieldPath)}</span>`
        );
      }
    } else {
      parts.push('<span class="crumb-sep">›</span>');
      parts.push(
        `<button type="button" class="crumb-item" data-crumb-panel="layers">Layers</button>`
      );
    }

    parts.push('<span class="crumb-spacer"></span>');
    parts.push(
      `<button type="button" class="crumb-item" id="crumbOpenCmdBtn" title="Quick Jump (Ctrl+K)"><i class="fas fa-magnifying-glass"></i> Command Palette</button>`
    );

    bar.innerHTML = parts.join('');
    bar.querySelectorAll('[data-crumb-panel]').forEach((btn) => {
      btn.addEventListener('click', () => this.openPanel(btn.dataset.crumbPanel));
    });
    bar.querySelectorAll('[data-crumb-sec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.openInspectorForTarget({ kind: 'section', sectionId: btn.dataset.crumbSec });
        this.previewBridge.highlightSection(btn.dataset.crumbSec, true);
      });
    });
    bar.querySelector('#crumbOpenCmdBtn')?.addEventListener('click', () => this.openQuickPalette());
  }

  stepSelectedSection(delta) {
    const order = this.store.state.sectionOrder || [];
    if (!order.length) return;
    const curId = this.selectedTarget?.sectionId;
    const idx = curId ? order.indexOf(curId) : -1;
    const nextIdx =
      idx < 0
        ? delta > 0
          ? 0
          : order.length - 1
        : (idx + delta + order.length) % order.length;
    const secId = order[nextIdx];
    this.openInspectorForTarget({ kind: 'section', sectionId: secId });
    this.previewBridge.highlightSection(secId, true);
  }

  handleCanvasAction(action, secId) {
    if (!secId) return;
    if (action === 'inspect') {
      const kind = secId === 'nav' || secId === 'footer' ? secId : 'section';
      this.openInspectorForTarget({ kind, sectionId: secId });
      return;
    }
    if (action === 'toggle-lock') {
      this.store.update((draft) => {
        draft.lockedSections = draft.lockedSections || {};
        draft.lockedSections[secId] = !draft.lockedSections[secId];
      });
      this.previewBridge.syncStateImmediate(this.store.state);
      this.renderActivePanel();
      const locked = Boolean(this.store.state.lockedSections?.[secId]);
      showToast(locked ? `Locked "${secId}"` : `Unlocked "${secId}"`, 'info');
      return;
    }
    if (action === 'toggle-hide') {
      this.store.update((draft) => {
        if (draft.sections[secId]) {
          draft.sections[secId].enabled = draft.sections[secId].enabled === false;
        }
        const cs = draft.customSections.find((c) => c.id === secId);
        if (cs) cs.enabled = cs.enabled === false;
      });
      this.previewBridge.syncStateImmediate(this.store.state);
      this.renderActivePanel();
      return;
    }
    if (action === 'move-up' || action === 'move-down') {
      const idx = (this.store.state.sectionOrder || []).indexOf(secId);
      if (idx < 0) return;
      const targetIdx = action === 'move-up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= this.store.state.sectionOrder.length) return;
      this.store.update((draft) => {
        const arr = draft.sectionOrder;
        [arr[idx], arr[targetIdx]] = [arr[targetIdx], arr[idx]];
      });
      this.previewBridge.syncStateImmediate(this.store.state);
      this.renderActivePanel();
      return;
    }
    if (action === 'duplicate') {
      const newId = duplicateSectionInStore(this.store, secId);
      if (newId) {
        this.previewBridge.syncStateImmediate(this.store.state);
        this.openInspectorForTarget({ kind: 'section', sectionId: newId });
        this.previewBridge.highlightSection(newId, true);
        showToast('Duplicated section as editable custom block!', 'success');
      }
    }
  }

  openQuickPalette() {
    const registry = buildCommandRegistry({
      templates: this.allTemplates,
      state: this.store.state
    });
    openCommandPalette({
      registry,
      onExecute: async (cmd) => {
        if (cmd.actionType === 'open-panel') {
          if (cmd.payload.subTab) {
            this.subTabs[cmd.payload.panel] = cmd.payload.subTab;
          }
          this.openPanel(cmd.payload.panel);
        } else if (cmd.actionType === 'inspect') {
          this.openInspectorForTarget(cmd.payload);
          this.previewBridge.highlightSection(cmd.payload.sectionId, true);
        } else if (cmd.actionType === 'select-template') {
          const tpl = this.allTemplates.find((t) => t.id === cmd.payload.templateId);
          if (tpl) await this.selectTemplate(tpl, { resetCustomColors: true });
        } else if (cmd.actionType === 'action') {
          const name = cmd.payload.name;
          if (name === 'start-diy') await this.startDiyScratchMode();
          else if (name === 'export') this.openExportFlow();
          else if (name === 'save-cloud') await this.saveToServer();
          else if (name === 'show-shortcuts') this.openShortcutsModal();
          else if (name === 'toggle-edit-mode') {
            const next = !this.previewBridge.editMode;
            this.previewBridge.setEditMode(next);
            document.getElementById('modeDirectEditBtn')?.classList.toggle('active', next);
            document.getElementById('modePreviewBtn')?.classList.toggle('active', !next);
          } else if (name === 'add-custom-section') {
            openCustomSectionModal({
              store: this.store,
              onSynced: () => {
                this.previewBridge.syncStateImmediate(this.store.state);
                this.openPanel('layers');
              }
            });
          }
        }
      }
    });
  }

  openShortcutsModal() {
    const shortcuts = [
      ['Ctrl / Cmd + K', 'Open Command Palette (jump to any template, section, or tool)'],
      ['[ / ]', 'Select previous or next page section in Canvas'],
      ['Alt + ↑ / ↓', 'Move selected section up or down'],
      ['Ctrl / Cmd + Z', 'Undo last edit'],
      ['Ctrl / Cmd + S', 'Save project to Cloud Storage'],
      ['Ctrl / Cmd + E', 'Open Export Portfolio modal'],
      ['Esc', 'Close overlay / Exit Inspector']
    ];
    openStudioModal({
      title: 'Studio Keyboard Shortcuts',
      renderBody: (bodyEl) => {
        bodyEl.innerHTML = `
          <div class="shortcuts-grid">
            ${shortcuts
              .map(
                ([k, d]) =>
                  `<div class="shortcut-row"><span>${d}</span><kbd class="cmd-kbd">${k}</kbd></div>`
              )
              .join('')}
          </div>
        `;
      },
      buttons: [{ label: 'Close', className: 'btn-ghost' }]
    });
  }

  openCompareTemplatesModal(compareTpl) {
    const current = this.getActiveTemplate();
    const renderCard = (tpl, badge) => {
      const catsText = (tpl.categories || []).join(', ') || 'portfolio';
      const archText = tpl.arch || tpl.layoutType || 'editorial';
      const navText = tpl.navStyle || 'default';
      const motionText = `${tpl.motion || 'subtle'} · ${tpl.complexity || 'balanced'}`;
      return `
      <div class="compare-col">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong>${escHtml(tpl.name)}</strong>
          <span class="tier-tag free" style="position:static;">${escHtml(badge)}</span>
        </div>
        <div class="field-hint">${escHtml(catsText)} · ${escHtml(archText)}</div>
        <div style="display:flex;gap:4px;">
          ${(tpl.palette || []).map((c) => `<span style="width:20px;height:20px;border-radius:5px;background:${escAttr(c)};border:1px solid rgba(255,255,255,0.2);"></span>`).join('')}
        </div>
        <p class="field-hint" style="margin:0;">${escHtml(tpl.description || '')}</p>
        <div style="font-size:0.78rem;color:#cbd5e1;">
          <div><strong>Navigation:</strong> ${escHtml(navText)}</div>
          <div><strong>Motion &amp; Density:</strong> ${escHtml(motionText)}</div>
          <div><strong>Access:</strong> Free Unlimited Export</div>
        </div>
        <button type="button" class="btn-primary cmp-use-btn" data-cmp-select="${escAttr(tpl.id)}" style="justify-content:center;font-size:0.78rem;">
          Use "${escHtml(tpl.name)}"
        </button>
      </div>
    `;
    };

    openStudioModal({
      title: `Compare Designs: ${current.name} vs ${compareTpl.name}`,
      renderBody: (bodyEl) => {
        bodyEl.innerHTML = `<div class="compare-grid">${renderCard(current, 'ACTIVE')}${renderCard(compareTpl, 'CANDIDATE')}</div>`;
        bodyEl.querySelectorAll('.cmp-use-btn').forEach((btn) => {
          btn.addEventListener('click', async () => {
            const target =
              btn.dataset.cmpSelect === this.diyCanvas.id
                ? this.diyCanvas
                : this.allTemplates.find((t) => t.id === btn.dataset.cmpSelect);
            closeStudioModal();
            if (target) await this.selectTemplate(target, { resetCustomColors: true });
          });
        });
      },
      buttons: [{ label: 'Done', className: 'btn-ghost' }]
    });
  }

  renderActivePanel() {
    if (!this.drawerBody) return;
    const activeTemplate = this.getActiveTemplate();
    const syncPreview = () => this.previewBridge.syncStateDebounced(this.store.state, 65);
    const rerender = () => this.renderActivePanel();
    const editSection = (secId) => {
      openSectionEditorModal(secId, this.store, () => {
        this.previewBridge.syncStateImmediate(this.store.state);
        this.renderActivePanel();
      });
    };

    if (this.activePanel === 'templates') {
      renderTemplatesPanel(this.drawerBody, {
        templates: this.allTemplates,
        activeTemplateId: this.store.state.templateId,
        isScratchMode: this.store.state.buildMode === 'scratch',
        filters: this.filters,
        favorites: this.favorites,
        recents: this.recents,
        onFilterChange: (patch) => {
          this.filters = { ...this.filters, ...patch };
          this.renderActivePanel();
          if (patch.search !== undefined) {
            const inp = this.drawerBody?.querySelector('#tplSearchInput');
            if (inp) {
              inp.focus();
              const len = inp.value.length;
              inp.setSelectionRange(len, len);
            }
          }
        },
        onSelectTemplate: (tpl) => this.selectTemplate(tpl, { resetCustomColors: true }),
        onToggleFavorite: (tplId) => {
          const idx = this.favorites.indexOf(tplId);
          if (idx >= 0) this.favorites.splice(idx, 1);
          else this.favorites.unshift(tplId);
          saveJsonPref('kpb_tpl_favorites', this.favorites);
          this.renderActivePanel();
        },
        onCompareTemplate: (tpl) => this.openCompareTemplatesModal(tpl),
        onStartDiyScratch: () => this.startDiyScratchMode()
      });
    } else if (this.activePanel === 'design') {
      const sub = this.subTabs.design || 'theme';
      this.drawerBody.innerHTML = `${renderSubTabsHtml(
        [
          { id: 'theme', label: 'Theme', icon: 'fas fa-palette' },
          { id: 'builder', label: 'Builder Engine', icon: 'fas fa-sliders' },
          { id: 'photos', label: 'Photos', icon: 'fas fa-camera-retro' }
        ],
        sub
      )}<div id="drawerSubHost"></div>`;
      bindSubTabs(this.drawerBody, (next) => {
        this.subTabs.design = next;
        this.renderActivePanel();
      });
      const subHost = this.drawerBody.querySelector('#drawerSubHost');
      if (sub === 'builder') {
        renderBuilderPanel(subHost, {
          state: this.store.state,
          store: this.store,
          isScratchMode: this.store.state.buildMode === 'scratch',
          onPreviewSync: syncPreview,
          onRerender: rerender,
          onSwitchToScratch: () => this.startDiyScratchMode()
        });
      } else if (sub === 'photos') {
        renderPhotosPanel(subHost, {
          state: this.store.state,
          store: this.store,
          onPreviewSync: syncPreview,
          onRerender: rerender
        });
      } else {
        renderDesignPanel(subHost, {
          state: this.store.state,
          store: this.store,
          onPreviewSync: syncPreview,
          onRerender: rerender
        });
      }
    } else if (this.activePanel === 'content') {
      const sub = this.subTabs.content || 'copy';
      this.drawerBody.innerHTML = `${renderSubTabsHtml(
        [
          { id: 'copy', label: 'Profile & Copy', icon: 'fas fa-pen-nib' },
          { id: 'techstack', label: 'Tech Stack', icon: 'fas fa-code' }
        ],
        sub
      )}<div id="drawerSubHost"></div>`;
      bindSubTabs(this.drawerBody, (next) => {
        this.subTabs.content = next;
        this.renderActivePanel();
      });
      const subHost = this.drawerBody.querySelector('#drawerSubHost');
      if (sub === 'techstack') {
        renderTechStackPanel(subHost, {
          state: this.store.state,
          store: this.store,
          onPreviewSync: syncPreview,
          onRerender: rerender
        });
      } else {
        renderContentPanel(subHost, {
          state: this.store.state,
          store: this.store,
          onPreviewSync: syncPreview,
          onOpenSectionModal: editSection
        });
      }
    } else if (this.activePanel === 'inspector') {
      renderSectionInspectorPanel(this.drawerBody, {
        target: this.selectedTarget,
        state: this.store.state,
        store: this.store,
        onPreviewSync: syncPreview,
        onRerender: () => {
          this.renderCanvasBreadcrumb();
          rerender();
        },
        onBack: () => this.openPanel(this.previousPanel || 'layers'),
        onOpenPanel: (pid) => this.openPanel(pid),
        onOpenSectionModal: editSection,
        onSelectSectionTarget: (nextTarget) => {
          this.openInspectorForTarget(nextTarget);
          this.previewBridge.highlightSection(nextTarget.sectionId, false);
        }
      });
    } else if (this.activePanel === 'layers') {
      renderLayersPanel(this.drawerBody, {
        state: this.store.state,
        store: this.store,
        selectedSectionId: this.selectedTarget?.sectionId || null,
        onPreviewSync: syncPreview,
        onEditSection: (secId) => {
          this.openInspectorForTarget({ kind: 'section', sectionId: secId });
          this.previewBridge.highlightSection(secId, true);
        },
        onInspectTarget: (target) => {
          this.openInspectorForTarget(target);
          this.previewBridge.highlightSection(target.sectionId, true);
        },
        onAddCustomSection: () =>
          openCustomSectionModal({
            store: this.store,
            onSynced: () => {
              this.previewBridge.syncStateImmediate(this.store.state);
              this.renderActivePanel();
            }
          }),
        onRerender: rerender
      });
    }
  }

  async startDiyScratchMode() {
    await this.selectTemplate(this.diyCanvas, { resetCustomColors: true });
    this.openPanel('builder');
  }

  async selectTemplate(tpl, { resetCustomColors = false, silent = false } = {}) {
    if (!tpl) return;
    const isDiy = tpl.id === 'scratch-canvas' || tpl.isDiy || tpl.tier === 'diy';
    if (!isDiy && tpl.id) {
      this.recents = [tpl.id, ...this.recents.filter((id) => id !== tpl.id)].slice(0, 6);
      saveJsonPref('kpb_tpl_recents', this.recents);
    }
    this.store.update(
      (draft) => {
        draft.buildMode = isDiy ? 'scratch' : 'template';
        draft.templateId = tpl.id;
        draft.templateFolder = tpl.folder || 'templates';
        if (resetCustomColors) {
          draft.theme.useCustomColors = false;
        }
      },
      { recordHistory: !silent, reason: silent ? 'init-template' : 'switch-template' }
    );
    this.updateActiveTemplatePill(tpl);
    this.renderCanvasBreadcrumb();
    if (this.activePanel === 'templates') {
      this.renderActivePanel();
    }
    try {
      await this.previewBridge.loadTemplate(tpl, this.store.state);
      if (!silent) {
        showToast(isDiy ? 'Loaded DIY Scratch Canvas' : `Loaded "${tpl.name}"`, 'success', 2200);
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  updateActiveTemplatePill(tpl) {
    const pill = document.getElementById('activeTemplatePill');
    if (!pill || !tpl) return;
    const isDiy = tpl.id === 'scratch-canvas' || tpl.isDiy || tpl.tier === 'diy';
    pill.textContent = `${tpl.name} · ${isDiy ? 'DIY FREE' : 'FREE'}`;
  }

  updateHistoryButtons() {
    const undoBtn = document.getElementById('undoBtn');
    const redoBtn = document.getElementById('redoBtn');
    if (undoBtn) undoBtn.disabled = !this.store.canUndo();
    if (redoBtn) redoBtn.disabled = !this.store.canRedo();
  }

  syncProjectTitleInput() {
    const inp = document.getElementById('projectTitleInput');
    if (inp && document.activeElement !== inp) {
      inp.value = this.store.state.projectTitle || 'My Studio Portfolio';
    }
  }

  async saveToServer() {
    try {
      const res = await this.store.saveToServer();
      const shareUrl = `${window.location.origin}/index.html?id=${encodeURIComponent(res.id)}`;
      showToast('Saved to cloud storage!', 'success');
      const pill = document.getElementById('autosavePill');
      if (pill) pill.innerHTML = `<i class="fas fa-cloud"></i> Saved (${res.id.slice(0, 6)})`;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(shareUrl).catch(() => {});
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  }

  openExportFlow() {
    const tpl = this.getActiveTemplate();

    let cleanHtml;
    try {
      cleanHtml = extractCleanExportHtml(this.iframe, this.previewBridge.getActiveRawHtml());
    } catch (err) {
      showToast(err.message, 'error');
      return;
    }

    openStudioModal({
      title: 'Export Portfolio Package',
      renderBody: (bodyEl) => {
        bodyEl.innerHTML = `
          <div style="display:grid;gap:12px;">
            <div class="checkout-box" style="border-color:rgba(16,185,129,0.35);">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <strong>Clean Production Bundle (.zip)</strong>
                <span class="tier-tag free" style="position:static;">Multi-Stack</span>
              </div>
              <div class="field-group" style="margin-bottom:10px;">
                <label class="field-label">Target Tech Stack Kit</label>
                <select class="studio-select" id="exportStackFormatSelect">
                  <option value="standalone">All-in-One Standalone HTML5 (index.html + contact.php)</option>
                  <option value="html-css-js">Modular HTML5 + CSS3 + JS Split (index.html + styles.css + script.js)</option>
                  <option value="php-kit">PHP 8 Modular Full-Stack Kit (index.php + includes/ + styles.css + script.js)</option>
                </select>
              </div>
              <p class="field-hint" style="margin-bottom:10px;">
                Clean watermark-free code with embedded compressed photos, Builder Engine CSS, Tech Stack section, and <code>portfolio-project.json</code> backup.
              </p>
              <button type="button" class="btn-primary" id="doExportZipBtn" style="width:100%;justify-content:center;">
                <i class="fas fa-file-archive"></i> Download Deployment ZIP
              </button>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
              <div class="crud-card" style="margin-bottom:0;">
                <strong style="font-size:0.86rem;">Single HTML File</strong>
                <p class="field-hint" style="margin:4px 0 10px;">Self-contained HTML ready for Netlify / Vercel drop.</p>
                <button type="button" class="btn-ghost" id="doExportHtmlBtn" style="width:100%;justify-content:center;">
                  <i class="fas fa-code"></i> Download .html
                </button>
              </div>
              <div class="crud-card" style="margin-bottom:0;">
                <strong style="font-size:0.86rem;">Project Backup JSON</strong>
                <p class="field-hint" style="margin:4px 0 10px;">Re-import anytime in Studio to edit later.</p>
                <button type="button" class="btn-ghost" id="doExportJsonBtn" style="width:100%;justify-content:center;">
                  <i class="fas fa-file-export"></i> Download .json
                </button>
              </div>
            </div>
          </div>
        `;

        bodyEl.querySelector('#doExportZipBtn')?.addEventListener('click', async () => {
          const stackFormat = bodyEl.querySelector('#exportStackFormatSelect')?.value || 'standalone';
          await downloadZipPackage(this.store.state, cleanHtml, tpl.name, stackFormat);
          trackPortfolioExport(stackFormat);
          showToast(`Exported ${stackFormat} deployment ZIP!`, 'success');
        });
        bodyEl.querySelector('#doExportHtmlBtn')?.addEventListener('click', () => {
          downloadStandaloneHtml(this.store.state, cleanHtml);
          trackPortfolioExport('html');
          showToast('Exported standalone HTML!', 'success');
        });
        bodyEl.querySelector('#doExportJsonBtn')?.addEventListener('click', () => {
          downloadProjectJson(this.store.state);
          trackPortfolioExport('json');
          showToast('Exported project JSON backup!', 'success');
        });
      },
      buttons: [{ label: 'Done', className: 'btn-ghost' }]
    });
  }

  toggleAmbientCanvas(btn) {
    const canvas = document.getElementById('ambientCanvas');
    if (!canvas) return;
    this.ambientActive = !this.ambientActive;
    canvas.classList.toggle('active', this.ambientActive);
    btn?.setAttribute('aria-pressed', this.ambientActive ? 'true' : 'false');

    if (!this.ambientActive) {
      cancelAnimationFrame(this.ambientRaf);
      this.ambientRaf = null;
      return;
    }

    const ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    const dots = Array.from({ length: 42 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 0.8
    }));
    const tick = () => {
      if (!this.ambientActive) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#a78bfa';
      for (const d of dots) {
        d.x = (d.x + d.vx + canvas.width) % canvas.width;
        d.y = (d.y + d.vy + canvas.height) % canvas.height;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      this.ambientRaf = requestAnimationFrame(tick);
    };
    tick();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const app = new PortfolioStudioApp();
  app.init();
});
