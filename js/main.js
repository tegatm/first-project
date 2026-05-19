// ============ NAKIRI — Common JavaScript (Dark theme + Dish Modal) ============

// ===== Translations =====
const translations = {
  ru: {
    'nav.home': 'Главная',
    'nav.menu': 'Меню',
    'nav.delivery': 'Доставка',
    'nav.contacts': 'Контакты',
    'nav.about': 'О нас',

    'hero.eyebrow': 'Городское кафе с 2018 года',
    'hero.title.1': 'Ваше уютное',
    'hero.title.em': 'место',
    'hero.title.2': 'в сердце города',
    'hero.text': 'Свежий кофе, авторские лимонады и блюда, приготовленные с любовью. Загляните к нам или закажите доставку — мы готовим только из качественных продуктов.',
    'hero.btn.menu': 'Смотреть меню',
    'hero.btn.book': 'Забронировать',
    'hero.badge.title': 'Открыты сегодня',
    'hero.badge.sub': '08:00 — 23:00',

    'features.title': 'Почему выбирают нас',
    'features.subtitle': 'Три простые причины, почему гости возвращаются снова и снова',
    'feat1.title': 'Свежая обжарка',
    'feat1.text': 'Кофейные зёрна обжариваем каждую неделю, чтобы вы получали самый яркий вкус',
    'feat2.title': 'Своя кухня',
    'feat2.text': 'Готовим всё с нуля каждый день — выпечка, десерты, салаты',
    'feat3.title': 'Быстрая доставка',
    'feat3.text': 'Доставка по городу за 30–60 минут или быстрее',

    'popular.title': 'Популярное',
    'popular.subtitle': 'Любимые позиции наших гостей',
    'popular.btn': 'Все меню',

    'about.eyebrow': 'О нашем кафе',
    'about.title': 'История, которая началась с любви к кофе',
    'about.text1': 'Nakiri открылся в 2018 году как небольшое кафе на тихой улице. Сегодня мы — это место встречи друзей, утренних завтраков и тёплых разговоров.',
    'about.text2': 'Мы верим, что хороший день начинается с правильного кофе. Поэтому всё, что мы готовим — от эспрессо до выпечки — делается с особым вниманием к деталям.',
    'about.stat1': 'лет работы',
    'about.stat2': 'позиций в меню',
    'about.stat3': 'довольных гостей',
    'about.btn': 'Узнать больше',

    'cta.title': 'Готовы попробовать?',
    'cta.text': 'Закажите доставку прямо сейчас или забронируйте столик. Мы будем рады видеть вас в гостях.',
    'cta.btn': 'Заказать доставку',

    'menu.hero.title': 'Наше меню',
    'menu.hero.text': 'От утреннего эспрессо до вечернего десерта — каждое блюдо в нашем меню готовится с заботой и из качественных продуктов',
    'menu.search': 'Поиск по меню...',
    'menu.all': 'Всё',
    'menu.empty.title': 'Ничего не найдено',
    'menu.empty.text': 'Попробуйте изменить параметры поиска',
    'menu.popular': 'Хит',

    'delivery.hero.title': 'Оформление доставки',
    'delivery.hero.text': 'Заполните данные ниже, и мы доставим ваш заказ в течение 30–60 минут',
    'delivery.cart.title': 'Ваш заказ',
    'delivery.cart.empty.title': 'Корзина пуста',
    'delivery.cart.empty.text': 'Добавьте блюда из меню, чтобы оформить заказ',
    'delivery.cart.empty.btn': 'Перейти в меню',
    'delivery.checkout.title': 'Данные доставки',
    'delivery.form.name': 'Имя',
    'delivery.form.phone': 'Телефон',
    'delivery.form.address': 'Адрес доставки',
    'delivery.form.comment': 'Комментарий к заказу',
    'delivery.form.payment': 'Способ оплаты',
    'delivery.pay.card': '💳 Карта',
    'delivery.pay.cash': '💵 Наличные',
    'delivery.summary.subtotal': 'Сумма заказа',
    'delivery.summary.delivery': 'Доставка',
    'delivery.summary.total': 'Итого',
    'delivery.submit': 'Оформить заказ',
    'delivery.info1.title': 'Быстрая доставка',
    'delivery.info1.text': 'Доставляем за 30–60 минут по всему городу',
    'delivery.info2.title': 'Бесплатно от 1500с',
    'delivery.info2.text': 'Бесплатная доставка при заказе от 1500 сомов',
    'delivery.info3.title': 'Безопасная упаковка',
    'delivery.info3.text': 'Все блюда упаковываются с заботой',
    'delivery.success.title': 'Заказ оформлен!',
    'delivery.success.text': 'Спасибо за заказ. Мы свяжемся с вами в ближайшее время для подтверждения.',
    'delivery.success.btn': 'Отлично',

    'contacts.hero.title': 'Связь с нами',
    'contacts.hero.text': 'Забронируйте стол, задайте вопрос или просто загляните в гости — мы всегда рады встрече',
    'contacts.info.eyebrow': 'Контакты',
    'contacts.info.title': 'Свяжитесь с нами',
    'contacts.address': 'Адрес',
    'contacts.phone': 'Телефон',
    'contacts.email': 'Почта',
    'contacts.hours': 'Часы работы',
    'contacts.hours.value': 'Ежедневно 08:00 — 23:00',
    'booking.eyebrow': 'Бронирование',
    'booking.title': 'Забронировать стол',
    'booking.name': 'Ваше имя',
    'booking.phone': 'Телефон',
    'booking.date': 'Дата',
    'booking.time': 'Время',
    'booking.guests': 'Количество гостей',
    'booking.comment': 'Особые пожелания',
    'booking.submit': 'Забронировать',
    'booking.success': 'Бронь принята! Мы перезвоним для подтверждения.',
    'hours.title': 'Часы работы',
    'hours.subtitle': 'Мы открыты для вас 7 дней в неделю',
    'days.mon': 'Пн', 'days.tue': 'Вт', 'days.wed': 'Ср',
    'days.thu': 'Чт', 'days.fri': 'Пт', 'days.sat': 'Сб', 'days.sun': 'Вс',
    'map.title': 'Мы находимся',
    'map.address': 'ул. Эркиндик, 35, Бишкек',

    'about.page.title': 'О нашем кафе',
    'about.page.text': 'Уютное место в сердце города, где утренний эспрессо превращается в вечерние разговоры',
    'story.eyebrow': 'Наша история',
    'story.title': 'Шесть лет тёплых встреч',
    'story.text1': '<strong>Всё началось</strong> в 2018 году, когда мы открыли маленькое кафе с тремя столиками и одной кофемашиной. Идея была простой — создать место, куда хочется возвращаться.',
    'story.text2': 'Сегодня Nakiri — это просторное городское кафе с собственной пекарней, авторскими рецептами и командой людей, влюблённых в своё дело. Мы по-прежнему обжариваем кофе сами и встречаем каждого гостя по имени.',
    'story.text3': 'Наша миссия — превратить обычный день в маленький праздник. Чашка хорошего кофе, свежий круассан, дружелюбная улыбка — мелочи, из которых складывается настроение.',
    'values.title': 'Наши ценности',
    'values.subtitle': 'Три принципа, которыми мы руководствуемся каждый день',
    'val1.title': 'Качество',
    'val1.text': 'Только лучшие ингредиенты от проверенных поставщиков. Никаких компромиссов',
    'val2.title': 'Забота',
    'val2.text': 'Каждый гость для нас важен. Мы стремимся сделать ваш визит особенным',
    'val3.title': 'Атмосфера',
    'val3.text': 'Уютный интерьер, приятная музыка и место, где хочется остаться подольше',
    'team.title': 'Наша команда',
    'team.subtitle': 'Люди, которые делают Nakiri особенным',
    'team.role.chef': 'Шеф-повар',
    'team.role.barista': 'Главный бариста',
    'team.role.baker': 'Кондитер',
    'team.role.manager': 'Управляющая',
    'timeline.title': 'Наш путь',
    'timeline.subtitle': 'Ключевые события за шесть лет работы',

    'footer.about': 'Городское кафе с тёплой атмосферой, авторскими напитками и свежей выпечкой каждый день.',
    'footer.nav': 'Навигация',
    'footer.contacts': 'Контакты',
    'footer.follow': 'Соц. сети',
    'footer.rights': '© 2024 Nakiri Cafe. Все права защищены.',
    'footer.policy': 'Политика конфиденциальности',

    'cart.added': 'Добавлено в корзину',
    'cart.removed': 'Удалено из корзины',

    'dish.add': 'Добавить в корзину',
    'dish.price': 'Цена',
    'dish.category': 'Категория'
  },
  en: {
    'nav.home': 'Home',
    'nav.menu': 'Menu',
    'nav.delivery': 'Delivery',
    'nav.contacts': 'Contacts',
    'nav.about': 'About',

    'hero.eyebrow': 'City cafe since 2018',
    'hero.title.1': 'Your cozy',
    'hero.title.em': 'place',
    'hero.title.2': 'in the heart of the city',
    'hero.text': 'Fresh coffee, signature lemonades and dishes made with love. Visit us or order delivery — we only use quality ingredients.',
    'hero.btn.menu': 'See menu',
    'hero.btn.book': 'Book a table',
    'hero.badge.title': 'Open today',
    'hero.badge.sub': '08:00 — 23:00',

    'features.title': 'Why guests choose us',
    'features.subtitle': 'Three simple reasons our guests keep coming back',
    'feat1.title': 'Fresh roast',
    'feat1.text': 'We roast our coffee beans weekly for the brightest flavor',
    'feat2.title': 'Own kitchen',
    'feat2.text': 'We cook everything from scratch daily — pastry, desserts, salads',
    'feat3.title': 'Quick delivery',
    'feat3.text': 'City-wide delivery in 30–60 minutes or faster',

    'popular.title': 'Most loved',
    'popular.subtitle': 'Favorite picks from our guests',
    'popular.btn': 'See full menu',

    'about.eyebrow': 'About our cafe',
    'about.title': 'A story that began with a love for coffee',
    'about.text1': 'Nakiri opened in 2018 as a small cafe on a quiet street. Today we are a meeting place for friends, morning breakfasts and warm conversations.',
    'about.text2': 'We believe a good day starts with great coffee. That\'s why everything we make — from espresso to pastry — is crafted with attention to detail.',
    'about.stat1': 'years',
    'about.stat2': 'menu items',
    'about.stat3': 'happy guests',
    'about.btn': 'Read more',

    'cta.title': 'Ready to try?',
    'cta.text': 'Order delivery now or book a table. We\'ll be glad to see you.',
    'cta.btn': 'Order delivery',

    'menu.hero.title': 'Our menu',
    'menu.hero.text': 'From morning espresso to evening dessert — every dish is made with care and quality ingredients',
    'menu.search': 'Search menu...',
    'menu.all': 'All',
    'menu.empty.title': 'Nothing found',
    'menu.empty.text': 'Try adjusting your search',
    'menu.popular': 'Top',

    'delivery.hero.title': 'Delivery checkout',
    'delivery.hero.text': 'Fill out the form below and we\'ll deliver your order in 30–60 minutes',
    'delivery.cart.title': 'Your order',
    'delivery.cart.empty.title': 'Cart is empty',
    'delivery.cart.empty.text': 'Add items from the menu to place an order',
    'delivery.cart.empty.btn': 'Go to menu',
    'delivery.checkout.title': 'Delivery details',
    'delivery.form.name': 'Name',
    'delivery.form.phone': 'Phone',
    'delivery.form.address': 'Delivery address',
    'delivery.form.comment': 'Order comment',
    'delivery.form.payment': 'Payment method',
    'delivery.pay.card': '💳 Card',
    'delivery.pay.cash': '💵 Cash',
    'delivery.summary.subtotal': 'Subtotal',
    'delivery.summary.delivery': 'Delivery',
    'delivery.summary.total': 'Total',
    'delivery.submit': 'Place order',
    'delivery.info1.title': 'Fast delivery',
    'delivery.info1.text': 'We deliver in 30–60 minutes citywide',
    'delivery.info2.title': 'Free over 1500с',
    'delivery.info2.text': 'Free delivery for orders over 1500 som',
    'delivery.info3.title': 'Safe packaging',
    'delivery.info3.text': 'All items are packed with care',
    'delivery.success.title': 'Order placed!',
    'delivery.success.text': 'Thank you for your order. We\'ll contact you shortly to confirm.',
    'delivery.success.btn': 'Great',

    'contacts.hero.title': 'Get in touch',
    'contacts.hero.text': 'Book a table, ask a question or just stop by — we\'re always happy to meet',
    'contacts.info.eyebrow': 'Contacts',
    'contacts.info.title': 'Reach out to us',
    'contacts.address': 'Address',
    'contacts.phone': 'Phone',
    'contacts.email': 'Email',
    'contacts.hours': 'Hours',
    'contacts.hours.value': 'Daily 08:00 — 23:00',
    'booking.eyebrow': 'Reservation',
    'booking.title': 'Book a table',
    'booking.name': 'Your name',
    'booking.phone': 'Phone',
    'booking.date': 'Date',
    'booking.time': 'Time',
    'booking.guests': 'Number of guests',
    'booking.comment': 'Special requests',
    'booking.submit': 'Book now',
    'booking.success': 'Booking received! We\'ll call you to confirm.',
    'hours.title': 'Opening hours',
    'hours.subtitle': 'We\'re open 7 days a week',
    'days.mon': 'Mon', 'days.tue': 'Tue', 'days.wed': 'Wed',
    'days.thu': 'Thu', 'days.fri': 'Fri', 'days.sat': 'Sat', 'days.sun': 'Sun',
    'map.title': 'Find us at',
    'map.address': '35 Erkindik Blvd, Bishkek',

    'about.page.title': 'About our cafe',
    'about.page.text': 'A cozy place in the heart of the city, where morning espresso turns into evening conversations',
    'story.eyebrow': 'Our story',
    'story.title': 'Six years of warm meetings',
    'story.text1': '<strong>It all started</strong> in 2018 when we opened a small cafe with three tables and one coffee machine. The idea was simple — create a place worth coming back to.',
    'story.text2': 'Today Nakiri is a spacious city cafe with its own bakery, signature recipes and a team of people in love with what they do. We still roast coffee ourselves and still greet every guest by name.',
    'story.text3': 'Our mission is to turn an ordinary day into a small celebration. A cup of good coffee, a fresh croissant, a friendly smile — small things that make the mood.',
    'values.title': 'Our values',
    'values.subtitle': 'Three principles we follow every day',
    'val1.title': 'Quality',
    'val1.text': 'Only the best ingredients from trusted suppliers. No compromises',
    'val2.title': 'Care',
    'val2.text': 'Every guest matters. We strive to make your visit special',
    'val3.title': 'Atmosphere',
    'val3.text': 'Cozy interior, nice music and a place you want to stay longer in',
    'team.title': 'Our team',
    'team.subtitle': 'People who make Nakiri special',
    'team.role.chef': 'Head Chef',
    'team.role.barista': 'Head Barista',
    'team.role.baker': 'Pastry Chef',
    'team.role.manager': 'Manager',
    'timeline.title': 'Our journey',
    'timeline.subtitle': 'Key moments from six years of work',

    'footer.about': 'A city cafe with warm atmosphere, signature drinks and fresh pastry every day.',
    'footer.nav': 'Navigation',
    'footer.contacts': 'Contacts',
    'footer.follow': 'Follow us',
    'footer.rights': '© 2024 Nakiri Cafe. All rights reserved.',
    'footer.policy': 'Privacy Policy',

    'cart.added': 'Added to cart',
    'cart.removed': 'Removed from cart',

    'dish.add': 'Add to cart',
    'dish.price': 'Price',
    'dish.category': 'Category'
  }
};

