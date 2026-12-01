// =========================================================
// SkateZone - Datos de ejemplo
// Son los mismos datos de la base de datos y de la app móvil.
// Más adelante llegarán desde el servidor Node.js + Express.
// =========================================================

const ENVIO = 15000;

const productos = [
    { id: 1, nombre: 'Tabla Element 8.0"', categoria: "Tablas", precio: 250000, stock: 12, medida: '8.0"',
      imagen: "tabla.svg", descripcion: "Tabla de 7 capas de arce canadiense, concavidad media, ideal para street y park." },
    { id: 2, nombre: "Ruedas Spitfire 52 mm", categoria: "Ruedas", precio: 180000, stock: 20, medida: "52 mm",
      imagen: "ruedas.svg", descripcion: "Ruedas de uretano 99A, rápidas y resistentes para skatepark." },
    { id: 3, nombre: "Trucks Independent", categoria: "Trucks", precio: 320000, stock: 8, medida: "139 mm",
      imagen: "trucks.svg", descripcion: "Trucks de aluminio Stage 11, giro estable y gran durabilidad." },
    { id: 4, nombre: "Lija Mob Grip", categoria: "Lijas", precio: 35000, stock: 30, medida: '9" x 33"',
      imagen: "lija.svg", descripcion: "Lija negra de agarre fuerte para cualquier tabla." },
    { id: 5, nombre: 'Tabla Santa Cruz 8.0"', categoria: "Tablas", precio: 280000, stock: 6, medida: '8.0"',
      imagen: "tabla.svg", descripcion: "Tabla de arce con gráfico clásico, buena para principiantes." },
    { id: 6, nombre: 'Tabla Baker 8.0"', categoria: "Tablas", precio: 230000, stock: 4, medida: '8.0"',
      imagen: "tabla.svg", descripcion: "Tabla liviana con concavidad suave para trucos de calle." },
    { id: 7, nombre: 'Tabla Element Pro 8.0"', categoria: "Tablas", precio: 300000, stock: 0, medida: '8.0"',
      imagen: "tabla.svg", descripcion: "Tabla profesional reforzada con fibra. Pronto llegarán más unidades." }
];

const pedidos = [
    { id: "SZ-1045", fecha: "08/11/2026", total: 445000, estado: "Enviado", avance: 66 },
    { id: "SZ-0988", fecha: "15/09/2026", total: 320000, estado: "Entregado", avance: 100, producto: "Trucks Independent 139 mm" },
    { id: "SZ-0921", fecha: "28/08/2026", total: 35000, estado: "Entregado", avance: 100, producto: "Lija Mob Grip" }
];
