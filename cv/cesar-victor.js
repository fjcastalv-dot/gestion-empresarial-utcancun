/* =========================================================
   CÉSAR VÍCTOR · Asistente de CV de Gestión Empresarial UT Cancún
   Funciona solo con archivos estáticos: sin IA, sin servidor y sin
   servicios externos. Lee las vacantes de js/datos.js (VACANTES),
   reglas y textos de cv/reglas-revision.js y arma el .docx con
   cv/generar-docx.js. El avance se guarda en este dispositivo.
   ========================================================= */
(function () {
"use strict";
const R = window.CV_REGLAS, CFG = R.CV_CONFIG, DX = window.CV_DOCX;
if (!R || !DX) return;
const e = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
window.CV_ESC = e;
const PDF_SRC = "vendor/pdfjs/pdf.min.js", PDF_WORKER = "vendor/pdfjs/pdf.worker.min.js";

/* ---------------- Guardado (localStorage con try/catch) ---------------- */
const nuevoCV = () => ({ nombreCompleto: "", situacion: "", objetivo: "", carrera: "", nivel: "", egreso: null, estudios: [], experiencias: [], sinExp: false,
  proyectos: [], blandas: [], skills: [], idiomas: [], certs: [], ciudad: "", tel: "", correo: "", link: "", perfil: "", perfilEditado: false });
const nuevo = () => ({ v: 1, nombre: "", modo: "", vacId: "", step: "inicio", hist: [], cv: nuevoCV(), req: {}, donde: {}, lessons: {}, terminado: false, sitRev: "", final: false, editando: "", res: null, cheer: 0 });
const KEY = CFG.storageKey;
function cargar() { try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (!s || s.v !== 1) return null; const o = Object.assign(nuevo(), s); o.cv = Object.assign(nuevoCV(), s.cv || {}); return o; } catch (_) { return null; } }
function guardar() { try { localStorage.setItem(KEY, JSON.stringify({ ...S, res: null, eco: "", flash: "" })); } catch (_) {} }
function borrarTodo() { try { localStorage.removeItem(KEY); } catch (_) {} }
let S = cargar() || nuevo();

/* ---------------- Vacantes ---------------- */
const slug = s => R.norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const idDe = v => v.id || slug(`${v.puesto}-${v.empresa}`);
function vacantes() {
  const all = typeof window.vacantesActivas === "function" ? window.vacantesActivas() : (typeof VACANTES !== "undefined" ? VACANTES : []);
  return all.filter(v => v.activa !== false);
}
const vac = () => S.vacId ? vacantes().find(v => idDe(v) === S.vacId) || null : null;
const reqsDe = v => v ? [...(v.obligatorios || []).map(r => ({ r, tipo: "obligatorio" })), ...(v.deseables || []).map(r => ({ r, tipo: "deseable" }))] : [];
const imgDe = v => v.imagen || v.flyer || "";
const postular = v => typeof window.postularHref === "function" ? window.postularHref(v) : "#bolsa";

/* ---------------- Texto con variables ---------------- */
const nom = () => e(S.nombre || "");
const lista = a => a.length <= 1 ? a.join("") : a.slice(0, -1).join(", ") + " y " + a[a.length - 1];
const ANIMO = ["¡Vas muy bien, {nombre}! 💪", "¡Eso suma muchísimo en tu CV!", "Ya casi está, solo un par de cosas más."];

/* ---------------- Estructura del asistente ---------------- */
const ICON = {
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M12 18v-6M9 15l3-3 3 3"/></svg>',
  dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>'
};
document.body.insertAdjacentHTML("beforeend", `
<button class="cv-fab" id="cvFab" type="button" aria-haspopup="dialog" aria-controls="cvPanel"><span class="cv-av" aria-hidden="true">CV</span><span class="long">Arma tu CV con César Víctor</span><span class="short">Arma tu CV</span></button>
<section class="cv-panel" id="cvPanel" role="dialog" aria-modal="false" aria-labelledby="cvTitle" hidden>
  <header class="cv-head"><span class="cv-av" aria-hidden="true">CV</span><div><b id="cvTitle">César Víctor</b><small>Asistente de CV · UT Cancún</small></div>
    <button class="cv-x" type="button" id="cvClose" aria-label="Cerrar el asistente">${ICON.x}</button></header>
  <div class="cv-prog" id="cvProg"><div class="lbl"><span id="cvBlock"></span><span id="cvPct"></span></div><div class="bar" role="progressbar" aria-labelledby="cvBlock" aria-valuemin="0" aria-valuemax="100" id="cvBarWrap"><i id="cvBar"></i></div></div>
  <div class="cv-body" id="cvBody" role="log" aria-live="polite" aria-relevant="additions"></div>
  <div class="cv-foot"><div id="cvCtl" class="cv-ctl"></div>
    <p class="cv-legal">Tu información se queda en este dispositivo; no se envía a ningún servidor. Si usas una computadora compartida, presiona «Borrar mis datos» al terminar.
    <a href="#privacidad" data-cv-priv>Aviso de privacidad</a> · <button class="cv-link" type="button" data-cv-borrar style="font-size:.72rem;padding:0">Borrar mis datos</button></p></div>
</section>`);
const $ = id => document.getElementById(id);
const panel = $("cvPanel"), fab = $("cvFab"), body = $("cvBody"), ctl = $("cvCtl");

/* ---------------- Bloques y progreso ---------------- */
const BLOQUES_CREAR = ["Sobre ti", "Educación", "Requisitos", "Experiencia", "Proyectos", "Habilidades blandas", "Habilidades", "Contacto", "Perfil", "Tu CV"];
const BLOQUES_REV = ["Tu situación", "Tu PDF", "Resultado"];
function progreso(bloque) {
  const crear = BLOQUES_CREAR.includes(bloque), rev = BLOQUES_REV.includes(bloque);
  $("cvProg").hidden = !(crear || rev);
  if (!crear && !rev) return;
  const L = crear ? BLOQUES_CREAR.filter(b => b !== "Requisitos" || reqsDe(vac()).length) : BLOQUES_REV;
  const i = Math.max(0, L.indexOf(bloque)), p = Math.round(((i + 1) / L.length) * 100);
  $("cvBlock").textContent = `${bloque} · ${i + 1} de ${L.length}`; $("cvPct").textContent = p + "%";
  $("cvBar").style.setProperty("--p", p + "%"); $("cvBarWrap").setAttribute("aria-valuenow", p);
}

/* ---------------- Mensajes ---------------- */
function bot(html, cls = "") { body.insertAdjacentHTML("beforeend", `<div class="cv-msg ${cls}"><span class="cv-av" aria-hidden="true">CV</span><div class="cv-bub">${html}</div></div>`); return body.lastElementChild; }
function yo(txt) { body.insertAdjacentHTML("beforeend", `<div class="cv-msg me"><div class="cv-bub">${e(txt)}</div></div>`); }
const porQue = k => R.POR_QUE[k] ? ` <button class="cv-why" type="button" aria-expanded="false" data-why="${k}">¿Por qué?</button><span class="cv-why-txt" hidden>${e(R.POR_QUE[k])}</span>` : "";
const leccion = k => { S.lessons[k] = (S.lessons[k] || 0) + 1; };
document.addEventListener("click", ev => {
  const w = ev.target.closest(".cv-why"); if (!w) return;
  const t = w.nextElementSibling, open = w.getAttribute("aria-expanded") === "true";
  w.setAttribute("aria-expanded", String(!open)); if (t) t.hidden = open;
});

/* ---------------- Navegación entre pasos ---------------- */
// Un paso puede llevar parámetro: "b3_puesto:1" (experiencia número 1)
const base = id => String(id).split(":")[0];
const par = () => { const p = String(S.step).split(":")[1]; return p === undefined ? null : +p; };
function go(id, { atras = false } = {}) {
  const de = STEPS[base(S.step)], a = STEPS[base(id)];
  // Edición desde la vista previa: al salir del bloque, regresa a la vista previa
  if (!atras && S.editando && a && a.bloque !== S.editando && base(id) !== "b8_preview") { id = "b8_preview"; S.editando = ""; }
  if (!atras && de && a && BLOQUES_CREAR.includes(a.bloque) && de.bloque !== a.bloque && BLOQUES_CREAR.includes(de.bloque) && a.bloque !== "Tu CV") S.animo = true;
  if (!atras && S.step && S.step !== id && base(S.step) !== "reanudar") S.hist.push(S.step);
  if (S.hist.length > 80) S.hist = S.hist.slice(-80);
  S.step = id; guardar(); pintar();
}
function atras() { const p = S.hist.pop(); if (p) { S.eco = ""; S.flash = ""; S.step = p; guardar(); pintar(); } }
function pintar() {
  const st = STEPS[base(S.step)] || STEPS.inicio;
  body.innerHTML = ""; ctl.innerHTML = "";
  progreso(st.bloque);
  if (S.eco) { yo(S.eco); S.eco = ""; }
  if (S.flash) { bot(S.flash); S.flash = ""; }
  if (S.animo) { bot(e(ANIMO[S.cheer++ % ANIMO.length].replace("{nombre}", S.nombre || "")), "cheer"); S.animo = false; }
  st.run(par());
  guardar();
  requestAnimationFrame(() => {
    body.scrollTop = body.scrollHeight;
    const f = ctl.querySelector("input:not([type=checkbox]):not([type=file]),textarea,select") || ctl.querySelector("button");
    if (f && !panel.hidden && !matchMedia("(hover:none)").matches) f.focus({ preventScroll: true });
  });
}

/* ---------------- Controles reutilizables ---------------- */
function botones(opciones, alElegir, { col = false } = {}) {
  const d = document.createElement("div"); d.className = "cv-opts" + (col ? " col" : "");
  d.innerHTML = opciones.map(([t, v], i) => `<button class="chip-btn" type="button" data-i="${i}">${t}</button>`).join("");
  d.addEventListener("click", ev => { const b = ev.target.closest("[data-i]"); if (b) alElegir(opciones[+b.dataset.i][1], b.textContent); });
  ctl.appendChild(d); return d;
}
function navegacion({ siguiente, textoSig = "Continuar", ejemplo, extra = "" } = {}) {
  const d = document.createElement("div"); d.className = "cv-nav";
  d.innerHTML = `${S.hist.length ? '<button class="btn btn-ghost" type="button" data-nav="atras">Anterior</button>' : ""}
    ${ejemplo ? '<button class="cv-link" type="button" data-nav="ej">Ver ejemplo</button>' : ""}${extra}<span class="grow"></span>
    ${siguiente ? `<button class="btn btn-primary" type="submit" data-nav="sig">${textoSig}</button>` : ""}`;
  d.addEventListener("click", ev => {
    const b = ev.target.closest("[data-nav]"); if (!b) return;
    if (b.dataset.nav === "atras") atras();
    if (b.dataset.nav === "ej") { if (!body.querySelector(".cv-ej")) bot(ejemplo, "cv-ej"); body.scrollTop = body.scrollHeight; b.setAttribute("aria-expanded", "true"); }
  });
  return d;
}
/* Formulario de un paso: campos + navegación. onSig devuelve false si no debe avanzar. */
function formulario(html, { onSig, textoSig, ejemplo, extra } = {}) {
  const f = document.createElement("form"); f.className = "cv-form"; f.noValidate = true;
  f.innerHTML = `<div style="display:grid;gap:10px">${html}<p class="cv-err" role="alert" data-err></p></div>`;
  f.appendChild(navegacion({ siguiente: !!onSig, textoSig, ejemplo, extra }));
  f.addEventListener("submit", ev => { ev.preventDefault(); f.querySelector("[data-err]").textContent = ""; onSig && onSig(f); });
  ctl.appendChild(f);
  f.querySelectorAll("input,textarea").forEach(el => vigilarSensibles(el, f));
  return f;
}
const err = (f, m) => { f.querySelector("[data-err]").textContent = m; };
const campo = (label, input, ayuda = "") => `<label class="cv-field"><span>${label}</span>${input}${ayuda ? `<small class="muted" style="font-size:.78rem">${ayuda}</small>` : ""}</label>`;
const inTxt = (name, val = "", { ph = "", type = "text", ac = "" } = {}) => `<input class="cv-in" name="${name}" type="${type}" value="${e(val)}" placeholder="${e(ph)}" ${ac ? `autocomplete="${ac}"` : ""}>`;
const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
const mesAnio = (pre, f) => `<div class="cv-row2"><label class="cv-field"><span>Mes</span><select name="${pre}m"><option value="">Mes</option>${MESES.map((m, i) => `<option value="${i + 1}" ${f && +f.m === i + 1 ? "selected" : ""}>${m}</option>`).join("")}</select></label>
  <label class="cv-field"><span>Año</span><input class="cv-in" name="${pre}y" inputmode="numeric" maxlength="4" placeholder="aaaa" value="${f && f.y ? f.y : ""}"></label></div>`;
const leeMesAnio = (f, pre) => { const m = +f.elements[pre + "m"].value, y = +f.elements[pre + "y"].value; return y >= 1960 && y <= 2100 ? { m: m || null, y } : null; };

/* Aviso de datos sensibles en cualquier campo (no bloquea) */
function vigilarSensibles(el, cont) {
  let box = null, t;
  const rev = () => {
    const s = R.datosSensibles(el.value);
    if (s.length) {
      if (!box) { box = document.createElement("div"); box.className = "cv-alert danger"; el.insertAdjacentElement("afterend", box); }
      box.innerHTML = `Ojo, ${nom()} 👀 Ese dato no va en tu CV («${e(s[0].texto)}»). Las empresas no lo necesitan para evaluarte y es mejor cuidar tu información.${porQue("sensibles")}`;
      if (!el.dataset.sens) { el.dataset.sens = 1; leccion("sensibles"); }
    } else if (box) { box.remove(); box = null; }
  };
  el.addEventListener("input", () => { clearTimeout(t); t = setTimeout(rev, 350); });
  rev();
}

/* Alertas en vivo para actividades (una por línea), con verbos tocables */
function alertasVivas(ta, cont, { maxLineas = 5, omitir = [] } = {}) {
  const box = document.createElement("div"); box.className = "cv-alerts"; ta.closest("label").insertAdjacentElement("afterend", box);
  let t, masVerbos = false;
  const upd = () => {
    const lineas = ta.value.split("\n");
    let html = "";
    const llenas = lineas.filter(l => l.trim()).length;
    if (llenas > maxLineas) html += `<div class="cv-alert">Escribe máximo ${maxLineas} ${maxLineas === 1 ? "línea" : "líneas"}: elige las más importantes.</div>`;
    lineas.forEach((l, i) => {
      if (!l.trim()) return;
      R.alertasLinea(l).filter(a => !omitir.includes(a.clave)).forEach(a => {
        html += `<div class="cv-alert"><span class="ln">Línea ${i + 1}:</span> ${e(a.msg)}${porQue(a.clave)}${a.verbos ? `<div class="cv-verbs" aria-label="Verbos sugeridos: toca uno para cambiar el inicio">${CFG.verbos.map((v, k) => `<button type="button" data-line="${i}" data-verb="${e(v)}" ${k >= 6 && !masVerbos ? "hidden" : ""}>${e(v)}</button>`).join("")}${masVerbos ? "" : '<button type="button" data-mas>Más verbos…</button>'}</div>` : ""}</div>`;
      });
    });
    box.innerHTML = html;
  };
  ta.addEventListener("input", () => { clearTimeout(t); t = setTimeout(upd, 450); });
  box.addEventListener("click", ev => {
    if (ev.target.closest("[data-mas]")) { masVerbos = true; upd(); return; }
    const b = ev.target.closest("[data-verb]"); if (!b) return;
    const ls = ta.value.split("\n"); ls[+b.dataset.line] = R.cambiarInicio(ls[+b.dataset.line], b.dataset.verb);
    ta.value = ls.join("\n"); upd(); ta.focus();
  });
  upd();
}
const contarAlertas = (lineas, omitir = []) => lineas.forEach(l => [...new Set(R.alertasLinea(l).map(a => a.clave))].filter(k => !omitir.includes(k)).forEach(leccion));

/* Etiquetas (herramientas) */
function etiquetas(arr, sugerencias, { label = "Agrega una herramienta" } = {}) {
  const d = document.createElement("div"); d.style.display = "grid"; d.style.gap = "8px";
  const pintarTags = () => {
    const sug = sugerencias.filter(s => !arr.some(a => R.norm(a) === R.norm(s)));
    d.innerHTML = `<div class="cv-tags" aria-label="Seleccionadas">${arr.map((t, i) => `<span class="cv-tag">${e(t)}<button type="button" data-del="${i}" aria-label="Quitar ${e(t)}">×</button></span>`).join("") || '<span class="muted" style="font-size:.84rem">Aún no agregas ninguna.</span>'}</div>
      <div class="cv-row2" style="grid-template-columns:1fr auto"><label class="cv-field"><span class="sr" style="position:absolute;left:-9999px">${label}</span><input class="cv-in" data-new placeholder="${label}"></label><button class="btn btn-ghost" type="button" data-add>Agregar</button></div>
      ${sug.length ? `<div class="cv-sug" aria-label="Sugerencias">${sug.map(s => `<button type="button" data-s="${e(s)}">+ ${e(s)}</button>`).join("")}</div>` : ""}`;
  };
  const agregar = v => { v = String(v || "").trim().replace(/,$/, ""); if (v && !arr.some(a => R.norm(a) === R.norm(v))) arr.push(v); pintarTags(); d.querySelector("[data-new]").focus(); };
  d.addEventListener("click", ev => {
    const x = ev.target.closest("[data-del]"), s = ev.target.closest("[data-s]"), a = ev.target.closest("[data-add]");
    if (x) { arr.splice(+x.dataset.del, 1); pintarTags(); }
    if (s) agregar(s.dataset.s);
    if (a) agregar(d.querySelector("[data-new]").value);
  });
  d.addEventListener("keydown", ev => { if (ev.target.matches("[data-new]") && (ev.key === "Enter" || ev.key === ",")) { ev.preventDefault(); agregar(ev.target.value); } });
  pintarTags();
  return d;
}

/* Tarjetas de vacantes (mismo estilo de la página) */
function tarjetasVacantes(alElegir) {
  const vs = vacantes();
  const d = document.createElement("div"); d.className = "cv-vacs";
  d.innerHTML = vs.map((v, i) => `<button type="button" class="cv-card cv-vac" data-v="${i}">${imgDe(v) ? `<img src="${e(imgDe(v))}" alt="">` : '<span class="cv-av" style="width:64px;height:64px;border-radius:10px">CV</span>'}
    <span><h4>${e(v.puesto)}</h4><p>${e(v.empresa)}${v.ubicacion ? " · " + e(v.ubicacion) : ""}</p></span></button>`).join("");
  d.addEventListener("click", ev => { const b = ev.target.closest("[data-v]"); if (b) alElegir(vs[+b.dataset.v]); });
  ctl.appendChild(d); return vs.length;
}

/* Lista editable (experiencias, proyectos…) */
function listaEditable(items, texto, alEditar, alQuitar) {
  if (!items.length) return;
  const d = document.createElement("div"); d.className = "cv-list";
  d.innerHTML = items.map((x, i) => `<div class="cv-item"><span>${e(texto(x))}</span>${alEditar ? `<button type="button" data-ed="${i}">Editar</button>` : ""}<button type="button" data-q="${i}" aria-label="Quitar">Quitar</button></div>`).join("");
  d.addEventListener("click", ev => { const a = ev.target.closest("[data-ed]"), q = ev.target.closest("[data-q]"); if (a) alEditar(+a.dataset.ed); if (q) alQuitar(+q.dataset.q); });
  ctl.appendChild(d);
}

/* Tarjeta «Lo que aprendiste hoy» */
function aprendiste() {
  const top = Object.entries(S.lessons).filter(([k]) => R.LECCION[k]).sort((a, b) => b[1] - a[1]);
  const vistos = new Set(), lst = [];
  for (const [k] of top) { const t = R.LECCION[k]; if (!vistos.has(t)) { vistos.add(t); lst.push(k); } if (lst.length === 3) break; }
  if (!lst.length) return "";
  return `<div class="cv-learn"><h4>📚 Lo que aprendiste hoy</h4><ol>${lst.map(k => `<li><b>${e(R.LECCION[k])}</b>.${porQue(k)}</li>`).join("")}</ol></div>`;
}

/* Bloque «Match con la vacante» */
function matchHTML(m, pdf = false) {
  if (!m) return "";
  const ic = { si: "✅", poco: "🟡", no: "⬜" };
  const faltan = m.items.filter(i => i.estado === "no");
  return `<b>Match con la vacante</b><ul class="cv-match">${m.items.map(i => `<li>${ic[i.estado]} ${e(i.req)}${i.tipo === "deseable" ? ' <span class="muted">(deseable)</span>' : ""}</li>`).join("")}</ul>
    ${faltan.length ? `<p style="margin-top:6px">Para lo que aún no cubres: busca un curso gratuito, practícalo en un proyecto o menciona en la entrevista que estás aprendiendo.${porQue("todaviaNo")}</p>` : ""}
    ${m.pct !== null ? `<p style="margin-top:6px">Palabras clave de la vacante en tu CV: <b>${m.pct}%</b>${porQue("palabrasClave")}</p>${m.palabras.some(p => !p.ok) ? `<p class="muted" style="font-size:.84rem">No aparecen: ${e(m.palabras.filter(p => !p.ok).map(p => p.k).join(", "))}.</p>` : ""}` : ""}
    ${pdf && (faltan.length || m.palabras.some(p => !p.ok)) ? `<p class="muted" style="font-size:.84rem;margin-top:4px">Agrégalos solo si de verdad los tienes.</p>` : ""}`;
}

/* Perfil automático */
function perfilAuto() {
  const c = S.cv;
  const sit = { "Estudiante": "Estudiante", "En estadía": "Estudiante en estadía", "Egresado(a) reciente": "Egresado(a)", "Con experiencia laboral": "Profesional" }[c.situacion] || "Estudiante";
  const cuenta = {};
  [...c.experiencias.flatMap(x => x.tools || []), ...c.skills].forEach(t => { const k = t.trim(); if (k) cuenta[k] = (cuenta[k] || 0) + 1; });
  const top = Object.entries(cuenta).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]);
  const vineta = [...c.experiencias.flatMap(x => x.acts || []), ...c.proyectos.flatMap(p => (p.logro || "").split("\n"))].map(s => s.trim()).find(l => /\d/.test(l));
  const bl = (c.blandas || []).filter(b => b.ej).slice(0, 2).map(b => b.h.toLowerCase());
  const conExp = c.experiencias.some(x => x.puesto);
  return `${sit} de ${c.carrera || "tu carrera"}${c.nivel ? ` (${c.nivel})` : ""} en la UT Cancún${top.length ? `, con ${conExp ? "experiencia en" : "manejo de"} ${lista(top)}` : ""}.${bl.length ? ` Destaco en ${lista(bl)}.` : ""}${vineta ? " " + vineta.replace(/\.$/, "") + "." : ""}`;
}

