import { SECTION_LABELS } from '../state/store.js';
import { escAttr, escHtml } from './panels/utils.js';

export function duplicateSectionInStore(store, secId) {
  if (!store || !secId || secId === 'nav' || secId === 'footer') return null;
  const s = store.state;
  const existingCustom = (s.customSections || []).find((c) => c.id === secId);
  const newId = `custom-${Date.now()}`;
  let title = SECTION_LABELS[secId] || 'Section Copy';
  let eyebrow = 'FEATURED';
  let content = '';
  let image = '';
  let layout = 'card';

  if (existingCustom) {
    title = `${existingCustom.title || 'Custom Section'} Copy`;
    eyebrow = existingCustom.eyebrow || 'FEATURED';
    content = existingCustom.content || '';
    image = existingCustom.image || '';
    layout = existingCustom.layout || 'card';
  } else if (secId === 'hero') {
    title = s.hero?.headline || 'Hero Spotlight Copy';
    eyebrow = s.hero?.eyebrow || 'SPOTLIGHT';
    content = s.hero?.subheadline || '';
    image = s.photo?.profilePic || '';
    layout = image ? 'split' : 'card';
  } else if (secId === 'about') {
    title = s.about?.heading || 'About Story Copy';
    eyebrow = 'STORY';
    content = [s.about?.story, s.about?.extendedBio].filter(Boolean).join('\n\n');
    image = s.photo?.aboutPic || '';
    layout = image ? 'split' : 'card';
  } else if (secId === 'projects') {
    title = `${s.sections?.projects?.heading || 'Projects'} Highlights`;
    eyebrow = 'SELECTED WORK';
    content = (s.projects || [])
      .map((p) => `${p.title} (${p.client || 'Client'})\n${p.description || ''}`)
      .join('\n\n');
    layout = 'columns';
  } else if (secId === 'services') {
    title = `${s.sections?.services?.heading || 'Services'} Overview`;
    eyebrow = 'CAPABILITIES';
    content = (s.services || [])
      .map((sv) => `${sv.title} — ${sv.price || ''}\n${sv.description || ''}`)
      .join('\n\n');
    layout = 'columns';
  } else if (secId === 'contact') {
    title = s.contact?.heading || 'Call To Action';
    eyebrow = 'GET IN TOUCH';
    content = `${s.contact?.subheading || ''}\n\nEmail: ${s.contact?.email || ''}\nLocation: ${s.contact?.location || ''}`.trim();
    layout = 'banner';
  } else {
    const secHeading = s.sections?.[secId]?.heading;
    title = `${secHeading || title} Copy`;
    eyebrow = secId.toUpperCase();
    content = s.sections?.[secId]?.subheading || `Editable duplicate block inspired by ${title}.`;
  }

  store.update((draft) => {
    draft.customSections = draft.customSections || [];
    draft.customSections.push({
      id: newId,
      title,
      eyebrow,
      content: content || 'Customize this duplicated section block in the Inspector or directly on canvas.',
      image,
      layout,
      enabled: true
    });
    const arr = draft.sectionOrder || [];
    const idx = arr.indexOf(secId);
    if (idx >= 0) {
      arr.splice(idx + 1, 0, newId);
    } else {
      arr.push(newId);
    }
    draft.sectionOrder = arr;
  });

  return newId;
}

