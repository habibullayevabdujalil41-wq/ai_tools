const tools = [
  { id: 'chatgpt', name: 'ChatGPT', mark: 'G', category: 'Chat & Assistants', pricing: 'Freemium', description: 'A versatile AI assistant for writing, research, brainstorming, and everyday tasks.', url: 'https://chatgpt.com/', featured: true, color: '#78c7a6' },
  { id: 'claude', name: 'Claude', mark: 'C', category: 'Chat & Assistants', pricing: 'Freemium', description: 'Thoughtful AI for writing, analysis, coding, and working with long documents.', url: 'https://claude.ai/', featured: true, color: '#d99d76' },
  { id: 'perplexity', name: 'Perplexity', mark: 'P', category: 'Research', pricing: 'Freemium', description: 'Search the web with cited answers and helpful follow-up questions.', url: 'https://www.perplexity.ai/', featured: true, color: '#7fcfc8' },
  { id: 'midjourney', name: 'Midjourney', mark: 'M', category: 'Image Generation', pricing: 'Paid', description: 'Create expressive, high-quality images from text prompts.', url: 'https://www.midjourney.com/', featured: true, color: '#bd9cff' },
  { id: 'adobe-firefly', name: 'Adobe Firefly', mark: 'A', category: 'Image Generation', pricing: 'Freemium', description: 'Generate and edit images with creative tools from Adobe.', url: 'https://firefly.adobe.com/', color: '#ff9a6b' },
  { id: 'ideogram', name: 'Ideogram', mark: 'I', category: 'Image Generation', pricing: 'Freemium', description: 'Generate images with especially useful typography and layouts.', url: 'https://ideogram.ai/', color: '#f37eb2' },
  { id: ' leonardo', name: 'Leonardo AI', mark: 'L', category: 'Image Generation', pricing: 'Freemium', description: 'Make detailed images, assets, and visual concepts with AI.', url: 'https://leonardo.ai/', color: '#91a5ff' },
  { id: 'runway', name: 'Runway', mark: 'R', category: 'Video & Audio', pricing: 'Freemium', description: 'Create and edit video with a suite of generative AI tools.', url: 'https://runwayml.com/', featured: true, color: '#c2a3ff' },
  { id: 'suno', name: 'Suno', mark: 'S', category: 'Video & Audio', pricing: 'Freemium', description: 'Turn a musical idea or prompt into a complete song.', url: 'https://suno.com/', color: '#f69c78' },
  { id: 'elevenlabs', name: 'ElevenLabs', mark: '11', category: 'Video & Audio', pricing: 'Freemium', description: 'Generate natural-sounding speech and audio from text.', url: 'https://elevenlabs.io/', color: '#d9a1ff' },
  { id: 'descript', name: 'Descript', mark: 'D', category: 'Video & Audio', pricing: 'Freemium', description: 'Edit audio and video by editing a transcript.', url: 'https://www.descript.com/', color: '#f594ab' },
  { id: 'github-copilot', name: 'GitHub Copilot', mark: '⌘', category: 'Coding', pricing: 'Freemium', description: 'AI pair programming for code completion, chat, and development.', url: 'https://github.com/features/copilot', featured: true, color: '#9eb4ff' },
  { id: 'cursor', name: 'Cursor', mark: '↗', category: 'Coding', pricing: 'Freemium', description: 'An AI-powered code editor designed to help you build faster.', url: 'https://www.cursor.com/', color: '#a5b7ff' },
  { id: 'replit', name: 'Replit', mark: 'R', category: 'Coding', pricing: 'Freemium', description: 'Build, run, and deploy software from a collaborative workspace.', url: 'https://replit.com/', color: '#ff9b72' },
  { id: 'notion-ai', name: 'Notion AI', mark: 'N', category: 'Productivity', pricing: 'Paid', description: 'Find answers, write, and organize work inside your Notion workspace.', url: 'https://www.notion.so/product/ai', color: '#d9d4ca' },
  { id: 'gamma', name: 'Gamma', mark: 'G', category: 'Productivity', pricing: 'Freemium', description: 'Create polished presentations, documents, and web pages with AI.', url: 'https://gamma.app/', color: '#c49eff' },
  { id: 'tldv', name: 'tl;dv', mark: 'tl', category: 'Productivity', pricing: 'Freemium', description: 'Record, transcribe, and summarize online meetings.', url: 'https://tldv.io/', color: '#f49eb1' },
  { id: 'consensus', name: 'Consensus', mark: 'Co', category: 'Research', pricing: 'Freemium', description: 'Explore research papers and get evidence-based answers.', url: 'https://consensus.app/', color: '#80c6b1' },
  { id: ' scite', name: 'Scite', mark: 'Sc', category: 'Research', pricing: 'Freemium', description: 'Discover and evaluate research with smart citation context.', url: 'https://scite.ai/', color: '#85b8ed' },
  { id: 'copy-ai', name: 'Copy.ai', mark: 'C', category: 'Writing', pricing: 'Freemium', description: 'Draft marketing content and streamline go-to-market workflows.', url: 'https://www.copy.ai/', color: '#f3a277' },
  { id: 'grammarly', name: 'Grammarly', mark: 'Gr', category: 'Writing', pricing: 'Freemium', description: 'Improve clarity, tone, and correctness across your writing.', url: 'https://www.grammarly.com/', color: '#75c9a1' },
  { id: 'jasper', name: 'Jasper', mark: 'J', category: 'Writing', pricing: 'Paid', description: 'Create on-brand marketing content with AI writing tools.', url: 'https://www.jasper.ai/', color: '#d29cff' },
  { id: 'heygen', name: 'HeyGen', mark: 'H', category: 'Video & Audio', pricing: 'Freemium', description: 'Create presenter videos and translated content with AI avatars.', url: 'https://www.heygen.com/', color: '#f49aaa' },
  { id: ' lovable', name: 'Lovable', mark: '♥', category: 'Coding', pricing: 'Freemium', description: 'Turn ideas into web applications using natural language.', url: 'https://lovable.dev/', color: '#ff9ebc' }
];

