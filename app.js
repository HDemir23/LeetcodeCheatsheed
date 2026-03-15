// ═══════════════════════════════════════════════
// LeetCode Crash Course — App Logic
// ═══════════════════════════════════════════════

import { TOPICS, NAV_GROUPS } from './data/index.js';

const STORAGE_KEY = 'lcc-solved';
const THEME_KEY = 'lcc-theme';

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

// ── Progress ──
function updateProgress() {
  const total = TOPICS.length;
  const done = Object.keys(solved).filter(k => solved[k]).length;
  const pct = total > 0 ? (done / total) * 100 : 0;

  const fill = document.getElementById('progressFill');
  const label = document.getElementById('progressLabel');
  if (fill) fill.style.width = pct + '%';
  if (label) label.textContent = `${done}/${total} solved`;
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

  let methodIdx = 0;
  const groupsHtml = topic.groups.map(group => {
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

  return `
<div class="topic" id="topic-${topic.id}">
  <div class="topic-header">
    <span class="topic-title">${topic.label}</span>
    <span class="topic-tag">${topic.tag}</span>
  </div>

  <div class="topic-intro">${topic.intro}</div>

  <div class="section-label">metodlar</div>
  ${groupsHtml}

  <div class="section-label">pattern örneği</div>
  <div class="code-block">${esc(topic.code)}</div>

  <div class="section-label">pratik soru</div>
  <div class="question-card">
    <div class="question-header">
      <span class="question-title">${topic.question.title}</span>
      <span class="diff-badge ${diffClass}">${diffLabel}</span>
    </div>
    <div class="question-body">
      <div class="question-text">${topic.question.text}</div>
      <div class="example-box">${topic.question.example}</div>
      <div class="btn-row">
        <button class="reveal-btn" data-solution="${topic.id}">
          <span>▶</span> çözümü göster
        </button>
        <button class="solved-btn ${isSolved ? 'checked' : ''}" id="solved-${topic.id}" data-solved="${topic.id}">
          ${isSolved ? '✓ çözüldü' : '○ çözdüm'}
        </button>
      </div>
      <div class="solution" id="sol-${topic.id}">
        <span class="hint-tag">💡 hint: ${topic.question.hint}</span>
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
    btn.innerHTML = isOpen ? '<span>▼</span> çözümü gizle' : '<span>▶</span> çözümü göster';
  }
}

function toggleSolved(id) {
  solved[id] = !solved[id];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(solved));

  const btn = document.getElementById('solved-' + id);
  if (btn) {
    btn.classList.toggle('checked', solved[id]);
    btn.textContent = solved[id] ? '✓ çözüldü' : '○ çözdüm';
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

  const nav = document.getElementById('nav');
  const topics = document.getElementById('topics');

  NAV_GROUPS.forEach(group => {
    // Group separator in nav
    const sep = document.createElement('div');
    sep.className = 'nav-separator';
    sep.textContent = group.label;
    nav.appendChild(sep);

    group.topics.forEach(topic => {
      // Create nav button
      const btn = document.createElement('button');
      btn.className = 'nav-btn';
      btn.dataset.id = topic.id;
      btn.innerHTML = `<span class="nav-icon">${topic.icon || ''}</span>${topic.label}`;
      btn.onclick = () => setActive(topic.id);
      nav.appendChild(btn);

      // Render topic content
      topics.innerHTML += renderTopic(topic);
    });
  });

  // Set first topic active
  setActive(TOPICS[0].id);
  updateProgress();
  initKeyboard();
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
  init();
});
