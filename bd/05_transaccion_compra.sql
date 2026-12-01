-- Confirmar una compra: o se guarda todo, o no se guarda nada
BEGIN;
    INSERT INTO pedido (id_usuario, id_ciudad, direccion_envio)
    VALUES (1, 1, 'Calle 45 # 13-20');

    INSERT INTO detalle_pedido (id_pedido, id_producto, cantidad, precio_unitario)
    VALUES (currval('pedido_id_pedido_seq'), 3, 1, 320000);

    UPDATE producto SET stock = stock - 1 WHERE id_producto = 3;

    INSERT INTO pago (id_pedido, metodo, monto)
    VALUES (currval('pedido_id_pedido_seq'), 'tarjeta', 320000);

    UPDATE carrito SET estado = 'comprado' WHERE id_carrito = 1;
COMMIT;
-- Si cualquier paso falla (por ejemplo, stock negativo), se usa ROLLBACK
-- y la base de datos queda como estaba antes de empezar.
