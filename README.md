# 🐾 Huellitas Perú — Tienda virtual de mascotas

Petshop online con envíos a los 25 departamentos del Perú: catálogo con 10 productos,
mini-blog de consejos, sección de video, planes de suscripción y carrito de compras.

**Stack:** HTML · CSS · JavaScript (sin frameworks) · Node.js · Express · MySQL

> ⚠️ **Proyecto demo con fines de portafolio.** La marca, los productos, las cifras y las
> reseñas son ficticios. No se procesan pagos ni pedidos reales.

**▶️ Demo en vivo:** https://silvialf1111.github.io/petshop/

La demo corre **sin backend**: usa el catálogo local, así que se puede navegar el catálogo,
filtrar, armar el carrito, suscribirse y llegar al checkout. Verás el aviso *"Datos locales
(backend apagado)"* abajo a la izquierda — es el comportamiento previsto, no un fallo.

> Las fotos y los videos todavía no están subidos (ver `media/LEEME.md`), por eso aparecen
> los marcadores de posición con la ruta de cada archivo. El resto de la tienda funciona.

---

## Qué resuelve este proyecto

Más allá de la tienda en sí, estos son los problemas que tuve que resolver:

| Problema | Cómo lo resolví |
|---|---|
| Que la web no se rompa si el servidor está caído | Una capa `API` que detecta el backend al arrancar y, si no responde, usa el catálogo local. La tienda nunca se ve rota. |
| Que nadie pueda alterar los precios desde el navegador | El servidor ignora los montos que envía el cliente: busca los precios reales en MySQL y recalcula subtotal, descuento y envío. |
| Que dos compras simultáneas no vendan el mismo stock | El pedido se guarda en una transacción con `SELECT … FOR UPDATE`, y si algo falla se revierte entero. |
| Que el catálogo no se duplique en dos sitios | El script de carga lee los productos directamente del frontend, así hay una sola fuente de datos. |
| Que administrar no requiera tocar código | Un panel web para agregar productos, ver pedidos y cambiar su estado. |
| Que el envío se calcule bien en todo el Perú | Los 25 departamentos agrupados en 4 zonas tarifarias, con regla de envío gratis. |

---

## Estructura del proyecto

```
petshop/
│
├── index.html          FRONTEND · la página que ve el cliente
├── styles.css          FRONTEND · todo el diseño
├── script.js           FRONTEND · 3 partes: DATOS + API + TIENDA
├── media/              FRONTEND · tus fotos y videos (ver media/LEEME.md)
│
└── backend/            BACKEND · nada de esto lo ve el cliente
    ├── server.js           enciende el servidor (puerto 3000)
    ├── db.js               conexión con MySQL
    ├── config.js           tarifas de envío y regla de envío gratis
    ├── schema.sql          crea la base de datos y las 7 tablas
    ├── .env                claves y contraseñas (NO se sube a internet)
    ├── routes/
    │   ├── tienda.js       API pública: productos, planes, blog, pedidos
    │   └── admin.js        API privada: gestión, protegida con clave
    ├── scripts/
    │   ├── crear-db.js     crea la base de datos
    │   └── seed.js         copia el catálogo de script.js a MySQL
    └── public/             el panel de administración
```

**La diferencia clave:** el frontend corre en el navegador del cliente (cualquiera puede
verlo con F12). El backend corre en tu servidor: ahí viven los precios reales, la base de
datos y la clave de admin, donde nadie de afuera puede tocarlos.

---

## Uso rápido (sin backend)

Abre `index.html` con doble clic. La tienda funciona completa: catálogo, filtros, carrito,
suscripción y checkout. Los pedidos se guardan en el navegador y se envían por WhatsApp.

Abajo a la izquierda verás el aviso **"Datos locales (backend apagado)"**.

---

## Puesta en marcha con backend + MySQL

### 1. Instalar MySQL

Ahora mismo **no tienes MySQL instalado**. Elige una opción:

- **XAMPP** (lo más fácil): https://www.apachefriends.org — instalas, abres el panel y
  le das *Start* a MySQL. Usuario `root`, contraseña vacía.
- **MySQL Community Server**: https://dev.mysql.com/downloads/mysql/ — durante la
  instalación te pide una contraseña para `root`; anótala.

### 2. Configurar la conexión

Abre `backend/.env` y pon tus datos:

