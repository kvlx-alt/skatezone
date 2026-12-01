-- Datos de ejemplo (los mismos productos de las maquetas)
INSERT INTO departamento (nombre) VALUES ('Cundinamarca'), ('Antioquia'), ('Valle del Cauca');

INSERT INTO ciudad (id_departamento, nombre) VALUES
    (1, 'Bogotá'), (1, 'Soacha'), (2, 'Medellín'), (3, 'Cali');

INSERT INTO usuario (nombres, apellidos, cedula, fecha_nacimiento, correo, contrasena_hash, telefono, rol) VALUES
    ('Laura', 'Gómez Ruiz', '1023456789', '2001-04-15', 'laura.gomez@correo.com',
     '$2b$10$Xq3...hash-bcrypt...', '3001234567', 'cliente'),
    ('Andrés', 'Pérez Mora', '80123456', '1998-09-02', 'andres.perez@correo.com',
     '$2b$10$Lm8...hash-bcrypt...', '3109876543', 'cliente'),
    ('Admin', 'SkateZone', '1000000001', '1995-01-20', 'admin@skatezone.co',
     '$2b$10$Ab1...hash-bcrypt...', NULL, 'administrador');

INSERT INTO categoria (nombre, descripcion) VALUES
    ('Tablas', 'Tablas de maple para street y park'),
    ('Ruedas', 'Ruedas de uretano de diferentes durezas'),
    ('Trucks', 'Ejes de aluminio'),
    ('Accesorios', 'Lijas, rodamientos y tornillería');

INSERT INTO producto (id_categoria, nombre, marca, medida, precio, stock) VALUES
    (1, 'Tabla Element', 'Element', '8.0"', 250000, 12),
    (2, 'Ruedas Spitfire', 'Spitfire', '52 mm', 180000, 20),
    (3, 'Trucks Independent', 'Independent', '139 mm', 320000, 8),
    (4, 'Lija Mob Grip', 'Mob', '9" x 33"', 35000, 30);

INSERT INTO carrito (id_usuario) VALUES (1);
INSERT INTO item_carrito (id_carrito, id_producto, cantidad) VALUES (1, 3, 1), (1, 4, 2);

INSERT INTO pedido (id_usuario, id_ciudad, direccion_envio, estado) VALUES
    (1, 1, 'Calle 45 # 13-20', 'entregado'),
    (2, 3, 'Carrera 70 # 32-15', 'pagado');

INSERT INTO detalle_pedido (id_pedido, id_producto, cantidad, precio_unitario) VALUES
    (1, 1, 1, 250000), (1, 2, 1, 180000),
    (2, 4, 2, 35000);

INSERT INTO pago (id_pedido, metodo, estado, monto, referencia_mp, fecha_pago) VALUES
    (1, 'tarjeta', 'aprobado', 430000, 'MP-1001', NOW()),
    (2, 'PSE', 'aprobado', 70000, 'MP-1002', NOW());

INSERT INTO devolucion (id_pedido, motivo, foto_evidencia) VALUES
    (1, 'La tabla llegó con una grieta en la punta', 'devoluciones/pedido1.jpg');
