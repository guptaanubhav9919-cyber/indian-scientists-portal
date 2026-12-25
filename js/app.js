/* ==========================================================================
   app.js – Main application logic
   Indian Scientists & Professors Portal (BharatScience)
   ========================================================================== */

// ---------------------------------------------------------------------------
// Safe localStorage helpers & data overlays
// ---------------------------------------------------------------------------

function readStorageArray(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

function getAllProfessors() {
  const base = [...(window.PROFESSORS_DATA || [])];
  const custom = readStorageArray('bharatscience_professors');
  const deleted = readStorageArray('bharatscience_deleted_professors');
  custom.forEach(cp => {
    if (!cp || !cp.id) return;
    const idx = base.findIndex(p => p.id === cp.id);
    if (idx >= 0) base[idx] = cp;
    else base.push(cp);
  });
  return base.filter(p => !deleted.includes(p.id));
}

function getAllNews() {
  const base = [...(window.NEWS_DATA || [])];
  const custom = readStorageArray('bharatscience_news');
  const deleted = readStorageArray('bharatscience_deleted_news');
  custom.forEach(cn => {
    if (!cn || !cn.id) return;
    const idx = base.findIndex(n => n.id === cn.id);
    if (idx >= 0) base[idx] = cn;
    else base.push(cn);
  });
  return base.filter(n => !deleted.includes(n.id));
}

function sortNewsByDateDesc(items) {
  return [...items].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
}

// ---------------------------------------------------------------------------
// Bootstrap
// ---------------------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollAnimations();

  const page = detectCurrentPage();
  switch (page) {
    case 'home':
      initHomePage();
      break;
    case 'professors':
      initProfessorsPage();
      break;
    case 'professor-detail':
      initProfessorDetailPage();
      break;
    case 'news':
      initNewsPage();
      break;
    case 'institutions':
      initInstitutionsPage();
      break;
  }

  initCounters();
});

// ---------------------------------------------------------------------------
// Page detection
// ---------------------------------------------------------------------------

function detectCurrentPage() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  if (path === '' || path === 'index.html') return 'home';
  if (path === 'professors.html') return 'professors';
  if (path === 'professor-detail.html') return 'professor-detail';
  if (path === 'news.html') return 'news';
  if (path === 'institutions.html') return 'institutions';
  if (path === 'admin.html') return 'admin';
  return 'home';
}

// ---------------------------------------------------------------------------
// Navbar
// ---------------------------------------------------------------------------

