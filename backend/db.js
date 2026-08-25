const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "huellitas",
  waitForConnections: true,
  connectionLimit: 10,
  charset: "utf8mb4_unicode_ci",
  dateStrings: true
});

/* Atajos cómodos */
const q = async (sql, params = []) => {
  const [filas] = await pool.query(sql, params);
  return filas;
};
const uno = async (sql, params = []) => (await q(sql, params))[0] || null;

/* Comprueba que MySQL responde y que la base existe */
async function ping() {
  const c = await pool.getConnection();
  try { await c.ping(); return true; }
  finally { c.release(); }
}

module.exports = { pool, q, uno, ping };
