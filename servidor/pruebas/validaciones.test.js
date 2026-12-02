// Pruebas automáticas de las validaciones de la API (se ejecutan con: npm test)
const { test } = require('node:test');
const assert = require('node:assert');
const { validarProducto, validarFiltros, validarId } = require('../utilidades/validaciones');

// Producto correcto que se usa como base en las pruebas
const PRODUCTO = {
  idCategoria: 4,
  nombre: 'Rodamientos Bones Reds',
  marca: 'Bones',
  medida: '608',
  precio: 95000,
  stock: 15,
};

test('un producto con datos correctos no tiene errores', () => {
  assert.deepStrictEqual(validarProducto(PRODUCTO), {});
});

test('acepta nombres con comillas, puntos y tildes (Tabla Element 8.0" Edición)', () => {
  assert.deepStrictEqual(
    validarProducto({ ...PRODUCTO, nombre: 'Tabla Element 8.0" Edición' }),
    {}
  );
});

test('textos: nombre vacío, nombre corto y marca vacía', () => {
  assert.ok(validarProducto({ ...PRODUCTO, nombre: '' }).nombre);
  assert.ok(validarProducto({ ...PRODUCTO, nombre: 'Ro' }).nombre);
  assert.ok(validarProducto({ ...PRODUCTO, marca: '   ' }).marca);
});

test('longitudes: nombre de 121 caracteres y medida de 21', () => {
  assert.ok(validarProducto({ ...PRODUCTO, nombre: 'a'.repeat(121) }).nombre);
  assert.deepStrictEqual(validarProducto({ ...PRODUCTO, nombre: 'a'.repeat(120) }), {});
  assert.ok(validarProducto({ ...PRODUCTO, medida: '1'.repeat(21) }).medida);
});

test('caracteres especiales no permitidos: <script>, punto y coma y arroba', () => {
  assert.ok(validarProducto({ ...PRODUCTO, nombre: '<script>alert(1)</script>' }).nombre);
  assert.ok(validarProducto({ ...PRODUCTO, nombre: 'Tabla; DROP TABLE producto' }).nombre);
  assert.ok(validarProducto({ ...PRODUCTO, marca: 'Bones@' }).marca);
});

test('números: precio en texto, negativo, cero y demasiado alto', () => {
  assert.ok(validarProducto({ ...PRODUCTO, precio: '95000' }).precio);
  assert.ok(validarProducto({ ...PRODUCTO, precio: -1 }).precio);
  assert.ok(validarProducto({ ...PRODUCTO, precio: 0 }).precio);
  assert.ok(validarProducto({ ...PRODUCTO, precio: 100000000 }).precio);
});

test('números: stock decimal, negativo y categoría no entera', () => {
  assert.ok(validarProducto({ ...PRODUCTO, stock: 1.5 }).stock);
  assert.ok(validarProducto({ ...PRODUCTO, stock: -3 }).stock);
  assert.ok(validarProducto({ ...PRODUCTO, idCategoria: 'abc' }).idCategoria);
});

test('filtros del catálogo: categoría con letras y búsqueda muy larga', () => {
  assert.ok(validarFiltros({ categoria: 'abc' }).errores.categoria);
  assert.ok(validarFiltros({ buscar: 'x'.repeat(51) }).errores.buscar);
  assert.deepStrictEqual(validarFiltros({ buscar: ' spit ', categoria: '2' }), {
    errores: {},
    texto: 'spit',
    idCategoria: 2,
  });
});

test('id del producto: solo enteros mayores que 0', () => {
  assert.strictEqual(validarId('3'), 3);
  assert.strictEqual(validarId('0'), null);
  assert.strictEqual(validarId('-1'), null);
  assert.strictEqual(validarId('abc'), null);
  assert.strictEqual(validarId('2.5'), null);
});
