// Conexión a PostgreSQL 15 con un grupo de conexiones (Pool). Los datos se leen del archivo .env
const { Pool, types } = require('pg');

// Los precios (NUMERIC) llegan como texto; se convierten a número para usarlos en la app
const TIPO_NUMERIC = 1700;
types.setTypeParser(TIPO_NUMERIC, (valor) => parseFloat(valor));

const db = new Pool({
  host: process.env.BD_HOST,
  port: Number(process.env.BD_PUERTO) || 5432,
  database: process.env.BD_NOMBRE,
  user: process.env.BD_USUARIO,
  password: process.env.BD_CLAVE,
});

module.exports = db;
