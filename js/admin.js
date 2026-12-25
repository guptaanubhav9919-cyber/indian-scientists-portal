/* ==========================================================================
   admin.js – Admin panel logic
   Indian Scientists & Professors Portal (BharatScience)

   Depends on:
     • components.js  – escapeHtml, getInstitution, formatDate, truncate, slugify
     • app.js         – readStorageArray, getAllProfessors, getAllNews, sortNewsByDateDesc
   ========================================================================== */

function closeModal() {
  const modal = document.getElementById('adminModal');
  if (modal) modal.classList.remove('modal--active');
}

function showToast(message, type) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast toast--${type || 'info'}`;
  toast.textContent = message;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('toast--visible'));
  setTimeout(() => {
    toast.classList.remove('toast--visible');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('scientistsTab')) return;
  initAdminPanel();
});

function initAdminPanel() {
  const tabPanels = {
    scientists: document.getElementById('scientistsTab'),
    news: document.getElementById('newsTab'),
    data: document.getElementById('dataTab')
  };

  // Tab switching
  const tabs = document.querySelectorAll('.admin-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetKey = tab.dataset.tab;
      tabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('admin-tab--active', active);
        t.setAttribute('aria-selected', String(active));
      });
      Object.entries(tabPanels).forEach(([key, panel]) => {
        if (!panel) return;
        panel.classList.toggle('admin-panel--hidden', key !== targetKey);
      });
    });
  });

  // Render tables
  renderScientistsTable();
  renderNewsTable();

  // Delegated edit / delete buttons on tables
  document.getElementById('scientistsTable')?.addEventListener('click', e => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const id = btn.dataset.id;
    if (btn.dataset.action === 'edit') {
      const prof = getAllProfessors().find(p => p.id === id);
      if (prof) showScientistForm(prof);
    } else if (btn.dataset.action === 'delete') {
      deleteScientist(id);
    }
  });

  document.getElementById('newsTable')?.addEventListener('click', e => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const id = btn.dataset.id;
    if (btn.dataset.action === 'edit') {
      const item = getAllNews().find(n => n.id === id);
      if (item) showNewsForm(item);
    } else if (btn.dataset.action === 'delete') {
      deleteNews(id);
    }
  });

  // Add buttons
  document.getElementById('addScientistBtn')?.addEventListener('click', () => showScientistForm());
  document.getElementById('addNewsBtn')?.addEventListener('click', () => showNewsForm());

  // Import / Export / Reset (match admin.html IDs)
  document.getElementById('exportDataBtn')?.addEventListener('click', exportData);
  const fileInput = document.getElementById('importFileInput');
  fileInput?.addEventListener('change', importData);
  document.getElementById('importDataBtn')?.addEventListener('click', () => {
    if (fileInput?.files?.length) {
      importData({ target: fileInput });
    } else {
      fileInput?.click();
    }
  });
  document.getElementById('resetDataBtn')?.addEventListener('click', resetData);

  // Close modal on overlay click or Escape
  document.getElementById('modalOverlay')?.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}

function renderScientistsTable() {
  const profs = getAllProfessors();
  const tbody = document.querySelector('#scientistsTable tbody');
  if (!tbody) return;

  if (!profs.length) {
    tbody.innerHTML = `<tr><td colspan="4" class="text-center">No scientists in database.</td></tr>`;
    return;
  }

  tbody.innerHTML = profs
    .map(p => {
      const inst = getInstitution(p.institution);
      return `<tr>
        <td>${escapeHtml(p.name)}</td>
        <td>${escapeHtml(inst ? inst.shortName : p.institution)}</td>
        <td>${escapeHtml(p.department || '—')}</td>
        <td class="admin-actions">
          <button type="button" class="btn btn--sm btn--secondary" data-action="edit" data-id="${escapeHtml(p.id)}">Edit</button>
          <button type="button" class="btn btn--sm btn--danger-outline" data-action="delete" data-id="${escapeHtml(p.id)}">Delete</button>
        </td>
      </tr>`;
    })
    .join('');
}

function renderNewsTable() {
  const news = sortNewsByDateDesc(getAllNews());
  const tbody = document.querySelector('#newsTable tbody');
  if (!tbody) return;

  if (!news.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="text-center">No news articles.</td></tr>`;
    return;
  }

  tbody.innerHTML = news
    .map(n => `<tr>
      <td>${escapeHtml(formatDate(n.date))}</td>
      <td>${escapeHtml(truncate(n.headline, 55))}</td>
      <td>${escapeHtml(n.category || '—')}</td>
      <td>${escapeHtml(n.source || '—')}</td>
      <td class="admin-actions">
        <button type="button" class="btn btn--sm btn--secondary" data-action="edit" data-id="${escapeHtml(n.id)}">Edit</button>
        <button type="button" class="btn btn--sm btn--danger-outline" data-action="delete" data-id="${escapeHtml(n.id)}">Delete</button>
      </td>
    </tr>`)
    .join('');
}

