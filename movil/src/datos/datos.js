// Datos de ejemplo (los mismos de la base de datos y de los mockups del proyecto).
// Más adelante estos datos llegarán desde el servidor Node.js + Express.

export const productos = [
  { id: 1, nombre: 'Tabla Element 8.0"', categoria: 'Tablas', precio: 250000, stock: 12, medida: '8.0"',
    descripcion: 'Tabla de 7 capas de arce canadiense, concavidad media, ideal para street y park.',
    imagen: require('../../assets/productos/tabla.png') },
  { id: 2, nombre: 'Ruedas Spitfire 52 mm', categoria: 'Ruedas', precio: 180000, stock: 20, medida: '52 mm',
    descripcion: 'Ruedas de uretano 99A, rápidas y resistentes para skatepark.',
    imagen: require('../../assets/productos/ruedas.png') },
  { id: 3, nombre: 'Trucks Independent', categoria: 'Trucks', precio: 320000, stock: 8, medida: '139 mm',
    descripcion: 'Trucks de aluminio Stage 11, giro estable y gran durabilidad.',
    imagen: require('../../assets/productos/trucks.png') },
  { id: 4, nombre: 'Lija Mob Grip', categoria: 'Lijas', precio: 35000, stock: 30, medida: '9" x 33"',
    descripcion: 'Lija negra de agarre fuerte para cualquier tabla.',
    imagen: require('../../assets/productos/lija.png') },
];

// Tablas que se muestran en el catálogo (mockup M02)
export const tablas = [
  { id: 1, nombre: 'Element 8.0"', precio: 250000, agotado: false },
  { id: 5, nombre: 'Santa Cruz 8.0"', precio: 280000, agotado: false },
  { id: 6, nombre: 'Baker 8.0"', precio: 230000, agotado: false },
  { id: 7, nombre: 'Element Pro 8.0"', precio: 300000, agotado: true },
];

export const pedidos = [
  { id: 'SZ-1045', fecha: '08/11/2026', total: 445000, estado: 'Enviado', avance: 0.66 },
  { id: 'SZ-0988', fecha: '15/09/2026', total: 320000, estado: 'Entregado', avance: 1, producto: 'Trucks Independent 139' },
  { id: 'SZ-0921', fecha: '28/08/2026', total: 35000, estado: 'Entregado', avance: 1 },
];

export const ENVIO = 15000;