// ===== State =====
let currentLang = localStorage.getItem('nakiri_lang') || 'ru';
let cart = JSON.parse(localStorage.getItem('nakiri_cart') || '[]');
let menuDataCache = null;

// ===== Translation =====
function t(key) {
  return translations[currentLang][key] || key;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.innerHTML = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });
  document.documentElement.lang = currentLang;
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('nakiri_lang', lang);
  applyTranslations();
  if (typeof renderMenu === 'function') renderMenu();
  if (typeof renderCart === 'function') renderCart();
  if (typeof renderPopular === 'function') renderPopular();
}

// ===== Cart =====
function saveCart() {
  localStorage.setItem('nakiri_cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

function addToCart(itemId, ev) {
  if (ev) ev.stopPropagation();
  const existing = cart.find(i => i.id === itemId);
  if (existing) existing.qty++;
  else cart.push({ id: itemId, qty: 1 });
  saveCart();
  showToast(t('cart.added'));
}

function removeFromCart(itemId) {
  cart = cart.filter(i => i.id !== itemId);
  saveCart();
  if (typeof renderCart === 'function') renderCart();
  showToast(t('cart.removed'));
}

function changeQty(itemId, delta) {
  const item = cart.find(i => i.id === itemId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(itemId); return; }
  saveCart();
  if (typeof renderCart === 'function') renderCart();
}

// ===== Toast =====
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove('show'), 2400);
}