function deleteScientist(id) {
  if (!confirm('Are you sure you want to delete this scientist?')) return;
  const deleted = readStorageArray('bharatscience_deleted_professors');
  if (!deleted.includes(id)) deleted.push(id);
  localStorage.setItem('bharatscience_deleted_professors', JSON.stringify(deleted));
  renderScientistsTable();
  showToast('Scientist deleted.', 'info');
}

function deleteNews(id) {
  if (!confirm('Delete this news article?')) return;
  const deleted = readStorageArray('bharatscience_deleted_news');
  if (!deleted.includes(id)) deleted.push(id);
  localStorage.setItem('bharatscience_deleted_news', JSON.stringify(deleted));
  renderNewsTable();
  showToast('News deleted.', 'info');
}

function showScientistForm(existingProf) {
  existingProf = existingProf || null;
  const modal = document.getElementById('adminModal');
  const content = document.getElementById('modalContent');
  if (!modal || !content) return;

  const isEdit = !!existingProf;
  const awardsText = (existingProf?.awards || []).map(a => a.year ? `${a.name}, ${a.year}` : a.name).join('\n');
  const papersText = (existingProf?.keyPapers || [])
    .map(p => `${p.title || ''} | ${p.journal || ''} | ${p.year || ''} | ${p.link || ''}`)
    .join('\n');

  content.innerHTML = `
    <div class="modal__header">
      <h3>${isEdit ? 'Edit' : 'Add'} Scientist</h3>
      <button type="button" class="modal__close" id="modalCloseBtn" aria-label="Close">&times;</button>
    </div>
    <div class="modal__body">
      <form id="scientistForm" class="admin-form">
        <div class="admin-form__group">
          <label class="admin-form__label">Full Name *</label>
          <input class="admin-form__input" name="name" required value="${escapeHtml(existingProf?.name || '')}">
        </div>
        <div class="admin-form__group">
          <label class="admin-form__label">Institution *</label>
          <select class="admin-form__select" name="institution" required>
            ${(window.INSTITUTIONS_DATA || [])
              .map(i => `<option value="${escapeHtml(i.id)}" ${existingProf?.institution === i.id ? 'selected' : ''}>${escapeHtml(i.shortName)} — ${escapeHtml(i.name)}</option>`)
              .join('')}
          </select>
        </div>
        <div class="admin-form__group">
          <label class="admin-form__label">Department *</label>
          <input class="admin-form__input" name="department" required value="${escapeHtml(existingProf?.department || '')}">
        </div>
        <div class="admin-form__group">
          <label class="admin-form__label">Designation</label>
          <input class="admin-form__input" name="designation" value="${escapeHtml(existingProf?.designation || '')}">
        </div>
        <div class="admin-form__group">
          <label class="admin-form__label">Born / Lifespan</label>
          <input class="admin-form__input" name="born" placeholder="e.g. 1934 or 1888–1970" value="${escapeHtml(existingProf?.born || '')}">
        </div>
        <div class="admin-form__group">
          <label class="admin-form__label">Biography</label>
          <textarea class="admin-form__textarea" name="bio" rows="3">${escapeHtml(existingProf?.bio || '')}</textarea>
        </div>
        <div class="admin-form__group">
          <label class="admin-form__label">Research Areas (comma-separated)</label>
          <input class="admin-form__input" name="researchAreas" value="${escapeHtml((existingProf?.researchAreas || []).join(', '))}">
        </div>
        <div class="admin-form__group">
          <label class="admin-form__label">Awards (one per line: Award Name, Year)</label>
          <textarea class="admin-form__textarea" name="awards" rows="4">${escapeHtml(awardsText)}</textarea>
        </div>
        <div class="admin-form__group">
          <label class="admin-form__label">Key Papers (one per line: Title | Journal | Year | URL)</label>
          <textarea class="admin-form__textarea" name="keyPapers" rows="4">${escapeHtml(papersText)}</textarea>
        </div>
        <div class="admin-form__group">
          <label class="admin-form__label">Google Scholar URL</label>
          <input class="admin-form__input" type="url" name="googleScholar" value="${escapeHtml(existingProf?.googleScholar || '')}">
        </div>
        <div class="admin-form__group">
          <label class="admin-form__label">Institutional Page URL</label>
          <input class="admin-form__input" type="url" name="institutionalPage" value="${escapeHtml(existingProf?.institutionalPage || '')}">
        </div>
        <div class="admin-form__group">
          <label class="admin-form__label">ORCID (ID or URL)</label>
          <input class="admin-form__input" name="orcid" placeholder="e.g. 0000-0002-1825-0097" value="${escapeHtml(existingProf?.orcid || '')}">
        </div>
        <div class="admin-form__group">
          <label class="admin-form__label">Education (one per line)</label>
          <textarea class="admin-form__textarea" name="education" rows="3">${escapeHtml((existingProf?.education || []).join('\n'))}</textarea>
        </div>
      </form>
    </div>
    <div class="modal__footer">
      <button type="button" class="btn btn--secondary" id="modalCancelBtn">Cancel</button>
      <button type="button" class="btn btn--primary" id="modalSaveBtn">${isEdit ? 'Update' : 'Add'} Scientist</button>
    </div>
  `;

  document.getElementById('modalCloseBtn')?.addEventListener('click', closeModal);
  document.getElementById('modalCancelBtn')?.addEventListener('click', closeModal);
  document.getElementById('modalSaveBtn')?.addEventListener('click', () => saveScientist(existingProf?.id || null));
  modal.classList.add('modal--active');
}

