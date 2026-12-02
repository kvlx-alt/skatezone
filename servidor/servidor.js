// Punto de inicio del servidor: lee el archivo .env y pone la API a escuchar
require('dotenv').config();
const app = require('./app');

const PUERTO = Number(process.env.PUERTO) || 3000;

app.listen(PUERTO, () => {
  // eslint-disable-next-line no-console -- mensaje de inicio del servidor
  console.log(`API SkateZone escuchando en http://localhost:${PUERTO}/api`);
});
