package com.skatezone.inventario.vista;

import com.skatezone.inventario.dao.CategoriaDAO;
import com.skatezone.inventario.dao.ProductoDAO;
import com.skatezone.inventario.modelo.Categoria;
import com.skatezone.inventario.modelo.Producto;
import java.sql.SQLException;
import java.text.NumberFormat;
import java.util.List;
import java.util.Locale;
import java.util.Scanner;

/** Menú de consola del módulo de gestión de productos (RF09) con mensajes claros (RF11). */
public class MenuProductos {

    private static final String CODIGO_LLAVE_FORANEA = "23503";

    private final Scanner teclado = new Scanner(System.in, "UTF-8");
    private final ProductoDAO productoDao = new ProductoDAO();
    private final CategoriaDAO categoriaDao = new CategoriaDAO();
    private final NumberFormat formatoPesos = NumberFormat.getCurrencyInstance(new Locale("es", "CO"));

    public MenuProductos() {
        formatoPesos.setMaximumFractionDigits(0);
    }

    /** Muestra el menú hasta que el usuario elija salir. */
    public void mostrar() {
        int opcion;
        do {
            System.out.println();
            System.out.println("===== SkateZone Inventario - Gestión de productos =====");
            System.out.println("1. Listar productos");
            System.out.println("2. Buscar producto por id");
            System.out.println("3. Agregar producto");
            System.out.println("4. Actualizar producto");
            System.out.println("5. Eliminar producto");
            System.out.println("0. Salir");
            opcion = leerEntero("Elija una opción: ");
            try {
                ejecutarOpcion(opcion);
            } catch (SQLException error) {
                mostrarErrorBaseDatos(error);
            }
        } while (opcion != 0);
    }

    private void ejecutarOpcion(int opcion) throws SQLException {
        switch (opcion) {
            case 1 -> listarProductos();
            case 2 -> buscarProducto();
            case 3 -> agregarProducto();
            case 4 -> actualizarProducto();
            case 5 -> eliminarProducto();
            case 0 -> System.out.println("Hasta pronto.");
            default -> System.out.println("! Opción no válida. Escriba un número del 0 al 5.");
        }
    }

    private void listarProductos() throws SQLException {
        List<Producto> productos = productoDao.listar();
        System.out.printf("%-4s %-12s %-24s %-12s %-10s %12s %6s%n",
                "ID", "Categoría", "Nombre", "Marca", "Medida", "Precio", "Stock");
        for (Producto producto : productos) {
            mostrarFila(producto);
        }
        System.out.println(productos.size() + " producto(s) encontrados.");
    }

    private void buscarProducto() throws SQLException {
        int idProducto = leerEntero("Id del producto: ");
        Producto producto = productoDao.buscarPorId(idProducto);
        if (producto == null) {
            System.out.println("! No existe un producto con el id " + idProducto + ".");
            return;
        }
        mostrarFila(producto);
    }

    private void agregarProducto() throws SQLException {
        mostrarCategorias();
        Producto producto = new Producto();
        producto.setIdCategoria(leerEntero("Id de la categoría: "));
        producto.setNombre(leerTexto("Nombre: "));
        producto.setMarca(leerTexto("Marca: "));
        producto.setMedida(leerTexto("Medida: "));
        producto.setPrecio(leerPrecio("Precio (sin puntos): "));
        producto.setStock(leerStock("Stock: "));
        int idNuevo = productoDao.insertar(producto);
        System.out.println("✓ Producto agregado con el id " + idNuevo + ".");
    }

