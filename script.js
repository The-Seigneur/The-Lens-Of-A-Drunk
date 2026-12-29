const grid = document.getElementById('scrollGrid');
const reader = document.getElementById('reader');
const searchInput = document.getElementById('searchInput');
const emptyState = document.getElementById('emptyState');
const countLabel = document.getElementById('countLabel');
let writings = [];
let activeFilter = 'All';
let lastFocused = null;

document.getElementById('year').textContent = new Date().getFullYear();

async function loadWritings() {
  try {
    const response = await fetch('./writings.json');
    if (!response.ok) throw new Error('Could not load writings.json');
    writings = await response.json();
    renderWritings();
  } catch (error) {
    grid.innerHTML = '<p class="empty-state">The archive could not be opened. Please check that writings.json is beside index.html.</p>';
    console.error(error);
  }
}

function renderWritings() {
  const term = searchInput.value.trim().toLowerCase();
  const visible = writings.filter(item => {
    const matchesCategory = activeFilter === 'All' || item.category === activeFilter;
    const haystack = [item.title, item.subtitle, item.category, ...(item.content || [])].join(' ').toLowerCase();
    return matchesCategory && haystack.includes(term);
  });

  grid.innerHTML = '';
  visible.forEach(item => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'scroll-card';
    card.setAttribute('aria-label', `Open ${item.title}`);
    const number = String(item.id).padStart(3, '0');
    card.innerHTML = `
      <span class="scroll-paper" aria-hidden="true"></span>
      <span class="scroll-category">${escapeHTML(item.category || 'Writing')}</span>
      <p class="scroll-number">MANUSCRIPT NO. ${number}</p>
      <div class="scroll-emblem">❦</div>
      <h3>${escapeHTML(item.title)}</h3>
      <p class="scroll-sub">${escapeHTML(item.subtitle || '')}</p>
      <span class="scroll-open">UNROLL TO READ&nbsp; ↗</span>`;
    card.addEventListener('click', () => openWriting(item));
    grid.appendChild(card);
  });

  emptyState.hidden = visible.length > 0;
  const total = visible.length;
  countLabel.textContent = `${total} MANUSCRIPT${total === 1 ? '' : 'S'} ${total === 1 ? 'CATALOGUED' : 'FOUND'}`;
}

function openWriting(item) {
  lastFocused = document.activeElement;
  document.getElementById('readerNumber').textContent = `MANUSCRIPT NO. ${String(item.id).padStart(3, '0')}`;
  document.getElementById('readerCategory').textContent = item.category || 'Writing';
  document.getElementById('readerTitle').textContent = item.title;
  document.getElementById('readerSubtitle').textContent = item.subtitle || '';
  const content = document.getElementById('readerContent');
  content.innerHTML = '';
  (item.content || []).forEach(line => {
    const p = document.createElement('p');
    p.textContent = line;
    if (line.trim().toLowerCase() === 'a few hours later') p.className = 'stage-direction';
    content.appendChild(p);
  });
  reader.classList.add('open');
  reader.setAttribute('aria-hidden', 'false');
  document.body.classList.add('locked');
  document.getElementById('closeReader').focus();
}

function closeReader() {
  reader.classList.remove('open');
  reader.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('locked');
  if (lastFocused) lastFocused.focus();
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

searchInput.addEventListener('input', renderWritings);
document.getElementById('filters').addEventListener('click', event => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll('.filter').forEach(item => item.classList.toggle('active', item === button));
  renderWritings();
});
document.getElementById('closeReader').addEventListener('click', closeReader);
reader.addEventListener('click', event => { if (event.target === reader) closeReader(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && reader.classList.contains('open')) closeReader();
});
loadWritings();