// ===== Load menu =====
async function loadMenu() {
  if (menuDataCache) return menuDataCache;
  try {
    const res = await fetch('data/menu.json');
    menuDataCache = await res.json();
    return menuDataCache;
  } catch (err) {
    console.error('Failed to load menu', err);
    return { categories: [], items: [] };
  }
}

// ===== DISH MODAL — open on click =====
async function openDish(itemId) {
  const data = await loadMenu();
  const item = data.items.find(i => i.id === itemId);
  if (!item) return;

  const lang = currentLang;
  const category = data.categories.find(c => c.id === item.category);
  const categoryName = category ? category['name_' + lang] : '';

  // Build modal once
  let overlay = document.getElementById('dish-modal-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'dish-modal-overlay';
    overlay.className = 'dish-modal-overlay';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeDish();
    });
  }

  overlay.innerHTML = `
    <div class="dish-modal" onclick="event.stopPropagation()">
      <div class="dish-modal-img">
        ${item.popular ? `<span class="dish-modal-badge">${t('menu.popular')}</span>` : ''}
        <button class="dish-modal-close" onclick="closeDish()">×</button>
        <img src="${item.image}" alt="${item['name_' + lang]}"
             onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80'">
      </div>
      <div class="dish-modal-body">
        <div class="dish-modal-category">${categoryName}</div>
        <h2 class="dish-modal-title">${item['name_' + lang]}</h2>
        <p class="dish-modal-desc">${item['description_' + lang]}</p>
        <div class="dish-modal-footer">
          <div class="dish-modal-price">${item.price} с</div>
          <button class="dish-modal-add" onclick="addToCart(${item.id}); closeDish();">
            ${t('dish.add')}
          </button>
        </div>
      </div>
    </div>
  `;
  overlay.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeDish() {
  const overlay = document.getElementById('dish-modal-overlay');
  if (overlay) overlay.classList.remove('show');
  document.body.style.overflow = '';
}

// Close modal on ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDish();
});

// ===== Init =====
function initCommon() {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => menu.classList.toggle('open'));
  }

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });

  document.querySelectorAll('.cart-btn').forEach(btn => {
    btn.addEventListener('click', () => { window.location.href = 'delivery.html'; });
  });

  applyTranslations();
  updateCartCount();
}

document.addEventListener('DOMContentLoaded', initCommon);
