import { openStudioModal, closeStudioModal, showToast } from './modals.js';
import { processImageFile } from '../utils/imageProcessor.js';
import { CASE_STUDY_COVERS } from '../shared/defaultMedia.js';

function escAttr(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function openSectionEditorModal(sectionId, store, onSynced) {
  const customSection = store.state.customSections.find((cs) => cs.id === sectionId);
  if (customSection) {
    openCustomSectionModal({ store, existing: customSection, onSynced });
    return;
  }

  if (sectionId === 'hero') {
    const s = store.state;
    openStudioModal({
      title: 'Edit Hero & Portrait Banner',
      renderBody: (bodyEl) => {
        bodyEl.innerHTML = `
          <div class="field-group"><label class="field-label">Brand Name / Nav Logo</label><input id="edBrandMark" class="studio-input" value="${escAttr(s.brand.brandMark)}"></div>
          <div class="field-group"><label class="field-label">Role / Eyebrow</label><input id="edHeroEyebrow" class="studio-input" value="${escAttr(s.hero.eyebrow)}"></div>
          <div class="field-group"><label class="field-label">Main Headline</label><textarea id="edHeroHeadline" class="studio-textarea">${escAttr(s.hero.headline)}</textarea></div>
          <div class="field-group"><label class="field-label">Subheadline / Intro</label><textarea id="edHeroSub" class="studio-textarea">${escAttr(s.hero.subheadline)}</textarea></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div class="field-group"><label class="field-label">Primary CTA Label</label><input id="edCta1Label" class="studio-input" value="${escAttr(s.hero.primaryCtaLabel)}"></div>
            <div class="field-group"><label class="field-label">Primary CTA Link</label><input id="edCta1Href" class="studio-input" value="${escAttr(s.hero.primaryCtaHref)}"></div>
            <div class="field-group"><label class="field-label">Secondary CTA Label</label><input id="edCta2Label" class="studio-input" value="${escAttr(s.hero.secondaryCtaLabel)}"></div>
            <div class="field-group"><label class="field-label">Secondary CTA Link</label><input id="edCta2Href" class="studio-input" value="${escAttr(s.hero.secondaryCtaHref)}"></div>
          </div>
          <div class="field-group"><label class="field-label">Availability Badge Text</label><input id="edAvailText" class="studio-input" value="${escAttr(s.brand.availabilityText)}"></div>
        `;
      },
      buttons: [
        { label: 'Cancel', className: 'btn-ghost' },
        {
          label: 'Save Hero',
          className: 'btn-primary',
          onClick: ({ bodyEl }) => {
            store.update((d) => {
              d.brand.brandMark = bodyEl.querySelector('#edBrandMark').value.trim();
              d.brand.availabilityText = bodyEl.querySelector('#edAvailText').value.trim();
              d.hero.eyebrow = bodyEl.querySelector('#edHeroEyebrow').value.trim();
              d.hero.headline = bodyEl.querySelector('#edHeroHeadline').value.trim();
              d.hero.subheadline = bodyEl.querySelector('#edHeroSub').value.trim();
              d.hero.primaryCtaLabel = bodyEl.querySelector('#edCta1Label').value.trim();
              d.hero.primaryCtaHref = bodyEl.querySelector('#edCta1Href').value.trim() || '#projects';
              d.hero.secondaryCtaLabel = bodyEl.querySelector('#edCta2Label').value.trim();
              d.hero.secondaryCtaHref = bodyEl.querySelector('#edCta2Href').value.trim() || '#contact';
            });
            closeStudioModal();
            showToast('Hero updated!', 'success');
            if (onSynced) onSynced();
          }
        }
      ]
    });
    return;
  }

  if (sectionId === 'about') {
    const s = store.state;
    const stats = structuredClone(s.about.stats || []);
    openStudioModal({
      title: 'Edit About & Key Metrics',
      renderBody: (bodyEl) => {
        bodyEl.innerHTML = `
          <div class="field-group"><label class="field-label">Section Heading</label><input id="edAboutHead" class="studio-input" value="${escAttr(s.about.heading)}"></div>
          <div class="field-group"><label class="field-label">Main Story</label><textarea id="edAboutStory" class="studio-textarea">${escAttr(s.about.story)}</textarea></div>
          <div class="field-group"><label class="field-label">Extended Bio</label><textarea id="edAboutExt" class="studio-textarea">${escAttr(s.about.extendedBio)}</textarea></div>
          <div class="panel-heading" style="margin-top:1rem;">Editable Stats (3 Metrics)</div>
          <div style="display:grid;gap:8px;">
            ${stats
              .map(
                (st, i) => `
              <div style="display:grid;grid-template-columns:120px 1fr;gap:8px;">
                <input class="studio-input" data-stat-val="${i}" value="${escAttr(st.value)}" placeholder="7+">
                <input class="studio-input" data-stat-lbl="${i}" value="${escAttr(st.label)}" placeholder="Years Experience">
              </div>`
              )
              .join('')}
          </div>
        `;
      },
      buttons: [
        { label: 'Cancel', className: 'btn-ghost' },
        {
          label: 'Save About',
          className: 'btn-primary',
          onClick: ({ bodyEl }) => {
            store.update((d) => {
              d.about.heading = bodyEl.querySelector('#edAboutHead').value.trim();
              d.about.story = bodyEl.querySelector('#edAboutStory').value.trim();
              d.about.extendedBio = bodyEl.querySelector('#edAboutExt').value.trim();
              d.about.stats = stats.map((_, i) => ({
                value: bodyEl.querySelector(`[data-stat-val="${i}"]`)?.value.trim() || '',
                label: bodyEl.querySelector(`[data-stat-lbl="${i}"]`)?.value.trim() || ''
              }));
            });
            closeStudioModal();
            showToast('About & stats updated!', 'success');
            if (onSynced) onSynced();
          }
        }
      ]
    });
    return;
  }

  if (sectionId === 'contact') {
    const s = store.state;
    openStudioModal({
      title: 'Edit Contact & Socials',
      renderBody: (bodyEl) => {
        bodyEl.innerHTML = `
          <div class="field-group"><label class="field-label">Heading</label><input id="edContHead" class="studio-input" value="${escAttr(s.contact.heading)}"></div>
          <div class="field-group"><label class="field-label">Subheading</label><input id="edContSub" class="studio-input" value="${escAttr(s.contact.subheading)}"></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div class="field-group"><label class="field-label">Email</label><input id="edContEmail" class="studio-input" type="email" value="${escAttr(s.contact.email)}"></div>
            <div class="field-group"><label class="field-label">Phone</label><input id="edContPhone" class="studio-input" value="${escAttr(s.contact.phone)}"></div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div class="field-group"><label class="field-label">Location</label><input id="edContLoc" class="studio-input" value="${escAttr(s.contact.location)}"></div>
            <div class="field-group"><label class="field-label">Button Text</label><input id="edContBtn" class="studio-input" value="${escAttr(s.contact.ctaButtonText)}"></div>
          </div>
        `;
      },
      buttons: [
        { label: 'Cancel', className: 'btn-ghost' },
        {
          label: 'Save Contact',
          className: 'btn-primary',
          onClick: ({ bodyEl }) => {
            store.update((d) => {
              d.contact.heading = bodyEl.querySelector('#edContHead').value.trim();
              d.contact.subheading = bodyEl.querySelector('#edContSub').value.trim();
              d.contact.email = bodyEl.querySelector('#edContEmail').value.trim();
              d.contact.phone = bodyEl.querySelector('#edContPhone').value.trim();
              d.contact.location = bodyEl.querySelector('#edContLoc').value.trim();
              d.contact.ctaButtonText = bodyEl.querySelector('#edContBtn').value.trim();
            });
            closeStudioModal();
            showToast('Contact section updated!', 'success');
            if (onSynced) onSynced();
          }
        }
      ]
    });
    return;
  }

  if (sectionId === 'services') {
    openArrayCrudModal({
      title: 'Edit Services & Packages',
      store,
      getItems: (s) => structuredClone(s.services),
      setItems: (s, items) => { s.services = items; },
      newItem: () => ({
        title: 'Design & Build Sprint',
        priceTag: 'From ₱30k',
        description: 'Rapid product design and full-stack implementation.'
      }),
      renderRow: (item, idx) => `
        <div class="crud-card" data-idx="${idx}">
          <div style="display:grid;grid-template-columns:1fr 130px auto;gap:8px;margin-bottom:8px;">
            <input class="studio-input" data-field="title" value="${escAttr(item.title)}" placeholder="Service title">
            <input class="studio-input" data-field="priceTag" value="${escAttr(item.priceTag)}" placeholder="Price / Tag">
            <button type="button" class="mini-icon-btn" data-remove="${idx}" title="Delete"><i class="fas fa-trash"></i></button>
          </div>
          <textarea class="studio-textarea" data-field="description" placeholder="Service description">${escAttr(item.description)}</textarea>
        </div>`,
      onSynced
    });
    return;
  }

  if (sectionId === 'techstack') {
    const ts = store.state.techStack || {};
    openStudioModal({
      title: 'Edit Tech Stack Section Header',
      renderBody: (bodyEl) => {
        bodyEl.innerHTML = `
          <div class="field-group"><label class="field-label">Section Heading</label><input id="edTsHead" class="studio-input" value="${escAttr(ts.heading || 'Technologies & Stack')}"></div>
          <div class="field-group"><label class="field-label">Subheading</label><textarea id="edTsSub" class="studio-textarea">${escAttr(ts.subheading || '')}</textarea></div>
          <p class="field-hint">Tip: Open the <strong>Stack</strong> tab in the left rail to toggle HTML5, CSS3, JavaScript, PHP, React, Three.js &amp; 36+ tools or add custom stacks.</p>
        `;
      },
      buttons: [
        { label: 'Cancel', className: 'btn-ghost' },
        {
          label: 'Save Header',
          className: 'btn-primary',
          onClick: ({ bodyEl }) => {
            store.update((d) => {
              d.techStack.heading = bodyEl.querySelector('#edTsHead').value.trim();
              d.techStack.subheading = bodyEl.querySelector('#edTsSub').value.trim();
            });
            closeStudioModal();
            showToast('Tech stack header updated!', 'success');
            if (onSynced) onSynced();
          }
        }
      ]
    });
    return;
  }

  if (sectionId === 'skills') {
    openArrayCrudModal({
      title: 'Edit Skills & Stack',
      store,
      getItems: (s) => structuredClone(s.skills),
      setItems: (s, items) => { s.skills = items; },
      newItem: () => ({ name: 'New Technology', category: 'Core', level: 85 }),
      renderRow: (item, idx) => `
        <div class="crud-card" data-idx="${idx}">
          <div style="display:grid;grid-template-columns:1fr 130px auto;gap:8px;align-items:center;margin-bottom:8px;">
            <input class="studio-input" data-field="name" value="${escAttr(item.name)}" placeholder="Skill name">
            <input class="studio-input" data-field="category" value="${escAttr(item.category)}" placeholder="Category">
            <button type="button" class="mini-icon-btn" data-remove="${idx}" title="Delete"><i class="fas fa-trash"></i></button>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <input type="range" class="studio-range" data-field="level" min="10" max="100" value="${Number(item.level ?? 85)}">
            <span class="field-hint" style="min-width:38px;" data-level-label>${Number(item.level ?? 85)}%</span>
          </div>
        </div>`,
      bindRowEvents: (row, item) => {
        const range = row.querySelector('[data-field="level"]');
        const lbl = row.querySelector('[data-level-label]');
        range?.addEventListener('input', () => {
          item.level = Number(range.value);
          if (lbl) lbl.textContent = `${item.level}%`;
        });
      },
      onSynced
    });
    return;
  }

  if (sectionId === 'projects') {
    openArrayCrudModal({
      title: 'Edit Projects & Case Study Covers',
      store,
      getItems: (s) => structuredClone(s.projects),
      setItems: (s, items) => { s.projects = items; },
      newItem: (len) => ({
        title: 'New Case Study',
        client: 'Client Name',
        year: '2026',
        category: 'Web App',
        description: 'Describe the problem, solution, and engineering approach.',
        outcome: 'Measurable business result or performance lift.',
        technologies: ['TypeScript', 'React'],
        image: CASE_STUDY_COVERS[len % CASE_STUDY_COVERS.length],
        liveUrl: 'https://example.com',
        repoUrl: 'https://github.com'
      }),
      renderRow: (item, idx) => `
        <div class="crud-card" data-idx="${idx}">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
            <img src="${escAttr(item.image || CASE_STUDY_COVERS[0])}" data-proj-preview="${idx}" style="width:88px;height:56px;border-radius:8px;object-fit:cover;border:1px solid rgba(255,255,255,0.16);" alt="Cover">
            <div style="flex:1;display:flex;gap:8px;flex-wrap:wrap;">
              <label class="btn-ghost" style="cursor:pointer;">
                <i class="fas fa-camera"></i> Upload Cover Photo
                <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" data-proj-file="${idx}" hidden>
              </label>
              <button type="button" class="mini-icon-btn" data-remove="${idx}" title="Delete project"><i class="fas fa-trash"></i></button>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1.3fr 1fr 80px;gap:8px;margin-bottom:8px;">
            <input class="studio-input" data-field="title" value="${escAttr(item.title)}" placeholder="Project Title">
            <input class="studio-input" data-field="client" value="${escAttr(item.client)}" placeholder="Client">
            <input class="studio-input" data-field="year" value="${escAttr(item.year)}" placeholder="2026">
          </div>
          <textarea class="studio-textarea" data-field="description" style="margin-bottom:8px;" placeholder="Project narrative">${escAttr(item.description)}</textarea>
          <input class="studio-input" data-field="outcome" value="${escAttr(item.outcome || '')}" style="margin-bottom:8px;" placeholder="Measured outcome (shown in case study lightbox)">
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">
            <input class="studio-input" data-field="technologies" value="${escAttr((item.technologies || []).join(', '))}" placeholder="React, Node.js">
            <input class="studio-input" data-field="liveUrl" value="${escAttr(item.liveUrl || '')}" placeholder="Live URL">
            <input class="studio-input" data-field="repoUrl" value="${escAttr(item.repoUrl || '')}" placeholder="GitHub URL">
          </div>
        </div>`,
      bindRowEvents: (row, item, idx) => {
        const fileIn = row.querySelector(`[data-proj-file="${idx}"]`);
        const prev = row.querySelector(`[data-proj-preview="${idx}"]`);
        fileIn?.addEventListener('change', async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          try {
            const res = await processImageFile(file, { maxWidth: 1280, maxHeight: 900 });
            item.image = res.dataUrl;
            if (prev) prev.src = res.dataUrl;
            showToast(`Cover compressed (${res.sizeKB}KB)`, 'success');
          } catch (err) {
            showToast(err.message, 'error');
          }
        });
      },
      transformField: (field, val) =>
        field === 'technologies'
          ? val.split(',').map((t) => t.trim()).filter(Boolean)
          : val,
      onSynced
    });
    return;
  }

  if (sectionId === 'experience') {
    openArrayCrudModal({
      title: 'Edit Work Experience',
      store,
      getItems: (s) => structuredClone(s.experience),
      setItems: (s, items) => { s.experience = items; },
      newItem: () => ({
        role: 'Senior Engineer',
        company: 'Company Name',
        period: '2024 — Present',
        description: 'Key responsibilities and shipped outcomes.'
      }),
      renderRow: (item, idx) => `
        <div class="crud-card" data-idx="${idx}">
          <div style="display:grid;grid-template-columns:1fr 1fr auto;gap:8px;margin-bottom:8px;">
            <input class="studio-input" data-field="role" value="${escAttr(item.role)}" placeholder="Job Role">
            <input class="studio-input" data-field="company" value="${escAttr(item.company)}" placeholder="Company">
            <button type="button" class="mini-icon-btn" data-remove="${idx}" title="Delete"><i class="fas fa-trash"></i></button>
          </div>
          <input class="studio-input" data-field="period" value="${escAttr(item.period)}" style="margin-bottom:8px;" placeholder="2022 — Present">
          <textarea class="studio-textarea" data-field="description" placeholder="Description">${escAttr(item.description)}</textarea>
        </div>`,
      onSynced
    });
    return;
  }

  if (sectionId === 'education') {
    openArrayCrudModal({
      title: 'Edit Education',
      store,
      getItems: (s) => structuredClone(s.education),
      setItems: (s, items) => { s.education = items; },
      newItem: () => ({
        degree: 'B.S. Computer Science',
        school: 'University',
        year: '2018 — 2022',
        description: 'Relevant studies and distinctions.'
      }),
      renderRow: (item, idx) => `
        <div class="crud-card" data-idx="${idx}">
          <div style="display:grid;grid-template-columns:1fr 1fr auto;gap:8px;margin-bottom:8px;">
            <input class="studio-input" data-field="degree" value="${escAttr(item.degree)}" placeholder="Degree">
            <input class="studio-input" data-field="school" value="${escAttr(item.school)}" placeholder="School">
            <button type="button" class="mini-icon-btn" data-remove="${idx}" title="Delete"><i class="fas fa-trash"></i></button>
          </div>
          <input class="studio-input" data-field="year" value="${escAttr(item.year)}" style="margin-bottom:8px;" placeholder="2018 — 2022">
          <textarea class="studio-textarea" data-field="description" placeholder="Details">${escAttr(item.description)}</textarea>
        </div>`,
      onSynced
    });
    return;
  }

  if (sectionId === 'testimonials') {
    openArrayCrudModal({
      title: 'Edit Client Testimonials',
      store,
      getItems: (s) => structuredClone(s.testimonials),
      setItems: (s, items) => { s.testimonials = items; },
      newItem: () => ({
        quote: 'Exceptional design craft and reliable execution from start to finish.',
        author: 'Client Name',
        role: 'Founder, Company'
      }),
      renderRow: (item, idx) => `
        <div class="crud-card" data-idx="${idx}">
          <div style="display:grid;grid-template-columns:1fr 1fr auto;gap:8px;margin-bottom:8px;">
            <input class="studio-input" data-field="author" value="${escAttr(item.author)}" placeholder="Author Name">
            <input class="studio-input" data-field="role" value="${escAttr(item.role)}" placeholder="Title / Company">
            <button type="button" class="mini-icon-btn" data-remove="${idx}" title="Delete"><i class="fas fa-trash"></i></button>
          </div>
          <textarea class="studio-textarea" data-field="quote" placeholder="Testimonial quote">${escAttr(item.quote)}</textarea>
        </div>`,
      onSynced
    });
  }
}