export function buildLayersTreeModel(state = {}) {
  const locked = state.lockedSections || {};
  const sections = state.sections || {};
  const customSections = Array.isArray(state.customSections) ? state.customSections : [];
  const order = Array.isArray(state.sectionOrder) ? state.sectionOrder : [];

  const getChildrenForNode = (id, customObj) => {
    if (id === 'nav') {
      return [
        {
          id: 'nav-brand',
          label: `Brand: ${state.brand?.brandMark || 'Logo'}`,
          icon: 'fas fa-signature',
          target: { kind: 'nav', sectionId: 'nav', fieldPath: 'brand.brandMark' }
        },
        {
          id: 'nav-avail',
          label: 'Availability Pill',
          icon: 'fas fa-circle-dot',
          target: { kind: 'nav', sectionId: 'nav', fieldPath: 'brand.availabilityText' }
        }
      ];
    }
    if (id === 'hero') {
      return [
        {
          id: 'hero-headline',
          label: 'Headline & Intro',
          icon: 'fas fa-heading',
          target: { kind: 'section', sectionId: 'hero', fieldPath: 'hero.headline' }
        },
        {
          id: 'hero-photo',
          label: 'Portrait Photo Slot',
          icon: 'fas fa-image',
          target: { kind: 'photo', slot: 'profilePic', sectionId: 'hero', fieldPath: null }
        },
        {
          id: 'hero-cta',
          label: `CTA: ${state.hero?.primaryCtaLabel || 'Primary'}`,
          icon: 'fas fa-arrow-pointer',
          target: { kind: 'section', sectionId: 'hero', fieldPath: 'hero.primaryCtaLabel' }
        }
      ];
    }
    if (id === 'about') {
      return [
        {
          id: 'about-story',
          label: 'Primary Story Copy',
          icon: 'fas fa-align-left',
          target: { kind: 'section', sectionId: 'about', fieldPath: 'about.story' }
        },
        {
          id: 'about-photo',
          label: 'About Photo Slot',
          icon: 'fas fa-image',
          target: { kind: 'photo', slot: 'aboutPic', sectionId: 'about', fieldPath: null }
        }
      ];
    }
    if (id === 'projects') {
      return (state.projects || []).slice(0, 6).map((p, idx) => ({
        id: `proj-child-${idx}`,
        label: p.title || `Project ${idx + 1}`,
        icon: 'fas fa-folder',
        target: {
          kind: 'photo',
          slot: `projects.${idx}.image`,
          sectionId: 'projects',
          fieldPath: `projects.${idx}.title`
        }
      }));
    }
    if (id === 'techstack') {
      return [
        {
          id: 'ts-items',
          label: `${(state.techStack?.items || []).length} Active Stack Badges`,
          icon: 'fas fa-microchip',
          target: { kind: 'section', sectionId: 'techstack', fieldPath: 'techStack.heading' }
        }
      ];
    }
    if (id === 'contact') {
      return [
        {
          id: 'contact-email',
          label: state.contact?.email || 'Contact Email',
          icon: 'fas fa-envelope',
          target: { kind: 'section', sectionId: 'contact', fieldPath: 'contact.email' }
        },
        {
          id: 'contact-loc',
          label: state.contact?.location || 'Location',
          icon: 'fas fa-location-dot',
          target: { kind: 'section', sectionId: 'contact', fieldPath: 'contact.location' }
        }
      ];
    }
    if (id === 'footer') {
      return [
        {
          id: 'footer-name',
          label: state.footer?.copyrightName || 'Copyright Name',
          icon: 'fas fa-copyright',
          target: { kind: 'footer', sectionId: 'footer', fieldPath: 'footer.copyrightName' }
        }
      ];
    }
    if (customObj) {
      const cIdx = customSections.findIndex((c) => c.id === customObj.id);
      return [
        {
          id: `${id}-content`,
          label: `Layout: ${customObj.layout || 'card'}`,
          icon: 'fas fa-cubes',
          target: {
            kind: 'section',
            sectionId: id,
            fieldPath: cIdx >= 0 ? `customSections.${cIdx}.content` : null
          }
        }
      ];
    }
    const listMap = {
      services: state.services,
      skills: state.skills,
      experience: state.experience,
      education: state.education,
      testimonials: state.testimonials
    };
    if (Array.isArray(listMap[id])) {
      return [
        {
          id: `${id}-count`,
          label: `${listMap[id].length} items editable`,
          icon: 'fas fa-list-ul',
          target: { kind: 'section', sectionId: id, fieldPath: null }
        }
      ];
    }
    return [];
  };

  const nodes = [
    {
      id: 'nav',
      kind: 'nav',
      label: 'Navigation Bar',
      enabled: true,
      locked: Boolean(locked.nav),
      isCustom: false,
      reorderable: false,
      orderIndex: -1,
      children: getChildrenForNode('nav')
    }
  ];

  order.forEach((id, orderIndex) => {
    if (SECTION_LABELS[id]) {
      nodes.push({
        id,
        kind: 'section',
        label: SECTION_LABELS[id],
        enabled: sections[id]?.enabled !== false,
        locked: Boolean(locked[id]),
        isCustom: false,
        reorderable: true,
        orderIndex,
        children: getChildrenForNode(id)
      });
      return;
    }
    const customObj = customSections.find((c) => c.id === id);
    if (customObj) {
      nodes.push({
        id,
        kind: 'section',
        label: customObj.title || 'Custom Section',
        enabled: customObj.enabled !== false,
        locked: Boolean(locked[id]),
        isCustom: true,
        reorderable: true,
        orderIndex,
        children: getChildrenForNode(id, customObj)
      });
    }
  });

  nodes.push({
    id: 'footer',
    kind: 'footer',
    label: 'Footer & Legal',
    enabled: true,
    locked: Boolean(locked.footer),
    isCustom: false,
    reorderable: false,
    orderIndex: -1,
    children: getChildrenForNode('footer')
  });

  return nodes;
}