const categories = [
  { name: 'Chat & Assistants', icon: '✳', description: 'Think, ask, and explore' },
  { name: 'Image Generation', icon: '✦', description: 'Make visual ideas real' },
  { name: 'Video & Audio', icon: '▷', description: 'Create sound and motion' },
  { name: 'Coding', icon: '⌘', description: 'Build with a co-pilot' },
  { name: 'Writing', icon: '✎', description: 'Find the right words' },
  { name: 'Research', icon: '⌕', description: 'Learn from better sources' },
  { name: 'Productivity', icon: '◷', description: 'Make work flow better' },
  { name: 'Design', icon: '◈', description: 'Shape what comes next' }
];

const FAVORITES_KEY = 'neural-favorites';
const RECENT_KEY = 'neural-recent';
const THEME_KEY = 'neural-theme';
const favoriteIds = new Set(readStoredArray(FAVORITES_KEY));
let activeView = 'all';
let toastTimer;

const elements = {
  featured: document.querySelector('#featured-grid'),
  categories: document.querySelector('#category-grid'),
  grid: document.querySelector('#tool-grid'),
  total: document.querySelector('#tool-total'),
  query: document.querySelector('#directory-query'),
  category: document.querySelector('#category-filter'),
  pricing: document.querySelector('#pricing-filter'),
  pills: document.querySelector('#filter-pills'),
  empty: document.querySelector('#empty-state'),
  toast: document.querySelector('#toast')
};

function readStoredArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value.filter(item => typeof item === 'string') : [];
  } catch (error) {
    console.warn(`Could not read ${key} from local storage.`, error);
    return [];
  }
}

