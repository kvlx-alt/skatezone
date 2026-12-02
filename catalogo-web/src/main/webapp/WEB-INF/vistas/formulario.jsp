<%@ page contentType="text/html;charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<c:set var="esNuevo" value="${producto.idProducto == 0}" />
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${esNuevo ? 'Agregar producto' : 'Editar producto'} | SkateZone</title>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/bootstrap/bootstrap.min.css">
    <link rel="stylesheet" href="${pageContext.request.contextPath}/css/estilos.css">
</head>
<body class="d-flex flex-column min-vh-100">
<%@ include file="comunes/encabezado.jspf" %>

<main class="container my-4 flex-grow-1">
    <div class="row justify-content-center">
        <div class="col-12 col-lg-8">
            <h1 class="h3 fw-bold">${esNuevo ? 'Agregar producto' : 'Editar producto'}</h1>
            <p>Los campos con * son obligatorios.</p>

            <%-- Resumen de errores de la validación del servidor (RF11) --%>
            <c:if test="${not empty errores}">
                <div class="alerta-sz mb-3" role="alert">
                    <strong>No pudimos guardar el producto.</strong> Corrija ${errores.size()} error(es):
                    <ul class="mb-0">
                        <c:forEach var="error" items="${errores}"><li>${error.value}</li></c:forEach>
                    </ul>
                </div>
            </c:if>

            <%-- Formulario HTML que se envía al servlet con método POST --%>
            <form method="post" action="productos" novalidate>
                <input type="hidden" name="accion" value="guardar">
                <input type="hidden" name="idProducto" value="${producto.idProducto}">

                <div class="mb-3">
                    <label for="idCategoria" class="form-label">Categoría *</label>
                    <select id="idCategoria" name="idCategoria" class="form-select ${not empty errores.idCategoria ? 'is-invalid' : ''}">
                        <option value="0">Seleccione una categoría</option>
                        <c:forEach var="categoria" items="${categorias}">
                            <option value="${categoria.idCategoria}" ${categoria.idCategoria == producto.idCategoria ? 'selected' : ''}>${categoria.nombre}</option>
                        </c:forEach>
                    </select>
                    <c:if test="${not empty errores.idCategoria}"><div class="mensaje-error">${errores.idCategoria}</div></c:if>
                </div>
                <div class="row g-3 mb-3">
                    <div class="col-md-6">
                        <label for="nombre" class="form-label">Nombre *</label>
                        <input type="text" id="nombre" name="nombre" value="${producto.nombre}" placeholder="Ej: Tabla Element" class="form-control ${not empty errores.nombre ? 'is-invalid' : ''}">
                        <c:if test="${not empty errores.nombre}"><div class="mensaje-error">${errores.nombre}</div></c:if>
                    </div>
                    <div class="col-md-6">
                        <label for="marca" class="form-label">Marca *</label>
                        <input type="text" id="marca" name="marca" value="${producto.marca}" placeholder="Ej: Element" class="form-control ${not empty errores.marca ? 'is-invalid' : ''}">
                        <c:if test="${not empty errores.marca}"><div class="mensaje-error">${errores.marca}</div></c:if>
                    </div>
                </div>
                <div class="row g-3 mb-3">
                    <div class="col-md-4">
                        <label for="medida" class="form-label">Medida</label>
                        <input type="text" id="medida" name="medida" value="${producto.medida}" placeholder="Ej: 8.0&quot;" class="form-control">
                    </div>
                    <div class="col-md-4">
                        <label for="precio" class="form-label">Precio (sin puntos) *</label>
                        <input type="text" inputmode="numeric" id="precio" name="precio" placeholder="Ej: 250000"
                               value="${not empty valorPrecio ? valorPrecio : (esNuevo ? '' : String.format('%.0f', producto.precio))}"
                               class="form-control ${not empty errores.precio ? 'is-invalid' : ''}">
                        <c:if test="${not empty errores.precio}"><div class="mensaje-error">${errores.precio}</div></c:if>
                    </div>
                    <div class="col-md-4">
                        <label for="stock" class="form-label">Stock *</label>
                        <input type="text" inputmode="numeric" id="stock" name="stock" placeholder="Ej: 12"
                               value="${not empty valorStock ? valorStock : (esNuevo ? '' : producto.stock)}"
                               class="form-control ${not empty errores.stock ? 'is-invalid' : ''}">
                        <c:if test="${not empty errores.stock}"><div class="mensaje-error">${errores.stock}</div></c:if>
                    </div>
                </div>
                <div class="row g-3">
                    <div class="col-6"><a href="productos" class="btn btn-sz-sec w-100">Cancelar</a></div>
                    <div class="col-6"><button type="submit" class="btn btn-sz w-100">Guardar</button></div>
                </div>
            </form>
        </div>
    </div>
</main>

<jsp:include page="comunes/pie.jsp" />
</body>
</html>
