/* ============================================================
   Panel de administración — Huellitas Perú
   Habla con /api/admin/* enviando la clave en la cabecera.
   ============================================================ */

const $ = s => document.querySelector(s);
const API = "/api/admin";
let CLAVE = localStorage.getItem("hp_admin_key") || "";
let TAB = "resumen";

const sol = n => "S/ " + Number(n || 0).toFixed(2);
const esc = s => String(s ?? "").replace(/[&<>"']/g, m =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const fecha = f => f ? String(f).slice(0, 16).replace("T", " ") : "";

/* ---------- Llamadas al servidor ---------- */
async function pedir(ruta, opciones = {}) {
  const r = await fetch(API + ruta, {
    ...opciones,
    headers: { "Content-Type": "application/json", "x-admin-key": CLAVE, ...(opciones.headers || {}) }
  });
  if (r.status === 401) { salir(); throw new Error("Clave incorrecta"); }
  const datos = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(datos.error || "Error del servidor");
  return datos;
}

function aviso(texto, tipo = "ok") {
  const m = $("#msg");
  m.textContent = texto;
  m.className = "msg on " + tipo;
  setTimeout(() => (m.className = "msg"), 2600);
}

/* ============================================================
   Entrar / salir
   ============================================================ */
async function entrar(clave) {
  try {
    const r = await fetch(API + "/verificar", { headers: { "x-admin-key": clave } });
    if (!r.ok) return aviso("Clave incorrecta", "dan");
    CLAVE = clave;
    localStorage.setItem("hp_admin_key", clave);
    $("#login").style.display = "none";
    $("#app").style.display = "grid";
    cargar();
  } catch {
    aviso("No hay conexión con el servidor", "dan");
  }
}

function salir() {
  localStorage.removeItem("hp_admin_key");
  CLAVE = "";
  $("#app").style.display = "none";
  $("#login").style.display = "grid";
}

/* ============================================================
   Vistas
   ============================================================ */
async function cargar() {
  const v = $("#vista");
  v.innerHTML = `<p style="color:var(--muted)">Cargando…</p>`;
  try {
    if (TAB === "resumen")      await vistaResumen(v);
    if (TAB === "productos")    await vistaProductos(v);
    if (TAB === "pedidos")      await vistaPedidos(v);
    if (TAB === "suscriptores") await vistaSuscriptores(v);
  } catch (e) {
    v.innerHTML = `<div class="panel"><div class="vacio">
        <b>No se pudo cargar</b>${esc(e.message)}
        <p style="margin-top:10px">¿Está encendido MySQL?</p></div></div>`;
  }
}

/* ---------- Resumen ---------- */
async function vistaResumen(v) {
  const d = await pedir("/resumen");
  v.innerHTML = `
    <div class="head"><h2>Resumen</h2></div>
    <div class="cards">
      <div class="kpi ok"><span>Ventas totales</span><b>${sol(d.ventas)}</b></div>
      <div class="kpi brand"><span>Pedidos</span><b>${d.pedidos}</b></div>
      <div class="kpi warn"><span>Por atender</span><b>${d.pendientes}</b></div>
      <div class="kpi"><span>Productos activos</span><b>${d.productos}</b></div>
      <div class="kpi"><span>Suscriptores</span><b>${d.suscriptores}</b></div>
    </div>

    <div class="panel">
      <div class="ph">🔥 Lo más vendido</div>
      ${d.topVendidos.length ? `<table>
        <tr><th>Producto</th><th>Unidades</th><th>Monto</th></tr>
        ${d.topVendidos.map(t => `<tr>
          <td>${esc(t.nombre)}</td><td><b>${t.unidades}</b></td><td>${sol(t.monto)}</td></tr>`).join("")}
      </table>` : `<div class="vacio"><b>Todavía no hay ventas</b>Aparecerán aquí apenas entre el primer pedido.</div>`}
    </div>

    <div class="panel">
      <div class="ph">⚠️ Stock bajo (15 o menos)</div>
      ${d.bajoStock.length ? `<table>
        <tr><th>Producto</th><th>Quedan</th></tr>
        ${d.bajoStock.map(p => `<tr>
          <td>${esc(p.nombre)}</td>
          <td><span class="tag ${p.stock <= 5 ? "anulado" : "pendiente"}">${p.stock} unidades</span></td></tr>`).join("")}
      </table>` : `<div class="vacio"><b>Todo con stock suficiente</b>Ningún producto está por agotarse.</div>`}
    </div>`;
}

/* ---------- Productos ---------- */
async function vistaProductos(v) {
  const lista = await pedir("/productos");
  v.innerHTML = `
    <div class="head">
      <h2>Productos</h2>
      <span style="color:var(--muted);font-weight:700">${lista.length} en total</span>
      <div class="sp"></div>
      <button class="btn" id="nuevo">+ Agregar producto</button>
    </div>
    <div class="panel">
      <table>
        <tr><th></th><th>Producto</th><th>Categoría</th><th>Precio</th><th>Stock</th><th>Estado</th><th></th></tr>
        ${lista.map(p => `<tr>
          <td><div class="thumb">🐾</div></td>
          <td><b>${esc(p.nombre)}</b><br><small style="color:var(--muted)">${esc(p.sku)} · ${esc(p.marca || "sin marca")}</small></td>
          <td>${esc(p.categoria)}</td>
          <td><b>${sol(p.precio)}</b>${Number(p.antes) > Number(p.precio)
              ? `<br><small style="color:var(--muted);text-decoration:line-through">${sol(p.antes)}</small>` : ""}</td>
          <td><span class="tag ${p.stock <= 5 ? "anulado" : p.stock <= 15 ? "pendiente" : "entregado"}">${p.stock}</span></td>
          <td><span class="tag ${p.activo ? "pagado" : "off"}">${p.activo ? "Visible" : "Oculto"}</span></td>
          <td style="white-space:nowrap">
            <button class="btn ghost sm" data-editar="${p.id}">Editar</button>
            ${p.activo ? `<button class="btn dan sm" data-borrar="${p.id}">Ocultar</button>` : ""}
          </td></tr>`).join("")}
      </table>
      ${lista.length ? "" : `<div class="vacio"><b>Aún no hay productos</b>Usa "Agregar producto" o corre <code>npm run db:seed</code>.</div>`}
    </div>`;

  $("#nuevo").onclick = () => abrirForm();
  v.querySelectorAll("[data-editar]").forEach(b =>
    b.onclick = () => abrirForm(lista.find(x => x.id == b.dataset.editar)));
  v.querySelectorAll("[data-borrar]").forEach(b =>
    b.onclick = async () => {
      if (!confirm("¿Ocultar este producto de la tienda?\n\nNo se borra: los pedidos antiguos lo conservan y puedes volver a activarlo editándolo.")) return;
      await pedir("/productos/" + b.dataset.borrar, { method: "DELETE" });
      aviso("Producto ocultado"); cargar();
    });
}

/* ---------- Pedidos ---------- */
async function vistaPedidos(v) {
  const lista = await pedir("/pedidos");
  const ESTADOS = ["pendiente", "pagado", "enviado", "entregado", "anulado"];
  v.innerHTML = `
    <div class="head"><h2>Pedidos</h2>
      <span style="color:var(--muted);font-weight:700">${lista.length} registrados</span></div>
    <div class="panel">
      ${lista.length ? `<table>
        <tr><th>Código</th><th>Cliente</th><th>Envío</th><th>Detalle</th><th>Total</th><th>Estado</th></tr>
        ${lista.map(p => `<tr>
          <td><b>${esc(p.codigo)}</b><br><small style="color:var(--muted)">${fecha(p.creado)}</small></td>
          <td>${esc(p.nombre)} ${esc(p.apellido)}<br>
              <small style="color:var(--muted)">${esc(p.telefono)}<br>${esc(p.email)}</small></td>
          <td><small>${esc(p.departamento)}<br>${esc(p.distrito)}<br>${esc(p.direccion)}</small></td>
          <td><ul class="items">
                ${p.items.map(i => `<li>${esc(i.nombre)} × ${i.cantidad}</li>`).join("")}
                ${p.plan_nombre ? `<li>🎁 ${esc(p.plan_nombre)}</li>` : ""}
              </ul>
              <small style="color:var(--muted)">${esc(p.pago)}</small></td>
          <td><b>${sol(p.total)}</b>
              ${Number(p.envio) ? `<br><small style="color:var(--muted)">+ envío ${sol(p.envio)}</small>`
                                : `<br><small style="color:var(--ok)">envío gratis</small>`}</td>
          <td><select data-estado="${p.id}" class="tag ${esc(p.estado)}" style="border:0;padding:6px 10px">
              ${ESTADOS.map(e => `<option value="${e}" ${e === p.estado ? "selected" : ""}>${e}</option>`).join("")}
             </select></td></tr>`).join("")}
      </table>` : `<div class="vacio"><b>Todavía no hay pedidos</b>Cuando alguien compre en la tienda aparecerá aquí.</div>`}
    </div>`;

  v.querySelectorAll("[data-estado]").forEach(s =>
    s.onchange = async () => {
      await pedir(`/pedidos/${s.dataset.estado}/estado`, {
        method: "PUT", body: JSON.stringify({ estado: s.value })
      });
      aviso("Estado actualizado"); cargar();
    });
}

/* ---------- Suscriptores ---------- */
async function vistaSuscriptores(v) {
  const lista = await pedir("/suscriptores");
  v.innerHTML = `
    <div class="head"><h2>Suscriptores</h2>
      <span style="color:var(--muted);font-weight:700">${lista.length} correos</span>
      <div class="sp"></div>
      <button class="btn ghost" id="copiar">Copiar todos los correos</button></div>
    <div class="panel">
      ${lista.length ? `<table>
        <tr><th>Correo</th><th>Origen</th><th>Fecha</th></tr>
        ${lista.map(s => `<tr><td>${esc(s.email)}</td><td>${esc(s.origen)}</td><td>${fecha(s.creado)}</td></tr>`).join("")}
      </table>` : `<div class="vacio"><b>Aún no hay suscriptores</b>Se registran desde el formulario del pie de la tienda.</div>`}
    </div>`;

  $("#copiar").onclick = () => {
    navigator.clipboard.writeText(lista.map(s => s.email).join(", "));
    aviso("Correos copiados al portapapeles");
  };
}

/* ============================================================
   Formulario de producto
   ============================================================ */
function abrirForm(p = null) {
  $("#modal-titulo").textContent = p ? "Editar producto" : "Nuevo producto";
  $("#f-id").value          = p?.id || "";
  $("#f-nombre").value      = p?.nombre || "";
  $("#f-marca").value       = p?.marca || "";
  $("#f-categoria").value   = p?.categoria || "perros";
  $("#f-badge").value       = p?.badge || "";
  $("#f-precio").value      = p?.precio || "";
  $("#f-antes").value       = p?.antes || 0;
  $("#f-stock").value       = p?.stock ?? 10;
  $("#f-rating").value      = p?.rating || 5;
  $("#f-reviews").value     = p?.reviews || 0;
  $("#f-activo").value      = p ? String(p.activo) : "1";
  $("#f-resumen").value     = p?.resumen || "";
  $("#f-descripcion").value = p?.descripcion || "";
  $("#f-specs").value       = Array.isArray(p?.specs) ? p.specs.join("\n") : "";
  $("#f-rec-t").value       = p?.rec_titulo || "";
  $("#f-rec-x").value       = p?.rec_texto || "";
  $("#f-img").value         = p?.img || "";
  $("#f-clip").value        = p?.clip || "";
  $("#modal").classList.add("on");
}

$("#form-prod").onsubmit = async e => {
  e.preventDefault();
  const id = $("#f-id").value;
  const datos = {
    nombre: $("#f-nombre").value.trim(),
    marca: $("#f-marca").value.trim(),
    categoria: $("#f-categoria").value,
    badge: $("#f-badge").value.trim(),
    precio: $("#f-precio").value,
    antes: $("#f-antes").value || 0,
    stock: $("#f-stock").value,
    rating: $("#f-rating").value || 5,
    reviews: $("#f-reviews").value || 0,
    activo: $("#f-activo").value,
    resumen: $("#f-resumen").value.trim(),
    descripcion: $("#f-descripcion").value.trim(),
    specs: $("#f-specs").value,
    rec_titulo: $("#f-rec-t").value.trim(),
    rec_texto: $("#f-rec-x").value.trim(),
    img: $("#f-img").value.trim(),
    clip: $("#f-clip").value.trim()
  };
  try {
    if (id) {
      await pedir("/productos/" + id, { method: "PUT", body: JSON.stringify(datos) });
      aviso("Producto actualizado");
    } else {
      const r = await pedir("/productos", { method: "POST", body: JSON.stringify(datos) });
      aviso(`Producto creado (${r.sku}). Deja su foto en media/products/`);
    }
    $("#modal").classList.remove("on");
    cargar();
  } catch (e) {
    aviso(e.message, "dan");
  }
};

/* ============================================================
   Eventos generales
   ============================================================ */
$("#btn-entrar").onclick = () => entrar($("#clave").value);
$("#clave").onkeydown = e => e.key === "Enter" && entrar($("#clave").value);
$("#cancelar").onclick = () => $("#modal").classList.remove("on");
$("#modal").onclick = e => e.target.id === "modal" && $("#modal").classList.remove("on");
$("#salir").onclick = e => { e.preventDefault(); salir(); };

document.querySelectorAll("[data-tab]").forEach(b =>
  b.onclick = () => {
    TAB = b.dataset.tab;
    document.querySelectorAll("[data-tab]").forEach(x => x.classList.toggle("on", x === b));
    cargar();
  });

/* Si ya había clave guardada, entra directo */
if (CLAVE) entrar(CLAVE); else $("#login").style.display = "grid";
