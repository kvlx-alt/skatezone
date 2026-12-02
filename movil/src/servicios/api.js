// Servicio que consulta la API REST de SkateZone (servidor Node.js + Express + PostgreSQL)

// Dirección de la API. En un celular real se cambia "localhost" por la IP del computador
// donde corre el servidor, por ejemplo: http://192.168.1.10:3000/api
export const URL_API = 'http://localhost:3000/api';

// Imágenes locales de cada categoría (la tabla producto aún no tiene fotos)
const IMAGENES = {
  Tablas: require('../../assets/productos/tabla.png'),
  Ruedas: require('../../assets/productos/ruedas.png'),
  Trucks: require('../../assets/productos/trucks.png'),
  Accesorios: require('../../assets/productos/lija.png'),
};

/**
 * Convierte un producto de la API al formato que usan las pantallas y el carrito.
 * @param {object} fila - Producto tal como lo devuelve la API (columnas de la tabla).
 * @returns {object} Producto con id, nombre, categoria, precio, stock, medida, descripcion e imagen.
 */
function adaptarProducto(fila) {
  return {
    id: fila.id_producto,
    nombre: fila.nombre,
    categoria: fila.categoria,
    marca: fila.marca,
    medida: fila.medida || '',
    precio: Number(fila.precio),
    stock: fila.stock,
    descripcion: fila.descripcion || `${fila.categoria} marca ${fila.marca}.`,
    imagen: IMAGENES[fila.categoria] || IMAGENES.Accesorios,
  };
}

// Hace la petición y lanza un error con el mensaje de la API si algo sale mal (RF11)
async function pedir(ruta) {
  const respuesta = await fetch(URL_API + ruta);
  const datos = await respuesta.json();
  if (!respuesta.ok) {
    throw new Error(datos.mensaje || 'No pudimos conectar con la tienda.');
  }
  return datos;
}

/**
 * Lista las categorías del catálogo (RF03).
 * @returns {Promise<Array<{id: number, nombre: string}>>} Categorías.
 */
export async function obtenerCategorias() {
  const filas = await pedir('/categorias');
  return filas.map((fila) => ({ id: fila.id_categoria, nombre: fila.nombre }));
}

/**
 * Lista los productos, con filtro opcional por categoría y búsqueda por texto (RF03).
 * @param {number} idCategoria - Id de la categoría o 0 para todas.
 * @param {string} texto - Parte del nombre o de la marca (puede estar vacío).
 * @returns {Promise<Array>} Productos adaptados para la app.
 */
export async function obtenerProductos(idCategoria = 0, texto = '') {
  const filas = await pedir(`/productos?categoria=${idCategoria}&buscar=${encodeURIComponent(texto)}`);
  return filas.map(adaptarProducto);
}

/**
 * Trae el detalle de un producto (RF04).
 * @param {number} idProducto - Id del producto.
 * @returns {Promise<object>} Producto adaptado para la app.
 */
export async function obtenerProducto(idProducto) {
  return adaptarProducto(await pedir(`/productos/${idProducto}`));
}
