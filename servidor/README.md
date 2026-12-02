# SkateZone – Módulo de catálogo: API REST (Express) + app móvil (React Native)

Módulo **Catálogo de productos** de SkateZone (RF03 Consultar catálogo y RF04 Detalle del producto), construido
con la tecnología oficial del proyecto definida en el plan de trabajo (GA7-220501096-AA1-EV01):

- **Servidor:** API REST con **Node.js + Express** y el patrón **MVC**, que guarda y consulta los datos en **PostgreSQL 15**.
- **App móvil:** la app **React Native + Expo SDK 52** (`movil/`) ahora carga el catálogo y el detalle desde esta API.

## Frameworks seleccionados

| Parte          | Framework                                | Por qué                                                                                                             |
| -------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Servidor       | **Express 4** (Node.js 18)               | Es sencillo, muy usado y organiza la API en rutas, controladores y modelos (MVC). Usa JavaScript, igual que la app. |
| App móvil      | **React Native + Expo SDK 52**           | Se eligió en GA5-220501095-AA1-EV06; la interfaz se construyó en GA6-220501096-AA3-EV03.                            |
| Almacenamiento | **PostgreSQL 15** con la librería **pg** | Motor definido en GA6-220501096-AA1-EV01; las consultas usan parámetros `$1`, `$2` (evitan la inyección SQL).       |

## Artefactos del diseño que se aplican

| Artefacto                                   | Cómo se aplica                                                                                                                 |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| RF03 Consultar catálogo                     | `GET /api/productos` con búsqueda (`buscar`) y filtro por categoría (`categoria`); chips de categoría en la pantalla M02.      |
| RF04 Detalle del producto                   | `GET /api/productos/:id` y pantalla M03 con precio, disponibilidad y medida.                                                   |
| RF09 Gestionar productos                    | `POST`, `PUT` y `DELETE /api/productos` para el administrador.                                                                 |
| RF11 Mensajes de error                      | La API responde 400, 404 y 409 con mensajes claros; la app muestra “No pudimos cargar el catálogo…” y el botón **Reintentar**. |
| Historia de usuario                         | _Como cliente quiero ver los productos por categoría y su detalle desde el celular para elegir qué comprar._                   |
| Prototipos M02 y M03 (Penpot, GA6-AA3-EV02) | Mismos chips, tarjetas en dos columnas y pantalla de detalle.                                                                  |
| Modelo de datos 3FN (GA6-AA1-EV01)          | Tablas `producto` y `categoria`; usuario `skz_admin` de `bd/03_seguridad.sql`.                                                 |
| Estándar de codificación (GA7-AA1-EV02)     | Clases con métodos `static` (`ProductoModelo`, `ProductoControlador`), camelCase, JSDoc, ESLint y Prettier.                    |

## Arquitectura

```mermaid
flowchart LR
    App["App móvil<br>React Native + Expo<br>(Catálogo M02 y Detalle M03)"] -- "fetch GET /api/productos" --> Rutas
    subgraph API["API REST Express (MVC)"]
        Rutas["rutas/<br>productoRutas.js"] --> Controladores["controladores/<br>productoControlador.js"]
        Controladores --> Modelos["modelos/<br>productoModelo.js"]
    end
    Modelos -- "pg (SQL con $1, $2)" --> BD[("PostgreSQL 15<br>producto, categoria")]
```

## Rutas de la API

| Método | Ruta                                | Qué hace                               | Respuestas                     |
| ------ | ----------------------------------- | -------------------------------------- | ------------------------------ |
| GET    | `/api`                              | Nombre y versión de la API             | 200                            |
| GET    | `/api/categorias`                   | Lista las categorías                   | 200                            |
| GET    | `/api/productos?buscar=&categoria=` | Lista productos, con búsqueda y filtro | 200                            |
| GET    | `/api/productos/:id`                | Detalle de un producto                 | 200, 404                       |
| POST   | `/api/productos`                    | Crea un producto (JSON)                | 201, 400                       |
| PUT    | `/api/productos/:id`                | Actualiza un producto (JSON)           | 200, 400, 404                  |
| DELETE | `/api/productos/:id`                | Elimina un producto                    | 200, 404, 409 si tiene pedidos |

Ejemplo de cuerpo para crear o actualizar:

```json
{
  "idCategoria": 4,
  "nombre": "Rodamientos Bones Reds",
  "marca": "Bones",
  "medida": "608",
  "precio": 95000,
  "stock": 15
}
```

## Estructura

```
servidor/
├── servidor.js                     Inicio: lee .env y pone la API a escuchar
├── app.js                          Express: cors, JSON, rutas y respuesta 404
├── config/db.js                    Conexión a PostgreSQL (Pool de pg)
├── modelos/                        productoModelo.js, categoriaModelo.js (consultas SQL)
├── controladores/                  productoControlador.js (validación RF11), categoriaControlador.js
├── rutas/                          productoRutas.js, categoriaRutas.js
├── utilidades/carrito.js           Cálculo de totales del carrito (RF05)
├── .env.ejemplo                    Datos de conexión de ejemplo
└── package.json

movil/src/servicios/api.js          Servicio de la app que consulta esta API
movil/src/pantallas/Catalogo.js     M02 con datos de la API, chips y estados de carga y error
movil/src/pantallas/Detalle.js      M03 con datos de la API
```

