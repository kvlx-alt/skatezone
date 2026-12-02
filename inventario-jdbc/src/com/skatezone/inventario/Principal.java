package com.skatezone.inventario;

import com.skatezone.inventario.vista.MenuProductos;
import java.io.PrintStream;
import java.nio.charset.StandardCharsets;

/** Punto de inicio del módulo SkateZone Inventario (práctica JDBC). */
public class Principal {

    public static void main(String[] args) {
        // La consola muestra las tildes y la ñ correctamente
        System.setOut(new PrintStream(System.out, true, StandardCharsets.UTF_8));
        MenuProductos menu = new MenuProductos();
        menu.mostrar();
    }
}