/* ---------------- Lectura de PDF con pdf.js (en el navegador) ---------------- */
let pdfjs = null;
async function cargarPdf() {
  if (pdfjs) return pdfjs;
  pdfjs = await import(new URL(PDF_SRC, document.baseURI).href);
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(PDF_WORKER, document.baseURI).href;
  return pdfjs;
}
async function leerPdf(file) {
  const lib = await cargarPdf();
  const doc = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false }).promise;
  const lineas = []; let imagenes = false, conHueco = 0, total = 0;
  const IMG = [lib.OPS.paintImageXObject, lib.OPS.paintInlineImageXObject, lib.OPS.paintImageMaskXObject].filter(x => x !== undefined);
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p), vp = page.getViewport({ scale: 1 });
    const tc = await page.getTextContent();
    const filas = [];
    for (const it of tc.items) {
      if (!it.str || !it.str.trim()) continue;
      const y = it.transform[5], x = it.transform[4];
      let f = filas.find(r => Math.abs(r.y - y) < 3);
      if (!f) { f = { y, items: [] }; filas.push(f); }
      f.items.push({ x, w: it.width || 0, s: it.str });
    }
    filas.sort((a, b) => b.y - a.y);
    for (const f of filas) {
      f.items.sort((a, b) => a.x - b.x);
      let txt = "", fin = null, hueco = false, segs = [[]];
      for (const it of f.items) {
        if (fin !== null) { const g = it.x - fin; if (g > vp.width * .12) segs.push([]); txt += g > 1.5 ? " " : ""; }
        segs[segs.length - 1].push(it); txt += it.s; fin = it.x + it.w;
      }
      // Hay columnas si después de un hueco grande sigue un bloque de 3+ palabras que empieza a media página
      if (segs.length > 1) hueco = segs.slice(1).some(sg => { const t = sg.map(x => x.s).join(" ").trim(); return sg[0].x < vp.width * .72 && t.split(/\s+/).length >= 3 && !/(19|20)\d{2}|actual/i.test(t); });
      const t = txt.replace(/\s+/g, " ").trim(); if (!t) continue;
      lineas.push(t); total++; if (hueco && t.split(" ").length > 1) conHueco++;
    }
    try { const ops = await page.getOperatorList(); if (ops.fnArray.some(fn => IMG.includes(fn))) imagenes = true; } catch (_) {}
  }
  const texto = lineas.join("\n");
  return { texto, lineas, paginas: doc.numPages, imagenes, columnas: total >= 8 && conHueco / total > .2 && conHueco >= 4 };
}

