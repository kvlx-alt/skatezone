// Funciones del carrito de compras (RF05)
const ENVIO = 15000;

/**
 * Calcula el subtotal, el envío y el total de los productos del carrito.
 * @param {Array<{precio: number, cantidad: number}>} items - Productos del carrito.
 * @returns {{subtotal: number, envio: number, total: number}} Valores de la compra.
 */
function calcularTotales(items) {
  const subtotal = items.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
  const envio = subtotal > 0 ? ENVIO : 0;
  return { subtotal, envio, total: subtotal + envio };
}

/**
 * Da formato de pesos colombianos: 250000 -> "$250.000".
 * @param {number} valor - Valor en pesos.
 * @returns {string} Valor con formato.
 */
function formatearPrecio(valor) {
  return '$' + valor.toLocaleString('es-CO');
}

module.exports = { ENVIO, calcularTotales, formatearPrecio };
