// ═══════════════════════════════════════════════
// LeetCode Crash Course — App Logic
// ═══════════════════════════════════════════════

import { TOPICS, NAV_GROUPS } from './data/index.js';
import { TRANSLATIONS, NAV_GROUP_KEYS } from './data/translations.js';

const STORAGE_KEY = 'lcc-solved';
const THEME_KEY = 'lcc-theme';
const LANG_KEY = 'lcc-lang';

// ── State ──
let solved = {};
try { solved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch {}

// ── Theme ──
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const theme = saved || 'dark';
  document.documentElement.setAttribute('data-theme', theme);
  updateThemeIcon(theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(THEME_KEY, next);
  updateThemeIcon(next);
}

function updateThemeIcon(theme) {
  const btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = theme === 'dark' ? '☀' : '☾';
}

// ── Language ──
let currentLang = 'tr';

function initLanguage() {
  const saved = localStorage.getItem(LANG_KEY);
  currentLang = saved || 'tr';
  document.documentElement.lang = currentLang;
  updateLangButton();
}

function toggleLanguage() {
  currentLang = currentLang === 'tr' ? 'en' : 'tr';
  localStorage.setItem(LANG_KEY, currentLang);
  document.documentElement.lang = currentLang;
  updateLangButton();
  reRenderUI();
}

function updateLangButton() {
  const btn = document.getElementById('langToggle');
  if (btn) btn.textContent = currentLang.toUpperCase();
}

function t(path) {
  const keys = path.split('.');
  let val = TRANSLATIONS[currentLang];
  for (const key of keys) {
    val = val?.[key];
  }
  return val || path;
}

function localize(obj) {
  if (typeof obj === 'string') return obj;
  if (obj && typeof obj === 'object' && (obj.tr || obj.en)) {
    return obj[currentLang] || obj.tr || obj.en || '';
  }
  return obj;
}

function localizeGroup(group) {
  return {
    label: localize(group.label),
    methods: group.methods.map(m => ({
      ...m,
      desc: localize(m.desc)
    }))
  };
}

function localizeQuestion(q) {
  return {
    ...q,
    text: localize(q.text),
    example: localize(q.example)
  };
}

// ── Progress ──
function updateProgress() {
  const total = TOPICS.length;
  const done = Object.keys(solved).filter(k => solved[k]).length;
  const pct = total > 0 ? (done / total) * 100 : 0;

  const fill = document.getElementById('progressFill');
  const label = document.getElementById('progressLabel');
  if (fill) fill.style.width = pct + '%';
  if (label) label.textContent = `${done}/${total} ${t('ui.solved')}`;
}

// ── Escape HTML ──
function esc(str) {
  return str.replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ── Render Method Card ──
function renderMethodCard(method, topicId, idx) {
  const hasSnippet = !!method.snippet;
  const snippetId = `snippet-${topicId}-${idx}`;

  let html = `<div class="method-card${hasSnippet ? ' has-snippet' : ''}" ${hasSnippet ? `data-snippet="${snippetId}"` : ''}>`;
  html += `<div class="method-name">${esc(method.name)}</div>`;
  html += `<div class="method-desc">${method.desc}</div>`;
  if (method.complexity) {
    html += `<div class="method-complexity">${method.complexity}</div>`;
  }
  if (hasSnippet) {
    html += `<div class="method-expand-hint">click to expand</div>`;
    html += `<div class="method-snippet" id="${snippetId}"><pre>${esc(method.snippet)}</pre></div>`;
  }
  html += '</div>';
  return html;
}

// ── Render Topic ──
function renderTopic(topic) {
  const diffClass = { easy: 'diff-easy', medium: 'diff-medium', hard: 'diff-hard' }[topic.question.difficulty];
  const diffLabel = { easy: 'Easy', medium: 'Medium', hard: 'Hard' }[topic.question.difficulty];
  const isSolved = !!solved[topic.id];

  const localizedGroups = topic.groups.map(localizeGroup);
  
  let methodIdx = 0;
  const groupsHtml = localizedGroups.map(group => {
    const cardsHtml = group.methods.map(m => {
      const card = renderMethodCard(m, topic.id, methodIdx);
      methodIdx++;
      return card;
    }).join('');

    return `<div class="group-block">
      <div class="group-header">${group.label}</div>
      <div class="card-row">${cardsHtml}</div>
    </div>`;
  }).join('');

  const showSolution = t('ui.show_solution');
  const hideSolution = t('ui.hide_solution');
  const solvedBtn = t('ui.solved_btn');
  const solvedDone = t('ui.solved_done');
  
  const localizedQuestion = localizeQuestion(topic.question);

  return `
<div class="topic" id="topic-${topic.id}">
  <div class="topic-header">
    <span class="topic-title">${topic.label}</span>
    <span class="topic-tag">${localize(topic.tag)}</span>
  </div>

  <div class="topic-intro">${localize(topic.intro)}</div>

  <div class="section-label">${t('ui.methods')}</div>
  ${groupsHtml}

  <div class="section-label">${t('ui.pattern_example')}</div>
  <div class="code-block">${esc(topic.code)}</div>

  <div class="section-label">${t('ui.practice_question')}</div>
  <div class="question-card">
    <div class="question-header">
      <span class="question-title">${topic.question.title}</span>
      <span class="diff-badge ${diffClass}">${diffLabel}</span>
    </div>
    <div class="question-body">
      <div class="question-text">${localizedQuestion.text}</div>
      <div class="example-box">${localizedQuestion.example}</div>
      <div class="btn-row">
        <button class="reveal-btn" data-solution="${topic.id}">
          <span>▶</span> ${showSolution}
        </button>
        <button class="solved-btn ${isSolved ? 'checked' : ''}" id="solved-${topic.id}" data-solved="${topic.id}">
          ${isSolved ? '✓ ' + solvedDone : '○ ' + solvedBtn}
        </button>
      </div>
      <div class="solution" id="sol-${topic.id}">
        <span class="hint-tag">💡 ${t('ui.hint')}: ${topic.question.hint}</span>
        <div class="code-block">${esc(topic.question.solution)}</div>
      </div>
    </div>
  </div>
</div>`;
}

// ── Toggle Functions ──
function toggleSnippet(id) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle('visible');
}

function toggleSolution(id) {
  const sol = document.getElementById('sol-' + id);
  const btn = sol?.previousElementSibling?.querySelector('.reveal-btn');
  if (!sol) return;

  sol.classList.toggle('visible');
  if (btn) {
    const isOpen = sol.classList.contains('visible');
    btn.innerHTML = isOpen ? `<span>▼</span> ${t('ui.hide_solution')}` : `<span>▶</span> ${t('ui.show_solution')}`;
  }
}

function toggleSolved(id) {
  solved[id] = !solved[id];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(solved));

  const btn = document.getElementById('solved-' + id);
  if (btn) {
    btn.classList.toggle('checked', solved[id]);
    btn.textContent = solved[id] ? '✓ ' + t('ui.solved_done') : '○ ' + t('ui.solved_btn');
  }
  updateProgress();
}

