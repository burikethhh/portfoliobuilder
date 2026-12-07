export class PreviewBridge {
  constructor(
    iframe,
    {
      onStatusChange,
      onInlineEdit,
      onRequestPhoto,
      onSelectSection,
      onInspectTarget,
      onCanvasAction
    } = {}
  ) {
    this.iframe = iframe;
    this.onStatusChange = onStatusChange || (() => {});
    this.onInlineEdit = onInlineEdit || (() => {});
    this.onRequestPhoto = onRequestPhoto || (() => {});
    this.onSelectSection = onSelectSection || (() => {});
    this.onInspectTarget = onInspectTarget || (() => {});
    this.onCanvasAction = onCanvasAction || (() => {});
    this.rawCache = new Map();
    this.isReady = false;
    this.pendingState = null;
    this.currentTemplateMeta = null;
    this.syncTimer = null;
    this.device = 'desktop';
    this.zoom = 'fit';
    this.editMode = true;

    window.addEventListener('message', (event) => {
      const msg = event.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'builder-ready') {
        this.isReady = true;
        this.onStatusChange(true, this.editMode ? 'Click & Edit Active' : 'Interactive Preview');
        if (this.pendingState) {
          this.post('builder-hydrate', { state: this.pendingState, editMode: this.editMode });
        }
      } else if (msg.type === 'builder-inline-edit') {
        this.onInlineEdit(msg.path, msg.value);
      } else if (msg.type === 'builder-request-photo') {
        this.onRequestPhoto(msg.slot);
      } else if (msg.type === 'builder-select-section') {
        this.onSelectSection(msg.sectionId);
      } else if (msg.type === 'builder-inspect') {
        this.onInspectTarget(msg.target);
      } else if (msg.type === 'builder-action') {
        this.onCanvasAction(msg.action, msg.sectionId);
      }
    });
  }

  highlightSection(sectionId, scroll = false) {
    this.post('builder-highlight-section', { sectionId: sectionId || null, scroll: Boolean(scroll) });
  }

  post(type, payload = {}) {
    if (!this.iframe?.contentWindow) return;
    this.iframe.contentWindow.postMessage({ type, ...payload }, '*');
  }

  setEditMode(enabled) {
    this.editMode = Boolean(enabled);
    this.post('builder-set-mode', { editMode: this.editMode });
    this.onStatusChange(this.isReady, this.editMode ? 'Click & Edit Active' : 'Interactive Preview');
  }

  async fetchTemplateRaw(templateMeta) {
    const key = `${templateMeta.folder}/${templateMeta.file}`;
    if (this.rawCache.has(key)) {
      return this.rawCache.get(key);
    }
    const response = await fetch(`/${key}`, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`Failed to fetch ${key} (${response.status})`);
    }
    const text = await response.text();
    this.rawCache.set(key, text);
    return text;
  }

  async loadTemplate(templateMeta, state) {
    this.currentTemplateMeta = templateMeta;
    this.isReady = false;
    this.pendingState = structuredClone(state);
    this.onStatusChange(false, `Loading ${templateMeta.name}...`);

    const rawHtml = await this.fetchTemplateRaw(templateMeta);

    await new Promise((resolve) => {
      let resolved = false;
      const done = () => {
        if (resolved) return;
        resolved = true;
        resolve();
      };

      this.iframe.addEventListener(
        'load',
        () => {
          setTimeout(() => {
            if (!this.isReady) {
              this.post('builder-ping');
            }
            if (this.pendingState) {
              this.post('builder-hydrate', {
                state: this.pendingState,
                editMode: this.editMode
              });
              this.isReady = true;
              this.onStatusChange(true, this.editMode ? 'Click & Edit Active' : 'Interactive Preview');
            }
            done();
          }, 80);
        },
        { once: true }
      );

      this.iframe.srcdoc = rawHtml;
      setTimeout(done, 1200);
    });
  }

  syncStateDebounced(state, delay = 90) {
    this.pendingState = structuredClone(state);
    clearTimeout(this.syncTimer);
    this.syncTimer = setTimeout(() => {
      if (this.isReady) {
        this.post('builder-hydrate', { state: this.pendingState, editMode: this.editMode });
      }
    }, delay);
  }

  syncStateImmediate(state) {
    this.pendingState = structuredClone(state);
    clearTimeout(this.syncTimer);
    if (this.isReady) {
      this.post('builder-hydrate', { state: this.pendingState, editMode: this.editMode });
    }
  }

  applyViewportLayout() {
    const shell = document.getElementById('previewFrameShell');
    const wrap = document.getElementById('canvasViewportWrap');
    const readout = document.getElementById('deviceReadout');
    if (!shell || !wrap) return;

    shell.classList.remove('desktop', 'tablet', 'mobile');
    shell.classList.add(this.device);

    const labels = {
      desktop: 'Desktop · Full Width',
      tablet: 'Tablet · 768 × 1024',
      mobile: 'Mobile · 375 × 812'
    };
    if (readout) readout.textContent = labels[this.device] || labels.desktop;

    let scale = 1;
    if (this.zoom === 'fit') {
      if (this.device !== 'desktop') {
        const targetW = this.device === 'tablet' ? 788 : 395;
        const availW = Math.max(300, wrap.clientWidth - 40);
        scale = Math.min(1, availW / targetW);
      }
    } else {
      scale = Number(this.zoom) || 1;
    }

    shell.style.transform = scale === 1 ? '' : `scale(${scale.toFixed(3)})`;
  }

  setDevice(device) {
    this.device = device;
    this.applyViewportLayout();
  }

  setZoom(zoom) {
    this.zoom = zoom;
    this.applyViewportLayout();
  }

  getActiveRawHtml() {
    if (!this.currentTemplateMeta) return '';
    const key = `${this.currentTemplateMeta.folder}/${this.currentTemplateMeta.file}`;
    return this.rawCache.get(key) || '';
  }
}
