// =========================================================
// SkateZone - JavaScript del diseño front-end
// JavaScript sencillo, sin librerías adicionales (solo Bootstrap).
// El carrito se guarda en localStorage para que no se pierda
// al pasar de una página a otra.
// =========================================================

document.addEventListener("DOMContentLoaded", function () {
    actualizarContador();
    mostrarContrasena();
    paginaInicio();
    paginaCatalogo();
    paginaDetalle();
    paginaCarrito();
    paginaPago();
    paginaCompraExitosa();
    validarInicioSesion();
    validarRegistro();
    paginaMisPedidos();
    validarDevolucion();
});

// ---------- 1. Funciones de ayuda ----------

// Da formato de pesos colombianos: 250000 -> $250.000
function precio(valor) {
    return "$" + valor.toLocaleString("es-CO");
}

function buscarProducto(id) {
    return productos.find(function (p) { return p.id === Number(id); });
}

// Muestra el aviso emergente (toast) de Bootstrap
function mostrarAviso(texto) {
    const aviso = document.getElementById("avisoCarrito");
    document.getElementById("textoAviso").textContent = texto;
    bootstrap.Toast.getOrCreateInstance(aviso).show();
}

// Marca o limpia un campo con error (RF11: mensajes claros)
function marcarCampo(id, correcto, mensaje) {
    const campo = document.getElementById(id);
    const ayuda = document.getElementById(id + "Error");
    if (correcto) {
        campo.classList.remove("is-invalid");
        campo.removeAttribute("aria-invalid");
        ayuda.textContent = "";
        ayuda.classList.add("d-none");
    } else {
        campo.classList.add("is-invalid");
        campo.setAttribute("aria-invalid", "true");
        ayuda.textContent = mensaje;
        ayuda.classList.remove("d-none");
    }
    return correcto;
}

// ---------- 2. Carrito guardado en el navegador ----------

function leerCarrito() {
    return JSON.parse(localStorage.getItem("carritoSkateZone")) || [];
}

function guardarCarrito(carrito) {
    localStorage.setItem("carritoSkateZone", JSON.stringify(carrito));
    actualizarContador();
}

function agregarAlCarrito(id, cantidad) {
    const carrito = leerCarrito();
    const item = carrito.find(function (i) { return i.id === id; });
    if (item) {
        item.cantidad += cantidad;
    } else {
        carrito.push({ id: id, cantidad: cantidad });
    }
    guardarCarrito(carrito);
    mostrarAviso(buscarProducto(id).nombre + " se agregó al carrito.");
}

function actualizarContador() {
    const contador = document.getElementById("contadorCarrito");
    let unidades = 0;
    leerCarrito().forEach(function (i) { unidades += i.cantidad; });
    if (contador) contador.textContent = unidades;
}

// ---------- 3. Componente TarjetaProducto ----------

function tarjetaProducto(p) {
    let boton = '<button type="button" class="btn btn-sz w-100 mt-2 btn-agregar" data-id="' + p.id + '">Agregar al carrito</button>';
    if (p.stock === 0) {
        boton = '<p class="mt-2 mb-0"><span class="etiqueta-agotado">✖ Agotado</span></p>';
    }
    return '<div class="col-6 col-md-4 col-lg-3">' +
        '<article class="card tarjeta-producto h-100">' +
        '<a href="producto.html?id=' + p.id + '"><img src="assets/img/' + p.imagen + '" class="card-img-top" alt="' + p.nombre + '"></a>' +
        '<div class="card-body text-center d-flex flex-column">' +
        '<p class="small mb-1">' + p.categoria + '</p>' +
        '<h3 class="h6 card-title"><a href="producto.html?id=' + p.id + '" class="text-reset">' + p.nombre + '</a></h3>' +
        '<p class="fw-bold mb-0">' + precio(p.precio) + '</p>' +
        '<div class="mt-auto">' + boton + '</div>' +
        '</div></article></div>';
}

function pintarProductos(contenedor, lista) {
    contenedor.innerHTML = lista.map(tarjetaProducto).join("");
    contenedor.querySelectorAll(".btn-agregar").forEach(function (boton) {
        boton.addEventListener("click", function () {
            agregarAlCarrito(Number(boton.dataset.id), 1);
        });
    });
}

// ---------- 4. Inicio (M01): productos destacados ----------

function paginaInicio() {
    const contenedor = document.getElementById("destacados");
    if (!contenedor) return;
    pintarProductos(contenedor, productos.slice(0, 4));
}

// ---------- 5. Catálogo (M02): filtro por categoría y búsqueda (RF03) ----------

