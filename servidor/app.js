// Aplicación Express: middlewares, rutas de la API y respuesta para rutas que no existen
const express = require('express');
const cors = require('cors');
const productoRutas = require('./rutas/productoRutas');
const categoriaRutas = require('./rutas/categoriaRutas');

const app = express();

app.use(cors()); // permite que la app móvil y la web consulten la API
app.use(express.json()); // lee el cuerpo de las peticiones en formato JSON

app.get('/api', (req, res) => {
  res.json({ nombre: 'API SkateZone', version: '0.4.0' });
});
app.use('/api/productos', productoRutas);
app.use('/api/categorias', categoriaRutas);

// Cualquier otra dirección responde 404 con un mensaje claro (RF11)
app.use((req, res) => {
  res.status(404).json({ mensaje: 'La dirección solicitada no existe.' });
});

module.exports = app;