function openArrayCrudModal({
  title,
  store,
  getItems,
  setItems,
  newItem,
  renderRow,
  bindRowEvents = null,
  transformField = null,
  onSynced
}) {
  const items = getItems(store.state);

  const renderList = (bodyEl) => {
    bodyEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <span class="field-hint">All changes update live and export cleanly into your website.</span>
        <button type="button" class="btn-primary" id="addCrudItemBtn"><i class="fas fa-plus"></i> Add Item</button>
      </div>
      <div id="crudItemsContainer"></div>
    `;

    const container = bodyEl.querySelector('#crudItemsContainer');
    container.innerHTML = items.map((item, idx) => renderRow(item, idx)).join('');

    container.querySelectorAll('.crud-card').forEach((row) => {
      const idx = Number(row.dataset.idx);
      const item = items[idx];

      row.querySelectorAll('[data-field]').forEach((input) => {
        const field = input.dataset.field;
        input.addEventListener('input', () => {
          const raw = input.value;
          item[field] = transformField ? transformField(field, raw) : raw;
        });
      });

      row.querySelector('[data-remove]')?.addEventListener('click', () => {
        items.splice(idx, 1);
        renderList(bodyEl);
      });

      if (bindRowEvents) bindRowEvents(row, item, idx);
    });

    bodyEl.querySelector('#addCrudItemBtn')?.addEventListener('click', () => {
      items.push(newItem(items.length));
      renderList(bodyEl);
    });
  };

  openStudioModal({
    title,
    renderBody: renderList,
    buttons: [
      { label: 'Cancel', className: 'btn-ghost' },
      {
        label: 'Apply to Portfolio',
        className: 'btn-primary',
        onClick: () => {
          store.update((draft) => setItems(draft, items));
          closeStudioModal();
          showToast(`${title} saved!`, 'success');
          if (onSynced) onSynced();
        }
      }
    ]
  });
}

export function openCustomSectionModal({ store, existing = null, onSynced }) {
  let imageUrl = existing?.image || '';

  openStudioModal({
    title: existing ? `Edit Custom Section: ${existing.title}` : 'Add Custom Section',
    renderBody: (bodyEl) => {
      bodyEl.innerHTML = `
        <div class="field-group">
          <label class="field-label">Section Title</label>
          <input type="text" class="studio-input" id="customSecTitle" value="${escAttr(existing?.title || '')}" placeholder="e.g., Awards, Speaking, Publications">
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div class="field-group">
            <label class="field-label">Eyebrow Subtitle</label>
            <input type="text" class="studio-input" id="customSecEyebrow" value="${escAttr(existing?.eyebrow || 'Highlights')}">
          </div>
          <div class="field-group">
            <label class="field-label">Block Layout</label>
            <select class="studio-select" id="customSecLayout">
              <option value="card" ${(existing?.layout || 'card') === 'card' ? 'selected' : ''}>Centered Feature Card</option>
              <option value="split" ${existing?.layout === 'split' ? 'selected' : ''}>Split Photo + Text</option>
              <option value="columns" ${existing?.layout === 'columns' ? 'selected' : ''}>Multi-Column Paragraphs</option>
              <option value="banner" ${existing?.layout === 'banner' ? 'selected' : ''}>Accent CTA Banner</option>
              <option value="embed" ${existing?.layout === 'embed' ? 'selected' : ''}>Custom HTML Widget</option>
            </select>
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">Optional Banner Photo</label>
          <div style="display:flex;align-items:center;gap:10px;">
            <label class="btn-ghost" style="cursor:pointer;">
              <i class="fas fa-image"></i> Upload Image
              <input type="file" id="customSecImgInput" accept="image/*" hidden>
            </label>
            <span class="field-hint" id="customImgStatus">${imageUrl ? 'Image attached' : 'Optional'}</span>
            ${imageUrl ? `<button type="button" class="mini-pill-btn" id="clearCustomImgBtn">Remove</button>` : ''}
          </div>
        </div>
        <div class="field-group">
          <label class="field-label">Content</label>
          <textarea class="studio-textarea" id="customSecContent" style="min-height:130px;" placeholder="Write details...">${escAttr(existing?.content || '')}</textarea>
        </div>
      `;

      bodyEl.querySelector('#customSecImgInput')?.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const res = await processImageFile(file);
          imageUrl = res.dataUrl;
          const st = bodyEl.querySelector('#customImgStatus');
          if (st) st.textContent = `Uploaded (${res.sizeKB}KB)`;
        } catch (err) {
          showToast(err.message, 'error');
        }
      });

      bodyEl.querySelector('#clearCustomImgBtn')?.addEventListener('click', () => {
        imageUrl = '';
        const st = bodyEl.querySelector('#customImgStatus');
        if (st) st.textContent = 'Removed';
      });
    },
    buttons: [
      ...(existing
        ? [
            {
              label: 'Delete Section',
              className: 'btn-danger-outline',
              onClick: () => {
                store.update((draft) => {
                  draft.customSections = draft.customSections.filter((c) => c.id !== existing.id);
                  draft.sectionOrder = draft.sectionOrder.filter((id) => id !== existing.id);
                  delete draft.sections[existing.id];
                });
                closeStudioModal();
                showToast('Custom section removed', 'info');
                if (onSynced) onSynced();
              }
            }
          ]
        : []),
      { label: 'Cancel', className: 'btn-ghost' },
      {
        label: existing ? 'Update Section' : 'Add Section',
        className: 'btn-primary',
        onClick: ({ bodyEl }) => {
          const title = bodyEl.querySelector('#customSecTitle')?.value.trim();
          const eyebrow = bodyEl.querySelector('#customSecEyebrow')?.value.trim() || 'Highlights';
          const layout = bodyEl.querySelector('#customSecLayout')?.value || 'card';
          const content = bodyEl.querySelector('#customSecContent')?.value.trim();
          if (!title || !content) {
            showToast('Enter both a title and content.', 'error');
            return;
          }
          const id =
            existing?.id ||
            `custom-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${Date.now().toString(36).slice(-4)}`;
          const secObj = { id, title, eyebrow, layout, content, image: imageUrl, enabled: true };
          store.update((draft) => {
            const idx = draft.customSections.findIndex((c) => c.id === id);
            if (idx >= 0) draft.customSections[idx] = secObj;
            else {
              draft.customSections.push(secObj);
              const cIdx = draft.sectionOrder.indexOf('contact');
              if (cIdx >= 0) draft.sectionOrder.splice(cIdx, 0, id);
              else draft.sectionOrder.push(id);
              draft.sections[id] = { enabled: true };
            }
          });
          closeStudioModal();
          showToast(existing ? 'Custom section updated!' : 'Custom section added!', 'success');
          if (onSynced) onSynced();
        }
      }
    ]
  });
}