## Estándar y comentarios

- Cada archivo empieza con un comentario que dice para qué sirve; los métodos públicos tienen **JSDoc**
  (`@param`, `@returns`) y las partes importantes un comentario corto en español.
- Nombres: clases en PascalCase, métodos y variables en camelCase con verbo, constantes en MAYÚSCULAS
  (`CODIGO_LLAVE_FORANEA`, `URL_API`), columnas en snake_case.
- `npm run revisar` (en la raíz del repositorio) pasa **ESLint** y **Prettier** sobre `servidor/`, y GitHub
  Actions lo ejecuta en cada `push`.

## Cómo ejecutarlo

1. Base de datos: PostgreSQL 15 con la base `skatezone` y los scripts `bd/01`, `bd/02` y `bd/03`.
2. Servidor: `cd servidor`, copiar `.env.ejemplo` como `.env` y escribir la clave, luego `npm install` y `npm start`.
   La API queda en `http://localhost:3000/api`.
3. App: `cd movil`, `npm install` y `npx expo start` (celular con Expo Go) o `npx expo start --web`.
   En un celular real, cambiar `localhost` por la IP del computador en `movil/src/servicios/api.js`.

## Pruebas realizadas

| #   | Prueba                                                                                            | Resultado                      |
| --- | ------------------------------------------------------------------------------------------------- | ------------------------------ |
| 1   | `GET /api/productos` lista los 4 productos de ejemplo con el precio como número                   | 200 – Correcto                 |
| 2   | Búsqueda “spit” y filtro por la categoría Trucks                                                  | 200 – 1 producto cada una      |
| 3   | `GET /api/productos/99`                                                                           | 404 – “El producto no existe.” |
| 4   | `POST` con datos errados (sin categoría, nombre corto, sin marca, precio negativo, stock decimal) | 400 – 5 errores                |
| 5   | `POST`, `PUT` y `DELETE` de “Rodamientos Bones Reds”                                              | 201, 200 y 200                 |
| 6   | `DELETE` de la Tabla Element (tiene pedidos)                                                      | 409 – mensaje claro            |
| 7   | App: catálogo con los productos de la base de datos y filtro “Ruedas”                             | 4 y 1 producto(s)              |
| 8   | App: un producto creado en la base de datos aparece en el catálogo                                | 5 producto(s)                  |
| 9   | App: servidor apagado → mensaje y botón Reintentar; al encenderlo, el catálogo vuelve a cargar    | Correcto                       |

## Validaciones (RF11)

| Tipo                  | Regla                                                                                                    | Respuesta                    |
| --------------------- | -------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Textos                | `nombre` de 3 a 120 caracteres, `marca` de 1 a 60, `medida` hasta 20, `descripcion` hasta 300            | 400 con el mensaje del campo |
| Caracteres especiales | Solo letras (con tildes y ñ), números, espacios y `. , ' " - / ( ) & +`; se rechazan `< > ; { } $ % @`   | 400                          |
| Números               | `precio` número entre 1 y 99.999.999; `stock` entero entre 0 y 100.000; `idCategoria` entero mayor que 0 | 400                          |
| Existencia            | La categoría debe existir; el producto debe existir para consultarlo, editarlo o borrarlo                | 400 / 404                    |
| Parámetros            | `:id` entero mayor que 0; `categoria` entero; `buscar` hasta 50 caracteres                               | 400                          |
| Integridad            | No se borra un producto que tiene pedidos                                                                | 409                          |

En la app móvil (`movil/src/utilidades/validaciones.js`): el buscador acepta de 2 a 30 caracteres sin
símbolos; el registro revisa nombres (solo letras, 2 a 50), cédula (6 a 10 números), correo, contraseña
(8 a 64) y la **fecha de nacimiento** (formato DD/MM/AAAA, fecha que exista, no futura y mayor de 14 años).

### Pruebas automáticas

`npm test` (en `servidor/`) ejecuta 9 pruebas de `pruebas/validaciones.test.js` con el módulo `node:test`
de Node.js, y GitHub Actions las corre en cada `push`. En `pruebas/datos/` están los JSON usados en las
pruebas manuales con `curl` (producto válido, textos largos, caracteres especiales y números inválidos).

## Versionamiento

Se desarrolló en la rama `feature/rf03-api-catalogo-movil`, con un commit por parte (dependencias, API, app
móvil y documentación), y se unió a `develop` y a `main` en la versión `v0.4.0`. Las validaciones y las pruebas se agregaron en la
rama `feature/rf11-validaciones-pruebas` (versión `v0.5.0`).
