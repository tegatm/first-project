// ============ DELIVERY PAGE LOGIC ============

let menuData = null;
let selectedPayment = 'card';
const DELIVERY_COST = 200;
const FREE_DELIVERY_THRESHOLD = 1500;

async function initDeliveryPage() {
  menuData = await loadMenu();
  renderCart();
  initForm();
  initPayment();
}

function renderCart() {
  const container = document.getElementById('cart-items');
  if (!container || !menuData) return;
  
  const lang = currentLang;
  
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">☕</div>
        <h3>${t('delivery.cart.empty.title')}</h3>
        <p>${t('delivery.cart.empty.text')}</p>
        <a href="menu.html" class="btn btn-primary">${t('delivery.cart.empty.btn')}</a>
      </div>
    `;
    updateSummary();
    return;
  }
  
  container.innerHTML = cart.map(cartItem => {
    const item = menuData.items.find(i => i.id === cartItem.id);
    if (!item) return '';
    return `
      <div class="cart-item">
        <div class="cart-item-img">
          <img src="${item.image}" alt="${item['name_' + lang]}"
               onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&q=80'">
        </div>
        <div class="cart-item-info">
          <h4>${item['name_' + lang]}</h4>
          <div class="price">${item.price} с</div>
        </div>
        <div class="qty-control">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-value">${cartItem.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${item.id})" aria-label="Remove">×</button>
      </div>
    `;
  }).join('');
  
  updateSummary();
}

function calcSubtotal() {
  if (!menuData) return 0;
  return cart.reduce((sum, ci) => {
    const item = menuData.items.find(i => i.id === ci.id);
    return sum + (item ? item.price * ci.qty : 0);
  }, 0);
}

function updateSummary() {
  const subtotal = calcSubtotal();
  const delivery = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : DELIVERY_COST;
  const total = subtotal + delivery;
  
  const subEl = document.getElementById('summary-subtotal');
  const delEl = document.getElementById('summary-delivery');
  const totEl = document.getElementById('summary-total');
  const submitBtn = document.getElementById('submit-order');
  
  if (subEl) subEl.textContent = subtotal + ' с';
  if (delEl) delEl.textContent = delivery === 0 ? '0 с' : delivery + ' с';
  if (totEl) totEl.textContent = total + ' с';
  if (submitBtn) submitBtn.disabled = cart.length === 0;
}

function initPayment() {
  document.querySelectorAll('.payment-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      selectedPayment = opt.dataset.method;
    });
  });
}

function initForm() {
  const form = document.getElementById('checkout-form');
  if (!form) return;
  
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (cart.length === 0) return;
    
    const formData = new FormData(form);
    const order = {
      id: 'NK-' + Date.now().toString().slice(-6),
      date: new Date().toISOString(),
      customer: {
        name: formData.get('name'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        comment: formData.get('comment') || ''
      },
      payment: selectedPayment,
      items: cart.map(ci => {
        const item = menuData.items.find(i => i.id === ci.id);
        return {
          id: item.id,
          name: item.name_ru,
          price: item.price,
          qty: ci.qty
        };
      }),
      subtotal: calcSubtotal(),
      delivery: calcSubtotal() >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_COST,
      total: calcSubtotal() + (calcSubtotal() >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_COST),
      status: 'new'
    };
    
    // Save to localStorage (shared with admin panel)
    const orders = JSON.parse(localStorage.getItem('nakiri_orders') || '[]');
    orders.push(order);
    localStorage.setItem('nakiri_orders', JSON.stringify(orders));
    
    // Show success
    document.getElementById('order-number').textContent = order.id;
    document.getElementById('success-modal').classList.add('show');
    
    // Clear cart
    cart = [];
    saveCart();
    renderCart();
    form.reset();
  });
}

function closeModal() {
  document.getElementById('success-modal').classList.remove('show');
  window.location.href = 'index.html';
}

document.addEventListener('DOMContentLoaded', initDeliveryPage);
