-- ============================================================
--  Huellitas Perú — Estructura de la base de datos
--  Ejecutar una sola vez:  mysql -u root -p < schema.sql
--  (o desde npm: npm run db:crear)
-- ============================================================

CREATE DATABASE IF NOT EXISTS huellitas
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE huellitas;

-- ---------- Catálogo ----------
CREATE TABLE IF NOT EXISTS productos (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  sku         VARCHAR(20)  NOT NULL UNIQUE,          -- p01, p02, …
  nombre      VARCHAR(180) NOT NULL,
  marca       VARCHAR(80)  NOT NULL DEFAULT '',
  categoria   VARCHAR(40)  NOT NULL DEFAULT 'accesorios',
  precio      DECIMAL(10,2) NOT NULL,
  antes       DECIMAL(10,2) NOT NULL DEFAULT 0,
  badge       VARCHAR(40)  NOT NULL DEFAULT '',
  rating      DECIMAL(2,1) NOT NULL DEFAULT 5.0,
  reviews     INT          NOT NULL DEFAULT 0,
  stock       INT          NOT NULL DEFAULT 0,
  img         VARCHAR(255) NOT NULL DEFAULT '',
  clip        VARCHAR(255) NOT NULL DEFAULT '',
  resumen     VARCHAR(255) NOT NULL DEFAULT '',
  descripcion TEXT,
  specs       JSON,                                  -- ["Proteína 26 %", …]
  rec_titulo  VARCHAR(180) NOT NULL DEFAULT '',
  rec_texto   TEXT,
  activo      TINYINT(1)   NOT NULL DEFAULT 1,
  creado      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_categoria (categoria),
  INDEX idx_activo (activo)
) ENGINE=InnoDB;

-- ---------- Planes de suscripción ----------
CREATE TABLE IF NOT EXISTS planes (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  sku        VARCHAR(20)  NOT NULL UNIQUE,           -- s01, s02, s03
  nombre     VARCHAR(80)  NOT NULL,
  precio     DECIMAL(10,2) NOT NULL,
  frecuencia VARCHAR(40)  NOT NULL DEFAULT 'al mes',
  descuento  DECIMAL(4,2) NOT NULL DEFAULT 0,        -- 0.15 = 15 %
  destacado  TINYINT(1)   NOT NULL DEFAULT 0,
  ideal      VARCHAR(180) NOT NULL DEFAULT '',
  beneficios JSON,
  activo     TINYINT(1)   NOT NULL DEFAULT 1
) ENGINE=InnoDB;

-- ---------- Mini-blog ----------
CREATE TABLE IF NOT EXISTS articulos (
  id        INT AUTO_INCREMENT PRIMARY KEY,
  sku       VARCHAR(20)  NOT NULL UNIQUE,            -- b01, b02, …
  titulo    VARCHAR(200) NOT NULL,
  categoria VARCHAR(60)  NOT NULL DEFAULT '',
  lectura   VARCHAR(20)  NOT NULL DEFAULT '4 min',
  img       VARCHAR(255) NOT NULL DEFAULT '',
  extracto  TEXT,
  cuerpo    LONGTEXT,
  publicado TINYINT(1)   NOT NULL DEFAULT 1,
  creado    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------- Clientes ----------
CREATE TABLE IF NOT EXISTS clientes (
  id       INT AUTO_INCREMENT PRIMARY KEY,
  nombre   VARCHAR(80)  NOT NULL,
  apellido VARCHAR(80)  NOT NULL,
  dni      VARCHAR(15)  NOT NULL DEFAULT '',
  telefono VARCHAR(20)  NOT NULL DEFAULT '',
  email    VARCHAR(160) NOT NULL,
  creado   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_email (email)
) ENGINE=InnoDB;

-- ---------- Pedidos ----------
CREATE TABLE IF NOT EXISTS pedidos (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  codigo        VARCHAR(20)  NOT NULL UNIQUE,        -- HP-000123
  cliente_id    INT          NOT NULL,
  departamento  VARCHAR(60)  NOT NULL,
  distrito      VARCHAR(120) NOT NULL DEFAULT '',
  direccion     VARCHAR(255) NOT NULL DEFAULT '',
  referencia    VARCHAR(255) NOT NULL DEFAULT '',
  zona          VARCHAR(20)  NOT NULL DEFAULT 'lima',
  plazo         VARCHAR(60)  NOT NULL DEFAULT '',
  pago          VARCHAR(60)  NOT NULL DEFAULT '',
  notas         TEXT,
  plan_sku      VARCHAR(20)  NULL,                   -- suscripción incluida
  plan_nombre   VARCHAR(80)  NULL,
  subtotal      DECIMAL(10,2) NOT NULL DEFAULT 0,
  descuento     DECIMAL(10,2) NOT NULL DEFAULT 0,
  envio         DECIMAL(10,2) NOT NULL DEFAULT 0,
  suscripcion   DECIMAL(10,2) NOT NULL DEFAULT 0,
  total         DECIMAL(10,2) NOT NULL DEFAULT 0,
  estado        ENUM('pendiente','pagado','enviado','entregado','anulado')
                NOT NULL DEFAULT 'pendiente',
  creado        TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_pedido_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(id),
  INDEX idx_estado (estado),
  INDEX idx_creado (creado)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS pedido_items (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  pedido_id    INT          NOT NULL,
  producto_sku VARCHAR(20)  NOT NULL,
  nombre       VARCHAR(180) NOT NULL,                -- se guarda el nombre del momento
  precio       DECIMAL(10,2) NOT NULL,
  cantidad     INT          NOT NULL,
  subtotal     DECIMAL(10,2) NOT NULL,
  CONSTRAINT fk_item_pedido FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------- Suscriptores del newsletter ----------
CREATE TABLE IF NOT EXISTS suscriptores (
  id     INT AUTO_INCREMENT PRIMARY KEY,
  email  VARCHAR(160) NOT NULL UNIQUE,
  origen VARCHAR(40)  NOT NULL DEFAULT 'newsletter',
  creado TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