function saveArray(key, values) {
  try {
    localStorage.setItem(key, JSON.stringify(values));
  } catch (error) {
    console.warn(`Could not save ${key} to local storage.`, error);
    showToast('Your browser could not save this preference.');
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function getTool(id) {
  return tools.find(tool => tool.id === id);
}

function renderToolCard(tool, featured) {
  const isFavorite = favoriteIds.has(tool.id);
  const category = escapeHtml(tool.category);
  const favoriteLabel = isFavorite ? 'Remove from favorites' : 'Add to favorites';
  return `<article class="tool-card${featured ? ' featured-card' : ''}">
    <div class="card-topline">
      <span class="tool-logo${featured ? ' large' : ''}" style="--logo-color:${escapeHtml(tool.color)}" aria-hidden="true">${escapeHtml(tool.mark)}</span>
      <button class="favorite-button${isFavorite ? ' is-favorite' : ''}" data-favorite="${escapeHtml(tool.id)}" aria-label="${favoriteLabel}" aria-pressed="${isFavorite}">${isFavorite ? '♥' : '♡'}</button>
    </div>
    <div class="card-title-row"><h3>${escapeHtml(tool.name)}</h3></div>
    <p>${escapeHtml(tool.description)}</p>
    <div class="card-meta"><a class="category-link" href="#directory" data-category-link="${category}">${category}</a><span class="tag price-tag">${escapeHtml(tool.pricing)}</span></div>
    <a class="tool-card-link" href="${escapeHtml(tool.url)}" target="_blank" rel="noopener noreferrer" data-open-tool="${escapeHtml(tool.id)}">Visit website <span>↗</span></a>
  </article>`;
}

function renderFeatured() {
  elements.featured.innerHTML = tools.filter(tool => tool.featured).slice(0, 3).map(tool => renderToolCard(tool, true)).join('');
}

function renderCategories() {
  elements.categories.innerHTML = categories.map(category => {
    const count = tools.filter(tool => tool.category === category.name).length;
    return `<button class="category-card" data-category-card="${escapeHtml(category.name)}">
      <span class="category-icon" aria-hidden="true">${category.icon}</span>
      <strong>${escapeHtml(category.name)}</strong>
      <small>${count} ${count === 1 ? 'tool' : 'tools'} · ${escapeHtml(category.description)}</small>
    </button>`;
  }).join('');
  elements.category.innerHTML = '<option value="all">All categories</option>' +
    categories.map(category => `<option value="${escapeHtml(category.name)}">${escapeHtml(category.name)}</option>`).join('');
}

function renderPills() {
  const options = ['all', ...categories.map(category => category.name)];
  elements.pills.innerHTML = options.map(option => {
    const label = option === 'all' ? 'All tools' : option;
    return `<button class="filter-pill${elements.category.value === option ? ' active' : ''}" data-pill="${escapeHtml(option)}">${escapeHtml(label)}</button>`;
  }).join('');
}

function normalizeSearchText(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function editDistance(left, right) {
  let previousPrevious;
  let previous = Array.from({ length: right.length + 1 }, (_, index) => index);

  for (let i = 1; i <= left.length; i++) {
    const current = [i];
    for (let j = 1; j <= right.length; j++) {
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + (left[i - 1] === right[j - 1] ? 0 : 1)
      );
      if (i > 1 && j > 1 && left[i - 1] === right[j - 2] && left[i - 2] === right[j - 1]) {
        current[j] = Math.min(current[j], previousPrevious[j - 2] + 1);
      }
    }
    previousPrevious = previous;
    previous = current;
  }

  return previous[right.length];
}

function matchesSearchWithTypo(query, tool) {
  const queryWords = normalizeSearchText(query).split(/\s+/).filter(Boolean);
  if (!queryWords.length) return false;

  const searchableWords = normalizeSearchText(`${tool.name} ${tool.category}`).split(/\s+/);
  return queryWords.every(queryWord => {
    if (queryWord.length < 4) return false;
    const maxDistance = queryWord.length >= 8 ? 2 : 1;
    return searchableWords.some(word =>
      Math.abs(word.length - queryWord.length) <= maxDistance &&
      editDistance(queryWord, word) <= maxDistance
    );
  });
}

function getFilteredTools() {
  const query = elements.query.value.trim().toLowerCase();
  return tools.filter(tool => {
    const matchesText = !query ||
      [tool.name, tool.category, tool.description, tool.pricing].some(value => value.toLowerCase().includes(query)) ||
      matchesSearchWithTypo(query, tool);
    const matchesCategory = elements.category.value === 'all' || tool.category === elements.category.value;
    const matchesPricing = elements.pricing.value === 'all' || tool.pricing === elements.pricing.value;
    const matchesView = activeView === 'all' ||
      (activeView === 'Favorites' && favoriteIds.has(tool.id)) ||
      (activeView === 'Recently viewed' && readStoredArray(RECENT_KEY).includes(tool.id));
    return matchesText && matchesCategory && matchesPricing && matchesView;
  });
}

function renderDirectory() {
  const filtered = getFilteredTools();
  elements.grid.innerHTML = filtered.map(tool => renderToolCard(tool, false)).join('');
  elements.total.textContent = `${filtered.length} ${filtered.length === 1 ? 'tool' : 'tools'}`;
  elements.empty.hidden = filtered.length > 0;
  elements.grid.hidden = filtered.length === 0;
  renderPills();
  document.querySelector('#favorite-count').textContent = favoriteIds.size;
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => elements.toast.classList.remove('visible'), 2800);
}

function setCategory(category) {
  activeView = 'all';
  elements.category.value = categories.some(item => item.name === category) ? category : 'all';
  renderDirectory();
}

function resetFilters() {
  activeView = 'all';
  elements.query.value = '';
  elements.category.value = 'all';
  elements.pricing.value = 'all';
  renderDirectory();
}

function rememberVisit(id) {
  const recent = readStoredArray(RECENT_KEY).filter(item => item !== id);
  recent.unshift(id);
  saveArray(RECENT_KEY, recent.slice(0, 8));
}

renderFeatured();
renderCategories();
renderDirectory();

if (localStorage.getItem(THEME_KEY) === 'light') document.body.classList.add('light-theme');

document.addEventListener('click', event => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const favoriteButton = target.closest('[data-favorite]');
  if (favoriteButton) {
    const id = favoriteButton.getAttribute('data-favorite');
    if (favoriteIds.has(id)) favoriteIds.delete(id);
    else favoriteIds.add(id);
    saveArray(FAVORITES_KEY, [...favoriteIds]);
    renderFeatured();
    renderDirectory();
    return;
  }

  const categoryCard = target.closest('[data-category-card]');
  const categoryLink = target.closest('[data-category-link]');
  const pill = target.closest('[data-pill]');
  if (categoryCard) {
    setCategory(categoryCard.getAttribute('data-category-card'));
    document.querySelector('#directory').scrollIntoView({ behavior: 'smooth' });
  } else if (categoryLink) {
    setCategory(categoryLink.getAttribute('data-category-link'));
  } else if (pill) {
    activeView = 'all';
    elements.category.value = pill.getAttribute('data-pill');
    renderDirectory();
  }

  const openTool = target.closest('[data-open-tool]');
  if (openTool) rememberVisit(openTool.getAttribute('data-open-tool'));
});

