/* Crea la base de datos y todas las tablas leyendo schema.sql.
   Uso:  npm run db:crear                                        */

const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

(async () => {
  const sql = fs.readFileSync(path.join(__dirname, "..", "schema.sql"), "utf8");

  let conn;
  try {
    // Nos conectamos SIN elegir base de datos: el propio schema.sql la crea.
    conn = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASS || "",
      multipleStatements: true
    });
  } catch (e) {
    console.error("\n✖ No pude conectarme a MySQL:", e.code || e.message);
    console.error("  Revisa que MySQL esté encendido y que el usuario y la contraseña");
    console.error("  del archivo backend/.env sean correctos.\n");
    process.exit(1);
  }

  try {
    await conn.query(sql);
    console.log("\n✔ Base de datos 'huellitas' y sus 7 tablas están listas.");
    console.log("  Siguiente paso:  npm run db:seed\n");
  } catch (e) {
    console.error("\n✖ Error ejecutando schema.sql:", e.message, "\n");
    process.exit(1);
  } finally {
    await conn.end();
  }
})();