/* ---------------- Descarga del .docx ---------------- */
async function descargar(btn) {
  if (btn) { btn.disabled = true; btn.innerHTML = '<span class="cv-spin"></span> Preparando tu CV…'; }
  try {
    const blob = await DX.generarDocx(S.cv, vac());
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = DX.nombreArchivo(S.cv, vac());
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    S.terminado = true; guardar(); return true;
  } catch (er) {
    bot("No pude generar el archivo en este momento 😕 Revisa tu conexión y vuelve a intentarlo.");
    if (btn) { btn.disabled = false; btn.innerHTML = `${ICON.dl}Descargar mi CV (.docx)`; }
    return false;
  }
}

/* ======================================================
   PASOS
   ====================================================== */
const STEPS = {};
const sigReq = () => { const rs = reqsDe(vac()); return rs.length ? "req:0" : (S.terminado ? "b8_preview" : "b3_intro"); };
const exp = i => (S.cv.experiencias[i] ||= { puesto: "", empresa: "", ciudad: "", ini: null, fin: null, actual: false, acts: [], tools: [] });
const proy = i => (S.cv.proyectos[i] ||= { nombre: "", desc: "", logro: "" });

/* Paso de texto simple */
function pasoTexto(bloque, { msg, label, get, set, ph, sig, ayuda, opcional, validar, ejemplo, type }) {
  return { bloque, run(i) {
    bot(typeof msg === "function" ? msg(i) : msg);
    formulario(campo(label, inTxt("v", get(i), { ph, type }), ayuda), { ejemplo, onSig(f) {
      const v = f.elements.v.value.trim();
      if (!v && !opcional) return err(f, "Escribe tu respuesta para continuar.");
      const m = validar && v ? validar(v) : ""; if (m) return err(f, m);
      set(v, i); if (v) S.eco = v; go(typeof sig === "function" ? sig(i, v) : sig);
    } });
  } };
}

