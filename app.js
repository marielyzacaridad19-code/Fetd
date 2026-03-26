/* ETIQUETA: Lógica del catálogo cliente (filtros, búsqueda, carrito y envío por WhatsApp). */
import { products } from './shared/data.js';

const productGrid = document.querySelector('#product-grid');
const categoryFilters = document.querySelector('#category-filters');
const searchInput = document.querySelector('#search-input');
const cartItems = document.querySelector('#cart-items');
const cartCount = document.querySelector('#cart-count');
const cartTotal = document.querySelector('#cart-total');
const sendOrderButton = document.querySelector('#send-order');

const state = {
  filter: 'Todos',
  search: '',
  cart: [],
};

const categories = ['Todos', ...new Set(products.map((product) => product.category))];

function formatCurrency(amount) {
  return amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

function getFilteredProducts() {
  return products.filter((product) => {
    const matchFilter = state.filter === 'Todos' || product.category === state.filter;
    const matchSearch = product.name.toLowerCase().includes(state.search.toLowerCase());
    return matchFilter && matchSearch;
  });
}

function renderFilters() {
  categoryFilters.innerHTML = categories
    .map(
      (category) => `
        <button class="chip ${category === state.filter ? 'active' : ''}" data-category="${category}">
          ${category}
        </button>
      `,
    )
    .join('');
}

function renderProducts() {
  const filtered = getFilteredProducts();

  productGrid.innerHTML = filtered.length
    ? filtered
        .map(
          (product) => `
            <article class="product-card">
              <div class="product-media">${product.emoji}</div>
              <div class="product-body">
                <p class="label">${product.category}</p>
                <h3>${product.name}</h3>
                <p class="small-text">Venta por ${product.unit}. Stock disponible: ${product.stock}</p>
                <div class="product-meta">
                  <strong>${formatCurrency(product.price)}</strong>
                  <span>${product.unit}</span>
                </div>
                <button class="button button-block add-to-cart" data-product-id="${product.id}">
                  Agregar al carrito
                </button>
              </div>
            </article>
          `,
        )
        .join('')
    : '<div class="panel-card empty-state">No encontramos productos con ese criterio.</div>';
}

function addToCart(productId) {
  const product = products.find((item) => item.id === Number(productId));
  const existing = state.cart.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ ...product, quantity: 1 });
  }

  renderCart();
}

function renderCart() {
  if (!state.cart.length) {
    cartItems.className = 'cart-items empty-state';
    cartItems.textContent = 'Agrega productos para preparar tu pedido.';
    cartCount.textContent = '0 items';
    cartTotal.textContent = '$0.00';
    return;
  }

  cartItems.className = 'cart-items';
  cartItems.innerHTML = state.cart
    .map(
      (item) => `
        <div class="cart-row">
          <div>
            <strong>${item.name}</strong>
            <p class="small-text">${item.quantity} x ${formatCurrency(item.price)}</p>
          </div>
          <strong>${formatCurrency(item.quantity * item.price)}</strong>
        </div>
      `,
    )
    .join('');

  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = state.cart.reduce((sum, item) => sum + item.quantity * item.price, 0);

  cartCount.textContent = `${totalItems} item${totalItems === 1 ? '' : 's'}`;
  cartTotal.textContent = formatCurrency(totalAmount);
}

function sendWhatsAppOrder() {
  if (!state.cart.length) {
    window.alert('Agrega al menos un producto antes de enviar tu pedido.');
    return;
  }

  const message = state.cart
    .map((item) => `- ${item.name}: ${item.quantity} x ${formatCurrency(item.price)}`)
    .join('%0A');
  const totalAmount = state.cart.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const url = `https://wa.me/584120000000?text=Hola%20Frescos%20Caracas,%20quiero%20hacer%20este%20pedido:%0A${message}%0A%0ATotal:%20${encodeURIComponent(
    formatCurrency(totalAmount),
  )}`;

  window.open(url, '_blank', 'noopener');
}

categoryFilters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  state.filter = button.dataset.category;
  renderFilters();
  renderProducts();
});

productGrid.addEventListener('click', (event) => {
  const button = event.target.closest('.add-to-cart');
  if (!button) return;
  addToCart(button.dataset.productId);
});

searchInput.addEventListener('input', (event) => {
  state.search = event.target.value.trim();
  renderProducts();
});

sendOrderButton.addEventListener('click', sendWhatsAppOrder);

renderFilters();
renderProducts();
renderCart();
