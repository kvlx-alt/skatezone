// Modelo: consultas a la tabla categoria
const db = require('../config/db');

class CategoriaModelo {
  /**
   * Lista todas las categorías para los filtros del catálogo (RF03).
   * @returns {Promise<Array>} Categorías ordenadas por id.
   */
  static async listar() {
    const resultado = await db.query(
      'SELECT id_categoria, nombre FROM categoria ORDER BY id_categoria'
    );
    return resultado.rows;
  }
}

module.exports = CategoriaModelo;
