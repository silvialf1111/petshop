/* Rutas públicas: las que consume la tienda. */
const router = require("express").Router();
const { pool, q, uno } = require("../db");
const { ENVIOS, ZONA_POR_DEPARTAMENTO, ENVIO_GRATIS_DESDE } = require("../config");

/* Envuelve un handler async para que los errores lleguen al middleware */
const wrap = fn => (req, res, next) => fn(req, res, next).catch(next);

/* ---------- Conversión fila MySQL → forma que espera el frontend ---------- */
const aProducto = r => ({
  id: r.sku,
  nombre: r.nombre,
  marca: r.marca,
  categoria: r.categoria,
  precio: Number(r.precio),
  antes: Number(r.antes),
  badge: r.badge,
  rating: Number(r.rating),
  reviews: r.reviews,
  stock: r.stock,
  img: r.img,
  clip: r.clip,
  resumen: r.resumen,
  descripcion: r.descripcion,
  specs: r.specs || [],
  recomendacion: { titulo: r.rec_titulo, texto: r.rec_texto }
});

const aPlan = r => ({
  id: r.sku,
  nombre: r.nombre,
  precio: Number(r.precio),
  frecuencia: r.frecuencia,
  descuento: Number(r.descuento),
  destacado: !!r.destacado,
  ideal: r.ideal,
  beneficios: r.beneficios || []
});

const aArticulo = r => ({
  id: r.sku, titulo: r.titulo, categoria: r.categoria, lectura: r.lectura,
  img: r.img, extracto: r.extracto, cuerpo: r.cuerpo
});

/* ---------- Salud ---------- */
router.get("/health", wrap(async (_req, res) => {
  await q("SELECT 1");
  res.json({ ok: true, servicio: "huellitas-api", hora: new Date().toISOString() });
}));

/* ---------- Catálogo ---------- */
router.get("/productos", wrap(async (req, res) => {
  const { categoria, buscar } = req.query;
  let sql = "SELECT * FROM productos WHERE activo = 1";
  const params = [];
  if (categoria && categoria !== "todos") { sql += " AND categoria = ?"; params.push(categoria); }
  if (buscar) { sql += " AND (nombre LIKE ? OR marca LIKE ? OR resumen LIKE ?)";
    params.push(`%${buscar}%`, `%${buscar}%`, `%${buscar}%`); }
  sql += " ORDER BY id";
  res.json((await q(sql, params)).map(aProducto));
}));

router.get("/productos/:sku", wrap(async (req, res) => {
  const fila = await uno("SELECT * FROM productos WHERE sku = ? AND activo = 1", [req.params.sku]);
  if (!fila) return res.status(404).json({ error: "Producto no encontrado" });
  res.json(aProducto(fila));
}));

router.get("/planes", wrap(async (_req, res) =>
  res.json((await q("SELECT * FROM planes WHERE activo = 1 ORDER BY precio")).map(aPlan))));

router.get("/articulos", wrap(async (_req, res) =>
  res.json((await q("SELECT * FROM articulos WHERE publicado = 1 ORDER BY id")).map(aArticulo))));

/* ---------- Newsletter ---------- */
router.post("/suscriptores", wrap(async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    return res.status(400).json({ error: "Correo inválido" });
  await q(
    "INSERT INTO suscriptores (email, origen) VALUES (?, ?) ON DUPLICATE KEY UPDATE origen = VALUES(origen)",
    [email, String(req.body.origen || "newsletter").slice(0, 40)]
  );
  res.status(201).json({ ok: true });
}));

/* ============================================================
   Crear pedido
   El servidor recalcula TODO con los precios de la base:
   los montos que manda el navegador son solo referenciales.
   ============================================================ */
