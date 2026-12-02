package com.skatezone.catalogo.conexion;

import java.io.IOException;
import java.io.InputStream;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.Properties;

/**
 * Abre la conexión con la base de datos PostgreSQL de SkateZone usando JDBC.
 * Los datos se leen del archivo config.properties que está en src/main/resources.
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
        try {
            // En una aplicación web el driver se debe cargar de forma explícita
            Class.forName("org.postgresql.Driver");
        } catch (ClassNotFoundException error) {
            throw new SQLException("No se encontró el driver JDBC de PostgreSQL.");
        }
        return DriverManager.getConnection(configuracion.getProperty("bd.url"),
                configuracion.getProperty("bd.usuario"), configuracion.getProperty("bd.clave"));
    }

    private static Properties leerConfiguracion() throws SQLException {
        Properties configuracion = new Properties();
        try (InputStream archivo = ConexionBD.class.getClassLoader().getResourceAsStream(ARCHIVO_CONFIGURACION)) {
            if (archivo == null) {
                throw new SQLException("No se encontró " + ARCHIVO_CONFIGURACION
                        + ". Cópielo desde config.properties.ejemplo y escriba sus datos.");
            }
            configuracion.load(archivo);
        } catch (IOException error) {
            throw new SQLException("No se pudo leer " + ARCHIVO_CONFIGURACION + ".");
        }
        return configuracion;
    }
}
