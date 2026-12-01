-- Pruebas: cada sentencia DEBE fallar porque viola una regla de integridad
\echo '--- P1. Cédula repetida (UNIQUE)'
INSERT INTO usuario (nombres, apellidos, cedula, fecha_nacimiento, correo, contrasena_hash)
VALUES ('Pedro', 'Rojas', '1023456789', '2000-01-01', 'pedro@correo.com', 'hash');

\echo '--- P2. Cédula con letras (CHECK)'
INSERT INTO usuario (nombres, apellidos, cedula, fecha_nacimiento, correo, contrasena_hash)
VALUES ('Pedro', 'Rojas', '10A3456', '2000-01-01', 'pedro@correo.com', 'hash');

\echo '--- P3. Stock negativo (CHECK)'
UPDATE producto SET stock = -1 WHERE id_producto = 1;

\echo '--- P4. Pedido de un usuario que no existe (FOREIGN KEY)'
INSERT INTO pedido (id_usuario, id_ciudad, direccion_envio) VALUES (99, 1, 'Calle 1 # 2-3');

\echo '--- P5. Mismo producto dos veces en el pedido (PK compuesta)'
INSERT INTO detalle_pedido VALUES (1, 1, 1, 250000);

\echo '--- P6. Segunda devolución para el mismo pedido (UNIQUE 1 a 0..1)'
INSERT INTO devolucion (id_pedido, motivo, foto_evidencia) VALUES (1, 'Otro motivo', 'foto.jpg');

\echo '--- P7. Borrar una categoría que tiene productos (ON DELETE RESTRICT)'
DELETE FROM categoria WHERE id_categoria = 1;

\echo '--- P8. El usuario de reportes intenta leer las contraseñas (GRANT)'
SET ROLE skz_reportes;
SELECT correo, contrasena_hash FROM usuario;
RESET ROLE;

\echo '--- P9. El backend intenta borrar un pago (no tiene permiso DELETE)'
SET ROLE skz_backend;
DELETE FROM pago WHERE id_pago = 1;
RESET ROLE;

\echo '--- P10. El usuario de reportes sí puede ver las ventas (sin datos personales)'
SET ROLE skz_reportes;
SELECT * FROM vista_ventas;
RESET ROLE;