function paginaCatalogo() {
    const contenedor = document.getElementById("listaProductos");
    if (!contenedor) return;

    const parametros = new URLSearchParams(window.location.search);
    let categoria = parametros.get("categoria") || "Todos";
    const campoBuscar = document.getElementById("buscar");
    campoBuscar.value = parametros.get("buscar") || "";

    function filtrar() {
        const texto = campoBuscar.value.trim().toLowerCase();
        const lista = productos.filter(function (p) {
            const cumpleCategoria = categoria === "Todos" || p.categoria === categoria;
            const cumpleTexto = p.nombre.toLowerCase().includes(texto);
            return cumpleCategoria && cumpleTexto;
        });
        pintarProductos(contenedor, lista);
        document.getElementById("cantidadResultados").textContent = lista.length + " producto(s)";
        document.getElementById("sinResultados").classList.toggle("d-none", lista.length > 0);
        document.querySelectorAll(".chip").forEach(function (chip) {
            const activo = chip.dataset.categoria === categoria;
            chip.classList.toggle("activo", activo);
            chip.setAttribute("aria-pressed", activo);
        });
    }

    document.querySelectorAll(".chip").forEach(function (chip) {
        chip.addEventListener("click", function () {
            categoria = chip.dataset.categoria;
            filtrar();
        });
    });
    campoBuscar.addEventListener("input", filtrar);
    document.getElementById("formBuscar").addEventListener("submit", function (evento) {
        evento.preventDefault();
        filtrar();
    });
    filtrar();
}

// ---------- 6. Detalle del producto (M03, RF04) ----------

function paginaDetalle() {
    const zona = document.getElementById("detalleProducto");
    if (!zona) return;

    const id = new URLSearchParams(window.location.search).get("id") || 1;
    const p = buscarProducto(id) || productos[0];
    document.title = p.nombre + " | SkateZone";
    document.getElementById("migaCategoria").textContent = p.categoria;
    document.getElementById("migaProducto").textContent = p.nombre;
    document.getElementById("imagenProducto").src = "assets/img/" + p.imagen;
    document.getElementById("imagenProducto").alt = p.nombre;
    document.getElementById("nombreProducto").textContent = p.nombre;
    document.getElementById("precioProducto").textContent = precio(p.precio);
    document.getElementById("medidaProducto").textContent = p.medida;
    document.getElementById("descripcionProducto").textContent = p.descripcion;

    // La medida solo se elige en las tablas
    document.getElementById("selectorMedida").classList.toggle("d-none", p.categoria !== "Tablas");

    const disponible = document.getElementById("disponible");
    const boton = document.getElementById("btnAgregarDetalle");
    const cantidad = document.getElementById("cantidadProducto");
    if (p.stock > 0) {
        disponible.innerHTML = '<span class="text-naranja fw-bold">✓</span> Disponible (' + p.stock + " unidades)";
        cantidad.max = p.stock;
    } else {
        disponible.innerHTML = '<span class="etiqueta-agotado">✖ Agotado</span> Pronto llegarán más unidades.';
        boton.disabled = true;
        cantidad.disabled = true;
    }

    boton.addEventListener("click", function () {
        const unidades = Number(cantidad.value);
        if (unidades < 1 || unidades > p.stock) {
            marcarCampo("cantidadProducto", false, "Elige una cantidad entre 1 y " + p.stock + ".");
            return;
        }
        marcarCampo("cantidadProducto", true, "");
        agregarAlCarrito(p.id, unidades);
    });
}

// ---------- 7. Carrito (M04, RF05) ----------

