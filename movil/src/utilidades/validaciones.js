// Validaciones de los datos que escribe el usuario en la app (RF11 Mensajes de error)

const LETRAS = /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ ]+$/;
const TEXTO_BUSQUEDA = /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ0-9 .\-"]+$/;
const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EDAD_MINIMA = 14; // regla de la especificación: el cliente debe ser mayor de 14 años

/**
 * Revisa el texto del buscador del catálogo: máximo 30 caracteres y sin símbolos raros.
 * @param {string} texto - Texto escrito por el usuario.
 * @returns {string} Mensaje de error o cadena vacía si está bien.
 */
export function validarBusqueda(texto) {
  const limpio = texto.trim();
  if (limpio === '') return '';
  if (limpio.length < 2) return 'Escribe al menos 2 letras para buscar.';
  if (limpio.length > 30) return 'La búsqueda puede tener máximo 30 caracteres.';
  if (!TEXTO_BUSQUEDA.test(limpio)) return 'Usa solo letras, números y espacios (sin símbolos como < > $ @).';
  return '';
}

/**
 * Revisa nombres o apellidos: solo letras y espacios, de 2 a 50 caracteres.
 * @param {string} texto - Nombre escrito por el usuario.
 * @returns {string} Mensaje de error o cadena vacía.
 */
export function validarNombre(texto) {
  const limpio = texto.trim();
  if (limpio.length < 2) return 'Escribe mínimo 2 letras.';
  if (limpio.length > 50) return 'Máximo 50 caracteres.';
  if (!LETRAS.test(limpio)) return 'Usa solo letras y espacios (sin números ni símbolos).';
  return '';
}

/**
 * Revisa el formato de un correo electrónico.
 * @param {string} texto - Correo escrito por el usuario.
 * @returns {string} Mensaje de error o cadena vacía.
 */
export function validarCorreo(texto) {
  if (texto.trim().length > 100) return 'El correo puede tener máximo 100 caracteres.';
  return CORREO.test(texto.trim()) ? '' : 'Escribe un correo válido. Ej: usuario@correo.com';
}

/**
 * Revisa la fecha de nacimiento: formato DD/MM/AAAA, fecha real, no futura y edad mínima de 14 años.
 * @param {string} texto - Fecha escrita por el usuario.
 * @param {Date} hoy - Fecha actual (se puede cambiar para probar).
 * @returns {string} Mensaje de error o cadena vacía.
 */
export function validarFecha(texto, hoy = new Date()) {
  const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(texto.trim());
  if (!partes) return 'Usa el formato DD/MM/AAAA. Ej: 15/04/2001';
  const [dia, mes, anio] = [Number(partes[1]), Number(partes[2]), Number(partes[3])];
  const fecha = new Date(anio, mes - 1, dia);
  // Si el día o el mes no existen (31/02), JavaScript cambia la fecha: así se detecta
  if (fecha.getFullYear() !== anio || fecha.getMonth() !== mes - 1 || fecha.getDate() !== dia) {
    return 'Esa fecha no existe. Revisa el día y el mes.';
  }
  if (fecha > hoy) return 'La fecha de nacimiento no puede ser en el futuro.';
  let edad = hoy.getFullYear() - anio;
  const cumpleEsteAnio = new Date(hoy.getFullYear(), mes - 1, dia);
  if (hoy < cumpleEsteAnio) edad -= 1;
  if (edad < EDAD_MINIMA) return `Debes ser mayor de ${EDAD_MINIMA} años para crear una cuenta.`;
  if (edad > 100) return 'Revisa el año de nacimiento.';
  return '';
}
