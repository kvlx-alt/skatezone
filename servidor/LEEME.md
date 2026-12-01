# servidor

API REST de SkateZone con Node.js + Express y el patrón MVC.

- `config/`: conexión a PostgreSQL (los datos se leen del archivo `.env`).
- `modelos/`: consultas a la base de datos.
- `controladores/`: reciben la petición y responden en JSON.
- `rutas/`: direcciones de la API (`/api/productos`).
- `utilidades/`: funciones de ayuda, como el cálculo del carrito.
