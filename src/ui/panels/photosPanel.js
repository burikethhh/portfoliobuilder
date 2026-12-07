import { processImageFile } from '../../utils/imageProcessor.js';
import {
  DEFAULT_PORTRAIT_SVG,
  DEFAULT_ABOUT_PHOTO_SVG,
  CASE_STUDY_COVERS
} from '../../shared/defaultMedia.js';
import { showToast } from '../modals.js';
import { escAttr, escHtml, FILTER_CSS_MAP } from './utils.js';

export function renderPhotosPanel(container, { state, store, onPreviewSync, onRerender }) {
  const photo = state.photo || {};
  const hero = state.hero || {};
  const projects = Array.isArray(state.projects) ? state.projects : [];
  const previewCssFilter = FILTER_CSS_MAP[photo.filter || 'none'] || 'none';
  const portraitThumbStyle = `object-position:${photo.posX ?? 50}% ${photo.posY ?? 20}%;transform:scale(${photo.zoom ?? 1});filter:${previewCssFilter};`;
  const urlFieldValue =
    photo.profilePic && !String(photo.profilePic).startsWith('data:') ? photo.profilePic : '';

  const shapes = [
    { id: 'auto', label: 'Template Auto' },
    { id: 'portrait', label: '3:4 Portrait' },
    { id: 'editorial', label: '4:5 Editorial' },
    { id: 'square', label: '1:1 Square' },
    { id: 'circle', label: 'Circle' },
    { id: 'arch', label: 'Editorial Arch' }
  ];

  const filters = [
    { id: 'none', label: 'Natural' },
    { id: 'bw', label: 'Editorial B&W' },
    { id: 'moody', label: 'Film Moody' },
    { id: 'warm', label: 'Warm Golden' },
    { id: 'soft', label: 'Soft Studio' }
  ];

  container.innerHTML = `
    <div class="panel-section">
      <div class="panel-heading">Hero Portrait Photo</div>
      <div class="photo-dropzone" id="heroPhotoDropzone">
        <div class="photo-preview-row">
          <div style="width:68px;height:82px;overflow:hidden;border-radius:10px;border:1px solid var(--border-strong);flex-shrink:0;background:var(--bg-input);">
            <img src="${escAttr(photo.profilePic || DEFAULT_PORTRAIT_SVG)}" alt="Hero Portrait" class="photo-thumb-lg" id="heroPhotoPreviewImg" style="border:none;border-radius:0;${portraitThumbStyle}">
          </div>
          <div style="flex:1;min-width:0;display:grid;gap:6px;">
            <label class="btn-primary" style="cursor:pointer;justify-content:center;width:100%;">
              <i class="fas fa-upload"></i> Upload Portrait
              <input type="file" id="heroPhotoFileInput" accept="image/jpeg,image/png,image/webp,image/gif" hidden>
            </label>
            <button type="button" class="btn-ghost" id="resetHeroPhotoBtn" style="width:100%;justify-content:center;font-size:0.76rem;padding:0.35rem 0.6rem;">
              Reset Default Portrait
            </button>
          </div>
        </div>
        <div style="font-size:0.72rem;color:var(--text-muted);text-align:center;">
          Drag &amp; drop a photo here, or click any photo on canvas. Auto-compressed &amp; embedded inside exports.
        </div>
      </div>
    </div>

    <div class="field-group">
      <label class="field-label">Or Paste Portrait Image URL</label>
      <div style="display:flex;gap:6px;">
        <input type="url" class="studio-input" id="heroPhotoUrlInput" value="${escAttr(urlFieldValue)}" placeholder="https://images.unsplash.com/...">
        <button type="button" class="btn-ghost" id="applyPhotoUrlBtn">Apply</button>
      </div>
    </div>

    <div class="field-group">
      <label class="field-label">Photo Caption / Stamp</label>
      <input type="text" class="studio-input" data-path="hero.photoCaption" id="photoCaptionInput" value="${escAttr(hero.photoCaption || '')}" placeholder="e.g., 35mm Portrait · Manila">
    </div>

    <div class="panel-section">
      <div class="panel-heading">Portrait Frame Shape</div>
      <div class="photo-shape-grid">
        ${shapes
          .map(
            (sh) => `<button type="button" class="pill-tab ${(photo.shape || 'auto') === sh.id ? 'active' : ''}" data-photo-shape="${sh.id}">${sh.label}</button>`
          )
          .join('')}
      </div>
    </div>

    <div class="panel-section">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
        <div class="panel-heading" style="margin-bottom:0;">Focal Point &amp; Crop Zoom</div>
        <button type="button" class="mini-pill-btn" id="resetFramingBtn">Reset Framing</button>
      </div>
      <div class="field-group">
        <label class="field-label">Horizontal Focal X <span class="field-hint" id="posXVal">${photo.posX ?? 50}%</span></label>
        <input type="range" class="studio-range" id="posXRange" min="0" max="100" value="${photo.posX ?? 50}">
      </div>
      <div class="field-group">
        <label class="field-label">Vertical Focal Y (Headroom) <span class="field-hint" id="posYVal">${photo.posY ?? 20}%</span></label>
        <input type="range" class="studio-range" id="posYRange" min="0" max="100" value="${photo.posY ?? 20}">
      </div>
      <div class="field-group">
        <label class="field-label">Zoom Scale <span class="field-hint" id="zoomPhotoVal">${Number(photo.zoom ?? 1).toFixed(2)}x</span></label>
        <input type="range" class="studio-range" id="zoomPhotoRange" min="1" max="1.8" step="0.05" value="${photo.zoom ?? 1}">
      </div>
    </div>

    <div class="panel-section">
      <div class="panel-heading">Color Grade &amp; Filter</div>
      <div class="photo-filter-pills">
        ${filters
          .map(
            (fl) => `<button type="button" class="chip-btn ${(photo.filter || 'none') === fl.id ? 'active' : ''}" data-photo-filter="${fl.id}">${fl.label}</button>`
          )
          .join('')}
      </div>
    </div>

    <div class="panel-section">
      <div class="panel-heading">Secondary About / Studio Photo</div>
      <div class="avatar-upload-box">
        <img src="${escAttr(photo.aboutPic || DEFAULT_ABOUT_PHOTO_SVG)}" alt="About Section Photo" class="avatar-thumb" id="aboutPhotoPreviewImg" style="object-position:${photo.posX ?? 50}% ${photo.posY ?? 20}%;filter:${previewCssFilter};">
        <div style="display:grid;gap:6px;flex:1;">
          <label class="btn-ghost" style="cursor:pointer;justify-content:center;">
            <i class="fas fa-image"></i> Upload About Photo
            <input type="file" id="aboutPhotoFileInput" accept="image/jpeg,image/png,image/webp,image/gif" hidden>
          </label>
          <div style="display:flex;gap:6px;">
            <button type="button" class="mini-pill-btn" id="syncAboutFromHeroBtn" style="flex:1;justify-content:center;">Use Portrait</button>
            <button type="button" class="mini-pill-btn" id="resetAboutPhotoBtn" style="flex:1;justify-content:center;">Default</button>
          </div>
        </div>
      </div>
    </div>

    <div class="panel-section">
      <div class="panel-heading">Case Study Cover Photos (${projects.length})</div>
      <div id="projectPhotoList">
        ${projects
          .map(
            (proj, idx) => `
          <div class="project-photo-row">
            <img src="${escAttr(proj.image || CASE_STUDY_COVERS[idx % CASE_STUDY_COVERS.length])}" alt="${escAttr(proj.title)}">
            <div style="flex:1;min-width:0;">
              <div style="font-size:0.78rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escHtml(proj.title || `Project ${idx + 1}`)}</div>
              <div style="font-size:0.7rem;color:var(--text-muted);">${escHtml(proj.category || 'Case Study')}</div>
            </div>
            <label class="mini-icon-btn" title="Upload cover photo" style="cursor:pointer;width:auto;padding:0 8px;gap:4px;font-size:0.72rem;">
              <i class="fas fa-camera"></i>
              <input type="file" class="proj-cover-input" data-proj-idx="${idx}" accept="image/jpeg,image/png,image/webp,image/gif" hidden>
            </label>
            <button type="button" class="mini-icon-btn reset-proj-cover-btn" data-proj-idx="${idx}" title="Reset cover">
              <i class="fas fa-undo"></i>
            </button>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;

  const applyUploadedSlot = async (file, slotPath, label) => {
    try {
      const processed = await processImageFile(file);
      store.setByPath(slotPath, processed.dataUrl);
      onPreviewSync();
      onRerender();
      showToast(`${label} updated (${processed.width}x${processed.height}, ${processed.sizeKB}KB)`, 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const dropzone = container.querySelector('#heroPhotoDropzone');
  if (dropzone) {
    ['dragenter', 'dragover'].forEach((ev) => {
      dropzone.addEventListener(ev, (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
      });
    });
    ['dragleave', 'drop'].forEach((ev) => {
      dropzone.addEventListener(ev, (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
      });
    });
    dropzone.addEventListener('drop', (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file) applyUploadedSlot(file, 'photo.profilePic', 'Hero Portrait');
    });
  }

  container.querySelector('#heroPhotoFileInput')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) applyUploadedSlot(file, 'photo.profilePic', 'Hero Portrait');
  });

  container.querySelector('#resetHeroPhotoBtn')?.addEventListener('click', () => {
    store.setByPath('photo.profilePic', DEFAULT_PORTRAIT_SVG);
    onPreviewSync();
    onRerender();
    showToast('Hero portrait reset to studio default', 'info');
  });

  container.querySelector('#applyPhotoUrlBtn')?.addEventListener('click', () => {
    const val = container.querySelector('#heroPhotoUrlInput')?.value.trim();
    if (!val) {
      showToast('Paste a valid image URL first', 'error');
      return;
    }
    store.setByPath('photo.profilePic', val);
    onPreviewSync();
    onRerender();
    showToast('Portrait URL applied!', 'success');
  });

  container.querySelector('#photoCaptionInput')?.addEventListener('input', (e) => {
    store.setByPath('hero.photoCaption', e.target.value);
    onPreviewSync();
  });

  container.querySelectorAll('[data-photo-shape]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.setByPath('photo.shape', btn.dataset.photoShape);
      onPreviewSync();
      onRerender();
    });
  });

  container.querySelectorAll('[data-photo-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.setByPath('photo.filter', btn.dataset.photoFilter);
      onPreviewSync();
      onRerender();
    });
  });

  const refreshThumbLiveStyle = () => {
    const p = store.state.photo || {};
    const style = `object-position:${p.posX ?? 50}% ${p.posY ?? 20}%;transform:scale(${p.zoom ?? 1});filter:${FILTER_CSS_MAP[p.filter || 'none'] || 'none'};`;
    const thumb = container.querySelector('#heroPhotoPreviewImg');
    if (thumb) thumb.setAttribute('style', `border:none;border-radius:0;${style}`);
  };

  container.querySelector('#posXRange')?.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    store.setByPath('photo.posX', val);
    const lbl = container.querySelector('#posXVal');
    if (lbl) lbl.textContent = `${val}%`;
    refreshThumbLiveStyle();
    onPreviewSync();
  });

  container.querySelector('#posYRange')?.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    store.setByPath('photo.posY', val);
    const lbl = container.querySelector('#posYVal');
    if (lbl) lbl.textContent = `${val}%`;
    refreshThumbLiveStyle();
    onPreviewSync();
  });

  container.querySelector('#zoomPhotoRange')?.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    store.setByPath('photo.zoom', val);
    const lbl = container.querySelector('#zoomPhotoVal');
    if (lbl) lbl.textContent = `${val.toFixed(2)}x`;
    refreshThumbLiveStyle();
    onPreviewSync();
  });

  container.querySelector('#resetFramingBtn')?.addEventListener('click', () => {
    store.update((d) => {
      d.photo.posX = 50;
      d.photo.posY = 20;
      d.photo.zoom = 1;
      d.photo.filter = 'none';
      d.photo.shape = 'auto';
    });
    onPreviewSync();
    onRerender();
    showToast('Framing & filter reset', 'info');
  });

  container.querySelector('#aboutPhotoFileInput')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) applyUploadedSlot(file, 'photo.aboutPic', 'About Photo');
  });

  container.querySelector('#syncAboutFromHeroBtn')?.addEventListener('click', () => {
    store.setByPath('photo.aboutPic', store.state.photo.profilePic);
    onPreviewSync();
    onRerender();
    showToast('About photo synced from hero portrait', 'success');
  });

  container.querySelector('#resetAboutPhotoBtn')?.addEventListener('click', () => {
    store.setByPath('photo.aboutPic', DEFAULT_ABOUT_PHOTO_SVG);
    onPreviewSync();
    onRerender();
    showToast('About photo reset', 'info');
  });

  container.querySelectorAll('.proj-cover-input').forEach((inp) => {
    inp.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      const idx = Number(inp.dataset.projIdx);
      if (file && Number.isInteger(idx)) {
        applyUploadedSlot(file, `projects.${idx}.image`, `Project ${idx + 1} Cover`);
      }
    });
  });

  container.querySelectorAll('.reset-proj-cover-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.projIdx);
      if (!Number.isInteger(idx)) return;
      store.setByPath(`projects.${idx}.image`, CASE_STUDY_COVERS[idx % CASE_STUDY_COVERS.length]);
      onPreviewSync();
      onRerender();
      showToast('Project cover reset to studio mockup', 'info');
    });
  });
}
