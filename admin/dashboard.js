/* ETIQUETA: Lógica del dashboard admin (KPIs, ventas recientes y alertas). */
import { products, recentSales, reports } from '../shared/data.js';

const statsContainer = document.querySelector('#admin-stats');
const recentSalesContainer = document.querySelector('#recent-sales');
const alertsList = document.querySelector('#alerts-list');

const statItems = [
  { label: 'Ventas del día', value: reports.salesToday, note: 'Actualizado con tasa BCV actual' },
  { label: 'Ventas en bolívares', value: reports.salesBs, note: 'Separación USD vs Bs' },
  { label: 'Ticket promedio', value: reports.avgTicket, note: 'Basado en ventas registradas' },
  { label: 'Alertas activas', value: `${reports.lowStockCount + reports.expiringCount}`, note: 'Stock y vencimientos' },
];

const alerts = products
  .filter((product) => product.stock <= product.minStock || product.expiryDays <= 7)
  .map((product) => ({
    title: product.name,
    note:
      product.stock <= product.minStock
        ? `Stock bajo: quedan ${product.stock} ${product.unit}`
        : `Vence en ${product.expiryDays} días`,
    status: product.stock <= product.minStock ? 'warning' : 'danger',
  }));

statsContainer.innerHTML = statItems
  .map(
    (item) => `
      <article class="stat-card">
        <span class="label">${item.label}</span>
        <strong>${item.value}</strong>
        <p class="small-text">${item.note}</p>
      </article>
    `,
  )
  .join('');

recentSalesContainer.innerHTML = recentSales
  .map(
    (sale) => `
      <div class="table-row">
        <div>
          <strong>${sale.employee}</strong>
          <p class="small-text">${sale.items} productos · ${sale.payment}</p>
        </div>
        <div>
          <strong>${sale.total}</strong>
          <p class="small-text">${sale.time}</p>
        </div>
      </div>
    `,
  )
  .join('');

alertsList.innerHTML = alerts
  .map(
    (alert) => `
      <div class="activity-row">
        <div>
          <strong>${alert.title}</strong>
          <p class="small-text">${alert.note}</p>
        </div>
        <span class="status ${alert.status}">${alert.status === 'warning' ? 'Stock' : 'Vencimiento'}</span>
      </div>
    `,
  )
  .join('');