/* ---- Inicio y menú ---- */
STEPS.inicio = { bloque: "", run() {
  const v = vac();
  bot(v ? `¡Hola! 👋 Soy César Víctor, pero mis amigos me dicen CV, de Gestión Empresarial de la UT Cancún. Veo que te interesa la vacante de <b>${e(v.puesto)}</b> en <b>${e(v.empresa)}</b>. ¡Vamos a preparar tu CV para ella! ¿Cómo te llamas?`
        : "¡Hola! 👋 Soy César Víctor, pero mis amigos me dicen CV, de Gestión Empresarial de la UT Cancún. Te voy a ayudar a tener un CV que te abra puertas. ¿Cómo te llamas?");
  formulario(campo("Tu nombre", inTxt("v", S.nombre, { ph: "Escribe tu nombre", ac: "given-name" })), { onSig(f) {
    const n = f.elements.v.value.trim(); if (!n) return err(f, "Escribe tu nombre para empezar.");
    S.nombre = n.split(/\s+/)[0].replace(/^./, c => c.toUpperCase()); S.eco = n;
    go(v ? "vac_elige" : "menu");
  } });
} };
STEPS.menu = { bloque: "", run() {
  bot(`¡Mucho gusto, ${nom()}! ¿Qué hacemos hoy?`);
  botones([["1️⃣ Crear mi CV desde cero", "crear"], ["2️⃣ Revisar el CV que ya tengo", "revisar"], ["3️⃣ Preparar mi CV para una vacante", "vacante"]], (o, t) => {
    S.eco = t.replace(/^\S+\s/, ""); S.final = false;
    if (o === "crear") { S.modo = "crear"; S.vacId = ""; go("b1_nombre"); }
    if (o === "revisar") { S.modo = "revisar"; S.vacId = ""; go("rev_sit"); }
    if (o === "vacante") { S.modo = "vacante"; go("vac_lista"); }
  }, { col: true });
  ctl.appendChild(navegacion());
} };
STEPS.reanudar = { bloque: "", run() {
  if (S.terminado) {
    bot(`¡Qué bueno verte de nuevo, ${nom()}! ¿Ya tienes tu CV en PDF? ¡Súbelo para la revisión final!`);
    botones([["Subir mi PDF para la revisión final", "pdf"], ["Descargar de nuevo mi CV", "dl"], ["Empezar de nuevo", "nuevo"]], o => {
      if (o === "pdf") { S.final = true; S.hist = []; go("rev_pdf"); }
      if (o === "dl") { S.hist = []; go("cierre"); }
      if (o === "nuevo") reiniciar(true);
    }, { col: true });
  } else {
    bot(`¡Qué bueno verte de nuevo, ${nom()}! Guardé tu avance. ¿Seguimos donde nos quedamos o empezamos de nuevo?`);
    botones([["Seguir donde nos quedamos", "seguir"], ["Empezar de nuevo", "nuevo"]], o => {
      if (o === "seguir") { const s = S.resume || "menu"; S.resume = ""; S.step = s; guardar(); pintar(); }
      else reiniciar(true);
    });
  }
} };
function reiniciar(conservarNombre) {
  const n = conservarNombre ? S.nombre : "";
  S = nuevo(); S.nombre = n; guardar();
  S.step = n ? "menu" : "inicio"; pintar();
}

/* ---- Modo vacante ---- */
STEPS.vac_lista = { bloque: "", run() {
  bot(S.terminado && S.modo === "otra" ? `¿Para qué vacante preparamos tu CV ahora, ${nom()}?` : "¡Va! Elige la vacante que te interesa:");
  if (!tarjetasVacantes(v => { S.vacId = idDe(v); S.eco = v.puesto; if (S.modo === "otra") { S.cv.objetivo = v.puesto; S.req = {}; S.donde = {}; go(reqsDe(v).length ? "vac_resumen" : "b8_preview"); } else go("vac_elige"); })) {
    bot("Por ahora no hay vacantes activas. ¡Pero podemos dejar tu CV listo para cuando lleguen!");
    botones([["Crear mi CV desde cero", "c"]], () => { S.modo = "crear"; go("b1_nombre"); });
  }
  ctl.appendChild(navegacion());
} };
STEPS.vac_elige = { bloque: "", run() {
  const v = vac(); if (!v) return go("menu");
  if (!S.hist.length || base(S.hist[S.hist.length - 1]) !== "inicio")
    bot(`¡Hola${S.nombre ? ", " + nom() : ""}! 👋 Veo que te interesa la vacante de <b>${e(v.puesto)}</b> en <b>${e(v.empresa)}</b>.`);
  bot("¿Empezamos tu CV desde cero o revisamos el que ya tienes?");
  botones([["Empezar desde cero", "crear"], ["Revisar el que ya tengo", "revisar"]], (o, t) => {
    S.eco = t; S.final = false;
    if (o === "crear") { const n = S.cv.nombreCompleto; S.modo = "crear"; S.cv = nuevoCV(); S.cv.nombreCompleto = n; S.cv.objetivo = v.puesto; S.req = {}; S.donde = {}; S.terminado = false; go(reqsDe(v).length ? "vac_resumen" : "b1_nombre"); }
    else { S.modo = "revisar"; go("rev_sit"); }
  });
  ctl.appendChild(navegacion());
} };
STEPS.vac_resumen = { bloque: "Requisitos", run() {
  const v = vac(), ob = (v.obligatorios || []).map(R.limpiaReq), de = (v.deseables || []).map(R.limpiaReq);
  bot(`Esto pide la vacante: <b>${e(ob.join("; ") || "—")}</b>.${de.length ? ` Deseables: <b>${e(de.join("; "))}</b>.` : ""}`);
  bot(S.modo === "otra" ? "Te preguntaré por cada requisito para ajustar tu CV." : "Te preguntaré por cada requisito más adelante. ¡Empecemos! 🚀");
  formulario("", { onSig() { go(S.modo === "otra" ? "req:0" : "b1_nombre"); } });
} };

/* ---- Bloque 1 · Sobre ti ---- */
STEPS.b1_nombre = pasoTexto("Sobre ti", { msg: "¿Cuál es tu nombre completo, tal como quieres que aparezca en tu CV?", label: "Nombre completo",
  get: () => S.cv.nombreCompleto || S.nombre, set: v => { S.cv.nombreCompleto = v; }, ph: "Nombre(s) y apellidos", sig: "b1_sit" });
STEPS.b1_sit = { bloque: "Sobre ti", run() {
  bot("¿En qué situación estás ahora?");
  botones(CFG.situaciones.map(s => [s, s]), s => { S.cv.situacion = s; S.eco = s; go(vac() ? "b2_carrera" : "b1_obj"); });
  ctl.appendChild(navegacion());
} };
STEPS.b1_obj = pasoTexto("Sobre ti", { msg: "¿Qué puesto o área te gustaría?", label: "Puesto o área", get: () => S.cv.objetivo, set: v => { S.cv.objetivo = v; }, ph: "Ejemplo: Auxiliar de Recursos Humanos", sig: "b2_carrera" });

/* ---- Bloque 2 · Educación ---- */
STEPS.b2_carrera = { bloque: "Educación", run() {
  bot("¿Qué carrera estudias o estudiaste?");
  const enLista = CFG.carreras.includes(S.cv.carrera), otra = S.cv.carrera && !enLista;
  const f = formulario(campo("Carrera", `<select name="sel"><option value="">Elige tu carrera</option>${CFG.carreras.map(c => `<option ${c === S.cv.carrera ? "selected" : ""}>${e(c)}</option>`).join("")}<option value="__otra" ${otra ? "selected" : ""}>Otra</option></select>`) +
    `<div data-otra ${otra ? "" : "hidden"}>${campo("Escribe tu carrera", inTxt("otra", otra ? S.cv.carrera : ""))}</div>`, { onSig(f) {
    const v = f.elements.sel.value === "__otra" ? f.elements.otra.value.trim() : f.elements.sel.value;
    if (!v) return err(f, "Elige o escribe tu carrera."); S.cv.carrera = v; S.eco = v; go("b2_nivel");
  } });
  f.elements.sel.addEventListener("change", () => { f.querySelector("[data-otra]").hidden = f.elements.sel.value !== "__otra"; });
} };
STEPS.b2_nivel = { bloque: "Educación", run() {
  bot("¿Qué nivel?");
  botones(CFG.niveles.map(n => [n, n]), n => { S.cv.nivel = n; S.eco = n; go("b2_egreso"); });
  ctl.appendChild(navegacion());
} };
STEPS.b2_egreso = { bloque: "Educación", run() {
  bot("¿Cuándo egresaste o cuándo planeas egresar?");
  formulario(mesAnio("e", S.cv.egreso), { onSig(f) {
    const d = leeMesAnio(f, "e"); if (!d || !d.m) return err(f, "Elige el mes y escribe el año (4 dígitos).");
    S.cv.egreso = d; S.eco = (DX.futuro(d) ? "Egreso esperado: " : "") + DX.fecha(d); go("b2_otros");
  } });
} };
STEPS.b2_otros = { bloque: "Educación", run() {
  bot("¿Tienes otros estudios que quieras agregar?");
  listaEditable(S.cv.estudios, x => `${x.titulo}${x.institucion ? " · " + x.institucion : ""}`, i => go("b2_est:" + i), i => { S.cv.estudios.splice(i, 1); pintar(); });
  botones([[S.cv.estudios.length ? "Agregar otro" : "Sí", "si"], [S.cv.estudios.length ? "Continuar" : "No", "no"]], o => {
    if (o === "si") go("b2_est:" + S.cv.estudios.length); else go(sigReq());
  });
  ctl.appendChild(navegacion());
} };
STEPS.b2_est = { bloque: "Educación", run(i) {
  const x = S.cv.estudios[i] || {};
  bot("Cuéntame de esos estudios:");
  formulario(campo("Estudio, curso largo o carrera", inTxt("t", x.titulo, { ph: "Ejemplo: Bachillerato técnico en Contabilidad" })) + campo("Institución", inTxt("ins", x.institucion)) + campo("Año de término", inTxt("fin", x.fin, { ph: "aaaa" })), { textoSig: "Guardar", onSig(f) {
    const t = f.elements.t.value.trim(); if (!t) return err(f, "Escribe el nombre del estudio.");
    S.cv.estudios[i] = { titulo: t, institucion: f.elements.ins.value.trim(), fin: f.elements.fin.value.trim() }; S.eco = t; go("b2_otros");
  } });
} };

