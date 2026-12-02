# SkateZone – Catálogo web con servlets y JSP

Módulo **web** de SkateZone para consultar el catálogo y **gestionar productos** desde el navegador:
buscar y filtrar (GET), agregar, editar y eliminar (POST). Está hecho con **servlets, JSP y JSTL** sobre
**Tomcat 10.1** y se conecta por **JDBC** a la base de datos **PostgreSQL 15** del proyecto.

> Práctica del componente formativo de codificación web (GA7-220501096-AA2-EV02), que pide servlets y JSP.
> La página web oficial de SkateZone se construye con React y el servidor con Node.js + Express
> (plan de trabajo GA7-AA1-EV01); este módulo usa **la misma base de datos, los mismos datos y el mismo diseño**.

## Artefactos del diseño que se implementan

| Artefacto | Qué se tomó |
|---|---|
| **RF03 Consultar catálogo** | Lista de productos con buscador por nombre o marca y filtro por categoría (formulario GET). |
| **RF09 Gestionar productos** | Formularios para agregar, editar y eliminar productos (formularios POST). |
| **RF11 Mensajes de error** | Validación en el servidor con un resumen de errores y un mensaje junto a cada campo. |
| Historia de usuario | *Como administrador quiero gestionar los productos desde el navegador para mantener el catálogo al día.* |
| Caso de uso “Gestionar productos” | Actor: administrador. Busca, agrega, edita o elimina; el sistema valida y guarda en la BD. |
| Prototipo M02 Catálogo (Penpot) | Buscador y filtro por categoría encima de la lista de productos. |
| Maquetas web y componentes (GA5-EV04, GA6-AA4-EV02/EV03) | Bootstrap 5.3, `estilos.css` (colores carbón y naranja), tabla `table-sz`, campos con `mensaje-error` y resumen `alerta-sz`. |
| Modelo de datos 3FN (GA6-AA1-EV01) | Tablas `producto` y `categoria`; usuario `skz_admin` de `bd/03_seguridad.sql`. |
| Módulo JDBC (GA7-AA2-EV01) | Se reutilizan `ConexionBD`, `Producto`, `Categoria`, `ProductoDAO` y `CategoriaDAO`. |

## Diagrama de clases

```mermaid
classDiagram
    class HttpServlet
    class ProductoServlet {
        #doGet(peticion, respuesta)
        #doPost(peticion, respuesta)
        -listarProductos()
        -editarProducto()
        -guardarProducto()
        -eliminarProducto()
    }
    class ProductoDAO {
        +insertar(Producto) int
        +listar() List~Producto~
        +buscar(String, int) List~Producto~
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
    class Producto
    class Categoria
    HttpServlet <|-- ProductoServlet
    ProductoServlet --> ProductoDAO
    ProductoServlet --> CategoriaDAO
    ProductoDAO --> ConexionBD
    CategoriaDAO --> ConexionBD
    ProductoDAO ..> Producto
    CategoriaDAO ..> Categoria
```

## Rutas del servlet `/productos`

| Método | Parámetros | Qué hace | Vista |
|---|---|---|---|
| GET | (ninguno) | Lista todos los productos | `lista.jsp` |
| GET | `buscar`, `categoria` | Busca por nombre o marca y filtra por categoría (formulario de búsqueda) | `lista.jsp` |
| GET | `accion=nuevo` | Muestra el formulario vacío | `formulario.jsp` |
| GET | `accion=editar&id=…` | Muestra el formulario con los datos del producto | `formulario.jsp` |
| POST | `accion=guardar` + datos | Valida; si hay errores vuelve al formulario, si no inserta o actualiza | redirige a la lista |
| POST | `accion=eliminar&idProducto=…` | Elimina; si el producto tiene pedidos muestra un aviso | redirige a la lista |

Después de cada POST el servlet **redirige** a la lista con un mensaje (`?mensaje=creado`), así el
formulario no se vuelve a enviar si se recarga la página.

## Elementos de JSP utilizados