router.post("/pedidos", wrap(async (req, res) => {
  const { cliente = {}, envio = {}, items = [], suscripcion, pago, notas } = req.body;

  /* --- Validación --- */
  const errores = [];
  if (!String(cliente.nombre || "").trim())   errores.push("nombre");
  if (!String(cliente.apellido || "").trim()) errores.push("apellido");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(cliente.email || ""))) errores.push("email");
  if (!/^\d{9}$/.test(String(cliente.telefono || "").replace(/\D/g, ""))) errores.push("telefono");
  if (!String(envio.departamento || "").trim()) errores.push("departamento");
  if (!String(envio.direccion || "").trim())    errores.push("direccion");
  if (!Array.isArray(items) || (!items.length && !suscripcion)) errores.push("items");
  if (errores.length) return res.status(400).json({ error: "Datos incompletos", campos: errores });

  const zona = ZONA_POR_DEPARTAMENTO[envio.departamento] || "lima";
  const conn = await pool.getConnection();

  try {
    await conn.beginTransaction();

    /* --- Precios reales y control de stock --- */
    let subtotal = 0;
    const lineas = [];
    for (const it of items) {
      const [[p]] = await conn.query(
        "SELECT sku, nombre, precio, stock FROM productos WHERE sku = ? AND activo = 1 FOR UPDATE",
        [it.id]
      );
      if (!p) throw Object.assign(new Error(`El producto ${it.id} ya no está disponible`), { publico: true });
      const cantidad = Math.max(1, parseInt(it.cantidad, 10) || 1);
      if (p.stock < cantidad)
        throw Object.assign(new Error(`Solo quedan ${p.stock} unidades de ${p.nombre}`), { publico: true });

      const precio = Number(p.precio);
      const linea = +(precio * cantidad).toFixed(2);
      subtotal += linea;
      lineas.push({ sku: p.sku, nombre: p.nombre, precio, cantidad, subtotal: linea });
    }

    /* --- Suscripción y descuento --- */
    let plan = null;
    if (suscripcion?.id) {
      const [[fila]] = await conn.query("SELECT * FROM planes WHERE sku = ? AND activo = 1", [suscripcion.id]);
      if (fila) plan = fila;
    }
    const descuento  = plan ? +(subtotal * Number(plan.descuento)).toFixed(2) : 0;
    const planMonto  = plan ? Number(plan.precio) : 0;
    const baseEnvio  = subtotal - descuento;
    const envioGratis = !!plan || baseEnvio >= ENVIO_GRATIS_DESDE || subtotal === 0;
    const costoEnvio = envioGratis ? 0 : ENVIOS[zona].precio;
    const total      = +(baseEnvio + costoEnvio + planMonto).toFixed(2);

    /* --- Cliente (se reutiliza si el correo ya existe) --- */
    const email = String(cliente.email).trim().toLowerCase();
    await conn.query(
      `INSERT INTO clientes (nombre, apellido, dni, telefono, email) VALUES (?,?,?,?,?)
       ON DUPLICATE KEY UPDATE nombre=VALUES(nombre), apellido=VALUES(apellido),
                               dni=VALUES(dni), telefono=VALUES(telefono)`,
      [cliente.nombre.trim(), cliente.apellido.trim(), String(cliente.dni || "").trim(),
       String(cliente.telefono).trim(), email]
    );
    const [[{ id: clienteId }]] = await conn.query("SELECT id FROM clientes WHERE email = ?", [email]);

    /* --- Pedido --- */
    const [ins] = await conn.query(
      `INSERT INTO pedidos
        (codigo, cliente_id, departamento, distrito, direccion, referencia, zona, plazo, pago, notas,
         plan_sku, plan_nombre, subtotal, descuento, envio, suscripcion, total)
       VALUES (LEFT(UUID(),20),?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [clienteId, envio.departamento, String(envio.distrito || ""), String(envio.direccion || ""),
       String(envio.referencia || ""), zona, ENVIOS[zona].dias, String(pago || ""), String(notas || ""),
       plan?.sku || null, plan?.nombre || null,
       +subtotal.toFixed(2), descuento, costoEnvio, planMonto, total]
    );
    const codigo = "HP-" + String(ins.insertId).padStart(6, "0");
    await conn.query("UPDATE pedidos SET codigo = ? WHERE id = ?", [codigo, ins.insertId]);

    /* --- Ítems y descuento de stock --- */
    for (const l of lineas) {
      await conn.query(
        "INSERT INTO pedido_items (pedido_id, producto_sku, nombre, precio, cantidad, subtotal) VALUES (?,?,?,?,?,?)",
        [ins.insertId, l.sku, l.nombre, l.precio, l.cantidad, l.subtotal]
      );
      await conn.query("UPDATE productos SET stock = stock - ? WHERE sku = ?", [l.cantidad, l.sku]);
    }

    await conn.commit();
    console.log(`  ✔ Pedido ${codigo} — ${cliente.nombre} — S/ ${total.toFixed(2)}`);
    res.status(201).json({ ok: true, codigo, total, envio: costoEnvio, envioGratis });

  } catch (e) {
    await conn.rollback();
    if (e.publico) return res.status(409).json({ error: e.message });
    throw e;
  } finally {
    conn.release();
  }
}));

/* ---------- Seguimiento de pedido por código ---------- */
router.get("/pedidos/:codigo", wrap(async (req, res) => {
  const p = await uno(
    `SELECT p.codigo, p.estado, p.total, p.departamento, p.plazo, p.creado,
            c.nombre, c.apellido
       FROM pedidos p JOIN clientes c ON c.id = p.cliente_id
      WHERE p.codigo = ?`, [req.params.codigo]);
  if (!p) return res.status(404).json({ error: "Pedido no encontrado" });
  p.items = await q("SELECT nombre, precio, cantidad, subtotal FROM pedido_items WHERE pedido_id = (SELECT id FROM pedidos WHERE codigo = ?)", [req.params.codigo]);
  res.json(p);
}));

module.exports = router;
