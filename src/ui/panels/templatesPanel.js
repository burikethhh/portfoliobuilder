import { escAttr, escHtml } from './utils.js';

function renderMiniLayoutPreview(tpl) {
  const [bg = '#0c0e14', primary = '#818cf8', secondary = '#22d3ee', text = '#f3f4f8'] =
    tpl.palette || [];

  if (tpl.layoutType === 'sidebar') {
    return `
      <div style="display:grid;grid-template-columns:36% 1fr;gap:6px;height:100%;align-items:stretch;">
        <div style="background:${text}12;border-radius:6px;padding:6px;display:flex;flex-direction:column;justify-content:space-between;border:1px solid ${text}18;">
          <div style="width:22px;height:26px;border-radius:5px;background:${primary}55;border:1px solid ${primary};"></div>
          <div>
            <div style="height:4px;width:85%;border-radius:2px;background:${text};opacity:0.85;margin-bottom:3px;"></div>
            <div style="height:3px;width:60%;border-radius:2px;background:${primary};opacity:0.9;"></div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;justify-content:space-between;padding:2px 0;">
          <div style="height:7px;width:90%;border-radius:3px;background:${text};opacity:0.88;"></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;">
            <div style="height:24px;border-radius:4px;background:${primary}33;border:1px solid ${primary}66;"></div>
            <div style="height:24px;border-radius:4px;background:${secondary}33;border:1px solid ${secondary}66;"></div>
          </div>
          <div style="height:5px;width:62%;border-radius:3px;background:${text};opacity:0.45;"></div>
        </div>
      </div>
    `;
  }

  if (tpl.layoutType === 'bento' || tpl.layoutType === 'dashboard-widgets') {
    return `
      <div style="display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;gap:4px;height:100%;padding-top:10px;">
        <div style="grid-column:span 2;background:${text}14;border:1px solid ${primary}66;border-radius:5px;"></div>
        <div style="background:${primary}55;border-radius:5px;"></div>
        <div style="background:${secondary}44;border-radius:5px;"></div>
        <div style="grid-column:span 2;background:${text}10;border:1px solid ${text}22;border-radius:5px;"></div>
      </div>
    `;
  }

  if (tpl.layoutType === '3d-stage') {
    return `
      <div style="display:grid;grid-template-columns:1fr 42%;gap:8px;height:100%;align-items:center;padding-top:6px;">
        <div>
          <div style="height:6px;width:85%;border-radius:3px;background:${text};opacity:0.9;margin-bottom:4px;"></div>
          <div style="height:4px;width:62%;border-radius:3px;background:${primary};margin-bottom:6px;"></div>
          <div style="height:10px;width:54%;border-radius:999px;background:linear-gradient(90deg,${primary},${secondary});"></div>
        </div>
        <div style="height:56px;border-radius:8px;background:linear-gradient(135deg,${primary}55,${secondary}44);border:1.5px solid ${secondary};transform:perspective(120px) rotateY(-14deg);box-shadow:4px 6px 0 ${primary}55;"></div>
      </div>
    `;
  }

  if (tpl.layoutType === 'masonry-gallery' || tpl.layoutType === 'horizontal-scroll') {
    return `
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;height:100%;padding-top:12px;">
        <div style="background:${primary}44;border-radius:4px;height:100%;"></div>
        <div style="display:grid;gap:4px;">
          <div style="background:${secondary}55;border-radius:4px;"></div>
          <div style="background:${text}22;border-radius:4px;"></div>
        </div>
        <div style="background:${primary}33;border:1px solid ${primary};border-radius:4px;height:82%;"></div>
      </div>
    `;
  }

  if (tpl.layoutType === 'timeline-resume' || tpl.layoutType === 'linktree-onepager') {
    return `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;height:100%;padding-top:10px;">
        <div style="width:18px;height:18px;border-radius:50%;background:${primary};"></div>
        <div style="height:8px;width:72%;border-radius:999px;background:${text}22;border:1px solid ${primary};"></div>
        <div style="height:8px;width:72%;border-radius:999px;background:${primary}44;"></div>
        <div style="height:8px;width:58%;border-radius:999px;background:${secondary}44;"></div>
      </div>
    `;
  }

  if (tpl.layoutType === 'command-bar' || tpl.layoutType === 'terminal' || tpl.layoutType === 'ide' || tpl.layoutType === 'retro-os') {
    return `
      <div style="background:${text}08;border:1px solid ${primary}66;border-radius:4px;height:100%;display:flex;flex-direction:column;overflow:hidden;">
        <div style="height:12px;background:${primary}44;display:flex;align-items:center;gap:3px;padding:0 5px;">
          <span style="width:4px;height:4px;border-radius:50%;background:${text};"></span>
          <span style="width:4px;height:4px;border-radius:50%;background:${secondary};"></span>
        </div>
        <div style="padding:7px;display:grid;gap:4px;">
          <div style="height:5px;width:65%;background:${primary};border-radius:2px;"></div>
          <div style="height:4px;width:88%;background:${text};opacity:0.55;border-radius:2px;"></div>
          <div style="display:flex;gap:4px;margin-top:3px;">
            <span style="height:14px;width:30%;background:${secondary}44;border-radius:2px;"></span>
            <span style="height:14px;width:30%;background:${primary}33;border-radius:2px;"></span>
          </div>
        </div>
      </div>
    `;
  }

  if (tpl.layoutType === 'brutalist' || tpl.layoutType === 'comic' || tpl.layoutType === 'card-stack') {
    return `
      <div style="display:flex;flex-direction:column;justify-content:space-between;height:100%;padding-top:12px;">
        <div style="height:14px;width:88%;background:${primary};border:2px solid ${text};box-shadow:2px 2px 0 ${text};"></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;">
          <div style="height:26px;background:${bg};border:2px solid ${text};box-shadow:2px 2px 0 ${text};"></div>
          <div style="height:26px;background:${secondary};border:2px solid ${text};box-shadow:2px 2px 0 ${text};"></div>
        </div>
      </div>
    `;
  }

  if (
    tpl.layoutType === 'arch-portrait' ||
    tpl.layoutType === 'editorial-portrait' ||
    tpl.layoutType === 'lookbook' ||
    tpl.layoutType === 'magazine-spreads' ||
    tpl.layoutType === 'split-scroll-pin'
  ) {
    const radius = tpl.layoutType === 'arch-portrait' ? '999px 999px 4px 4px' : '5px';
    return `
      <div style="display:grid;grid-template-columns:1fr 38%;gap:8px;height:100%;align-items:center;padding-top:6px;">
        <div>
          <div style="height:7px;width:92%;border-radius:3px;background:${text};opacity:0.9;margin-bottom:4px;"></div>
          <div style="height:5px;width:70%;border-radius:3px;background:${primary};margin-bottom:6px;"></div>
          <div style="height:10px;width:48%;border-radius:999px;background:${primary};"></div>
        </div>
        <div style="height:58px;border-radius:${radius};background:linear-gradient(155deg,${primary}88,${secondary}55);border:1px solid ${text}33;"></div>
      </div>
    `;
  }

  return `
    <div class="tpl-mini-nav">
      <div class="tpl-mini-dots">
        <span style="background:${primary}"></span>
        <span style="background:${secondary}"></span>
      </div>
      <div class="tpl-mini-line sm" style="background:${text};width:34%;"></div>
    </div>
    <div class="tpl-mini-hero">
      <div class="tpl-mini-line" style="background:${text};"></div>
      <div class="tpl-mini-line sm" style="background:${primary};"></div>
    </div>
    <div class="tpl-mini-cards">
      <div class="tpl-mini-box" style="background:${primary};"></div>
      <div class="tpl-mini-box" style="background:${secondary};"></div>
    </div>
  `;
}