/* ---- Requisitos de la vacante ---- */
STEPS.req = { bloque: "Requisitos", run(i) {
  const rs = reqsDe(vac()); if (!rs[i]) return go(S.terminado ? "b8_preview" : "b3_intro");
  const { r, tipo } = rs[i];
  bot(`La vacante pide <b>${e(R.limpiaReq(r))}</b>${tipo === "deseable" ? " (deseable)" : ""}. ¿Lo tienes?`);
  botones([["Sí", "si"], ["Un poco", "poco"], ["Todavía no", "no"]], (a, t) => {
    S.req[r] = a; S.eco = t;
    if (a === "no") { leccion("todaviaNo"); S.flash = `¡Gracias por tu honestidad! No lo pondremos en tu CV, pero te dejo una sugerencia al final.${porQue("todaviaNo")}`; go(i + 1 < rs.length ? "req:" + (i + 1) : (S.terminado ? "b8_preview" : "b3_intro")); }
    else go("req_donde:" + i);
  });
  ctl.appendChild(navegacion());
} };
STEPS.req_donde = { bloque: "Requisitos", run(i) {
  const rs = reqsDe(vac()), r = rs[i] && rs[i].r;
  bot("¡Genial! ¿Dónde lo usaste o aprendiste?");
  formulario(campo("Dónde o cómo", inTxt("v", S.donde[r] || "", { ph: "Ejemplo: en mi estadía, en un curso, en un proyecto escolar…" })), { onSig(f) {
    const v = f.elements.v.value.trim(); if (!v) return err(f, "Cuéntame brevemente dónde.");
    S.donde[r] = v; S.eco = v; go(i + 1 < rs.length ? "req:" + (i + 1) : (S.terminado ? "b8_preview" : "b3_intro"));
  } });
} };

/* ---- Bloque 3 · Experiencia ---- */
STEPS.b3_intro = { bloque: "Experiencia", run() {
  bot("Ahora hablemos de tu experiencia. Las estadías, prácticas, trabajos de temporada, el negocio familiar, emprendimientos y voluntariados <b>sí cuentan</b>. 😉");
  const pistas = Object.entries(S.donde).filter(([r]) => S.req[r] !== "no");
  if (pistas.length) bot(`Pistas de la vacante: ${pistas.map(([r, d]) => `<b>${e(R.limpiaReq(r))}</b> (${e(d)})`).join("; ")}. Si lo usaste en un trabajo o estadía, menciónalo en sus actividades.`);
  const xs = S.cv.experiencias.filter(x => x.puesto);
  S.cv.experiencias = xs;
  listaEditable(xs, x => `${x.puesto} · ${x.empresa}`, i => go("b3_puesto:" + i), i => { xs.splice(i, 1); pintar(); });
  botones(xs.length ? [["Agregar otra experiencia", "add"], ["Continuar", "sig"]] : [["Agregar experiencia", "add"], ["No tengo experiencia", "no"]], (o, t) => {
    if (o === "add") { S.cv.sinExp = false; go("b3_puesto:" + xs.length); }
    if (o === "sig") go("b4_si");
    if (o === "no") { S.cv.sinExp = true; S.eco = t; S.flash = "¡No pasa nada! Vamos a destacar tus proyectos y tu formación, que también dicen mucho de ti. 🙌"; go("b4_si"); }
  });
  ctl.appendChild(navegacion());
} };
STEPS.b3_puesto = pasoTexto("Experiencia", { msg: "¿Cuál era tu puesto?", label: "Puesto", get: i => exp(i).puesto, set: (v, i) => { exp(i).puesto = v; }, ph: "Ejemplo: Estadía en Recursos Humanos", sig: i => "b3_empresa:" + i });
STEPS.b3_empresa = pasoTexto("Experiencia", { msg: "¿En qué empresa o lugar?", label: "Empresa o lugar", get: i => exp(i).empresa, set: (v, i) => { exp(i).empresa = v; }, sig: i => "b3_ciudad:" + i });
STEPS.b3_ciudad = pasoTexto("Experiencia", { msg: "¿En qué ciudad?", label: "Ciudad", get: i => exp(i).ciudad, set: (v, i) => { exp(i).ciudad = v; }, ph: "Ejemplo: Cancún, Q. Roo", sig: i => "b3_fechas:" + i });
STEPS.b3_fechas = { bloque: "Experiencia", run(i) {
  const x = exp(i);
  bot("¿Desde cuándo y hasta cuándo?");
  const f = formulario(`<b style="font-size:.82rem">Desde</b>${mesAnio("i", x.ini)}<b style="font-size:.82rem">Hasta</b><div data-fin ${x.actual ? "hidden" : ""}>${mesAnio("f", x.fin)}</div>
    <label class="cv-check"><input type="checkbox" name="act" ${x.actual ? "checked" : ""}> Actualmente trabajo aquí</label>`, { onSig(f) {
    const ini = leeMesAnio(f, "i"), act = f.elements.act.checked, fin = act ? null : leeMesAnio(f, "f");
    if (!ini || !ini.m) return err(f, "Escribe el mes y año de inicio.");
    if (!act && (!fin || !fin.m)) return err(f, "Escribe el mes y año de término, o marca «Actualmente».");
    Object.assign(x, { ini, fin, actual: act }); S.eco = `${DX.fecha(ini)} – ${act ? "Actualidad" : DX.fecha(fin)}`; go("b3_acts:" + i);
  } });
  f.elements.act.addEventListener("change", () => { f.querySelector("[data-fin]").hidden = f.elements.act.checked; });
} };
const EJ_ACT = "❌ Encargado de redes sociales.<br>✅ Gestioné 2 cuentas de Instagram con un calendario mensual en Canva.";
STEPS.b3_acts = { bloque: "Experiencia", run(i) {
  const x = exp(i);
  bot("Cuéntame, ¿qué hacías ahí? Escribe una actividad por línea (de 1 a 5).");
  const f = formulario(campo("Actividades (una por línea)", `<textarea name="v" rows="5" placeholder="Atendí a 30 clientes al día en recepción">${e((x.acts || []).join("\n"))}</textarea>`), { ejemplo: EJ_ACT, onSig(f) {
    const ls = f.elements.v.value.split("\n").map(s => s.trim()).filter(Boolean);
    if (!ls.length) return err(f, "Escribe al menos una actividad.");
    if (ls.length > 5) return err(f, "Deja máximo 5 actividades: las más importantes.");
    contarAlertas(ls); x.acts = ls; S.eco = ls.length + (ls.length === 1 ? " actividad" : " actividades"); go("b3_tools:" + i);
  } });
  alertasVivas(f.elements.v, f, { maxLineas: 5 });
} };
STEPS.b3_tools = { bloque: "Experiencia", run(i) {
  const x = exp(i); x.tools ||= [];
  bot("¿Usabas alguna herramienta o programa? (Se suman a tus Habilidades)");
  ctl.appendChild(etiquetas(x.tools, CFG.herramientas));
  formulario("", { textoSig: "Continuar", onSig() {
    x.tools.forEach(t => { if (!S.cv.skills.some(s => R.norm(s) === R.norm(t))) S.cv.skills.push(t); });
    if (x.tools.length) S.eco = x.tools.join(", ");
    go("b3_otra:" + i);
  } });
} };
STEPS.b3_otra = { bloque: "Experiencia", run(i) {
  bot("¿Tienes otra experiencia?");
  botones([["Sí", "si"], ["No", "no"]], (o, t) => { S.eco = t; go(o === "si" ? "b3_puesto:" + S.cv.experiencias.filter(x => x.puesto).length : "b4_si"); });
  ctl.appendChild(navegacion());
} };

/* ---- Bloque 4 · Proyectos ---- */
STEPS.b4_si = { bloque: "Proyectos", run() {
  bot("¿Hiciste algún proyecto escolar, integrador, concurso, feria o evento del que estés orgulloso(a)?");
  const ps = S.cv.proyectos.filter(p => p.nombre); S.cv.proyectos = ps;
  listaEditable(ps, p => p.nombre, i => go("b4_nombre:" + i), i => { ps.splice(i, 1); pintar(); });
  botones(ps.length ? [["Agregar otro proyecto", "si"], ["Continuar", "no"]] : [["Sí", "si"], ["No", "no"]], (o, t) => { S.eco = t; go(o === "si" ? "b4_nombre:" + ps.length : "bl_elige"); });
  ctl.appendChild(navegacion());
} };
STEPS.b4_nombre = pasoTexto("Proyectos", { msg: "¿Cómo se llama el proyecto?", label: "Nombre del proyecto", get: i => proy(i).nombre, set: (v, i) => { proy(i).nombre = v; }, ph: "Ejemplo: Feria de emprendimiento UT 2026", sig: i => "b4_desc:" + i });
STEPS.b4_desc = pasoTexto("Proyectos", { msg: "¿De qué trataba? (en una línea)", label: "De qué trataba", get: i => proy(i).desc, set: (v, i) => { proy(i).desc = v; }, sig: i => "b4_logro:" + i });
STEPS.b4_logro = { bloque: "Proyectos", run(i) {
  const p = proy(i);
  bot("¿Qué hiciste tú y qué se logró? (1 o 2 líneas)");
  const f = formulario(campo("Tu aporte y el resultado", `<textarea name="v" rows="3" placeholder="Diseñé la campaña en redes y vendimos 120 productos en 2 días">${e(p.logro)}</textarea>`), { ejemplo: "❌ Participé en la feria.<br>✅ Diseñé la campaña en redes y vendimos 120 productos en 2 días.", onSig(f) {
    const ls = f.elements.v.value.split("\n").map(s => s.trim()).filter(Boolean);
    if (!ls.length) return err(f, "Escribe al menos una línea.");
    if (ls.length > 2) return err(f, "Déjalo en 1 o 2 líneas.");
    contarAlertas(ls); p.logro = ls.join("\n"); S.eco = ls[0]; go("b4_otro:" + i);
  } });
  alertasVivas(f.elements.v, f, { maxLineas: 2 });
} };
STEPS.b4_otro = { bloque: "Proyectos", run() {
  bot("¿Tienes otro proyecto?");
  botones([["Sí", "si"], ["No", "no"]], (o, t) => { S.eco = t; go(o === "si" ? "b4_nombre:" + S.cv.proyectos.filter(p => p.nombre).length : "bl_elige"); });
  ctl.appendChild(navegacion());
} };