```
DB_USER=root
DB_PASS=          ← la contraseña que pusiste (vacío si usas XAMPP)
ADMIN_KEY=huellitas2026   ← cámbiala por una tuya
```

### 3. Crear la base de datos y cargar el catálogo

```bash
cd backend
npm install          # ya está hecho
npm run db:crear     # crea la base 'huellitas' y sus 7 tablas
npm run db:seed      # copia los 10 productos, 3 planes y 5 artículos
```

`db:seed` lee el catálogo directamente de `script.js`, así que no hay dos listas que
mantener. Se puede repetir sin duplicar nada.

### 4. Levantar el servidor

```bash
npm start
```

| Dirección                          | Qué es                    |
|------------------------------------|---------------------------|
| http://localhost:3000              | La tienda                 |
| http://localhost:3000/admin        | El panel de administración |
| http://localhost:3000/api/health   | Comprobar que la API vive |

Al recargar la tienda, el aviso de abajo cambiará a **"Conectado al backend"** y los
productos vendrán de MySQL.

---

## El panel de administración

Entra a http://localhost:3000/admin con la clave de `ADMIN_KEY`.

| Sección          | Qué puedes hacer                                                    |
|------------------|---------------------------------------------------------------------|
| **Resumen**      | Ventas totales, pedidos por atender, lo más vendido, alertas de stock |
| **Productos**    | Agregar, editar y ocultar productos con un formulario                |
| **Pedidos**      | Ver cada pedido con cliente, dirección y detalle; cambiar su estado  |
| **Suscriptores** | Los correos del newsletter, con botón para copiarlos todos           |

Al **agregar un producto** solo son obligatorios nombre, precio y stock. El código (SKU) y
la ruta de la foto se generan solos si los dejas vacíos.

**Ocultar no borra.** El producto sale de la tienda pero los pedidos antiguos lo conservan,
y puedes volver a activarlo editándolo.

---

## Cómo se conectan frontend y backend

```
script.js  ──pide──►  /api/productos  ──►  routes/tienda.js  ──►  MySQL
    ▲                                                              │
    └──────────────── recibe JSON y dibuja las tarjetas ───────────┘
```

Todo pasa por el objeto `API` dentro de `script.js`. Si el backend está apagado, usa
automáticamente la lista interna: por eso la tienda nunca se ve rota.

### Seguridad de los pedidos

El servidor **nunca confía en los montos que manda el navegador**. Cuando llega un pedido:

1. Busca los precios reales en la base de datos
2. Verifica que haya stock suficiente
3. Recalcula subtotal, descuento de suscripción y envío
4. Guarda todo en una transacción y descuenta el stock

Así, aunque alguien manipule la página, el precio que se cobra es el correcto.

---

## Estado actual y qué falta

### Verificado y funcionando

- Tienda completa renderizada y probada en navegador
- Servidor Express arranca y responde
- El panel de admin carga y rechaza claves incorrectas (401)
- El lector del catálogo extrae bien los 10 productos, 3 planes y 5 artículos
- Sin MySQL, la API responde 503 con mensaje claro y la tienda sigue funcionando

### Sin probar todavía

Todo lo que toca MySQL (`db:crear`, `db:seed`, guardar pedidos, el panel con datos reales)
**no se ha podido ejecutar porque MySQL no está instalado** en esta máquina. El código está
escrito y revisado, pero no ejecutado contra una base real.

### Pendientes para producción

- [ ] Instalar MySQL y correr los pasos 1 a 4
- [ ] Subir tus fotos y videos (ver `media/LEEME.md`)
- [ ] Cambiar el WhatsApp, correo e Instagram en `script.js` (arriba, en `CONFIG`)
- [ ] Cambiar `ADMIN_KEY` por una clave fuerte
- [ ] Pasarela de pago real (Culqi, Niubiz o Mercado Pago)
- [ ] Correo automático de confirmación al cliente
- [ ] Subir a un hosting con HTTPS

---

## Datos de configuración

En `script.js`, arriba del todo, está el bloque `CONFIG`:

```js
const CONFIG = {
  tienda: "Huellitas Perú",
  whatsapp: "51999888777",        // ← tu número real
  email: "hola@huellitasperu.pe", // ← tu correo real
  instagram: "@huellitasperu",    // ← tu Instagram real
  envioGratisDesde: 150
};
```

> Si cambias las tarifas de envío, cámbialas **también** en `backend/config.js`
> para que el servidor calcule igual que la página.
