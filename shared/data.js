/* ETIQUETA: Datos compartidos de prueba para catálogo, inventario, reportes y personal. */
export const products = [
  {
    id: 1,
    name: 'Jamón de pierna premium',
    category: 'Charcutería',
    price: 8.5,
    unit: 'kg',
    stock: 18,
    minStock: 8,
    expiryDays: 12,
    emoji: '🥓',
    featured: true,
  },
  {
    id: 2,
    name: 'Queso gouda rebanado',
    category: 'Quesos',
    price: 11.75,
    unit: 'kg',
    stock: 9,
    minStock: 6,
    expiryDays: 6,
    emoji: '🧀',
    featured: true,
  },
  {
    id: 3,
    name: 'Mortadela especial',
    category: 'Charcutería',
    price: 6.2,
    unit: 'kg',
    stock: 5,
    minStock: 7,
    expiryDays: 4,
    emoji: '🍖',
    featured: false,
  },
  {
    id: 4,
    name: 'Pepperoni artesanal',
    category: 'Embutidos',
    price: 13.4,
    unit: 'kg',
    stock: 14,
    minStock: 5,
    expiryDays: 20,
    emoji: '🌶️',
    featured: true,
  },
  {
    id: 5,
    name: 'Yogurt griego natural',
    category: 'Refrigerados',
    price: 3.95,
    unit: 'unidad',
    stock: 24,
    minStock: 10,
    expiryDays: 9,
    emoji: '🥛',
    featured: false,
  },
  {
    id: 6,
    name: 'Combo desayuno',
    category: 'Promociones',
    price: 9.99,
    unit: 'combo',
    stock: 7,
    minStock: 4,
    expiryDays: 2,
    emoji: '🥪',
    featured: true,
  },
];

export const inventoryMovements = [
  { product: 'Jamón de pierna premium', quantity: '+8 kg', type: 'Entrada', date: '22/03 08:10', user: 'Admin' },
  { product: 'Mortadela especial', quantity: '-2 kg', type: 'Salida', date: '22/03 10:22', user: 'Caja 1' },
  { product: 'Yogurt griego natural', quantity: '-3 und', type: 'Merma', date: '22/03 11:00', user: 'Admin' },
];

export const reports = {
  salesToday: '$428.60',
  salesBs: 'Bs. 29,480',
  avgTicket: '$11.28',
  lowStockCount: 2,
  expiringCount: 3,
};

export const recentSales = [
  { employee: 'María P.', items: 4, total: '$32.40', payment: 'Mixto', time: '10:18 AM' },
  { employee: 'Luis R.', items: 2, total: '$12.95', payment: 'USD', time: '11:03 AM' },
  { employee: 'María P.', items: 6, total: '$48.20', payment: 'Pago móvil', time: '11:25 AM' },
];

export const employees = [
  { name: 'María Pérez', shift: 'Mañana', sales: '$185.30', status: 'Activa' },
  { name: 'Luis Rodríguez', shift: 'Tarde', sales: '$143.10', status: 'Activo' },
  { name: 'Ana Gómez', shift: 'Apoyo', sales: '$100.20', status: 'Descanso' },
];
