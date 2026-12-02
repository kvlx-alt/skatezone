// Rutas de categorías
const express = require('express');
const CategoriaControlador = require('../controladores/categoriaControlador');

const router = express.Router();

router.get('/', CategoriaControlador.listar);

module.exports = router;
