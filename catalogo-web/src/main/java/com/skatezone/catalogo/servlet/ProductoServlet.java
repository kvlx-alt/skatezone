package com.skatezone.catalogo.servlet;

import com.skatezone.catalogo.dao.CategoriaDAO;
import com.skatezone.catalogo.dao.ProductoDAO;
import com.skatezone.catalogo.modelo.Producto;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.sql.SQLException;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Servlet del catálogo y la gestión de productos (RF03 y RF09).
 * GET: muestra el catálogo con su buscador y los formularios. POST: guarda y elimina productos.
 */
@WebServlet("/productos")
public class ProductoServlet extends HttpServlet {

    private static final String VISTA_LISTA = "/WEB-INF/vistas/lista.jsp";
    private static final String VISTA_FORMULARIO = "/WEB-INF/vistas/formulario.jsp";
    private static final String CODIGO_LLAVE_FORANEA = "23503";

    private final ProductoDAO productoDao = new ProductoDAO();
    private final CategoriaDAO categoriaDao = new CategoriaDAO();

    /** Peticiones GET: listar y buscar (formulario GET), abrir el formulario de nuevo o de edición. */
    @Override
    protected void doGet(HttpServletRequest peticion, HttpServletResponse respuesta)
            throws ServletException, IOException {
        String accion = valorTexto(peticion.getParameter("accion"));
        try {
            switch (accion) {
                case "nuevo" -> mostrarFormulario(peticion, respuesta, new Producto());
                case "editar" -> editarProducto(peticion, respuesta);
                default -> listarProductos(peticion, respuesta);
            }
        } catch (SQLException error) {
            throw new ServletException("No se pudo consultar la base de datos.", error);
        }
    }

    /** Peticiones POST: guardar (insertar o actualizar) y eliminar productos. */
    @Override
    protected void doPost(HttpServletRequest peticion, HttpServletResponse respuesta)
            throws ServletException, IOException {
        peticion.setCharacterEncoding("UTF-8");
        String accion = valorTexto(peticion.getParameter("accion"));
        try {
            if (accion.equals("eliminar")) {
                eliminarProducto(peticion, respuesta);
            } else {
                guardarProducto(peticion, respuesta);
            }
        } catch (SQLException error) {
            throw new ServletException("No se pudo guardar en la base de datos.", error);
        }
    }

    private void listarProductos(HttpServletRequest peticion, HttpServletResponse respuesta)
            throws SQLException, ServletException, IOException {
        String buscar = valorTexto(peticion.getParameter("buscar"));
        int idCategoria = convertirEntero(peticion.getParameter("categoria"), 0);
        peticion.setAttribute("productos", productoDao.buscar(buscar, idCategoria));
        peticion.setAttribute("categorias", categoriaDao.listar());
        peticion.setAttribute("buscar", buscar);
        peticion.setAttribute("categoriaElegida", idCategoria);
        peticion.getRequestDispatcher(VISTA_LISTA).forward(peticion, respuesta);
    }

    private void editarProducto(HttpServletRequest peticion, HttpServletResponse respuesta)
            throws SQLException, ServletException, IOException {
        Producto producto = productoDao.buscarPorId(convertirEntero(peticion.getParameter("id"), 0));
        if (producto == null) {
            respuesta.sendRedirect("productos?mensaje=no_existe");
            return;
        }
        mostrarFormulario(peticion, respuesta, producto);
    }

    private void mostrarFormulario(HttpServletRequest peticion, HttpServletResponse respuesta, Producto producto)
            throws SQLException, ServletException, IOException {
        peticion.setAttribute("producto", producto);
        peticion.setAttribute("categorias", categoriaDao.listar());
        peticion.getRequestDispatcher(VISTA_FORMULARIO).forward(peticion, respuesta);
    }

    private void guardarProducto(HttpServletRequest peticion, HttpServletResponse respuesta)
            throws SQLException, ServletException, IOException {
        Producto producto = new Producto();
        producto.setIdProducto(convertirEntero(peticion.getParameter("idProducto"), 0));
        producto.setIdCategoria(convertirEntero(peticion.getParameter("idCategoria"), 0));
        producto.setNombre(valorTexto(peticion.getParameter("nombre")));
        producto.setMarca(valorTexto(peticion.getParameter("marca")));
        producto.setMedida(valorTexto(peticion.getParameter("medida")));

        // Validación en el servidor con mensajes claros (RF11)
        Map<String, String> errores = new LinkedHashMap<>();
        if (producto.getIdCategoria() == 0) {
            errores.put("idCategoria", "Seleccione una categoría.");
        }
        if (producto.getNombre().length() < 3) {
            errores.put("nombre", "Escriba el nombre del producto (mínimo 3 letras).");
        }
        if (producto.getMarca().isEmpty()) {
            errores.put("marca", "Escriba la marca.");
        }
        double precio = convertirDecimal(peticion.getParameter("precio"));
        if (precio <= 0) {
            errores.put("precio", "Escriba el precio solo con números y mayor que 0. Ej: 250000");
        }
        int stock = convertirEntero(peticion.getParameter("stock"), -1);
        if (stock < 0) {
            errores.put("stock", "Escriba el stock como un número entero (0 o más).");
        }
        producto.setPrecio(Math.max(precio, 0));
        producto.setStock(Math.max(stock, 0));

        if (!errores.isEmpty()) {
            peticion.setAttribute("errores", errores);
            peticion.setAttribute("valorPrecio", valorTexto(peticion.getParameter("precio")));
            peticion.setAttribute("valorStock", valorTexto(peticion.getParameter("stock")));
            respuesta.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            mostrarFormulario(peticion, respuesta, producto);
            return;
        }
        if (producto.getIdProducto() == 0) {
            productoDao.insertar(producto);
            respuesta.sendRedirect("productos?mensaje=creado");
        } else {
            productoDao.actualizar(producto);
            respuesta.sendRedirect("productos?mensaje=actualizado");
        }
    }

    private void eliminarProducto(HttpServletRequest peticion, HttpServletResponse respuesta)
            throws SQLException, IOException {
        int idProducto = convertirEntero(peticion.getParameter("idProducto"), 0);
        try {
            productoDao.eliminar(idProducto);
            respuesta.sendRedirect("productos?mensaje=eliminado");
        } catch (SQLException error) {
            if (!CODIGO_LLAVE_FORANEA.equals(error.getSQLState())) {
                throw error;
            }
            respuesta.sendRedirect("productos?mensaje=tiene_pedidos");
        }
    }

    // ---------- Conversión segura de los datos del formulario ----------

    private String valorTexto(String valor) {
        return valor == null ? "" : valor.trim();
    }

    private int convertirEntero(String valor, int valorPorDefecto) {
        try {
            return Integer.parseInt(valorTexto(valor));
        } catch (NumberFormatException error) {
            return valorPorDefecto;
        }
    }

    private double convertirDecimal(String valor) {
        try {
            return Double.parseDouble(valorTexto(valor));
        } catch (NumberFormatException error) {
            return -1;
        }
    }
}
