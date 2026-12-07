import { BRAND_KITS, FONT_OPTIONS } from '../../state/store.js';
import { showToast } from '../modals.js';
import { escAttr, escHtml } from './utils.js';

export function renderDesignPanel(container, { state, store, onPreviewSync, onRerender }) {
  const { theme, navigation } = state;

  container.innerHTML = `
    <div class="panel-section">
      <div class="panel-heading">One-Click Brand Kits</div>
      <div class="brand-kits-grid">
        ${BRAND_KITS.map(
          (kit) => `
          <button type="button" class="brand-kit-btn" data-kit-id="${kit.id}">
            <div class="brand-swatches">
              <span style="background:${kit.bgColor};"></span>
              <span style="background:${kit.primaryColor};"></span>
              <span style="background:${kit.secondaryColor};"></span>
              <span style="background:${kit.textColor};"></span>
            </div>
            <small>${escHtml(kit.name)}</small>
          </button>
        `
        ).join('')}
      </div>
      <label class="toggle-row">
        <span>Apply custom palette override</span>
        <input type="checkbox" id="useCustomColorsToggle" ${theme.useCustomColors ? 'checked' : ''}>
      </label>
      ${
        theme.useCustomColors
          ? `<button type="button" class="btn-ghost" id="restoreNativeColorsBtn" style="width:100%;justify-content:center;font-size:0.78rem;margin-bottom:0.6rem;">Restore Template Native Palette</button>`
          : ''
      }
    </div>

    <div class="panel-section">
      <div class="panel-heading">Color Palette</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <div class="field-group">
          <label class="field-label">Background</label>
          <div class="color-row">
            <input type="color" class="color-swatch-input" data-color-key="bgColor" value="${escAttr(theme.bgColor)}">
            <input type="text" class="studio-input" data-hex-key="bgColor" value="${escAttr(theme.bgColor)}">
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">Text Color</label>
          <div class="color-row">
            <input type="color" class="color-swatch-input" data-color-key="textColor" value="${escAttr(theme.textColor)}">
            <input type="text" class="studio-input" data-hex-key="textColor" value="${escAttr(theme.textColor)}">
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">Primary Accent</label>
          <div class="color-row">
            <input type="color" class="color-swatch-input" data-color-key="primaryColor" value="${escAttr(theme.primaryColor)}">
            <input type="text" class="studio-input" data-hex-key="primaryColor" value="${escAttr(theme.primaryColor)}">
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">Secondary Accent</label>
          <div class="color-row">
            <input type="color" class="color-swatch-input" data-color-key="secondaryColor" value="${escAttr(theme.secondaryColor)}">
            <input type="text" class="studio-input" data-hex-key="secondaryColor" value="${escAttr(theme.secondaryColor)}">
          </div>
        </div>
      </div>
    </div>

    <div class="panel-section">
      <div class="panel-heading">Typography &amp; Motion</div>
      <div class="field-group">
        <label class="field-label">Font Family</label>
        <select class="studio-select" id="fontFamilySelect">
          ${FONT_OPTIONS.map(
            (f) =>
              `<option value="${escAttr(f.value)}" ${theme.fontFamily === f.value ? 'selected' : ''}>${escHtml(f.label)}</option>`
          ).join('')}
        </select>
      </div>
      <div class="field-group">
        <label class="field-label">Corner Radius <span class="field-hint" id="radiusVal">${theme.borderRadius}px</span></label>
        <input type="range" class="studio-range" id="borderRadiusRange" min="0" max="28" value="${theme.borderRadius}">
      </div>
      <div class="field-group">
        <label class="field-label">Scroll &amp; Entrance Animation</label>
        <select class="studio-select" id="animationSelect">
          <option value="fade" ${theme.animationStyle === 'fade' ? 'selected' : ''}>Smooth Fade</option>
          <option value="slide" ${theme.animationStyle === 'slide' ? 'selected' : ''}>Slide Up</option>
          <option value="zoom" ${theme.animationStyle === 'zoom' ? 'selected' : ''}>Subtle Scale</option>
          <option value="bounce" ${theme.animationStyle === 'bounce' ? 'selected' : ''}>Spring Pop</option>
          <option value="none" ${theme.animationStyle === 'none' ? 'selected' : ''}>None</option>
        </select>
      </div>
    </div>

    <div class="panel-section">
      <div class="panel-heading">Navigation Bar</div>
      <div class="field-group">
        <label class="field-label">Layout Preset</label>
        <select class="studio-select" id="navStyleSelect">
          <option value="default" ${navigation.style === 'default' ? 'selected' : ''}>Template Default</option>
          <option value="fixed-transparent" ${navigation.style === 'fixed-transparent' ? 'selected' : ''}>Fixed Glass Sticky</option>
          <option value="fixed-solid" ${navigation.style === 'fixed-solid' ? 'selected' : ''}>Fixed Solid Bar</option>
          <option value="centered" ${navigation.style === 'centered' ? 'selected' : ''}>Centered Links</option>
          <option value="minimal" ${navigation.style === 'minimal' ? 'selected' : ''}>Minimal Borderless</option>
        </select>
      </div>
      <label class="toggle-row">
        <span>Force custom nav colors</span>
        <input type="checkbox" id="navForceColors" ${navigation.forceCustomColors ? 'checked' : ''}>
      </label>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:0.8rem;">
        <div class="field-group" style="margin-bottom:0;">
          <label class="field-label">Nav BG</label>
          <input type="color" class="color-swatch-input" id="navBgPicker" value="${escAttr(navigation.bgColor)}" style="width:100%;">
        </div>
        <div class="field-group" style="margin-bottom:0;">
          <label class="field-label">Nav Text</label>
          <input type="color" class="color-swatch-input" id="navTextPicker" value="${escAttr(navigation.textColor)}" style="width:100%;">
        </div>
      </div>
      <label class="toggle-row">
        <span>Backdrop Frosted Blur</span>
        <input type="checkbox" id="navBlurToggle" ${navigation.blur ? 'checked' : ''}>
      </label>
      <div class="field-group">
        <label class="field-label">Opacity <span class="field-hint" id="navOpacityVal">${navigation.opacity}%</span></label>
        <input type="range" class="studio-range" id="navOpacityRange" min="0" max="100" value="${navigation.opacity}">
      </div>
    </div>
  `;

  container.querySelectorAll('.brand-kit-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kit = BRAND_KITS.find((k) => k.id === btn.dataset.kitId);
      if (!kit) return;
      store.update((draft) => {
        draft.theme.useCustomColors = true;
        draft.theme.primaryColor = kit.primaryColor;
        draft.theme.secondaryColor = kit.secondaryColor;
        draft.theme.bgColor = kit.bgColor;
        draft.theme.textColor = kit.textColor;
        draft.navigation.bgColor = kit.navBg;
        draft.navigation.textColor = kit.navText;
      });
      onPreviewSync();
      onRerender();
      showToast(`Applied ${kit.name} palette`, 'success');
    });
  });

  container.querySelector('#useCustomColorsToggle')?.addEventListener('change', (e) => {
    store.setByPath('theme.useCustomColors', e.target.checked);
    onPreviewSync();
    onRerender();
  });

  container.querySelector('#restoreNativeColorsBtn')?.addEventListener('click', () => {
    store.setByPath('theme.useCustomColors', false);
    onPreviewSync();
    onRerender();
    showToast('Restored template native colors', 'info');
  });

  container.querySelectorAll('[data-color-key]').forEach((picker) => {
    picker.addEventListener('input', (e) => {
      const key = picker.dataset.colorKey;
      const val = e.target.value;
      store.update((draft) => {
        draft.theme.useCustomColors = true;
        draft.theme[key] = val;
      });
      const hexInp = container.querySelector(`[data-hex-key="${key}"]`);
      if (hexInp) hexInp.value = val;
      onPreviewSync();
    });
  });

  container.querySelectorAll('[data-hex-key]').forEach((input) => {
    input.addEventListener('input', (e) => {
      const key = input.dataset.hexKey;
      const val = e.target.value.trim();
      if (/^#[0-9A-Fa-f]{6}$/.test(val)) {
        store.update((draft) => {
          draft.theme.useCustomColors = true;
          draft.theme[key] = val;
        });
        const picker = container.querySelector(`[data-color-key="${key}"]`);
        if (picker) picker.value = val;
        onPreviewSync();
      }
    });
  });

  container.querySelector('#fontFamilySelect')?.addEventListener('change', (e) => {
    store.setByPath('theme.fontFamily', e.target.value);
    onPreviewSync();
  });

  container.querySelector('#borderRadiusRange')?.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    store.setByPath('theme.borderRadius', val);
    const lbl = container.querySelector('#radiusVal');
    if (lbl) lbl.textContent = `${val}px`;
    onPreviewSync();
  });

  container.querySelector('#animationSelect')?.addEventListener('change', (e) => {
    store.setByPath('theme.animationStyle', e.target.value);
    onPreviewSync();
  });

  container.querySelector('#navStyleSelect')?.addEventListener('change', (e) => {
    store.setByPath('navigation.style', e.target.value);
    onPreviewSync();
  });

  container.querySelector('#navForceColors')?.addEventListener('change', (e) => {
    store.setByPath('navigation.forceCustomColors', e.target.checked);
    onPreviewSync();
  });

  container.querySelector('#navBgPicker')?.addEventListener('input', (e) => {
    store.update((d) => {
      d.navigation.bgColor = e.target.value;
      d.navigation.forceCustomColors = true;
    });
    onPreviewSync();
  });

  container.querySelector('#navTextPicker')?.addEventListener('input', (e) => {
    store.update((d) => {
      d.navigation.textColor = e.target.value;
      d.navigation.forceCustomColors = true;
    });
    onPreviewSync();
  });

  container.querySelector('#navBlurToggle')?.addEventListener('change', (e) => {
    store.setByPath('navigation.blur', e.target.checked);
    onPreviewSync();
  });

  container.querySelector('#navOpacityRange')?.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    store.setByPath('navigation.opacity', val);
    const lbl = container.querySelector('#navOpacityVal');
    if (lbl) lbl.textContent = `${val}%`;
    onPreviewSync();
  });
}
