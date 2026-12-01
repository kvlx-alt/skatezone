// Controlador: recibe la petición, usa el modelo y responde en JSON
const ProductoModelo = require('../modelos/productoModelo');

class ProductoControlador {
  // GET /api/productos?categoria=1
  static async listar(req, res) {
    try {
      const idCategoria = Number(req.query.categoria);
      const productos = await ProductoModelo.listarPorCategoria(idCategoria);
      res.json(productos);
    } catch (error) {
      console.error('Error al listar productos:', error.message);
      res.status(500).json({ mensaje: 'No pudimos cargar el catálogo. Intenta de nuevo.' });
    }
  }

  // GET /api/productos/:id
  static async detalle(req, res) {
    try {
      const producto = await ProductoModelo.buscarPorId(Number(req.params.id));
      if (producto === null) {
        return res.status(404).json({ mensaje: 'El producto no existe.' });
      }
      return res.json(producto);
    } catch (error) {
      console.error('Error al buscar el producto:', error.message);
      return res.status(500).json({ mensaje: 'No pudimos cargar el producto.' });
    }
  }
}

module.exports = ProductoControlador;
