<%@ page contentType="text/html;charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="fmt" uri="jakarta.tags.fmt" %>
<fmt:setLocale value="es_CO" />
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Catálogo de productos | SkateZone</title>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/bootstrap/bootstrap.min.css">
    <link rel="stylesheet" href="${pageContext.request.contextPath}/css/estilos.css">
</head>
<body class="d-flex flex-column min-vh-100">
<%@ include file="comunes/encabezado.jspf" %>

<main class="container my-4 flex-grow-1">
    <h1 class="h3 fw-bold">Catálogo de productos</h1>

    <%-- Mensaje del resultado de la última operación (RF11) --%>
    <c:choose>
        <c:when test="${param.mensaje == 'creado'}"><p class="alerta-exito" role="status">✓ Producto agregado.</p></c:when>
        <c:when test="${param.mensaje == 'actualizado'}"><p class="alerta-exito" role="status">✓ Producto actualizado.</p></c:when>
        <c:when test="${param.mensaje == 'eliminado'}"><p class="alerta-exito" role="status">✓ Producto eliminado.</p></c:when>
        <c:when test="${param.mensaje == 'tiene_pedidos'}"><p class="alerta-sz" role="alert"><strong>No se puede eliminar:</strong> el producto ya tiene pedidos. Puede dejar su stock en 0.</p></c:when>
        <c:when test="${param.mensaje == 'no_existe'}"><p class="alerta-sz" role="alert">El producto que busca no existe.</p></c:when>
    </c:choose>

    <%-- Formulario de búsqueda con método GET (RF03) --%>
    <form method="get" action="productos" class="row g-2 align-items-end mb-3" role="search">
        <div class="col-md-5">
            <label for="buscar" class="form-label">Buscar por nombre o marca</label>
            <input type="search" id="buscar" name="buscar" class="form-control" value="${buscar}" placeholder="Ej: tabla, Spitfire...">
        </div>
        <div class="col-md-4">
            <label for="categoria" class="form-label">Categoría</label>
            <select id="categoria" name="categoria" class="form-select">
                <option value="0">Todas</option>
                <c:forEach var="categoria" items="${categorias}">
                    <option value="${categoria.idCategoria}" ${categoria.idCategoria == categoriaElegida ? 'selected' : ''}>${categoria.nombre}</option>
                </c:forEach>
            </select>
        </div>
        <div class="col-md-3 d-flex gap-2">
            <button type="submit" class="btn btn-sz w-100">Buscar</button>
            <a href="productos" class="btn btn-sz-sec w-100">Limpiar</a>
        </div>
    </form>

    <p class="small mb-2">${productos.size()} producto(s) encontrados.</p>
    <c:if test="${empty productos}">
        <div class="mensaje-vacio"><p class="fw-bold mb-0">No hay productos con esa búsqueda.</p></div>
    </c:if>

    <c:if test="${not empty productos}">
        <div class="table-responsive">
            <table class="table align-middle table-sz">
                <caption class="visually-hidden">Productos de SkateZone</caption>
                <thead>
                    <tr><th scope="col">Producto</th><th scope="col">Categoría</th><th scope="col">Marca</th>
                        <th scope="col">Medida</th><th scope="col">Precio</th><th scope="col">Stock</th><th scope="col">Acciones</th></tr>
                </thead>
                <tbody>
                <c:forEach var="producto" items="${productos}">
                    <c:choose>
                        <c:when test="${producto.nombreCategoria == 'Tablas'}"><c:set var="imagen" value="tabla.svg" /></c:when>
                        <c:when test="${producto.nombreCategoria == 'Ruedas'}"><c:set var="imagen" value="ruedas.svg" /></c:when>
                        <c:when test="${producto.nombreCategoria == 'Trucks'}"><c:set var="imagen" value="trucks.svg" /></c:when>
                        <c:otherwise><c:set var="imagen" value="lija.svg" /></c:otherwise>
                    </c:choose>
                    <tr>
                        <td><img src="img/${imagen}" width="44" alt=""> <strong>${producto.nombre}</strong></td>
                        <td>${producto.nombreCategoria}</td>
                        <td>${producto.marca}</td>
                        <td>${producto.medida}</td>
                        <td class="fw-bold"><fmt:formatNumber value="${producto.precio}" type="currency" maxFractionDigits="0" /></td>
                        <td>${producto.stock}</td>
                        <td class="d-flex gap-2">
                            <a href="productos?accion=editar&amp;id=${producto.idProducto}" class="btn btn-sz-sec btn-sm">Editar</a>
                            <%-- Eliminar usa un formulario con método POST --%>
                            <form method="post" action="productos" onsubmit="return confirm('¿Eliminar ${producto.nombre}?');">
                                <input type="hidden" name="accion" value="eliminar">
                                <input type="hidden" name="idProducto" value="${producto.idProducto}">
                                <button type="submit" class="btn btn-sz-sec btn-sm">Eliminar</button>
                            </form>
                        </td>
                    </tr>
                </c:forEach>
                </tbody>
            </table>
        </div>
    </c:if>
    <a href="productos?accion=nuevo" class="btn btn-sz">+ Agregar producto</a>
</main>

<jsp:include page="comunes/pie.jsp" />
</body>
</html>
