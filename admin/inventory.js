/* ETIQUETA: Lógica de inventario (estado de stock y listado de movimientos). */
import { inventoryMovements, products } from '../shared/data.js';

const productContainer = document.querySelector('#inventory-products');
const movementContainer = document.querySelector('#inventory-movements');

productContainer.innerHTML = products
  .map(
    (product) => `
      <div class="table-row">
        <div>
          <strong>${product.name}</strong>
          <p class="small-text">Mínimo ${product.minStock} · Unidad: ${product.unit}</p>
        </div>
        <div>
          <span class="status ${product.stock <= product.minStock ? 'warning' : 'success'}">
            ${product.stock <= product.minStock ? 'Bajo' : 'Disponible'}
          </span>
          <p class="small-text">${product.stock} en stock</p>
        </div>
      </div>
    `,
  )
  .join('');

movementContainer.innerHTML = inventoryMovements
  .map(
    (movement) => `
      <div class="activity-row">
        <div>
          <strong>${movement.product}</strong>
          <p class="small-text">${movement.date} · ${movement.user}</p>
        </div>
        <div>
          <strong>${movement.quantity}</strong>
          <p class="small-text">${movement.type}</p>
        </div>
      </div>
    `,
  )
  .join('');