function initNavbar() {
  const hamburger = document.getElementById('hamburger') || document.querySelector('.navbar__hamburger');
  const navLinks = document.getElementById('navLinks') || document.querySelector('.navbar__links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('navbar__links--open');
      hamburger.classList.toggle('navbar__hamburger--active', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('.navbar__link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('navbar__links--open');
        hamburger.classList.remove('navbar__hamburger--active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle('navbar--scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const currentPage = detectCurrentPage();
  const dataPage = currentPage === 'professor-detail' ? 'professors' : currentPage;
  document.querySelectorAll('.navbar__link').forEach(link => {
    const matchesDataPage = link.dataset.page === dataPage;
    link.classList.toggle('navbar__link--active', matchesDataPage);
  });
}

// ---------------------------------------------------------------------------
// Scroll animations
// ---------------------------------------------------------------------------

function initScrollAnimations() {
  const elements = document.querySelectorAll('.animate-on-scroll:not(.visible)');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.delay || '0', 10);
          setTimeout(() => entry.target.classList.add('visible'), delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  elements.forEach(el => observer.observe(el));
}

// ---------------------------------------------------------------------------
// Counter animation (hero stats)
// ---------------------------------------------------------------------------

function initCounters() {
  const counters = document.querySelectorAll('.hero__stat-number');
  if (!counters.length) return;

  if (!('IntersectionObserver' in window)) {
    counters.forEach(el => animateCounter(el));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.count || '0', 10);
  if (isNaN(target)) return;
  const duration = 1200;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - (1 - progress) * (1 - progress);
    el.textContent = Math.round(eased * target);
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = target;
      if (el.dataset.suffix) el.textContent += el.dataset.suffix;
    }
  }

  requestAnimationFrame(step);
}

// ---------------------------------------------------------------------------
// Home Page
// ---------------------------------------------------------------------------

function initHomePage() {
  populateHeroStats();
  populateNewsTicker();
  populateFeaturedScientists();
  populateFeaturedInstitutions();
  populateLatestNews();
}

function populateHeroStats() {
  const profs = getAllProfessors();
  const institutions = window.INSTITUTIONS_DATA || [];
  const news = getAllNews();
  const totalAwards = profs.reduce((sum, p) => sum + (Array.isArray(p.awards) ? p.awards.length : 0), 0);

  const setCount = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.dataset.count = String(value);
  };

  setCount('statScientists', profs.length);
  setCount('statInstitutions', institutions.length);
  setCount('statAwards', totalAwards);
  setCount('statNews', news.length);
}

function populateNewsTicker() {
  const ticker = document.getElementById('newsTicker');
  if (!ticker) return;
  const items = sortNewsByDateDesc(getAllNews()).slice(0, 10);
  if (!items.length) return;

  const html = items.map(n => Components.tickerItem(n)).join('');
  ticker.innerHTML = `<div class="ticker__content">${html}${html}</div>`;
}

function populateFeaturedScientists() {
  const container = document.getElementById('featuredScientists');
  if (!container) return;
  const allProfs = getAllProfessors();

  const featured = [...allProfs]
    .sort((a, b) => (b.awards?.length || 0) - (a.awards?.length || 0))
    .slice(0, 6);

  if (!featured.length) {
    container.innerHTML = Components.emptyState('🔬', 'No scientists data available.');
    return;
  }
  container.innerHTML = featured.map(p => Components.professorCard(p)).join('');
  initScrollAnimations();
}

function populateFeaturedInstitutions() {
  const container = document.getElementById('featuredInstitutions');
  if (!container) return;
  const institutions = window.INSTITUTIONS_DATA || [];

  const preferred = ['iisc', 'tifr', 'jncasr', 'iiser-pune', 'iit-kanpur', 'imsc'];
  let featured = preferred
    .map(id => institutions.find(i => i.id === id))
    .filter(Boolean);

  if (featured.length < 3) {
    featured = institutions.slice(0, 6);
  }

  if (!featured.length) {
    container.innerHTML = Components.emptyState('🏛️', 'No institutions data available.');
    return;
  }
  container.innerHTML = featured.map(i => Components.institutionCard(i)).join('');
  initScrollAnimations();
}

function populateLatestNews() {
  const container = document.getElementById('latestNews');
  if (!container) return;
  const latest = sortNewsByDateDesc(getAllNews()).slice(0, 3);

  if (!latest.length) {
    container.innerHTML = Components.emptyState('📰', 'No news available.');
    return;
  }
  container.innerHTML = latest.map(n => Components.newsCard(n)).join('');
  initScrollAnimations();
}

// ---------------------------------------------------------------------------
// Professors Directory Page
// ---------------------------------------------------------------------------

function initProfessorsPage() {
  const allProfessors = getAllProfessors();
  let filteredProfessors = [...allProfessors];
  let currentPage = 1;
  const perPage = 12;
  const urlParams = new URLSearchParams(window.location.search);
  const currentFilters = {
    search: '',
    institution: urlParams.get('institution') || '',
    department: ''
  };

  function renderFilterBar() {
    const filterBar = document.getElementById('filterBar');
    if (!filterBar) return;

    const institutions = window.INSTITUTIONS_DATA || [];
    const instChips = [
      Components.filterChip('All', '', !currentFilters.institution),
      ...institutions.map(i => Components.filterChip(i.shortName, i.id, currentFilters.institution === i.id))
    ].join('');

    const depts = [...new Set(allProfessors.map(p => p.department).filter(Boolean))].sort();
    const deptChips = [
      Components.filterChip('All', '', !currentFilters.department),
      ...depts.map(d => Components.filterChip(d, d, currentFilters.department === d))
    ].join('');

    filterBar.innerHTML = `
      <div class="filter-group" data-filter-type="institution">
        <span class="filter-group__label">Institution</span>
        <div class="filter-group__chips">${instChips}</div>
      </div>
      <div class="filter-group" data-filter-type="department">
        <span class="filter-group__label">Department</span>
        <div class="filter-group__chips">${deptChips}</div>
      </div>
    `;

    filterBar.onclick = e => {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;
      const group = chip.closest('.filter-group');
      const filterType = group?.dataset.filterType;
      if (!filterType) return;

      currentFilters[filterType] = chip.dataset.value || '';
      currentPage = 1;
      group.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('filter-chip--active'));
      chip.classList.add('filter-chip--active');
      applyFilters();
    };
  }

  function renderActiveFilters() {
    const activeEl = document.getElementById('activeFilters');
    if (!activeEl) return;

    const pills = [];
    if (currentFilters.institution) {
      const inst = getInstitution(currentFilters.institution);
      pills.push(`Institution: ${escapeHtml(inst ? inst.shortName : currentFilters.institution)}`);
    }
    if (currentFilters.department) {
      pills.push(`Department: ${escapeHtml(currentFilters.department)}`);
    }
    if (currentFilters.search) {
      pills.push(`Search: "${escapeHtml(currentFilters.search)}"`);
    }

    if (!pills.length) {
      activeEl.innerHTML = '';
      return;
    }

    activeEl.innerHTML = `
      ${pills.map(p => `<span class="badge badge--award">${p}</span>`).join('')}
      <button type="button" class="filter-chip" id="clearFiltersBtn">Clear filters ×</button>
    `;

    document.getElementById('clearFiltersBtn')?.addEventListener('click', () => {
      currentFilters.search = '';
      currentFilters.institution = '';
      currentFilters.department = '';
      currentPage = 1;
      const searchInput = document.getElementById('searchInput');
      if (searchInput) searchInput.value = '';
      renderFilterBar();
      applyFilters();
    });
  }

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener(
      'input',
      debounce(e => {
        currentFilters.search = e.target.value.trim().toLowerCase();
        currentPage = 1;
        applyFilters();
      }, 250)
    );
  }

  function applyFilters() {
    filteredProfessors = allProfessors.filter(p => {
      const instName = getInstitution(p.institution)?.shortName || '';
      const fullInstName = getInstitution(p.institution)?.name || '';
      const matchesSearch =
        !currentFilters.search ||
        (p.name || '').toLowerCase().includes(currentFilters.search) ||
        (p.department || '').toLowerCase().includes(currentFilters.search) ||
        (p.bio || '').toLowerCase().includes(currentFilters.search) ||
        (p.researchAreas || []).some(a => a.toLowerCase().includes(currentFilters.search)) ||
        instName.toLowerCase().includes(currentFilters.search) ||
        fullInstName.toLowerCase().includes(currentFilters.search);
      const matchesInst = !currentFilters.institution || p.institution === currentFilters.institution;
      const matchesDept = !currentFilters.department || p.department === currentFilters.department;
      return matchesSearch && matchesInst && matchesDept;
    });
    renderActiveFilters();
    renderProfessors();
  }

  function renderProfessors() {
    const start = (currentPage - 1) * perPage;
    const pageProfs = filteredProfessors.slice(start, start + perPage);
    const grid = document.getElementById('professorsGrid');
    const count = document.getElementById('resultsCount');

    if (count) {
      count.textContent = `Showing ${filteredProfessors.length} scientist${filteredProfessors.length !== 1 ? 's' : ''}`;
    }

    if (!grid) return;

    if (pageProfs.length === 0) {
      grid.innerHTML = Components.emptyState('🔍', 'No scientists found matching your criteria.');
    } else {
      grid.innerHTML = pageProfs.map(p => Components.professorCard(p)).join('');
    }

    const totalPages = Math.ceil(filteredProfessors.length / perPage);
    const pagEl = document.getElementById('pagination');
    if (pagEl) {
      pagEl.innerHTML = Components.pagination(currentPage, totalPages);
      pagEl.querySelectorAll('.pagination__btn:not(.pagination__btn--disabled)').forEach(btn => {
        btn.addEventListener('click', () => {
          const page = parseInt(btn.dataset.page, 10);
          if (!isNaN(page) && page >= 1 && page <= totalPages) {
            currentPage = page;
            renderProfessors();
            document.getElementById('professorsGrid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });
    }

    initScrollAnimations();
  }

  renderFilterBar();
  applyFilters();
}

// ---------------------------------------------------------------------------
// Professor Detail Page
// ---------------------------------------------------------------------------

function initProfessorDetailPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const profId = urlParams.get('id');
  const prof = getAllProfessors().find(p => p.id === profId);
  const container = document.getElementById('professorProfile');
  if (!container) return;

  if (!prof) {
    container.innerHTML = Components.emptyState('🔍', 'Scientist profile not found.');
    return;
  }

  document.title = `${prof.name} — BharatScience`;
  container.innerHTML = Components.professorProfile(prof);
  initScrollAnimations();
}

// ---------------------------------------------------------------------------
// News Page
// ---------------------------------------------------------------------------

function initNewsPage() {
  const allNews = sortNewsByDateDesc(getAllNews());
  let activeCategory = '';

  const categories = ['All', ...new Set(allNews.map(n => n.category).filter(Boolean))];
  const filterBar = document.getElementById('newsFilterBar');
  if (filterBar) {
    filterBar.innerHTML = categories
      .map(c => Components.filterChip(c, c === 'All' ? '' : c, c === 'All'))
      .join('');

    filterBar.addEventListener('click', e => {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;
      activeCategory = chip.dataset.value || '';
      filterBar.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('filter-chip--active'));
      chip.classList.add('filter-chip--active');
      renderNews();
    });
  }

  function renderNews() {
    const filtered = activeCategory ? allNews.filter(n => n.category === activeCategory) : allNews;
    const grid = document.getElementById('newsGrid');
    if (!grid) return;

    if (filtered.length === 0) {
      grid.innerHTML = Components.emptyState('📰', 'No news in this category.');
    } else {
      grid.innerHTML = filtered.map(n => Components.newsCard(n)).join('');
    }
    initScrollAnimations();
  }

  renderNews();
}

// ---------------------------------------------------------------------------
// Institutions Page
// ---------------------------------------------------------------------------

function initInstitutionsPage() {
  let activeType = '';
  const institutions = window.INSTITUTIONS_DATA || [];

  const types = ['All', ...new Set(institutions.map(i => i.type).filter(Boolean))];
  const filterBar = document.getElementById('institutionFilterBar');
  if (filterBar) {
    filterBar.innerHTML = types
      .map(t => Components.filterChip(t, t === 'All' ? '' : t, t === 'All'))
      .join('');

    filterBar.addEventListener('click', e => {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;
      activeType = chip.dataset.value || '';
      filterBar.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('filter-chip--active'));
      chip.classList.add('filter-chip--active');
      renderInstitutions();
    });
  }

  function renderInstitutions() {
    const filtered = activeType ? institutions.filter(i => i.type === activeType) : institutions;
    const grid = document.getElementById('institutionsGrid');
    if (!grid) return;

    if (filtered.length === 0) {
      grid.innerHTML = Components.emptyState('🏛️', 'No institutions found for this type.');
    } else {
      grid.innerHTML = filtered.map(i => Components.institutionCard(i)).join('');
    }
    initScrollAnimations();
  }

  renderInstitutions();
}
