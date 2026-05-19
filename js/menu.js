// ============ MENU PAGE LOGIC ============

let menuData = null;
let activeFilter = 'all';
let searchQuery = '';

async function initMenuPage() {
  menuData = await loadMenu();
  renderFilters();
  renderMenu();
  ensureDishModal();
  
  const search = document.getElementById('menu-search-input');
  if (search) {
    search.addEventListener('input', e => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderMenu();
    });
  }
}

function renderFilters() {
  const container = document.getElementById('menu-filters');
  if (!container || !menuData) return;
  
  const lang = currentLang;
  const allLabel = t('menu.all');
  
  container.innerHTML = `
    <button class="filter-btn ${activeFilter === 'all' ? 'active' : ''}" data-cat="all">${allLabel}</button>
    ${menuData.categories.map(cat => `
      <button class="filter-btn ${activeFilter === cat.id ? 'active' : ''}" data-cat="${cat.id}">
        ${cat['name_' + lang]}
      </button>
    `).join('')}
  `;
  
  container.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.cat;
      renderFilters();
      renderMenu();
    });
  });
}

function renderMenu() {
  const grid = document.getElementById('menu-grid');
  if (!grid || !menuData) return;
  
  const lang = currentLang;
  let items = menuData.items;
  
  if (activeFilter !== 'all') {
    items = items.filter(i => i.category === activeFilter);
  }
  
  if (searchQuery) {
    items = items.filter(i =>
      i['name_' + lang].toLowerCase().includes(searchQuery) ||
      i['description_' + lang].toLowerCase().includes(searchQuery)
    );
  }
  
  if (items.length === 0) {
    grid.innerHTML = `
      <div class="menu-empty">
        <h3>${t('menu.empty.title')}</h3>
        <p>${t('menu.empty.text')}</p>
      </div>
    `;
    return;
  }
  
  grid.innerHTML = items.map(item => `
    <article class="menu-card" data-id="${item.id}">
      <div class="menu-card-img">
        <img src="${item.image}" alt="${item['name_' + lang]}"
             onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80'">
        ${item.popular ? `<span class="menu-card-badge">${t('menu.popular')}</span>` : ''}
      </div>
      <div class="menu-card-body">
        <h3>${item['name_' + lang]}</h3>
        <p>${item['description_' + lang]}</p>
        <div class="menu-card-footer">
          <span class="price">${item.price} с</span>
          <button class="btn-add" data-id="${item.id}" aria-label="Add">+</button>
        </div>
      </div>
    </article>
  `).join('');
  
  // Card click → open modal (but not on + button)
  grid.querySelectorAll('.menu-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.btn-add')) return;
      const id = parseInt(card.dataset.id);
      openDishModal(id);
    });
  });
  
  // + button click → add to cart (and stop propagation)
  grid.querySelectorAll('.btn-add').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      addToCart(id);
    });
  });
}

// ============ DISH MODAL ============

function ensureDishModal() {
  if (document.getElementById('dish-modal')) return;
  const modal = document.createElement('div');
  modal.id = 'dish-modal';
  modal.className = 'dish-modal';
  modal.innerHTML = `
    <div class="dish-modal-content">
      <button class="dish-modal-close" aria-label="Close">×</button>
      <div class="dish-modal-img"><img id="dish-modal-img" alt=""></div>
      <div class="dish-modal-body">
        <div class="dish-modal-category" id="dish-modal-category"></div>
        <h2 id="dish-modal-name"></h2>
        <p class="dish-modal-desc" id="dish-modal-desc"></p>
        <div class="dish-modal-price-row">
          <span class="dish-modal-price" id="dish-modal-price"></span>
          <span class="dish-modal-badge" id="dish-modal-badge" style="display:none;"></span>
        </div>
        <button class="btn-submit" id="dish-modal-add">${t('delivery.submit')}</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  
  // Close handlers
  modal.querySelector('.dish-modal-close').addEventListener('click', closeDishModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeDishModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) closeDishModal();
  });
}

function openDishModal(itemId) {
  const item = menuData.items.find(i => i.id === itemId);
  if (!item) return;
  const lang = currentLang;
  const category = menuData.categories.find(c => c.id === item.category);
  
  document.getElementById('dish-modal-img').src = item.image;
  document.getElementById('dish-modal-img').onerror = function() {
    this.src = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80';
  };
  document.getElementById('dish-modal-img').alt = item['name_' + lang];
  document.getElementById('dish-modal-category').textContent = category ? category['name_' + lang] : '';
  document.getElementById('dish-modal-name').textContent = item['name_' + lang];
  document.getElementById('dish-modal-desc').textContent = item['description_' + lang];
  document.getElementById('dish-modal-price').textContent = item.price + ' с';
  
  const badge = document.getElementById('dish-modal-badge');
  if (item.popular) {
    badge.textContent = '★ ' + t('menu.popular');
    badge.style.display = 'inline-block';
  } else {
    badge.style.display = 'none';
  }
  
  const addBtn = document.getElementById('dish-modal-add');
  addBtn.textContent = t('dish.add');
  addBtn.onclick = () => {
    addToCart(item.id);
    closeDishModal();
  };
  
  document.getElementById('dish-modal').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeDishModal() {
  document.getElementById('dish-modal').classList.remove('show');
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', initMenuPage);
