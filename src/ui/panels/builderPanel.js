import { FONT_OPTIONS } from '../../state/store.js';
import { processImageFile } from '../../utils/imageProcessor.js';
import { showToast } from '../modals.js';
import { escAttr, escHtml } from './utils.js';

export function renderBuilderPanel(
  container,
  { state, store, isScratchMode, onPreviewSync, onRerender, onSwitchToScratch }
) {
  const b = state.builder || {};

  const heroLayouts = [
    { id: 'default', label: 'Template Native' },
    { id: 'split-right', label: 'Split Right' },
    { id: 'split-left', label: 'Split Left' },
    { id: 'centered', label: 'Centered Hero' },
    { id: '3d-stage', label: '3D Stage Tilt' },
    { id: 'bento', label: 'Framed Bento' },
    { id: 'editorial-band', label: 'Big Poster Type' }
  ];

  const bgPatterns = [
    { id: 'default', label: 'Native BG' },
    { id: 'none', label: 'Clean Solid' },
    { id: 'grid', label: 'Architect Grid' },
    { id: 'dots', label: 'Dot Matrix' },
    { id: 'mesh', label: 'Aurora Mesh' },
    { id: 'perspective3d', label: '3D Laser Grid' },
    { id: 'grain', label: 'Film Grain' },
    { id: 'diagonal', label: 'Diagonal Hatch' }
  ];

  container.innerHTML = `
    <div class="diy-banner-card">
      <div class="diy-banner-head">
        <strong style="font-size:0.84rem;">${isScratchMode ? 'DIY Scratch Mode Active' : 'Template Customizer Active'}</strong>
        <span class="tier-tag free" style="position:static;">
          ${isScratchMode ? 'DIY CANVAS · FREE' : 'FREE TEMPLATE'}
        </span>
      </div>
      <p class="field-hint" style="color:#cbd5e1;">
        ${
          isScratchMode
            ? 'Every control shapes your custom scratch canvas directly for unlimited free export.'
            : 'Adjust any control below on top of this template — or switch to the Blank DIY Canvas.'
        }
      </p>
      ${
        !isScratchMode
          ? `<button type="button" class="btn-ghost" id="builderGoScratchBtn" style="width:100%;justify-content:center;font-size:0.78rem;">Switch to Blank DIY Canvas</button>`
          : ''
      }
    </div>

    <div class="panel-section">
      <div class="panel-heading">1. Hero Layout Architect</div>
      <div class="builder-preset-grid">
        ${heroLayouts
          .map(
            (hl) => `<button type="button" class="pill-tab ${(b.heroLayout || 'default') === hl.id ? 'active' : ''}" data-hero-layout="${hl.id}">${hl.label}</button>`
          )
          .join('')}
      </div>
    </div>

    <div class="panel-section">
      <div class="panel-heading">2. Background Texture &amp; Wallpaper</div>
      <div class="builder-preset-grid" style="margin-bottom:10px;">
        ${bgPatterns
          .map(
            (pat) => `<button type="button" class="pill-tab ${(b.bgPattern || 'default') === pat.id ? 'active' : ''}" data-bg-pat="${pat.id}">${pat.label}</button>`
          )
          .join('')}
      </div>
      <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">
        <label class="btn-ghost" style="cursor:pointer;flex:1;justify-content:center;font-size:0.78rem;">
          <i class="fas fa-image"></i> Upload Wallpaper Image
          <input type="file" id="builderBgImgInput" accept="image/jpeg,image/png,image/webp" hidden>
        </label>
        ${b.bgImage ? `<button type="button" class="mini-pill-btn" id="clearBuilderBgBtn">Clear</button>` : ''}
      </div>
      ${
        b.bgImage
          ? `<div class="field-group">
              <label class="field-label">Dark Scrim Overlay <span class="field-hint" id="bgOverlayVal">${b.bgOverlayOpacity ?? 72}%</span></label>
              <input type="range" class="studio-range" id="bgOverlayRange" min="15" max="95" value="${b.bgOverlayOpacity ?? 72}">
            </div>`
          : ''
      }
    </div>

    <div class="panel-section">
      <div class="panel-heading">3. Typography &amp; Page Geometry</div>
      <div class="field-group">
        <label class="field-label">Heading Font</label>
        <select class="studio-select" id="builderHeadFont">
          <option value="">Template Default</option>
          ${FONT_OPTIONS.map((f) => `<option value="${escAttr(f.value)}" ${b.headingFont === f.value ? 'selected' : ''}>${escHtml(f.label)}</option>`).join('')}
        </select>
      </div>
      <div class="field-group">
        <label class="field-label">Body Font</label>
        <select class="studio-select" id="builderBodyFont">
          <option value="">Template Default</option>
          ${FONT_OPTIONS.map((f) => `<option value="${escAttr(f.value)}" ${b.bodyFont === f.value ? 'selected' : ''}>${escHtml(f.label)}</option>`).join('')}
        </select>
      </div>
      <div class="field-group">
        <label class="field-label">Font Scale <span class="field-hint" id="fontScaleVal">${b.fontScale ?? 100}%</span></label>
        <input type="range" class="studio-range" id="builderFontScale" min="88" max="120" value="${b.fontScale ?? 100}">
      </div>
      <div class="field-group">
        <label class="field-label">Container Width <span class="field-hint" id="cwVal">${b.containerWidth ?? 1180}px</span></label>
        <input type="range" class="studio-range" id="builderCwRange" min="920" max="1480" step="20" value="${b.containerWidth ?? 1180}">
      </div>
      <div class="field-group">
        <label class="field-label">Section Padding <span class="field-hint" id="spVal">${b.sectionSpacing ?? 76}px</span></label>
        <input type="range" class="studio-range" id="builderSpRange" min="36" max="130" step="4" value="${b.sectionSpacing ?? 76}">
      </div>
    </div>

    <div class="panel-section">
      <div class="panel-heading">4. Cards, Columns &amp; 3D Physics</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <div class="field-group">
          <label class="field-label">Card Style</label>
          <select class="studio-select" id="builderCardStyle">
            <option value="default" ${(b.cardStyle || 'default') === 'default' ? 'selected' : ''}>Native</option>
            <option value="flat" ${b.cardStyle === 'flat' ? 'selected' : ''}>Flat Crisp</option>
            <option value="elevated" ${b.cardStyle === 'elevated' ? 'selected' : ''}>Elevated Shadow</option>
            <option value="glass" ${b.cardStyle === 'glass' ? 'selected' : ''}>Frosted Glass</option>
            <option value="brutalist" ${b.cardStyle === 'brutalist' ? 'selected' : ''}>Neo-Brutalist</option>
            <option value="3d-tilt" ${b.cardStyle === '3d-tilt' ? 'selected' : ''}>3D Depth Card</option>
            <option value="outline" ${b.cardStyle === 'outline' ? 'selected' : ''}>Dashed Outline</option>
          </select>
        </div>
        <div class="field-group">
          <label class="field-label">Project Columns</label>
          <select class="studio-select" id="builderProjCols">
            <option value="auto" ${(b.projectColumns || 'auto') === 'auto' ? 'selected' : ''}>Auto Responsive</option>
            <option value="1" ${b.projectColumns === '1' ? 'selected' : ''}>1 Column Wide</option>
            <option value="2" ${b.projectColumns === '2' ? 'selected' : ''}>2 Columns Grid</option>
            <option value="3" ${b.projectColumns === '3' ? 'selected' : ''}>3 Columns Grid</option>
          </select>
        </div>
        <div class="field-group">
          <label class="field-label">Button Shape</label>
          <select class="studio-select" id="builderBtnShape">
            <option value="default" ${(b.buttonShape || 'default') === 'default' ? 'selected' : ''}>Native</option>
            <option value="sharp" ${b.buttonShape === 'sharp' ? 'selected' : ''}>Sharp Rect</option>
            <option value="rounded" ${b.buttonShape === 'rounded' ? 'selected' : ''}>Soft Rounded</option>
            <option value="pill" ${b.buttonShape === 'pill' ? 'selected' : ''}>Full Pill</option>
            <option value="brutalist" ${b.buttonShape === 'brutalist' ? 'selected' : ''}>Brutal Shadow</option>
          </select>
        </div>
        <div class="field-group">
          <label class="field-label">Card Hover FX</label>
          <select class="studio-select" id="builderHoverFx">
            <option value="lift" ${(b.hoverEffect || 'lift') === 'lift' ? 'selected' : ''}>Gentle Lift</option>
            <option value="tilt3d" ${b.hoverEffect === 'tilt3d' ? 'selected' : ''}>Interactive 3D Tilt</option>
            <option value="glow" ${b.hoverEffect === 'glow' ? 'selected' : ''}>Accent Glow</option>
            <option value="scale" ${b.hoverEffect === 'scale' ? 'selected' : ''}>Zoom Scale</option>
            <option value="none" ${b.hoverEffect === 'none' ? 'selected' : ''}>Static</option>
          </select>
        </div>
      </div>
      <div class="field-group">
        <label class="field-label">3D Mouse Tilt Strength <span class="field-hint" id="tiltStrVal">${b.tilt3dStrength ?? 10}°</span></label>
        <input type="range" class="studio-range" id="builderTiltRange" min="2" max="20" value="${b.tilt3dStrength ?? 10}">
      </div>
    </div>

    <div class="panel-section">
      <div class="panel-heading">5. Custom CSS Overrides</div>
      <textarea class="studio-textarea code-textarea" id="builderCustomCss" placeholder="/* Example: */\n.hero h1 { letter-spacing: -0.04em; }">${escHtml(b.customCss || '')}</textarea>
      <button type="button" class="btn-ghost" id="resetBuilderOverridesBtn" style="width:100%;justify-content:center;margin-top:8px;font-size:0.78rem;">
        Reset Builder Engine Defaults
      </button>
    </div>
  `;

  const setBuilder = (key, value, rerenderNow = false) => {
    store.update((draft) => {
      draft.builder.enabledOverrides = true;
      draft.builder[key] = value;
    });
    onPreviewSync();
    if (rerenderNow) onRerender();
  };

  container.querySelector('#builderGoScratchBtn')?.addEventListener('click', () => onSwitchToScratch?.());

  container.querySelectorAll('[data-hero-layout]').forEach((btn) => {
    btn.addEventListener('click', () => setBuilder('heroLayout', btn.dataset.heroLayout, true));
  });

  container.querySelectorAll('[data-bg-pat]').forEach((btn) => {
    btn.addEventListener('click', () => setBuilder('bgPattern', btn.dataset.bgPat, true));
  });

  container.querySelector('#builderBgImgInput')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const res = await processImageFile(file, { maxWidth: 1600, maxHeight: 1600, quality: 0.82 });
      setBuilder('bgImage', res.dataUrl, true);
      showToast(`Wallpaper uploaded (${res.sizeKB}KB)`, 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  container.querySelector('#clearBuilderBgBtn')?.addEventListener('click', () => setBuilder('bgImage', '', true));

  container.querySelector('#bgOverlayRange')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    const lbl = container.querySelector('#bgOverlayVal');
    if (lbl) lbl.textContent = `${v}%`;
    setBuilder('bgOverlayOpacity', v);
  });

  container.querySelector('#builderHeadFont')?.addEventListener('change', (e) => setBuilder('headingFont', e.target.value));
  container.querySelector('#builderBodyFont')?.addEventListener('change', (e) => setBuilder('bodyFont', e.target.value));

  container.querySelector('#builderFontScale')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    const lbl = container.querySelector('#fontScaleVal');
    if (lbl) lbl.textContent = `${v}%`;
    setBuilder('fontScale', v);
  });

  container.querySelector('#builderCwRange')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    const lbl = container.querySelector('#cwVal');
    if (lbl) lbl.textContent = `${v}px`;
    setBuilder('containerWidth', v);
  });

  container.querySelector('#builderSpRange')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    const lbl = container.querySelector('#spVal');
    if (lbl) lbl.textContent = `${v}px`;
    setBuilder('sectionSpacing', v);
  });

  container.querySelector('#builderCardStyle')?.addEventListener('change', (e) => setBuilder('cardStyle', e.target.value));
  container.querySelector('#builderProjCols')?.addEventListener('change', (e) => setBuilder('projectColumns', e.target.value));
  container.querySelector('#builderBtnShape')?.addEventListener('change', (e) => setBuilder('buttonShape', e.target.value));
  container.querySelector('#builderHoverFx')?.addEventListener('change', (e) => setBuilder('hoverEffect', e.target.value));

  container.querySelector('#builderTiltRange')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    const lbl = container.querySelector('#tiltStrVal');
    if (lbl) lbl.textContent = `${v}°`;
    setBuilder('tilt3dStrength', v);
  });

  container.querySelector('#builderCustomCss')?.addEventListener('input', (e) => setBuilder('customCss', e.target.value));

  container.querySelector('#resetBuilderOverridesBtn')?.addEventListener('click', () => {
    store.update((draft) => {
      draft.builder = {
        enabledOverrides: false,
        heroLayout: 'default',
        bgPattern: 'default',
        bgImage: '',
        bgOverlayOpacity: 72,
        headingFont: '',
        bodyFont: '',
        fontScale: 100,
        containerWidth: 1180,
        sectionSpacing: 76,
        cardStyle: 'default',
        projectColumns: 'auto',
        buttonShape: 'default',
        hoverEffect: 'lift',
        tilt3dStrength: 10,
        customCss: ''
      };
    });
    onPreviewSync();
    onRerender();
    showToast('Builder Engine controls reset', 'info');
  });
}
