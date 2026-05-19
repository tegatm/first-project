// ============ HOME PAGE LOGIC ============

let menuData = null;

async function renderPopular() {
  if (!menuData) menuData = await loadMenu();
  const container = document.getElementById('popular-grid');
  if (!container) return;
  
  const popular = menuData.items.filter(i => i.popular).slice(0, 4);
  const lang = currentLang;
  
  container.innerHTML = popular.map(item => `
    <article class="popular-card" data-id="${item.id}">
      <div class="popular-img">
        <img src="${item.image}" alt="${item['name_' + lang]}" 
             onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80'">
      </div>
      <div class="popular-body">
        <h3>${item['name_' + lang]}</h3>
        <p>${item['description_' + lang]}</p>
        <div class="popular-footer">
          <span class="price">${item.price} с</span>
          <button class="btn-add" data-id="${item.id}" aria-label="Add">+</button>
        </div>
      </div>
    </article>
  `).join('');
  
  // Card click → modal
  container.querySelectorAll('.popular-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.btn-add')) return;
      const id = parseInt(card.dataset.id);
      openDishModalHome(id);
    });
  });
  
  // + button → add to cart
  container.querySelectorAll('.btn-add').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      addToCart(id);
    });
  });
  
  ensureDishModalHome();
}

// Modal logic (kept self-contained since home doesn't load menu.js)
function ensureDishModalHome() {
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
        <button class="btn-submit" id="dish-modal-add">${t('dish.add')}</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  modal.querySelector('.dish-modal-close').addEventListener('click', closeDishModalHome);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeDishModalHome(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) closeDishModalHome();
  });
}

function openDishModalHome(itemId) {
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
    closeDishModalHome();
  };
  
  document.getElementById('dish-modal').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeDishModalHome() {
  const m = document.getElementById('dish-modal');
  if (m) m.classList.remove('show');
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(renderPopular, 100);
});