elements.query.addEventListener('input', renderDirectory);
elements.category.addEventListener('change', () => { activeView = 'all'; renderDirectory(); });
elements.pricing.addEventListener('change', () => { activeView = 'all'; renderDirectory(); });
document.querySelector('#reset-filters').addEventListener('click', resetFilters);
document.querySelector('#empty-reset').addEventListener('click', resetFilters);

document.querySelector('#hero-search').addEventListener('submit', event => {
  event.preventDefault();
  elements.query.value = document.querySelector('#hero-query').value;
  activeView = 'all';
  renderDirectory();
  document.querySelector('#directory').scrollIntoView({ behavior: 'smooth' });
});
document.querySelectorAll('.quick-tags button').forEach(button => {
  button.addEventListener('click', () => {
    const query = button.getAttribute('data-query');
    document.querySelector('#hero-query').value = query;
    elements.query.value = query;
    activeView = 'all';
    renderDirectory();
    document.querySelector('#directory').scrollIntoView({ behavior: 'smooth' });
  });
});
document.querySelectorAll('[data-filter-link]').forEach(link => {
  link.addEventListener('click', () => {
    activeView = link.getAttribute('data-filter-link');
    elements.query.value = '';
    elements.category.value = 'all';
    elements.pricing.value = 'all';
    renderDirectory();
    document.querySelector('.main-nav').classList.remove('open');
  });
});
document.querySelector('#theme-toggle').addEventListener('click', () => {
  const isLight = document.body.classList.toggle('light-theme');
  try {
    localStorage.setItem(THEME_KEY, isLight ? 'light' : 'dark');
  } catch (error) {
    console.warn('Could not save the selected theme.', error);
  }
});
document.querySelector('#menu-button').addEventListener('click', () => {
  const nav = document.querySelector('.main-nav');
  nav.classList.toggle('open');
  document.querySelector('#menu-button').setAttribute('aria-expanded', nav.classList.contains('open'));
});
document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    document.querySelector('#hero-query').focus();
  }
  if (event.key === 'Escape') {
    document.querySelector('.main-nav').classList.remove('open');
  }
});
document.querySelector('#newsletter-form').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#newsletter-form').hidden = true;
  const message = document.querySelector('#newsletter-success');
  message.textContent = 'Thanks! Newsletter signup needs an email service to go live.';
  message.hidden = false;
});

document.querySelector('#tool-total').setAttribute('aria-live', 'polite');
