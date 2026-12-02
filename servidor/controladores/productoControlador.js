// Controlador: recibe la petición, valida los datos, usa el modelo y responde en JSON
const ProductoModelo = require('../modelos/productoModelo');

// Código de PostgreSQL cuando una llave foránea impide la operación
const CODIGO_LLAVE_FORANEA = '23503';

/**
 * Revisa los datos de un producto y devuelve los errores encontrados (RF11).
 * @param {object} datos - Datos recibidos en el cuerpo de la petición.
 * @returns {object} Errores por campo; vacío si todo está bien.
 */
function validarProducto(datos) {
  const errores = {};
  if (!Number.isInteger(datos.idCategoria) || datos.idCategoria <= 0) {
    errores.idCategoria = 'Seleccione una categoría válida.';
  }
  if (typeof datos.nombre !== 'string' || datos.nombre.trim().length < 3) {
    errores.nombre = 'Escriba el nombre del producto (mínimo 3 letras).';
  }
  if (typeof datos.marca !== 'string' || datos.marca.trim() === '') {
    errores.marca = 'Escriba la marca.';
  }
  if (typeof datos.precio !== 'number' || datos.precio <= 0) {
    errores.precio = 'El precio debe ser un número mayor que 0. Ej: 250000';
  }
  if (!Number.isInteger(datos.stock) || datos.stock < 0) {
    errores.stock = 'El stock debe ser un número entero de 0 o más.';
  }
  return errores;
}

class ProductoControlador {
  // GET /api/productos?buscar=texto&categoria=1
  static async listar(req, res) {
    try {
      const texto = (req.query.buscar || '').trim();
      const idCategoria = Number(req.query.categoria) || 0;
      const productos = await ProductoModelo.listar({ texto, idCategoria });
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

  // POST /api/productos
  static async crear(req, res) {
    const errores = validarProducto(req.body);
    if (Object.keys(errores).length > 0) {
      return res.status(400).json({ mensaje: 'Revisa los datos del producto.', errores });
    }
    try {
      const idProducto = await ProductoModelo.crear(req.body);
      return res.status(201).json({ mensaje: 'Producto creado.', idProducto });
    } catch (error) {
      console.error('Error al crear el producto:', error.message);
      return res.status(500).json({ mensaje: 'No pudimos guardar el producto.' });
    }
  }

  // PUT /api/productos/:id
  static async actualizar(req, res) {
    const errores = validarProducto(req.body);
    if (Object.keys(errores).length > 0) {
      return res.status(400).json({ mensaje: 'Revisa los datos del producto.', errores });
    }
    try {
      const actualizado = await ProductoModelo.actualizar(Number(req.params.id), req.body);
      if (!actualizado) {
        return res.status(404).json({ mensaje: 'El producto no existe.' });
      }
      return res.json({ mensaje: 'Producto actualizado.' });
    } catch (error) {
      console.error('Error al actualizar el producto:', error.message);
      return res.status(500).json({ mensaje: 'No pudimos actualizar el producto.' });
    }
  }

  // DELETE /api/productos/:id
  static async eliminar(req, res) {
    try {
      const eliminado = await ProductoModelo.eliminar(Number(req.params.id));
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
}

module.exports = ProductoControlador;
