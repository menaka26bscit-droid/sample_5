(function () {
  'use strict';

  const STORAGE_KEY = 'eduvia_state_v1';
  const DATA = window.EDUVIA_DATA;
  const TODAY = new Date('2026-12-30T00:00:00');

  const CATEGORY_ICONS = {
    'Scholarships': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    'Tech & Software': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    'Transit': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16M8 21l2-3M16 21l-2-3"/><circle cx="8.5" cy="14.5" r=".75"/><circle cx="15.5" cy="14.5" r=".75"/></svg>',
    'Food & Essentials': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    'Housing': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    'Health & Wellness': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    'Career & Grants': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>'
  };

  function createDefaultState() {
    return {
      theme: 'light',
      activeView: 'discover',
      profile: JSON.parse(JSON.stringify(DATA.defaultProfile)),
      filters: {
        category: 'All',
        search: '',
        instantOnly: false,
        noGpaOnly: false,
        savedOnly: false,
        sort: 'match'
      },
      trackerFilter: 'all',
      tracker: {
        'stem-excellence-grant': {
          status: 'in-progress',
          note: 'Drafting 500-word personal statement this weekend.'
        },
        'devpack-student-license': {
          status: 'awarded',
          note: 'Verified with .edu email and activated cloud credits.'
        },
        'first-gen-tuition-relief': {
          status: 'saved',
          note: 'Need to download updated aid award summary.'
        }
      },
      documents: JSON.parse(JSON.stringify(DATA.documents)),
      chat: [
        {
          role: 'bot',
          text: 'Hi! I’m the Eduvia Benefits Assistant. Ask me about scholarships closing soon, free student software, transit passes, housing relief, or how to verify your enrollment.',
          recIds: ['first-gen-tuition-relief', 'devpack-student-license', 'metropass-student-fare']
        }
      ]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return {
        ...createDefaultState(),
        ...parsed,
        profile: { ...DATA.defaultProfile, ...(parsed.profile || {}) },
        filters: { ...createDefaultState().filters, ...(parsed.filters || {}) }
      };
    } catch {
      return createDefaultState();
    }
  }

  let state = loadState();
  let wizardStep = 1;
  let draftFinder = null;
  let openBenefitId = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted modes
    }
  }

  // ==================== HELPERS ====================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatCurrency(num) {
    return '$' + Math.round(num).toLocaleString('en-US');
  }

  function daysUntil(dateStr) {
    if (!dateStr) return null;
    const target = new Date(dateStr + 'T00:00:00');
    const diff = Math.ceil((target - TODAY) / (1000 * 60 * 60 * 24));
    return diff;
  }

  function formatDeadline(dateStr) {
    if (!dateStr) return { text: 'Rolling / Open', urgent: false, days: 999 };
    const days = daysUntil(dateStr);
    const d = new Date(dateStr + 'T00:00:00');
    const short = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    if (days < 0) return { text: 'Closed', urgent: false, days: 998 };
    if (days <= 21) return { text: `${days}d left (${short})`, urgent: true, days };
    return { text: `Due ${short}`, urgent: false, days };
  }

  function computeMatch(benefit, profile = state.profile) {
    let score = 52;
    if (benefit.levels.includes(profile.level)) score += 16;
    else score -= 18;

    if (benefit.fields.includes(profile.field)) score += 10;
    if (benefit.enrollment.includes(profile.enrollment)) score += 8;

    const gpa = Number(profile.gpa || 0);
    if (!benefit.minGpa || benefit.minGpa === 0) {
      score += 6;
    } else if (gpa >= benefit.minGpa) {
      score += 8;
    } else if (gpa > 0) {
      score -= 22;
    }

    const matchingFlags = (benefit.flags || []).filter(f => (profile.flags || []).includes(f)).length;
    score += Math.min(matchingFlags * 6, 12);

    if ((profile.priorities || []).includes(benefit.category)) score += 8;
    if (benefit.instant) score += 3;

    return Math.max(35, Math.min(99, Math.round(score)));
  }

  function effortRank(effort) {
    if (effort === 'Easy') return 1;
    if (effort === 'Medium') return 2;
    return 3;
  }

  function initials(name) {
    const parts = (name || 'Student').trim().split(/\s+/);
    return (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 200ms ease';
      setTimeout(() => el.remove(), 220);
    }, 2400);
  }

  // ==================== THEME & PROFILE ====================
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#0b1120' : '#1e40af');
  }

  function renderProfileChip() {
    const avatar = document.getElementById('profile-avatar');
    const label = document.getElementById('profile-name-short');
    avatar.textContent = initials(state.profile.name);
    label.textContent = (state.profile.name || 'Student').split(' ')[0];
  }

  function updateTrackerBadges() {
    const count = Object.keys(state.tracker).length;
    ['nav-tracker-count', 'mobile-tracker-count'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = count;
      el.hidden = count === 0;
    });
  }

  // ==================== NAVIGATION ====================
  function switchView(viewName) {
    state.activeView = viewName;
    saveState();

    document.querySelectorAll('.view').forEach(section => {
      const active = section.id === `view-${viewName}`;
      section.hidden = !active;
      section.classList.toggle('active', active);
    });

    document.querySelectorAll('[data-nav]').forEach(btn => {
      if (btn.classList.contains('nav-link') || btn.classList.contains('mobile-nav-item')) {
        btn.classList.toggle('active', btn.dataset.nav === viewName);
      }
    });

    if (viewName === 'discover') renderDiscover();
    if (viewName === 'finder') initFinder();
    if (viewName === 'tracker') renderTracker();
    if (viewName === 'assistant') renderChat();
    if (viewName === 'support') renderFaqs();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== DISCOVER VIEW ====================
  function renderHeroSnapshot() {
    const scored = DATA.benefits.map(b => ({ b, match: computeMatch(b) }));
    const strongMatches = scored.filter(x => x.match >= 75);
    const totalValue = strongMatches.reduce((sum, x) => sum + x.b.valueAmount, 0);
    const urgentCount = DATA.benefits.filter(b => {
      const d = daysUntil(b.deadline);
      return d !== null && d >= 0 && d <= 21;
    }).length;

    const checkedDocs = state.documents.filter(d => d.checked).length;
    const docPct = Math.round((checkedDocs / state.documents.length) * 100);

    document.getElementById('hero-potential-value').textContent = formatCurrency(totalValue);
    document.getElementById('stat-matched-count').textContent = strongMatches.length;
    document.getElementById('stat-tracked-count').textContent = Object.keys(state.tracker).length;
    document.getElementById('stat-urgent-count').textContent = urgentCount;
    document.getElementById('hero-doc-percent').textContent = `${docPct}%`;
    document.getElementById('hero-doc-fill').style.width = `${docPct}%`;
    const levelNames = {
      highschool: 'High School',
      undergrad: 'Undergrad',
      graduate: 'Graduate',
      vocational: 'Vocational'
    };
    document.getElementById('hero-profile-tag').textContent = levelNames[state.profile.level] || 'Personalized';
  }

  function renderCategoryPills() {
    const wrap = document.getElementById('category-pills');
    wrap.innerHTML = DATA.categories.map(cat => `
      <button
        type="button"
        role="tab"
        aria-selected="${state.filters.category === cat}"
        class="category-pill ${state.filters.category === cat ? 'active' : ''}"
        data-category="${escapeHtml(cat)}"
      >${escapeHtml(cat)}</button>
    `).join('');

    wrap.querySelectorAll('.category-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        state.filters.category = btn.dataset.category;
        saveState();
        renderCategoryPills();
        renderBenefitsGrid();
      });
    });
  }

  function getFilteredBenefits() {
    const q = state.filters.search.trim().toLowerCase();
    let list = DATA.benefits.map(b => ({
      ...b,
      match: computeMatch(b),
      deadlineInfo: formatDeadline(b.deadline)
    }));

    if (state.filters.category !== 'All') {
      list = list.filter(b => b.category === state.filters.category);
    }
    if (q) {
      list = list.filter(b =>
        `${b.title} ${b.provider} ${b.category} ${b.summary} ${b.overview}`
          .toLowerCase()
          .includes(q)
      );
    }
    if (state.filters.instantOnly) {
      list = list.filter(b => b.instant);
    }
    if (state.filters.noGpaOnly) {
      list = list.filter(b => !b.minGpa || b.minGpa === 0);
    }
    if (state.filters.savedOnly) {
      list = list.filter(b => Boolean(state.tracker[b.id]));
    }

    switch (state.filters.sort) {
      case 'value':
        list.sort((a, b) => b.valueAmount - a.valueAmount);
        break;
      case 'deadline':
        list.sort((a, b) => a.deadlineInfo.days - b.deadlineInfo.days);
        break;
      case 'easy':
        list.sort((a, b) => effortRank(a.effort) - effortRank(b.effort) || b.match - a.match);
        break;
      default:
        list.sort((a, b) => b.match - a.match || b.valueAmount - a.valueAmount);
    }

    return list;
  }

  function buildBenefitCardHtml(b) {
    const isSaved = Boolean(state.tracker[b.id]);
    const trackedStatus = isSaved ? state.tracker[b.id].status : null;
    const statusMap = {
      'saved': 'Saved',
      'in-progress': 'In Progress',
      'applied': 'Applied',
      'awarded': 'Awarded'
    };
    const matchBadgeClass = b.match >= 85 ? 'badge-success' : b.match >= 70 ? 'badge-primary' : 'badge-neutral';
    const iconSvg = CATEGORY_ICONS[b.category] || CATEGORY_ICONS['Scholarships'];

    return `
      <article class="benefit-card" data-open-benefit="${escapeHtml(b.id)}" tabindex="0" role="button" aria-label="View ${escapeHtml(b.title)}">
        <div class="card-top">
          <div class="card-icon cat-${escapeHtml(b.iconColor)}" aria-hidden="true">${iconSvg}</div>
          <div class="card-badges">
            ${b.instant ? '<span class="badge badge-primary">Instant</span>' : ''}
            ${b.deadlineInfo.urgent ? '<span class="badge badge-danger">Closing Soon</span>' : ''}
            <span class="badge ${matchBadgeClass}">${b.match}% Match</span>
          </div>
        </div>
        <div class="card-provider">${escapeHtml(b.provider)} · ${escapeHtml(b.category)}</div>
        <h3 class="card-title">${escapeHtml(b.title)}</h3>
        <p class="card-desc">${escapeHtml(b.summary)}</p>
        <div class="card-meta-row">
          <span class="card-value">${escapeHtml(b.valueLabel)}</span>
          <span class="card-deadline ${b.deadlineInfo.urgent ? 'urgent' : ''}">${escapeHtml(b.deadlineInfo.text)}</span>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-secondary btn-sm btn-details" data-open-benefit="${escapeHtml(b.id)}">
            ${trackedStatus ? `View · ${escapeHtml(statusMap[trackedStatus])}` : 'View Details'}
          </button>
          <button
            type="button"
            class="save-btn ${isSaved ? 'saved' : ''}"
            data-toggle-save="${escapeHtml(b.id)}"
            aria-label="${isSaved ? 'Remove from tracker' : 'Save to tracker'}"
            aria-pressed="${isSaved}"
            title="${isSaved ? 'Saved in Tracker' : 'Save to Tracker'}"
          >
            <svg viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>
          </button>
        </div>
      </article>
    `;
  }

  function bindCardEvents(container) {
    container.querySelectorAll('[data-toggle-save]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        toggleSaveBenefit(btn.dataset.toggleSave);
      });
    });

    container.querySelectorAll('[data-open-benefit]').forEach(el => {
      el.addEventListener('click', e => {
        if (e.target.closest('[data-toggle-save]')) return;
        openBenefitModal(el.dataset.openBenefit);
      });
      if (el.tagName === 'ARTICLE') {
        el.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openBenefitModal(el.dataset.openBenefit);
          }
        });
      }
    });
  }

  function renderBenefitsGrid() {
    const grid = document.getElementById('benefits-grid');
    const empty = document.getElementById('discover-empty');
    const countEl = document.getElementById('results-count');
    const resetBtn = document.getElementById('reset-filters-btn');

    const items = getFilteredBenefits();
    const hasFilters =
      state.filters.category !== 'All' ||
      state.filters.search.trim() !== '' ||
      state.filters.instantOnly ||
      state.filters.noGpaOnly ||
      state.filters.savedOnly;

    countEl.textContent = `Showing ${items.length} of ${DATA.benefits.length} verified benefits`;
    resetBtn.hidden = !hasFilters;

    if (items.length === 0) {
      grid.innerHTML = '';
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = items.map(buildBenefitCardHtml).join('');
    bindCardEvents(grid);
  }

  function renderDiscover() {
    document.getElementById('global-search').value = state.filters.search;
    document.getElementById('search-clear').hidden = !state.filters.search;
    document.getElementById('filter-instant').checked = state.filters.instantOnly;
    document.getElementById('filter-no-gpa').checked = state.filters.noGpaOnly;
    document.getElementById('filter-saved').checked = state.filters.savedOnly;
    document.getElementById('sort-select').value = state.filters.sort;

    renderHeroSnapshot();
    renderCategoryPills();
    renderBenefitsGrid();
    updateTrackerBadges();
  }

  function resetAllFilters() {
    state.filters = {
      category: 'All',
      search: '',
      instantOnly: false,
      noGpaOnly: false,
      savedOnly: false,
      sort: 'match'
    };
    saveState();
    renderDiscover();
  }

  function toggleSaveBenefit(id) {
    const benefit = DATA.benefits.find(b => b.id === id);
    if (!benefit) return;

    if (state.tracker[id]) {
      delete state.tracker[id];
      showToast(`Removed "${benefit.title}" from Tracker`);
    } else {
      state.tracker[id] = { status: 'saved', note: '' };
      showToast(`Saved "${benefit.title}" to Tracker`);
    }

    saveState();
    updateTrackerBadges();
    renderHeroSnapshot();
    if (state.activeView === 'discover') renderBenefitsGrid();
    if (state.activeView === 'tracker') renderTracker();
    if (state.activeView === 'finder' && !document.getElementById('finder-results').hidden) {
      renderFinderMatches();
    }
    if (openBenefitId === id) openBenefitModal(id);
  }

  // ==================== BENEFIT DETAIL MODAL ====================
  function openBenefitModal(id) {
    const benefit = DATA.benefits.find(b => b.id === id);
    if (!benefit) return;
    openBenefitId = id;

    const match = computeMatch(benefit);
    const dl = formatDeadline(benefit.deadline);
    const tracked = state.tracker[id];

    document.getElementById('modal-badges').innerHTML = `
      <span class="badge badge-neutral">${escapeHtml(benefit.category)}</span>
      <span class="badge ${match >= 80 ? 'badge-success' : 'badge-primary'}">${match}% Match</span>
      ${benefit.instant ? '<span class="badge badge-primary">Instant Access</span>' : ''}
      ${dl.urgent ? '<span class="badge badge-danger">Closing Soon</span>' : ''}
    `;

    document.getElementById('modal-body').innerHTML = `
      <h2 class="modal-title" id="modal-title">${escapeHtml(benefit.title)}</h2>
      <p class="modal-provider">Provided by ${escapeHtml(benefit.provider)}</p>

      <div class="modal-kpi-row">
        <div class="modal-kpi">
          <span>Value</span>
          <strong style="color: var(--success)">${escapeHtml(benefit.valueLabel)}</strong>
        </div>
        <div class="modal-kpi">
          <span>Deadline</span>
          <strong>${escapeHtml(dl.text)}</strong>
        </div>
        <div class="modal-kpi">
          <span>Effort</span>
          <strong>${escapeHtml(benefit.effort)}</strong>
        </div>
      </div>

      <div class="modal-section">
        <h4>Overview</h4>
        <p>${escapeHtml(benefit.overview)}</p>
      </div>

      <div class="modal-section">
        <h4>Eligibility Requirements</h4>
        <ul class="clean-list">
          ${benefit.eligibility.map(item => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
      </div>

      <div class="modal-section">
        <h4>Recommended Documents</h4>
        <ul class="clean-list">
          ${benefit.documents.map(doc => `<li>${escapeHtml(doc)}</li>`).join('')}
        </ul>
      </div>

      <div class="modal-section">
        <h4>How to Claim / Apply</h4>
        <ol class="clean-list">
          ${benefit.steps.map(step => `<li>${escapeHtml(step)}</li>`).join('')}
        </ol>
      </div>
    `;

    document.getElementById('modal-footer').innerHTML = `
      <button type="button" class="btn btn-secondary" id="modal-ask-btn">Ask Assistant</button>
      <button type="button" class="btn btn-secondary" id="modal-save-btn">
        ${tracked ? 'Remove from Tracker' : 'Save Benefit'}
      </button>
      <button type="button" class="btn ${tracked && tracked.status === 'applied' ? 'btn-success' : 'btn-primary'}" id="modal-track-btn">
        ${tracked && tracked.status === 'applied' ? 'Marked Applied' : tracked ? 'Mark as Applied' : 'Start Application'}
      </button>
    `;

    document.getElementById('modal-save-btn').addEventListener('click', () => toggleSaveBenefit(id));
    document.getElementById('modal-track-btn').addEventListener('click', () => {
      if (!state.tracker[id]) {
        state.tracker[id] = { status: 'in-progress', note: '' };
        showToast(`Added "${benefit.title}" to In Progress`);
      } else {
        state.tracker[id].status = 'applied';
        showToast(`Marked "${benefit.title}" as Applied`);
      }
      saveState();
      updateTrackerBadges();
      renderHeroSnapshot();
      if (state.activeView === 'discover') renderBenefitsGrid();
      if (state.activeView === 'tracker') renderTracker();
      openBenefitModal(id);
    });

    document.getElementById('modal-ask-btn').addEventListener('click', () => {
      closeBenefitModal();
      switchView('assistant');
      sendChatMessage(`Tell me how to qualify and apply for ${benefit.title}`);
    });

    document.getElementById('benefit-modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeBenefitModal() {
    document.getElementById('benefit-modal').hidden = true;
    document.body.style.overflow = '';
    openBenefitId = null;
  }

  // ==================== ELIGIBILITY FINDER ====================
  function initFinder() {
    draftFinder = JSON.parse(JSON.stringify(state.profile));
    wizardStep = 1;
    syncFinderInputs();
    updateWizardStepUi();
  }

  function syncFinderInputs() {
    document.querySelectorAll('.option-grid[data-field="level"] .option-card').forEach(btn => {
      btn.classList.toggle('selected', btn.dataset.value === draftFinder.level);
    });
    document.querySelectorAll('.option-grid[data-field="enrollment"] .option-card').forEach(btn => {
      btn.classList.toggle('selected', btn.dataset.value === draftFinder.enrollment);
    });
    document.getElementById('finder-field').value = draftFinder.field;
    document.getElementById('finder-gpa').value = draftFinder.gpa || '';
    document.getElementById('finder-school').value = draftFinder.school || '';

    document.querySelectorAll('#finder-flags .selectable-chip').forEach(chip => {
      chip.classList.toggle('selected', (draftFinder.flags || []).includes(chip.dataset.flag));
    });
    document.querySelectorAll('#finder-priorities .selectable-chip').forEach(chip => {
      chip.classList.toggle('selected', (draftFinder.priorities || []).includes(chip.dataset.priority));
    });
  }

  function updateWizardStepUi() {
    const names = {
      1: 'Academic Profile',
      2: 'Enrollment & Background',
      3: 'Priorities & Details'
    };
    document.querySelectorAll('.wizard-step').forEach(el => {
      const s = Number(el.dataset.step);
      el.hidden = s !== wizardStep;
      el.classList.toggle('active', s === wizardStep);
    });
    document.getElementById('wizard-step-text').textContent = `Step ${wizardStep} of 3`;
    document.getElementById('wizard-step-name').textContent = names[wizardStep];
    document.getElementById('wizard-progress-fill').style.width = `${(wizardStep / 3) * 100}%`;
    document.getElementById('wizard-back-btn').hidden = wizardStep === 1;
    document.getElementById('wizard-next-btn').hidden = wizardStep === 3;
    document.getElementById('wizard-submit-btn').hidden = wizardStep !== 3;
  }

  function renderFinderMatches() {
    const ranked = DATA.benefits
      .map(b => ({ ...b, match: computeMatch(b), deadlineInfo: formatDeadline(b.deadline) }))
      .sort((a, b) => b.match - a.match || b.valueAmount - a.valueAmount)
      .slice(0, 6);

    const total = ranked.reduce((s, b) => s + b.valueAmount, 0);
    document.getElementById('finder-total-value').textContent = formatCurrency(total);
    document.getElementById('finder-results-summary').textContent =
      `Showing your top 6 matches tailored for ${state.profile.level} ${state.profile.field.toUpperCase()} study.`;

    const grid = document.getElementById('finder-matches-grid');
    grid.innerHTML = ranked.map(buildBenefitCardHtml).join('');
    bindCardEvents(grid);
    document.getElementById('finder-results').hidden = false;
  }

  // ==================== TRACKER VIEW ====================
  function renderTracker() {
    const entries = Object.entries(state.tracker)
      .map(([id, meta]) => {
        const benefit = DATA.benefits.find(b => b.id === id);
        return benefit ? { benefit, ...meta } : null;
      })
      .filter(Boolean);

    const counts = {
      all: entries.length,
      saved: entries.filter(e => e.status === 'saved').length,
      'in-progress': entries.filter(e => e.status === 'in-progress').length,
      applied: entries.filter(e => e.status === 'applied').length,
      awarded: entries.filter(e => e.status === 'awarded').length
    };

    Object.entries(counts).forEach(([k, v]) => {
      const el = document.getElementById(`tab-count-${k}`);
      if (el) el.textContent = v;
    });

    document.querySelectorAll('#tracker-tabs .status-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.status === state.trackerFilter);
    });

    const totalVal = entries.reduce((sum, e) => sum + e.benefit.valueAmount, 0);
    document.getElementById('tracker-total-value').textContent = formatCurrency(totalVal);

    const visible = state.trackerFilter === 'all'
      ? entries
      : entries.filter(e => e.status === state.trackerFilter);

    const listEl = document.getElementById('tracker-list');
    const emptyEl = document.getElementById('tracker-empty');

    if (visible.length === 0) {
      listEl.innerHTML = '';
      emptyEl.hidden = false;
    } else {
      emptyEl.hidden = true;
      listEl.innerHTML = visible.map(({ benefit, status, note }) => {
        const dl = formatDeadline(benefit.deadline);
        return `
          <div class="tracker-item">
            <div class="tracker-item-head">
              <div>
                <h3 class="tracker-item-title">${escapeHtml(benefit.title)}</h3>
                <div class="tracker-item-meta">
                  <span>${escapeHtml(benefit.provider)}</span>
                  <span>•</span>
                  <strong style="color: var(--success)">${escapeHtml(benefit.valueLabel)}</strong>
                  <span>•</span>
                  <span class="${dl.urgent ? 'card-deadline urgent' : ''}">${escapeHtml(dl.text)}</span>
                </div>
              </div>
              <div class="tracker-item-controls">
                <label class="sr-only" for="status-${escapeHtml(benefit.id)}">Status for ${escapeHtml(benefit.title)}</label>
                <select class="tracker-status-select" id="status-${escapeHtml(benefit.id)}" data-status-id="${escapeHtml(benefit.id)}">
                  <option value="saved" ${status === 'saved' ? 'selected' : ''}>Saved</option>
                  <option value="in-progress" ${status === 'in-progress' ? 'selected' : ''}>In Progress</option>
                  <option value="applied" ${status === 'applied' ? 'selected' : ''}>Applied</option>
                  <option value="awarded" ${status === 'awarded' ? 'selected' : ''}>Awarded</option>
                </select>
                <button type="button" class="btn btn-ghost btn-sm" data-remove-id="${escapeHtml(benefit.id)}" aria-label="Remove ${escapeHtml(benefit.title)}">Remove</button>
              </div>
            </div>
            <label class="sr-only" for="note-${escapeHtml(benefit.id)}">Notes for ${escapeHtml(benefit.title)}</label>
            <textarea
              id="note-${escapeHtml(benefit.id)}"
              class="tracker-note"
              rows="2"
              placeholder="Add personal notes (e.g., essay draft link, advisor contact)..."
              data-note-id="${escapeHtml(benefit.id)}"
            >${escapeHtml(note || '')}</textarea>
            <div class="tracker-item-foot">
              <button type="button" class="text-btn" data-open-benefit="${escapeHtml(benefit.id)}">Open checklist &amp; steps</button>
              <span class="badge badge-neutral">${computeMatch(benefit)}% match</span>
            </div>
          </div>
        `;
      }).join('');

      listEl.querySelectorAll('[data-status-id]').forEach(sel => {
        sel.addEventListener('change', () => {
          const id = sel.dataset.statusId;
          if (state.tracker[id]) {
            state.tracker[id].status = sel.value;
            saveState();
            renderTracker();
            showToast('Status updated');
          }
        });
      });

      listEl.querySelectorAll('[data-note-id]').forEach(area => {
        area.addEventListener('input', () => {
          const id = area.dataset.noteId;
          if (state.tracker[id]) {
            state.tracker[id].note = area.value;
            saveState();
          }
        });
      });

      listEl.querySelectorAll('[data-remove-id]').forEach(btn => {
        btn.addEventListener('click', () => toggleSaveBenefit(btn.dataset.removeId));
      });

      listEl.querySelectorAll('[data-open-benefit]').forEach(btn => {
        btn.addEventListener('click', () => openBenefitModal(btn.dataset.openBenefit));
      });
    }

    renderDocumentChecklist();
    renderUpcomingDeadlines();
  }

  function renderDocumentChecklist() {
    const list = document.getElementById('doc-checklist');
    const checked = state.documents.filter(d => d.checked).length;
    document.getElementById('doc-ready-badge').textContent = `${checked}/${state.documents.length}`;

    list.innerHTML = state.documents.map(doc => `
      <li class="doc-item ${doc.checked ? 'checked' : ''}">
        <label>
          <input type="checkbox" data-doc-id="${escapeHtml(doc.id)}" ${doc.checked ? 'checked' : ''} />
          <span>${escapeHtml(doc.label)}</span>
        </label>
      </li>
    `).join('');

    list.querySelectorAll('[data-doc-id]').forEach(cb => {
      cb.addEventListener('change', () => {
        const doc = state.documents.find(d => d.id === cb.dataset.docId);
        if (doc) {
          doc.checked = cb.checked;
          saveState();
          renderDocumentChecklist();
          renderHeroSnapshot();
        }
      });
    });
  }

  function renderUpcomingDeadlines() {
    const list = document.getElementById('upcoming-deadlines-list');
    const upcoming = DATA.benefits
      .filter(b => b.deadline && daysUntil(b.deadline) >= 0)
      .sort((a, b) => daysUntil(a.deadline) - daysUntil(b.deadline))
      .slice(0, 4);

    list.innerHTML = upcoming.map(b => {
      const dl = formatDeadline(b.deadline);
      return `
        <li class="deadline-item">
          <button type="button" data-open-benefit="${escapeHtml(b.id)}">${escapeHtml(b.title)}</button>
          <span class="card-deadline ${dl.urgent ? 'urgent' : ''}">${escapeHtml(dl.text)}</span>
        </li>
      `;
    }).join('');

    list.querySelectorAll('[data-open-benefit]').forEach(btn => {
      btn.addEventListener('click', () => openBenefitModal(btn.dataset.openBenefit));
    });
  }

  // ==================== ASSISTANT CHAT ====================
  function generateAssistantReply(prompt) {
    const q = prompt.toLowerCase();

    const matchedTitle = DATA.benefits.find(b => q.includes(b.title.toLowerCase()));
    if (matchedTitle) {
      return {
        text: `For **${matchedTitle.title}** (${matchedTitle.valueLabel}): ${matchedTitle.overview} Your current match score is ${computeMatch(matchedTitle)}%. Tap below to review the required documents and step-by-step guide.`,
        recIds: [matchedTitle.id]
      };
    }

    if (q.includes('verify') || q.includes('status') || q.includes('.edu') || q.includes('document')) {
      return {
        text: 'Most instant benefits verify your status in seconds using your .edu email address. If you do not have one, upload a dated Student ID Card or an Enrollment Verification Letter from your registrar. Keeping those ready in My Tracker speeds up every application.',
        recIds: ['devpack-student-license', 'metropass-student-fare']
      };
    }

    if (q.includes('tech') || q.includes('software') || q.includes('laptop') || q.includes('code')) {
      return {
        text: 'Here are the best tech & software benefits you can claim right now — including two instant zero-cost or deeply discounted suites plus a hardware micro-grant:',
        recIds: ['devpack-student-license', 'educloud-creative-bundle', 'emergency-laptop-loan']
      };
    }

    if (q.includes('closing') || q.includes('soon') || q.includes('deadline') || q.includes('urgent')) {
      const soon = DATA.benefits
        .filter(b => b.deadline && daysUntil(b.deadline) >= 0)
        .sort((a, b) => daysUntil(a.deadline) - daysUntil(b.deadline))
        .slice(0, 3);
      return {
        text: 'These verified programs have the closest upcoming deadlines. I recommend saving or starting them in your Tracker first:',
        recIds: soon.map(b => b.id)
      };
    }

    if (q.includes('housing') || q.includes('rent') || q.includes('food') || q.includes('grocery') || q.includes('meal')) {
      return {
        text: 'If you need help with living essentials, these programs have no minimum GPA requirement and prioritize quick relief:',
        recIds: ['rentshield-housing-aid', 'freshcart-meal-stipend', 'textbook-equity-fund']
      };
    }

    if (q.includes('transit') || q.includes('bus') || q.includes('bike') || q.includes('commut')) {
      return {
        text: 'Here are your fastest commuting discounts — both activate with your student ID or campus email:',
        recIds: ['metropass-student-fare', 'greenbike-campus-pass']
      };
    }

    if (q.includes('health') || q.includes('mental') || q.includes('dental') || q.includes('wellness')) {
      return {
        text: 'Here are confidential health and wellness programs available to students:',
        recIds: ['campus-care-mental-health', 'vision-dental-student-plan']
      };
    }

    const top = DATA.benefits
      .map(b => ({ b, match: computeMatch(b) }))
      .sort((a, b) => b.match - a.match)
      .slice(0, 3);

    return {
      text: `Based on your ${state.profile.level} profile, here are your highest-match benefits right now. Tap any card to inspect eligibility rules and add it to your Tracker.`,
      recIds: top.map(x => x.b.id)
    };
  }

  function renderChat() {
    const container = document.getElementById('chat-messages');
    container.innerHTML = state.chat.map(msg => {
      const formattedText = escapeHtml(msg.text).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      const recsHtml = msg.recIds && msg.recIds.length
        ? `<div class="chat-rec-list">${msg.recIds.map(id => {
            const b = DATA.benefits.find(item => item.id === id);
            if (!b) return '';
            return `
              <button type="button" class="chat-rec-card" data-open-benefit="${escapeHtml(b.id)}">
                <div>
                  <strong>${escapeHtml(b.title)}</strong>
                  <span>${escapeHtml(b.provider)} · ${escapeHtml(b.category)}</span>
                </div>
                <span class="chat-rec-val">${escapeHtml(b.valueLabel)}</span>
              </button>
            `;
          }).join('')}</div>`
        : '';

      return `
        <div class="chat-msg ${msg.role}">
          <div class="chat-bubble">${formattedText}</div>
          ${recsHtml}
        </div>
      `;
    }).join('');

    container.querySelectorAll('[data-open-benefit]').forEach(btn => {
      btn.addEventListener('click', () => openBenefitModal(btn.dataset.openBenefit));
    });

    container.scrollTop = container.scrollHeight;
  }

  function sendChatMessage(text) {
    const clean = text.trim();
    if (!clean) return;

    state.chat.push({ role: 'user', text: clean });
    const reply = generateAssistantReply(clean);
    state.chat.push({ role: 'bot', text: reply.text, recIds: reply.recIds });
    saveState();
    renderChat();
  }

  // ==================== SUPPORT FAQS ====================
  function renderFaqs() {
    const wrap = document.getElementById('faq-list');
    wrap.innerHTML = DATA.faqs.map((item, idx) => `
      <div class="faq-item ${idx === 0 ? 'open' : ''}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0}">
          <span>${escapeHtml(item.q)}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div class="faq-answer">${escapeHtml(item.a)}</div>
      </div>
    `).join('');

    wrap.querySelectorAll('.faq-trigger').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const isOpen = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });
    });
  }

  // ==================== PROFILE MODAL ====================
  function openProfileModal() {
    document.getElementById('prof-name').value = state.profile.name || '';
    document.getElementById('prof-email').value = state.profile.email || '';
    document.getElementById('prof-school').value = state.profile.school || '';
    document.getElementById('prof-level').value = state.profile.level || 'undergrad';
    document.getElementById('prof-gpa').value = state.profile.gpa || '';
    document.getElementById('profile-modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProfileModal() {
    document.getElementById('profile-modal').hidden = true;
    document.body.style.overflow = '';
  }

  // ==================== WIRE EVENTS ====================
  function bindEvents() {
    // Navigation buttons
    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.nav));
    });

    // Theme toggle
    document.getElementById('theme-toggle').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      saveState();
    });

    // Profile modal
    document.getElementById('profile-btn').addEventListener('click', openProfileModal);
    document.getElementById('profile-modal-close').addEventListener('click', closeProfileModal);
    document.getElementById('profile-open-finder').addEventListener('click', () => {
      closeProfileModal();
      switchView('finder');
    });
    document.getElementById('profile-form').addEventListener('submit', e => {
      e.preventDefault();
      state.profile.name = document.getElementById('prof-name').value.trim() || 'Student';
      state.profile.email = document.getElementById('prof-email').value.trim();
      state.profile.school = document.getElementById('prof-school').value.trim();
      state.profile.level = document.getElementById('prof-level').value;
      const gpaVal = parseFloat(document.getElementById('prof-gpa').value);
      state.profile.gpa = Number.isNaN(gpaVal) ? 0 : Math.min(4, Math.max(0, gpaVal));
      saveState();
      renderProfileChip();
      renderHeroSnapshot();
      if (state.activeView === 'discover') renderBenefitsGrid();
      closeProfileModal();
      showToast('Profile saved & match scores updated');
    });

    // Discover search & filters
    const searchInput = document.getElementById('global-search');
    const searchClear = document.getElementById('search-clear');
    searchInput.addEventListener('input', () => {
      state.filters.search = searchInput.value;
      searchClear.hidden = !searchInput.value;
      saveState();
      renderBenefitsGrid();
    });
    searchClear.addEventListener('click', () => {
      state.filters.search = '';
      searchInput.value = '';
      searchClear.hidden = true;
      saveState();
      renderBenefitsGrid();
      searchInput.focus();
    });

    document.getElementById('filter-instant').addEventListener('change', e => {
      state.filters.instantOnly = e.target.checked;
      saveState();
      renderBenefitsGrid();
    });
    document.getElementById('filter-no-gpa').addEventListener('change', e => {
      state.filters.noGpaOnly = e.target.checked;
      saveState();
      renderBenefitsGrid();
    });
    document.getElementById('filter-saved').addEventListener('change', e => {
      state.filters.savedOnly = e.target.checked;
      saveState();
      renderBenefitsGrid();
    });
    document.getElementById('sort-select').addEventListener('change', e => {
      state.filters.sort = e.target.value;
      saveState();
      renderBenefitsGrid();
    });
    document.getElementById('reset-filters-btn').addEventListener('click', resetAllFilters);
    document.getElementById('empty-reset-btn').addEventListener('click', resetAllFilters);

    // Eligibility Finder
    document.querySelectorAll('.option-grid[data-field="level"] .option-card').forEach(btn => {
      btn.addEventListener('click', () => {
        draftFinder.level = btn.dataset.value;
        syncFinderInputs();
      });
    });
    document.querySelectorAll('.option-grid[data-field="enrollment"] .option-card').forEach(btn => {
      btn.addEventListener('click', () => {
        draftFinder.enrollment = btn.dataset.value;
        syncFinderInputs();
      });
    });
    document.querySelectorAll('#finder-flags .selectable-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const flag = chip.dataset.flag;
        draftFinder.flags = draftFinder.flags || [];
        if (draftFinder.flags.includes(flag)) {
          draftFinder.flags = draftFinder.flags.filter(f => f !== flag);
        } else {
          draftFinder.flags.push(flag);
        }
        syncFinderInputs();
      });
    });
    document.querySelectorAll('#finder-priorities .selectable-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const p = chip.dataset.priority;
        draftFinder.priorities = draftFinder.priorities || [];
        if (draftFinder.priorities.includes(p)) {
          draftFinder.priorities = draftFinder.priorities.filter(item => item !== p);
        } else {
          draftFinder.priorities.push(p);
        }
        syncFinderInputs();
      });
    });
    document.getElementById('wizard-back-btn').addEventListener('click', () => {
      if (wizardStep > 1) {
        wizardStep -= 1;
        updateWizardStepUi();
      }
    });
    document.getElementById('wizard-next-btn').addEventListener('click', () => {
      draftFinder.field = document.getElementById('finder-field').value;
      if (wizardStep < 3) {
        wizardStep += 1;
        updateWizardStepUi();
      }
    });
    document.getElementById('finder-form').addEventListener('submit', e => {
      e.preventDefault();
      draftFinder.field = document.getElementById('finder-field').value;
      const gpaVal = parseFloat(document.getElementById('finder-gpa').value);
      draftFinder.gpa = Number.isNaN(gpaVal) ? 0 : Math.min(4, Math.max(0, gpaVal));
      draftFinder.school = document.getElementById('finder-school').value.trim() || state.profile.school;
      state.profile = { ...state.profile, ...draftFinder };
      saveState();
      renderHeroSnapshot();
      renderFinderMatches();
      showToast('Eligibility matches updated!');
      document.getElementById('finder-results').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Tracker tabs
    document.querySelectorAll('#tracker-tabs .status-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        state.trackerFilter = tab.dataset.status;
        saveState();
        renderTracker();
      });
    });

    // Assistant chat
    document.getElementById('chat-form').addEventListener('submit', e => {
      e.preventDefault();
      const input = document.getElementById('chat-input');
      sendChatMessage(input.value);
      input.value = '';
    });
    document.querySelectorAll('.prompt-chip').forEach(chip => {
      chip.addEventListener('click', () => sendChatMessage(chip.dataset.prompt));
    });

    // Reset demo data
    document.getElementById('reset-demo-btn').addEventListener('click', () => {
      state = createDefaultState();
      saveState();
      applyTheme();
      renderProfileChip();
      updateTrackerBadges();
      switchView('discover');
      showToast('Demo data reset to defaults');
    });

    // Modal close handlers
    document.getElementById('modal-close').addEventListener('click', closeBenefitModal);
    document.getElementById('benefit-modal').addEventListener('click', e => {
      if (e.target.id === 'benefit-modal') closeBenefitModal();
    });
    document.getElementById('profile-modal').addEventListener('click', e => {
      if (e.target.id === 'profile-modal') closeProfileModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (!document.getElementById('benefit-modal').hidden) closeBenefitModal();
        if (!document.getElementById('profile-modal').hidden) closeProfileModal();
      }
    });
  }

  // ==================== SPLASH SCREEN ====================
  function initSplashScreen() {
    const splash = document.getElementById('splash-screen');
    const enterBtn = document.getElementById('splash-enter-btn');
    if (!splash) return;

    let dismissed = false;
    document.body.style.overflow = 'hidden';

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      splash.classList.add('is-hiding');
      document.body.style.overflow = '';
      setTimeout(() => splash.remove(), 560);
    };

    const timer = setTimeout(dismiss, 3200);

    if (enterBtn) {
      enterBtn.addEventListener('click', () => {
        clearTimeout(timer);
        dismiss();
      });
    }

    document.addEventListener('keydown', e => {
      if (!dismissed && (e.key === 'Escape' || e.key === 'Enter')) {
        clearTimeout(timer);
        dismiss();
      }
    }, { once: true });
  }

  // ==================== BOOTSTRAP ====================
  applyTheme();
  renderProfileChip();
  updateTrackerBadges();
  bindEvents();
  switchView(state.activeView || 'discover');
  initSplashScreen();
})();
