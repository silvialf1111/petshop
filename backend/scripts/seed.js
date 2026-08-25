/* Copia a MySQL el catálogo que hoy vive en script.js
   (los 10 productos, los 3 planes y los 5 artículos del blog).

   Lee directamente ../../script.js para que no haya dos listas
   distintas que mantener: script.js sigue siendo la fuente original.

   Uso:  npm run db:seed        — se puede repetir sin duplicar nada. */

const fs = require("fs");
const path = require("path");
const { pool, q } = require("../db");

/* ---------- Extrae un arreglo literal de script.js ----------
   Busca  const NOMBRE = [ ... ]  contando corchetes y respetando
   el texto que está dentro de comillas.                        */
function extraer(texto, nombre) {
  const marca = `const ${nombre} = [`;
  const i = texto.indexOf(marca);
  if (i < 0) throw new Error(`No encontré "${nombre}" dentro de script.js`);

  const inicio = i + marca.length - 1;      // posición del '['
  let profundidad = 0, comilla = null, escapando = false, fin = -1;

  for (let k = inicio; k < texto.length; k++) {
    const c = texto[k];
    if (comilla) {
      if (escapando) { escapando = false; continue; }
      if (c === "\\") { escapando = true; continue; }
      if (c === comilla) comilla = null;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") { comilla = c; continue; }
    if (c === "[") profundidad++;
    else if (c === "]") { profundidad--; if (profundidad === 0) { fin = k; break; } }
  }
  if (fin < 0) throw new Error(`No pude leer el arreglo "${nombre}" completo`);
  return eval(texto.slice(inicio, fin + 1));   // es nuestro propio archivo, no entrada externa
}

(async () => {
  const rutaScript = path.join(__dirname, "..", "..", "script.js");
  const texto = fs.readFileSync(rutaScript, "utf8");

  const PRODUCTOS = extraer(texto, "PRODUCTOS");
  const PLANES    = extraer(texto, "PLANES");
  const ARTICULOS = extraer(texto, "ARTICULOS");

  console.log(`\nLeí de script.js: ${PRODUCTOS.length} productos, ${PLANES.length} planes, ${ARTICULOS.length} artículos.`);

  try {
    /* ---------- Productos ---------- */
    for (const p of PRODUCTOS) {
      await q(
        `INSERT INTO productos
           (sku,nombre,marca,categoria,precio,antes,badge,rating,reviews,stock,img,clip,
            resumen,descripcion,specs,rec_titulo,rec_texto)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE
           nombre=VALUES(nombre), marca=VALUES(marca), categoria=VALUES(categoria),
           precio=VALUES(precio), antes=VALUES(antes), badge=VALUES(badge),
           rating=VALUES(rating), reviews=VALUES(reviews), img=VALUES(img), clip=VALUES(clip),
           resumen=VALUES(resumen), descripcion=VALUES(descripcion), specs=VALUES(specs),
           rec_titulo=VALUES(rec_titulo), rec_texto=VALUES(rec_texto)`,
        [p.id, p.nombre, p.marca, p.categoria, p.precio, p.antes, p.badge, p.rating,
         p.reviews, p.stock, p.img, p.clip || "", p.resumen, p.descripcion,
         JSON.stringify(p.specs || []), p.recomendacion.titulo, p.recomendacion.texto]
      );
    }

    /* ---------- Planes ---------- */
    for (const pl of PLANES) {
      await q(
        `INSERT INTO planes (sku,nombre,precio,frecuencia,descuento,destacado,ideal,beneficios)
         VALUES (?,?,?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE
           nombre=VALUES(nombre), precio=VALUES(precio), frecuencia=VALUES(frecuencia),
           descuento=VALUES(descuento), destacado=VALUES(destacado), ideal=VALUES(ideal),
           beneficios=VALUES(beneficios)`,
        [pl.id, pl.nombre, pl.precio, pl.frecuencia, pl.descuento,
         pl.destacado ? 1 : 0, pl.ideal, JSON.stringify(pl.beneficios || [])]
      );
    }

    /* ---------- Artículos del blog ---------- */
    for (const a of ARTICULOS) {
      await q(
        `INSERT INTO articulos (sku,titulo,categoria,lectura,img,extracto,cuerpo)
         VALUES (?,?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE
           titulo=VALUES(titulo), categoria=VALUES(categoria), lectura=VALUES(lectura),
           img=VALUES(img), extracto=VALUES(extracto), cuerpo=VALUES(cuerpo)`,
        [a.id, a.titulo, a.categoria, a.lectura, a.img, a.extracto, a.cuerpo]
      );
    }

    const [{ n: np }] = await q("SELECT COUNT(*) AS n FROM productos");
    const [{ n: ns }] = await q("SELECT COUNT(*) AS n FROM planes");
    const [{ n: na }] = await q("SELECT COUNT(*) AS n FROM articulos");
    console.log(`✔ En la base de datos hay ahora: ${np} productos, ${ns} planes, ${na} artículos.`);
    console.log("  Ya puedes levantar el servidor con:  npm start\n");

  } catch (e) {
    console.error("\n✖ Error cargando los datos:", e.code || e.message);
    console.error("  ¿Ejecutaste antes 'npm run db:crear'?\n");
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
})();
