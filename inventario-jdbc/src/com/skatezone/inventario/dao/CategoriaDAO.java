package com.skatezone.inventario.dao;

import com.skatezone.inventario.conexion.ConexionBD;
import com.skatezone.inventario.modelo.Categoria;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

/** Consultas a la tabla categoria. */
public class CategoriaDAO {

    private static final String SQL_LISTAR =
            "SELECT id_categoria, nombre FROM categoria ORDER BY id_categoria";

    /**
     * Lista todas las categorías.
     *
     * @return lista de categorías
     * @throws SQLException si falla la consulta
     */
    public List<Categoria> listar() throws SQLException {
        List<Categoria> categorias = new ArrayList<>();
        try (Connection conexion = ConexionBD.obtenerConexion();
                PreparedStatement sentencia = conexion.prepareStatement(SQL_LISTAR);
                ResultSet resultado = sentencia.executeQuery()) {
            while (resultado.next()) {
                categorias.add(new Categoria(resultado.getInt("id_categoria"), resultado.getString("nombre")));
            }
        }
        return categorias;
    }
}
