-- =========================================================
-- Esquema de seguridad de la base de datos SkateZone
-- =========================================================

-- 1. Nadie tiene permisos por defecto
REVOKE ALL ON SCHEMA public FROM PUBLIC;
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM PUBLIC;

-- 2. Roles (grupos de permisos)
CREATE ROLE rol_administrador;
CREATE ROLE rol_aplicacion;
CREATE ROLE rol_consulta;

-- 3. Permisos de cada rol
-- Administrador de la base de datos: control total
GRANT USAGE ON SCHEMA public TO rol_administrador;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO rol_administrador;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO rol_administrador;

-- Backend Node.js: solo lo que necesita la tienda
GRANT USAGE ON SCHEMA public TO rol_aplicacion, rol_consulta;
GRANT SELECT ON departamento, ciudad, categoria, producto TO rol_aplicacion;
GRANT SELECT, INSERT, UPDATE ON usuario, carrito, pedido, pago, devolucion TO rol_aplicacion;
GRANT SELECT, INSERT, UPDATE, DELETE ON item_carrito TO rol_aplicacion;
GRANT SELECT, INSERT ON detalle_pedido, intento_acceso TO rol_aplicacion;
GRANT UPDATE (stock) ON producto TO rol_aplicacion;
GRANT SELECT ON vista_total_pedido TO rol_aplicacion;
GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO rol_aplicacion;

-- Reportes de ventas: solo lectura y sin datos personales
CREATE VIEW vista_ventas AS
SELECT v.id_pedido, v.fecha_pedido, v.estado, v.total, c.nombre AS ciudad
FROM vista_total_pedido v
JOIN pedido p ON p.id_pedido = v.id_pedido
JOIN ciudad c ON c.id_ciudad = p.id_ciudad;
GRANT SELECT ON vista_ventas, categoria, producto TO rol_consulta;

-- 4. Usuarios de conexión (cada uno con su rol)
-- Las contraseñas son solo de ejemplo para la base de datos de pruebas: cámbielas en un servidor real.
CREATE USER skz_admin    WITH PASSWORD 'Cambiar_Admin_2026';
CREATE USER skz_backend  WITH PASSWORD 'Cambiar_Backend_2026';
CREATE USER skz_reportes WITH PASSWORD 'Cambiar_Reportes_2026';
GRANT rol_administrador TO skz_admin;
GRANT rol_aplicacion    TO skz_backend;
GRANT rol_consulta      TO skz_reportes;
