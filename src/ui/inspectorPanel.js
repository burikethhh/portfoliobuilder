import { SECTION_LABELS } from '../state/store.js';
import { processImageFile } from '../utils/imageProcessor.js';
import {
  DEFAULT_PORTRAIT_SVG,
  DEFAULT_ABOUT_PHOTO_SVG,
  CASE_STUDY_COVERS
} from '../shared/defaultMedia.js';
import {
  TECH_STACK_CATALOG,
  TECH_DISPLAY_STYLES,
  TECH_COLOR_MODES
} from '../shared/techStacks.js';
import { showToast } from './modals.js';

function escAttr(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderStyleOverrideBlock(
  secId,
  secStyle,
  { showCols = false, showCards = false, showRadius = true, showAlign = true } = {}
) {
  const st = secStyle || {};
  return `
    <div class="inspector-section-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <div class="panel-heading" style="margin-bottom:0;">Section Design Overrides</div>
        <button type="button" class="mini-pill-btn" id="resetSecStyleBtn">Reset Style</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px;">
        <div class="field-group" style="margin-bottom:0;">
          <label class="field-label">BG Color</label>
          <input type="color" class="color-swatch-input sec-style-color" data-st-key="bgColor" value="${escAttr(st.bgColor || '#141824')}" style="width:100%;">
        </div>
        <div class="field-group" style="margin-bottom:0;">
          <label class="field-label">Text Color</label>
          <input type="color" class="color-swatch-input sec-style-color" data-st-key="textColor" value="${escAttr(st.textColor || '#f8fafc')}" style="width:100%;">
        </div>
        <div class="field-group" style="margin-bottom:0;">
          <label class="field-label">Accent</label>
          <input type="color" class="color-swatch-input sec-style-color" data-st-key="accentColor" value="${escAttr(st.accentColor || '#6366f1')}" style="width:100%;">
        </div>
      </div>

      <div class="field-group">
        <label class="field-label">Vertical Padding <span class="field-hint" id="secPadVal">${st.paddingY != null && st.paddingY !== '' ? `${st.paddingY}px` : 'Auto'}</span></label>
        <input type="range" class="studio-range" id="secPadRange" min="16" max="140" step="4" value="${st.paddingY != null && st.paddingY !== '' ? Number(st.paddingY) : 64}">
      </div>

      ${
        showAlign
          ? `<div class="field-group">
              <label class="field-label">Text Alignment</label>
              <div class="source-pills" style="grid-template-columns:repeat(4,1fr);margin-bottom:0;">
                ${['default', 'left', 'center', 'right']
                  .map(
                    (al) => `<button type="button" class="pill-tab ${(st.align || 'default') === al ? 'active' : ''}" data-st-align="${al}">${al === 'default' ? 'Auto' : al[0].toUpperCase() + al.slice(1)}</button>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }

      ${
        showCards || showCols
          ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              ${
                showCards
                  ? `<div class="field-group" style="margin-bottom:0;">
                      <label class="field-label">Card Style</label>
                      <select class="studio-select" id="secCardStyleSelect">
                        <option value="default" ${(st.cardStyle || 'default') === 'default' ? 'selected' : ''}>Native</option>
                        <option value="flat" ${st.cardStyle === 'flat' ? 'selected' : ''}>Flat Crisp</option>
                        <option value="elevated" ${st.cardStyle === 'elevated' ? 'selected' : ''}>Elevated</option>
                        <option value="glass" ${st.cardStyle === 'glass' ? 'selected' : ''}>Glass</option>
                        <option value="brutalist" ${st.cardStyle === 'brutalist' ? 'selected' : ''}>Brutalist</option>
                        <option value="outline" ${st.cardStyle === 'outline' ? 'selected' : ''}>Dashed Outline</option>
                      </select>
                    </div>`
                  : ''
              }
              ${
                showCols
                  ? `<div class="field-group" style="margin-bottom:0;">
                      <label class="field-label">Grid Columns</label>
                      <select class="studio-select" id="secColsSelect">
                        <option value="auto" ${(st.columns || 'auto') === 'auto' ? 'selected' : ''}>Auto</option>
                        <option value="1" ${st.columns === '1' ? 'selected' : ''}>1 Col</option>
                        <option value="2" ${st.columns === '2' ? 'selected' : ''}>2 Cols</option>
                        <option value="3" ${st.columns === '3' ? 'selected' : ''}>3 Cols</option>
                      </select>
                    </div>`
                  : ''
              }
            </div>`
          : ''
      }

      ${
        showRadius
          ? `<div class="field-group" style="margin-top:8px;margin-bottom:0;">
              <label class="field-label">Corner Radius <span class="field-hint" id="secRadVal">${st.borderRadius != null && st.borderRadius !== '' ? `${st.borderRadius}px` : 'Auto'}</span></label>
              <input type="range" class="studio-range" id="secRadRange" min="0" max="32" step="2" value="${st.borderRadius != null && st.borderRadius !== '' ? Number(st.borderRadius) : 14}">
            </div>`
          : ''
      }
    </div>
  `;
}

export function getInspectorTitle(target, state) {
  if (!target) return 'Section Inspector';
  if (target.kind === 'photo') {
    if (target.slot === 'profilePic') return 'Hero Portrait Photo';
    if (target.slot === 'aboutPic') return 'About Studio Photo';
    if (String(target.slot || '').startsWith('projects.')) return 'Project Cover Photo';
    return 'Photo Frame';
  }
  if (target.kind === 'nav' || target.sectionId === 'nav') return 'Navigation Bar';
  if (target.kind === 'footer' || target.sectionId === 'footer') return 'Site Footer';
  const secId = target.sectionId;
  if (SECTION_LABELS[secId]) return SECTION_LABELS[secId];
  const cs = (state.customSections || []).find((c) => c.id === secId);
  return cs?.title || 'Section Inspector';
}

export function renderSectionInspectorPanel(
  container,
  {
    target,
    state,
    store,
    onPreviewSync,
    onRerender,
    onBack,
    onOpenPanel,
    onOpenSectionModal,
    onSelectSectionTarget
  }
) {
  if (!target) {
    onBack?.();
    return;
  }

  const kind = target.kind || 'section';
  const secId = target.sectionId || (kind === 'nav' ? 'nav' : kind === 'footer' ? 'footer' : 'hero');
  const styleKey = kind === 'photo' ? target.sectionId || 'hero' : secId;
  const secStyle = (state.sectionStyles && state.sectionStyles[styleKey]) || {};
  const isOrderable = Array.isArray(state.sectionOrder) && state.sectionOrder.includes(secId) && kind !== 'photo';
  const orderIdx = isOrderable ? state.sectionOrder.indexOf(secId) : -1;
  const isEnabled =
    state.sections?.[secId]?.enabled !== false &&
    ((state.customSections || []).find((c) => c.id === secId)?.enabled !== false);
  const isLocked = Boolean(state.lockedSections?.[secId]);

  const headerHtml = `
    <div class="inspector-topbar">
      <button type="button" class="mini-pill-btn" id="inspectorBackBtn"><i class="fas fa-arrow-left"></i> Back</button>
      <span class="inspector-target-pill">${escHtml(getInspectorTitle(target, state))}</span>
      <div class="inspector-quick-actions">
        <button type="button" class="mini-icon-btn ${isLocked ? 'active' : ''}" id="inspLockToggle" title="${isLocked ? 'Unlock section editing' : 'Lock section editing'}">
          <i class="fas fa-${isLocked ? 'lock' : 'lock-open'}"></i>
        </button>
        ${
          isOrderable
            ? `
          <button type="button" class="mini-icon-btn" id="inspMoveUpBtn" title="Move Section Up" ${orderIdx <= 0 ? 'disabled' : ''}><i class="fas fa-arrow-up"></i></button>
          <button type="button" class="mini-icon-btn" id="inspMoveDownBtn" title="Move Section Down" ${orderIdx >= state.sectionOrder.length - 1 ? 'disabled' : ''}><i class="fas fa-arrow-down"></i></button>
          <label class="mini-icon-btn" title="Toggle Visibility" style="cursor:pointer;width:auto;padding:0 7px;gap:4px;">
            <input type="checkbox" id="inspVisibleToggle" ${isEnabled ? 'checked' : ''}>
          </label>
        `
            : ''
        }
      </div>
    </div>
    ${
      isLocked
        ? `<div class="inspector-lock-notice">
            <span><i class="fas fa-lock"></i> Section is locked against canvas edits.</span>
            <button type="button" class="mini-pill-btn" id="inspBannerUnlockBtn">Unlock</button>
          </div>`
        : ''
    }
  `;

  let bodyHtml = '';

  // 1. PHOTO TARGET INSPECTOR
  if (kind === 'photo') {
    const slot = target.slot || 'profilePic';
    const photo = state.photo || {};
    const hero = state.hero || {};
    const projMatch = String(slot).match(/^projects\.(\d+)\.image$/);
    const projIdx = projMatch ? Number(projMatch[1]) : -1;
    const customMatch = String(slot).match(/^customSections\.(\d+)\.image$/);
    const customIdx = customMatch ? Number(customMatch[1]) : -1;

    let currentImg = DEFAULT_PORTRAIT_SVG;
    let slotPath = 'photo.profilePic';
    let resetImg = DEFAULT_PORTRAIT_SVG;
    let labelText = 'Hero Portrait';

    if (slot === 'aboutPic') {
      currentImg = photo.aboutPic || DEFAULT_ABOUT_PHOTO_SVG;
      slotPath = 'photo.aboutPic';
      resetImg = DEFAULT_ABOUT_PHOTO_SVG;
      labelText = 'About Photo';
    } else if (projIdx >= 0 && state.projects?.[projIdx]) {
      currentImg = state.projects[projIdx].image || CASE_STUDY_COVERS[projIdx % CASE_STUDY_COVERS.length];
      slotPath = `projects.${projIdx}.image`;
      resetImg = CASE_STUDY_COVERS[projIdx % CASE_STUDY_COVERS.length];
      labelText = state.projects[projIdx].title || `Project ${projIdx + 1}`;
    } else if (customIdx >= 0 && state.customSections?.[customIdx]) {
      currentImg = state.customSections[customIdx].image || DEFAULT_ABOUT_PHOTO_SVG;
      slotPath = `customSections.${customIdx}.image`;
      resetImg = '';
      labelText = state.customSections[customIdx].title || 'Custom Section Banner';
    } else {
      currentImg = photo.profilePic || DEFAULT_PORTRAIT_SVG;
    }

    const shapes = [
      { id: 'auto', label: 'Auto' },
      { id: 'portrait', label: '3:4 Portrait' },
      { id: 'editorial', label: '4:5 Editorial' },
      { id: 'square', label: '1:1 Square' },
      { id: 'circle', label: 'Circle' },
      { id: 'arch', label: 'Arch' }
    ];
    const filters = [
      { id: 'none', label: 'Natural' },
      { id: 'bw', label: 'B&W' },
      { id: 'moody', label: 'Moody' },
      { id: 'warm', label: 'Warm' },
      { id: 'soft', label: 'Soft' }
    ];

    bodyHtml = `
      <div class="inspector-section-card">
        <div class="panel-heading">${escHtml(labelText)} Image</div>
        <div class="photo-dropzone" id="inspPhotoDropzone">
          <div class="photo-preview-row">
            <img src="${escAttr(currentImg)}" alt="${escAttr(labelText)}" class="photo-thumb-lg">
            <div style="flex:1;display:grid;gap:6px;">
              <label class="btn-primary" style="cursor:pointer;justify-content:center;width:100%;">
                <i class="fas fa-upload"></i> Upload New Photo
                <input type="file" id="inspPhotoFileInput" accept="image/jpeg,image/png,image/webp,image/gif" hidden>
              </label>
              <button type="button" class="btn-ghost" id="inspPhotoResetBtn" style="width:100%;justify-content:center;font-size:0.76rem;">
                Reset Default
              </button>
            </div>
          </div>
          <div style="display:flex;gap:6px;">
            <input type="url" class="studio-input" id="inspPhotoUrlInput" value="${!String(currentImg).startsWith('data:') ? escAttr(currentImg) : ''}" placeholder="Or paste image URL...">
            <button type="button" class="btn-ghost" id="inspPhotoUrlBtn">Apply</button>
          </div>
        </div>
      </div>

      ${
        projIdx >= 0 && state.projects?.[projIdx]
          ? `<div class="inspector-section-card">
              <div class="panel-heading">Case Study Card Copy</div>
              <div class="field-group"><label class="field-label">Project Title</label><input class="studio-input" data-path="projects.${projIdx}.title" value="${escAttr(state.projects[projIdx].title)}"></div>
              <div class="field-group"><label class="field-label">Client</label><input class="studio-input" data-path="projects.${projIdx}.client" value="${escAttr(state.projects[projIdx].client)}"></div>
              <button type="button" class="btn-ghost" id="inspOpenCrudBtn" style="width:100%;justify-content:center;font-size:0.78rem;"><i class="fas fa-folder-open"></i> Edit Full Case Studies</button>
            </div>`
          : `<div class="inspector-section-card">
              <div class="panel-heading">Portrait Framing &amp; Grade</div>
              ${
                slot === 'profilePic'
                  ? `<div class="field-group"><label class="field-label">Caption / Photo Tag</label><input class="studio-input" data-path="hero.photoCaption" value="${escAttr(hero.photoCaption || '')}"></div>`
                  : ''
              }
              <div class="photo-shape-grid" style="margin-bottom:10px;">
                ${shapes.map((sh) => `<button type="button" class="pill-tab ${(photo.shape || 'auto') === sh.id ? 'active' : ''}" data-photo-shape="${sh.id}">${sh.label}</button>`).join('')}
              </div>
              <div class="field-group">
                <label class="field-label">Focal X <span class="field-hint" id="inspPosXVal">${photo.posX ?? 50}%</span></label>
                <input type="range" class="studio-range" id="inspPosXRange" min="0" max="100" value="${photo.posX ?? 50}">
              </div>
              <div class="field-group">
                <label class="field-label">Focal Y (Headroom) <span class="field-hint" id="inspPosYVal">${photo.posY ?? 20}%</span></label>
                <input type="range" class="studio-range" id="inspPosYRange" min="0" max="100" value="${photo.posY ?? 20}">
              </div>
              <div class="field-group">
                <label class="field-label">Zoom <span class="field-hint" id="inspZoomVal">${Number(photo.zoom ?? 1).toFixed(2)}x</span></label>
                <input type="range" class="studio-range" id="inspZoomRange" min="1" max="1.8" step="0.05" value="${photo.zoom ?? 1}">
              </div>
              <div class="photo-filter-pills">
                ${filters.map((fl) => `<button type="button" class="chip-btn ${(photo.filter || 'none') === fl.id ? 'active' : ''}" data-photo-filter="${fl.id}">${fl.label}</button>`).join('')}
              </div>
            </div>`
      }

      <button type="button" class="btn-ghost" id="inspInspectParentBtn" style="width:100%;justify-content:center;">
        <i class="fas fa-sliders"></i> Design Surrounding ${escHtml(SECTION_LABELS[styleKey] || styleKey)} Section
      </button>
    `;
  } else if (kind === 'nav' || secId === 'nav') {
    const nav = state.navigation || {};
    bodyHtml = `
      <div class="inspector-section-card">
        <div class="panel-heading">Navigation Layout &amp; Style</div>
        <div class="field-group">
          <label class="field-label">Brand / Nav Logo Text</label>
          <input type="text" class="studio-input" data-path="brand.brandMark" value="${escAttr(state.brand?.brandMark || '')}">
        </div>
        <div class="field-group">
          <label class="field-label">Bar Layout Preset</label>
          <select class="studio-select" id="inspNavStyle">
            <option value="default" ${nav.style === 'default' ? 'selected' : ''}>Template Default</option>
            <option value="fixed-transparent" ${nav.style === 'fixed-transparent' ? 'selected' : ''}>Fixed Glass Sticky</option>
            <option value="fixed-solid" ${nav.style === 'fixed-solid' ? 'selected' : ''}>Fixed Solid Bar</option>
            <option value="centered" ${nav.style === 'centered' ? 'selected' : ''}>Centered Links</option>
            <option value="minimal" ${nav.style === 'minimal' ? 'selected' : ''}>Minimal Borderless</option>
          </select>
        </div>
        <label class="toggle-row">
          <span>Force custom nav colors</span>
          <input type="checkbox" id="inspNavForce" ${nav.forceCustomColors ? 'checked' : ''}>
        </label>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
          <div><label class="field-label">Nav BG</label><input type="color" class="color-swatch-input" id="inspNavBg" value="${escAttr(nav.bgColor || '#141824')}" style="width:100%;"></div>
          <div><label class="field-label">Nav Text</label><input type="color" class="color-swatch-input" id="inspNavTxt" value="${escAttr(nav.textColor || '#f3f4f8')}" style="width:100%;"></div>
        </div>
        <label class="toggle-row">
          <span>Backdrop Frosted Blur</span>
          <input type="checkbox" id="inspNavBlur" ${nav.blur !== false ? 'checked' : ''}>
        </label>
        <div class="field-group" style="margin-bottom:0;">
          <label class="field-label">Nav Opacity <span class="field-hint" id="inspNavOpVal">${nav.opacity ?? 92}%</span></label>
          <input type="range" class="studio-range" id="inspNavOp" min="0" max="100" value="${nav.opacity ?? 92}">
        </div>
      </div>
      ${renderStyleOverrideBlock('nav', secStyle, { showCols: false, showCards: false, showRadius: false })}
    `;
  } else if (secId === 'hero') {
    const b = state.builder || {};
    const hero = state.hero || {};
    const brand = state.brand || {};
    const heroLayouts = [
      { id: 'default', label: 'Native' },
      { id: 'split-right', label: 'Split Right' },
      { id: 'split-left', label: 'Split Left' },
      { id: 'centered', label: 'Centered' },
      { id: '3d-stage', label: '3D Stage' },
      { id: 'bento', label: 'Bento' },
      { id: 'editorial-band', label: 'Big Poster' }
    ];
    bodyHtml = `
      <div class="inspector-section-card">
        <div class="panel-heading">Hero Architecture &amp; CTAs</div>
        <div class="builder-preset-grid" style="margin-bottom:10px;">
          ${heroLayouts.map((hl) => `<button type="button" class="pill-tab ${(b.heroLayout || 'default') === hl.id ? 'active' : ''}" data-insp-hero-layout="${hl.id}">${hl.label}</button>`).join('')}
        </div>
        <div class="field-group">
          <label class="field-label">Button Corner Style</label>
          <select class="studio-select" id="inspBtnShape">
            <option value="default" ${(b.buttonShape || 'default') === 'default' ? 'selected' : ''}>Native</option>
            <option value="sharp" ${b.buttonShape === 'sharp' ? 'selected' : ''}>Sharp Rect</option>
            <option value="rounded" ${b.buttonShape === 'rounded' ? 'selected' : ''}>Soft Rounded</option>
            <option value="pill" ${b.buttonShape === 'pill' ? 'selected' : ''}>Full Pill</option>
            <option value="brutalist" ${b.buttonShape === 'brutalist' ? 'selected' : ''}>Brutalist</option>
          </select>
        </div>
        <button type="button" class="btn-ghost" id="inspSwitchPortraitBtn" style="width:100%;justify-content:center;font-size:0.78rem;">
          <i class="fas fa-camera-retro"></i> Edit Hero Portrait Photo &amp; Crop
        </button>
      </div>

      ${renderStyleOverrideBlock('hero', secStyle, { showCols: false, showCards: false })}

      <div class="inspector-section-card">
        <div class="panel-heading">Hero Copy &amp; Buttons</div>
        <div class="field-group"><label class="field-label">Brand / Logo</label><input class="studio-input" data-path="brand.brandMark" value="${escAttr(brand.brandMark)}"></div>
        <label class="toggle-row">
          <span>Show availability badge</span>
          <input type="checkbox" id="inspAvailToggle" ${brand.availabilityEnabled !== false ? 'checked' : ''}>
        </label>
        <div class="field-group"><label class="field-label">Availability Badge Text</label><input class="studio-input" data-path="brand.availabilityText" value="${escAttr(brand.availabilityText)}"></div>
        <div class="field-group"><label class="field-label">Eyebrow Role Tag</label><input class="studio-input" data-path="hero.eyebrow" value="${escAttr(hero.eyebrow)}"></div>
        <div class="field-group"><label class="field-label">Main Headline</label><textarea class="studio-textarea" data-path="hero.headline" style="min-height:66px;">${escHtml(hero.headline)}</textarea></div>
        <div class="field-group"><label class="field-label">Subheadline Intro</label><textarea class="studio-textarea" data-path="hero.subheadline">${escHtml(hero.subheadline)}</textarea></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <div class="field-group"><label class="field-label">Primary CTA</label><input class="studio-input" data-path="hero.primaryCtaLabel" value="${escAttr(hero.primaryCtaLabel)}"></div>
          <div class="field-group"><label class="field-label">Primary Link</label><input class="studio-input" data-path="hero.primaryCtaHref" value="${escAttr(hero.primaryCtaHref)}"></div>
          <div class="field-group"><label class="field-label">Secondary CTA</label><input class="studio-input" data-path="hero.secondaryCtaLabel" value="${escAttr(hero.secondaryCtaLabel)}"></div>
          <div class="field-group"><label class="field-label">Secondary Link</label><input class="studio-input" data-path="hero.secondaryCtaHref" value="${escAttr(hero.secondaryCtaHref)}"></div>
        </div>
      </div>
    `;
  } else if (secId === 'techstack') {
    const ts = state.techStack || {};
    const activeItems = Array.isArray(ts.items) ? ts.items : [];
    const activeIds = new Set(activeItems.map((it) => it.id));
    const quickStackIds = ['html5', 'css3', 'javascript', 'php', 'react', 'laravel', 'nodejs', 'python', 'threejs', 'figma'];
    const quickList = TECH_STACK_CATALOG.filter((t) => quickStackIds.includes(t.id));

    bodyHtml = `
      <div class="inspector-section-card">
        <div class="panel-heading">Tech Stack Styling</div>
        <div class="field-group"><label class="field-label">Section Heading</label><input class="studio-input" data-path="techStack.heading" value="${escAttr(ts.heading || 'Technologies & Stack')}"></div>
        <div class="field-group"><label class="field-label">Subheading</label><textarea class="studio-textarea" data-path="techStack.subheading" style="min-height:58px;">${escHtml(ts.subheading || '')}</textarea></div>
        <div class="builder-preset-grid" style="margin-bottom:8px;">
          ${TECH_DISPLAY_STYLES.map((st) => `<button type="button" class="pill-tab ${(ts.displayStyle || 'cards3d') === st.id ? 'active' : ''}" data-insp-ts-style="${st.id}">${st.label}</button>`).join('')}
        </div>
        <div class="source-pills" style="grid-template-columns:repeat(3,1fr);">
          ${TECH_COLOR_MODES.map((cm) => `<button type="button" class="pill-tab ${(ts.colorMode || 'brand') === cm.id ? 'active' : ''}" data-insp-ts-color="${cm.id}">${cm.label}</button>`).join('')}
        </div>
        <label class="toggle-row" style="margin-bottom:0;">
          <span>Show strip inside Hero</span>
          <input type="checkbox" id="inspTsHeroToggle" ${ts.showInHero !== false ? 'checked' : ''}>
        </label>
      </div>

      <div class="inspector-section-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <div class="panel-heading" style="margin-bottom:0;">Quick Tech Toggles (${activeItems.length})</div>
          <button type="button" class="mini-pill-btn" id="inspOpenFullStackBtn">All 38 Tools &rarr;</button>
        </div>
        <div class="stack-chip-grid">
          ${quickList
            .map(
              (item) => `
            <button type="button" class="stack-chip ${activeIds.has(item.id) ? 'selected' : ''}" data-insp-toggle-tech="${escAttr(item.id)}">
              <i class="${escAttr(item.iconClass)}" style="color:${escAttr(item.color)};"></i>
              <span>${escHtml(item.name)}</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      ${renderStyleOverrideBlock('techstack', secStyle, { showCols: false, showCards: false })}
    `;
  } else if (secId === 'projects') {
    const b = state.builder || {};
    const projects = Array.isArray(state.projects) ? state.projects : [];
    bodyHtml = `
      ${renderStyleOverrideBlock('projects', secStyle, { showCols: true, showCards: true })}
      <div class="inspector-section-card">
        <div class="panel-heading">Hover Interaction Physics</div>
        <select class="studio-select" id="inspProjHoverFx" style="margin-bottom:10px;">
          <option value="lift" ${(b.hoverEffect || 'lift') === 'lift' ? 'selected' : ''}>Gentle Lift</option>
          <option value="tilt3d" ${b.hoverEffect === 'tilt3d' ? 'selected' : ''}>Interactive 3D Mouse Tilt</option>
          <option value="glow" ${b.hoverEffect === 'glow' ? 'selected' : ''}>Accent Glow</option>
          <option value="scale" ${b.hoverEffect === 'scale' ? 'selected' : ''}>Zoom Scale</option>
          <option value="none" ${b.hoverEffect === 'none' ? 'selected' : ''}>Static</option>
        </select>
        <div class="panel-heading">Quick Cover Photos &amp; Titles</div>
        ${projects
          .map(
            (proj, idx) => `
          <div class="project-photo-row">
            <img src="${escAttr(proj.image || CASE_STUDY_COVERS[idx % CASE_STUDY_COVERS.length])}" alt="${escAttr(proj.title)}">
            <div style="flex:1;min-width:0;">
              <input class="studio-input" style="padding:4px 7px;font-size:0.76rem;" data-path="projects.${idx}.title" value="${escAttr(proj.title)}">
            </div>
            <button type="button" class="mini-icon-btn insp-proj-photo-btn" data-proj-idx="${idx}" title="Inspect / Upload Photo"><i class="fas fa-camera"></i></button>
          </div>
        `
          )
          .join('')}
        <button type="button" class="btn-primary" id="inspOpenCrudBtn" style="width:100%;justify-content:center;margin-top:6px;">
          <i class="fas fa-folder-open"></i> Add / Edit Case Studies &amp; Links
        </button>
      </div>
    `;
  } else if (secId === 'about') {
    const about = state.about || {};
    const stats = Array.isArray(about.stats) ? about.stats : [];
    bodyHtml = `
      ${renderStyleOverrideBlock('about', secStyle, { showCols: false, showCards: true })}
      <div class="inspector-section-card">
        <div class="panel-heading">About Copy &amp; Studio Photo</div>
        <div class="field-group"><label class="field-label">Heading</label><input class="studio-input" data-path="about.heading" value="${escAttr(about.heading)}"></div>
        <div class="field-group"><label class="field-label">Primary Story</label><textarea class="studio-textarea" data-path="about.story">${escHtml(about.story)}</textarea></div>
        <div class="field-group"><label class="field-label">Extended Bio</label><textarea class="studio-textarea" data-path="about.extendedBio">${escHtml(about.extendedBio)}</textarea></div>
        <button type="button" class="btn-ghost" id="inspSwitchAboutPhotoBtn" style="width:100%;justify-content:center;margin-bottom:10px;font-size:0.78rem;">
          <i class="fas fa-image"></i> Change Secondary Studio Photo
        </button>
        <div class="panel-heading">Key Metrics (3 Stats)</div>
        ${stats
          .map(
            (st, idx) => `
          <div style="display:grid;grid-template-columns:80px 1fr;gap:6px;margin-bottom:6px;">
            <input class="studio-input" data-path="about.stats.${idx}.value" value="${escAttr(st.value)}" placeholder="Value">
            <input class="studio-input" data-path="about.stats.${idx}.label" value="${escAttr(st.label)}" placeholder="Label">
          </div>
        `
          )
          .join('')}
      </div>
    `;
  } else if (['services', 'skills', 'experience', 'education', 'testimonials'].includes(secId)) {
    const list = Array.isArray(state[secId]) ? state[secId] : [];
    bodyHtml = `
      ${renderStyleOverrideBlock(secId, secStyle, { showCols: true, showCards: true })}
      <div class="inspector-section-card">
        <div class="panel-heading">${escHtml(SECTION_LABELS[secId] || secId)} (${list.length} items)</div>
        <p class="field-hint" style="margin-bottom:10px;">
          Click any text on the canvas to edit inline, or open the list editor to add, reorder, and customize every item.
        </p>
        <button type="button" class="btn-primary" id="inspOpenCrudBtn" style="width:100%;justify-content:center;">
          <i class="fas fa-pen-to-square"></i> Add / Edit ${escHtml(SECTION_LABELS[secId] || secId)}
        </button>
      </div>
    `;
  } else if (secId === 'contact') {
    const c = state.contact || {};
    const soc = state.socialLinks || {};
    bodyHtml = `
      ${renderStyleOverrideBlock('contact', secStyle, { showCols: false, showCards: true })}
      <div class="inspector-section-card">
        <div class="panel-heading">Contact Details &amp; Socials</div>
        <div class="field-group"><label class="field-label">Heading</label><input class="studio-input" data-path="contact.heading" value="${escAttr(c.heading)}"></div>
        <div class="field-group"><label class="field-label">Subheading</label><input class="studio-input" data-path="contact.subheading" value="${escAttr(c.subheading)}"></div>
        <div class="field-group"><label class="field-label">Email</label><input type="email" class="studio-input" data-path="contact.email" value="${escAttr(c.email)}"></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <div class="field-group"><label class="field-label">Phone</label><input class="studio-input" data-path="contact.phone" value="${escAttr(c.phone)}"></div>
          <div class="field-group"><label class="field-label">Location</label><input class="studio-input" data-path="contact.location" value="${escAttr(c.location)}"></div>
        </div>
        <div class="field-group"><label class="field-label">Submit Button</label><input class="studio-input" data-path="contact.ctaButtonText" value="${escAttr(c.ctaButtonText)}"></div>
        <div class="field-group"><label class="field-label">GitHub</label><input type="url" class="studio-input" data-path="socialLinks.github" value="${escAttr(soc.github)}"></div>
        <div class="field-group"><label class="field-label">LinkedIn</label><input type="url" class="studio-input" data-path="socialLinks.linkedin" value="${escAttr(soc.linkedin)}"></div>
        <div class="field-group"><label class="field-label">Instagram</label><input type="url" class="studio-input" data-path="socialLinks.instagram" value="${escAttr(soc.instagram)}"></div>
      </div>
    `;
  } else if (kind === 'footer' || secId === 'footer') {
    const f = state.footer || {};
    bodyHtml = `
      ${renderStyleOverrideBlock('footer', secStyle, { showCols: false, showCards: false, showRadius: false })}
      <div class="inspector-section-card">
        <div class="panel-heading">Footer Copyright &amp; Tagline</div>
        <div class="field-group"><label class="field-label">Copyright Name</label><input class="studio-input" data-path="footer.copyrightName" value="${escAttr(f.copyrightName)}"></div>
        <div class="field-group"><label class="field-label">Footer Tagline</label><input class="studio-input" data-path="footer.tagline" value="${escAttr(f.tagline)}"></div>
      </div>
    `;
  } else {
    const csIdx = (state.customSections || []).findIndex((c) => c.id === secId);
    const cs = csIdx >= 0 ? state.customSections[csIdx] : null;
    bodyHtml = cs
      ? `
        ${renderStyleOverrideBlock(secId, secStyle, { showCols: false, showCards: true })}
        <div class="inspector-section-card">
          <div class="panel-heading">Custom Block Content &amp; Layout</div>
          <div class="field-group">
            <label class="field-label">Layout Preset</label>
            <select class="studio-select" id="inspCustomLayout">
              <option value="card" ${(cs.layout || 'card') === 'card' ? 'selected' : ''}>Centered Feature Card</option>
              <option value="split" ${cs.layout === 'split' ? 'selected' : ''}>Split Photo + Text</option>
              <option value="columns" ${cs.layout === 'columns' ? 'selected' : ''}>Multi-Column</option>
              <option value="banner" ${cs.layout === 'banner' ? 'selected' : ''}>Accent CTA Banner</option>
              <option value="embed" ${cs.layout === 'embed' ? 'selected' : ''}>Custom HTML Widget</option>
            </select>
          </div>
          <div class="field-group"><label class="field-label">Eyebrow</label><input class="studio-input" data-path="customSections.${csIdx}.eyebrow" value="${escAttr(cs.eyebrow)}"></div>
          <div class="field-group"><label class="field-label">Title</label><input class="studio-input" data-path="customSections.${csIdx}.title" value="${escAttr(cs.title)}"></div>
          <div class="field-group"><label class="field-label">Content</label><textarea class="studio-textarea" data-path="customSections.${csIdx}.content">${escHtml(cs.content)}</textarea></div>
          <button type="button" class="btn-ghost" id="inspOpenCrudBtn" style="width:100%;justify-content:center;">
            <i class="fas fa-sliders"></i> Full Image / Delete Modal
          </button>
        </div>
      `
      : renderStyleOverrideBlock(secId, secStyle, { showCols: true, showCards: true });
  }

  container.innerHTML = `${headerHtml}${bodyHtml}`;

  // Highlight matching input if a specific editable field was clicked
  if (target.fieldPath) {
    const matched = container.querySelector(`[data-path="${CSS.escape(target.fieldPath)}"]`);
    if (matched) {
      matched.closest('.field-group')?.classList.add('inspector-field-active');
    }
  }

  // Header events
  container.querySelector('#inspectorBackBtn')?.addEventListener('click', () => onBack?.());

  const toggleLock = () => {
    store.update((draft) => {
      draft.lockedSections = draft.lockedSections || {};
      draft.lockedSections[secId] = !draft.lockedSections[secId];
    });
    onPreviewSync();
    onRerender();
  };
  container.querySelector('#inspLockToggle')?.addEventListener('click', toggleLock);
  container.querySelector('#inspBannerUnlockBtn')?.addEventListener('click', toggleLock);

  container.querySelector('#inspMoveUpBtn')?.addEventListener('click', () => {
    if (orderIdx <= 0) return;
    store.update((draft) => {
      const arr = draft.sectionOrder;
      [arr[orderIdx - 1], arr[orderIdx]] = [arr[orderIdx], arr[orderIdx - 1]];
    });
    onPreviewSync();
    onRerender();
  });

  container.querySelector('#inspMoveDownBtn')?.addEventListener('click', () => {
    if (orderIdx < 0 || orderIdx >= state.sectionOrder.length - 1) return;
    store.update((draft) => {
      const arr = draft.sectionOrder;
      [arr[orderIdx], arr[orderIdx + 1]] = [arr[orderIdx + 1], arr[orderIdx]];
    });
    onPreviewSync();
    onRerender();
  });

  container.querySelector('#inspVisibleToggle')?.addEventListener('change', (e) => {
    store.update((draft) => {
      if (draft.sections[secId]) draft.sections[secId].enabled = e.target.checked;
      const cs = draft.customSections.find((c) => c.id === secId);
      if (cs) cs.enabled = e.target.checked;
    });
    onPreviewSync();
  });

  // Shared sectionStyle override handlers
  const setSectionStyle = (key, val, rerenderAfter = false) => {
    store.update((draft) => {
      draft.sectionStyles = draft.sectionStyles || {};
      draft.sectionStyles[styleKey] = { ...(draft.sectionStyles[styleKey] || {}), [key]: val };
    });
    onPreviewSync();
    if (rerenderAfter) onRerender();
  };

  container.querySelector('#resetSecStyleBtn')?.addEventListener('click', () => {
    store.update((draft) => {
      if (draft.sectionStyles) delete draft.sectionStyles[styleKey];
    });
    onPreviewSync();
    onRerender();
    showToast('Reset section design to template defaults', 'info');
  });

  container.querySelectorAll('.sec-style-color').forEach((inp) => {
    inp.addEventListener('input', () => setSectionStyle(inp.dataset.stKey, inp.value));
  });

  container.querySelector('#secPadRange')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    const lbl = container.querySelector('#secPadVal');
    if (lbl) lbl.textContent = `${v}px`;
    setSectionStyle('paddingY', v);
  });

  container.querySelectorAll('[data-st-align]').forEach((btn) => {
    btn.addEventListener('click', () => setSectionStyle('align', btn.dataset.stAlign, true));
  });

  container.querySelector('#secCardStyleSelect')?.addEventListener('change', (e) => {
    setSectionStyle('cardStyle', e.target.value);
  });

  container.querySelector('#secColsSelect')?.addEventListener('change', (e) => {
    setSectionStyle('columns', e.target.value);
  });

  container.querySelector('#secRadRange')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    const lbl = container.querySelector('#secRadVal');
    if (lbl) lbl.textContent = `${v}px`;
    setSectionStyle('borderRadius', v);
  });

  // Generic [data-path] field syncing
  container.querySelectorAll('[data-path]').forEach((inp) => {
    inp.addEventListener('input', () => {
      const path = inp.dataset.path;
      const val = inp.value;
      if (path === 'contact.email' && val.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())) {
        return;
      }
      store.setByPath(path, val);
      onPreviewSync();
    });
  });

  // Photo inspector events
  if (kind === 'photo') {
    const slot = target.slot || 'profilePic';
    const slotPath =
      slot === 'profilePic' ? 'photo.profilePic' : slot === 'aboutPic' ? 'photo.aboutPic' : slot;
    const resetVal =
      slot === 'aboutPic'
        ? DEFAULT_ABOUT_PHOTO_SVG
        : slot.startsWith('projects.')
          ? CASE_STUDY_COVERS[Number(slot.split('.')[1] || 0) % CASE_STUDY_COVERS.length]
          : DEFAULT_PORTRAIT_SVG;

    const handleUpload = async (file) => {
      try {
        const res = await processImageFile(file);
        store.setByPath(slotPath, res.dataUrl);
        onPreviewSync();
        onRerender();
        showToast(`Updated photo (${res.width}x${res.height}, ${res.sizeKB}KB)`, 'success');
      } catch (err) {
        showToast(err.message, 'error');
      }
    };

    const dz = container.querySelector('#inspPhotoDropzone');
    if (dz) {
      ['dragenter', 'dragover'].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.add('dragover'); }));
      ['dragleave', 'drop'].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.remove('dragover'); }));
      dz.addEventListener('drop', (e) => { const f = e.dataTransfer?.files?.[0]; if (f) handleUpload(f); });
    }

    container.querySelector('#inspPhotoFileInput')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (f) handleUpload(f);
    });

    container.querySelector('#inspPhotoResetBtn')?.addEventListener('click', () => {
      store.setByPath(slotPath, resetVal);
      onPreviewSync();
      onRerender();
    });

    container.querySelector('#inspPhotoUrlBtn')?.addEventListener('click', () => {
      const u = container.querySelector('#inspPhotoUrlInput')?.value.trim();
      if (!u) return showToast('Enter a valid URL', 'error');
      store.setByPath(slotPath, u);
      onPreviewSync();
      onRerender();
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

    container.querySelector('#inspPosXRange')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      store.setByPath('photo.posX', v);
      const lbl = container.querySelector('#inspPosXVal');
      if (lbl) lbl.textContent = `${v}%`;
      onPreviewSync();
    });

    container.querySelector('#inspPosYRange')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      store.setByPath('photo.posY', v);
      const lbl = container.querySelector('#inspPosYVal');
      if (lbl) lbl.textContent = `${v}%`;
      onPreviewSync();
    });

    container.querySelector('#inspZoomRange')?.addEventListener('input', (e) => {
      const v = Number(e.target.value);
      store.setByPath('photo.zoom', v);
      const lbl = container.querySelector('#inspZoomVal');
      if (lbl) lbl.textContent = `${v.toFixed(2)}x`;
      onPreviewSync();
    });

    container.querySelector('#inspInspectParentBtn')?.addEventListener('click', () => {
      onSelectSectionTarget?.({ kind: 'section', sectionId: styleKey });
    });
  }

  // Nav events
  container.querySelector('#inspNavStyle')?.addEventListener('change', (e) => {
    store.setByPath('navigation.style', e.target.value);
    onPreviewSync();
  });
  container.querySelector('#inspNavForce')?.addEventListener('change', (e) => {
    store.setByPath('navigation.forceCustomColors', e.target.checked);
    onPreviewSync();
  });
  container.querySelector('#inspNavBg')?.addEventListener('input', (e) => {
    store.update((d) => { d.navigation.bgColor = e.target.value; d.navigation.forceCustomColors = true; });
    onPreviewSync();
  });
  container.querySelector('#inspNavTxt')?.addEventListener('input', (e) => {
    store.update((d) => { d.navigation.textColor = e.target.value; d.navigation.forceCustomColors = true; });
    onPreviewSync();
  });
  container.querySelector('#inspNavBlur')?.addEventListener('change', (e) => {
    store.setByPath('navigation.blur', e.target.checked);
    onPreviewSync();
  });
  container.querySelector('#inspNavOp')?.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    store.setByPath('navigation.opacity', v);
    const lbl = container.querySelector('#inspNavOpVal');
    if (lbl) lbl.textContent = `${v}%`;
    onPreviewSync();
  });

  // Hero specific
  container.querySelectorAll('[data-insp-hero-layout]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.update((d) => {
        d.builder.enabledOverrides = true;
        d.builder.heroLayout = btn.dataset.inspHeroLayout;
      });
      onPreviewSync();
      onRerender();
    });
  });
  container.querySelector('#inspBtnShape')?.addEventListener('change', (e) => {
    store.update((d) => {
      d.builder.enabledOverrides = true;
      d.builder.buttonShape = e.target.value;
    });
    onPreviewSync();
  });
  container.querySelector('#inspAvailToggle')?.addEventListener('change', (e) => {
    store.setByPath('brand.availabilityEnabled', e.target.checked);
    onPreviewSync();
  });
  container.querySelector('#inspSwitchPortraitBtn')?.addEventListener('click', () => {
    onSelectSectionTarget?.({ kind: 'photo', slot: 'profilePic', sectionId: 'hero' });
  });
  container.querySelector('#inspSwitchAboutPhotoBtn')?.addEventListener('click', () => {
    onSelectSectionTarget?.({ kind: 'photo', slot: 'aboutPic', sectionId: 'about' });
  });

  // Techstack specific
  container.querySelectorAll('[data-insp-ts-style]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.setByPath('techStack.displayStyle', btn.dataset.inspTsStyle);
      onPreviewSync();
      onRerender();
    });
  });
  container.querySelectorAll('[data-insp-ts-color]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.setByPath('techStack.colorMode', btn.dataset.inspTsColor);
      onPreviewSync();
      onRerender();
    });
  });
  container.querySelector('#inspTsHeroToggle')?.addEventListener('change', (e) => {
    store.setByPath('techStack.showInHero', e.target.checked);
    onPreviewSync();
  });
  container.querySelector('#inspOpenFullStackBtn')?.addEventListener('click', () => {
    onOpenPanel?.('techstack');
  });
  container.querySelectorAll('[data-insp-toggle-tech]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.inspToggleTech;
      const item = TECH_STACK_CATALOG.find((x) => x.id === id);
      if (!item) return;
      store.update((d) => {
        const list = d.techStack.items || [];
        const idx = list.findIndex((x) => x.id === id);
        if (idx >= 0) list.splice(idx, 1);
        else list.push(structuredClone(item));
        d.techStack.items = list;
      });
      onPreviewSync();
      onRerender();
    });
  });

  // Projects hover + card cover jump
  container.querySelector('#inspProjHoverFx')?.addEventListener('change', (e) => {
    store.update((d) => { d.builder.enabledOverrides = true; d.builder.hoverEffect = e.target.value; });
    onPreviewSync();
  });
  container.querySelectorAll('.insp-proj-photo-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      onSelectSectionTarget?.({
        kind: 'photo',
        slot: `projects.${btn.dataset.projIdx}.image`,
        sectionId: 'projects'
      });
    });
  });

  // Custom layout preset
  container.querySelector('#inspCustomLayout')?.addEventListener('change', (e) => {
    store.update((d) => {
      const cs = d.customSections.find((c) => c.id === secId);
      if (cs) cs.layout = e.target.value;
    });
    onPreviewSync();
  });

  // Full list CRUD modal trigger
  container.querySelector('#inspOpenCrudBtn')?.addEventListener('click', () => {
    onOpenSectionModal?.(secId === 'nav' ? 'hero' : secId);
  });
}
