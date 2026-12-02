// Controlador: recibe la petición, valida los datos, usa el modelo y responde en JSON
const ProductoModelo = require('../modelos/productoModelo');
const { validarProducto, validarFiltros, validarId } = require('../utilidades/validaciones');

// Código de PostgreSQL cuando una llave foránea impide la operación
const CODIGO_LLAVE_FORANEA = '23503';
const MENSAJE_ID = 'El id del producto debe ser un número entero mayor que 0.';

// Responde 400 si hay errores de validación; devuelve true cuando ya respondió
function responderErrores(res, errores) {
  if (Object.keys(errores).length === 0) {
    return false;
  }
  res.status(400).json({ mensaje: 'Revisa los datos enviados.', errores });
  return true;
}

class ProductoControlador {
  // GET /api/productos?buscar=texto&categoria=1
  static async listar(req, res) {
    const { errores, texto, idCategoria } = validarFiltros(req.query);
    if (responderErrores(res, errores)) {
      return undefined;
    }
    try {
      return res.json(await ProductoModelo.listar({ texto, idCategoria }));
    } catch (error) {
      console.error('Error al listar productos:', error.message);
      return res.status(500).json({ mensaje: 'No pudimos cargar el catálogo. Intenta de nuevo.' });
    }
  }

  // GET /api/productos/:id
  static async detalle(req, res) {
    const idProducto = validarId(req.params.id);
    if (idProducto === null) {
      return res.status(400).json({ mensaje: MENSAJE_ID });
    }
    try {
      const producto = await ProductoModelo.buscarPorId(idProducto);
      if (producto === null) {
        return res.status(404).json({ mensaje: 'El producto no existe.' });
      }
      return res.json(producto);
    } catch (error) {
      console.error('Error al buscar el producto:', error.message);
      return res.status(500).json({ mensaje: 'No pudimos cargar el producto.' });
    }
  }

  // POST /api/productos
  static async crear(req, res) {
    if (responderErrores(res, validarProducto(req.body))) {
      return undefined;
    }
    try {
      const idProducto = await ProductoModelo.crear(req.body);
      return res.status(201).json({ mensaje: 'Producto creado.', idProducto });
    } catch (error) {
      return ProductoControlador.responderErrorGuardar(res, error);
    }
  }

  // PUT /api/productos/:id
  static async actualizar(req, res) {
    const idProducto = validarId(req.params.id);
    if (idProducto === null) {
      return res.status(400).json({ mensaje: MENSAJE_ID });
    }
    if (responderErrores(res, validarProducto(req.body))) {
      return undefined;
    }
    try {
      const actualizado = await ProductoModelo.actualizar(idProducto, req.body);
      if (!actualizado) {
        return res.status(404).json({ mensaje: 'El producto no existe.' });
      }
      return res.json({ mensaje: 'Producto actualizado.' });
    } catch (error) {
      return ProductoControlador.responderErrorGuardar(res, error);
    }
  }

  // DELETE /api/productos/:id
  static async eliminar(req, res) {
    const idProducto = validarId(req.params.id);
    if (idProducto === null) {
      return res.status(400).json({ mensaje: MENSAJE_ID });
    }
    try {
      const eliminado = await ProductoModelo.eliminar(idProducto);
      if (!eliminado) {
        return res.status(404).json({ mensaje: 'El producto no existe.' });
      }
      return res.json({ mensaje: 'Producto eliminado.' });
    } catch (error) {
      if (error.code === CODIGO_LLAVE_FORANEA) {
        return res
          .status(409)
          .json({ mensaje: 'No se puede eliminar: el producto ya tiene pedidos.' });
      }
      console.error('Error al eliminar el producto:', error.message);
      return res.status(500).json({ mensaje: 'No pudimos eliminar el producto.' });
    }
  }

  // Si la categoría no existe, PostgreSQL responde 23503: se avisa con un mensaje claro
  static responderErrorGuardar(res, error) {
    if (error.code === CODIGO_LLAVE_FORANEA) {
      return res.status(400).json({
        mensaje: 'Revisa los datos enviados.',
        errores: { idCategoria: 'La categoría no existe.' },
      });
    }
    console.error('Error al guardar el producto:', error.message);
    return res.status(500).json({ mensaje: 'No pudimos guardar el producto.' });
  }
}

module.exports = ProductoControlador;
