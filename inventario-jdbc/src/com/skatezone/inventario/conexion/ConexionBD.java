package com.skatezone.inventario.conexion;

import java.io.FileInputStream;
import java.io.IOException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.Properties;

/**
 * Abre la conexión con la base de datos PostgreSQL de SkateZone usando JDBC.
 * Los datos de conexión se leen del archivo config.properties.
 */
public class ConexionBD {

    private static final String ARCHIVO_CONFIGURACION = "config.properties";

    private ConexionBD() {
        // Clase de utilidad: no se crean objetos
    }

    /**
     * Crea una nueva conexión con la base de datos.
     *
     * @return conexión abierta
     * @throws SQLException si no se puede conectar
     */
    public static Connection obtenerConexion() throws SQLException {
        Properties configuracion = leerConfiguracion();
        String url = configuracion.getProperty("bd.url");
        String usuario = configuracion.getProperty("bd.usuario");
        String clave = configuracion.getProperty("bd.clave");
        return DriverManager.getConnection(url, usuario, clave);
    }

    private static Properties leerConfiguracion() throws SQLException {
        Properties configuracion = new Properties();
        try (FileInputStream archivo = new FileInputStream(ARCHIVO_CONFIGURACION)) {
            configuracion.load(archivo);
        } catch (IOException error) {
            throw new SQLException("No se encontró el archivo " + ARCHIVO_CONFIGURACION
                    + ". Cópielo desde config.properties.ejemplo y escriba sus datos.");
        }
        return configuracion;
    }
}
