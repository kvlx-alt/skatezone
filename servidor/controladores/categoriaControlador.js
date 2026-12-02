// Controlador de las categorías del catálogo
const CategoriaModelo = require('../modelos/categoriaModelo');

class CategoriaControlador {
  // GET /api/categorias
  static async listar(req, res) {
    try {
      res.json(await CategoriaModelo.listar());
    } catch (error) {
      console.error('Error al listar categorías:', error.message);
      res.status(500).json({ mensaje: 'No pudimos cargar las categorías.' });
    }
  }
}

module.exports = CategoriaControlador;