    private void actualizarProducto() throws SQLException {
        int idProducto = leerEntero("Id del producto a actualizar: ");
        Producto producto = productoDao.buscarPorId(idProducto);
        if (producto == null) {
            System.out.println("! No existe un producto con el id " + idProducto + ".");
            return;
        }
        mostrarFila(producto);
        System.out.println("Escriba el dato nuevo o presione Enter para dejar el actual.");
        String precio = leerOpcional("Precio [" + (long) producto.getPrecio() + "]: ");
        if (!precio.isEmpty()) {
            producto.setPrecio(convertirPrecio(precio));
        }
        String stock = leerOpcional("Stock [" + producto.getStock() + "]: ");
        if (!stock.isEmpty()) {
            producto.setStock(convertirStock(stock));
        }
        if (productoDao.actualizar(producto)) {
            System.out.println("✓ Producto actualizado.");
            mostrarFila(productoDao.buscarPorId(idProducto));
        }
    }

    private void eliminarProducto() throws SQLException {
        int idProducto = leerEntero("Id del producto a eliminar: ");
        Producto producto = productoDao.buscarPorId(idProducto);
        if (producto == null) {
            System.out.println("! No existe un producto con el id " + idProducto + ".");
            return;
        }
        String confirmacion = leerTexto("¿Eliminar \"" + producto.getNombre() + "\"? (s/n): ");
        if (confirmacion.equalsIgnoreCase("s") && productoDao.eliminar(idProducto)) {
            System.out.println("✓ Producto eliminado.");
        } else {
            System.out.println("No se eliminó el producto.");
        }
    }

    private void mostrarCategorias() throws SQLException {
        System.out.println("Categorías:");
        for (Categoria categoria : categoriaDao.listar()) {
            System.out.println("  " + categoria.getIdCategoria() + ". " + categoria.getNombre());
        }
    }

    private void mostrarFila(Producto producto) {
        System.out.printf("%-4d %-12s %-24s %-12s %-10s %12s %6d%n", producto.getIdProducto(),
                producto.getNombreCategoria(), producto.getNombre(), producto.getMarca(),
                producto.getMedida(), formatoPesos.format(producto.getPrecio()), producto.getStock());
    }

    private void mostrarErrorBaseDatos(SQLException error) {
        if (CODIGO_LLAVE_FORANEA.equals(error.getSQLState())) {
            System.out.println("! No se puede completar la operación: el producto tiene pedidos "
                    + "o la categoría no existe.");
        } else {
            System.out.println("! Error con la base de datos: " + error.getMessage());
        }
    }

    // ---------- Lectura de datos con validación (RF11) ----------

    private String leerOpcional(String mensaje) {
        System.out.print(mensaje);
        return teclado.nextLine().trim();
    }

    private String leerTexto(String mensaje) {
        String texto = leerOpcional(mensaje);
        while (texto.isEmpty()) {
            System.out.println("! Este dato es obligatorio.");
            texto = leerOpcional(mensaje);
        }
        return texto;
    }

    private int leerEntero(String mensaje) {
        while (true) {
            try {
                return Integer.parseInt(leerOpcional(mensaje));
            } catch (NumberFormatException error) {
                System.out.println("! Escriba solo números.");
            }
        }
    }

    private double leerPrecio(String mensaje) {
        while (true) {
            try {
                return convertirPrecio(leerOpcional(mensaje));
            } catch (IllegalArgumentException error) {
                System.out.println("! " + error.getMessage());
            }
        }
    }

    private int leerStock(String mensaje) {
        while (true) {
            try {
                return convertirStock(leerOpcional(mensaje));
            } catch (IllegalArgumentException error) {
                System.out.println("! " + error.getMessage());
            }
        }
    }

    private double convertirPrecio(String texto) {
        try {
            double precio = Double.parseDouble(texto);
            if (precio <= 0) {
                throw new IllegalArgumentException("El precio debe ser mayor que 0.");
            }
            return precio;
        } catch (NumberFormatException error) {
            throw new IllegalArgumentException("Escriba el precio solo con números. Ej: 250000");
        }
    }

    private int convertirStock(String texto) {
        try {
            int stock = Integer.parseInt(texto);
            if (stock < 0) {
                throw new IllegalArgumentException("El stock no puede ser negativo.");
            }
            return stock;
        } catch (NumberFormatException error) {
            throw new IllegalArgumentException("Escriba el stock solo con números enteros.");
        }
    }
}