/* ---- Bloque 4b · Habilidades blandas (con evidencia) ---- */
const BLANDAS = Object.keys(CFG.blandas);
const PALABRAS_BLANDAS = { "Servicio al cliente": ["actitud de servicio", "servicio al cliente", "trato amable", "atencion personalizada", "atencion al cliente"], "Comunicación": ["comunicacion"], "Trabajo en equipo": ["trabajo en equipo"], "Liderazgo": ["liderazgo", "liderar"], "Resolución de problemas": ["resolver", "resolucion de problemas", "incidencias", "quejas"], "Organización y manejo del tiempo": ["organizacion", "manejo del tiempo"], "Adaptabilidad": ["adaptabilidad", "rolar turnos"], "Negociación": ["negociacion"], "Tolerancia a la presión": ["presion"], "Iniciativa": ["proactiv", "iniciativa"] };
function blandasDeVacante() {
  const v = vac(); if (!v) return [];
  const txt = R.norm([...(v.obligatorios || []), ...(v.deseables || []), ...(v.funciones || [])].join(" "));
  return BLANDAS.filter(b => (PALABRAS_BLANDAS[b] || [R.norm(b)]).some(w => txt.includes(w)));
}
STEPS.bl_elige = { bloque: "Habilidades blandas", run() {
  const sel = (S.cv.blandas || []).map(b => b.h);
  bot(`Ahora, algo que las empresas piden muchísimo: tus <b>habilidades blandas</b>. Elige hasta ${CFG.maxBlandas} en las que eres bueno(a) de verdad.`);
  const sug = blandasDeVacante();
  if (sug.length) bot(`La vacante busca, sobre todo: <b>${e(sug.join(", "))}</b>.`);
  const d = document.createElement("div"); d.className = "cv-opts"; d.setAttribute("role", "group"); d.setAttribute("aria-label", "Habilidades blandas");
  const orden = [...sug, ...BLANDAS.filter(b => !sug.includes(b))];
  d.innerHTML = orden.map(b => `<button class="chip-btn" type="button" aria-pressed="${sel.includes(b)}" data-b="${e(b)}">${e(b)}</button>`).join("");
  ctl.appendChild(d);
  const f = formulario("", { onSig(f) {
    const elegidas = [...d.querySelectorAll('[aria-pressed="true"]')].map(b => b.dataset.b);
    if (!elegidas.length) return err(f, "Elige al menos una. Todos tenemos alguna. 😉");
    S.cv.blandas = elegidas.map(h => (S.cv.blandas || []).find(b => b.h === h) || { h, ej: "" });
    S.eco = elegidas.join(", "); go("bl_ej:0");
  } });
  d.addEventListener("click", ev => {
    const b = ev.target.closest("[data-b]"); if (!b) return;
    const on = b.getAttribute("aria-pressed") === "true", n = d.querySelectorAll('[aria-pressed="true"]').length;
    if (!on && n >= CFG.maxBlandas) return err(f, `Elige máximo ${CFG.maxBlandas}: las que mejor te describen.`);
    err(f, ""); b.setAttribute("aria-pressed", String(!on));
  });
} };
STEPS.bl_ej = { bloque: "Habilidades blandas", run(i) {
  const b = S.cv.blandas[i]; if (!b) return go("b5_tools");
  bot(`<b>${e(b.h)}</b>: cuéntame una vez en que lo demostraste, en una línea. Un hecho dice más que un adjetivo. 💡`);
  const f = formulario(campo(`Ejemplo de ${e(b.h)}`, `<textarea name="v" rows="2" placeholder="${e(CFG.blandas[b.h] || "")}">${e(b.ej)}</textarea>`, "Puede ser de la escuela, tu estadía, un trabajo, un proyecto o un voluntariado."), {
    ejemplo: `❌ ${e(b.h)}.<br>✅ ${e(CFG.blandas[b.h] || "")}`,
    extra: '<button class="cv-link" type="button" data-omit>Quitar esta habilidad</button>',
    onSig(f) {
      const v = f.elements.v.value.replace(/\s+/g, " ").trim();
      if (!v) return err(f, "Escribe tu ejemplo o toca «Quitar esta habilidad».");
      contarAlertas([v], ["genericas"]); b.ej = v; S.eco = v;
      go(i + 1 < S.cv.blandas.length ? "bl_ej:" + (i + 1) : "b5_tools");
    } });
  alertasVivas(f.elements.v, f, { maxLineas: 1, omitir: ["genericas"] });
  f.querySelector("[data-omit]").addEventListener("click", () => {
    S.cv.blandas.splice(i, 1);
    S.step = S.cv.blandas[i] ? "bl_ej:" + i : S.step; if (!S.cv.blandas[i]) { go("b5_tools"); return; } guardar(); pintar();
  });
} };

/* ---- Bloque 5 · Habilidades e idiomas ---- */
STEPS.b5_tools = { bloque: "Habilidades", run() {
  bot("Ahora tus habilidades técnicas: ¿qué programas o herramientas dominas? Agrega solo las que podrías demostrar en una entrevista.");
  const deVac = reqsDe(vac()).filter(x => S.req[x.r] === "si" || S.req[x.r] === "poco").map(x => R.limpiaReq(x.r)).filter(r => r.split(" ").length <= 4 && !BLANDAS.some(b => R.norm(r).includes(R.norm(b))));
  if (deVac.length) bot(`De la vacante, dijiste que tienes: <b>${e(deVac.join(", "))}</b>. Tócalos abajo si quieres agregarlos.`);
  ctl.appendChild(etiquetas(S.cv.skills, [...deVac, ...CFG.herramientas]));
  formulario("", { onSig() { if (S.cv.skills.length) S.eco = S.cv.skills.join(", "); go("b5_idioma"); } });
} };
STEPS.b5_idioma = { bloque: "Habilidades", run() {
  bot("¿Hablas otro idioma? <span class='muted' style='font-size:.84rem'>A1-A2 básico · B1-B2 intermedio · C1-C2 avanzado</span>");
  listaEditable(S.cv.idiomas, x => `${x.idioma} (${x.nivel})`, null, i => { S.cv.idiomas.splice(i, 1); pintar(); });
  const f = formulario(`<div class="cv-row2">${campo("Idioma", inTxt("id", "", { ph: "Inglés" }))}${campo("Nivel o certificación", `<select name="niv"><option value="">Nivel</option>${CFG.nivelesIdioma.map(n => `<option>${n}</option>`).join("")}<option value="__cert">Tengo certificación</option></select>`)}</div>
    <div data-cert hidden>${campo("Certificación", inTxt("cert", "", { ph: "Ejemplo: TOEFL ITP 520" }))}</div>
    <button class="btn btn-ghost" type="button" data-addid style="justify-self:start">Agregar idioma</button>`, { textoSig: S.cv.idiomas.length ? "Continuar" : "No, continuar", onSig(f) {
    if (f.elements.id.value.trim()) return err(f, "Presiona «Agregar idioma» para guardarlo, o borra el campo.");
    go("b5_cert");
  } });
  f.elements.niv.addEventListener("change", () => { f.querySelector("[data-cert]").hidden = f.elements.niv.value !== "__cert"; });
  f.querySelector("[data-addid]").addEventListener("click", () => {
    const id = f.elements.id.value.trim(), nv = f.elements.niv.value === "__cert" ? f.elements.cert.value.trim() : f.elements.niv.value;
    if (!id || !nv) return err(f, "Escribe el idioma y elige el nivel.");
    S.cv.idiomas.push({ idioma: id, nivel: nv }); S.eco = `${id} (${nv})`; pintar();
  });
} };
STEPS.b5_cert = { bloque: "Habilidades", run() {
  bot("¿Tienes certificaciones o cursos?");
  listaEditable(S.cv.certs, x => `${x.nombre}${x.inst ? " · " + x.inst : ""}${x.anio ? " · " + x.anio : ""}`, null, i => { S.cv.certs.splice(i, 1); pintar(); });
  const f = formulario(campo("Nombre del curso o certificación", inTxt("n", "")) + `<div class="cv-row2">${campo("Institución", inTxt("i", ""))}${campo("Año", inTxt("a", "", { ph: "aaaa" }))}</div>
    <button class="btn btn-ghost" type="button" data-addc style="justify-self:start">Agregar curso</button>`, { textoSig: S.cv.certs.length ? "Continuar" : "No, continuar", onSig(f) {
    if (f.elements.n.value.trim()) return err(f, "Presiona «Agregar curso» para guardarlo, o borra el campo.");
    go("b6_ciudad");
  } });
  f.querySelector("[data-addc]").addEventListener("click", () => {
    const n = f.elements.n.value.trim(); if (!n) return err(f, "Escribe el nombre del curso.");
    S.cv.certs.push({ nombre: n, inst: f.elements.i.value.trim(), anio: f.elements.a.value.trim() }); S.eco = n; pintar();
  });
} };