function paginaCarrito() {
    const tabla = document.getElementById("tablaCarrito");
    if (!tabla) return;

    function pintar() {
        const carrito = leerCarrito();
        let subtotal = 0;
        let filas = "";
        carrito.forEach(function (item) {
            const p = buscarProducto(item.id);
            subtotal += p.precio * item.cantidad;
            filas += '<tr data-id="' + p.id + '">' +
                '<td><img src="assets/img/' + p.imagen + '" width="48" alt=""> ' + p.nombre + '</td>' +
                '<td class="d-none d-md-table-cell">' + precio(p.precio) + '</td>' +
                '<td><div class="input-group input-group-sm" style="width:110px">' +
                '<button class="btn btn-sz-sec btn-menos" type="button" aria-label="Quitar una unidad">−</button>' +
                '<input class="form-control text-center" value="' + item.cantidad + '" aria-label="Cantidad" readonly>' +
                '<button class="btn btn-sz-sec btn-mas" type="button" aria-label="Agregar una unidad">+</button></div></td>' +
                '<td class="fw-bold">' + precio(p.precio * item.cantidad) + '</td>' +
                '<td><button class="btn btn-link text-reset btn-quitar" type="button">✖ Quitar</button></td></tr>';
        });
        tabla.querySelector("tbody").innerHTML = filas;

        const vacio = carrito.length === 0;
        document.getElementById("carritoVacio").classList.toggle("d-none", !vacio);
        document.getElementById("zonaCarrito").classList.toggle("d-none", vacio);
        document.getElementById("subtotal").textContent = precio(subtotal);
        document.getElementById("envio").textContent = precio(ENVIO);
        document.getElementById("total").textContent = precio(subtotal + ENVIO);
    }

    tabla.addEventListener("click", function (evento) {
        const fila = evento.target.closest("tr");
        if (!fila) return;
        const carrito = leerCarrito();
        const item = carrito.find(function (i) { return i.id === Number(fila.dataset.id); });
        if (evento.target.classList.contains("btn-mas") && item.cantidad < buscarProducto(item.id).stock) item.cantidad++;
        if (evento.target.classList.contains("btn-menos") && item.cantidad > 1) item.cantidad--;
        if (evento.target.classList.contains("btn-quitar")) carrito.splice(carrito.indexOf(item), 1);
        guardarCarrito(carrito);
        pintar();
    });
    pintar();
}

// ---------- 8. Pago (M05, RF06) ----------

function paginaPago() {
    const formulario = document.getElementById("formPago");
    if (!formulario) return;

    const carrito = leerCarrito();
    let subtotal = 0;
    let unidades = 0;
    carrito.forEach(function (item) {
        subtotal += buscarProducto(item.id).precio * item.cantidad;
        unidades += item.cantidad;
    });
    document.getElementById("resumenUnidades").textContent = unidades + " producto(s)";
    document.getElementById("resumenSubtotal").textContent = precio(subtotal);
    document.getElementById("resumenEnvio").textContent = precio(ENVIO);
    document.getElementById("resumenTotal").textContent = precio(subtotal + ENVIO);

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        if (leerCarrito().length === 0) {
            mostrarAviso("Tu carrito está vacío. Agrega productos antes de pagar.");
            return;
        }
        const metodo = document.querySelector('input[name="metodo"]:checked');
        const ok = [
            marcarCampo("direccion", document.getElementById("direccion").value.trim().length >= 5, "Escribe la dirección de entrega. Ej: Calle 45 # 13-20"),
            marcarCampo("ciudad", document.getElementById("ciudad").value !== "", "Selecciona la ciudad de entrega."),
            marcarCampo("telefono", /^[0-9]{10}$/.test(document.getElementById("telefono").value), "El celular debe tener 10 números, sin espacios."),
            marcarCampo("metodo", metodo !== null, "Elige cómo quieres pagar.")
        ];
        if (ok.includes(false)) {
            document.querySelector(".is-invalid, [aria-invalid]").focus();
            return;
        }
        // Se guarda el pedido para mostrarlo en la página de compra exitosa
        localStorage.setItem("ultimoPedido", JSON.stringify({ numero: "SZ-1046", total: subtotal + ENVIO, metodo: metodo.value }));
        guardarCarrito([]);
        window.location.href = "compra-exitosa.html";
    });
}

// ---------- 9. Compra exitosa (M05b) ----------

function paginaCompraExitosa() {
    const zona = document.getElementById("datosPedido");
    if (!zona) return;
    const pedido = JSON.parse(localStorage.getItem("ultimoPedido"));
    if (!pedido) return;
    zona.innerHTML = "Pedido <strong>" + pedido.numero + "</strong> · Total pagado <strong>" + precio(pedido.total) +
        "</strong> · Pago con " + pedido.metodo;
}

// ---------- 10. Mostrar u ocultar la contraseña ----------

function mostrarContrasena() {
    const boton = document.getElementById("btnMostrar");
    if (!boton) return;
    boton.addEventListener("click", function () {
        const campo = document.getElementById("contrasena");
        const oculta = campo.type === "password";
        campo.type = oculta ? "text" : "password";
        boton.textContent = oculta ? "Ocultar" : "Mostrar";
        boton.setAttribute("aria-pressed", oculta);
    });
}

// ---------- 11. Iniciar sesión (M06, RF02) ----------

function validarInicioSesion() {
    const formulario = document.getElementById("formIngreso");
    if (!formulario) return;
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        const ok = [
            marcarCampo("correo", /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(document.getElementById("correo").value), "Escribe un correo válido. Ej: usuario@correo.com"),
            marcarCampo("contrasena", document.getElementById("contrasena").value.length >= 8, "La contraseña tiene mínimo 8 caracteres.")
        ];
        if (ok.includes(false)) {
            document.querySelector(".is-invalid").focus();
            return;
        }
        window.location.href = "mis-pedidos.html";
    });
}

