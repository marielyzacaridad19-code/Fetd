/* ETIQUETA: Lógica de reportes (tarjetas KPI y ventas por empleado). */
import { employees, reports } from '../shared/data.js';

const reportCards = document.querySelector('#report-cards');
const employeeList = document.querySelector('#employee-list');

const cards = [
  { title: 'Ventas por día', value: reports.salesToday, note: 'Incluye operaciones en caja y delivery' },
  { title: 'Ventas USD vs Bs', value: `${reports.salesToday} / ${reports.salesBs}`, note: 'Comparación de monedas' },
  { title: 'Stock bajo', value: `${reports.lowStockCount} productos`, note: 'Requieren reposición' },
  { title: 'Por vencer', value: `${reports.expiringCount} productos`, note: 'Lotes críticos a revisar' },
];

reportCards.innerHTML = cards
  .map(
    (card) => `
      <article class="stat-card">
        <span class="label">${card.title}</span>
        <strong>${card.value}</strong>
        <p class="small-text">${card.note}</p>
      </article>
    `,
  )
  .join('');

employeeList.innerHTML = employees
  .map(
    (employee) => `
      <div class="table-row">
        <div>
          <strong>${employee.name}</strong>
          <p class="small-text">Turno ${employee.shift}</p>
        </div>
        <div>
          <strong>${employee.sales}</strong>
          <p class="small-text">${employee.status}</p>
        </div>
      </div>
    `,
  )
  .join('');
