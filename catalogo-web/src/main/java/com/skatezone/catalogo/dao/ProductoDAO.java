package com.skatezone.catalogo.dao;

import com.skatezone.catalogo.conexion.ConexionBD;
import com.skatezone.catalogo.modelo.Producto;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

/**
 * Operaciones CRUD y búsqueda de la tabla producto (RF03 Consultar catálogo y RF09 Gestionar productos).
 * Todas las consultas usan PreparedStatement para evitar la inyección SQL.
 */
public class ProductoDAO {

    private static final String SQL_INSERTAR =
            "INSERT INTO producto (id_categoria, nombre, marca, medida, precio, stock) "
            + "VALUES (?, ?, ?, ?, ?, ?) RETURNING id_producto";
    private static final String SQL_LISTAR =
            "SELECT p.id_producto, p.id_categoria, c.nombre AS categoria, p.nombre, p.marca, "
            + "p.medida, p.precio, p.stock FROM producto p "
            + "JOIN categoria c ON c.id_categoria = p.id_categoria ORDER BY p.id_producto";
    private static final String SQL_BUSCAR_POR_ID =
            "SELECT p.id_producto, p.id_categoria, c.nombre AS categoria, p.nombre, p.marca, "
            + "p.medida, p.precio, p.stock FROM producto p "
            + "JOIN categoria c ON c.id_categoria = p.id_categoria WHERE p.id_producto = ?";
    private static final String SQL_BUSCAR =
            "SELECT p.id_producto, p.id_categoria, c.nombre AS categoria, p.nombre, p.marca, "
            + "p.medida, p.precio, p.stock FROM producto p "
            + "JOIN categoria c ON c.id_categoria = p.id_categoria "
            + "WHERE (p.nombre ILIKE ? OR p.marca ILIKE ?) AND (? = 0 OR p.id_categoria = ?) "
            + "ORDER BY p.id_producto";
    private static final String SQL_ACTUALIZAR =
            "UPDATE producto SET id_categoria = ?, nombre = ?, marca = ?, medida = ?, precio = ?, stock = ? "
            + "WHERE id_producto = ?";
    private static final String SQL_ELIMINAR = "DELETE FROM producto WHERE id_producto = ?";

    /**
     * Inserta un producto nuevo (Create).
     *
     * @param producto datos del producto
     * @return id asignado por la base de datos
     * @throws SQLException si falla la inserción
     */
    public int insertar(Producto producto) throws SQLException {
        try (Connection conexion = ConexionBD.obtenerConexion();
                PreparedStatement sentencia = conexion.prepareStatement(SQL_INSERTAR)) {
            sentencia.setInt(1, producto.getIdCategoria());
            sentencia.setString(2, producto.getNombre());
            sentencia.setString(3, producto.getMarca());
            sentencia.setString(4, producto.getMedida());
            sentencia.setDouble(5, producto.getPrecio());
            sentencia.setInt(6, producto.getStock());
            try (ResultSet resultado = sentencia.executeQuery()) {
                resultado.next();
                return resultado.getInt("id_producto");
            }
        }
    }

    /**
     * Lista todos los productos con su categoría (Read).
     *
     * @return lista de productos
     * @throws SQLException si falla la consulta
     */
    public List<Producto> listar() throws SQLException {
        List<Producto> productos = new ArrayList<>();
        try (Connection conexion = ConexionBD.obtenerConexion();
                PreparedStatement sentencia = conexion.prepareStatement(SQL_LISTAR);
                ResultSet resultado = sentencia.executeQuery()) {
            while (resultado.next()) {
                productos.add(convertirFila(resultado));
            }
        }
        return productos;
    }

    /**
     * Busca un producto por su id (Read).
     *
     * @param idProducto id del producto
     * @return el producto o null si no existe
     * @throws SQLException si falla la consulta
     */
    public Producto buscarPorId(int idProducto) throws SQLException {
        try (Connection conexion = ConexionBD.obtenerConexion();
                PreparedStatement sentencia = conexion.prepareStatement(SQL_BUSCAR_POR_ID)) {
            sentencia.setInt(1, idProducto);
            try (ResultSet resultado = sentencia.executeQuery()) {
                return resultado.next() ? convertirFila(resultado) : null;
            }
        }
    }

    /**
     * Busca productos por nombre o marca y, si se indica, por categoría (RF03).
     *
     * @param texto parte del nombre o de la marca (puede estar vacío)
     * @param idCategoria id de la categoría o 0 para todas
     * @return productos que cumplen el filtro
     * @throws SQLException si falla la consulta
     */
    public List<Producto> buscar(String texto, int idCategoria) throws SQLException {
        List<Producto> productos = new ArrayList<>();
        String patron = "%" + texto.trim() + "%";
        try (Connection conexion = ConexionBD.obtenerConexion();
                PreparedStatement sentencia = conexion.prepareStatement(SQL_BUSCAR)) {
            sentencia.setString(1, patron);
            sentencia.setString(2, patron);
            sentencia.setInt(3, idCategoria);
            sentencia.setInt(4, idCategoria);
            try (ResultSet resultado = sentencia.executeQuery()) {
                while (resultado.next()) {
                    productos.add(convertirFila(resultado));
                }
            }
        }
        return productos;
    }

    /**
     * Actualiza todos los datos de un producto (Update).
     *
     * @param producto producto con los datos nuevos y su id
     * @return true si se actualizó una fila
     * @throws SQLException si falla la actualización
     */
    public boolean actualizar(Producto producto) throws SQLException {
        try (Connection conexion = ConexionBD.obtenerConexion();
                PreparedStatement sentencia = conexion.prepareStatement(SQL_ACTUALIZAR)) {
            sentencia.setInt(1, producto.getIdCategoria());
            sentencia.setString(2, producto.getNombre());
            sentencia.setString(3, producto.getMarca());
            sentencia.setString(4, producto.getMedida());
            sentencia.setDouble(5, producto.getPrecio());
            sentencia.setInt(6, producto.getStock());
            sentencia.setInt(7, producto.getIdProducto());
            return sentencia.executeUpdate() == 1;
        }
    }

    /**
     * Elimina un producto (Delete).
     *
     * @param idProducto id del producto
     * @return true si se eliminó una fila
     * @throws SQLException si falla la eliminación (por ejemplo, si el producto tiene pedidos)
     */
    public boolean eliminar(int idProducto) throws SQLException {
        try (Connection conexion = ConexionBD.obtenerConexion();
                PreparedStatement sentencia = conexion.prepareStatement(SQL_ELIMINAR)) {
            sentencia.setInt(1, idProducto);
            return sentencia.executeUpdate() == 1;
        }
    }

    private Producto convertirFila(ResultSet resultado) throws SQLException {
        Producto producto = new Producto();
        producto.setIdProducto(resultado.getInt("id_producto"));
        producto.setIdCategoria(resultado.getInt("id_categoria"));
        producto.setNombreCategoria(resultado.getString("categoria"));
        producto.setNombre(resultado.getString("nombre"));
        producto.setMarca(resultado.getString("marca"));
        producto.setMedida(resultado.getString("medida"));
        producto.setPrecio(resultado.getDouble("precio"));
        producto.setStock(resultado.getInt("stock"));
        return producto;
    }
}
