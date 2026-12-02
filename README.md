# SkateZone

Tienda en línea de productos de skateboarding para Colombia.
Proyecto formativo del programa **Tecnólogo en Análisis y Desarrollo de Software (ADSO)** – SENA, ficha 3336199.

Aprendiz: Kevin Alexander Vanegas Zubiria.

## Partes del proyecto

| Carpeta | Contenido | Tecnología |
|---|---|---|
| `web/` | Página web para los clientes (11 páginas) | HTML, CSS, JavaScript y Bootstrap 5.3 (luego React) |
| `movil/` | App móvil para los clientes (10 pantallas) | React Native con Expo SDK 52 |
| `servidor/` | API REST del catálogo con el patrón MVC (ver `servidor/README.md`) | Node.js + Express + PostgreSQL |
| `escritorio/` | SkateZone Inventario, para el administrador | Electron + SQLite |
| `inventario-jdbc/` | Módulo de gestión de productos con JDBC (práctica del componente de codificación) | Java 17 + JDBC + PostgreSQL |
| `catalogo-web/` | Catálogo y gestión de productos con servlets y JSP (práctica del componente web) | Java 17 + Servlets + JSP + Tomcat 10.1 |
| `bd/` | Scripts de la base de datos (12 tablas en 3FN) | PostgreSQL 15 |

## Ramas

- `main`: versiones estables.
- `develop`: integración del trabajo de cada sprint.
- `feature/rfXX-descripcion` y `fix/...`: una rama por requisito o por error.

## Estándar de codificación

El código sigue el estándar definido para el proyecto (camelCase, PascalCase en clases y componentes,
2 espacios, comillas simples). Se revisa con:

```bash
npm install
npm run revisar
```

Cada `push` a `develop` o `main` ejecuta la misma revisión en GitHub Actions.

## Cómo ver el proyecto

- Web: abrir `web/index.html` en el navegador.
- App móvil: `cd movil`, `npm install` y `npx expo start`.

## Licencia

Proyecto de código abierto con licencia **MIT** (ver `LICENSE`). Los componentes de terceros y sus licencias
están en `TERCEROS.md`.

> Las contraseñas que aparecen en `bd/03_seguridad.sql` son solo de ejemplo para la base de datos de pruebas;
> en un servidor real se cambian.
