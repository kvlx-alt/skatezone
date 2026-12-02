// Validaciones de los datos que llegan a la API (RF11 Mensajes de error)

// Letras (con tildes y ñ), números, espacios y los signos que usan los nombres de productos: . , ' " - / ( ) & +
const CARACTERES_PERMITIDOS = /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ0-9 .,'"\-/()&+]*$/;
// Límites de las columnas de la tabla producto y de la columna precio NUMERIC(10,2)
const LIMITES = { nombre: 120, marca: 60, medida: 20, descripcion: 300, busqueda: 50 };
const PRECIO_MAXIMO = 99999999;
const STOCK_MAXIMO = 100000;

/**
 * Revisa un texto obligatorio u opcional: longitud y caracteres permitidos.
 * @param {*} valor - Texto recibido.
 * @param {string} nombreCampo - Nombre del campo para el mensaje.
 * @param {{minimo: number, maximo: number}} limites - Longitud mínima (0 = opcional) y máxima.
 * @returns {string} Mensaje de error o cadena vacía si está bien.
 */
function revisarTexto(valor, nombreCampo, { minimo, maximo }) {
  if (valor === undefined || valor === null || valor === '') {
    return minimo > 0 ? `Escriba ${nombreCampo}.` : '';
  }
  if (typeof valor !== 'string') {
    return `${nombreCampo} debe ser un texto.`;
  }
  const texto = valor.trim();
  if (texto.length < minimo) {
    return `${nombreCampo} debe tener mínimo ${minimo} caracteres.`;
  }
  if (texto.length > maximo) {
    return `${nombreCampo} puede tener máximo ${maximo} caracteres.`;
  }
  if (!CARACTERES_PERMITIDOS.test(texto)) {
    return `${nombreCampo} tiene caracteres no permitidos (por ejemplo < > ; { } $ % @).`;
  }
  return '';
}

/**
 * Revisa los datos de un producto antes de guardarlo (POST y PUT).
 * @param {object} datos - Cuerpo de la petición.
 * @returns {object} Errores por campo; vacío si todo está bien.
 */
function validarProducto(datos) {
  const errores = {};
  const textos = {
    nombre: revisarTexto(datos.nombre, 'el nombre', { minimo: 3, maximo: LIMITES.nombre }),
    marca: revisarTexto(datos.marca, 'la marca', { minimo: 1, maximo: LIMITES.marca }),
    medida: revisarTexto(datos.medida, 'la medida', { minimo: 0, maximo: LIMITES.medida }),
    descripcion: revisarTexto(datos.descripcion, 'la descripción', {
      minimo: 0,
      maximo: LIMITES.descripcion,
    }),
  };
  for (const [campo, mensaje] of Object.entries(textos)) {
    if (mensaje !== '') {
      errores[campo] = mensaje.charAt(0).toUpperCase() + mensaje.slice(1);
    }
  }
  if (!Number.isInteger(datos.idCategoria) || datos.idCategoria <= 0) {
    errores.idCategoria = 'Seleccione una categoría válida (número entero mayor que 0).';
  }
  if (typeof datos.precio !== 'number' || !(datos.precio > 0) || datos.precio > PRECIO_MAXIMO) {
    errores.precio = `El precio debe ser un número entre 1 y ${PRECIO_MAXIMO}. Ej: 250000`;
  }
  if (!Number.isInteger(datos.stock) || datos.stock < 0 || datos.stock > STOCK_MAXIMO) {
    errores.stock = `El stock debe ser un número entero entre 0 y ${STOCK_MAXIMO}.`;
  }
  return errores;
}

/**
 * Revisa los filtros del catálogo que llegan en la dirección (?buscar=&categoria=).
 * @param {object} consulta - req.query.
 * @returns {{errores: object, texto: string, idCategoria: number}} Errores y valores limpios.
 */
function validarFiltros(consulta) {
  const errores = {};
  const texto = typeof consulta.buscar === 'string' ? consulta.buscar.trim() : '';
  const mensaje = revisarTexto(texto, 'la búsqueda', { minimo: 0, maximo: LIMITES.busqueda });
  if (mensaje !== '') {
    errores.buscar = mensaje.charAt(0).toUpperCase() + mensaje.slice(1);
  }
  const categoria = consulta.categoria === undefined ? '0' : String(consulta.categoria);
  if (!/^[0-9]+$/.test(categoria)) {
    errores.categoria = 'La categoría debe ser un número entero (0 = todas).';
  }
  return { errores, texto, idCategoria: Number(categoria) || 0 };
}

/**
 * Convierte el :id de la dirección en un número entero positivo.
 * @param {string} valor - Texto del parámetro.
 * @returns {number|null} El id o null si no es válido.
 */
function validarId(valor) {
  return /^[1-9][0-9]{0,8}$/.test(String(valor)) ? Number(valor) : null;
}

module.exports = { validarProducto, validarFiltros, validarId, LIMITES };