// ---------- 12. Registro (M07, RF01 y RF11) ----------

function validarRegistro() {
    const formulario = document.getElementById("formRegistro");
    if (!formulario) return;

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        const errores = [];
        const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/;

        function revisar(id, correcto, mensaje) {
            if (!marcarCampo(id, correcto, mensaje)) {
                const nombre = document.getElementById(id).dataset.nombre;
                errores.push('<a href="#' + id + '">' + nombre + "</a>: " + mensaje);
            }
        }

        const valor = function (id) { return document.getElementById(id).value.trim(); };
        revisar("nombres", soloLetras.test(valor("nombres")), "Escribe tus nombres usando solo letras.");
        revisar("apellidos", soloLetras.test(valor("apellidos")), "Escribe tus apellidos usando solo letras.");
        revisar("cedula", /^[0-9]{6,10}$/.test(valor("cedula")), "Escribe solo números, entre 6 y 10 dígitos. Ej: 1023456789");
        revisar("correo", /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(valor("correo")), "Escribe un correo válido. Ej: nombre@correo.com");
        revisar("contrasena", valor("contrasena").length >= 8, "La contraseña debe tener mínimo 8 caracteres.");
        revisar("aceptoDatos", document.getElementById("aceptoDatos").checked, "Debes aceptar la política de tratamiento de datos.");

        const resumen = document.getElementById("resumenErrores");
        if (errores.length > 0) {
            resumen.innerHTML = "<strong>No pudimos crear tu cuenta.</strong> Corrige " + errores.length +
                " error(es):<ul class='mb-0'><li>" + errores.join("</li><li>") + "</li></ul>";
            resumen.classList.remove("d-none");
            document.getElementById("registroExitoso").classList.add("d-none");
            resumen.focus();
        } else {
            resumen.classList.add("d-none");
            document.getElementById("registroExitoso").classList.remove("d-none");
            formulario.reset();
        }
    });
}

// ---------- 13. Mis pedidos (M08, RF07) ----------

function paginaMisPedidos() {
    const tabla = document.getElementById("tablaPedidos");
    if (!tabla) return;
    tabla.querySelector("tbody").innerHTML = pedidos.map(function (p) {
        let accion = '<span class="small">En camino</span>';
        if (p.estado === "Entregado") {
            accion = '<a href="devolucion.html?pedido=' + p.id + '" class="text-reset fw-bold">Solicitar devolución</a>';
        }
        return "<tr><td>" + p.id + '</td><td class="d-none d-md-table-cell">' + p.fecha + "</td><td>" + precio(p.total) +
            "</td><td>" + p.estado + '<div class="avance mt-1" role="progressbar" aria-label="Avance del pedido" aria-valuenow="' +
            p.avance + '" aria-valuemin="0" aria-valuemax="100"><div style="width:' + p.avance + '%"></div></div></td><td>' +
            accion + "</td></tr>";
    }).join("");
}

// ---------- 14. Devolución (M09, RF08) ----------

function validarDevolucion() {
    const formulario = document.getElementById("formDevolucion");
    if (!formulario) return;

    const numero = new URLSearchParams(window.location.search).get("pedido") || "SZ-0988";
    const pedido = pedidos.find(function (p) { return p.id === numero; }) || pedidos[1];
    document.getElementById("datosDevolucion").innerHTML = "Pedido <strong>" + pedido.id + "</strong> · " +
        pedido.producto + " · Comprado el " + pedido.fecha;

    const foto = document.getElementById("fotoEvidencia");
    foto.addEventListener("change", function () {
        if (foto.files[0]) document.getElementById("nombreArchivo").textContent = "✓ " + foto.files[0].name + " seleccionada.";
    });

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        const archivo = foto.files[0];
        const ok = [
            marcarCampo("motivo", document.getElementById("motivo").value !== "", "Selecciona el motivo de la devolución."),
            marcarCampo("descripcionProblema", document.getElementById("descripcionProblema").value.trim().length >= 10, "Describe el problema con al menos 10 caracteres."),
            marcarCampo("fotoEvidencia", archivo !== undefined && archivo.size <= 5 * 1024 * 1024, "Adjunta una foto JPG o PNG de máximo 5 MB.")
        ];
        if (ok.includes(false)) {
            document.querySelector(".is-invalid").focus();
            return;
        }
        formulario.classList.add("d-none");
        document.getElementById("devolucionEnviada").classList.remove("d-none");
    });
}