function saveScientist(existingId) {
  const form = document.getElementById('scientistForm');
  if (!form) return;
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const formData = new FormData(form);
  const name = String(formData.get('name') || '').trim();
  const prof = {
    id: existingId || `${slugify(name)}-${Date.now()}`,
    name,
    institution: String(formData.get('institution') || '').trim(),
    department: String(formData.get('department') || '').trim(),
    designation: String(formData.get('designation') || '').trim(),
    photo: '',
    born: String(formData.get('born') || '').trim(),
    bio: String(formData.get('bio') || '').trim(),
    researchAreas: String(formData.get('researchAreas') || '').split(',').map(s => s.trim()).filter(Boolean),
    awards: String(formData.get('awards') || '')
      .split('\n')
      .map(l => l.trim())
      .filter(Boolean)
      .map(line => {
        const lastComma = line.lastIndexOf(',');
        if (lastComma === -1) return { name: line, year: 0 };
        const possibleYear = parseInt(line.slice(lastComma + 1).trim(), 10);
        if (!isNaN(possibleYear) && possibleYear >= 1800 && possibleYear <= 2100) {
          return { name: line.slice(0, lastComma).trim(), year: possibleYear };
        }
        return { name: line, year: 0 };
      }),
    keyPapers: String(formData.get('keyPapers') || '')
      .split('\n')
      .map(l => l.trim())
      .filter(Boolean)
      .map(line => {
        const parts = line.split('|').map(s => s.trim());
        return {
          title: parts[0] || '',
          journal: parts[1] || '',
          year: parseInt(parts[2], 10) || 0,
          link: parts[3] || ''
        };
      }),
    googleScholar: String(formData.get('googleScholar') || '').trim(),
    institutionalPage: String(formData.get('institutionalPage') || '').trim(),
    orcid: String(formData.get('orcid') || '').trim(),
    education: String(formData.get('education') || '').split('\n').map(l => l.trim()).filter(Boolean)
  };

  const custom = readStorageArray('bharatscience_professors');
  const idx = custom.findIndex(p => p.id === prof.id);
  if (idx >= 0) custom[idx] = prof;
  else custom.push(prof);
  localStorage.setItem('bharatscience_professors', JSON.stringify(custom));

  const deleted = readStorageArray('bharatscience_deleted_professors');
  localStorage.setItem('bharatscience_deleted_professors', JSON.stringify(deleted.filter(id => id !== prof.id)));

  closeModal();
  renderScientistsTable();
  showToast('Scientist saved successfully!', 'success');
}

