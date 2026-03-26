/* ETIQUETA: Lógica POS para búsqueda de productos, carrito y registro de venta. */
import { products } from '../shared/data.js';

const productList = document.querySelector('#pos-products');
const cartContainer = document.querySelector('#pos-cart');
const saleMessage = document.querySelector('#sale-message');
const searchInput = document.querySelector('#pos-search');
const paymentMethod = document.querySelector('#payment-method');
const amountUsd = document.querySelector('#amount-usd');
const amountBs = document.querySelector('#amount-bs');

const state = {
  search: '',
  cart: [],
};

function formatCurrency(amount) {
  return amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

function renderProducts() {
  const filtered = products.filter((product) =>
    product.name.toLowerCase().includes(state.search.toLowerCase()),
  );

  productList.innerHTML = filtered
    .map(
      (product) => `
        <div class="table-row">
          <div>
            <strong>${product.name}</strong>
            <p class="small-text">${product.category} · ${product.stock} disponibles · venta por ${product.unit}</p>
          </div>
          <div class="inline-actions">
            <span>${formatCurrency(product.price)}</span>
            <button class="button add-product" data-product-id="${product.id}" type="button">Agregar</button>
          </div>
        </div>
      `,
    )
    .join('');
}

function renderCart() {
  if (!state.cart.length) {
    cartContainer.className = 'timeline-list empty-state';
    cartContainer.textContent = 'Selecciona productos para comenzar la venta.';
    return;
  }

  const total = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartContainer.className = 'timeline-list';
  cartContainer.innerHTML = `
    ${state.cart
      .map(
        (item) => `
          <div class="activity-row">
            <div>
              <strong>${item.name}</strong>
              <p class="small-text">${item.quantity} x ${formatCurrency(item.price)}</p>
            </div>
            <strong>${formatCurrency(item.quantity * item.price)}</strong>
          </div>
        `,
      )
      .join('')}
    <div class="activity-row">
      <strong>Total</strong>
      <strong>${formatCurrency(total)}</strong>
    </div>
  `;
}

productList.addEventListener('click', (event) => {
  const button = event.target.closest('.add-product');
  if (!button) return;

  const product = products.find((item) => item.id === Number(button.dataset.productId));
  const existing = state.cart.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ ...product, quantity: 1 });
  }

  renderCart();
});

searchInput.addEventListener('input', (event) => {
  state.search = event.target.value.trim();
  renderProducts();
});

document.querySelector('#complete-sale').addEventListener('click', () => {
  const total = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!state.cart.length) {
    saleMessage.textContent = 'Agrega al menos un producto antes de registrar la venta.';
    return;
  }

  saleMessage.textContent = `Venta registrada por ${formatCurrency(total)} con pago ${paymentMethod.value}. USD: ${amountUsd.value} | Bs: ${amountBs.value}.`;
  state.cart = [];
  renderCart();
});

renderProducts();
renderCart();