/* ---- Bloque 6 · Contacto ---- */
STEPS.b6_ciudad = { bloque: "Contacto", run() {
  bot("¿En qué ciudad y estado vives? No pongas tu dirección completa.");
  const f = formulario(campo("Ciudad y estado", inTxt("v", S.cv.ciudad, { ph: "Cancún, Q. Roo", ac: "address-level2" })), { onSig(f) {
    const v = f.elements.v.value.trim(); if (!v) return err(f, "Escribe tu ciudad y estado.");
    if (R.pareceDireccion(v)) leccion("direccion");
    S.cv.ciudad = v; S.eco = v; go("b6_tel");
  } });
  const box = document.createElement("div"); f.elements.v.insertAdjacentElement("afterend", box);
  const chk = () => { box.innerHTML = R.pareceDireccion(f.elements.v.value) ? `<div class="cv-alert">Parece una dirección completa. Basta con tu ciudad y estado.${porQue("direccion")}</div>` : ""; };
  f.elements.v.addEventListener("input", chk); chk();
} };
STEPS.b6_tel = pasoTexto("Contacto", { msg: "¿Cuál es tu teléfono o WhatsApp?", label: "Teléfono (10 dígitos)", type: "tel", get: () => S.cv.tel, set: v => { S.cv.tel = v.replace(/\D/g, "").replace(/(\d{3})(\d{3})(\d{4})/, "$1 $2 $3"); }, ph: "998 123 4567", sig: "b6_correo",
  validar: v => v.replace(/\D/g, "").length !== 10 ? "Escribe un número de 10 dígitos, sin lada internacional." : "" });
STEPS.b6_correo = { bloque: "Contacto", run() {
  bot("¿Cuál es tu correo?");
  const f = formulario(campo("Correo", inTxt("v", S.cv.correo, { type: "email", ph: "nombre.apellido@gmail.com", ac: "email" })), { onSig(f) {
    const v = f.elements.v.value.trim(); if (!R.EMAIL_RX.test(v) || v.match(R.EMAIL_RX)[0] !== v) return err(f, "Revisa tu correo: debe verse como nombre@dominio.com");
    if (R.correoPocoProfesional(v)) leccion("correo");
    S.cv.correo = v; S.eco = v; go("b6_link");
  } });
  const box = document.createElement("div"); f.elements.v.insertAdjacentElement("afterend", box);
  const chk = () => { box.innerHTML = f.elements.v.value.includes("@") && R.correoPocoProfesional(f.elements.v.value) ? `<div class="cv-alert">Tip: un correo con tu nombre se ve más profesional.${porQue("correo")}</div>` : ""; };
  f.elements.v.addEventListener("input", chk); chk();
} };
STEPS.b6_link = pasoTexto("Contacto", { msg: "¿Tienes LinkedIn o portafolio? (opcional)", label: "Enlace (opcional)", type: "url", get: () => S.cv.link, set: v => { S.cv.link = v; }, ph: "https://www.linkedin.com/in/tu-nombre", opcional: true, sig: "b7_perfil",
  validar: v => /^https:\/\/\S+\.\S+/.test(v) ? "" : "El enlace debe empezar con https://" });

/* ---- Bloque 7 · Perfil ---- */
STEPS.b7_perfil = { bloque: "Perfil", run() {
  if (!S.cv.perfilEditado || !S.cv.perfil) S.cv.perfil = perfilAuto();
  bot(`Con lo que me contaste armé tu perfil profesional. Puedes editarlo, ${nom()}:`);
  const f = formulario(campo("Perfil profesional", `<textarea name="v" rows="5">${e(S.cv.perfil)}</textarea>`), { ejemplo: "✅ Estudiante de Negocios y Mercadotecnia (Licenciatura) en la UT Cancún, con experiencia en Canva, Excel y atención a clientes. Gestioné 2 cuentas de Instagram con un calendario mensual.", onSig(f) {
    const v = f.elements.v.value.trim(); if (!v) return err(f, "Tu perfil no puede quedar vacío.");
    if (R.words(v).length > 60) leccion("perfil");
    if (v !== S.cv.perfil) S.cv.perfilEditado = true; S.cv.perfil = v; S.eco = "¡Listo mi perfil!"; go("b8_preview");
  } });
  const box = document.createElement("div"); f.elements.v.closest("label").insertAdjacentElement("afterend", box);
  const chk = () => { const n = R.words(f.elements.v.value).length; box.innerHTML = n > 60 ? `<div class="cv-alert">Tu perfil se lee mejor en 2 o 3 líneas (llevas ${n} palabras).${porQue("perfil")}</div>` : ""; };
  f.elements.v.addEventListener("input", chk); chk();
} };

/* ---- Bloque 8 · Vista previa y descarga ---- */
STEPS.b8_preview = { bloque: "Tu CV", run() {
  const v = vac();
  bot(`¿Todo está correcto, ${nom()}? Así quedará tu CV:`);
  body.insertAdjacentHTML("beforeend", `<div class="cv-preview" aria-label="Vista previa de tu CV">${DX.vistaPrevia(S.cv, v)}</div>`);
  if (v && reqsDe(v).length) bot(matchHTML(R.matchVacante(v, { texto: DX.textoPlano(S.cv, v), respuestas: S.req })));
  const ap = aprendiste(); if (ap) body.insertAdjacentHTML("beforeend", ap);
  const ed = document.createElement("div"); ed.className = "cv-field";
  ed.innerHTML = `<span>¿Quieres editar algo?</span>`;
  ctl.appendChild(ed);
  botones([["Sobre ti", "b1_nombre|Sobre ti"], ["Educación", "b2_carrera|Educación"], ["Experiencia", "b3_intro|Experiencia"], ["Proyectos", "b4_si|Proyectos"], ["Habilidades blandas", "bl_elige|Habilidades blandas"], ["Habilidades técnicas", "b5_tools|Habilidades"], ["Contacto", "b6_ciudad|Contacto"], ["Perfil", "b7_perfil|Perfil"]], o => {
    const [id, bl] = o.split("|"); S.editando = bl; go(id);
  });
  const d = document.createElement("div"); d.className = "cv-nav";
  d.innerHTML = `<button class="btn btn-ghost" type="button" data-nav="atras">Anterior</button><span class="grow"></span><button class="btn btn-primary" type="button" data-dl>${ICON.dl}Descargar mi CV (.docx)</button>`;
  d.querySelector("[data-nav]").addEventListener("click", atras);
  d.querySelector("[data-dl]").addEventListener("click", async ev => { if (await descargar(ev.currentTarget)) go("cierre"); });
  ctl.appendChild(d);
} };

/* ---- Cierre ---- */
STEPS.cierre = { bloque: "", run() {
  bot(`¡Felicidades, ${nom()}! 🎉 Tu CV está listo.<br>Antes de enviarlo, revisa: nombres de empresas, fechas, tu correo y tu teléfono.`);
  bot("Ábrelo en Google Docs o Word y guárdalo como PDF. Si lo pasas a Canva, mantén una sola columna para que los sistemas de las empresas lo lean bien.");
  bot(`Cuando lo tengas en PDF, <b>súbelo aquí para una última revisión</b> y te ayudo a postularte. 😉<br>¿Dudas? Escríbenos a <a href="mailto:${CFG.contacto.correo}">${CFG.contacto.correo}</a> o llama al ${e(CFG.contacto.telefono)}. ¡Mucho éxito! 🍀`);
  if ((S.cv.blandas || []).length) bot(`💼 Tip de reclutador: en la entrevista te preguntarán por tus habilidades blandas. Prepara cada ejemplo así: <b>qué pasó, qué hiciste y qué lograste</b>.`);
  botones([["Subir mi PDF para la revisión final", "pdf"], ["Descargar de nuevo", "dl"], ["Preparar para otra vacante", "otra"], ["Borrar mis datos", "borrar"]], async (o, t) => {
    if (o === "pdf") { S.final = true; S.eco = t; go("rev_pdf"); }
    if (o === "dl") descargar();
    if (o === "otra") { S.modo = "otra"; go("vac_lista"); }
    if (o === "borrar") pedirBorrar();
  }, { col: true });
} };