const expandedLayerIds = new Set(['hero', 'projects']);

export function renderLayersPanel(
  container,
  {
    state,
    store,
    selectedSectionId = null,
    onPreviewSync,
    onEditSection,
    onInspectTarget,
    onAddCustomSection,
    onRerender
  }
) {
  const nodes = buildLayersTreeModel(state);
  const reorderableCount = nodes.filter((n) => n.reorderable).length;

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:0.85rem;">
      <span class="field-hint">Drag rows to reorder · Lock stops edits</span>
      <button type="button" class="btn-primary" id="addCustomSecBtn" style="padding:0.4rem 0.72rem;font-size:0.76rem;white-space:nowrap;">
        <i class="fas fa-plus"></i> Custom
      </button>
    </div>

    <div class="layers-tree" id="layersTreeRoot">
      ${nodes
        .map((node) => {
          const hasChildren = node.children.length > 0;
          const isExpanded = expandedLayerIds.has(node.id);
          const isSelected = selectedSectionId === node.id;
          return `
            <div class="layer-tree-node ${isSelected ? 'selected' : ''} ${node.locked ? 'is-locked' : ''} ${!node.enabled ? 'is-hidden' : ''}"
                 data-layer-id="${escAttr(node.id)}"
                 data-order-idx="${node.orderIndex}"
                 draggable="${node.reorderable ? 'true' : 'false'}">
              <div class="layer-card layer-tree-row">
                <div class="layer-left">
                  ${
                    node.reorderable
                      ? `<span class="layer-drag-handle" title="Drag to reorder"><i class="fas fa-grip-vertical"></i></span>`
                      : `<span class="layer-drag-handle fixed" title="Fixed landmark"><i class="fas fa-thumbtack"></i></span>`
                  }
                  ${
                    hasChildren
                      ? `<button type="button" class="layer-expand-btn" data-expand-id="${escAttr(node.id)}" aria-expanded="${isExpanded ? 'true' : 'false'}" title="Toggle nested elements">
                          <i class="fas fa-chevron-${isExpanded ? 'down' : 'right'}"></i>
                        </button>`
                      : '<span style="width:16px;display:inline-block;"></span>'
                  }
                  ${
                    node.reorderable
                      ? `<input type="checkbox" class="sec-visible-toggle" data-sec-id="${escAttr(node.id)}" id="tog-${escAttr(node.id)}" ${node.enabled ? 'checked' : ''} title="Toggle visibility">`
                      : ''
                  }
                  <button type="button" class="layer-select-btn" data-inspect-sec="${escAttr(node.id)}" data-kind="${escAttr(node.kind)}">
                    <span>${escHtml(node.label)}</span>
                    ${node.isCustom ? '<span class="layer-badge">Custom</span>' : ''}
                    ${node.locked ? '<span class="layer-badge lock">Locked</span>' : ''}
                  </button>
                </div>
                <div class="layer-actions">
                  ${
                    node.reorderable
                      ? `<button type="button" class="mini-icon-btn sec-up-btn" data-idx="${node.orderIndex}" title="Move Up" ${node.orderIndex <= 0 ? 'disabled' : ''}>
                          <i class="fas fa-arrow-up"></i>
                        </button>
                        <button type="button" class="mini-icon-btn sec-down-btn" data-idx="${node.orderIndex}" title="Move Down" ${node.orderIndex >= reorderableCount - 1 ? 'disabled' : ''}>
                          <i class="fas fa-arrow-down"></i>
                        </button>
                        <button type="button" class="mini-icon-btn sec-dup-btn" data-sec-id="${escAttr(node.id)}" title="Duplicate Block">
                          <i class="fas fa-clone"></i>
                        </button>`
                      : ''
                  }
                  <button type="button" class="mini-icon-btn sec-lock-btn ${node.locked ? 'active' : ''}" data-sec-id="${escAttr(node.id)}" title="${node.locked ? 'Unlock Section' : 'Lock Section'}">
                    <i class="fas fa-${node.locked ? 'lock' : 'lock-open'}"></i>
                  </button>
                  <button type="button" class="mini-icon-btn sec-edit-btn" data-sec-id="${escAttr(node.id)}" data-kind="${escAttr(node.kind)}" title="Design & Edit">
                    <i class="fas fa-pen"></i>
                  </button>
                </div>
              </div>
              ${
                hasChildren && isExpanded
                  ? `<div class="layer-children">
                      ${node.children
                        .map(
                          (ch, cIdx) => `
                        <button type="button" class="layer-child-btn" data-child-node="${escAttr(node.id)}" data-child-idx="${cIdx}">
                          <i class="${escAttr(ch.icon)}" aria-hidden="true"></i>
                          <span>${escHtml(ch.label)}</span>
                        </button>
                      `
                        )
                        .join('')}
                    </div>`
                  : ''
              }
            </div>
          `;
        })
        .join('')}
    </div>
  `;

  container.querySelector('#addCustomSecBtn')?.addEventListener('click', onAddCustomSection);

  container.querySelectorAll('.layer-expand-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.expandId;
      if (expandedLayerIds.has(id)) expandedLayerIds.delete(id);
      else expandedLayerIds.add(id);
      onRerender?.();
    });
  });

  container.querySelectorAll('.layer-select-btn, .sec-edit-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const secId = btn.dataset.inspectSec || btn.dataset.secId;
      const kind = btn.dataset.kind || (secId === 'nav' || secId === 'footer' ? secId : 'section');
      if (onInspectTarget) {
        onInspectTarget({ kind, sectionId: secId, fieldPath: null });
      } else {
        onEditSection?.(secId);
      }
    });
  });

  container.querySelectorAll('.layer-child-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nodeId = btn.dataset.childNode;
      const idx = Number(btn.dataset.childIdx);
      const node = nodes.find((n) => n.id === nodeId);
      const child = node?.children?.[idx];
      if (child?.target && onInspectTarget) {
        onInspectTarget(child.target);
      }
    });
  });

  container.querySelectorAll('.sec-visible-toggle').forEach((chk) => {
    chk.addEventListener('change', (e) => {
      const id = chk.dataset.secId;
      store.update((draft) => {
        if (draft.sections[id]) draft.sections[id].enabled = e.target.checked;
        const cs = draft.customSections.find((c) => c.id === id);
        if (cs) cs.enabled = e.target.checked;
      });
      onPreviewSync?.();
      onRerender?.();
    });
  });

  container.querySelectorAll('.sec-up-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      if (idx <= 0) return;
      store.update((draft) => {
        const arr = draft.sectionOrder;
        [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
      });
      onPreviewSync?.();
      onRerender?.();
    });
  });

  container.querySelectorAll('.sec-down-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      store.update((draft) => {
        const arr = draft.sectionOrder;
        if (idx >= arr.length - 1) return;
        [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
      });
      onPreviewSync?.();
      onRerender?.();
    });
  });

  container.querySelectorAll('.sec-lock-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const secId = btn.dataset.secId;
      store.update((draft) => {
        draft.lockedSections = draft.lockedSections || {};
        draft.lockedSections[secId] = !draft.lockedSections[secId];
      });
      onPreviewSync?.();
      onRerender?.();
    });
  });

  container.querySelectorAll('.sec-dup-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const createdId = duplicateSectionInStore(store, btn.dataset.secId);
      if (createdId) {
        onPreviewSync?.();
        onRerender?.();
      }
    });
  });

  // HTML5 Drag & Drop Reorder
  let dragSourceId = null;
  container.querySelectorAll('.layer-tree-node[draggable="true"]').forEach((nodeEl) => {
    nodeEl.addEventListener('dragstart', (e) => {
      dragSourceId = nodeEl.dataset.layerId;
      nodeEl.classList.add('dragging');
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', dragSourceId);
      }
    });
    nodeEl.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (!dragSourceId || dragSourceId === nodeEl.dataset.layerId) return;
      nodeEl.classList.add('drag-over');
    });
    nodeEl.addEventListener('dragleave', () => {
      nodeEl.classList.remove('drag-over');
    });
    nodeEl.addEventListener('drop', (e) => {
      e.preventDefault();
      nodeEl.classList.remove('drag-over');
      const targetId = nodeEl.dataset.layerId;
      if (!dragSourceId || !targetId || dragSourceId === targetId) return;
      store.update((draft) => {
        const arr = [...(draft.sectionOrder || [])];
        const fromIdx = arr.indexOf(dragSourceId);
        const toIdx = arr.indexOf(targetId);
        if (fromIdx < 0 || toIdx < 0) return;
        const [moved] = arr.splice(fromIdx, 1);
        arr.splice(toIdx, 0, moved);
        draft.sectionOrder = arr;
      });
      dragSourceId = null;
      onPreviewSync?.();
      onRerender?.();
    });
    nodeEl.addEventListener('dragend', () => {
      dragSourceId = null;
      container.querySelectorAll('.layer-tree-node').forEach((n) => {
        n.classList.remove('dragging', 'drag-over');
      });
    });
  });
}
