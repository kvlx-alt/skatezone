// Rutas de productos: une cada dirección con su método del controlador
const express = require('express');
const ProductoControlador = require('../controladores/productoControlador');

const router = express.Router();

router.get('/', ProductoControlador.listar);
router.get('/:id', ProductoControlador.detalle);

module.exports = router;
