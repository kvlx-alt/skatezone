// Modelo: consultas a la tabla producto (PostgreSQL 15)
const db = require('../config/db');

class ProductoModelo {
  /**
   * Lista los productos activos de una categoría (RF03).
   * @param {number} idCategoria - Id de la categoría.
   * @returns {Promise<Array>} Productos encontrados.
   */
  static async listarPorCategoria(idCategoria) {
    const consulta =
      'SELECT id_producto, nombre, medida, precio, stock FROM producto ' +
      'WHERE id_categoria = $1 AND activo = TRUE ORDER BY nombre';
    const resultado = await db.query(consulta, [idCategoria]);
    return resultado.rows;
  }

  /**
   * Busca un producto por su id (RF04).
   * @param {number} idProducto - Id del producto.
   * @returns {Promise<object|null>} El producto o null si no existe.
   */
  static async buscarPorId(idProducto) {
    const consulta = 'SELECT * FROM producto WHERE id_producto = $1';
    const resultado = await db.query(consulta, [idProducto]);
    return resultado.rows[0] || null;
  }
}

module.exports = ProductoModelo;