export function renderTemplatesPanel(
  container,
  {
    templates,
    activeTemplateId,
    isScratchMode,
    filters,
    favorites = [],
    recents = [],
    onFilterChange,
    onSelectTemplate,
    onToggleFavorite,
    onCompareTemplate,
    onStartDiyScratch
  }
) {
  const { search = '', category = 'all', tier = 'all', motion = 'all' } = filters;
  const favSet = new Set(favorites);

  const filtered = templates.filter((tpl) => {
    if (tier === 'featured' && !tpl.featured) return false;
    if (tier === 'favorites' && !favSet.has(tpl.id)) return false;
    if (motion !== 'all' && (tpl.motion || 'subtle') !== motion) return false;
    if (category !== 'all') {
      const cats = Array.isArray(tpl.categories) ? tpl.categories : [];
      if (
        !cats.includes(category) &&
        tpl.layoutType !== category &&
        tpl.niche !== category &&
        tpl.arch !== category
      ) {
        return false;
      }
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      const hay = `${tpl.name} ${tpl.description} ${tpl.niche || ''} ${tpl.arch || ''} ${(tpl.categories || []).join(' ')} ${tpl.layoutType || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const categories = [
    { id: 'all', label: `All (${templates.length})` },
    { id: 'niche', label: 'Niches' },
    { id: '3d', label: '3D & Spatial' },
    { id: 'minimal', label: 'Minimalist' },
    { id: 'brutalist', label: 'Brutalist' },
    { id: 'editorial', label: 'Editorial' },
    { id: 'developer', label: 'Developer & OS' },
    { id: 'bento', label: 'Bento' },
    { id: 'agency', label: 'Agency' },
    { id: 'creative', label: 'Creative' },
    { id: 'motion', label: 'High Motion' },
    { id: 'dark', label: 'Dark' },
    { id: 'light', label: 'Light' }
  ];

  const filterTabs = [
    { id: 'all', label: `All (${templates.length})` },
    { id: 'featured', label: 'Featured' },
    { id: 'favorites', label: `★ Saved (${favSet.size})` }
  ];

  const recentTemplates = recents
    .map((id) => templates.find((t) => t.id === id))
    .filter(Boolean)
    .slice(0, 4);

  container.innerHTML = `
    <div class="diy-banner-card">
      <div class="diy-banner-head">
        <strong style="font-size:0.86rem;"><i class="fas fa-sliders"></i> Build From Scratch (DIY Engine)</strong>
        <span class="tier-tag free" style="position:static;">FREE DIY</span>
      </div>
      <p class="field-hint" style="color:#cbd5e1;">
        Craft a bespoke site with the Builder Engine &amp; 38-tool Tech Stack Designer — 100% free export.
      </p>
      <button type="button" class="btn-primary" id="startDiyScratchBtn" style="width:100%;justify-content:center;font-size:0.8rem;">
        <i class="fas fa-hammer"></i> ${isScratchMode ? 'Open DIY Builder Controls' : 'Launch DIY Scratch Canvas'}
      </button>
    </div>

    ${
      recentTemplates.length
        ? `<div class="panel-section" style="margin-bottom:0.85rem;">
            <div class="field-hint" style="font-weight:700;margin-bottom:5px;">Recently Opened</div>
            <div class="chip-scroll" style="margin-bottom:0;">
              ${recentTemplates
                .map(
                  (rt) =>
                    `<button type="button" class="chip-btn ${!isScratchMode && rt.id === activeTemplateId ? 'active' : ''}" data-recent-tpl="${escAttr(rt.id)}">${escHtml(rt.name)}</button>`
                )
                .join('')}
            </div>
          </div>`
        : ''
    }

    <div class="search-box">
      <i class="fas fa-search" aria-hidden="true"></i>
      <input type="search" id="tplSearchInput" class="studio-input" placeholder="Search ${templates.length} designs or niches..." value="${escAttr(search)}">
    </div>

    <div class="source-pills" style="grid-template-columns:repeat(3,1fr);">
      ${filterTabs
        .map(
          (t) => `<button type="button" class="pill-tab ${tier === t.id ? 'active' : ''}" data-tier="${t.id}">${t.label}</button>`
        )
        .join('')}
    </div>

    <div class="chip-scroll">
      ${categories
        .map(
          (c) => `<button type="button" class="chip-btn ${category === c.id ? 'active' : ''}" data-cat="${c.id}">${c.label}</button>`
        )
        .join('')}
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;">
      <span class="field-hint">${filtered.length} design${filtered.length === 1 ? '' : 's'} shown</span>
      <select class="studio-select" id="tplMotionFilter" style="width:auto;padding:3px 8px;font-size:0.72rem;" aria-label="Filter by motion level">
        <option value="all" ${motion === 'all' ? 'selected' : ''}>Motion: Any</option>
        <option value="rich" ${motion === 'rich' ? 'selected' : ''}>Rich Motion</option>
        <option value="subtle" ${motion === 'subtle' ? 'selected' : ''}>Subtle Motion</option>
        <option value="none" ${motion === 'none' ? 'selected' : ''}>Minimal Static</option>
      </select>
    </div>

    <div class="tpl-grid" id="tplCardsGrid">
      ${
        filtered.length
          ? filtered
              .map((tpl) => {
                const bg = tpl.palette?.[0] || '#0c0e14';
                const isActive = !isScratchMode && tpl.id === activeTemplateId;
                const isFav = favSet.has(tpl.id);

                return `
                  <div class="tpl-card ${isActive ? 'active' : ''}" data-tpl-id="${escAttr(tpl.id)}" role="button" tabindex="0">
                    <div class="tpl-thumb" style="background:${bg};">
                      <span class="tier-tag free">FREE</span>
                      <div class="tpl-card-actions">
                        <button type="button" class="tpl-mini-action ${isFav ? 'fav-active' : ''}" data-fav-tpl="${escAttr(tpl.id)}" title="${isFav ? 'Remove favorite' : 'Favorite template'}">
                          <i class="${isFav ? 'fas' : 'far'} fa-star" aria-hidden="true"></i>
                        </button>
                        <button type="button" class="tpl-mini-action" data-cmp-tpl="${escAttr(tpl.id)}" title="Compare side-by-side">
                          <i class="fas fa-columns" aria-hidden="true"></i>
                        </button>
                      </div>
                      ${renderMiniLayoutPreview(tpl)}
                    </div>
                    <div class="tpl-meta">
                      <h4 title="${escAttr(tpl.name)}">${escHtml(tpl.name)}</h4>
                      <p title="${escAttr(tpl.description)}">${escHtml(tpl.description)}</p>
                    </div>
                  </div>
                `;
              })
              .join('')
          : `<p class="field-hint" style="grid-column:1/-1;text-align:center;padding:24px 8px;">No templates match your filter.</p>`
      }
    </div>
  `;

  container.querySelector('#startDiyScratchBtn')?.addEventListener('click', () => {
    onStartDiyScratch?.();
  });

  container.querySelector('#tplSearchInput')?.addEventListener('input', (e) => {
    onFilterChange({ search: e.target.value });
  });

  container.querySelector('#tplMotionFilter')?.addEventListener('change', (e) => {
    onFilterChange({ motion: e.target.value });
  });

  container.querySelectorAll('[data-tier]').forEach((btn) => {
    btn.addEventListener('click', () => onFilterChange({ tier: btn.dataset.tier }));
  });

  container.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => onFilterChange({ category: btn.dataset.cat }));
  });

  container.querySelectorAll('[data-recent-tpl]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tpl = templates.find((t) => t.id === btn.dataset.recentTpl);
      if (tpl) onSelectTemplate(tpl);
    });
  });

  container.querySelectorAll('[data-fav-tpl]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      onToggleFavorite?.(btn.dataset.favTpl);
    });
  });

  container.querySelectorAll('[data-cmp-tpl]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const tpl = templates.find((t) => t.id === btn.dataset.cmpTpl);
      if (tpl) onCompareTemplate?.(tpl);
    });
  });

  container.querySelectorAll('.tpl-card').forEach((card) => {
    const pick = () => {
      const tpl = templates.find((t) => t.id === card.dataset.tplId);
      if (tpl) onSelectTemplate(tpl);
    };
    card.addEventListener('click', pick);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        pick();
      }
    });
  });
}
