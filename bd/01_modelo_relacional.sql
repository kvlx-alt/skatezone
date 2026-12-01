-- =========================================================
-- SkateZone - Modelo relacional normalizado (3FN)
-- Motor: PostgreSQL 15
-- Evidencia GA6-220501096-AA1-EV01
-- =========================================================

-- ---------- Ubicación (sale de la 3FN: ciudad -> departamento) ----------
CREATE TABLE departamento (
    id_departamento SERIAL PRIMARY KEY,
    nombre          VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE ciudad (
    id_ciudad       SERIAL PRIMARY KEY,
    id_departamento INTEGER NOT NULL,
    nombre          VARCHAR(80) NOT NULL,
    CONSTRAINT fk_ciudad_depto FOREIGN KEY (id_departamento)
        REFERENCES departamento(id_departamento) ON DELETE RESTRICT,
    CONSTRAINT uq_ciudad UNIQUE (id_departamento, nombre)
);

-- ---------- Módulo 1: Usuarios ----------
CREATE TABLE usuario (
    id_usuario       SERIAL PRIMARY KEY,
    nombres          VARCHAR(50)  NOT NULL,
    apellidos        VARCHAR(50)  NOT NULL,
    cedula           VARCHAR(10)  NOT NULL UNIQUE,
    fecha_nacimiento DATE         NOT NULL,
    correo           VARCHAR(150) NOT NULL UNIQUE,
    contrasena_hash  VARCHAR(255) NOT NULL,
    telefono         VARCHAR(10),
    rol              VARCHAR(20)  NOT NULL DEFAULT 'cliente',
    fecha_registro   TIMESTAMP    NOT NULL DEFAULT NOW(),
    activo           BOOLEAN      NOT NULL DEFAULT TRUE,
    CONSTRAINT chk_cedula   CHECK (cedula ~ '^[0-9]{6,10}$'),
    CONSTRAINT chk_correo   CHECK (correo LIKE '%_@_%._%'),
    CONSTRAINT chk_telefono CHECK (telefono ~ '^[0-9]{10}$'),
    CONSTRAINT chk_rol      CHECK (rol IN ('cliente', 'administrador'))
);

CREATE TABLE intento_acceso (
    id_intento SERIAL PRIMARY KEY,
    id_usuario INTEGER   NOT NULL,
    fecha_hora TIMESTAMP NOT NULL DEFAULT NOW(),
    exitoso    BOOLEAN   NOT NULL,
    CONSTRAINT fk_intento_usuario FOREIGN KEY (id_usuario)
        REFERENCES usuario(id_usuario) ON DELETE CASCADE
);

-- ---------- Módulo 2: Catálogo ----------
CREATE TABLE categoria (
    id_categoria SERIAL PRIMARY KEY,
    nombre       VARCHAR(60) NOT NULL UNIQUE,
    descripcion  VARCHAR(200)
);

CREATE TABLE producto (
    id_producto  SERIAL PRIMARY KEY,
    id_categoria INTEGER       NOT NULL,
    nombre       VARCHAR(120)  NOT NULL,
    descripcion  TEXT,
    marca        VARCHAR(60)   NOT NULL,
    medida       VARCHAR(20),
    precio       NUMERIC(10,2) NOT NULL,
    stock        INTEGER       NOT NULL DEFAULT 0,
    imagen_url   VARCHAR(300),
    activo       BOOLEAN       NOT NULL DEFAULT TRUE,
    CONSTRAINT fk_producto_categoria FOREIGN KEY (id_categoria)
        REFERENCES categoria(id_categoria) ON DELETE RESTRICT,
    CONSTRAINT chk_precio CHECK (precio > 0),
    CONSTRAINT chk_stock  CHECK (stock >= 0)
);

-- ---------- Módulo 3: Carrito ----------
CREATE TABLE carrito (
    id_carrito     SERIAL PRIMARY KEY,
    id_usuario     INTEGER     NOT NULL,
    fecha_creacion TIMESTAMP   NOT NULL DEFAULT NOW(),
    estado         VARCHAR(20) NOT NULL DEFAULT 'abierto',
    CONSTRAINT fk_carrito_usuario FOREIGN KEY (id_usuario)
        REFERENCES usuario(id_usuario) ON DELETE CASCADE,
    CONSTRAINT chk_estado_carrito CHECK (estado IN ('abierto', 'comprado', 'abandonado'))
);

-- Tabla intermedia: resuelve la relación N:M entre carrito y producto
CREATE TABLE item_carrito (
    id_carrito  INTEGER NOT NULL,
    id_producto INTEGER NOT NULL,
    cantidad    INTEGER NOT NULL DEFAULT 1,
    PRIMARY KEY (id_carrito, id_producto),
    CONSTRAINT fk_item_carrito  FOREIGN KEY (id_carrito)
        REFERENCES carrito(id_carrito) ON DELETE CASCADE,
    CONSTRAINT fk_item_producto FOREIGN KEY (id_producto)
        REFERENCES producto(id_producto) ON DELETE RESTRICT,
    CONSTRAINT chk_cantidad_item CHECK (cantidad > 0)
);

-- ---------- Módulo 4: Pedidos y pagos ----------
CREATE TABLE pedido (
    id_pedido       SERIAL PRIMARY KEY,
    id_usuario      INTEGER      NOT NULL,
    id_ciudad       INTEGER      NOT NULL,
    direccion_envio VARCHAR(150) NOT NULL,
    fecha_pedido    TIMESTAMP    NOT NULL DEFAULT NOW(),
    estado          VARCHAR(20)  NOT NULL DEFAULT 'pendiente',
    CONSTRAINT fk_pedido_usuario FOREIGN KEY (id_usuario)
        REFERENCES usuario(id_usuario) ON DELETE RESTRICT,
    CONSTRAINT fk_pedido_ciudad  FOREIGN KEY (id_ciudad)
        REFERENCES ciudad(id_ciudad) ON DELETE RESTRICT,
    CONSTRAINT chk_estado_pedido CHECK (estado IN
        ('pendiente', 'pagado', 'enviado', 'entregado', 'cancelado'))
);

-- Tabla intermedia: resuelve la relación N:M entre pedido y producto
CREATE TABLE detalle_pedido (
    id_pedido       INTEGER       NOT NULL,
    id_producto     INTEGER       NOT NULL,
    cantidad        INTEGER       NOT NULL,
    precio_unitario NUMERIC(10,2) NOT NULL,  -- precio al momento de la compra
    PRIMARY KEY (id_pedido, id_producto),
    CONSTRAINT fk_detalle_pedido   FOREIGN KEY (id_pedido)
        REFERENCES pedido(id_pedido) ON DELETE CASCADE,
    CONSTRAINT fk_detalle_producto FOREIGN KEY (id_producto)
        REFERENCES producto(id_producto) ON DELETE RESTRICT,
    CONSTRAINT chk_cantidad_detalle CHECK (cantidad > 0),
    CONSTRAINT chk_precio_detalle   CHECK (precio_unitario > 0)
);

CREATE TABLE pago (
    id_pago         SERIAL PRIMARY KEY,
    id_pedido       INTEGER       NOT NULL UNIQUE,   -- UNIQUE = relación 1 a 1
    metodo          VARCHAR(20)   NOT NULL,
    estado          VARCHAR(20)   NOT NULL DEFAULT 'pendiente',
    monto           NUMERIC(10,2) NOT NULL,
    referencia_mp   VARCHAR(60)   UNIQUE,           -- código que entrega MercadoPago
    fecha_pago      TIMESTAMP,
    CONSTRAINT fk_pago_pedido FOREIGN KEY (id_pedido)
        REFERENCES pedido(id_pedido) ON DELETE RESTRICT,
    CONSTRAINT chk_metodo      CHECK (metodo IN ('tarjeta', 'PSE', 'Efecty')),
    CONSTRAINT chk_estado_pago CHECK (estado IN ('pendiente', 'aprobado', 'rechazado')),
    CONSTRAINT chk_monto       CHECK (monto > 0)
);

-- ---------- Módulo 5: Devoluciones ----------
CREATE TABLE devolucion (
    id_devolucion   SERIAL PRIMARY KEY,
    id_pedido       INTEGER      NOT NULL UNIQUE,    -- UNIQUE = máximo una por pedido
    motivo          VARCHAR(300) NOT NULL,
    foto_evidencia  VARCHAR(300) NOT NULL,
    estado          VARCHAR(20)  NOT NULL DEFAULT 'solicitada',
    respuesta_admin VARCHAR(300),
    fecha_solicitud TIMESTAMP    NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_devolucion_pedido FOREIGN KEY (id_pedido)
        REFERENCES pedido(id_pedido) ON DELETE RESTRICT,
    CONSTRAINT chk_estado_dev CHECK (estado IN
        ('solicitada', 'en_revision', 'aprobada', 'rechazada'))
);

-- ---------- Vista: el total del pedido se calcula, no se guarda (3FN) ----------
CREATE VIEW vista_total_pedido AS
SELECT p.id_pedido,
       p.fecha_pedido,
       p.estado,
       SUM(d.cantidad * d.precio_unitario) AS total
FROM pedido p
JOIN detalle_pedido d ON d.id_pedido = p.id_pedido
GROUP BY p.id_pedido, p.fecha_pedido, p.estado;
