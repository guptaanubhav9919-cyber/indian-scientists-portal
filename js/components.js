/* ==========================================================================
   components.js – Reusable UI components & utility helpers
   Indian Scientists & Professors Portal (BharatScience)
   ========================================================================== */

// ---------------------------------------------------------------------------
// Utility Functions
// ---------------------------------------------------------------------------

/**
 * Escape HTML special characters to prevent XSS when inserting user-edited data.
 */
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Validate and return only http/https URLs; returns '' for unsafe schemes.
 */
function safeUrl(url) {
  if (!url) return '';
  const trimmed = String(url).trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return '';
}

/**
 * Look up an institution object by its ID.
 * @param {string} id – institution ID (e.g. "iisc")
 * @returns {Object|undefined}
 */
function getInstitution(id) {
  return (window.INSTITUTIONS_DATA || []).find(i => i.id === id);
}

/**
 * Format an ISO-style date string (YYYY-MM-DD, YYYY-MM, or YYYY) without TZ drift.
 */
function formatDate(dateStr) {
  if (!dateStr) return '';
  const str = String(dateStr).trim();
  if (/^\d{4}$/.test(str)) return str;

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const ymMatch = str.match(/^(\d{4})-(\d{2})$/);
  if (ymMatch) {
    const year = ymMatch[1];
    const monthIdx = parseInt(ymMatch[2], 10) - 1;
    if (monthIdx >= 0 && monthIdx < 12) return `${monthNames[monthIdx]} ${year}`;
  }

  const ymdMatch = str.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (ymdMatch) {
    const year = ymdMatch[1];
    const monthIdx = parseInt(ymdMatch[2], 10) - 1;
    const day = parseInt(ymdMatch[3], 10);
    if (monthIdx >= 0 && monthIdx < 12) return `${monthNames[monthIdx]} ${day}, ${year}`;
  }

  const d = new Date(str);
  if (isNaN(d.getTime())) return str;
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

/**
 * Truncate a string and append an ellipsis if it exceeds `len`.
 */
function truncate(str, len) {
  const s = String(str ?? '');
  return s.length > len ? s.slice(0, len).trimEnd() + '…' : s;
}

/**
 * Convert a string to a URL-friendly slug (kebab-case).
 */
function slugify(str) {
  return String(str ?? '')
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Extract initials from a full name (first letter of first & last word).
 */
function getInitials(name) {
  if (!name) return '??';
  const parts = String(name).trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Deterministic HSL colour derived from a name string.
 */
function nameToColor(name) {
  let hash = 0;
  const str = String(name ?? '');
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const h = Math.abs(hash) % 360;
  return `hsl(${h}, 55%, 42%)`;
}

/**
 * Map a news category to a brand hex colour.
 */
function getCategoryColor(category) {
  const map = {
    Physics: '#3b82f6',
    Chemistry: '#10b981',
    Biology: '#8b5cf6',
    Mathematics: '#f59e0b',
    Space: '#06b6d4',
    Awards: '#f59e0b',
    Technology: '#ec4899',
    General: '#64748b'
  };
  return map[category] || '#64748b';
}

/**
 * Standard debounce helper.
 */
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// ---------------------------------------------------------------------------
// Components – each method returns an HTML string aligned with css/style.css
// ---------------------------------------------------------------------------

const Components = {

  /* ------------------------------------------------------------------
   * Professor card (for grid listings)
   * ------------------------------------------------------------------ */
  professorCard(prof) {
    const inst = getInstitution(prof.institution);
    const instColor = inst?.color || '#3b82f6';
    const instLabel = inst?.shortName || prof.institution;
    const tags = (prof.researchAreas || []).slice(0, 3);
    const photoUrl = safeUrl(prof.photo);

    return `
      <a href="professor-detail.html?id=${encodeURIComponent(prof.id)}" class="professor-card glass-card animate-on-scroll">
        ${photoUrl
          ? `<img class="professor-card__image" src="${escapeHtml(photoUrl)}" alt="${escapeHtml(prof.name)}" loading="lazy">`
          : Components.avatar(prof.name, 80, 'professor-card__image')
        }
        <div class="professor-card__info">
          <h3 class="professor-card__name">${escapeHtml(prof.name)}</h3>
          <span class="professor-card__institution" style="background:${instColor}22;color:${instColor};border-color:${instColor}44">${escapeHtml(instLabel)}</span>
          <p class="professor-card__department">${escapeHtml(prof.department || '')}</p>
          ${tags.length ? `<div class="professor-card__areas">${tags.map(t => `<span class="professor-card__tag">${escapeHtml(t)}</span>`).join('')}</div>` : ''}
        </div>
      </a>`;
  },

  /* ------------------------------------------------------------------
   * Full professor profile (detail page)
   * ------------------------------------------------------------------ */
  professorProfile(prof) {
    const inst = getInstitution(prof.institution);
    const instColor = inst?.color || '#3b82f6';
    const photoUrl = safeUrl(prof.photo);

    const renderAwards = (awards) => {
      if (!awards || !awards.length) return '';
      return `
        <div class="profile__section animate-on-scroll">
          <h2 class="profile__section-title">Awards &amp; Honours</h2>
          <ul class="profile__awards-list">
            ${awards.map(a => `
              <li class="profile__award">
                <span class="profile__award-name">${escapeHtml(a.name)}</span>
                ${a.year ? `<span class="profile__award-year">${escapeHtml(a.year)}</span>` : ''}
              </li>`).join('')}
          </ul>
        </div>`;
    };

    const renderPapers = (papers) => {
      if (!papers || !papers.length) return '';
      return `
        <div class="profile__section animate-on-scroll">
          <h2 class="profile__section-title">Key Publications</h2>
          <ul class="profile__papers-list">
            ${papers.map(p => {
              const link = safeUrl(p.link);
              return `
                <li class="profile__paper">
                  <div class="profile__paper-title">${escapeHtml(p.title)}</div>
                  <div class="profile__paper-journal">${escapeHtml(p.journal || '')}${p.year ? ` (${escapeHtml(p.year)})` : ''}</div>
                  ${link ? `<a href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer" class="profile__paper-link">View Paper ↗</a>` : ''}
                </li>`;
            }).join('')}
          </ul>
        </div>`;
    };

    const renderEducation = (edu) => {
      if (!edu || !edu.length) return '';
      return `
        <div class="profile__section animate-on-scroll">
          <h2 class="profile__section-title">Education</h2>
          <ul class="profile__education-list">
            ${edu.map(e => `<li>${escapeHtml(e)}</li>`).join('')}
          </ul>
        </div>`;
    };

    const renderLinks = () => {
      const links = [];
      const scholar = safeUrl(prof.googleScholar);
      const instPage = safeUrl(prof.institutionalPage);
      const orcidVal = (prof.orcid || '').trim();
      const orcidUrl = safeUrl(orcidVal) || (/^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/i.test(orcidVal) ? `https://orcid.org/${orcidVal}` : '');

      if (scholar) {
        links.push(`<a href="${escapeHtml(scholar)}" target="_blank" rel="noopener noreferrer" class="profile__link-btn">🎓 Google Scholar ↗</a>`);
      }
      if (instPage) {
        links.push(`<a href="${escapeHtml(instPage)}" target="_blank" rel="noopener noreferrer" class="profile__link-btn">🏛️ Institutional Page ↗</a>`);
      }
      if (orcidUrl) {
        links.push(`<a href="${escapeHtml(orcidUrl)}" target="_blank" rel="noopener noreferrer" class="profile__link-btn">🆔 ORCID ↗</a>`);
      }
      if (!links.length) return '';
      return `
        <div class="profile__section animate-on-scroll">
          <h2 class="profile__section-title">External Links</h2>
          <div class="profile__links">${links.join('')}</div>
        </div>`;
    };

    return `
      <div class="profile">
        <div class="profile__header glass-card animate-on-scroll">
          ${photoUrl
            ? `<img class="profile__avatar" src="${escapeHtml(photoUrl)}" alt="${escapeHtml(prof.name)}" loading="lazy">`
            : Components.avatar(prof.name, 140, 'profile__avatar')
          }
          <h1 class="profile__name">${escapeHtml(prof.name)}</h1>
          ${prof.designation ? `<p class="profile__designation">${escapeHtml(prof.designation)}</p>` : ''}
          <div class="profile__meta">
            <span class="profile__institution-badge" style="background:${instColor}22;color:${instColor};border-color:${instColor}44">
              ${escapeHtml(inst ? `${inst.shortName} — ${inst.name}` : prof.institution)}
            </span>
            ${prof.department ? `<span class="profile__born">${escapeHtml(prof.department)}</span>` : ''}
            ${prof.born ? `<span class="profile__born">${escapeHtml(prof.born)}</span>` : ''}
          </div>
        </div>

        ${prof.bio ? `<p class="profile__bio animate-on-scroll">${escapeHtml(prof.bio)}</p>` : ''}

        ${(prof.researchAreas && prof.researchAreas.length) ? `
        <div class="profile__section animate-on-scroll">
          <h2 class="profile__section-title">Research Areas</h2>
          <div class="profile__tags">${prof.researchAreas.map(a => `<span class="profile__tag">${escapeHtml(a)}</span>`).join('')}</div>
        </div>` : ''}

        ${renderAwards(prof.awards)}
        ${renderPapers(prof.keyPapers)}
        ${renderEducation(prof.education)}
        ${renderLinks()}
      </div>
    `;
  },

  /* ------------------------------------------------------------------
   * Institution card
   * ------------------------------------------------------------------ */
  institutionCard(inst) {
    const deptCount = inst.departments ? inst.departments.length : 0;
    const descSnippet = truncate(inst.description, 130);
    const color = inst.color || '#f59e0b';

    return `
      <a href="professors.html?institution=${encodeURIComponent(inst.id)}" class="institution-card glass-card animate-on-scroll">
        <div class="institution-card__header" style="border-left-color:${escapeHtml(color)}">
          <div class="institution-card__header-row">
            <span class="institution-card__short" style="color:${escapeHtml(color)}">${escapeHtml(inst.shortName)}</span>
            ${inst.type ? `<span class="institution-card__type">${escapeHtml(inst.type)}</span>` : ''}
          </div>
          <h3 class="institution-card__name">${escapeHtml(inst.name)}</h3>
          <p class="institution-card__location">📍 ${escapeHtml(inst.location || '')}</p>
        </div>
        <div class="institution-card__stats">
          <span>Est. <strong>${escapeHtml(inst.founded || '—')}</strong></span>
          ${deptCount ? `<span><strong>${deptCount}</strong> department${deptCount > 1 ? 's' : ''}</span>` : ''}
        </div>
        <p class="institution-card__description">${escapeHtml(descSnippet)}</p>
      </a>`;
  },

  /* ------------------------------------------------------------------
   * News card
   * ------------------------------------------------------------------ */
  newsCard(news) {
    const catColor = getCategoryColor(news.category);
    const summary = truncate(news.summary, 180);
    const sourceUrl = safeUrl(news.sourceUrl);

    return `
      <article class="news-card glass-card animate-on-scroll">
        <div class="news-card__meta">
          <time class="news-card__date">${escapeHtml(formatDate(news.date))}</time>
          <span class="news-card__category" style="background:${catColor}22;color:${catColor};border:1px solid ${catColor}44">${escapeHtml(news.category || 'General')}</span>
        </div>
        <h3 class="news-card__headline">${escapeHtml(news.headline)}</h3>
        <p class="news-card__summary">${escapeHtml(summary)}</p>
        ${news.source ? `
          <div class="news-card__source">
            Source: ${sourceUrl
              ? `<a href="${escapeHtml(sourceUrl)}" target="_blank" rel="noopener noreferrer" class="news-card__source-link">${escapeHtml(news.source)} ↗</a>`
              : `<span>${escapeHtml(news.source)}</span>`
            }
          </div>` : ''}
      </article>`;
  },

  /* ------------------------------------------------------------------
   * Ticker item (scrolling news bar)
   * ------------------------------------------------------------------ */
  tickerItem(news) {
    return `<span class="ticker__item"><strong>${escapeHtml(formatDate(news.date))}</strong> — ${escapeHtml(news.headline)}</span>`;
  },

  /* ------------------------------------------------------------------
   * Filter chip
   * ------------------------------------------------------------------ */
  filterChip(label, value, isActive) {
    return `<button type="button" class="filter-chip${isActive ? ' filter-chip--active' : ''}" data-value="${escapeHtml(value)}">${escapeHtml(label)}</button>`;
  },

  /* ------------------------------------------------------------------
   * Pagination
   * ------------------------------------------------------------------ */
  pagination(currentPage, totalPages) {
    if (totalPages <= 1) return '';

    let pages = '';
    pages += `<button type="button" class="pagination__btn${currentPage === 1 ? ' pagination__btn--disabled' : ''}" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>← Prev</button>`;

    const showPages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) showPages.push(i);
    } else {
      showPages.push(1);
      if (currentPage > 3) showPages.push('…');
      for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
        showPages.push(i);
      }
      if (currentPage < totalPages - 2) showPages.push('…');
      showPages.push(totalPages);
    }

    showPages.forEach(p => {
      if (p === '…') {
        pages += `<span class="pagination__ellipsis">…</span>`;
      } else {
        pages += `<button type="button" class="pagination__btn${p === currentPage ? ' pagination__btn--active' : ''}" data-page="${p}">${p}</button>`;
      }
    });

    pages += `<button type="button" class="pagination__btn${currentPage === totalPages ? ' pagination__btn--disabled' : ''}" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>Next →</button>`;

    return pages;
  },

  /* ------------------------------------------------------------------
   * Empty state placeholder
   * ------------------------------------------------------------------ */
  emptyState(icon, message) {
    return `
      <div class="empty-state">
        <span class="empty-state__icon">${escapeHtml(icon)}</span>
        <p class="empty-state__text">${escapeHtml(message)}</p>
      </div>`;
  },

  /* ------------------------------------------------------------------
   * Toast notification
   * ------------------------------------------------------------------ */
  toast(message, type) {
    return `<div class="toast toast--${escapeHtml(type || 'info')}">${escapeHtml(message)}</div>`;
  },

  /* ------------------------------------------------------------------
   * Avatar (initials circle)
   * ------------------------------------------------------------------ */
  avatar(name, size, extraClass) {
    const initials = getInitials(name);
    const color = nameToColor(name);
    const sz = size || 80;
    const fontSize = Math.round(sz * 0.36);
    const cls = extraClass ? escapeHtml(extraClass) : 'professor-card__image';
    return `<span class="${cls}" style="width:${sz}px;height:${sz}px;font-size:${fontSize}px;background:${color};color:#fff;letter-spacing:1px" aria-hidden="true">${escapeHtml(initials)}</span>`;
  }
};