/* ---- Opción 2 · Revisar un PDF ---- */
STEPS.rev_sit = { bloque: "Tu situación", run() {
  bot(`¡Perfecto, ${nom()}! Antes, ¿en qué situación estás?`);
  botones(CFG.situaciones.map(s => [s, s]), s => { S.sitRev = s; S.eco = s; go("rev_pdf"); });
  ctl.appendChild(navegacion());
} };
STEPS.rev_pdf = { bloque: "Tu PDF", run() {
  if (S.final) bot(`¡Excelente, ${nom()}! Vamos a darle una última revisada a tu CV antes de que lo envíes. 🔍`);
  bot(`${S.final ? "Sube" : `¡Perfecto, ${nom()}! Sube`} tu CV en PDF 📄 Si lo tienes en Drive, descárgalo primero como PDF y súbelo aquí.`);
  const d = document.createElement("label"); d.className = "cv-drop";
  d.innerHTML = `${ICON.up}<b>Toca para elegir tu PDF</b><small>o arrástralo aquí · máximo ${CFG.maxPdfMB} MB</small><input type="file" accept="application/pdf,.pdf" hidden>`;
  ctl.appendChild(d); ctl.appendChild(navegacion());
  const zona = () => { d.innerHTML = `${ICON.up}<b>Toca para elegir tu PDF</b><small>o arrástralo aquí · máximo ${CFG.maxPdfMB} MB</small><input type="file" accept="application/pdf,.pdf" hidden>`; };
  const tomar = async file => {
    if (!file) return;
    if (!/\.pdf$/i.test(file.name) && file.type !== "application/pdf") return bot("Ese archivo no es PDF. Súbelo en formato .pdf, por favor.");
    if (file.size > CFG.maxPdfMB * 1024 * 1024) return bot(`Tu PDF pesa más de ${CFG.maxPdfMB} MB. Guárdalo de nuevo como PDF más ligero e inténtalo otra vez.`);
    d.innerHTML = '<span class="cv-spin"></span><b>Leyendo tu CV…</b><small>Se procesa aquí en tu dispositivo; no se guarda.</small>';
    try {
      const pdf = await leerPdf(file);
      if (pdf.texto.replace(/\s/g, "").length < 40) { zona(); body.scrollTop = body.scrollHeight; return bot("No logro leer el texto de tu PDF; parece una imagen escaneada. Súbelo en una versión exportada desde Word, Google Docs o Canva."); }
      const res = R.revisarTexto({ ...pdf, situacion: S.final ? (S.cv.situacion || S.sitRev) : S.sitRev, vacante: vac() });
      res.mejoras.forEach(m => leccion(m.clave));
      S.res = res; S.eco = file.name; go("rev_res");
    } catch (er) {
      console.error(er);
      zona();
      bot("No pude abrir ese PDF 😕 Puede estar protegido con contraseña o dañado. Expórtalo de nuevo desde Word, Google Docs o Canva.");
    }
  };
  d.addEventListener("change", () => tomar(d.querySelector("input").files[0]));
  d.addEventListener("dragover", ev => { ev.preventDefault(); d.classList.add("over"); });
  d.addEventListener("dragleave", () => d.classList.remove("over"));
  d.addEventListener("drop", ev => { ev.preventDefault(); d.classList.remove("over"); tomar(ev.dataTransfer.files[0]); });
} };
STEPS.rev_res = { bloque: "Resultado", run() {
  const r = S.res, v = vac(); if (!r) { S.step = "rev_pdf"; return pintar(); }
  if (S.final) bot("<b>Revisión final</b> 🔍");
  if (r.bien.length) bot(`✅ <b>Lo que ya está muy bien</b><ul>${r.bien.map(b => `<li>${e(b)}</li>`).join("")}</ul>`);
  bot(`<div class="cv-score"><span class="cv-ring" style="--v:${r.score}"><b>${r.score}</b></span><span>📊 <b>Calificación general: ${r.score} de 100</b><br><small class="muted">Esta calificación revisa la forma de tu CV, no el valor de tu experiencia.</small></span></div>`);
  const prio = r.mejoras.filter(m => m.clave === "sensibles" || m.clave === "contacto");
  if (S.final && prio.length) bot(`<b>Antes de postularte, te recomiendo corregir esto:</b><ul>${prio.map(m => `<li>${e(m.msg)}${porQue(m.clave)}</li>`).join("")}</ul>`);
  const resto = r.mejoras.filter(m => !(S.final && prio.includes(m)));
  if (resto.length) bot(`🔧 <b>Mejoras puntuales</b>, de la más importante a la menos:<ul>${resto.slice(0, 12).map(m => `<li>${e(m.msg)}${m.cita ? `<span class="cv-quote">«${e(m.cita)}»</span>` : ""}${porQue(m.clave)}</li>`).join("")}</ul>`);
  if (r.match && reqsDe(v).length) bot(matchHTML(r.match, true));
  const ap = aprendiste(); if (ap) body.insertAdjacentHTML("beforeend", ap);
  if (!S.final) {
    bot("¿Quieres rehacerlo con todo corregido? Te llevo a «Crear mi CV» y te guío paso a paso. 🚀");
    botones([["Crear mi CV con César Víctor", "crear"], ["Subir otro PDF", "otro"]], o => {
      if (o === "crear") { S.modo = "crear"; if (!S.cv.situacion) S.cv.situacion = S.sitRev; if (v) S.cv.objetivo = v.puesto; go(v && reqsDe(v).length ? "vac_resumen" : "b1_nombre"); }
      else go("rev_pdf");
    }, { col: true });
    ctl.appendChild(navegacion());
    return;
  }
  if (!prio.length && r.score >= 70) bot(`¡Tu CV quedó muy bien, ${nom()}! 🙌 Ya estás listo(a) para postularte.`);
  if (v) return postularUI(v);
  bot("¿A qué vacante te quieres postular?");
  if (!tarjetasVacantes(x => { S.vacId = idDe(x); S.eco = x.puesto; go("post"); })) bot("Por ahora no hay vacantes activas. Únete al canal de WhatsApp de Bolsa de Trabajo para enterarte primero.");
  ctl.appendChild(navegacion({ extra: '<button class="cv-link" type="button" data-otro>Subir otro PDF</button>' }));
  ctl.querySelector("[data-otro]").addEventListener("click", () => go("rev_pdf"));
} };

/* ---- Postulación (reutiliza postularHref de js/app.js) ---- */
function postularUI(v) {
  bot(`¿Listo(a) para dar el siguiente paso? ¡Postúlate a la vacante de <b>${e(v.puesto)}</b> en <b>${e(v.empresa)}</b>! 🚀`);
  const d = document.createElement("div"); d.style.display = "grid"; d.style.gap = "10px";
  d.innerHTML = `<p class="cv-note">📎 Importante: al abrirse tu correo, <b>adjunta tu CV en PDF</b> antes de enviarlo.</p>
    <a class="btn btn-primary" style="justify-self:start" href="${postular(v)}" aria-label="Postularme a ${e(v.puesto)}">Postularme</a>`;
  d.querySelector("a").addEventListener("click", () => setTimeout(() => go("post_ok"), 400));
  ctl.appendChild(d); ctl.appendChild(navegacion());
}
STEPS.post = { bloque: "", run() { const v = vac(); if (!v) return go("menu"); postularUI(v); } };
STEPS.post_ok = { bloque: "", run() {
  bot(`¡Mucho éxito, ${nom()}! 🍀 Si te llaman a entrevista, prepárate repasando cada cosa que pusiste en tu CV. Y si quieres postularte a otra vacante, aquí estaré.`);
  botones([["Preparar mi CV para otra vacante", "otra"], ["Borrar mis datos", "borrar"]], o => {
    if (o === "otra") { S.modo = S.terminado ? "otra" : "vacante"; S.final = false; go("vac_lista"); } else pedirBorrar();
  }, { col: true });
} };

/* ---- Borrar datos ---- */
function pedirBorrar() {
  body.innerHTML = ""; ctl.innerHTML = ""; $("cvProg").hidden = true;
  bot("¿Seguro que quieres borrar tus datos? Se eliminará tu avance y tu CV guardados en este dispositivo. (El archivo que ya descargaste no se borra).");
  botones([["Sí, borrar mis datos", "si"], ["Cancelar", "no"]], o => {
    if (o === "si") { borrarTodo(); S = nuevo(); pintar(); bot("Listo, borré todo. 🧹 ¡Aquí estaré cuando me necesites!"); }
    else pintar();
  });
}
document.addEventListener("click", ev => { if (ev.target.closest("[data-cv-borrar]")) { abrir(); pedirBorrar(); } });

/* ======================================================
   ABRIR, CERRAR Y PUNTOS DE ENTRADA
   ====================================================== */
let abiertoAntes = false, foco = null;
const movil = () => matchMedia("(max-width:560px)").matches;
function abrir() {
  if (!panel.hidden) return;
  foco = document.activeElement;
  panel.hidden = false; fab.classList.add("is-hidden"); fab.setAttribute("aria-expanded", "true");
  if (movil()) document.documentElement.style.overflow = "hidden";
  if (!abiertoAntes) {
    abiertoAntes = true;
    if (S.nombre && !["inicio", "menu", "reanudar"].includes(base(S.step))) { S.resume = S.step; S.step = "reanudar"; }
  }
  pintar();
}
function cerrar() {
  panel.hidden = true; fab.classList.remove("is-hidden"); fab.setAttribute("aria-expanded", "false");
  document.documentElement.style.overflow = "";
  if (base(S.step) === "reanudar") { S.step = S.resume || "menu"; S.resume = ""; }
  guardar(); if (foco && foco.focus) foco.focus();
}
function abrirConVacante(id) {
  const v = vacantes().find(x => idDe(x) === id); if (!v) return abrir();
  abiertoAntes = true; S.vacId = idDe(v); S.final = false; S.hist = []; S.resume = "";
  S.step = S.nombre ? "vac_elige" : "inicio"; guardar();
  if (panel.hidden) { panel.hidden = false; fab.classList.add("is-hidden"); foco = document.activeElement; if (movil()) document.documentElement.style.overflow = "hidden"; }
  pintar();
}
fab.addEventListener("click", abrir);
(function ocultarAlBajar() {
  let y = scrollY, t = false;
  addEventListener("scroll", () => {
    if (t) return; t = true;
    requestAnimationFrame(() => { const n = scrollY; if (panel.hidden) fab.classList.toggle("is-hidden", n > y + 4 && n > 200); if (Math.abs(n - y) > 4) y = n; t = false; });
  }, { passive: true });
})();
$("cvClose").addEventListener("click", cerrar);
panel.addEventListener("keydown", ev => { if (ev.key === "Escape") cerrar(); });
document.addEventListener("click", ev => {
  const b = ev.target.closest("[data-cv-vac]"); if (b) { abrirConVacante(b.dataset.cvVac); return; }
  if (ev.target.closest("[data-cv-open]")) { abrir(); return; }
  if (ev.target.closest("[data-cv-priv]") && movil()) cerrar();
});
window.CesarVictor = { abrir, cerrar, abrirConVacante };
})();
