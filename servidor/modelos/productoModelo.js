// Modelo: consultas a la tabla producto (PostgreSQL 15)
const db = require('../config/db');

// Columnas que se devuelven siempre, con el nombre de la categoría
const COLUMNAS =
  'SELECT p.id_producto, p.id_categoria, c.nombre AS categoria, p.nombre, p.descripcion, ' +
  'p.marca, p.medida, p.precio, p.stock FROM producto p ' +
  'JOIN categoria c ON c.id_categoria = p.id_categoria';

class ProductoModelo {
  /**
   * Lista los productos activos, con búsqueda por nombre o marca y filtro por categoría (RF03).
   * @param {{texto: string, idCategoria: number}} filtro - Texto a buscar y categoría (0 = todas).
   * @returns {Promise<Array>} Productos encontrados.
   */
  static async listar({ texto = '', idCategoria = 0 }) {
    const consulta =
      COLUMNAS +
      ' WHERE p.activo = TRUE AND (p.nombre ILIKE $1 OR p.marca ILIKE $1)' +
      ' AND ($2 = 0 OR p.id_categoria = $2) ORDER BY p.id_producto';
    const resultado = await db.query(consulta, [`%${texto}%`, idCategoria]);
    return resultado.rows;
  }

  /**
   * Busca un producto por su id (RF04).
   * @param {number} idProducto - Id del producto.
   * @returns {Promise<object|null>} El producto o null si no existe.
   */
  static async buscarPorId(idProducto) {
    const resultado = await db.query(COLUMNAS + ' WHERE p.id_producto = $1', [idProducto]);
    return resultado.rows[0] || null;
  }

  /**
   * Crea un producto nuevo (RF09).
   * @param {object} datos - idCategoria, nombre, descripcion, marca, medida, precio y stock.
   * @returns {Promise<number>} Id del producto creado.
   */
  static async crear(datos) {
    const consulta =
      'INSERT INTO producto (id_categoria, nombre, descripcion, marca, medida, precio, stock) ' +
      'VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id_producto';
    const resultado = await db.query(consulta, ProductoModelo.valores(datos));
    return resultado.rows[0].id_producto;
  }

  /**
   * Actualiza los datos de un producto (RF09).
   * @param {number} idProducto - Id del producto.
   * @param {object} datos - Datos nuevos del producto.
   * @returns {Promise<boolean>} true si el producto existía y se actualizó.
   */
  static async actualizar(idProducto, datos) {
    const consulta =
      'UPDATE producto SET id_categoria = $1, nombre = $2, descripcion = $3, marca = $4, ' +
      'medida = $5, precio = $6, stock = $7 WHERE id_producto = $8';
    const resultado = await db.query(consulta, [...ProductoModelo.valores(datos), idProducto]);
    return resultado.rowCount === 1;
  }

  /**
   * Elimina un producto (RF09). Falla con el código 23503 si el producto tiene pedidos.
   * @param {number} idProducto - Id del producto.
   * @returns {Promise<boolean>} true si se eliminó.
   */
  static async eliminar(idProducto) {
    const resultado = await db.query('DELETE FROM producto WHERE id_producto = $1', [idProducto]);
    return resultado.rowCount === 1;
  }

  // Ordena los datos en el mismo orden de las columnas del INSERT y del UPDATE
  static valores(datos) {
    return [
      datos.idCategoria,
      datos.nombre,
      datos.descripcion || null,
      datos.marca,
      datos.medida || null,
      datos.precio,
      datos.stock,
    ];
  }
}

module.exports = ProductoModelo;