// ── Navigation ──
function setActive(id) {
  // Update nav buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.id === id);
  });

  // Update topic panels
  document.querySelectorAll('.topic').forEach(panel => {
    panel.classList.toggle('active', panel.id === 'topic-' + id);
  });
}

// ── Keyboard Navigation ──
function initKeyboard() {
  document.addEventListener('keydown', (e) => {
    const ids = TOPICS.map(t => t.id);
    const activeBtn = document.querySelector('.nav-btn.active');
    if (!activeBtn) return;

    const currentIdx = ids.indexOf(activeBtn.dataset.id);

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (currentIdx + 1) % ids.length;
      setActive(ids[next]);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (currentIdx - 1 + ids.length) % ids.length;
      setActive(ids[prev]);
    }
  });
}

// ── Init ──
function init() {
  initTheme();
  initLanguage();

  const nav = document.getElementById('nav');
  const topics = document.getElementById('topics');

  NAV_GROUPS.forEach((group, groupIdx) => {
    const groupKey = NAV_GROUP_KEYS[groupIdx]?.key || group.label.toLowerCase().replace(/[^a-z]/g, '_');
    const sep = document.createElement('div');
    sep.className = 'nav-separator';
    sep.textContent = t('nav_groups.' + groupKey) || group.label;
    sep.dataset.navGroup = groupKey;
    nav.appendChild(sep);

    group.topics.forEach(topic => {
      const btn = document.createElement('button');
      btn.className = 'nav-btn';
      btn.dataset.id = topic.id;
      btn.innerHTML = `<span class="nav-icon">${topic.icon || ''}</span>${topic.label}`;
      btn.onclick = () => setActive(topic.id);
      nav.appendChild(btn);

      topics.innerHTML += renderTopic(topic);
    });
  });

  setActive(TOPICS[0].id);
  updateProgress();
  initKeyboard();
  updateFooter();
}

function reRenderUI() {
  const nav = document.getElementById('nav');
  const topics = document.getElementById('topics');
  
  nav.innerHTML = '';
  topics.innerHTML = '';

  NAV_GROUPS.forEach((group, groupIdx) => {
    const groupKey = NAV_GROUP_KEYS[groupIdx]?.key || group.label.toLowerCase().replace(/[^a-z]/g, '_');
    const sep = document.createElement('div');
    sep.className = 'nav-separator';
    sep.textContent = t('nav_groups.' + groupKey) || group.label;
    sep.dataset.navGroup = groupKey;
    nav.appendChild(sep);

    group.topics.forEach(topic => {
      const btn = document.createElement('button');
      btn.className = 'nav-btn';
      btn.dataset.id = topic.id;
      btn.innerHTML = `<span class="nav-icon">${topic.icon || ''}</span>${topic.label}`;
      btn.onclick = () => setActive(topic.id);
      nav.appendChild(btn);

      topics.innerHTML += renderTopic(topic);
    });
  });

  setActive(TOPICS[0].id);
  updateProgress();
  updateFooter();
}

function updateFooter() {
  const footer = document.querySelector('.footer');
  if (footer) footer.innerHTML = t('ui.footer');
}

// ── Event Delegation — tüm tıklamalar buradan yönetilir ──
document.addEventListener('click', (e) => {
  const card = e.target.closest('[data-snippet]');
  if (card) { toggleSnippet(card.dataset.snippet); return; }

  const solBtn = e.target.closest('[data-solution]');
  if (solBtn) { toggleSolution(solBtn.dataset.solution); return; }

  const solvedBtn = e.target.closest('[data-solved]');
  if (solvedBtn) { toggleSolved(solvedBtn.dataset.solved); return; }
});

// Run when DOM ready
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
  document.getElementById('langToggle')?.addEventListener('click', toggleLanguage);
  init();
});