function showNewsForm(existingNews) {
  existingNews = existingNews || null;
  const modal = document.getElementById('adminModal');
  const content = document.getElementById('modalContent');
  if (!modal || !content) return;

  const isEdit = !!existingNews;
  const categories = ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'Space', 'Awards', 'Technology', 'General'];
  const datePlaceholder = existingNews?.date || new Date().toISOString().split('T')[0];

  content.innerHTML = `
    <div class="modal__header">
      <h3>${isEdit ? 'Edit' : 'Add'} News Article</h3>
      <button type="button" class="modal__close" id="modalCloseBtn" aria-label="Close">&times;</button>
    </div>
    <div class="modal__body">
      <form id="newsForm" class="admin-form">
        <div class="admin-form__group">
          <label class="admin-form__label">Headline *</label>
          <input class="admin-form__input" name="headline" required value="${escapeHtml(existingNews?.headline || '')}">
        </div>
        <div class="admin-form__group">
          <label class="admin-form__label">Date (YYYY-MM-DD, YYYY-MM, or YYYY) *</label>
          <input class="admin-form__input" name="date" required pattern="^\\d{4}(-\\d{2}(-\\d{2})?)?$" value="${escapeHtml(datePlaceholder)}">
        </div>
        <div class="admin-form__group">
          <label class="admin-form__label">Category *</label>
          <select class="admin-form__select" name="category" required>
            ${categories.map(c => `<option value="${c}" ${existingNews?.category === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
        </div>
        <div class="admin-form__group">
          <label class="admin-form__label">Summary *</label>
          <textarea class="admin-form__textarea" name="summary" rows="3" required>${escapeHtml(existingNews?.summary || '')}</textarea>
        </div>
        <div class="admin-form__group">
          <label class="admin-form__label">Source Name *</label>
          <input class="admin-form__input" name="source" required value="${escapeHtml(existingNews?.source || '')}">
        </div>
        <div class="admin-form__group">
          <label class="admin-form__label">Source URL *</label>
          <input class="admin-form__input" type="url" name="sourceUrl" required value="${escapeHtml(existingNews?.sourceUrl || '')}">
        </div>
      </form>
    </div>
    <div class="modal__footer">
      <button type="button" class="btn btn--secondary" id="modalCancelBtn">Cancel</button>
      <button type="button" class="btn btn--primary" id="modalSaveBtn">${isEdit ? 'Update' : 'Add'} Article</button>
    </div>
  `;

  document.getElementById('modalCloseBtn')?.addEventListener('click', closeModal);
  document.getElementById('modalCancelBtn')?.addEventListener('click', closeModal);
  document.getElementById('modalSaveBtn')?.addEventListener('click', () => saveNews(existingNews?.id || null));
  modal.classList.add('modal--active');
}

function saveNews(existingId) {
  const form = document.getElementById('newsForm');
  if (!form) return;
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const formData = new FormData(form);
  const news = {
    id: existingId || `news-${Date.now()}`,
    date: String(formData.get('date') || '').trim(),
    headline: String(formData.get('headline') || '').trim(),
    summary: String(formData.get('summary') || '').trim(),
    source: String(formData.get('source') || '').trim(),
    sourceUrl: String(formData.get('sourceUrl') || '').trim(),
    category: String(formData.get('category') || 'General').trim()
  };

  const custom = readStorageArray('bharatscience_news');
  const idx = custom.findIndex(n => n.id === news.id);
  if (idx >= 0) custom[idx] = news;
  else custom.push(news);
  localStorage.setItem('bharatscience_news', JSON.stringify(custom));

  const deleted = readStorageArray('bharatscience_deleted_news');
  localStorage.setItem('bharatscience_deleted_news', JSON.stringify(deleted.filter(id => id !== news.id)));

  closeModal();
  renderNewsTable();
  showToast('News article saved!', 'success');
}

function exportData() {
  const data = {
    professors: getAllProfessors(),
    news: getAllNews(),
    exportDate: new Date().toISOString()
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `bharatscience-data-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('Data exported successfully!', 'success');
}

function importData(e) {
  const file = e.target?.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (event) {
    try {
      const data = JSON.parse(event.target.result);
      if (Array.isArray(data.professors)) {
        localStorage.setItem('bharatscience_professors', JSON.stringify(data.professors));
      }
      if (Array.isArray(data.news)) {
        localStorage.setItem('bharatscience_news', JSON.stringify(data.news));
      }
      localStorage.removeItem('bharatscience_deleted_professors');
      localStorage.removeItem('bharatscience_deleted_news');
      renderScientistsTable();
      renderNewsTable();
      showToast('Data imported successfully!', 'success');
    } catch (err) {
      showToast('Invalid JSON file.', 'error');
    }
  };
  reader.readAsText(file);
  if (e.target) e.target.value = '';
}

function resetData() {
  if (!confirm('This will remove all your edits and restore default data. Continue?')) return;
  localStorage.removeItem('bharatscience_professors');
  localStorage.removeItem('bharatscience_news');
  localStorage.removeItem('bharatscience_deleted_professors');
  localStorage.removeItem('bharatscience_deleted_news');
  renderScientistsTable();
  renderNewsTable();
  showToast('Data reset to defaults.', 'success');
}
