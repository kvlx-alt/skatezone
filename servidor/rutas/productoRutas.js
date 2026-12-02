// Rutas de productos: une cada dirección y método HTTP con su método del controlador
const express = require('express');
const ProductoControlador = require('../controladores/productoControlador');

const router = express.Router();

router.get('/', ProductoControlador.listar);
router.get('/:id', ProductoControlador.detalle);
router.post('/', ProductoControlador.crear);
router.put('/:id', ProductoControlador.actualizar);
router.delete('/:id', ProductoControlador.eliminar);

module.exports = router;
