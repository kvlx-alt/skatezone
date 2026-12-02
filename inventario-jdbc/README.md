# SkateZone Inventario – Módulo de gestión de productos (JDBC)

Módulo **stand-alone** para el administrador de SkateZone: permite **agregar, consultar, actualizar y eliminar
productos** (CRUD) en la base de datos **PostgreSQL 15** del proyecto, usando **JDBC**.

> Práctica del componente formativo de codificación (GA7-220501096-AA2-EV01), que pide conexión por JDBC.
> La aplicación de escritorio oficial de SkateZone se construye con Electron (plan de trabajo GA7-AA1-EV01);
> este módulo usa **la misma base de datos, las mismas tablas y los mismos datos de ejemplo**.

## Artefactos del diseño que se implementan

| Artefacto | Qué se tomó |
|---|---|
| Requisito **RF09 Gestionar productos** | Las 5 opciones del menú (listar, buscar, agregar, actualizar, eliminar). |
| Requisito **RF11 Mensajes de error** | Mensajes claros cuando un dato no es válido o una operación no se puede hacer. |
| Historia de usuario | *Como administrador quiero registrar, consultar, modificar y eliminar productos para mantener el catálogo al día.* |
| Caso de uso “Gestionar productos” | Actor: administrador. Flujo: elige una opción, escribe los datos, el sistema valida y guarda en la BD. |
| Modelo de datos 3FN (GA6-AA1-EV01) | Tablas `producto` y `categoria` de `bd/01_modelo_relacional.sql`. |
| Seguridad de la BD | Se conecta con el usuario `skz_admin` (rol administrador) de `bd/03_seguridad.sql`. |
| Estándar de codificación (GA7-AA1-EV02) | Nombres de paquetes, clases, métodos y variables (ver abajo). |

## Diagrama de clases

```mermaid
classDiagram
    class Principal {
        +main(String[] args)
    }
    class MenuProductos {
        -ProductoDAO productoDao
        -CategoriaDAO categoriaDao
        +mostrar()
        -listarProductos()
        -buscarProducto()
        -agregarProducto()
        -actualizarProducto()
        -eliminarProducto()
    }
    class ProductoDAO {
        +insertar(Producto) int
        +listar() List~Producto~
        +buscarPorId(int) Producto
        +actualizar(Producto) boolean
        +eliminar(int) boolean
    }
    class CategoriaDAO {
        +listar() List~Categoria~
    }
    class ConexionBD {
        +obtenerConexion()$ Connection
    }
    class Producto {
        -int idProducto
        -int idCategoria
        -String nombre
        -String marca
        -String medida
        -double precio
        -int stock
    }
    class Categoria {
        -int idCategoria
        -String nombre
    }
    Principal --> MenuProductos
    MenuProductos --> ProductoDAO
    MenuProductos --> CategoriaDAO
    ProductoDAO --> ConexionBD
    CategoriaDAO --> ConexionBD
    ProductoDAO ..> Producto
    CategoriaDAO ..> Categoria
```

## Estructura y paquetes

```
inventario-jdbc/
├── lib/postgresql-42.7.4.jar          Driver JDBC de PostgreSQL
├── src/com/skatezone/inventario/
│   ├── Principal.java                 Inicio del programa
│   ├── conexion/ConexionBD.java       Conexión JDBC (DriverManager)
│   ├── modelo/Producto.java           Clase de la tabla producto
│   ├── modelo/Categoria.java          Clase de la tabla categoria
│   ├── dao/ProductoDAO.java           CRUD de productos (PreparedStatement)
│   ├── dao/CategoriaDAO.java          Consulta de categorías
│   └── vista/MenuProductos.java       Menú de consola y validaciones
├── config.properties.ejemplo          Datos de conexión de ejemplo
├── compilar_y_ejecutar.sh / .bat      Compilar y ejecutar (Linux / Windows)
└── README.md
```

## Estándar de codificación aplicado

| Elemento | Regla | Ejemplo |
|---|---|---|
| Paquetes | minúsculas, dominio invertido + módulo + capa | `com.skatezone.inventario.dao` |
| Clases | PascalCase, sustantivo en singular; los DAO terminan en `DAO` | `ProductoDAO`, `ConexionBD` |
| Métodos | camelCase, empiezan con un verbo | `buscarPorId()`, `obtenerConexion()` |
| Variables y atributos | camelCase, nombres que dicen qué guardan | `idProducto`, `formatoPesos` |
| Constantes | MAYÚSCULAS con guion bajo | `SQL_INSERTAR`, `ARCHIVO_CONFIGURACION` |
| Tablas y columnas | snake_case, igual al modelo de datos | `id_producto`, `id_categoria` |
| Formato | 4 espacios (estándar de Java), llaves siempre, una clase por archivo, JavaDoc en métodos públicos | |
| Seguridad | `PreparedStatement` con `?` en todas las consultas; la clave va en `config.properties`, que no se sube a Git | |

## Operaciones CRUD

| Operación | Método | Sentencia SQL |
|---|---|---|
| Crear | `ProductoDAO.insertar()` | `INSERT INTO producto (...) VALUES (?, ?, ?, ?, ?, ?) RETURNING id_producto` |
| Consultar | `ProductoDAO.listar()` y `buscarPorId()` | `SELECT ... FROM producto p JOIN categoria c ...` |
| Actualizar | `ProductoDAO.actualizar()` | `UPDATE producto SET ... WHERE id_producto = ?` |
| Eliminar | `ProductoDAO.eliminar()` | `DELETE FROM producto WHERE id_producto = ?` |

Si un producto ya tiene pedidos, PostgreSQL no deja eliminarlo (llave foránea de `detalle_pedido`) y el
programa muestra un mensaje claro en lugar del error técnico.

## Cómo ejecutarlo

1. Tener **JDK 17** y **PostgreSQL 15**.
2. Crear la base de datos `skatezone` y ejecutar en orden `bd/01_modelo_relacional.sql`,
   `bd/02_datos_ejemplo.sql` y `bd/03_seguridad.sql`.
3. Copiar `config.properties.ejemplo` como `config.properties` y escribir la clave de `skz_admin`.
4. Ejecutar `./compilar_y_ejecutar.sh` (Linux) o `compilar_y_ejecutar.bat` (Windows).
   También se puede abrir la carpeta en VS Code (ya tiene configurado el driver en `.vscode/settings.json`).

## Versionamiento

El módulo se desarrolló en la rama `feature/rf09-inventario-jdbc`, con un commit por cada parte
(estructura, modelo, CRUD, menú y documentación), y se unió a `develop` y a `main` en la versión `v0.2.0`.

## Licencia

MIT, igual que todo el proyecto (ver `LICENSE` en la raíz del repositorio). El driver JDBC de PostgreSQL
tiene licencia BSD-2-Clause (ver `TERCEROS.md`).
