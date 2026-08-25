/* ============================================================
   Huellitas Perú — Servidor Express
   - Sirve la tienda        →  http://localhost:3000
   - Sirve el panel admin   →  http://localhost:3000/admin
   - Expone la API          →  http://localhost:3000/api/...
   ============================================================ */

const path = require("path");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { ping } = require("./db");
const tienda = require("./routes/tienda");
const admin = require("./routes/admin");

const app = express();
const PUERTO = Number(process.env.PORT || 3000);

app.use(cors());
app.use(express.json({ limit: "1mb" }));

/* Log simple de cada petición */
app.use((req, _res, next) => {
  if (req.path.startsWith("/api")) console.log(`  ${req.method} ${req.path}`);
  next();
});

/* ---------- API ---------- */
app.use("/api", tienda);
app.use("/api/admin", admin);

/* ---------- Panel de administración ---------- */
app.use("/admin", express.static(path.join(__dirname, "public")));

/* ---------- La tienda (carpeta padre del proyecto) ---------- */
app.use(express.static(path.join(__dirname, "..")));

/* ---------- 404 de API ---------- */
app.use("/api", (_req, res) => res.status(404).json({ error: "Ruta no encontrada" }));

/* ---------- Manejo de errores ---------- */
app.use((err, _req, res, _next) => {
  console.error("✖", err.message);
  const esDB = /ECONNREFUSED|ER_|ETIMEDOUT|ENOTFOUND/.test(err.code || err.message || "");
  res.status(esDB ? 503 : 500).json({
    error: esDB ? "No hay conexión con la base de datos" : "Error interno del servidor",
    detalle: process.env.NODE_ENV === "production" ? undefined : err.message
  });
});

/* ---------- Arranque ---------- */
(async () => {
  let ok = false;
  try {
    await ping();
    ok = true;
  } catch (e) {
    console.log("\n⚠  MySQL no respondió:", e.code || e.message);
    console.log("   El servidor igual arranca, pero la API devolverá 503.");
    console.log("   Revisa que MySQL esté encendido y corre:  npm run db:crear && npm run db:seed\n");
  }

  app.listen(PUERTO, () => {
    console.log("\n🐾  Huellitas Perú");
    console.log(`   Tienda  →  http://localhost:${PUERTO}`);
    console.log(`   Admin   →  http://localhost:${PUERTO}/admin`);
    console.log(`   API     →  http://localhost:${PUERTO}/api/health`);
    console.log(`   MySQL   →  ${ok ? "conectado ✔" : "sin conexión ✖"}\n`);
  });
})();
