// Conexión a PostgreSQL 15. Los datos se leen del archivo .env
const { Pool } = require('pg');

const db = new Pool({
  host: process.env.BD_HOST,
  database: process.env.BD_NOMBRE,
  user: process.env.BD_USUARIO,
  password: process.env.BD_CLAVE,
});

module.exports = db;