| Elemento | Dónde | Ejemplo |
|---|---|---|
| Directiva `page` | Todas las JSP | `<%@ page contentType="text/html;charset=UTF-8" %>` |
| Directiva `taglib` | `lista.jsp`, `formulario.jsp` | `<%@ taglib prefix="c" uri="jakarta.tags.core" %>` |
| Directiva `include` | Encabezado común | `<%@ include file="comunes/encabezado.jspf" %>` |
| Acción `jsp:include` | Pie de página | `<jsp:include page="comunes/pie.jsp" />` |
| Acción `jsp:forward` | `index.jsp` | `<jsp:forward page="/productos" />` |
| Expresión | Año en el pie | `<%= java.time.Year.now() %>` |
| Expression Language (EL) | Datos del servlet | `${producto.nombre}`, `${param.mensaje}` |
| JSTL core | Ciclos y condiciones | `<c:forEach>`, `<c:if>`, `<c:choose>`, `<c:set>` |
| JSTL fmt | Precios en pesos | `<fmt:formatNumber type="currency" />` |
| Comentarios JSP | Explicaciones | `<%-- ... --%>` |

## Estructura

```
catalogo-web/
├── pom.xml                                   Proyecto Maven (WAR, Java 17)
├── src/main/java/com/skatezone/catalogo/
│   ├── conexion/ConexionBD.java              Conexión JDBC
│   ├── modelo/Producto.java, Categoria.java  Clases de las tablas
│   ├── dao/ProductoDAO.java, CategoriaDAO.java
│   └── servlet/ProductoServlet.java          Servlet con doGet y doPost
├── src/main/resources/config.properties.ejemplo
└── src/main/webapp/
    ├── index.jsp
    ├── WEB-INF/web.xml
    ├── WEB-INF/vistas/lista.jsp, formulario.jsp
    ├── WEB-INF/vistas/comunes/encabezado.jspf, pie.jsp
    ├── css/estilos.css, bootstrap/bootstrap.min.css, img/
```

Las JSP están dentro de `WEB-INF`, así solo se pueden ver a través del servlet.

## Estándar de codificación

Igual al del módulo JDBC: paquetes en minúscula (`com.skatezone.catalogo.servlet`), clases en PascalCase
(`ProductoServlet`), métodos con verbo en camelCase (`guardarProducto`), constantes en MAYÚSCULAS
(`VISTA_LISTA`), consultas con `PreparedStatement` y nombres de la base de datos en snake_case.
En las JSP: un archivo por vista, comentarios `<%-- --%>` y sin código Java mezclado (se usa EL y JSTL).

## Cómo ejecutarlo

1. Tener **JDK 17**, **Maven**, **Tomcat 10.1** y **PostgreSQL 15** con la base `skatezone`
   (scripts `bd/01`, `bd/02` y `bd/03` del repositorio).
2. Copiar `src/main/resources/config.properties.ejemplo` como `config.properties` y escribir la clave de `skz_admin`.
3. Compilar: `mvn package` (crea `target/catalogo-web.war`).
4. Copiar `catalogo-web.war` en la carpeta `webapps` de Tomcat e iniciarlo.
5. Abrir `http://localhost:8080/catalogo-web/`.

También se puede abrir con NetBeans o IntelliJ como proyecto Maven y ejecutarlo en Tomcat.

## Versionamiento

Se desarrolló en la rama `feature/rf03-catalogo-web` con un commit por parte (estructura, datos, servlet,
vistas y documentación) y se unió a `develop` y a `main` en la versión `v0.3.0`.

## Licencia

MIT, igual que todo el proyecto (ver `LICENSE` en la raíz del repositorio).

## Pruebas realizadas

Se probó en Tomcat 10.1.34 con la base de datos del proyecto, recorriendo las páginas en el navegador:

| # | Prueba | Método | Resultado esperado | Resultado |
|---|---|---|---|---|
| 1 | Abrir el módulo (`index.jsp` → `/productos`) | GET | Lista con los 4 productos de ejemplo | Correcto |
| 2 | Filtrar por la categoría Ruedas | GET | Solo aparecen las Ruedas Spitfire | Correcto |
| 3 | Guardar el formulario con datos errados (nombre corto, sin marca, precio “abc”, stock −3) | POST | Respuesta 400 y 5 mensajes de error | Correcto |
| 4 | Agregar “Rodamientos Bones Reds”, $95.000, stock 15 | POST | Mensaje “Producto agregado” y 5 productos | Correcto |
| 5 | Abrir el formulario de edición | GET | Formulario con los datos del producto | Correcto |
| 6 | Cambiar el precio a $89.000 | POST | Mensaje “Producto actualizado” | Correcto |
| 7 | Eliminar la Tabla Element (tiene pedidos) | POST | Aviso “No se puede eliminar…” | Correcto |
| 8 | Eliminar los rodamientos | POST | Mensaje “Producto eliminado” y 4 productos | Correcto |

Además, GitHub Actions compila los dos módulos Java en cada `push` (archivo `.github/workflows/revisar.yml`).
