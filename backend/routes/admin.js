/* Rutas de administración. Protegidas con una clave simple
   que viaja en la cabecera  x-admin-key  (se define en .env). */
const router = require("express").Router();
const { q, uno } = require("../db");

const wrap = fn => (req, res, next) => fn(req, res, next).catch(next);

/* ---------- Puerta de entrada ---------- */
router.use((req, res, next) => {
  const clave = req.get("x-admin-key") || req.query.key;
  if (clave !== (process.env.ADMIN_KEY || "huellitas2026"))
    return res.status(401).json({ error: "Clave de administrador incorrecta" });
  next();
});

router.get("/verificar", (_req, res) => res.json({ ok: true }));

/* ============================================================
   PRODUCTOS
   ============================================================ */
router.get("/productos", wrap(async (_req, res) =>
  res.json(await q("SELECT * FROM productos ORDER BY id DESC"))));

/* Campos que se pueden escribir desde el panel */
const CAMPOS = ["sku", "nombre", "marca", "categoria", "precio", "antes", "badge", "rating",
  "reviews", "stock", "img", "clip", "resumen", "descripcion", "specs",
  "rec_titulo", "rec_texto", "activo"];

function limpiar(body) {
  const d = {};
  for (const c of CAMPOS) if (body[c] !== undefined) d[c] = body[c];
  // specs llega como texto (una línea por ítem) o como arreglo
  if (typeof d.specs === "string")
    d.specs = d.specs.split("\n").map(s => s.trim()).filter(Boolean);
  if (d.specs) d.specs = JSON.stringify(d.specs);
  for (const n of ["precio", "antes", "rating"]) if (d[n] !== undefined) d[n] = Number(d[n]) || 0;
  for (const n of ["reviews", "stock", "activo"]) if (d[n] !== undefined) d[n] = parseInt(d[n], 10) || 0;
  return d;
}

router.post("/productos", wrap(async (req, res) => {
  const d = limpiar(req.body);
  if (!d.nombre) return res.status(400).json({ error: "El nombre es obligatorio" });
  if (!d.precio) return res.status(400).json({ error: "El precio es obligatorio" });

  /* SKU automático si no lo mandan: p11, p12, … */
  if (!d.sku) {
    const [{ n }] = await q("SELECT COUNT(*) AS n FROM productos");
    d.sku = "p" + String(n + 1).padStart(2, "0");
    while (await uno("SELECT id FROM productos WHERE sku = ?", [d.sku]))
      d.sku = "p" + String(parseInt(d.sku.slice(1), 10) + 1).padStart(2, "0");
  }
  /* Ruta de imagen sugerida si no la escribieron */
  if (!d.img) d.img = `media/products/${d.sku}.jpg`;

  const cols = Object.keys(d);
  const r = await q(
    `INSERT INTO productos (${cols.join(",")}) VALUES (${cols.map(() => "?").join(",")})`,
    Object.values(d)
  );
  res.status(201).json({ ok: true, id: r.insertId, sku: d.sku });
}));

router.put("/productos/:id", wrap(async (req, res) => {
  const d = limpiar(req.body);
  delete d.sku;                                    // el SKU no se cambia
  const cols = Object.keys(d);
  if (!cols.length) return res.status(400).json({ error: "Nada que actualizar" });
  await q(`UPDATE productos SET ${cols.map(c => `${c}=?`).join(",")} WHERE id = ?`,
    [...Object.values(d), req.params.id]);
  res.json({ ok: true });
}));

/* Baja lógica: el producto sale de la tienda pero los pedidos viejos lo conservan */
router.delete("/productos/:id", wrap(async (req, res) => {
  await q("UPDATE productos SET activo = 0 WHERE id = ?", [req.params.id]);
  res.json({ ok: true });
}));

/* ============================================================
   PEDIDOS
   ============================================================ */
router.get("/pedidos", wrap(async (req, res) => {
  const { estado } = req.query;
  const filas = await q(
    `SELECT p.*, c.nombre, c.apellido, c.email, c.telefono, c.dni
       FROM pedidos p JOIN clientes c ON c.id = p.cliente_id
      ${estado ? "WHERE p.estado = ?" : ""}
      ORDER BY p.id DESC LIMIT 300`, estado ? [estado] : []);
  for (const p of filas)
    p.items = await q("SELECT nombre, precio, cantidad, subtotal FROM pedido_items WHERE pedido_id = ?", [p.id]);
  res.json(filas);
}));

router.put("/pedidos/:id/estado", wrap(async (req, res) => {
  const validos = ["pendiente", "pagado", "enviado", "entregado", "anulado"];
  if (!validos.includes(req.body.estado))
    return res.status(400).json({ error: "Estado no válido" });
  await q("UPDATE pedidos SET estado = ? WHERE id = ?", [req.body.estado, req.params.id]);
  res.json({ ok: true });
}));

/* ============================================================
   SUSCRIPTORES Y RESUMEN
   ============================================================ */
router.get("/suscriptores", wrap(async (_req, res) =>
  res.json(await q("SELECT * FROM suscriptores ORDER BY id DESC LIMIT 500"))));

router.get("/resumen", wrap(async (_req, res) => {
  const [ventas]    = await q("SELECT COALESCE(SUM(total),0) AS total, COUNT(*) AS pedidos FROM pedidos WHERE estado <> 'anulado'");
  const [pendientes]= await q("SELECT COUNT(*) AS n FROM pedidos WHERE estado = 'pendiente'");
  const [prods]     = await q("SELECT COUNT(*) AS n FROM productos WHERE activo = 1");
  const [subs]      = await q("SELECT COUNT(*) AS n FROM suscriptores");
  const bajoStock   = await q("SELECT sku, nombre, stock FROM productos WHERE activo = 1 AND stock <= 15 ORDER BY stock");
  const topVendidos = await q(
    `SELECT nombre, SUM(cantidad) AS unidades, SUM(subtotal) AS monto
       FROM pedido_items GROUP BY nombre ORDER BY unidades DESC LIMIT 5`);
  res.json({
    ventas: Number(ventas.total), pedidos: ventas.pedidos, pendientes: pendientes.n,
    productos: prods.n, suscriptores: subs.n, bajoStock, topVendidos
  });
}));

module.exports = router;
