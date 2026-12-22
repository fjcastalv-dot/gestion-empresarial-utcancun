/* =========================================================
   CÉSAR VÍCTOR · Asistente de CV de Gestión Empresarial UT Cancún
   Funciona solo con archivos estáticos: sin IA, sin servidor y sin
   servicios externos. Lee las vacantes de js/datos.js (VACANTES),
   reglas y textos de cv/reglas-revision.js y arma el .docx con
   cv/generar-docx.js. El avance se guarda en este dispositivo.
   ========================================================= */
(function () {
"use strict";
const R = window.CV_REGLAS, DX = window.CV_DOCX;
// Empresas vinculadas con nombre corto tipo sigla («ABC», «PCA», «GEM»): se escriben en mayúsculas como en el listado
try { if (typeof EMPRESAS !== "undefined") EMPRESAS.forEach(x => { const n = String(x.n || "").trim(); if (/^[A-ZÑ]{2,3}$/.test(n) && !R.SIGLAS.includes(n.toLowerCase())) R.SIGLAS.push(n.toLowerCase()); }); } catch (_) {}
if (!R || !DX) return;
const CFG = R.CV_CONFIG, GUIA = R.BLANDAS_GUIA;
const e = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
window.CV_ESC = e;
const PDF_SRC = "vendor/pdfjs/pdf.min.js", PDF_WORKER = "vendor/pdfjs/pdf.worker.min.js";
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------- Guardado (localStorage con try/catch) ---------------- */
const nuevoCV = () => ({ nombreCompleto: "", situacion: "", objetivo: "", carrera: "", nivel: "", egreso: null, tsuPrevio: null, estudios: [], experiencias: [], sinExp: false,
  proyectos: [], blandas: [], skills: [], usosIA: [], idiomas: [], certs: [], ciudad: "", tel: "", correo: "", link: "", perfil: "", perfilEditado: false });
const nuevo = () => ({ v: 1, nombre: "", modo: "", vacId: "", step: "inicio", hist: [], cv: nuevoCV(), req: {}, donde: {}, lessons: {}, terminado: false, sitRev: "", final: false, editando: "", res: null, cheer: 0, vistos: {} });
const KEY = CFG.storageKey;
function cargar() { try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (!s || s.v !== 1) return null; const o = Object.assign(nuevo(), s); o.cv = Object.assign(nuevoCV(), s.cv || {}); return o; } catch (_) { return null; } }
function guardar() { try { localStorage.setItem(KEY, JSON.stringify({ ...S, res: null, eco: "", flash: "" })); } catch (_) {} }
function borrarTodo() { try { localStorage.removeItem(KEY); } catch (_) {} }
let S = cargar() || nuevo();
S.vistos ||= {};

/* ---------------- Vacantes ---------------- */
const slug = s => R.norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const idDe = v => v.id || slug(`${v.puesto}-${v.empresa}`);
function vacantes() {
  const all = typeof window.vacantesActivas === "function" ? window.vacantesActivas() : (typeof VACANTES !== "undefined" ? VACANTES : []);
  return all.filter(v => v.activa !== false);
}
const vac = () => S.vacId ? vacantes().find(v => idDe(v) === S.vacId) || null : null;
// Sexo, edad, estado civil o apariencia no son requisitos de un CV: Carlos no los pregunta ni los cuenta
const reqsDe = v => v ? [...(v.obligatorios || []).map(r => ({ r, tipo: "obligatorio" })), ...(v.deseables || []).map(r => ({ r, tipo: "deseable" }))].filter(x => !["personal", "ignorar"].includes(R.tipoReq(x.r))) : [];
const imgDe = v => v.imagen || v.flyer || "";
const postular = v => typeof window.postularHref === "function" ? window.postularHref(v) : "#bolsa";
function elegirVacante(v) { S.vacId = idDe(v); S.cv.objetivo = puestoVac(v); S.req = {}; S.donde = {}; S.reqAuto = {}; }
/* Puesto sin género para comparar: «Cocinera», «Cocinero» y «Cocinero(a)» son el mismo */
const sinGenero = t => R.norm(t).replace(/\((a|o|as|os)\)/g, "").split(/[^a-z0-9]+/).filter(Boolean).map(w => w.replace(/(ora|or|as|os|a|o)$/, "")).join(" ");
/* Género del puesto según lo que la persona escribió («Cocinera» → a, «Cocinero» → o); sin pista, no se asume */
function generoDe(t) { const w = R.norm(String(t || "").trim().split(/\s+/)[0] || ""); return /(era|ora|ada|ica|iva|ina)$/.test(w) ? "a" : /(ero|or|ado|ico|ivo|ino)$/.test(w) ? "o" : ""; }
/* Nombre de la vacante en el género de la persona: «Cocinero(a)» → «Cocinera»; solo cambia la primera palabra */
function puestoVac(v) {
  const p = String(v.puesto || "").trim(); if (S.cv.genero !== "a") return S.cv.genero === "o" ? p.replace(/^(\S+)\(a\)/, "$1") : p;
  return p.replace(/^(\S+?)(\(a\))?(?=\s|$)/, (m, w) => /or$/i.test(w) ? w + "a" : /o$/i.test(w) ? w.slice(0, -1) + "a" : w);
}

/* ---------------- Texto con variables ---------------- */
const nom = () => e(S.nombre || "");
// «a, b y c»; usa «e» antes de palabras que suenan a «i» (inglés, informática)
const lista = a => a.length <= 1 ? a.join("") : a.slice(0, -1).join(", ") + (/^h?[ií](?![aeoáéó])/i.test(a[a.length - 1]) ? " e " : " y ") + a[a.length - 1];
const ANIMO = ["¡Vas muy bien, {nombre}! 💪", "¡Eso suma muchísimo en tu CV! ✨", "¡Ya casi está! Solo un par de cosas más. 🚀", "¡Excelente avance, {nombre}! 🙌"];
const vez = k => { if (S.vistos[k]) return false; S.vistos[k] = 1; return true; };

/* ---------------- Personaje: una hoja de CV con cara ---------------- */
/* Expresiones: feliz · saluda · guino (tip) · piensa (algo por revisar) · wow (cuidado) · fiesta (logro) */
const CARA = `<svg class="cv-face" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><g transform="translate(31 33) scale(.3)">
  <g class="spark"><path d="M-40 -84l-4 -9M0 -88v-9M40 -84l4 -9M-66 -52l-8 -4M66 -52l8 -4"/></g>
  <path class="hoja" d="M-48 -70h66l30 30v104a8 8 0 0 1-8 8h-88a8 8 0 0 1-8-8v-126a8 8 0 0 1 8-8z"/><path class="dobl" d="M18 -70v22a8 8 0 0 0 8 8h22"/>
  <path class="renglon" d="M-38 -52h30M-38 -42h20"/>
  <g class="cejas c-piensa"><path d="M-24 -30h13M9 -33q7 -6 14 -1"/></g><g class="cejas c-wow"><path d="M-24 -32q7 -6 14 0M9 -32q7 -6 14 0"/></g>
  <g class="ojos o-sonrie"><path d="M-23 -12q7 -10 14 0M9 -12q7 -10 14 0"/></g>
  <g class="ojos o-abiertos"><g class="parpado"><circle cx="-16" cy="-14" r="6"/><circle cx="16" cy="-14" r="6"/></g><circle class="brillo" cx="-14" cy="-16.5" r="2"/><circle class="brillo" cx="18" cy="-16.5" r="2"/></g>
  <g class="ojos o-guino"><circle cx="-16" cy="-14" r="6"/><path d="M9 -13q7 -8 14 0"/></g>
  <ellipse class="mej" cx="-29" cy="3" rx="8" ry="5"/><ellipse class="mej" cx="29" cy="3" rx="8" ry="5"/>
  <g class="boca b-abierta"><path d="M-13 0q13 16 26 0z"/><path class="lengua" d="M-7 7q7 5 14 0"/></g>
  <path class="boca b-sonrisa" d="M-14 1q14 14 28 0"/>
  <path class="boca b-piensa" d="M-4 7q6 -4 12 0"/>
  <ellipse class="boca b-wow" cx="0" cy="7" rx="6" ry="8"/>
  <path class="corbata" d="M-6 24h12l-2.5 6 7 27-10.5 10-10.5-10 7-27z"/>
  <g class="brazo br-saluda"><path d="M56 18q16 -4 18 -22"/><path class="dedos" d="M66 -10l-2 -14m6 12l1 -16m5 16l4 -14m-1 18l7 -9"/><circle class="mano" cx="74" cy="-6" r="8"/></g>
  <g class="brazo br-pulgar"><path d="M56 20q14 0 16 -14"/><path class="mano" d="M66 -6v-14a5 5 0 0 1 10 0v12h6a5 5 0 0 1 0 10h-12z"/></g>
  <g class="brazo br-piensa"><circle class="mano" cx="60" cy="-22" r="4"/><circle class="mano" cx="70" cy="-38" r="6"/><circle class="mano" cx="78" cy="-60" r="9"/></g>
  <g class="brazo br-fiesta"><path d="M-56 0q-14 -10 -14 -32M56 0q14 -10 14 -32"/><circle class="mano" cx="-70" cy="-38" r="7"/><circle class="mano" cx="70" cy="-38" r="7"/></g>
</g></svg>`;
const avatar = (mood = "feliz", cls = "") => `<span class="cv-av ${cls}" data-mood="${mood}" aria-hidden="true">${CARA}</span>`;

/* ---------------- Estructura del asistente ---------------- */
const ICON = {
  son: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path class="on" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/><path class="off" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h4.5v-5.5h4v5.5h4.5V10"/></svg>',
  buzon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5.5v8.5"/><path d="M12 18.4v.1"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="on" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/><path class="off" d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M12 18v-6M9 15l3-3 3 3"/></svg>',
  dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>'
};
document.body.insertAdjacentHTML("beforeend", `
<button class="cv-fab" id="cvFab" type="button" aria-haspopup="dialog" aria-controls="cvPanel">${avatar("saluda")}<span class="long">Arma tu CV con Carlos Veraza</span><span class="short">Arma tu CV</span><span class="cv-tease" aria-hidden="true">¿Te ayudo con tu CV? 👋</span></button>
<section class="cv-panel" id="cvPanel" role="dialog" aria-modal="false" aria-labelledby="cvTitle" hidden>
  <header class="cv-head">${avatar("feliz", "big")}<div><b id="cvTitle">Carlos Veraza <span class="cv-beta" title="Versión de prueba: sigo aprendiendo y mejorando con tus comentarios">Beta</span></b><small id="cvStatus"><i class="cv-online"></i><span>Asistente de CV · UT Cancún</span></small></div>
    <a class="cv-x cv-buzon" id="cvBuzon" href="mailto:bolsadetrabajo@utcancun.edu.mx" aria-label="Reportar una falla o dejar una sugerencia" title="¿Encontraste una falla o tienes una sugerencia? Escríbenos">${ICON.buzon}</a>
    <button class="cv-x cv-sound" type="button" id="cvSound" aria-pressed="true" aria-label="Sonidos activados" title="Silenciar sonidos">${ICON.son}</button>
    <button class="cv-x cv-fullbtn" type="button" id="cvFull" aria-pressed="false" aria-label="Pantalla completa" title="Pantalla completa (con tu CV en vivo)">${ICON.full}</button>
    <button class="cv-x cv-home" type="button" id="cvHome" aria-label="Ir al menú principal" title="Menú principal">${ICON.home}</button>
    <button class="cv-x" type="button" id="cvClose" aria-label="Cerrar el asistente" title="Cerrar">${ICON.x}</button>
    <p class="cv-aviso"><span aria-hidden="true">ⓘ</span> <i class="largo">Estoy en versión beta y soy una herramienta de apoyo: no sustituyo tu criterio ni el de una persona experta. Toma mis sugerencias como guía.</i><i class="corto">Versión beta: toma mis sugerencias como guía.</i></p></header>
  <aside class="cv-side" id="cvSide" aria-hidden="true">${avatar("saluda", "side")}<p class="cv-side-dice" id="cvSideDice">¡Hola! Estoy para ayudarte.</p><div id="cvSideProg"></div></aside>
  <div class="cv-prog" id="cvProg"><div class="lbl"><span id="cvBlock"></span><span id="cvPct"></span></div>
    <ol class="cv-steps" id="cvSteps" aria-hidden="true"></ol>
    <div class="bar" role="progressbar" aria-labelledby="cvBlock" aria-valuemin="0" aria-valuemax="100" id="cvBarWrap"><i id="cvBar"></i></div>
    <div id="cvProgVivo" hidden><button class="cv-link cv-ver-vivo" type="button" data-vivo>👁️ Ver progreso en tiempo real</button></div></div>
  <div class="cv-body" id="cvBody"><div class="cv-msgs" id="cvMsgs" role="log" aria-live="polite" aria-relevant="additions text"></div><div id="cvCtl" class="cv-ctl"></div></div>
  <div class="cv-dock" id="cvDock"></div>
  <aside class="cv-live" id="cvLive" aria-label="Tu CV en vivo" hidden><div class="cv-live-top"><b>📄 Tu CV en vivo</b><small>Se actualiza con cada respuesta</small></div><div class="cv-live-doc" id="cvLiveDoc"></div></aside>
  <div class="cv-foot"><p class="cv-legal">🔒 <i class="largo">Tus datos se quedan solo en este dispositivo (si es compartido, bórralos al terminar).</i><i class="corto">Tus datos se quedan en este dispositivo.</i>
    <a href="#privacidad" data-cv-priv>Aviso de privacidad</a> · <button class="cv-link" type="button" data-cv-borrar>Borrar mis datos</button></p></div>
</section>
<div class="cv-float" id="cvFloat" role="dialog" aria-label="Tu CV en tiempo real" hidden>
  <div class="cv-float-top"><b>📄 Tu CV en tiempo real</b><span class="grow"></span>
    <button type="button" data-fl="min" aria-label="Minimizar" title="Minimizar">–</button>
    <button type="button" data-fl="max" aria-label="Expandir" title="Expandir">⤢</button>
    <button type="button" data-fl="x" aria-label="Cerrar" title="Cerrar">✕</button></div>
  <div class="cv-float-doc" id="cvFloatDoc"></div>
</div>`);
document.querySelectorAll(".cv-invite .cv-av").forEach(a => { a.innerHTML = CARA; a.dataset.mood = "saluda"; });
const $ = id => document.getElementById(id);
const panel = $("cvPanel"), fab = $("cvFab"), body = $("cvBody"), msgs = $("cvMsgs"), ctl = $("cvCtl"), dock = $("cvDock");
// Cuadros de texto que crecen al escribir; en los de un renglón, Enter = Continuar
ctl.addEventListener("input", ev => { crecer(ev.target); const b = ev.target.closest && ev.target.closest(".cv-bad"); if (b) b.classList.remove("cv-bad"); });
ctl.addEventListener("change", ev => { const b = ev.target.closest && ev.target.closest(".cv-bad"); if (b) b.classList.remove("cv-bad"); });
ctl.addEventListener("keydown", ev => {
  const t = ev.target; if (ev.key !== "Enter" || ev.shiftKey || !t.classList || !t.classList.contains("cv-crece")) return;
  ev.preventDefault(); const f = t.closest("form"); if (f) f.requestSubmit();
});
const headAv = panel.querySelector(".cv-head .cv-av");
/* Pantalla completa: el chat ocupa toda la ventana y, en computadora, se ve el CV armándose a un lado */
const FULL_K = "cesarVictorFull";
function pantallaCompleta(on) {
  panel.classList.toggle("cv-full", on); panel.style.inset = ""; panel.classList.remove("movida");
  const b = $("cvFull"); b.setAttribute("aria-pressed", String(on)); b.classList.toggle("mute", on);
  b.title = on ? "Salir de pantalla completa" : "Pantalla completa (con tu CV en vivo)"; b.setAttribute("aria-label", b.title);
  try { localStorage.setItem(FULL_K, on ? "1" : ""); } catch (_) {}
  cvVivo();
}
/* CV en vivo: solo mientras se arma o adapta un CV (no en la revisión de un archivo) */
function cvVivo() {
  const box = $("cvLive"); if (!box) return;
  const ver = panel.classList.contains("cv-full") && S.modo !== "revisar" && !!(S.cv && (S.cv.nombreCompleto || S.cv.carrera)) && !["inicio", "menu", "reanudar"].includes(base(S.step || ""));
  box.hidden = !ver; panel.classList.toggle("con-vivo", ver);
  // En celular no hay ventana minimizada: o se ve el CV o se cierra (se abre de nuevo con «Ver progreso en tiempo real»)
  const fl = $("cvFloat"), flOn = !panel.hidden && !ver && flotante.abierto && S.modo !== "revisar" && !(innerWidth <= 560 && flotante.min);
  fl.hidden = !flOn;
  const html = () => { try { return window.CV_DOCX ? `<div class="cv-preview">${window.CV_DOCX.vistaPrevia(S.cv, vac())}</div>` : ""; } catch (_) { return ""; } };
  if (ver) $("cvLiveDoc").innerHTML = html();
  if (flOn && !flotante.min) $("cvFloatDoc").innerHTML = (S.cv && (S.cv.nombreCompleto || S.cv.carrera)) ? html() : `<p class="cv-float-vacio">Aquí verás tu CV armándose conforme respondas. ✨</p>`;
}
/* Ventana flotante con el CV en tiempo real: se abre desde «Ver progreso en tiempo real»; se minimiza o expande con sus botones */
const FLOT_K = "cesarVictorFlotante";
const flotante = (() => { try { return Object.assign({ abierto: false, min: false, max: false }, JSON.parse(localStorage.getItem(FLOT_K) || "{}")); } catch (_) { return { abierto: false, min: false, max: false }; } })();
function pintarFlotante() {
  const fl = $("cvFloat"); fl.classList.toggle("min", flotante.min); fl.classList.toggle("max", flotante.max && !flotante.min);
  const bm = fl.querySelector('[data-fl="min"]'), bx = fl.querySelector('[data-fl="max"]');
  bm.textContent = flotante.min ? "▢" : "–"; bm.title = bm.ariaLabel = flotante.min ? "Mostrar" : "Minimizar";
  bx.textContent = flotante.max ? "⤡" : "⤢"; bx.title = bx.ariaLabel = flotante.max ? "Hacer más pequeña" : "Expandir"; bx.hidden = flotante.min;
  try { localStorage.setItem(FLOT_K, JSON.stringify(flotante)); } catch (_) {}
  cvVivo();
}

/* Ventana movible: en computadora se arrastra tomándola por el encabezado (doble clic la regresa a su lugar).
   En celular ocupa toda la pantalla, así que no se mueve. */
(() => {
  const head = panel.querySelector(".cv-head"), MOVIL = 560;
  let ini = null;
  const limitar = (x, y) => {
    const r = panel.getBoundingClientRect(), vw = innerWidth, vh = innerHeight;
    return [Math.min(Math.max(x, 0), Math.max(0, vw - r.width)), Math.min(Math.max(y, 0), Math.max(0, vh - r.height))];
  };
  const poner = (x, y) => { [x, y] = limitar(x, y); panel.style.inset = `${y}px auto auto ${x}px`; };
  const soltar = () => { panel.style.inset = ""; panel.classList.remove("movida"); };
  head.addEventListener("pointerdown", ev => {
    if (innerWidth <= MOVIL || ev.button !== 0 || panel.classList.contains("cv-full") || ev.target.closest("button,a,input")) return;
    const r = panel.getBoundingClientRect();
    ini = { dx: ev.clientX - r.left, dy: ev.clientY - r.top };
    head.setPointerCapture(ev.pointerId); panel.classList.add("arrastrando", "movida"); ev.preventDefault();
  });
  head.addEventListener("pointermove", ev => { if (ini) poner(ev.clientX - ini.dx, ev.clientY - ini.dy); });
  const fin = ev => { if (!ini) return; ini = null; panel.classList.remove("arrastrando"); try { head.releasePointerCapture(ev.pointerId); } catch (_) {} };
  head.addEventListener("pointerup", fin); head.addEventListener("pointercancel", fin);
  head.addEventListener("dblclick", ev => { if (!ev.target.closest("button,a,input")) soltar(); });
  addEventListener("resize", () => { if (innerWidth <= MOVIL) soltar(); else if (panel.classList.contains("movida")) { const r = panel.getBoundingClientRect(); poner(r.left, r.top); } });
})();
const sideAv = panel.querySelector(".cv-side .cv-av");
const DICE = { feliz: "Te escucho 🙂", saluda: "¡Hola! Estoy para ayudarte.", guino: "Tengo un tip para ti 😉", piensa: "Hmm… revisemos esto juntos.", wow: "¡Ojo con ese dato!", fiesta: "¡Eso es! ¡Excelente! 🎉" };
const animo = m => { headAv.dataset.mood = m; if (sideAv.dataset.mood !== m) { sideAv.dataset.mood = m; $("cvSideDice").textContent = DICE[m] || ""; } };

/* ---------------- Bloques y progreso ---------------- */
const BLOQUES_CREAR = ["Sobre ti", "Educación", "Experiencia", "Proyectos", "Habilidades blandas", "Habilidades", "Requisitos", "Perfil", "Tu CV"];
const BLOQUES_REV = ["Tu situación", "Tu archivo", "Resultado"];
const ICONO_BLOQUE = { "Sobre ti": "👋", "Educación": "🎓", "Requisitos": "📋", "Experiencia": "💼", "Proyectos": "🏆", "Habilidades blandas": "🤝", "Habilidades": "🧰", "Contacto": "📱", "Perfil": "✍️", "Tu CV": "📄", "Tu situación": "🧭", "Tu archivo": "📄", "Resultado": "📊" };
let PCT = 0;
function progreso(bloque) {
  const crear = BLOQUES_CREAR.includes(bloque), rev = BLOQUES_REV.includes(bloque);
  $("cvProg").hidden = !(crear || rev);
  if (!crear && !rev) { $("cvSideProg").innerHTML = `<ul class="cv-side-feat"><li>✍️ Crea tu CV paso a paso</li><li>🔍 Revisa tu CV (PDF o Word)</li><li>🎯 Prepárate para una vacante</li></ul>`; return; }
  const L = crear ? BLOQUES_CREAR.filter(b => b !== "Requisitos" || reqsDe(vac()).length) : BLOQUES_REV;
  // El porcentaje cuenta las secciones ya terminadas (la actual aún no); «Tu CV» es el 100 %
  const i = Math.max(0, L.indexOf(bloque)), p = bloque === L[L.length - 1] ? 100 : Math.round((i / (L.length - 1)) * 100);
  PCT = p;
  // «2 de 8 listas» y el porcentaje cuentan lo mismo: las secciones terminadas
  $("cvBlock").textContent = `${ICONO_BLOQUE[bloque] || ""} ${bloque} · ${i} de ${L.length - 1} listas`; $("cvPct").textContent = p + "%";
  $("cvSteps").innerHTML = L.map((b, k) => `<li class="${k < i ? "done" : k === i ? "cur" : ""}" title="${e(b)}">${k < i ? "✓" : ICONO_BLOQUE[b]}</li>`).join("");
  $("cvBar").style.setProperty("--p", p + "%"); $("cvBarWrap").setAttribute("aria-valuenow", p);
  // Columna lateral (solo se ve en computadora): avance por secciones con nombre
  $("cvSideProg").innerHTML = `<div class="cv-side-pct"><span>${crear ? "Tu CV" : "Revisión"}</span><b>${p}%</b></div><div class="cv-side-bar"><i style="width:${p}%"></i></div>
    <ol class="cv-side-steps">${L.map((b, k) => `<li class="${k < i ? "done" : k === i ? "cur" : ""}"><span>${k < i ? "✓" : ICONO_BLOQUE[b]}</span>${e(b)}</li>`).join("")}</ol>${crear ? VER_VIVO : ""}`;
  const pv = $("cvProgVivo"); if (pv) pv.hidden = !crear;
}
const VER_VIVO = `<button class="cv-link cv-ver-vivo" type="button" data-vivo>👁️ Ver progreso en tiempo real</button>`;

/* ---------------- Mensajes con «escribiendo…» ---------------- */
let gen = 0, colaHasta = 0, animar = false;
function turno(ms) {
  const now = performance.now();
  if (!animar || reduce()) return 0;
  const ini = Math.max(now, colaHasta); colaHasta = ini + ms;
  return colaHasta - now;
}
function escribiendo() {
  const on = colaHasta > performance.now() + 30;
  $("cvStatus").classList.toggle("typing", on);
  $("cvStatus").querySelector("span").textContent = on ? "escribiendo…" : "Asistente de CV · UT Cancún";
  if (on) setTimeout(escribiendo, colaHasta - performance.now() + 40);
}
/* Desplaza para que se vea lo nuevo, sin esconder el último mensaje de Carlos Veraza.
   conCtl: además intenta mostrar el inicio de las opciones o del formulario. */
const abajo = (conCtl = false) => {
  const ult = [...msgs.querySelectorAll(".cv-msg.bot,.cv-blk:not([hidden])")].pop(); if (!ult) return;
  const vis = body.clientHeight, top = ult.offsetTop - 8, fin = ult.offsetTop + ult.offsetHeight + 8;
  let y = body.scrollTop;
  const tope = ancla && ancla.isConnected ? ancla.offsetTop - 8 : Infinity;
  if (fin > y + vis) y = Math.min(top, fin - vis);
  if (conCtl && ctl.offsetHeight) y = Math.max(y, Math.min(top, ctl.offsetTop + Math.min(ctl.offsetHeight, 170) - vis));
  body.scrollTop = Math.max(0, Math.min(y, tope));
};
let ancla = null;
function bot(html, cls = "", mood = "") {
  const g = gen;
  msgs.insertAdjacentHTML("beforeend", `<div class="cv-msg bot ${cls}">${avatar(mood || "feliz")}<div class="cv-bub"><span class="cv-dots" aria-hidden="true"><i></i><i></i><i></i></span></div></div>`);
  const el = msgs.lastElementChild, bub = el.lastElementChild;
  const t = turno(msgs.querySelectorAll(".cv-msg.bot").length > 1 ? 330 : 480);
  const mostrar = () => { if (g !== gen) return; bub.innerHTML = html; el.classList.add("in"); if (mood) animo(mood); sonar(mood === "fiesta" && cls.includes("cheer") ? "fiesta" : "msg"); sideAv.classList.remove("habla"); void sideAv.offsetWidth; sideAv.classList.add("habla"); abajo(); };
  if (t) { setTimeout(mostrar, t); escribiendo(); } else mostrar();
  return el;
}
/* Bloque grande (vista previa, tarjetas) que aparece en su turno */
function bloque(html, cls = "") {
  const g = gen;
  msgs.insertAdjacentHTML("beforeend", `<div class="cv-blk ${cls}" hidden>${html}</div>`);
  const el = msgs.lastElementChild, t = turno(160);
  const mostrar = () => { if (g !== gen) return; el.hidden = false; el.classList.add("in"); abajo(); };
  if (t) setTimeout(mostrar, t); else mostrar();
  return el;
}
function yo(txt) { msgs.insertAdjacentHTML("beforeend", `<div class="cv-msg me"><div class="cv-bub">${e(txt)}</div></div>`); }
const porQue = k => R.POR_QUE[k] ? ` <button class="cv-why" type="button" aria-expanded="false" data-why="${k}">¿Por qué?</button><span class="cv-why-txt" hidden>${e(R.POR_QUE[k])}</span>` : "";
const leccion = k => { if (R.LECCION[k]) S.lessons[k] = (S.lessons[k] || 0) + 1; };
document.addEventListener("click", ev => {
  const w = ev.target.closest(".cv-why"); if (!w) return;
  const t = w.nextElementSibling, open = w.getAttribute("aria-expanded") === "true";
  w.setAttribute("aria-expanded", String(!open)); if (t) t.hidden = open;
});

/* ---------------- Sonidos suaves (Web Audio, sin archivos) ----------------
   Notas cortas con onda senoidal y volumen bajo, en la escala de do mayor,
   para que se sientan amables y no distraigan. Se pueden silenciar en el encabezado. */
let audio = null, ultimoSon = 0;
let sonidoOn = (() => { try { return localStorage.getItem("cvSonido") !== "0"; } catch (_) { return true; } })();
const NOTA = { C4: 261.6, E4: 329.6, G4: 392, A4: 440, C5: 523.3, D5: 587.3, E5: 659.3, G5: 784, A5: 880, C6: 1046.5, E6: 1318.5 };
function tono(f, t0, dur, vol = .05, tipo = "sine") {
  const o = audio.createOscillator(), g = audio.createGain();
  o.type = tipo; o.frequency.setValueAtTime(f, t0);
  g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + .012); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
  o.connect(g).connect(audio.destination); o.start(t0); o.stop(t0 + dur + .02);
}
const SONIDOS = {
  abrir: t => { tono(NOTA.C5, t, .18); tono(NOTA.G5, t + .09, .26); },
  cerrar: t => { tono(NOTA.G5, t, .14, .035); tono(NOTA.C5, t + .08, .2, .035); },
  msg: t => { tono(NOTA.A5, t, .09, .025); tono(NOTA.E6, t + .035, .07, .012); },
  tap: t => tono(NOTA.E5, t, .06, .03, "triangle"),
  tick: t => tono(NOTA.C6, t, .04, .02, "triangle"),
  error: t => { tono(NOTA.E4, t, .16, .04, "triangle"); tono(NOTA.C4, t + .12, .22, .04, "triangle"); },
  fiesta: t => [NOTA.C5, NOTA.E5, NOTA.G5, NOTA.C6].forEach((f, i) => tono(f, t + i * .075, .28, .035)),
  logro: t => [NOTA.G5, NOTA.C6, NOTA.E6, NOTA.C6, NOTA.E6].forEach((f, i) => tono(f, t + i * .06, .22, .028))
};
function sonar(tipo) {
  if (!sonidoOn || reduce() || panel.hidden && tipo !== "cerrar") return;
  const now = performance.now(); if (tipo === "msg" && now - ultimoSon < 140) return; ultimoSon = now;
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
    SONIDOS[tipo] && SONIDOS[tipo](audio.currentTime + .01);
  } catch (_) {}
}
function pintarSonido() {
  const b = $("cvSound"); if (!b) return;
  b.setAttribute("aria-pressed", String(sonidoOn)); b.classList.toggle("mute", !sonidoOn);
  b.setAttribute("aria-label", sonidoOn ? "Sonidos activados" : "Sonidos desactivados"); b.title = sonidoOn ? "Silenciar sonidos" : "Activar sonidos";
}

/* ---------------- Confeti y anillo ---------------- */
function confeti() {
  sonar("logro");
  if (reduce()) return;
  const cols = ["#39BEA3", "#00806C", "#A2E3C5", "#1A2640", "#FFC857", "#FF8A7A"];
  const c = document.createElement("div"); c.className = "cv-confeti"; c.setAttribute("aria-hidden", "true");
  c.innerHTML = Array.from({ length: 80 }, (_, i) => `<i style="--x:${(Math.random() * 100).toFixed(1)}%;--d:${(Math.random() * .5).toFixed(2)}s;--r:${Math.round(Math.random() * 900 - 450)}deg;--c:${cols[i % cols.length]};--s:${(.6 + Math.random() * .8).toFixed(2)};--dx:${Math.round(Math.random() * 120 - 60)}px"></i>`).join("");
  panel.appendChild(c); setTimeout(() => c.remove(), 3400);
}
function anillo(el, v) {
  if (!el) return;
  const b = el.querySelector("b"), ini = performance.now(), dur = reduce() ? 0 : 1100;
  const paso = now => { const k = dur ? Math.min(1, (now - ini) / dur) : 1, x = Math.round(v * (1 - Math.pow(1 - k, 3)));
    el.style.setProperty("--v", x); b.textContent = x; if (k < 1) requestAnimationFrame(paso); };
  requestAnimationFrame(paso);
}
const ringHTML = (v, txt, sub) => `<div class="cv-score"><span class="cv-ring" data-v="${v}" style="--v:0"><b>0</b></span><span>${txt}${sub ? `<br><small class="muted">${sub}</small>` : ""}</span></div>`;
function activarAnillos(root) { root.querySelectorAll(".cv-ring[data-v]").forEach(r => { anillo(r, +r.dataset.v); r.removeAttribute("data-v"); }); }

/* ---------------- Navegación entre pasos ---------------- */
// Un paso puede llevar parámetro: "b3_puesto:1" (experiencia número 1)
const base = id => String(id).split(":")[0];
const par = () => { const p = String(S.step).split(":")[1]; return p === undefined ? null : +p; };
let ultimo = "";
function go(id, { atras = false } = {}) {
  const de = STEPS[base(S.step)], a = STEPS[base(id)];
  // Edición de un solo dato desde la vista previa: al guardarlo, regresa a la vista previa
  if (!atras && S.editSolo && base(id) !== "b8_preview" && !S.editSolo.some(x => x === id || x === base(id))) { id = "b8_preview"; S.editSolo = null; if (!S.flash) { S.flash = "✅ Listo, ya quedó actualizado en tu CV."; S.flashMood = "feliz"; } }
  if (base(id) === "b8_preview") S.editSolo = null;
  // Edición desde la vista previa: al salir del bloque, regresa a la vista previa
  if (!atras && S.editando && a && a.bloque !== S.editando && base(id) !== "b8_preview") { id = "b8_preview"; S.editando = ""; }
  if (!atras && de && a && BLOQUES_CREAR.includes(a.bloque) && de.bloque !== a.bloque && BLOQUES_CREAR.includes(de.bloque) && a.bloque !== "Tu CV" && !S.flash && S.eco && !/^(no\b|ninguna|ningún|ninguno|no tengo|todavía no|omitir|quitar)/i.test(S.eco.trim())) S.animo = true;
  if (!atras && S.step && S.step !== id && base(S.step) !== "reanudar") { S.hist.push(S.step); sonar("tap"); }
  if (S.hist.length > 80) S.hist = S.hist.slice(-80);
  S.step = id; guardar(); pintar();
}
function atras() { const p = S.hist.pop(); if (p) { S.eco = ""; S.flash = ""; S.step = p; guardar(); pintar(); } }
function pintar() {
  const st = STEPS[base(S.step)] || STEPS.inicio;
  gen++; animar = S.step !== ultimo && !panel.hidden; ultimo = S.step;
  colaHasta = performance.now() + (S.eco ? 220 : 0);
  msgs.innerHTML = ""; ctl.innerHTML = ""; dock.innerHTML = ""; body.scrollTop = 0; ancla = null; animo("feliz");
  progreso(st.bloque);
  $("cvHome").hidden = ["inicio", "menu"].includes(base(S.step)) || !S.nombre;
  if (S.eco) { yo(S.eco); S.eco = ""; }
  if (S.flash) { bot(S.flash, "cheer", S.flashMood || "fiesta"); S.flash = ""; S.flashMood = ""; }
  if (S.animo) { const pool = ANIMO.filter(a => PCT >= 70 || !/casi/.test(a)); bot(e(pool[S.cheer++ % pool.length].replace("{nombre}", S.nombre || "")), "cheer", "fiesta"); S.animo = false; }
  st.run(par());
  ctl.querySelectorAll("textarea").forEach(crecer);
  // La navegación (Anterior / Continuar) va al final y queda fija abajo mientras se ven las opciones
  const nav = ctl.querySelector(":scope > form > .cv-nav, :scope > .cv-nav");
  if (nav) { const f = nav.closest("form"); if (f) { const fid = f.getAttribute("id") || "cvForm" + gen; f.setAttribute("id", fid); nav.querySelectorAll("[type=submit]").forEach(b => b.setAttribute("form", fid)); } dock.appendChild(nav); }
  guardar(); cvVivo();
  const espera = Math.max(0, colaHasta - performance.now());
  ctl.classList.toggle("wait", espera > 0); dock.classList.toggle("wait", espera > 0);
  const listo = () => {
    ctl.classList.remove("wait"); dock.classList.remove("wait"); abajo(true); activarAnillos(body);
    const f = ctl.querySelector("input:not([type=checkbox]):not([type=file]),textarea,select") || ctl.querySelector("button");
    if (f && !panel.hidden && !matchMedia("(hover:none)").matches) f.focus({ preventScroll: true });
  };
  const g = gen;
  if (espera) setTimeout(() => { if (g === gen) listo(); }, espera + 60); else requestAnimationFrame(listo);
}

/* ---------------- Controles reutilizables ---------------- */
// opciones: [texto, valor, descripción?, ícono?]
function botones(opciones, alElegir, { col = false } = {}) {
  const tarjetas = opciones.some(o => o[2]);
  const d = document.createElement("div"); d.className = "cv-opts" + (col ? " col" : "") + (tarjetas ? " cards" : "");
  d.innerHTML = opciones.map(([t, v, desc, ic], i) => tarjetas
    ? `<button class="cv-opt" type="button" data-i="${i}" style="--i:${i}">${ic ? `<span class="ic" aria-hidden="true">${ic}</span>` : ""}<span><b>${t}</b>${desc ? `<small>${desc}</small>` : ""}</span></button>`
    : `<button class="chip-btn" type="button" data-i="${i}" style="--i:${i}">${t}</button>`).join("");
  d.addEventListener("click", ev => { const b = ev.target.closest("[data-i]"); if (b) alElegir(opciones[+b.dataset.i][1], opciones[+b.dataset.i][0].replace(/<[^>]+>/g, "")); });
  ctl.appendChild(d); return d;
}
function navegacion({ siguiente, textoSig = "Continuar", ejemplo, extra = "" } = {}) {
  const d = document.createElement("div"); d.className = "cv-nav";
  d.innerHTML = `${S.hist.length ? '<button class="btn btn-ghost" type="button" data-nav="atras">Anterior</button>' : ""}
    ${ejemplo ? '<button class="cv-link" type="button" data-nav="ej" aria-expanded="false">Ver ejemplo</button>' : ""}${extra}<span class="grow"></span>
    ${siguiente ? `<button class="btn btn-primary" type="submit" data-nav="sig">${textoSig}</button>` : ""}`;
  d.addEventListener("click", ev => {
    const b = ev.target.closest("[data-nav]"); if (!b) return;
    if (b.dataset.nav === "atras") atras();
    if (b.dataset.nav === "ej") { if (!msgs.querySelector(".cv-ej")) bot(ejemplo, "cv-ej", "guino"); abajo(); b.setAttribute("aria-expanded", "true"); }
  });
  return d;
}
/* Formulario de un paso: campos + navegación. onSig devuelve false si no debe avanzar. */
function formulario(html, { onSig, textoSig, ejemplo, extra } = {}) {
  const f = document.createElement("form"); f.className = "cv-form"; f.noValidate = true;
  f.innerHTML = `<div class="cv-fields">${html}<p class="cv-err" role="alert" data-err></p></div>`;
  f.appendChild(navegacion({ siguiente: !!onSig, textoSig, ejemplo, extra }));
  f.addEventListener("submit", ev => { ev.preventDefault(); const pe = f.querySelector("[data-err]"); pe.textContent = ""; f.querySelector(".cv-fields").appendChild(pe); f.querySelectorAll(".cv-bad").forEach(x => x.classList.remove("cv-bad"));
    // Código pegado por error («<b>», «<img …>») no va en un CV: se quita antes de revisar
    f.querySelectorAll("input,textarea").forEach(el => { if (!["checkbox", "radio", "hidden", "number", "file"].includes(el.type)) { const l = R.sinEtiquetas(el.value); if (l !== el.value) { el.value = l; el.dispatchEvent(new Event("input")); } } });
    if (onSig && pedirFormal(f)) return; onSig && onSig(f); });
  ctl.appendChild(f);
  f.querySelectorAll("input,textarea").forEach(el => vigilarSensibles(el, f));
  f.addEventListener("input", () => { const p = f.querySelector("[data-err]"); if (p.textContent) p.textContent = ""; });
  return f;
}
/* Tono profesional en cualquier campo de texto: bloquea risas, abreviaturas de chat, groserías y frases de desinterés.
   Lo que se puede arreglar solo (abreviaturas, risas, emojis) se corrige con un toque; lo demás lo reescribe la persona. */
function pedirFormal(f) {
  const els = [...f.querySelectorAll("input,textarea")].filter(el => !["email", "tel", "url", "checkbox", "radio", "hidden", "number"].includes(el.type) && el.value.trim() && !el.value.includes("@"));
  const hall = els.map(el => ({ el, lst: R.informal(el.value) })).filter(x => x.lst.length);
  if (!hall.length) return false;
  const todos = hall.flatMap(x => x.lst), soloAuto = todos.every(x => ["risa", "emoji", "abrev", "grito"].includes(x.tipo));
  const grave = todos.some(x => x.tipo === "groseria"), desint = todos.some(x => x.tipo === "desinteres");
  err(f, `${grave ? "Uy, eso no puede ir en un CV 🙂 " : "¡Casi! Solo cuidemos el tono 😉 "}${R.informalMsg(todos)}${desint ? " Escríbelo como se lo dirías a la persona que te va a entrevistar." : ""}`);
  leccion("informal");
  // En las fichas (varios campos), se marca en cuál está lo informal
  f.querySelectorAll(".cv-bad").forEach(x => x.classList.remove("cv-bad"));
  hall.forEach(x => { const b = x.el.closest(".cv-field"); if (b) b.classList.add("cv-bad"); });
  const p = f.querySelector("[data-err]");
  if (hall.some(x => R.formalizar(x.el.value) !== x.el.value)) {
    p.insertAdjacentHTML("beforeend", ` <button type="button" class="cv-fix" data-formal>${soloAuto ? "Corregir el tono" : "Corregir lo que se pueda"}</button>`);
    p.querySelector("[data-formal]").addEventListener("click", () => { hall.forEach(x => { x.el.value = R.formalizar(x.el.value); x.el.dispatchEvent(new Event("input")); }); err(f, ""); hall[0].el.focus(); });
  }
  return true;
}
/* Actividades en tercera persona («Impartió») → primera persona con un toque, antes de seguir */
function pedirPrimeraPersona(f, el, ctx = {}) {
  const ls = el.value.split("\n"), hall = ls.map((l, k) => ({ k, t: R.coachLinea(l.trim(), ctx).find(t => t.clave === "tercera") })).filter(x => x.t);
  if (!hall.length) return false;
  err(f, `${hall.slice(0, 2).map(x => x.t.msg).join(" ")} ✍️`);
  f.querySelector("[data-err]").insertAdjacentHTML("beforeend", ` <button type="button" class="cv-fix" data-p1>Corregir ${hall.length === 1 ? "la actividad" : "las actividades"}</button>`);
  f.querySelector("[data-p1]").addEventListener("click", () => { hall.forEach(x => { ls[x.k] = x.t.fix.nuevo; }); el.value = ls.join("\n"); el.dispatchEvent(new Event("input")); err(f, ""); el.focus(); });
  return true;
}
/* Bloquea si hay palabras sin acento y ofrece corregirlas con un toque */
/* Bloquea si hay faltas de ortografía (acentos o errores de dedo) y ofrece corregirlas con un toque.
   el: un campo o varios. opciones.soloAcentos: para nombres de carrera o TSU (no se cambian letras). */
function pedirAcentos(f, el, opciones = {}) {
  const els = (Array.isArray(el) ? el : [el]).filter(Boolean);
  const hall = els.map(x => ({ x, ac: R.acentos(x.value, opciones) })).filter(h => h.ac.length);
  if (!hall.length) return false;
  const ac = hall.flatMap(h => h.ac).filter((a, i, arr) => arr.findIndex(x => x.mal.toLowerCase() === a.mal.toLowerCase()) === i), dedo = ac.some(a => a.tipo === "dedo");
  err(f, `${R.ortoTitulo(ac)} antes de seguir: ${R.ortoLista(ac)}. Un CV sin faltas da muy buena impresión. ✨`);
  const p = f.querySelector("[data-err]");
  p.insertAdjacentHTML("beforeend", ` <button type="button" class="cv-fix" data-acc-fix>${dedo ? "Corregir ortografía" : "Corregir acentos"}</button>`);
  p.querySelector("[data-acc-fix]").addEventListener("click", () => { hall.forEach(h => { h.x.value = R.corregirAcentos(h.x.value, opciones); h.x.dispatchEvent(new Event("input")); }); err(f, ""); hall[0].x.focus(); });
  return true;
}
const err = (f, m) => { const p = f.querySelector("[data-err]"); p.textContent = m; if (m) { p.classList.remove("shake"); void p.offsetWidth; p.classList.add("shake"); sonar("error"); p.scrollIntoView({ block: "nearest", behavior: reduce() ? "auto" : "smooth" }); animo("piensa"); } };
/* Aviso que se muestra una sola vez: si el estudiante vuelve a presionar Continuar con el mismo valor, avanza. */
function avisoUnaVez(f, clave, valor, msg) {
  if (f.dataset["ok" + clave] === String(valor)) return false;
  f.dataset["ok" + clave] = String(valor); err(f, msg); animo("piensa"); return true;
}
const campo = (label, input, ayuda = "") => `<label class="cv-field"><span>${label}</span>${input}${ayuda ? `<small class="muted" style="font-size:.78rem">${ayuda}</small>` : ""}</label>`;
const inTxt = (name, val = "", { ph = "", type = "text", ac = "" } = {}) => `<input class="cv-in" name="${name}" type="${type}" value="${e(val)}" placeholder="${e(ph)}" ${ac ? `autocomplete="${ac}"` : ""}>`;
/* Campo que empieza de un renglón y crece conforme se escribe (Enter = Continuar; Mayús+Enter = nuevo renglón) */
const inCrece = (name, val = "", { ph = "" } = {}) => `<textarea class="cv-in cv-crece" name="${name}" rows="1" placeholder="${e(ph)}">${e(val)}</textarea>`;
/* Ajusta la altura de un cuadro de texto a lo escrito (sin barra de desplazamiento) */
function crecer(ta) { if (!ta || ta.tagName !== "TEXTAREA") return; ta.style.height = "auto"; const h = ta.scrollHeight + 3; ta.style.height = Math.min(h, 460) + "px"; ta.style.overflowY = h > 460 ? "auto" : "hidden"; }
const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
const mesAnio = (pre, f) => `<div class="cv-row2"><label class="cv-field"><span>Mes</span><select name="${pre}m"><option value="">Mes</option>${MESES.map((m, i) => `<option value="${i + 1}" ${f && +f.m === i + 1 ? "selected" : ""}>${m}</option>`).join("")}</select></label>
  <label class="cv-field"><span>Año</span><input class="cv-in" name="${pre}y" inputmode="numeric" maxlength="4" placeholder="aaaa" value="${f && f.y ? f.y : ""}"></label></div>`;
const ANIO = new Date().getFullYear();
const leeMesAnio = (f, pre) => { const m = +f.elements[pre + "m"].value, y = +f.elements[pre + "y"].value; return y >= 1960 && y <= ANIO + 8 ? { m: m || null, y } : null; };
const num = f => f ? f.y * 12 + (f.m || 1) : 0;
const HOY = { y: ANIO, m: new Date().getMonth() + 1 };

/* Aviso de datos sensibles en cualquier campo (no bloquea) */
function vigilarSensibles(el) {
  let box = null, t;
  const rev = () => {
    const s = R.datosSensibles(el.value);
    if (s.length) {
      if (!box) { box = document.createElement("div"); box.className = "cv-alert danger"; (el.closest("label") || el).insertAdjacentElement("afterend", box); }
      box.innerHTML = `Ojo, ${nom()} 👀 Ese dato no va en tu CV («${e(s[0].texto)}»). Las empresas no lo necesitan para evaluarte y es mejor cuidar tu información.${porQue("sensibles")}`;
      if (!el.dataset.sens) { el.dataset.sens = 1; leccion("sensibles"); animo("wow"); }
    } else if (box) { box.remove(); box = null; }
  };
  el.addEventListener("input", () => { clearTimeout(t); t = setTimeout(rev, 350); });
  rev();
}

/* ---------- Coach de actividades: un consejo por línea, con arreglo de un toque ---------- */
function coachActividades(ta, { maxLineas = 5, actual = false } = {}) {
  const box = document.createElement("div"); box.className = "cv-coach"; ta.closest("label").insertAdjacentElement("afterend", box);
  let t, masVerbos = false, cache = [];
  const VERBOS = actual ? CFG.verbos.map(R.aPresente) : CFG.verbos;   // trabajo actual → «Coordino»; ya terminó → «Coordiné»
  const upd = () => {
    const lineas = ta.value.split("\n"), llenas = lineas.filter(l => l.trim());
    if (!llenas.length) { box.innerHTML = ""; return; }
    cache = lineas.map(l => R.coachLinea(l, { actual }));
    const fuertes = cache.filter((c, i) => lineas[i].trim() && !c.some(x => !x.opcional)).length;
    animo(fuertes === llenas.length ? "guino" : "piensa");
    let html = `<div class="cv-coach-head"><span>✍️ Carlos Veraza revisa tu redacción</span><span class="cv-pill ${fuertes === llenas.length ? "ok" : ""}">${fuertes} de ${llenas.length} ${llenas.length === 1 ? "lista" : "listas"}</span></div>`;
    if (llenas.length > maxLineas) html += `<div class="cv-alert">Escribe máximo ${maxLineas} ${maxLineas === 1 ? "línea" : "líneas"}: elige las más importantes.</div>`;
    const rep = R.verbosRepetidos(llenas);
    if (rep.length) html += `<div class="cv-alert">Repites «${e(rep[0])}» en varias líneas. Varía tus verbos: ${VERBOS.slice(0, 4).map(v => "«" + v + "»").join(", ")}…</div>`;
    lineas.forEach((l, i) => {
      if (!l.trim()) return;
      const tips = cache[i], top = tips.find(x => !x.opcional) || tips[0];
      const corto = l.trim().length > 54 ? l.trim().slice(0, 52) + "…" : l.trim();
      if (!top) { html += `<div class="cv-line ok"><span class="n">${i + 1}</span><div><p class="txt">${e(corto)}</p><p class="msg">✅ ¡Bien redactada!</p></div></div>`; return; }
      html += `<div class="cv-line ${top.opcional ? "opt" : "tip"}"><span class="n">${i + 1}</span><div><p class="txt">${e(corto)}</p>
        <p class="msg">${top.opcional ? "💡 <b>Opcional:</b> " : ""}${e(top.msg)}${porQue(top.clave)}</p>
        ${top.fix ? `<button type="button" class="cv-fix" data-fix="${i}">✨ ${e(top.fix.label)}</button>` : ""}
        ${top.verbos ? `<div class="cv-verbs" aria-label="Verbos sugeridos"><small class="cv-vlbl">Puedes empezar con:</small>${VERBOS.map((v, k) => `<span class="cv-vsug" ${k >= 6 && !masVerbos ? "hidden" : ""}>${e(v)}</span>`).join("")}${masVerbos ? "" : '<button type="button" data-mas>Más verbos…</button>'}</div>` : ""}
        ${tips.length > 1 && !top.opcional ? `<small class="muted">${tips.filter(x => x !== top).map(x => (x.opcional ? "💡 " : "• ") + x.msg).map(e).join("<br>")}</small>` : ""}</div></div>`;
    });
    box.innerHTML = html;
  };
  ta.addEventListener("input", () => { clearTimeout(t); t = setTimeout(upd, 450); });
  box.addEventListener("click", ev => {
    if (ev.target.closest("[data-mas]")) { masVerbos = true; upd(); return; }
    // Los verbos son solo sugerencias: la persona reescribe su línea (cambiarlos en automático dejaba oraciones sin sentido)
    const fx = ev.target.closest("[data-fix]");
    const ls = ta.value.split("\n");
    if (fx) { const tip = cache[+fx.dataset.fix].find(x => x.fix); if (tip) { ls[+fx.dataset.fix] = tip.fix.nuevo; leccion(tip.clave); } }
    else return;
    ta.value = ls.join("\n"); ta.dispatchEvent(new Event("input")); clearTimeout(t); upd(); ta.focus();
  });
  upd();
}
const contarAlertas = (lineas, ctx) => lineas.forEach(l => [...new Set(R.coachLinea(l, ctx).filter(x => !x.opcional).map(a => a.clave))].forEach(leccion));

/* ¿La persona ya tiene experiencia laboral? Cambia ejemplos y consejos (nada de «feria escolar» para quien ya trabaja) */
const conExperiencia = () => S.cv.situacion === "Con experiencia laboral" || S.cv.experiencias.some(x => x.puesto && !R.esEstadia(x) && x.ini && (x.actual || num(x.fin) - num(x.ini) >= 6));
// Ejemplo sugerido: con experiencia laboral, uno de trabajo; si no, uno de su carrera (estadía, prácticas, escuela); si no aplica, el general
const ejemploCarrera = h => { const n = R.norm(programaCV() + " " + (S.cv.carrera || "")), regla = (CFG.blandasPorCarrera || []).find(([k]) => n.includes(k)); return regla ? regla[1][h] : ""; };
// Ejemplo de perfil o de proyecto de su carrera (si no hay, el general)
const ejemploDe = () => { const n = R.norm(programaCV() + " " + (S.cv.carrera || "")); return ((CFG.ejemplosPorCarrera || []).find(([k]) => new RegExp(k).test(n)) || [])[1] || null; };
const ejemploBlanda = h => (conExperiencia() ? CFG.blandasPro && CFG.blandasPro[h] : "") || ejemploCarrera(h) || CFG.blandas[h] || "";
/* ---------- Coach de ejemplos de habilidades blandas (método STAR) ---------- */
const NIVEL_STAR = [["🌱", "Muy general"], ["🌱", "Muy general"], ["💪", "¡Vas bien!"], ["🏆", "¡Ejemplo de reclutador!"]];
function coachEjemplo(ta, habilidad) {
  const box = document.createElement("div"); box.className = "cv-star"; ta.closest("label").insertAdjacentElement("afterend", box);
  const g = GUIA[habilidad] || {};
  let t;
  const upd = () => {
    const c = R.coachBlanda(ta.value, habilidad, { exp: conExperiencia() }), s = c.star, vacio = !ta.value.trim();
    const pill = (ok, ic, txt) => `<span class="cv-sp ${ok ? "on" : ""}">${ok ? "✓" : ic} ${txt}</span>`;
    const [ic, lbl] = NIVEL_STAR[c.nivel];
    if (!vacio) animo(c.nivel >= 3 ? "fiesta" : c.tips.some(x => x.clave === "incompleta" || x.clave === "ortografia") || c.nivel <= 1 ? "piensa" : "feliz");
    box.innerHTML = `<div class="cv-star-top"><b>${vacio ? "Tu ejemplo necesita 3 partes" : `${ic} ${lbl}`}</b>${porQue("star")}</div>
      <div class="cv-meter" style="--n:${c.nivel}"><i></i></div>
      <div class="cv-sps">${pill(s.situacion, "📍", "Situación")}${pill(s.accion, "🛠️", "Tu acción")}${pill(s.resultado, "🏆", "Resultado")}${pill(s.dato, "🔢", "Dato <small>(opcional)</small>")}</div>
      ${vacio ? "" : c.tips.slice(0, 3).map(x => `<div class="cv-alert ${x.opcional ? "soft" : ""}">${e(x.msg)}${porQue(x.clave)}
        ${x.verbos ? `<div class="cv-verbs"><small class="cv-vlbl">Puedes empezar con:</small>${x.verbos.map(v => `<span class="cv-vsug">${e(v)}</span>`).join("")}</div>` : ""}${x.fixAcentos ? `<button type="button" class="cv-fix" data-acc>✨ Corregir acentos</button>` : ""}</div>`).join("")}`;
  };
  ta.addEventListener("input", () => { clearTimeout(t); t = setTimeout(upd, 400); });
  box.addEventListener("click", ev => {
    if (ev.target.closest("[data-acc]")) { ta.value = R.corregirAcentos(ta.value); ta.dispatchEvent(new Event("input")); upd(); ta.focus(); }
  });
  upd();
  return () => R.coachBlanda(ta.value, habilidad, { exp: conExperiencia() });
}

/* ---------- Herramientas agrupadas por categoría (incluye IA) ---------- */
/* Programa académico: catálogo oficial y nombre que va en el CV */
const progDe = n => CFG.carreras.find(c => c.nombre === n) || null;
const QUITA_NIVEL = /^(t\.?\s?s\.?\s?u\.?|t[eé]cnico superior universitario|ing\.?|ingenier[ií]a|lic\.?|licenciatura)\s+(en\s+)?/i;
function programaCV(c = S.cv) {
  if (c.programa) return c.programa;
  if (!c.carrera) return "";
  if (progDe(c.carrera)) return c.carrera;
  const base = c.carrera.replace(QUITA_NIVEL, "").trim();
  return c.nivel ? `${c.nivel === "TSU" ? "TSU" : c.nivel} en ${base}` : base;
}
window.CV_PROGRAMA = c => programaCV(c);
const programaCorto = (c = S.cv) => programaCV(c).replace(/^Técnico Superior Universitario/, "TSU");
function categoriasOrdenadas() {
  const n = R.norm(programaCV() + " " + (S.cv.carrera || "")), regla = (CFG.herramientasPorCarrera || []).find(([k]) => n.includes(k));
  const todas = Object.keys(CFG.herramientas), pri = regla ? regla[1] : ["Ofimática", "Inteligencia artificial", "Diseño y contenido"];
  return [...pri.filter(c => todas.includes(c)), ...todas.filter(c => !pri.includes(c))];
}
function etiquetas(arr, { label = "Agrega una herramienta", extra = null, alCambiar = null } = {}) {
  const d = document.createElement("div"); d.className = "cv-tools";
  let todas = false, nuevo = "";
  const tiene = s => arr.some(a => R.norm(a) === R.norm(s));
  const pintarTags = () => {
    const cats = categoriasOrdenadas(), vis = todas ? cats : cats.slice(0, 3);
    const grupo = (c, lst, ic, badge = "") => { const sug = lst.filter(s => !tiene(s)); return sug.length ? `<div class="cv-cat ${c === "Inteligencia artificial" ? "ia" : ""}"><b>${ic} ${e(c)}${badge}</b><div class="cv-sug">${sug.map(s => `<button type="button" data-s="${e(s)}">+ ${e(s)}</button>`).join("")}</div></div>` : ""; };
    d.innerHTML = `<div class="cv-tags" aria-label="Seleccionadas">${arr.map((t, i) => `<span class="cv-tag ${R.norm(t) === R.norm(nuevo) ? "pop" : ""} ${R.categoriaDe(t) === "Inteligencia artificial" ? "ia" : ""}">${e(t)}<button type="button" data-del="${i}" aria-label="Quitar ${e(t)}">×</button></span>`).join("") || '<span class="muted" style="font-size:.84rem">Aún no agregas ninguna. Toca las sugerencias o escribe la tuya.</span>'}</div>
      <div class="cv-row2" style="grid-template-columns:1fr auto"><label class="cv-field"><span class="sr" style="position:absolute;left:-9999px">${label}</span><input class="cv-in" data-new placeholder="${label}"></label><button class="btn btn-ghost" type="button" data-add>Agregar</button></div>
      ${extra && extra.lista.length ? grupo(extra.titulo, extra.lista, "📋") : ""}
      ${vis.map(c => grupo(c, CFG.herramientas[c], CFG.iconosHerramientas[c] || "🧰", c === "Inteligencia artificial" ? ' <span class="cv-new">Muy buscada</span>' : "")).join("")}
      ${todas ? "" : `<button type="button" class="cv-link" data-todas>Ver más categorías (${cats.length - 3})</button>`}`;
    nuevo = "";
  };
  const agregar = (v, enfocar) => { v = R.marca(R.sinEtiquetas(v).trim().replace(/,$/, "")); if (!/[a-záéíóúñü0-9]/i.test(v)) v = ""; if (v && !tiene(v)) { arr.push(v); nuevo = v; sonar("tick"); } pintarTags(); alCambiar && alCambiar(); const tg = d.querySelector(".cv-tags"); if (tg && matchMedia("(max-width:560px)").matches) tg.scrollIntoView({ block: "nearest", behavior: reduce() ? "auto" : "smooth" }); if (enfocar) d.querySelector("[data-new]").focus({ preventScroll: true }); };
  d.addEventListener("click", ev => {
    const x = ev.target.closest("[data-del]"), s = ev.target.closest("[data-s]"), a = ev.target.closest("[data-add]");
    if (ev.target.closest("[data-todas]")) { todas = true; pintarTags(); return; }
    if (x) { arr.splice(+x.dataset.del, 1); pintarTags(); alCambiar && alCambiar(); }
    if (s) agregar(s.dataset.s);
    if (a) agregar(d.querySelector("[data-new]").value, true);
  });
  d.addEventListener("keydown", ev => { if (ev.target.matches("[data-new]") && (ev.key === "Enter" || ev.key === ",")) { ev.preventDefault(); agregar(ev.target.value, true); } });
  d.addEventListener("pointerdown", ev => { if (ev.target.closest("[data-add]")) ev.preventDefault(); });   // evita que el cambio de foco «se coma» el primer clic
  pintarTags();
  return d;
}
const tieneIA = () => S.cv.skills.some(h => R.categoriaDe(h) === "Inteligencia artificial");

/* Tarjetas de vacantes (mismo estilo de la página) */
function tarjetasVacantes(alElegir, { mini = false } = {}) {
  const vs = vacantes();
  if (!vs.length) return 0;
  const d = document.createElement("div"); d.className = mini ? "cv-vmini" : "cv-vacs";
  d.innerHTML = vs.map((v, i) => `<button type="button" class="cv-card cv-vac ${S.vacId === idDe(v) ? "sel" : ""}" data-v="${i}" style="--i:${i}">${imgDe(v) ? `<img src="${e(imgDe(v))}" alt="" loading="lazy">` : `<span class="cv-vac-ph">💼</span>`}
    <span><h4>${e(v.puesto)}</h4><p>${e(v.empresa)}${v.ubicacion && !mini ? " · " + e(v.ubicacion) : ""}</p></span></button>`).join("");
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
  const ic = { si: "✅", poco: "🟡", no: "⏳", entrevista: "💬" };
  const faltan = m.items.filter(i => i.estado === "no"), medibles = m.items.filter(i => i.estado !== "entrevista");
  const total = medibles.length, cub = medibles.reduce((a, i) => a + (i.estado === "si" ? 1 : i.estado === "poco" ? .5 : 0), 0);
  return `<b>🎯 Match con la vacante</b>${total ? `<div class="cv-mbar"><i style="--p:${Math.round(cub / total * 100)}%"></i><span>${Math.round(cub / total * 100)}% de los requisitos</span></div>` : ""}
    <ul class="cv-match">${m.items.map(i => `<li>${ic[i.estado]} ${e(i.req)}${i.tipo === "deseable" ? ' <span class="muted">(deseable)</span>' : ""}</li>`).join("")}</ul>
    ${m.items.some(i => i.estado === "entrevista") ? `<p class="muted" style="font-size:.84rem;margin-top:4px">💬 Disponibilidad, residencia y similares no se leen en un CV: se confirman en la entrevista.</p>` : ""}
    ${faltan.length ? `<p style="margin-top:6px">Para lo que aún no cubres: busca un curso gratuito, practícalo en un proyecto o menciona en la entrevista que estás aprendiendo.${porQue("todaviaNo")}</p>` : ""}
    ${kwHTML(m, pdf)}
    ${pdf && (faltan.length || m.palabras.some(p => !p.ok && !p.cumple)) ? `<p class="muted" style="font-size:.84rem;margin-top:4px">Agrégalos solo si de verdad los tienes.</p>` : ""}`;
}
/* Palabras clave para los filtros: «ya lo tienes, pero escríbelo como la vacante» se separa de «no aparece» */
function kwHTML(m, pdf) {
  if (m.pct === null) return "";
  const tiene = m.palabras.filter(p => !p.ok && p.cumple), noEsta = m.palabras.filter(p => !p.ok && !p.cumple);
  const conBoton = p => !pdf && !R.idiomaReq(p.k) && !S.cv.skills.some(x => R.norm(x) === R.norm(p.k));
  return `<p style="margin-top:10px"><b>🔎 Palabras clave para los filtros</b>${porQue("palabrasClave")}</p>
    <div class="cv-mbar"><i style="--p:${m.pct}%"></i><span>${m.pct}% de las palabras de la vacante</span></div>
    ${tiene.length ? `<p style="margin-top:6px">Esto ya lo tienes, pero tu CV no lo dice con las palabras de la vacante. Muchas empresas filtran los CV con apps que buscan el texto exacto, así que ${pdf ? "escríbelo tal cual" : "agrégalo tal cual"}:</p>
      <div class="cv-kw">${tiene.map(p => conBoton(p) ? `<button type="button" class="cv-link cv-kw-add" data-kw-add="${e(p.k)}">＋ Sí lo tengo: agregar «${e(p.k)}»</button>` : `<span class="cv-kw-tag">«${e(p.k)}»</span>`).join("")}</div>` : ""}
    ${noEsta.length ? `<p class="muted" style="font-size:.84rem;margin-top:6px">No aparecen: ${e(noEsta.map(p => p.k).join(", "))}.${pdf ? "" : " Si de verdad los tienes, agrégalos editando tu CV."}</p>` : ""}`;
}

/* ---------- Perfil automático, redactado según la situación ---------- */
function perfilAuto() {
  const c = S.cv, v = vac();
  const prog = programaCorto(c) || "mi carrera";
  const exps = c.experiencias.filter(x => x.puesto), conExp = exps.length > 0;
  // Posgrado (maestría, doctorado, especialidad): se menciona junto a la carrera de la UT
  const pos = (c.estudios || []).find(x => x.titulo && /\b(maestr[ií]a|doctorado|especialidad|posgrado|mba|m[aá]ster)\b/i.test(x.titulo));
  const posTxt = pos ? ` y ${pos.titulo.charAt(0).toLowerCase() + pos.titulo.slice(1)}${pos.institucion ? ` por ${pos.institucion}` : ""}` : "";
  let p = { "Con experiencia laboral": `Profesional con formación de ${prog} por la UT Cancún`, "Egresado(a) reciente": `Egresado(a) de ${prog} por la UT Cancún`,
    "En estadía": `Estudiante de ${prog} en la UT Cancún, actualmente en estadía profesional` }[c.situacion] || `Estudiante de ${prog} en la UT Cancún`;
  p += posTxt;
  // Herramientas más usadas (las de la experiencia pesan más) e idioma intermedio o mayor
  const cuenta = {};
  [...exps.flatMap(x => x.tools || []), ...exps.flatMap(x => x.tools || []), ...c.skills].forEach(t => { const k = t.trim(); if (k) cuenta[k] = (cuenta[k] || 0) + 1; });
  // «Manejo de caja» → «caja» para no escribir «con manejo de Manejo de caja»
  const top = Object.entries(cuenta).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0].replace(/^(manejo|uso|dominio) (de|del) /i, "").replace(/^(el|la|los|las) /i, ""));
  const idi = (c.idiomas || []).find(i => !/^esp/i.test(i.idioma) && !/^A[12]$/.test(i.nivel));
  // «inglés nivel B2», «inglés nativo» o, con certificación, «inglés certificado (TOEFL ITP 560)»
  const idiTxt = !idi ? "" : /^[ABC][12]$/.test(idi.nivel) ? `${idi.idioma.toLowerCase()} nivel ${idi.nivel}` : /^nativo$/i.test(idi.nivel || "") ? `${idi.idioma.toLowerCase()} como lengua materna`
    : idi.nivel ? `${idi.idioma.toLowerCase()} certificado (${idi.nivel})` : idi.idioma.toLowerCase();
  // Con experiencia laboral: abre con el puesto más reciente y los años de experiencia
  // Los años de experiencia cuentan solo empleos; la estadía no suma (si solo hay estadías, se usan esas)
  const conFecha = (l => l.length ? l : exps.filter(x => x.ini))(exps.filter(x => x.ini && !R.esEstadia(x)));
  if (c.situacion === "Con experiencia laboral" && conFecha.length) {
    const reciente = conFecha.slice().sort((a, b) => (b.actual ? 1e6 : num(b.fin)) - (a.actual ? 1e6 : num(a.fin)))[0];
    const set = new Set(); conFecha.forEach(x => { for (let k = num(x.ini), f = x.actual || !x.fin ? num(HOY) : num(x.fin); k <= f; k++) set.add(k); });
    const meses = set.size, anios = Math.floor(meses / 12);
    const dur = anios >= 1 ? `${anios === 1 ? "más de 1 año" : (meses % 12 >= 3 ? "más de " : "") + anios + " años"}` : `${meses} ${meses === 1 ? "mes" : "meses"}`;
    p = `${reciente.puesto} con ${dur} de experiencia y formación de ${prog} por la UT Cancún${posTxt}.`;
    if (top.length) p += ` Domino ${lista(top)}${idiTxt ? ` y hablo ${idiTxt}` : ""}.`;
    else if (idiTxt) p += ` Hablo ${idiTxt}.`;
  } else {
    if (top.length) p += `, con ${conExp ? "experiencia en el uso de" : "manejo de"} ${lista(top)}${idiTxt ? ", además de " + idiTxt : ""}`;
    else if (idiTxt) p += `, con ${idiTxt}`;
    p += ".";
  }
  const bl = (c.blandas || []).filter(b => b.ej).slice(0, 2).map(b => b.h.toLowerCase());
  if (bl.length) p += ` Destaco en ${lista(bl)}.`;
  const vineta = [...exps.flatMap(x => x.acts || []), ...c.proyectos.flatMap(p => (p.logro || "").split("\n"))].map(s => s.trim()).find(l => R.tieneDato(l) && R.words(l).length <= 22 && !R.coachLinea(l, {}).some(t => !t.opcional) && !R.informal(l).length);   // solo un logro bien redactado
  if (vineta) p += " " + vineta.replace(/\.$/, "") + ".";
  // «Analista de capacitación» → «analista de capacitación»; «Customer Experience» se respeta
  const minus = t => /[A-ZÁÉÍÓÚÑ]/.test(t.slice(1)) ? t : t.charAt(0).toLowerCase() + t.slice(1);
  const meta = v ? `${minus(puestoVac(v))} en ${v.empresa.replace(/\s*\(.*?\)/g, "")}` : (c.objetivo && !R.objetivoVago(c.objetivo) ? minus(c.objetivo) : "");
  if (meta && R.words(p).length < 48) p += ` Busco aportar como ${meta}.`;
  return ponDispo(p);
}

/* ---------- Revisión de calidad del CV armado (antes de descargar) ---------- */
/* Revisión del CV armado: arma el mismo modelo que se obtiene de un PDF y usa el motor único de reglas-revision.js */
const IR = { experiencia: "b3_intro|Experiencia", proyectos: "b4_si|Proyectos", blandas: "bl_elige|Habilidades blandas", skills: "b5_tools|Habilidades", idiomas: "b5_idioma|Habilidades",
  certs: "b5_cert|Habilidades", perfil: "b7_perfil|Perfil", sensibles: "f_datos|Sobre ti", contacto: "f_datos|Sobre ti", link: "f_datos|Sobre ti", portafolio: "f_datos|Sobre ti" };
const irDe = z => !z ? "" : z.includes("|") ? z : z.startsWith("acts:") ? `b3_acts:${z.split(":")[1]}|Experiencia` : z.startsWith("blanda:") ? `bl_ej:${z.split(":")[1]}|Habilidades blandas` : IR[z] || "";
function modeloAsistente() {
  const c = S.cv, v = vac(), joven = /estudiante|estad/i.test(c.situacion);
  const exps = c.experiencias.filter(x => x.puesto), pros = c.proyectos.filter(p => p.nombre);
  const prob = [];
  const hayEst = exps.some(R.esEstadia);
  if (c.situacion === "En estadía" && !hayEst) prob.push(["Dijiste que estás en estadía, pero no aparece en tu experiencia.", "b3_intro|Experiencia"]);
  if (c.situacion === "Con experiencia laboral" && !exps.length) prob.push(["Dijiste que tienes experiencia laboral, pero no agregaste ninguna.", "b3_intro|Experiencia"]);
  if (joven && c.egreso && !DX.futuro(c.egreso)) prob.push([`Tu egreso (${DX.fecha(c.egreso)}) ya pasó, pero tu situación dice «${c.situacion}».`, "b1_sit|Sobre ti"]);
  if (c.situacion === "Egresado(a) reciente" && c.egreso && num(HOY) - num(c.egreso) > 36) prob.push([`Egresaste en ${c.egreso.y}; «Egresado(a) reciente» no coincide. Revisa la fecha o tu situación.`, "b1_sit|Sobre ti"]);
  const mal = exps.find(x => x.ini && (x.actual ? num(x.ini) > num(HOY) : (!x.fin || num(x.fin) < num(x.ini))));
  if (mal) prob.push([`Las fechas de «${mal.puesto}» no son coherentes.`, `b3_fechas:${exps.indexOf(mal)}|Experiencia`]);
  const texto = DX.textoPlano(c, v);
  const faltanSecciones = [...(!exps.length && !pros.length ? ["Experiencia"] : []), ...(!c.skills.length && !(c.blandas || []).length && !(c.idiomas || []).length ? ["Habilidades"] : [])];
  const lineasCV = texto.split("\n").length + exps.flatMap(x => x.acts || []).length * .3;
  return { fuente: "asistente", situacion: c.situacion, vacante: v, req: v ? S.req : null, texto, alumno: textosAlumno(), perfil: c.perfil,
    contacto: { correo: c.correo, tel: c.tel, link: c.link, portafolio: R.portafolioEn(c.link) }, exps: exps.map(x => ({ titulo: x.puesto, acts: x.acts || [], actual: x.actual, idx: c.experiencias.indexOf(x) })),
    pros: pros.map(p => ({ nombre: p.nombre, desc: p.desc, lineas: (p.logro || "").split("\n").filter(Boolean) })), blandas: (c.blandas || []).filter(b => b.ej),
    skills: c.skills, idiomas: c.idiomas, certs: (c.certs || []).length, faltanSecciones, paginas: lineasCV > 58 ? 2 : 1, diseno: {}, coherencia: prob };
}
function calidad() {
  const q = R.evaluarCV(modeloAsistente());
  q.mejoras.forEach(x => { x.ir = irDe(x.zona); });
  return q;
}
/* Tarjeta de calificación (la misma para el CV armado y para el PDF) */
function qaHTML(q, { titulo, editable = false } = {}) {
  const li = (x, k) => `<li class="${x.danger ? "danger" : x.opcional ? "opt" : "tip"}"><span>${x.danger ? "⚠️" : x.opcional ? "💡" : "🔧"}</span><span>${e(x.msg)}${porQue(x.porque || x.clave || "")}
      ${x.gana && !x.opcional ? ` <b class="cv-gana">+${x.gana}</b>` : ""}${x.cita && !editable ? `<span class="cv-quote">«${e(x.cita)}»</span>` : ""}
      ${editable ? `<br>${x.ir ? `<button type="button" class="cv-fix" data-ir="${k}">Corregir</button>` : ""}${x.acentos ? `<button type="button" class="cv-fix" data-acentos>✨ Corregir acentos en todo mi CV</button>` : ""}${x.agregar ? `<button type="button" class="cv-fix" data-add-skill="${e(x.agregar)}">Agregar «${e(x.agregar)}» a Habilidades</button>` : ""}` : ""}</span></li>`;
  return `<div class="cv-qa">${ringHTML(q.score, `<b>${titulo}</b>`, q.banda)}
    ${q.recorte ? `<p class="cv-pot">🔒 ${e(q.recorte)}</p>` : ""}
    ${q.bien.length ? `<p class="cv-qa-h">✅ Lo que ya suma</p><ul>${q.bien.slice(0, 4).map(b => `<li class="ok"><span>✅</span><span>${e(b)}</span></li>`).join("")}</ul>` : ""}
    ${q.mejoras.length ? `<p class="cv-qa-h">🚀 Lo que más lo subiría</p><ul>${q.mejoras.map(li).join("")}</ul>` : ""}
    ${q.top && q.potencial > q.score ? `<p class="cv-pot">Con ${q.top === 1 ? "el primer cambio" : `los primeros ${q.top} cambios`} podrías llegar a <b>${q.potencial} puntos</b>. ¡Tú puedes! 💪</p>` : ""}
    <p class="muted" style="font-size:.76rem;margin:0">La calificación usa los mismos criterios en el asistente y en la revisión de PDF. No mide tu valor como persona.</p></div>`;
}
/* Todo lo que escribió el estudiante (para ortografía) */
function textosAlumno(c = S.cv) {
  return [c.objetivo, c.perfilEditado ? c.perfil : "", ...c.experiencias.flatMap(x => [x.puesto, x.empresa, ...(x.acts || [])]), ...(c.idiomas || []).map(i => i.idioma), ...c.proyectos.flatMap(p => [p.nombre, p.desc, p.logro]),
    ...(c.blandas || []).map(b => b.ej), ...(c.estudios || []).map(x => x.titulo), ...(c.certs || []).map(x => x.nombre)].filter(Boolean);
}
function corregirTodo() {
  const c = S.cv, f = R.corregirAcentos;
  c.objetivo = f(c.objetivo); c.perfil = f(c.perfil);
  c.experiencias.forEach(x => { x.puesto = f(x.puesto); x.acts = (x.acts || []).map(f); });
  c.proyectos.forEach(p => { p.nombre = f(p.nombre); p.desc = f(p.desc); p.logro = f(p.logro); });
  (c.blandas || []).forEach(b => { b.ej = f(b.ej); });
  (c.estudios || []).forEach(x => { x.titulo = f(x.titulo); });
  (c.certs || []).forEach(x => { x.nombre = f(x.nombre); });
}

/* ---------- Consejos para la entrevista según cada escenario ---------- */
function consejosEntrevista() {
  const c = S.cv, v = vac(), out = [];
  out.push({ ic: "🎤", t: "«Háblame de ti»", d: `Prepara 1 minuto: quién eres (${c.situacion ? c.situacion.toLowerCase() + " de " : ""}${programaCorto(c) || "tu carrera"}), qué sabes hacer y qué buscas. Tu perfil del CV es un buen guion.` });
  (c.blandas || []).filter(b => b.ej).forEach(b => { const g = GUIA[b.h] || {};
    out.push({ ic: g.icono || "🤝", t: `«${g.entrevista || "Dame un ejemplo de " + b.h.toLowerCase()}»`, d: `Usa tu ejemplo: «${b.ej}». Cuéntalo en orden: qué pasó, qué hiciste tú y cómo terminó.` }); });
  if (c.sinExp || !c.experiencias.some(x => x.puesto)) out.push({ ic: "🌱", t: "«¿Por qué contratarte si no tienes experiencia?»", d: `Habla de ${c.proyectos.some(p => p.nombre) ? "tu proyecto «" + c.proyectos.find(p => p.nombre).nombre + "»" : "tus proyectos escolares"}, de lo que aprendiste y de tus ganas de aportar. Todos empezamos igual.` });
  const est = c.experiencias.find(R.esEstadia);
  if (est) out.push({ ic: "💼", t: "«¿Qué aprendiste en tu estadía?»", d: `Ten listas 2 cosas concretas que hiciste en ${est.empresa || "tu estadía"} y algo que mejorarías.` });
  if (v) {
    out.push({ ic: "🏢", t: `Investiga a ${v.empresa}`, d: `Antes de la entrevista revisa qué hace ${v.empresa}, sus valores y por qué te interesa la vacante de ${v.puesto}.` });
    reqsDe(v).forEach(({ r }) => {
      if (S.req[r] === "no") out.push({ ic: "🧩", t: `Si te preguntan por «${R.recorta(R.limpiaReq(r))}»`, d: "Di con honestidad que aún no lo dominas y qué estás haciendo para aprenderlo (un curso, práctica, un proyecto)." });
      else if (S.req[r] === "poco") out.push({ ic: "🟡", t: `Sobre «${R.recorta(R.limpiaReq(r))}»`, d: `Explica dónde lo usaste${S.donde[r] ? " («" + S.donde[r] + "»)" : ""} y hasta dónde llegas. La honestidad suma.` });
    });
  }
  const idi = (c.idiomas || []).find(i => !/^esp/i.test(i.idioma) && !/^A[12]$/.test(i.nivel));
  if (idi) out.push({ ic: "🌎", t: `Pueden evaluarte en ${idi.idioma.toLowerCase()}`, d: `Pusiste nivel ${idi.nivel}: practica presentarte en ${idi.idioma.toLowerCase()} y contar tu experiencia más reciente.` });
  if (tieneIA()) out.push({ ic: "🤖", t: "«¿Cómo usas la inteligencia artificial?»", d: `Da un ejemplo real${(c.usosIA || []).length ? " (" + c.usosIA[0].toLowerCase() + ")" : ""} y explica cómo revisas lo que genera. Las empresas valoran el uso responsable.` });
  if (c.situacion === "Con experiencia laboral") out.push({ ic: "🔁", t: "«¿Por qué dejaste tu último trabajo?»", d: "Responde en positivo y sin hablar mal de nadie: enfócate en lo que buscas ahora." });
  if (c.situacion === "Estudiante" || c.situacion === "En estadía") out.push({ ic: "🕒", t: "«¿Qué horario tienes disponible?»", d: "Ten clara tu disponibilidad según tus clases o tu estadía antes de la entrevista." });
  if (c.situacion === "Egresado(a) reciente") out.push({ ic: "🧭", t: "«¿Dónde te ves en 2 años?»", d: "Conecta tu respuesta con el puesto: qué quieres aprender y cómo quieres crecer en la empresa." });
  out.push({ ic: "❓", t: "Lleva 2 preguntas para la empresa", d: "Por ejemplo: ¿cómo es un día normal en el puesto? ¿Cómo miden el buen desempeño? Muestra interés real." });
  out.push({ ic: "✅", t: "El día de la entrevista", d: "Llega con tiempo, lleva tu CV en PDF o impreso y repasa cada cosa que pusiste: te pueden preguntar por cualquiera." });
  return out;
}
function tarjetasEntrevista() {
  const cs = consejosEntrevista();
  const el = bloque(`<div class="cv-deck"><div class="cv-deck-head"><b>🎯 Prepárate para la entrevista</b><span data-cnt>1 de ${cs.length}</span></div>
    <div class="cv-deck-track" tabindex="0" aria-label="Consejos para la entrevista">${cs.map((c, i) => `<article class="cv-tip" aria-label="Consejo ${i + 1} de ${cs.length}"><span class="ic">${c.ic}</span><h5>${e(c.t)}</h5><p>${e(c.d)}</p></article>`).join("")}</div>
    <div class="cv-deck-nav"><button type="button" data-d="-1" aria-label="Consejo anterior">‹</button><span class="cv-dotsrow">${cs.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</span><button type="button" data-d="1" aria-label="Siguiente consejo">›</button></div></div>`);
  const tr = el.querySelector(".cv-deck-track"), dots = [...el.querySelectorAll(".cv-dotsrow i")], cnt = el.querySelector("[data-cnt]");
  const idx = () => Math.round(tr.scrollLeft / tr.clientWidth);
  tr.addEventListener("scroll", () => { const i = idx(); dots.forEach((d, k) => d.classList.toggle("on", k === i)); cnt.textContent = `${i + 1} de ${cs.length}`; }, { passive: true });
  el.addEventListener("click", ev => { const b = ev.target.closest("[data-d]"); if (b) tr.scrollTo({ left: (idx() + +b.dataset.d) * tr.clientWidth, behavior: reduce() ? "auto" : "smooth" }); });
}

/* ---------------- Lectura de PDF con pdf.js (en el navegador) ---------------- */
let pdfjs = null;
async function cargarPdf() {
  if (pdfjs) return pdfjs;
  pdfjs = await import(new URL(PDF_SRC, document.baseURI).href);
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(PDF_WORKER, document.baseURI).href;
  return pdfjs;
}
// Para las pruebas: leer un PDF igual que en la revisión
window.CV_LEER_PDF = file => leerPdf(file);
async function leerPdf(file) {
  const lib = await cargarPdf();
  const doc = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false }).promise;
  const paginas = []; let imagenes = false;
  const IMG = [lib.OPS.paintImageXObject, lib.OPS.paintInlineImageXObject, lib.OPS.paintImageMaskXObject].filter(x => x !== undefined);
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p), vp = page.getViewport({ scale: 1 });
    const tc = await page.getTextContent();
    paginas.push({ ancho: vp.width, items: tc.items.filter(it => it.str && it.str.trim()).map(it => ({ x: it.transform[4], y: it.transform[5], w: it.width || 0, s: it.str })) });
    try { const ops = await page.getOperatorList(); if (ops.fnArray.some(fn => IMG.includes(fn))) imagenes = true; } catch (_) {}
  }
  // El orden de lectura (columnas, títulos al costado) se resuelve en reglas-revision.js para poder probarlo sin navegador
  const { lineas, columnas } = R.lineasPdf(paginas);
  return { texto: lineas.join("\n"), lineas, paginas: doc.numPages, imagenes, columnas, _items: paginas };
}

/* ---------------- Lectura de Word (.docx) en el navegador ----------------
   Un .docx es un ZIP: se busca word/document.xml, se descomprime con DecompressionStream
   (incluido en los navegadores actuales) y se lee el texto de cada párrafo. */
async function unzipArchivo(buf, nombre) {
  const dv = new DataView(buf), u8 = new Uint8Array(buf);
  let eocd = -1;
  for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 66000); i--) if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error("zip");
  const total = dv.getUint16(eocd + 10, true); let off = dv.getUint32(eocd + 16, true);
  for (let k = 0; k < total; k++) {
    const metodo = dv.getUint16(off + 10, true), tam = dv.getUint32(off + 20, true), ln = dv.getUint16(off + 28, true), le = dv.getUint16(off + 30, true), lc = dv.getUint16(off + 32, true), loc = dv.getUint32(off + 42, true);
    const name = new TextDecoder().decode(u8.subarray(off + 46, off + 46 + ln));
    if (name === nombre) {
      const ini = loc + 30 + dv.getUint16(loc + 26, true) + dv.getUint16(loc + 28, true), datos = u8.subarray(ini, ini + tam);
      if (metodo === 0) return new TextDecoder().decode(datos);
      const st = new Blob([datos]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
      return await new Response(st).text();
    }
    off += 46 + ln + le + lc;
  }
  return null;
}
async function leerDocx(file) {
  const buf = await file.arrayBuffer();
  const xml = await unzipArchivo(buf, "word/document.xml"); if (!xml) throw new Error("docx");
  const app = await unzipArchivo(buf, "docProps/app.xml").catch(() => null);
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  const W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  const lineas = [];
  for (const p of doc.getElementsByTagNameNS(W, "p")) {
    if (p.closest && p.closest("Fallback")) continue;   // cuadros de texto duplicados
    let t = "";
    p.querySelectorAll("*").forEach(n => { if (n.namespaceURI !== W) return; if (n.localName === "t") t += n.textContent; else if (n.localName === "tab") t += " "; else if (n.localName === "br") t += "\n"; });
    const vin = p.getElementsByTagNameNS(W, "numPr").length ? "• " : "";
    t.split("\n").map(x => x.replace(/\s+/g, " ").trim()).filter(Boolean).forEach((x, i) => lineas.push((i ? "" : vin) + x));
  }
  const cols = [...doc.getElementsByTagNameNS(W, "cols")].some(c => +(c.getAttributeNS(W, "num") || c.getAttribute("w:num") || 1) > 1);
  const tablas = doc.getElementsByTagNameNS(W, "tbl").length > 0;
  const imagenes = /<w:drawing|<w:pict|<v:imagedata/.test(xml);
  const pagApp = app && +((app.match(/<Pages>(\d+)<\/Pages>/) || [])[1] || 0);
  const palabras = lineas.join(" ").split(/\s+/).length;
  return { word: true, texto: lineas.join("\n"), lineas, paginas: pagApp || Math.max(1, Math.ceil(palabras / 450)), imagenes, columnas: cols || tablas };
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
    bot("No pude generar el archivo en este momento 😕 Revisa tu conexión y vuelve a intentarlo.", "", "piensa");
    if (btn) { btn.disabled = false; btn.innerHTML = `${ICON.dl}Descargar mi CV (.docx)`; }
    return false;
  }
}

/* ======================================================
   PASOS
   ====================================================== */
const STEPS = {};
// Tras los requisitos va el perfil; si el CV aún no pasó por Experiencia (sesión guardada con el orden anterior, que preguntaba requisitos primero), va a Experiencia
const pasoPorExp = () => (S.hist || []).some(h => /^(b3_|f_exp|b4_|bl_|b5_|f_extras)/.test(h)) || S.cv.experiencias.some(x => x.puesto) || S.cv.sinExp;
const trasReqs = () => S.terminado ? "b8_preview" : pasoPorExp() ? "b7_perfil" : "b3_intro";
/* Requisitos al final: Carlos revisa lo que el estudiante ya escribió y marca solo lo que su CV demuestra (con las mismas equivalencias del match);
   solo pregunta lo que falta. Las condiciones (horario, licencia…) siempre se preguntan. */
const reqPendiente = r => S.req[r] === undefined;
const sigDesde = i => { const rs = reqsDe(vac()); for (let j = i; j < rs.length; j++) if (reqPendiente(rs[j].r)) return "req:" + j; return trasReqs(); };
/* Revisa el CV contra la vacante. Se llama al llegar a los requisitos y cada vez que se muestra la vista previa, para que lo detectado
   siga al CV si se edita: si ya no lo demuestra, se retira (y se vuelve a preguntar); si ahora sí, se marca, aunque antes dijera «no» o «un poco». */
function autoReqs() {
  const v = vac(), rs = reqsDe(v); if (!rs.length) return [];
  S.reqAuto ||= {};
  const texto = DX.textoPlano(S.cv, v), m = { blandas: S.cv.blandas || [] }, hechos = [];
  for (const { r } of rs) {
    const k = R.tipoReq(r); if (k === "condicion") continue;
    // Si pide un nivel («Excel intermedio», «avanzado») que el CV no menciona, se pregunta en vez de suponerlo
    const nivel = !R.idiomaReq(r) && (R.norm(r).match(/\b(basico|intermedio|avanzado|experto|solido)/) || [])[1];
    // El nivel debe estar junto a la herramienta («Excel intermedio»), no en otro renglón («Inglés intermedio»)
    const tx = R.norm(texto), hs = R.herramientasEn(r).map(h => R.norm(h).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const conNivel = !nivel || (hs.length ? hs.some(h => new RegExp(`${h}[^\\n]{0,25}${nivel}|${nivel}[^\\n]{0,15}${h}`).test(tx)) : tx.split("\n").some(l => l.includes(nivel) && !R.idiomaReq(l)));
    const c = R.cubreReq(texto, r, m), demuestra = c !== null && c >= 1 && conNivel;
    // Formación de la carrera correcta pero a nivel TSU cuando piden licenciatura o ingeniería: cuenta a medias y no se pregunta
    // …o la carrera correcta pero todavía en curso cuando la piden terminada (estudiante de licenciatura): también a medias, sin preguntar
    const enCurso = S.cv.nivel !== "TSU" && R.supEnCurso(texto);
    if (k === "formacion" && c === .5 && (S.cv.nivel === "TSU" || enCurso) && (reqPendiente(r) || S.reqMedio?.[r])) { S.req[r] = "poco"; (S.reqMedio ||= {})[r] = enCurso ? "curso" : "tsu"; delete S.reqAuto[r]; continue; }
    if (S.reqAuto[r] && !demuestra) { delete S.req[r]; delete S.reqAuto[r]; continue; }
    if (demuestra && S.req[r] !== "si") { S.req[r] = "si"; S.reqAuto[r] = true; }
    if (S.reqAuto[r]) hechos.push(r);
  }
  return hechos;
}
/* ---------- Vacantes «de entrada» (comida rápida, cafetería, tienda, medio tiempo): casi no piden requisitos ----------
   Se marcan en el panel (campo deEntrada, no visible en la página). Carlos pregunta la disponibilidad, valora la experiencia
   informal y muestra «Lo que valoran en estos puestos» (sin porcentaje: no son requisitos de la empresa). */
const deEntrada = () => !!(vac() && vac().deEntrada);
/* La vacante es para egresados (sin «estudiantes») y quien arma el CV todavía estudia */
const soloEgresados = () => { const v = vac(), d = R.norm((v && v.dirigida) || ""); return /egresad/.test(d) && !/estudiante|pasante/.test(d) && /^(estudiante|en estad)/i.test(S.cv.situacion || ""); };
/* Puesto afín a la carrera (js/puestos-afines.js): solo si la vacante no pide carrera y el programa del estudiante es de esa familia.
   Si no coincide no se dice nada: la vacante sigue abierta a cualquiera. */
function afinMsg() {
  const v = vac(), PA = window.PUESTOS_AFINES, prog = programaCV() + " " + (S.cv.carrera || "");
  if (!v || !PA || !prog.trim() || reqsDe(v).some(x => R.tipoReq(x.r || x) === "formacion")) return "";
  const f = PA.afinDePuesto(v.puesto); if (!PA.esDeSuCarrera(f, prog) || !vez("afin:" + v.id)) return "";
  return `🎓 Este flyer no pide una carrera en particular, pero <b>${e(v.puesto)}</b> es un puesto afín a tu carrera: ${e(f.carreras)}. ¡Tienes buen perfil para postularte!`;
}
const BLANDAS_ENTRADA = ["Servicio al cliente", "Trabajo en equipo", "Tolerancia a la presión", "Adaptabilidad"];
const DISPONIBILIDAD = ["Mañanas", "Tardes", "Noches", "Fines de semana", "Turnos rotativos", "Tiempo completo en vacaciones", "Tiempo completo"];
const dispoTxt = () => { const d = S.cv.disponibilidad || []; return d.length ? `Disponibilidad: ${lista(d.map((x, i) => i ? x.toLowerCase() : x))}.` : ""; };
// Una sola línea al final del perfil; si cambia la disponibilidad, se reemplaza (también en un perfil editado a mano)
const ponDispo = p => { const sin = (p || "").replace(/\s*Disponibilidad:[^.]*\./g, "").trim(), d = dispoTxt(); return d ? `${sin} ${d}`.trim() : sin; };
const VALORAN = [
  { t: "Actitud de servicio y trato con clientes", rx: /\b(client|servicio|atend|atenci|huesped|comensal|vend)/, b: "Servicio al cliente", tip: "cuenta una vez que atendiste a alguien: en el negocio familiar, una venta, un evento de la escuela." },
  { t: "Responsabilidad y puntualidad", rx: /\b(puntual|responsab|asistencia|cumpli)/, tip: "una actividad donde llegabas a tiempo o te encargabas de algo (abrir el negocio, cuidar la caja, entregar a tiempo)." },
  { t: "Trabajo en equipo", rx: /\b(equipo|companer|coordin)/, b: "Trabajo en equipo", tip: "un ejemplo con compañeros: un proyecto, un torneo, un evento." },
  { t: "Trabajar bajo presión y aprender rápido", rx: /\b(presion|temporada alta|hora pico|rapid|aprend|adapt)/, b: ["Tolerancia a la presión", "Adaptabilidad"], tip: "un momento con mucha gente o poco tiempo, o algo que aprendiste en pocos días." },
  { t: "Disponibilidad de horario", dispo: true, tip: "elige tus horarios en «✍️ Perfil → Disponibilidad de horario»." }
];
function valoranHTML(v) {
  const tx = R.norm(DX.textoPlano(S.cv, v)), bl = (S.cv.blandas || []).filter(b => b.ej).map(b => b.h);
  const items = VALORAN.map(x => ({ ...x, ok: x.dispo ? !!(S.cv.disponibilidad || []).length : [].concat(x.b || []).some(b => bl.includes(b)) || x.rx.test(tx) }));
  return `<b>🍔 Lo que valoran en estos puestos</b><p class="muted" style="font-size:.84rem;margin:2px 0 6px">No son requisitos de ${e(v.empresa.replace(/\s*\(.*?\)/g, ""))}: es lo que suelen mirar los reclutadores en puestos de entrada.</p>
    <ul style="margin:0;padding:0;list-style:none;display:grid;gap:4px">${items.map(x => `<li>${x.ok ? "✅" : "⏳"} ${e(x.t)}${x.ok ? "" : `<br><span class="muted" style="font-size:.84rem">Agrégalo: ${e(x.tip)}</span>`}</li>`).join("")}</ul>`;
}
const sigReq = () => { if (!reqsDe(vac()).length) return trasReqs(); autoReqs(); return "req_auto"; };
const exp = i => (S.cv.experiencias[i] ||= { puesto: "", empresa: "", ciudad: "", ini: null, fin: null, actual: false, acts: [], tools: [] });
const proy = i => (S.cv.proyectos[i] ||= { nombre: "", desc: "", logro: "" });

/* Paso de texto simple. limpiar: normaliza la escritura; aviso: advertencia que se puede pasar con un segundo clic */
function pasoTexto(bloque, { msg, label, get, set, ph, sig, ayuda, opcional, validar, aviso, limpiar, ejemplo, type, mood, revisaAcentos, crece }) {
  return { bloque, run(i) {
    bot(typeof msg === "function" ? msg(i) : msg, "", mood || "");
    const phi = typeof ph === "function" ? ph(i) : ph;
    formulario(campo(label, crece ? inCrece("v", get(i), { ph: phi }) : inTxt("v", get(i), { ph: phi, type }), ayuda), { ejemplo, onSig(f) {
      let v = f.elements.v.value.trim();
      if (!v && !opcional) return err(f, "Escribe tu respuesta para continuar.");
      if (v && limpiar) v = limpiar(v);
      const m = validar && v ? validar(v) : ""; if (m) return err(f, m);
      if (v && revisaAcentos && pedirAcentos(f, f.elements.v)) return;
      const a = aviso && v ? aviso(v, i) : ""; if (a && avisoUnaVez(f, "a", v, a)) return;
      set(v, i); if (v) S.eco = v; go(typeof sig === "function" ? sig(i, v) : sig);
    } });
  } };
}

/* ---- Inicio y menú ---- */
STEPS.inicio = { bloque: "", run() {
  const v = vac();
  bloque(`<div class="cv-hero">${avatar("saluda", "hero")}<h3>¡Hola! Soy Carlos Veraza</h3><p>Pero mis amigos me dicen <b>CV</b> 😉 Soy el asistente de CV de Gestión Empresarial de la UT Cancún.</p>
    <div class="cv-feat"><span>✍️ Crea tu CV</span><span>🔍 Revisa tu CV</span><span>🎯 Postúlate</span></div></div>`);
  bot(v ? `Veo que te interesa la vacante de <b>${e(v.puesto)}</b> en <b>${e(v.empresa)}</b>. ¡Vamos a preparar tu CV para ella! ¿Cómo te llamas?` : "Te voy a ayudar a tener un CV que te abra puertas. Para empezar, ¿cómo te llamas?");
  formulario(campo("Tu nombre", inTxt("v", S.nombre, { ph: "Escribe tu nombre", ac: "given-name" })), { onSig(f) {
    const n = R.titulo(f.elements.v.value.trim()); if (!n) return err(f, "Escribe tu nombre para empezar.");
    S.nombre = n.split(/\s+/)[0].replace(/^./, c => c.toUpperCase()); S.eco = n;
    if (n.split(/\s+/).length > 1 && !S.cv.nombreCompleto) S.cv.nombreCompleto = n;
    go(v ? "vac_elige" : "menu");
  } });
} };
STEPS.menu = { bloque: "", run() {
  bot(`¡Mucho gusto, ${nom()}! 🙌 ¿Qué hacemos hoy?`, "", "saluda");
  const n = vacantes().length, ret = S.retomar && STEPS[base(S.retomar)] ? S.retomar : "";
  // Un solo grupo: con «Seguir donde me quedé», «Revisar» ocupa el espacio de al lado en computadora
  const crear = ["Crear mi CV desde cero", "crear", "Te guío paso a paso y lo descargas en Word.", "✍️"];
  const revisar = ["Revisar el CV que ya tengo", "revisar", "Sube tu PDF o Word y te digo qué mejorar.", "🔍"];
  const vacante = ["Preparar mi CV para una vacante", "vacante", n ? `${n} ${n === 1 ? "vacante abierta" : "vacantes abiertas"} en la Bolsa de Trabajo.` : "Ajusta tu CV a lo que pide la empresa.", "🎯"];
  const ver = ["Ver y editar mi CV", "ver", "Tu CV está guardado: revísalo, edítalo o descárgalo.", "📄"];
  const hay = cvGuardado();
  if (hay) { crear[0] = "Crear un CV nuevo"; crear[2] = "Empieza otro desde cero; te pregunto antes de reemplazar el guardado."; }
  const ops = ret ? [["Seguir donde me quedé", "seguir", `Íbamos en ${STEPS[base(ret)].bloque}; tu avance está guardado.`, "↩️"], ...(hay ? [ver] : []), revisar, crear, vacante] : hay ? [ver, revisar, crear, vacante] : [crear, revisar, vacante];
  const g = botones(ops, (o, t) => {
    if (o === "seguir") { S.retomar = ""; S.eco = "Seguir donde me quedé"; return go(ret); }
    S.eco = t; S.final = false;
    S.retomar = "";
    if (o === "ver") { S.modo = "crear"; S.editando = ""; go("b8_preview"); }
    if (o === "crear") { if (hay) { S.vacId = ""; return go("crear_conf"); } cvLimpio(); S.modo = "crear"; S.vacId = ""; go("f_datos"); }
    if (o === "revisar") { S.modo = "revisar"; S.vacId = ""; go("rev_sit"); }
    if (o === "vacante") { S.modo = "vacante"; go("vac_lista"); }
  }, { col: true });
  if (ret) g.classList.add("con-seguir");   // en celular (una columna) «Revisar» vuelve a quedar después de «Crear»
  // En una computadora compartida: si quien abre no es la persona guardada, empieza de cero
  ctl.appendChild(navegacion({ extra: S.nombre ? `<button class="cv-link" type="button" data-otro>No soy ${nom()}</button>` : "" }));
  const no = ctl.querySelector("[data-otro]"); if (no) no.addEventListener("click", () => reiniciar(false));
} };
/* Hay un CV terminado guardado en este dispositivo */
const cvGuardado = () => !!(S.terminado && S.cv && S.cv.nombreCompleto);
/* Antes de empezar de cero con un CV guardado: confirmar, para no perderlo sin querer */
STEPS.crear_conf = { bloque: "", run() {
  const v = vac();
  bot(`Ya tienes un CV guardado aquí, ${nom()} 📄 Si empiezas uno nuevo desde cero, <b>se reemplaza</b> (el archivo que ya descargaste no se borra).${v ? ` También puedo adaptar el que ya tienes a la vacante de <b>${e(v.puesto)}</b>.` : ""}`, "", "piensa");
  botones([...(v ? [["Adaptar mi CV guardado a esta vacante", "adaptar", "", "🎯"]] : [["Ver y editar mi CV guardado", "ver", "", "📄"]]), ["Sí, empezar uno nuevo desde cero", "nuevo", "", "✍️"]].map(x => [x[3] + " " + x[0], x[1]]), (o, t) => {
    S.eco = t.replace(/^\S+\s/, "");
    if (o === "ver") { S.modo = "crear"; S.editando = ""; return go("b8_preview"); }
    if (o === "adaptar") { S.modo = "otra"; elegirVacante(v); return go(reqsDe(v).length ? "vac_resumen" : "b8_preview"); }
    const vid = S.vacId; cvLimpio(); S.modo = "crear";
    if (v) { S.vacId = vid; elegirVacante(v); return go(reqsDe(v).length ? "vac_resumen" : "f_datos"); }
    S.vacId = ""; go("f_datos");
  }, { col: true });
  ctl.appendChild(navegacion());
} };
STEPS.reanudar = { bloque: "", run() {
  if (S.terminado) {
    bot(`¡Qué bueno verte de nuevo, ${nom()}! 👋 ¿Ya tienes tu CV en PDF o Word? ¡Súbelo para la revisión final!`, "", "saluda");
    botones([["Subir mi CV para la revisión final", "pdf", "", "🔍"], ["Ver y editar mi CV", "ver", "", "📄"], ["Descargar de nuevo mi CV", "dl", "", "⬇️"], ["Empezar de nuevo", "nuevo", "", "🔄"], [`No soy ${nom()}: empezar un CV nuevo`, "otro", "", "👤"]].map(x => [x[0], x[1], "", x[3]]), o => {
      if (o === "pdf") { S.final = true; S.hist = []; go("rev_pdf"); }
      if (o === "dl") { S.hist = []; go("cierre"); }
      if (o === "ver") { S.hist = []; S.modo = S.modo || "crear"; go("b8_preview"); }
      if (o === "nuevo") { S.hist = []; go("crear_conf"); }
      if (o === "otro") reiniciar(false);
    }, { col: true });
  } else {
    const bl = (STEPS[base(S.resume)] || {}).bloque;
    bot(`¡Qué bueno verte de nuevo, ${nom()}! 👋 Guardé tu avance${bl ? ` (íbamos en <b>${e(bl)}</b>)` : ""}. ¿Seguimos donde nos quedamos o empezamos de nuevo?`, "", "saluda");
    botones([["Seguir donde nos quedamos", "seguir"], ["Empezar de nuevo", "nuevo"], [`No soy ${nom()}`, "otro"]], o => {
      if (o === "seguir") { const s = S.resume || "menu"; S.resume = ""; S.step = s; guardar(); pintar(); }
      else reiniciar(o !== "otro");
    });
  }
} };
/* «Crear desde cero» siempre empieza con un CV vacío: nada de la sesión anterior (CV, requisitos, pistas ni la marca de «terminado») */
function cvLimpio() { S.cv = nuevoCV(); S.req = {}; S.donde = {}; S.reqAuto = {}; S.terminado = false; S.res = null; S.final = false; S.editando = ""; S.lessons = {}; }
function reiniciar(conservarNombre) {
  const n = conservarNombre ? S.nombre : "";
  S = nuevo(); S.nombre = n; guardar();
  S.step = n ? "menu" : "inicio"; pintar();
}

/* ---- Modo vacante ---- */
STEPS.vac_lista = { bloque: "", run() {
  bot(S.terminado && S.modo === "otra" ? `¿Para qué vacante preparamos tu CV ahora, ${nom()}?` : "¡Va! 🎯 Elige la vacante que te interesa:");
  if (!tarjetasVacantes(v => { S.vacId = idDe(v); S.eco = v.puesto; if (S.modo === "otra") { elegirVacante(v); go(reqsDe(v).length ? "vac_resumen" : "b8_preview"); } else go("vac_elige"); })) {
    bot("Por ahora no hay vacantes activas. ¡Pero podemos dejar tu CV listo para cuando lleguen!", "", "piensa");
    botones([["Crear mi CV desde cero", "c"]], () => { S.modo = "crear"; go("f_datos"); });
  }
  ctl.appendChild(navegacion());
} };
STEPS.vac_elige = { bloque: "", run() {
  const v = vac(); if (!v) return go("menu");
  if (!S.hist.length || base(S.hist[S.hist.length - 1]) !== "inicio")
    bot(`¡Hola${S.nombre ? ", " + nom() : ""}! 👋 Veo que te interesa la vacante de <b>${e(v.puesto)}</b> en <b>${e(v.empresa)}</b>.`);
  bot("¿Empezamos tu CV desde cero o revisamos el que ya tienes?");
  const hay = cvGuardado();
  botones([...(hay ? [["Usar el CV que hice con Carlos", "adaptar", "Lo ajusto a lo que pide esta vacante.", "🎯"]] : []), ["Empezar desde cero", "crear", "Lo armamos juntos, enfocado en esta vacante.", "✍️"], ["Revisar el que ya tengo", "revisar", "Sube tu PDF o Word y lo comparo con lo que pide la vacante.", "🔍"]], (o, t) => {
    S.eco = t; S.final = false;
    if (o === "adaptar") { S.modo = "otra"; elegirVacante(v); return go(reqsDe(v).length ? "vac_resumen" : "b8_preview"); }
    if (o === "crear" && hay) return go("crear_conf");
    if (o === "crear") { cvLimpio(); S.modo = "crear"; elegirVacante(v); go(reqsDe(v).length ? "vac_resumen" : "f_datos"); }
    else { S.modo = "revisar"; go("rev_sit"); }
  }, { col: true });
  ctl.appendChild(navegacion());
} };
STEPS.vac_resumen = { bloque: "", run() {
  const v = vac(), ob = (v.obligatorios || []).map(R.limpiaReq), de = (v.deseables || []).map(R.limpiaReq);
  { const m = afinMsg(); if (m) bot(m, "", "guino"); }
  if (v.deEntrada && !reqsDe(v).length) {
    bot("📋 Esta vacante es <b>de entrada</b>: casi no pide requisitos. Aquí cuentan tu actitud, tu disponibilidad de horario y lo que ya has hecho, aunque sea informal (negocio familiar, ventas, eventos de la escuela).");
    bot("Te ayudo a que tu CV lo demuestre. ¡Empecemos! 🚀");
    return formulario("", { onSig() { go(S.modo === "otra" ? (deEntrada() ? "f_dispo" : sigReq()) : "f_datos"); } });
  }
  bot(`📋 Esto pide la vacante:<ul>${ob.map(r => `<li><b>${e(r)}</b></li>`).join("")}${de.map(r => `<li>${e(r)} <span class="muted">(deseable)</span></li>`).join("")}</ul>`);
  bot(S.modo === "otra" ? "Reviso tu CV contra cada requisito: lo que ya demuestras lo marco solo y solo te pregunto lo que falte." : "Más adelante reviso tu CV contra cada uno: lo que ya demuestres lo marco solo y solo te pregunto lo que falte, con total honestidad: lo que no tengas no se pone en tu CV. ¡Empecemos! 🚀");
  formulario("", { onSig() { go(S.modo === "otra" ? (deEntrada() ? "f_dispo" : sigReq()) : "f_datos"); } });
} };

/* ---- Bloque 1 · Sobre ti ---- */
const APELLIDOS = ["ruiz", "cruz", "castillo", "ramos", "reyes", "flores", "torres", "rivera", "morales", "ortiz", "vargas", "castro", "romero", "mendoza", "silva", "rojas", "medina", "aguilar", "herrera", "moreno",
  "delgado", "salazar", "campos", "guerrero", "ortega", "navarro", "rios", "juarez", "vega", "leon", "cortes", "santos", "mejia", "acosta", "contreras", "soto", "luna", "estrada", "cabrera", "pacheco", "solis",
  "can", "chan", "pech", "pool", "uc", "ku", "may", "canul", "euan", "tun", "cauich", "dzib", "chi", "cen", "poot", "balam", "cocom", "kantun", "cetina", "novelo", "pat", "chuc", "yam", "noh", "ek"];
const pareceApellido = w => /ez$/i.test(w) || APELLIDOS.includes(R.norm(w));
STEPS.b1_nombre = pasoTexto("Sobre ti", { msg: "¿Cuál es tu nombre completo, tal como quieres que aparezca en tu CV?", label: "Nombre completo",
  get: () => S.cv.nombreCompleto || S.nombre, set: v => { S.cv.nombreCompleto = v; S.nombre = v.split(/\s+/)[0]; }, ph: "Nombre(s) y apellidos", sig: "b1_sit", limpiar: v => R.nombrePropio(v),
  validar: v => /\d|@|[#$%&*_=+<>\/\\]/.test(v) ? "Escribe solo tu nombre y apellidos, sin números ni símbolos." : (v.length > 70 ? "Tu nombre es muy largo; revisa que no tenga texto de más." : (v.split(/\s+/).some(w => w.length === 1 && !/^[yeYE]$/.test(w)) && v.split(/\s+/).length < 3 ? "Escribe tus apellidos completos, sin iniciales." : "")),
  aviso: v => v.split(/\s+/).length < 2 ? "¿Agregas tus apellidos? Así te identifican las empresas. Si prefieres dejarlo así, toca «Continuar» otra vez."
    : v.split(/\s+/).length === 2 && !pareceApellido(v.split(/\s+/)[1]) ? `¿«${v.split(/\s+/)[1]}» es tu apellido? Si escribiste dos nombres, agrega también tus apellidos. Si está bien, toca «Continuar» otra vez.` : "" });
STEPS.b1_sit = { bloque: "Sobre ti", run() {
  bot("¿En qué situación estás ahora?");
  const IC = { "Estudiante": "📚", "En estadía": "🏢", "Egresado(a) reciente": "🎓", "Con experiencia laboral": "💼" };
  botones(CFG.situaciones.map(s => [`${IC[s] || ""} ${s}`.trim(), s]), s => { S.cv.situacion = s; S.eco = s; go(vac() ? "f_edu" : "b1_obj"); });
  ctl.appendChild(navegacion());
} };
STEPS.b1_obj = { bloque: "Sobre ti", run() {
  const vs = vacantes(), v = vac();
  bot("¿Qué puesto o área te gustaría?");
  if (vs.length) bot(`💡 Hay <b>${vs.length} ${vs.length === 1 ? "vacante abierta" : "vacantes abiertas"}</b> en la Bolsa de Trabajo. Si una te interesa, tócala y preparo tu CV para ella. Si no, escribe el puesto que buscas.`, "", "guino");
  if (vs.length) {
    const h = document.createElement("p"); h.className = "cv-sub"; h.textContent = "Vacantes abiertas ahora"; ctl.appendChild(h);
    tarjetasVacantes(x => { const ty = ctl.querySelector("input[name=v]"); if (ty && ty.value.trim() && sinGenero(ty.value) === sinGenero(x.puesto)) S.cv.genero = generoDe(ty.value) || S.cv.genero; elegirVacante(x); S.eco = `${x.puesto} · ${x.empresa}`;
      S.flash = `¡Excelente elección! 🎯 Después de tu educación te preguntaré por los requisitos de <b>${e(x.empresa)}</b> para que tu CV encaje con la vacante.`; go("f_edu"); }, { mini: true });
  }
  formulario(campo(vs.length ? "O escribe el puesto o área que buscas" : "Puesto o área", inTxt("v", v ? "" : S.cv.objetivo, { ph: "Ejemplo: Auxiliar de Recursos Humanos" })), { onSig(f) {
    const t = f.elements.v.value.trim();
    if (t && pedirAcentos(f, f.elements.v)) return;
    if (!t && v) { S.eco = v.puesto; return go("f_edu"); }
    if (!t) return err(f, vs.length ? "Toca una vacante o escribe el puesto que buscas." : "Escribe el puesto o área que te gustaría.");
    const g = generoDe(t); if (g) S.cv.genero = g;
    const igual = !v && vs.find(x => sinGenero(x.puesto) === sinGenero(t) || (R.words(t).length <= 3 && sinGenero(x.puesto).split(" ").includes(sinGenero(t))));
    if (igual && avisoUnaVez(f, "vac", t, `¡Hay una vacante abierta de ${puestoVac(igual)} en ${igual.empresa}! 🎯 Tócala arriba y preparo tu CV para ella. Si prefieres seguir sin vacante, toca «Continuar» otra vez.`)) return;
    const plantilla = R.GENERICAS.slice(9).find(g => R.norm(t).includes(R.norm(g)));
    if (plantilla) return err(f, `«${plantilla}» suena a plantilla y no le dice a la empresa qué buscas. Aquí escribe solo el puesto o el área, por ejemplo: «Recepcionista», «Auxiliar contable» o «Ventas».`);
    if (R.objetivoVago(t)) return err(f, "Te entiendo, a veces aún no lo tenemos claro 🙂 Pero «" + t + "» no le dice nada a una empresa. Escribe un puesto o un área concreta, por ejemplo: «Auxiliar de mercadotecnia», «Ventas» o «Recepción de hotel».");
    if (v && R.norm(t) !== R.norm(v.puesto)) { S.vacId = ""; S.req = {}; S.donde = {}; S.reqAuto = {}; }
    S.cv.objetivo = t.charAt(0).toUpperCase() + t.slice(1); S.eco = S.cv.objetivo; go("f_edu");
  } });
} };


/* ======================= FICHAS =======================
   Los datos cortos se llenan juntos en una sola pantalla. Cada campo pasa por las mismas revisiones que antes
   (nombre, ciudad, teléfono, correo, fechas, acentos, tono…); el error se marca en el campo que hay que corregir.
   Los pasos sueltos de antes siguen existiendo para editar un solo dato desde la vista previa. */
const chips = (name, ops, val) => `<div class="cv-chips" role="radiogroup">${ops.map(([v, t]) => `<label class="cv-chip"><input type="radio" name="${name}" value="${e(v)}" ${v === val ? "checked" : ""}><span>${t}</span></label>`).join("")}</div>`;
/* Marca el campo con error, lo enfoca y muestra el mensaje */
function mal(f, name, msg) {
  f.querySelectorAll(".cv-bad").forEach(x => x.classList.remove("cv-bad"));
  const el = name && (f.elements[name] instanceof RadioNodeList ? f.elements[name][0] : f.elements[name]);
  const box = el && (el.closest(".cv-field") || el.closest(".cv-chips"));
  if (box) { box.classList.add("cv-bad"); (box.parentElement.closest(".cv-row2") || box).insertAdjacentElement("afterend", f.querySelector("[data-err]")); }   // el mensaje aparece justo debajo del campo
  err(f, msg);
  if (el && el.focus && el.type !== "radio") el.focus({ preventScroll: true });
  if (box) box.scrollIntoView({ block: "center", behavior: reduce() ? "auto" : "smooth" });
  animo("piensa"); return true;
}
const avisoCampo = (f, name, clave, valor, msg) => { if (f.dataset["ok" + clave] === String(valor)) return false; f.dataset["ok" + clave] = String(valor); return mal(f, name, msg); };
const ANIMO_FICHA = ["¡Listo! ✅", "¡Perfecto! ✨", "¡Excelente! 🙌", "¡Muy bien! 💪"];
const listo = txt => { S.flash = `${ANIMO_FICHA[(S.cheer = (S.cheer || 0) + 1) % ANIMO_FICHA.length]} ${txt}`; S.flashMood = "fiesta"; };
const validaNombre = v => /\d|@|[#$%&*_=+<>\/\\]/.test(v) ? "Escribe solo tu nombre y apellidos, sin números ni símbolos." : (v.length > 70 ? "Tu nombre es muy largo; revisa que no tenga texto de más." : (v.split(/\s+/).some(w => w.length === 1 && !/^[yeYE]$/.test(w)) && v.split(/\s+/).length < 3 ? "Escribe tus apellidos completos, sin iniciales." : ""));
const avisoNombre = v => v.split(/\s+/).length < 2 ? "¿Agregas tus apellidos? Así te identifican las empresas. Si prefieres dejarlo así, toca «Continuar» otra vez."
  : v.split(/\s+/).length === 2 && !pareceApellido(v.split(/\s+/)[1]) ? `¿«${v.split(/\s+/)[1]}» es tu apellido? Si escribiste dos nombres, agrega también tus apellidos. Si está bien, toca «Continuar» otra vez.` : "";
const telLimpio = v => { const d = v.replace(/\D/g, "").replace(/^52(?=\d{10}$)/, "").replace(/^521(?=\d{10}$)/, ""); return d.length === 10 ? d.replace(/(\d{3})(\d{3})(\d{4})/, "$1 $2 $3") : v; };
/* Revisión en vivo de ciudad (dirección completa) y correo (errores de dedo y correo poco profesional) */
function vivoCiudad(f, name) {
  const el = f.elements[name], box = document.createElement("div"); el.insertAdjacentElement("afterend", box);
  const chk = () => { box.innerHTML = R.pareceDireccion(el.value) ? `<div class="cv-alert">Parece una dirección completa. Basta con tu ciudad y estado.${porQue("direccion")}</div>` : ""; };
  el.addEventListener("input", chk); chk();
}
function vivoCorreo(f, name, box) {
  const el = f.elements[name];
  const chk = () => { const v = el.value, sug = v.includes("@") && R.correoSugerido(v);
    box.innerHTML = (sug ? `<div class="cv-alert">¿Quisiste decir <b>${e(sug)}</b>? <button type="button" class="cv-fix" data-sug="${e(sug)}">Usar este correo</button></div>` : "") +
      (v.includes("@") && R.correoPocoProfesional(v) ? `<div class="cv-alert">Tip: un correo con tu nombre se ve más profesional.${porQue("correo")}</div>` : ""); };
  box.addEventListener("click", ev => { const b = ev.target.closest("[data-sug]"); if (b) { el.value = b.dataset.sug; chk(); el.focus(); } });
  el.addEventListener("input", chk); chk();
}
/* Revisa un correo; devuelve el mensaje de error, o "" si está bien. «aviso» se usa para el correo poco profesional */
function revisaCorreo(f, name) {
  const v = f.elements[name].value.trim().toLowerCase();
  if (!R.EMAIL_RX.test(v) || v.match(R.EMAIL_RX)[0] !== v) return mal(f, name, "Revisa tu correo: debe verse como nombre@dominio.com");
  const sug = R.correoSugerido(v); if (sug) return mal(f, name, `Parece que tu correo tiene un error: ¿es ${sug}? Toca «Usar este correo» o escríbelo de nuevo. Si está mal, las empresas no podrán responderte.`);
  if (/@(example|ejemplo|test|prueba)\./.test(v) || /^(correo|ejemplo|test|prueba|nombre|nombre\.apellido)@/.test(v)) return mal(f, name, "Parece un correo de ejemplo. Escribe tu correo real.");
  if (R.correoPocoProfesional(v)) { leccion("correo"); if (avisoCampo(f, name, "c", v, `Tu correo «${v}» puede hacer que un reclutador no te tome en serio. Te recomiendo crear uno gratis con tu nombre (por ejemplo, nombre.apellido@gmail.com). Si por ahora quieres usar este, toca «Continuar» otra vez; tu calificación quedará por debajo de 70 hasta que lo cambies.`)) return true; }
  return false;
}

/* ---- Ficha 1 · Tus datos (nombre, situación y contacto) ---- */
STEPS.f_datos = { bloque: "Sobre ti", run() {
  const c = S.cv, nuevo = !c.nombreCompleto;
  bot(nuevo ? `Primero tus datos básicos${S.nombre ? ", " + e(S.nombre) : ""} 👋 Llénalos aquí y yo reviso que todo quede bien.` : `Aquí están tus datos, ${nom()} 👋 Cambia lo que necesites.`);
  const IC = { "Estudiante": "📚", "En estadía": "🏢", "Egresado(a) reciente": "🎓", "Con experiencia laboral": "💼" };
  const f = formulario(
    campo("Nombre completo", inTxt("nombre", c.nombreCompleto || S.nombre, { ph: "Nombre(s) y apellidos", ac: "name" }), "Tal como quieres que aparezca en tu CV.") +
    `<div class="cv-field"><span>¿En qué situación estás ahora?</span>${chips("sit", CFG.situaciones.map(s => [s, `${IC[s] || ""} ${e(s)}`]), c.situacion)}</div>` +
    `<p class="cv-sub cv-ficha-sub">📱 ¿Cómo te contactan las empresas?</p>` +
    campo("Ciudad y estado", inTxt("ciudad", c.ciudad, { ph: "Cancún, Q. Roo", ac: "address-level2" }), "Solo ciudad y estado, sin tu dirección.") +
    `<div class="cv-row2 cv-row2m">${campo("Teléfono o WhatsApp", inTxt("tel", c.tel, { type: "tel", ph: "998 123 4567", ac: "tel" }))}${campo("Correo", inTxt("correo", c.correo, { type: "email", ph: "nombre.apellido@gmail.com", ac: "email" }))}</div><div data-corr></div>` +
    campo("LinkedIn o portafolio <small class='muted'>(opcional)</small>", inTxt("link", c.link, { type: "url", ph: "linkedin.com/in/tu-nombre" })), { onSig(f) {
    const E = f.elements;
    const nombre = R.nombrePropio(E.nombre.value.trim());
    if (!nombre) return mal(f, "nombre", "Escribe tu nombre completo.");
    const vn = validaNombre(nombre); if (vn) return mal(f, "nombre", vn);
    const an = avisoNombre(nombre); if (an && avisoCampo(f, "nombre", "n", nombre, an)) return;
    const sit = E.sit.value; if (!sit) return mal(f, "sit", "Elige tu situación actual.");
    const ce = R.ciudadEstado(E.ciudad.value), ciudad = ce.texto;
    if (!ciudad) return mal(f, "ciudad", "Escribe tu ciudad y estado.");
    if (R.pareceDireccion(ciudad)) { leccion("direccion"); return mal(f, "ciudad", "Quita la calle, el número y el código postal: basta con tu ciudad y estado."); }
    if (ce.falta && avisoCampo(f, "ciudad", "s", ciudad, `Agrega tu estado, por ejemplo: «${ciudad}, Yucatán». Si así está bien, toca «Continuar» otra vez.`)) return;
    const tel = telLimpio(E.tel.value.trim());
    if (tel.replace(/\D/g, "").length !== 10) return mal(f, "tel", "Escribe tu teléfono de 10 dígitos, sin lada internacional.");
    if (revisaCorreo(f, "correo")) return;
    let link = E.link.value.trim();
    if (link) { link = R.normalizarLink(link); if (!/^https:\/\/[^\s.]+\.\S+/.test(link)) return mal(f, "link", "Revisa el enlace; por ejemplo: linkedin.com/in/tu-nombre"); }
    Object.assign(c, { nombreCompleto: nombre, situacion: sit, ciudad, tel, correo: E.correo.value.trim().toLowerCase(), link });
    S.nombre = nombre.split(/\s+/)[0]; S.eco = `${nombre} · ${sit}`;
    listo(`Tus datos quedaron guardados, ${e(S.nombre)}.`);
    go(vac() ? "f_edu" : "b1_obj");
  } });
  vivoCiudad(f, "ciudad"); vivoCorreo(f, "correo", f.querySelector("[data-corr]"));
} };

/* ---- Ficha 2 · Tu educación (programa, etapa, TSU y egreso) ---- */
STEPS.f_edu = { bloque: "Educación", run() {
  const c = S.cv, est = /estudiante|estad/i.test(c.situacion);
  bot(c.carrera ? "Revisa tu formación 🎓 Cambia lo que necesites." : "Ahora tu formación 🎓 Elige tu programa de la UT Cancún, en qué etapa vas y tu fecha de egreso. Si hiciste el TSU, elige el programa de esa área.");
  const enLista = !!progDe(c.carrera), otra = c.carrera && !enLista;
  const f = formulario(campo("Programa", `<select name="sel"><option value="">Elige tu programa</option>${CFG.carreras.map(x => `<option ${x.nombre === c.carrera ? "selected" : ""}>${e(x.nombre)}</option>`).join("")}<option value="__otra" ${otra ? "selected" : ""}>Otra (no aparece en la lista)</option></select>`) +
    `<div data-otra ${otra ? "" : "hidden"}>${campo("Escribe el nombre de tu carrera", inTxt("otra", otra ? c.carrera : "", { ph: "Ejemplo: Mantenimiento Industrial" }), "Sin «Ingeniería en» ni «Licenciatura en».")}</div>` +
    `<div class="cv-field" data-nivbox hidden><span data-nivq></span><div data-niv></div></div>` +
    `<div data-tsubox hidden></div>` +
    `<div class="cv-field"><span>${est ? "¿Cuándo planeas egresar?" : "¿Cuándo egresaste?"}</span>${mesAnio("e", c.egreso)}</div>`, { onSig(f) {
    const E = f.elements, carrera = carreraSel();
    if (!carrera) return mal(f, E.sel.value === "__otra" ? "otra" : "sel", "Elige tu programa o escribe tu carrera.");
    const n = E.niv ? E.niv.value : ""; if (!n) return mal(f, "niv", "Elige en qué etapa vas.");
    const pg = progDe(carrera), previo = n !== "TSU" && !!pg;
    let tsu = "", anio = "";
    if (n === "TSU" || previo) {
      tsu = E.tsu.value.trim(); if (!tsu) return mal(f, "tsu", "Elige o escribe el nombre de tu TSU.");
      if (pedirAcentos(f, E.tsu, { soloAcentos: true })) return;
      if (!/^t[eé]cnico superior universitario/i.test(tsu)) tsu = "Técnico Superior Universitario en " + R.titulo(tsu).replace(QUITA_NIVEL, "");
    }
    const d = leeMesAnio(f, "e");
    if (!d || !d.m) return mal(f, "em", "Elige el mes y escribe el año de egreso (4 dígitos).");
    if (d.y < ANIO - 45) return mal(f, "ey", "Revisa el año de egreso: parece muy antiguo.");
    if (d.y > ANIO + 6) return mal(f, "ey", `Revisa el año: ${d.y} está muy lejos. Escribe cuándo planeas egresar.`);
    if (d.y < 2001 && avisoCampo(f, "ey", "v", num(d), `Revisa el año de egreso (${d.y}): parece muy antiguo. Si es correcto, toca «Continuar» otra vez.`)) return;
    const hace = num(HOY) - num(d), fut = DX.futuro(d);
    if (c.situacion === "Egresado(a) reciente" && hace > 36 && avisoCampo(f, "ey", "r", num(d), `Egresaste hace unos ${Math.floor(hace / 12)} años. «Egresado(a) reciente» suele usarse para 1 o 2 años; si ya trabajaste, «Con experiencia laboral» te describe mejor (lo cambias con «Anterior»). Si la fecha es correcta, toca «Continuar» otra vez.`)) return;
    if (est && !fut && avisoCampo(f, "ey", "e", num(d), "Esa fecha ya pasó. Si ya egresaste, tu situación sería «Egresado(a) reciente» (puedes cambiarla con «Anterior»). Si la fecha es correcta, toca «Continuar» otra vez.")) return;
    if (!est && fut && avisoCampo(f, "ey", "e", num(d), "Esa fecha aún no llega. En tu CV aparecerá como «Egreso esperado». Si es correcto, toca «Continuar» otra vez.")) return;
    if (previo) {
      anio = E.anio.value.trim();
      if (!/^(19|20)\d{2}$/.test(anio)) return mal(f, "anio", "Escribe el año en que terminaste tu TSU, con 4 dígitos (por ejemplo, 2021).");
      if (+anio > ANIO) return mal(f, "anio", "Ese año aún no llega. Escribe el año en que terminaste tu TSU.");
      if (+anio > d.y) return mal(f, "anio", `El TSU se termina antes que la ${n.toLowerCase()} (${d.y}). Revisa el año.`);
    }
    if (carrera !== c.carrera) c.programa = "";
    c.carrera = carrera; c.nivel = n; c.egreso = d;
    if (n === "TSU") { c.programa = tsu; c.tsuPrevio = null; }
    else { c.programa = pg ? pg.nombre : `${n} en ${carrera}`; c.tsuPrevio = previo ? { nombre: tsu, anio } : null; }
    S.eco = `${programaCV()} · ${fut ? "egreso esperado " : ""}${DX.fecha(d)}`;
    listo(fut ? `En tu CV pondré «Egreso esperado: ${DX.fecha(d)}» para que las empresas sepan cuándo estarás disponible. 📅` : "Tu formación ya está en tu CV. 🎓");
    go("b3_intro");
  } });
  const E = f.elements;
  const carreraSel = () => E.sel.value === "__otra" ? R.titulo(E.otra.value.trim()).replace(QUITA_NIVEL, "") : E.sel.value;
  // Etapas según el programa: en la UT primero se cursa el TSU y después la licenciatura o ingeniería (nadie egresa solo con licenciatura)
  const pintaNivel = () => {
    const car = carreraSel(), pg = progDe(car), nv = pg ? pg.nivel.toLowerCase() : "", box = f.querySelector("[data-nivbox]");
    box.hidden = !car;
    if (!car) { pintaTsu(); return; }
    const ops = !pg ? CFG.niveles.map(n => [n, e(n)]) : est ? [["TSU", "Estoy en el TSU"], [pg.nivel, `Ya terminé el TSU y voy en la ${e(nv)}`]] : [[pg.nivel, `Ya terminé la ${e(nv)}`], ["TSU", "Mi título actual es el de TSU"]];
    const prev = E.niv && E.niv.value ? E.niv.value : c.nivel;
    f.querySelector("[data-nivq]").textContent = !pg ? "Nivel" : est ? "¿En qué etapa vas?" : "¿Ya terminaste la " + nv + "?";
    f.querySelector("[data-niv]").innerHTML = chips("niv", ops, ops.some(o => o[0] === prev) ? prev : "");
    pintaTsu();
  };
  const pintaTsu = () => {
    const car = carreraSel(), pg = progDe(car), n = E.niv ? E.niv.value : "", box = f.querySelector("[data-tsubox]");
    const previo = n && n !== "TSU" && !!pg, actual = n === "TSU";
    const viejo = { tsu: E.tsu ? E.tsu.value : "", anio: E.anio ? E.anio.value : "" };
    box.hidden = !(previo || actual);
    if (box.hidden) { box.innerHTML = ""; return; }
    const raices = R.norm(car).split(/[^a-z]+/).filter(w => w.length >= 6 && !/^(licenc|ingeni|tecnol|digita|innova|gestio)/.test(w)).map(w => w.slice(0, 5));
    let sug = CFG.tsu.filter(t => raices.some(r => R.norm(t).includes(r))); if (!sug.length) sug = CFG.tsu;
    const val = viejo.tsu || (previo ? (c.tsuPrevio || {}).nombre || "" : (c.programa && /^T[eé]cnico Superior/i.test(c.programa) ? c.programa : ""));
    box.innerHTML = (previo ? `<p class="cv-mini-nota">🎓 En la UT, antes de la ${e(n.toLowerCase())} terminaste un TSU, y también cuenta en tu CV.</p>` : "") +
      `<div class="${previo ? "cv-row2 cv-row2m cv-row-tsu" : ""}">${campo(previo ? "Nombre de tu TSU" : "Nombre de tu TSU", inTxt("tsu", val, { ph: "Técnico Superior Universitario en …" }), "Tal como aparece en tu título o constancia.")}${previo ? campo("Año de término", inTxt("anio", viejo.anio || (c.tsuPrevio || {}).anio || "", { ph: "aaaa" })) : ""}</div>` +
      `<div class="cv-sug">${sug.map(t => `<button type="button" data-t="${e(t)}">${e(t.replace("Técnico Superior Universitario", "TSU"))}</button>`).join("")}</div>`;
  };
  f.addEventListener("click", ev => { const b = ev.target.closest("[data-t]"); if (b) { E.tsu.value = b.dataset.t; E.tsu.focus(); } });
  E.sel.addEventListener("change", () => { f.querySelector("[data-otra]").hidden = E.sel.value !== "__otra"; pintaNivel(); });
  E.otra.addEventListener("change", pintaNivel);
  f.addEventListener("change", ev => { if (ev.target.name === "niv") pintaTsu(); });
  pintaNivel();
} };

/* ---- Ficha 3 · Datos de una experiencia (tipo, puesto, empresa, ciudad y fechas) ---- */
STEPS.f_exp = { bloque: "Experiencia", run(i) {
  const x = exp(i), nueva = !x.puesto, n = S.cv.experiencias.filter(o => o.puesto).length;
  bot(!nueva ? `Revisa los datos de <b>${e(x.puesto)}</b> y cambia lo que necesites.` : n ? "¡Va otra! 💼 Llena los datos de esta experiencia." : "Cuéntame de tu experiencia 💼 Primero los datos del puesto; en el siguiente paso me cuentas qué hacías.");
  const esEst0 = x.tipo ? x.tipo === "estadia" : false;
  const f = formulario(
    `<label class="cv-check cv-check-est"><input type="checkbox" name="est" ${esEst0 ? "checked" : ""}> 🎓 Es mi estadía profesional (o prácticas)</label>` +
    campo("Puesto o área", inTxt("puesto", x.puesto, { ph: "Ejemplo: Auxiliar de Recursos Humanos" })) +
    `<div class="cv-row2 cv-row2m">${campo("Empresa o lugar", inTxt("empresa", x.empresa, { ph: "Ejemplo: Hotel Riu Caribe" }))}${campo("Ciudad y estado", inTxt("ciudad", x.ciudad, { ph: "Cancún, Q. Roo" }))}</div>` +
    `<div class="cv-field"><span>Desde</span>${mesAnio("i", x.ini)}</div>` +
    `<div class="cv-field" data-fin ${x.actual ? "hidden" : ""}><span>Hasta</span>${mesAnio("f", x.fin)}</div>` +
    `<label class="cv-check"><input type="checkbox" name="act" ${x.actual ? "checked" : ""}> Actualmente estoy aquí</label>`, { onSig(f) {
    const E = f.elements, esEst = E.est.checked;
    const puesto = E.puesto.value.trim(), empresa = R.titulo(E.empresa.value.trim()), ce = R.ciudadEstado(E.ciudad.value), ciudad = ce.texto;
    if (!puesto) return mal(f, "puesto", esEst ? "Escribe el puesto o área de tu estadía." : "Escribe el nombre del puesto.");
    if (R.EMAIL_RX.test(puesto) || /\d{7,}/.test(puesto.replace(/\s/g, ""))) return mal(f, "puesto", "Escribe solo el nombre del puesto.");
    if (R.words(puesto).length > 9 && avisoCampo(f, "puesto", "p", puesto, "Parece una descripción de actividades. Aquí va solo el nombre del puesto (las actividades te las pido en el siguiente paso). Toca «Continuar» otra vez si así lo quieres.")) return;
    if (!empresa) return mal(f, "empresa", "Escribe el nombre de la empresa o lugar.");
    if (R.EMAIL_RX.test(empresa) || /https?:|www\./i.test(empresa) || /\d{7,}/.test(empresa.replace(/\s/g, ""))) return mal(f, "empresa", "Escribe solo el nombre de la empresa o lugar, sin correos, teléfonos ni enlaces.");
    if (R.norm(empresa) === R.norm(puesto) && avisoCampo(f, "empresa", "e", empresa, "El nombre de la empresa es igual al del puesto. ¿Es correcto? Toca «Continuar» otra vez si sí.")) return;
    if (!ciudad) return mal(f, "ciudad", "Escribe la ciudad y el estado.");
    if (R.pareceDireccion(ciudad)) return mal(f, "ciudad", "Basta con la ciudad y el estado; sin calle, número ni código postal.");
    if (pedirAcentos(f, [E.puesto, E.empresa])) return;
    const ini = leeMesAnio(f, "i"), act = E.act.checked, fin = act ? null : leeMesAnio(f, "f");
    if (!ini || !ini.m) return mal(f, "im", "Elige el mes y escribe el año de inicio (4 dígitos).");
    if (num(ini) > num(HOY)) return mal(f, "iy", "La fecha de inicio aún no llega. Revisa el mes y el año.");
    if (!act && (!fin || !fin.m)) return mal(f, "fm", "Elige el mes y año de término, o marca «Actualmente estoy aquí».");
    if (!act && num(fin) < num(ini)) return mal(f, "fy", "La fecha de término es anterior a la de inicio. Revísalas.");
    if (!act && num(fin) > num(HOY)) return mal(f, "fy", "Esa fecha de término aún no llega. Si sigues ahí, marca «Actualmente estoy aquí».");
    const meses = (act ? num(HOY) : num(fin)) - num(ini) + 1, clave = `${num(ini)}-${act ? "a" : num(fin)}`;
    if (meses > 12 * 45) return mal(f, "iy", "Revisa los años: la duración es de más de 45 años.");
    if (!act && meses === 1 && avisoCampo(f, "fm", "f1", clave, `Pusiste el mismo mes de inicio y de término (${DX.fecha(ini)}). ¿Duró menos de un mes? Si es correcto, toca «Continuar» otra vez; si no, corrige la fecha.`)) return;
    if (esEst && meses > 12 && avisoCampo(f, "iy", "f2", clave, `Tu estadía dura ${meses} meses según estas fechas; es más de lo común. Revisa los años. Si es correcto, toca «Continuar» otra vez.`)) return;
    if (S.cv.egreso && ini.y < S.cv.egreso.y - 12 && avisoCampo(f, "iy", "f3", clave, `Esta experiencia empieza en ${ini.y}, muchos años antes de tu egreso (${S.cv.egreso.y}). ¿El año es correcto? Si sí, toca «Continuar» otra vez.`)) return;
    const igual = S.cv.experiencias.find((o, k) => k !== i && o.puesto && R.norm(o.puesto) === R.norm(puesto) && R.norm(o.empresa) === R.norm(empresa) && num(o.ini) === num(ini));
    if (igual && avisoCampo(f, "puesto", "f4", clave, "Ya registraste esta misma experiencia (mismo puesto, empresa y fecha). Si es otra, toca «Continuar» otra vez.")) return;
    Object.assign(x, { tipo: esEst ? "estadia" : "laboral", puesto: puesto.charAt(0).toUpperCase() + puesto.slice(1), empresa, ciudad, ini, fin, actual: act });
    if (!S.cv.genero) S.cv.genero = generoDe(puesto);
    S.cv.sinExp = false;
    S.eco = `${x.puesto} · ${empresa}`;
    if (esEst && vez("estadia")) { S.flash = "¡Tu estadía cuenta como experiencia real! 💼"; S.flashMood = "fiesta"; }
    else listo("Los datos del puesto quedaron guardados.");
    go("b3_acts:" + i);
  } });
  vivoCiudad(f, "ciudad");
  f.elements.act.addEventListener("change", () => { f.querySelector("[data-fin]").hidden = f.elements.act.checked; });
} };

/* Aporte de un proyecto: «Participé en el equipo» no dice qué hiciste ni qué se logró. Se avisa una vez (con «Continuar» otra vez se acepta) */
const VAGO_LOGRO = /^(particip[eé]|colabor[eé]|apoy[eé]|ayud[eé]|estuve|form[eé] parte|fui parte|trabaj[eé] en (el )?equipo)\b/i;
function avisoLogro(f, ls, campoNombre = "logro") {
  const t = ls.join(" "), st = R.analizarSTAR(t), vago = VAGO_LOGRO.test(t.trim());
  if (!vago && st.resultado && R.words(t).length >= 7) return false;
  const msg = vago
    ? `«${R.recorta(ls[0], 40)}» no dice qué hiciste tú. Cuéntalo con una acción y su resultado, por ejemplo: «Diseñé la ruta y la presenté ante 3 profesores; obtuvimos la calificación más alta». Si prefieres dejarlo así, toca «Continuar» otra vez.`
    : "¿Y qué se logró? Agrega el resultado de tu aporte (una calificación, un premio, cuántas personas asistieron, cuánto se vendió…). Si no lo sabes, no lo inventes: toca «Continuar» otra vez.";
  return avisoCampo(f, campoNombre, "lg", t, msg);
}

/* ---- Ficha 4 · Un proyecto (nombre, de qué trataba y tu aporte) ---- */
STEPS.f_proy = { bloque: "Proyectos", run(i) {
  const p = proy(i), nuevo = !p.nombre;
  bot(nuevo ? "¡Cuéntame de tu proyecto! 🏆 Su nombre, de qué trataba y qué hiciste tú." : `Revisa tu proyecto <b>${e(p.nombre)}</b> y cambia lo que necesites.`);
  const f = formulario(
    campo("Nombre del proyecto", inTxt("nombre", p.nombre, { ph: "Ejemplo: Feria de emprendimiento UT 2026" })) +
    campo("¿De qué trataba? <small class='muted'>(en una línea)</small>", inCrece("desc", p.desc, { ph: "Ejemplo: Venta de productos ecológicos hechos por estudiantes" })) +
    campo("¿Qué hiciste tú y qué se logró? <small class='muted'>(1 o 2 líneas)</small>", `<textarea name="logro" rows="3" placeholder="Diseñé la campaña en redes y vendimos 120 productos en 2 días">${e(p.logro)}</textarea>`),
    { ejemplo: "❌ Participé en la feria.<br>✅ Diseñé la campaña en redes y vendimos 120 productos en 2 días.", onSig(f) {
    const E = f.elements, nombre = E.nombre.value.trim(), desc = R.oracion(E.desc.value), ls = R.lineas(E.logro.value);
    if (!nombre) return mal(f, "nombre", "Escribe el nombre del proyecto.");
    if (R.words(nombre).length > 14) return mal(f, "nombre", "Escribe solo el nombre del proyecto; los detalles van en los otros campos.");
    if (S.cv.proyectos.some((o, k) => k !== i && R.norm(o.nombre) === R.norm(nombre)) && avisoCampo(f, "nombre", "n", nombre, "Ya tienes un proyecto con ese nombre. Si es otro, toca «Continuar» otra vez.")) return;
    if (!desc) return mal(f, "desc", "Cuenta en una línea de qué trataba.");
    if (R.norm(desc) === R.norm(nombre) && avisoCampo(f, "desc", "d", desc, "Repetiste el nombre del proyecto. Cuenta en una línea de qué se trataba. Toca «Continuar» otra vez si así lo quieres.")) return;
    if (R.words(desc).length > 35 && avisoCampo(f, "desc", "l", desc, "Es un poco largo; intenta dejarlo en una línea. Toca «Continuar» otra vez si así lo quieres.")) return;
    if (!ls.length) return mal(f, "logro", "Escribe qué hiciste tú y qué se logró.");
    if (ls.length > 2) return mal(f, "logro", "Deja tu aporte en 1 o 2 líneas.");
    if (pedirAcentos(f, [E.nombre, E.desc, E.logro])) return;
    if (pedirPrimeraPersona(f, E.logro, { actual: false })) return;
    const hueco = ls.find(l => /…|\.\.\./.test(l)); if (hueco) return mal(f, "logro", `Completa «${R.recorta(hueco, 50)}»: cambia «…» por lo que hiciste exactamente.`);
    if (avisoLogro(f, ls)) return;
    contarAlertas(ls, { actual: false });
    Object.assign(p, { nombre: nombre.charAt(0).toUpperCase() + nombre.slice(1), desc, logro: ls.join("\n") });
    S.eco = p.nombre; listo("Tu proyecto ya está en tu CV. 🏆");
    go("b4_otro:" + i);
  } });
  coachActividades(f.elements.logro, { maxLineas: 2, actual: false });
} };

/* ---- Bloque 2 · Educación ---- */
STEPS.b2_carrera = { bloque: "Educación", run() {
  bot("¿Qué carrera estudias o estudiaste en la UT Cancún? 🎓 Si hiciste el TSU, elige el programa de esa área; el nivel te lo pregunto después.");
  const enLista = !!progDe(S.cv.carrera), otra = S.cv.carrera && !enLista;
  const f = formulario(campo("Programa", `<select name="sel"><option value="">Elige tu programa</option>${CFG.carreras.map(c => `<option ${c.nombre === S.cv.carrera ? "selected" : ""}>${e(c.nombre)}</option>`).join("")}<option value="__otra" ${otra ? "selected" : ""}>Otra (no aparece en la lista)</option></select>`) +
    `<div data-otra ${otra ? "" : "hidden"}>${campo("Escribe el nombre de tu carrera", inTxt("otra", otra ? S.cv.carrera : "", { ph: "Ejemplo: Mantenimiento Industrial" }), "Sin «Ingeniería en» ni «Licenciatura en»: el nivel te lo pregunto en el siguiente paso.")}</div>`, { onSig(f) {
    const v = f.elements.sel.value === "__otra" ? R.titulo(f.elements.otra.value.trim()).replace(QUITA_NIVEL, "") : f.elements.sel.value;
    if (!v) return err(f, "Elige tu programa o escribe tu carrera.");
    if (v !== S.cv.carrera) { S.cv.programa = ""; S.cv.nivel = ""; }
    S.cv.carrera = v; S.eco = v; go("b2_nivel");
  } });
  f.elements.sel.addEventListener("change", () => { f.querySelector("[data-otra]").hidden = f.elements.sel.value !== "__otra"; });
} };
STEPS.b2_nivel = { bloque: "Educación", run() {
  const pg = progDe(S.cv.carrera);
  // En la UT primero se cursa el TSU (con su estadía) y después la licenciatura o ingeniería (con otra estadía): nadie egresa solo con licenciatura
  const est = /estudiante|estad/i.test(S.cv.situacion), nv = pg ? pg.nivel.toLowerCase() : "";
  bot(!pg ? "¿Qué nivel?" : est ? `¿En qué etapa vas? En la UT primero se cursa el TSU y después la ${nv}.` : `¿Ya terminaste la ${nv} o tu título actual es el de TSU?`);
  const ops = !pg ? CFG.niveles.map(n => [n, n]) : est ? [["Estoy en el TSU", "TSU"], [`Ya terminé el TSU y voy en la ${nv}`, pg.nivel]] : [[`Ya terminé la ${nv}`, pg.nivel], ["Mi título actual es el de TSU", "TSU"]];
  botones(ops, n => {
    S.cv.nivel = n; S.eco = n;
    if (n === "TSU") { S.cv.tsuPrevio = null; return go("b2_tsu"); }
    S.cv.programa = pg ? pg.nombre : `${n} en ${S.cv.carrera}`; go("b2_egreso");
  }, { col: !!pg });
  ctl.appendChild(navegacion());
} };
STEPS.b2_tsu = { bloque: "Educación", run() {
  const previo = S.cv.nivel && S.cv.nivel !== "TSU";   // ya va o terminó la licenciatura: el TSU también va en su CV
  bot(previo ? `En la UT, antes de la ${S.cv.nivel.toLowerCase()} terminaste un TSU, y también cuenta en tu CV 🎓 ¿Cuál fue y en qué año lo terminaste? Escríbelo tal como aparece en tu título o constancia.` : "¿Cuál es el nombre de tu TSU? Elige uno o escríbelo tal como aparece en tu título o constancia.");
  const raices = R.norm(S.cv.carrera).split(/[^a-z]+/).filter(w => w.length >= 6 && !/^(licenc|ingeni|tecnol|digita|innova|gestio)/.test(w)).map(w => w.slice(0, 5));
  let sug = CFG.tsu.filter(t => raices.some(r => R.norm(t).includes(r)));
  if (!sug.length) sug = CFG.tsu;
  const f = formulario(campo("Nombre del TSU", inTxt("v", previo ? (S.cv.tsuPrevio || {}).nombre || "" : S.cv.programa && /^T[eé]cnico Superior/i.test(S.cv.programa) ? S.cv.programa : "", { ph: "Técnico Superior Universitario en …" })) +
    (previo ? campo("Año en que lo terminaste", inTxt("anio", (S.cv.tsuPrevio || {}).anio || "", { ph: "aaaa" })) : "") +
    `<div class="cv-sug">${sug.map(t => `<button type="button" data-t="${e(t)}">${e(t.replace("Técnico Superior Universitario", "TSU"))}</button>`).join("")}</div>`, { onSig(f) {
    let v = f.elements.v.value.trim(); if (!v) return err(f, "Elige o escribe el nombre de tu TSU.");
    if (pedirAcentos(f, f.elements.v, { soloAcentos: true })) return;
    if (!/^t[eé]cnico superior universitario/i.test(v)) v = "Técnico Superior Universitario en " + R.titulo(v).replace(QUITA_NIVEL, "");
    if (previo) {
      const a = f.elements.anio.value.trim();
      if (!/^(19|20)\d{2}$/.test(a)) return err(f, "Escribe el año con 4 dígitos, por ejemplo 2021.");
      if (+a > ANIO) return err(f, "Ese año aún no llega. Escribe el año en que terminaste tu TSU.");
      if (S.cv.egreso && +a > S.cv.egreso.y) return err(f, `El TSU se termina antes que la ${S.cv.nivel.toLowerCase()} (${S.cv.egreso.y}). Revisa el año.`);
      S.cv.tsuPrevio = { nombre: v, anio: a }; S.eco = `${v.replace("Técnico Superior Universitario", "TSU")} (${a})`; return go("b3_intro");
    }
    S.cv.programa = v; S.eco = v.replace("Técnico Superior Universitario", "TSU"); go("b2_egreso");
  } });
  f.querySelector(".cv-sug").addEventListener("click", ev => { const b = ev.target.closest("[data-t]"); if (b) { f.elements.v.value = b.dataset.t; f.elements.v.focus(); } });
} };
STEPS.b2_egreso = { bloque: "Educación", run() {
  const est = /estudiante|estad/i.test(S.cv.situacion);
  bot(est ? "¿Cuándo planeas egresar?" : "¿Cuándo egresaste?");
  formulario(mesAnio("e", S.cv.egreso), { onSig(f) {
    const d = leeMesAnio(f, "e"); if (!d || !d.m) return err(f, "Elige el mes y escribe el año (4 dígitos).");
    if (d.y < ANIO - 45) return err(f, "Revisa el año: parece muy antiguo.");
    if (d.y > ANIO + 6) return err(f, `Revisa el año: ${d.y} está muy lejos. Escribe cuándo planeas egresar.`);
    if (d.y < 2001 && avisoUnaVez(f, "v", num(d), `Revisa el año de egreso (${d.y}): parece muy antiguo. Si es correcto, toca «Continuar» otra vez.`)) return;
    const hace = num(HOY) - num(d);
    if (S.cv.situacion === "Egresado(a) reciente" && hace > 36 && avisoUnaVez(f, "r", num(d), `Egresaste hace unos ${Math.floor(hace / 12)} años. «Egresado(a) reciente» suele usarse para 1 o 2 años; si ya trabajaste, «Con experiencia laboral» te describe mejor (lo cambias con «Anterior»). Si la fecha es correcta, toca «Continuar» otra vez.`)) return;
    const fut = DX.futuro(d);
    if (est && !fut && avisoUnaVez(f, "e", num(d), "Esa fecha ya pasó. Si ya egresaste, tu situación sería «Egresado(a) reciente» (puedes cambiarla con «Anterior»). Si la fecha es correcta, toca «Continuar» otra vez.")) return;
    if (!est && fut && avisoUnaVez(f, "e", num(d), "Esa fecha aún no llega. En tu CV aparecerá como «Egreso esperado». Si es correcto, toca «Continuar» otra vez.")) return;
    S.cv.egreso = d; S.eco = (fut ? "Egreso esperado: " : "") + DX.fecha(d);
    if (fut && vez("egresoEsperado")) S.flash = `Perfecto: en tu CV pondré «Egreso esperado: ${DX.fecha(d)}». Así las empresas saben cuándo estarás disponible. 📅`;
    go(S.cv.nivel && S.cv.nivel !== "TSU" && progDe(S.cv.carrera) ? "b2_tsu" : "b3_intro");
  } });
} };
STEPS.b2_otros = { bloque: "Educación", run() {
  bot("¿Tienes otros estudios que quieras agregar? Por ejemplo, un bachillerato técnico o una carrera previa.");
  listaEditable(S.cv.estudios, x => `${x.titulo}${x.institucion ? " · " + x.institucion : ""}`, i => go("b2_est:" + i), i => { S.cv.estudios.splice(i, 1); pintar(); });
  botones([[S.cv.estudios.length ? "Agregar otro" : "Sí", "si"], [S.cv.estudios.length ? "Continuar" : "No", "no"]], o => {
    if (o === "si") go("b2_est:" + S.cv.estudios.length); else go("b3_intro");
  });
  ctl.appendChild(navegacion());
} };
STEPS.b2_est = { bloque: "Educación", run(i) {
  const x = S.cv.estudios[i] || {};
  bot("Cuéntame de esos estudios:");
  formulario(campo("Estudio, curso largo o carrera", inTxt("t", x.titulo, { ph: "Ejemplo: Bachillerato técnico en Contabilidad" })) + campo("Institución", inTxt("ins", x.institucion)) + campo("Año de término", inTxt("fin", x.fin, { ph: "aaaa" })), { textoSig: "Guardar", onSig(f) {
    const t = f.elements.t.value.trim(); if (!t) return err(f, "Escribe el nombre del estudio.");
    if (pedirAcentos(f, [f.elements.t, f.elements.ins])) return;
    const fin = f.elements.fin.value.trim(); if (fin && !/^(19|20)\d{2}$/.test(fin)) return err(f, "Escribe el año con 4 dígitos, por ejemplo 2022.");
    if (fin && +fin > ANIO + 6) return err(f, "Revisa el año de término: está muy lejos.");
    if (R.norm(t).includes(R.norm(S.cv.carrera || "~")) && /ut|tecnol/i.test(f.elements.ins.value) && avisoUnaVez(f, "x", t, "Tu carrera en la UT Cancún ya aparece en Educación. Aquí van solo otros estudios. Toca «Guardar» otra vez si es diferente.")) return;
    S.cv.estudios[i] = { titulo: R.oracion(t), institucion: R.titulo(f.elements.ins.value.trim()), fin }; S.eco = t; go("b2_otros");
  } });
} };

/* ---- Requisitos de la vacante ---- */
STEPS.req_auto = { bloque: "Requisitos", run() {
  const rs = reqsDe(vac()), auto = rs.filter(x => S.reqAuto && S.reqAuto[x.r]), medio = rs.filter(x => S.reqMedio && S.reqMedio[x.r]), falta = rs.filter(x => reqPendiente(x.r));
  bot(`🔎 Revisé tu CV contra la vacante.${auto.length ? `<br>✅ Tu CV ya demuestra: ${auto.map(x => `<b>${e(R.recorta(R.limpiaReq(x.r), 60))}</b>`).join(", ")}.` : ""}${medio.length
    ? `<br>🟡 <b>${e(R.recorta(R.limpiaReq(medio[0].r), 60))}</b>: ${S.reqMedio[medio[0].r] === "curso"
      ? "todavía estás cursando la carrera y la vacante la pide terminada. Cuenta a medias: tu fecha de egreso ya está en tu CV; menciónala en la entrevista y pregunta si aceptan estudiantes."
      : "tienes la carrera como TSU y la vacante pide el nivel siguiente. Cuenta a medias; si ya estás cursando la licenciatura o ingeniería, dilo en tu perfil y en la entrevista, con la fecha en que terminas."}` : ""}${falta.length
    ? `<br>${auto.length ? "Solo" : "Ahora"} te pregunto por ${falta.length === 1 ? "1 requisito" : falta.length + " requisitos"} que no encontré en lo que escribiste.` : medio.length ? "<br>Lo demás que pide ya lo cumples. 👍" : "<br>¡Cumples con todo lo que pide! 🎉"}${soloEgresados() ? `<br>📌 Ojo: el flyer dice que es para <b>${e(vac().dirigida)}</b>. Puedes postularte, pero es probable que pidan la carrera terminada.` : ""}`, "", auto.length ? "feliz" : "piensa");
  botones([["Continuar", "sig"]], () => go(sigDesde(0)));
  ctl.appendChild(navegacion());
} };
STEPS.req = { bloque: "Requisitos", run(i) {
  const rs = reqsDe(vac()); if (!rs[i]) return go(trasReqs());
  const { r, tipo } = rs[i];
  // Se numeran solo las preguntas reales (sin los requisitos que Carlos ya detectó)
  const preg = rs.filter(x => !(S.reqAuto || {})[x.r] && !(S.reqMedio || {})[x.r]), pos = Math.max(1, preg.findIndex(x => x.r === r) + 1);
  bot(`<span class="cv-reqn">${preg.length < rs.length ? `Pregunta ${pos} de ${preg.length}` : `Requisito ${i + 1} de ${rs.length}`}</span>La vacante pide <b>${e(R.recorta(R.limpiaReq(r), 90))}</b>${tipo === "deseable" ? " (deseable)" : ""}. ¿Lo tienes?`, "", "piensa");
  const k = R.tipoReq(r), sig = () => go(sigDesde(i + 1));
  const idi = R.idiomaReq(r);
  const ops = k === "formacion" ? [["✅ Sí, la tengo", "si"], ["📚 La estoy cursando", "cursando"], ["🔁 Tengo una afín", "poco"], ["⏳ No", "no"]]
    : k === "condicion" ? [["✅ Sí", "si"], ["⏳ No", "no"]]
    : [["✅ Sí", "si"], ["🟡 Un poco", "poco"], ["⏳ Todavía no", "no"]];
  botones(ops, (a, t) => {
    S.eco = t.replace(/^\S+\s/, ""); if (a === "cursando") a = "poco"; S.req[r] = a;
    const prog = programaCV();
    if (a === "si" && k === "formacion" && prog && R.cubreReq(prog, r) < 1) { S.req[r] = "poco"; S.flash = `Ojo 👀 Registraste <b>${e(prog)}</b> y la vacante pide <b>${e(R.limpiaReq(r))}</b>. Lo tomaré como formación afín: en tu perfil explica cómo se relaciona con el puesto. Si tu carrera es otra, corrígela en Educación.`; S.flashMood = "piensa"; return sig(); }
    if (a !== "no" && k === "formacion") { S.flash = a === "si" ? "¡Perfecto! 🎓 Tu formación ya aparece en la sección de Educación de tu CV." : "Va 🙂 Tu formación aparece en Educación; en tu perfil conviene explicar cómo se relaciona con este puesto."; S.flashMood = "feliz"; return sig(); }
    if (a !== "no") R.herramientasEn(r).forEach(h => { if (!S.cv.skills.some(x => R.norm(x) === R.norm(h))) S.cv.skills.push(h); });
    // Idioma: no se pregunta dónde se aprendió; se pide el nivel y va directo a la sección de Idiomas (la certificación se pide más adelante)
    if (a !== "no" && idi) return go("req_idioma:" + i);
    if (a !== "no" && k === "condicion") { S.flash = vez("condicion") ? "Anotado ✅ Si te lo preguntan en la entrevista, confírmalo con seguridad." : "Anotado ✅"; S.flashMood = "feliz"; return sig(); }
    if (a === "no") { leccion("todaviaNo");
      S.flash = !vez("indispensable") ? `Anotado 🙏 Tampoco lo pondremos en tu CV; al final te doy ideas para prepararte.` : tipo !== "deseable"
        ? `¡Gracias por tu honestidad! 🙏 Ojo: la empresa marca <b>${e(R.recorta(R.limpiaReq(r), 60))}</b> como <b>indispensable</b>. Puedes postularte de todos modos, pero ten presente que es probable que lo pregunten o que lo usen para filtrar. No lo pondremos en tu CV y al final te doy ideas para prepararte.${porQue("todaviaNo")}`
        : `¡Gracias por tu honestidad! No lo pondremos en tu CV, pero al final te doy ideas para prepararte.${porQue("todaviaNo")}`;
      S.flashMood = tipo !== "deseable" ? "piensa" : "feliz"; go(sigDesde(i + 1)); }
    else go("req_donde:" + i);
  });
  ctl.appendChild(navegacion());
} };
STEPS.req_idioma = { bloque: "Requisitos", run(i) {
  const rs = reqsDe(vac()), r = rs[i] && rs[i].r; if (!r) return go(trasReqs());
  const id = R.idiomaReq(r), ya = S.cv.idiomas.find(x => R.norm(x.idioma) === R.norm(id));
  bot(`¿Qué nivel de ${e(id.toLowerCase())} tienes? 🌎 <span class='muted' style='font-size:.84rem'>A1-A2 básico · B1-B2 intermedio · C1-C2 avanzado</span>${ya ? `<br>Tenías anotado <b>${e(ya.nivel)}</b>; puedes cambiarlo.` : ""}`, "", "piensa");
  const sig = () => go(sigDesde(i + 1));
  botones(CFG.nivelesIdioma.filter(n => n !== "Nativo").map(n => [n, n]).concat([["No sé mi nivel", "?"]]), n => {
    if (n === "?") { S.eco = "No sé mi nivel"; S.flash = `Haz un examen gratuito en línea (por ejemplo, EF SET) para saber tu nivel de ${id.toLowerCase()} 🙂 Cuando lo sepas, agrégalo en Habilidades → Idiomas; por ahora no lo pongo para no inventar un nivel.`; S.flashMood = "piensa"; return sig(); }
    if (ya) ya.nivel = n; else S.cv.idiomas.push({ idioma: id, nivel: n });
    S.donde[r] = `Nivel ${n}`; S.eco = `${id} ${n}`;
    S.flash = `¡Listo! Agregué ${id.toLowerCase()} ${n} en la sección de Idiomas de tu CV. 🌎 Si tienes una certificación (TOEFL, Cambridge…), la anotamos más adelante en Habilidades.`; S.flashMood = "feliz";
    sig();
  });
  ctl.appendChild(navegacion());
} };
STEPS.req_donde = { bloque: "Requisitos", run(i) {
  const rs = reqsDe(vac()), r = rs[i] && rs[i].r;
  const xp = R.tipoReq(r) === "experiencia";
  bot(xp ? (S.req[r] === "poco" ? "Va. ¿Cuánta experiencia tienes y dónde la obtuviste?" : "¡Genial! ¿Dónde obtuviste esa experiencia y por cuánto tiempo?")
    : S.req[r] === "poco" ? "Va. ¿Dónde lo has usado o aprendido, aunque sea poco?" : "¡Genial! ¿Dónde lo usaste o aprendiste?");
  formulario(campo(xp ? "Dónde y cuánto tiempo" : "Dónde o cómo", inCrece("v", S.donde[r] || "", { ph: xp ? "Ejemplo: 2 años como auxiliar en Grupo Hotelero X" : "Ejemplo: en mi estadía, en un curso, en un proyecto escolar…" })), { onSig(f) {
    const v = f.elements.v.value.trim(); if (!v) return err(f, "Cuéntame brevemente dónde.");
    S.donde[r] = v; S.eco = v; go(sigDesde(i + 1));
  } });
} };

/* ---- Bloque 3 · Experiencia ---- */
STEPS.b3_intro = { bloque: "Experiencia", run() {
  bot("Ahora hablemos de tu experiencia 💼 Las estadías, prácticas, trabajos de temporada, el negocio familiar, emprendimientos y voluntariados <b>sí cuentan</b>. 😉");
  const pistas = reqsDe(vac()).filter(x => ["habilidad", "experiencia"].includes(R.tipoReq(x.r)) && !R.idiomaReq(x.r)).map(x => x.r);
  { const m = afinMsg(); if (m) bot(m, "", "guino"); }
  if (pistas.length && !S.cv.experiencias.some(x => x.puesto)) bot(`🧠 La vacante busca: ${pistas.slice(0, 5).map(r => `<b>${e(R.recorta(R.limpiaReq(r), 50))}</b>`).join(", ")}. Si lo hiciste en un trabajo o estadía, escríbelo en sus actividades: así lo reconozco solo y no te lo pregunto después.`, "", "piensa");
  if (deEntrada() && !S.cv.experiencias.some(x => x.puesto)) bot("🍔 Para este puesto cuenta todo: ayudar en el negocio familiar, vender por tu cuenta, cuidar niños, eventos o torneos de la escuela, voluntariado. Escribe qué hacías y con cuántas personas o clientes.", "", "guino");
  const xs = S.cv.experiencias.filter(x => x.puesto);
  S.cv.experiencias = xs;
  listaEditable(xs, x => `${R.esEstadia(x) ? "🎓 Estadía · " : ""}${x.puesto} · ${x.empresa}`, i => go("f_exp:" + i), i => { xs.splice(i, 1); pintar(); });
  botones(xs.length >= 5 ? [["Continuar", "sig"]] : xs.length ? [["Agregar otra experiencia", "add"], ["Continuar", "sig"]] : [["Agregar experiencia", "add"], ["No tengo experiencia", "no"]], (o, t) => {
    if (o === "add") { S.cv.sinExp = false; go("f_exp:" + xs.length); }
    if (o === "sig") go("b4_si");
    if (o === "no") { S.cv.sinExp = true; S.eco = t; S.flash = "¡No pasa nada! Vamos a destacar tus proyectos, tus habilidades y tu formación, que también dicen mucho de ti. 🙌"; S.flashMood = "feliz"; go("b4_si"); }
  });
  ctl.appendChild(navegacion());
} };
STEPS.b3_tipo = { bloque: "Experiencia", run(i) {
  bot("¿Qué tipo de experiencia vas a agregar?");
  botones([["Experiencia laboral", "laboral", "Un empleo, trabajo de temporada, negocio familiar, emprendimiento o voluntariado.", "💼"], ["Estadía profesional", "estadia", "Tus estadías o prácticas profesionales de la universidad.", "🎓"]], (o, t) => {
    exp(i).tipo = o; S.eco = t;
    if (o === "estadia" && vez("estadia")) S.flash = "¡Tu estadía cuenta como experiencia real! 💼 Vamos a contarla como se merece.";
    go("b3_puesto:" + i);
  }, { col: true });
  ctl.appendChild(navegacion());
} };
STEPS.b3_puesto = pasoTexto("Experiencia", { revisaAcentos: true, msg: i => R.esEstadia(exp(i)) ? "¿En qué puesto o área hiciste tu estadía?" : "¿Cuál es o era tu puesto?", label: "Puesto o área", get: i => exp(i).puesto, ph: "Ejemplo: Auxiliar de Recursos Humanos",
  limpiar: v => v.charAt(0).toUpperCase() + v.slice(1),
  validar: v => R.EMAIL_RX.test(v) || /\d{7,}/.test(v.replace(/\s/g, "")) ? "Escribe solo el nombre del puesto." : "",
  aviso: v => R.words(v).length > 9 ? "Parece una descripción de actividades. Aquí va solo el nombre del puesto (las actividades te las pido después). Toca «Continuar» otra vez si así lo quieres." : "",
  set: (v, i) => { exp(i).puesto = v; if (!S.cv.genero) S.cv.genero = generoDe(v); }, sig: i => "b3_empresa:" + i });
STEPS.b3_empresa = pasoTexto("Experiencia", { revisaAcentos: true, msg: "¿En qué empresa o lugar?", label: "Empresa o lugar", get: i => exp(i).empresa, limpiar: v => R.titulo(v),
  validar: v => R.EMAIL_RX.test(v) || /https?:|www\./i.test(v) || /\d{7,}/.test(v.replace(/\s/g, "")) ? "Escribe solo el nombre de la empresa o lugar, sin correos, teléfonos ni enlaces." : "",
  aviso: (v, i) => R.norm(v) === R.norm(exp(i).puesto) ? "El nombre de la empresa es igual al del puesto. ¿Es correcto? Toca «Continuar» otra vez si sí." : "", set: (v, i) => { exp(i).empresa = v; }, sig: i => "b3_ciudad:" + i });
STEPS.b3_ciudad = pasoTexto("Experiencia", { msg: "¿En qué ciudad y estado?", label: "Ciudad y estado", get: i => exp(i).ciudad, limpiar: v => R.ciudadEstado(v).texto,
  validar: v => R.pareceDireccion(v) ? "Basta con la ciudad y el estado; sin calle, número ni código postal." : "", set: (v, i) => { exp(i).ciudad = v; }, ph: "Ejemplo: Cancún, Q. Roo", sig: i => "b3_fechas:" + i });
STEPS.b3_fechas = { bloque: "Experiencia", run(i) {
  const x = exp(i);
  bot("¿Desde cuándo y hasta cuándo? 📅");
  const f = formulario(`<b style="font-size:.82rem">Desde</b>${mesAnio("i", x.ini)}<b style="font-size:.82rem" data-hasta ${x.actual ? "hidden" : ""}>Hasta</b><div data-fin ${x.actual ? "hidden" : ""}>${mesAnio("f", x.fin)}</div>
    <label class="cv-check"><input type="checkbox" name="act" ${x.actual ? "checked" : ""}> Actualmente estoy aquí</label>`, { onSig(f) {
    const ini = leeMesAnio(f, "i"), act = f.elements.act.checked, fin = act ? null : leeMesAnio(f, "f");
    if (!ini || !ini.m) return err(f, "Elige el mes y escribe el año de inicio (4 dígitos).");
    if (num(ini) > num(HOY)) return err(f, "La fecha de inicio aún no llega. Revisa el mes y el año.");
    if (!act && (!fin || !fin.m)) return err(f, "Elige el mes y año de término, o marca «Actualmente estoy aquí».");
    if (!act && num(fin) < num(ini)) return err(f, "La fecha de término es anterior a la de inicio. Revísalas.");
    if (!act && num(fin) > num(HOY)) return err(f, "Esa fecha de término aún no llega. Si sigues ahí, marca «Actualmente estoy aquí».");
    const meses = (act ? num(HOY) : num(fin)) - num(ini) + 1, esEst = R.esEstadia(x);
    if (meses > 12 * 45) return err(f, "Revisa los años: la duración es de más de 45 años.");
    const clave = `${num(ini)}-${act ? "a" : num(fin)}`;
    if (!act && meses === 1 && avisoUnaVez(f, "f", clave, `Pusiste el mismo mes de inicio y de término (${DX.fecha(ini)}). ¿Duró menos de un mes? Si es correcto, toca «Continuar» otra vez; si no, corrige la fecha.`)) return;
    if (esEst && meses > 12 && avisoUnaVez(f, "f", clave, `Tu estadía dura ${meses} meses según estas fechas; es más de lo común. Revisa los años. Si es correcto, toca «Continuar» otra vez.`)) return;
    if (S.cv.egreso && ini.y < S.cv.egreso.y - 12 && avisoUnaVez(f, "f", clave, `Esta experiencia empieza en ${ini.y}, muchos años antes de tu egreso (${S.cv.egreso.y}). ¿El año es correcto? Si sí, toca «Continuar» otra vez.`)) return;
    const igual = S.cv.experiencias.find((o, k) => k !== i && o.puesto && R.norm(o.puesto) === R.norm(x.puesto) && R.norm(o.empresa) === R.norm(x.empresa) && num(o.ini) === num(ini));
    if (igual && avisoUnaVez(f, "f", clave, "Ya registraste esta misma experiencia (mismo puesto, empresa y fecha). Si es otra, toca «Continuar» otra vez.")) return;
    Object.assign(x, { ini, fin, actual: act }); S.eco = `${DX.fecha(ini)} – ${act ? "Actualidad" : DX.fecha(fin)}`; go("b3_acts:" + i);
  } });
  f.elements.act.addEventListener("change", () => { f.querySelector("[data-fin]").hidden = f.querySelector("[data-hasta]").hidden = f.elements.act.checked; });
} };
const EJ_ACT_GENERAL = "❌ Encargado de redes sociales.<br>✅ Gestioné 2 cuentas de Instagram con un calendario mensual en Canva.<br>❌ Atención a clientes.<br>✅ Atendí a 30 huéspedes al día en recepción.";
// Ejemplos del área del puesto («Recepcionista» → hotel, «Auxiliar contable» → contabilidad); si el puesto no lo dice, los de su carrera
const areaActividades = x => { const ar = CFG.actividadesPorArea || [], en = t => ar.find(a => new RegExp(a.rx).test(R.norm(t || "")));
  return en(x && x.puesto) || en(programaCV() + " " + (S.cv.carrera || "")); };
const EJ_ACT = x => { const a = areaActividades(x); if (!a) return EJ_ACT_GENERAL;
  const b = x && x.actual ? a.buenas.map(t => { const [v, ...r] = t.split(" "); return [R.aPresente(v) || v, ...r].join(" "); }) : a.buenas;
  return `❌ ${e(a.malo)}<br>✅ ${e(b[0])}.<br>✅ ${e(b[1])}.`; };
STEPS.b3_acts = { bloque: "Experiencia", run(i) {
  const x = exp(i);
  bot(`Cuéntame, ¿qué ${x.actual ? "haces" : "hacías"} en <b>${e(x.empresa || "ese lugar")}</b>? Escribe una actividad por línea (de 1 a 5). Yo te ayudo a redactarlas. ✍️`);
  const f = formulario(campo("Actividades (una por línea)", `<textarea name="v" rows="5" placeholder="${x.actual ? "Atiendo a 30 clientes al día en recepción" : "Atendí a 30 clientes al día en recepción"}">${e((x.acts || []).join("\n"))}</textarea>`), { ejemplo: EJ_ACT(x), onSig(f) {
    const ls = R.lineas(f.elements.v.value);
    if (!ls.length) return err(f, "Escribe al menos una actividad.");
    if (ls.length > 5) return err(f, "Deja máximo 5 actividades: las más importantes.");
    if (new Set(ls.map(R.norm)).size < ls.length) return err(f, "Repetiste una actividad. Borra la línea duplicada.");
    const otra = S.cv.experiencias.find((o, k) => k !== i && (o.acts || []).some(a => ls.some(l => R.norm(l) === R.norm(a))));
    if (otra && avisoUnaVez(f, "d", ls.join("|"), `Una de estas actividades ya está en tu experiencia en ${otra.empresa}. Si de verdad la hiciste en ambos lugares, toca «Continuar» otra vez.`)) return;
    if (pedirAcentos(f, f.elements.v)) return;
    if (pedirPrimeraPersona(f, f.elements.v, { actual: x.actual })) return;
    const hueco = ls.find(l => /…|\.\.\./.test(l)); if (hueco) return err(f, `Completa la línea «${R.recorta(hueco, 50)}»: cambia «…» por lo que hiciste exactamente.`);
    const cortada = ls.find(R.incompleta); if (cortada) return err(f, `La línea «${R.recorta(cortada, 50)}» parece cortada. Termina la idea antes de seguir.`);
    contarAlertas(ls, { actual: x.actual }); x.acts = ls;
    if (et.querySelector("[data-new]") && et.querySelector("[data-new]").value.trim()) return err(f, "Presiona «Agregar» para guardar la herramienta que escribiste, o borra el campo.");
    x.tools.forEach(t => { if (!S.cv.skills.some(s => R.norm(s) === R.norm(t))) S.cv.skills.push(t); });
    const d = ls.filter(R.tieneDato).length;
    S.eco = ls.length + (ls.length === 1 ? " actividad" : " actividades") + (x.tools.length ? ` · ${x.tools.join(", ")}` : "");
    if (d === ls.length && ls.length > 1) S.flash = "¡Todas tus actividades tienen datos concretos! Eso convence a cualquier reclutador. 📈";
    // Máximo 5 experiencias: con más, el CV no cabe en una o dos páginas y el reclutador se pierde lo importante
    if (S.cv.experiencias.filter(o => o.puesto).length >= 5 && !S.editSolo) { S.flash = "¡Ya tienes 5 experiencias! 💼 Con eso tu CV está completo; si quieres cambiar alguna, lo haces desde la vista previa."; S.flashMood = "feliz"; return go("b4_si"); }
    S.flash ||= "Listo, guardé esa experiencia ✅"; S.flashMood ||= "feliz"; go("b4_si");
  } });
  coachActividades(f.elements.v, { maxLineas: 5, actual: x.actual });
  // Herramientas en la misma pantalla (opcional): se suman a tus Habilidades
  x.tools ||= [];
  const et = etiquetas(x.tools), tt = document.createElement("details"); tt.className = "cv-tools-ficha"; tt.open = x.tools.length > 0;
  tt.innerHTML = `<summary>🧰 ¿Usabas alguna herramienta, programa o IA ahí? <small class="muted">(opcional; se suman a tus Habilidades)</small></summary>`;
  tt.appendChild(et); f.querySelector(".cv-fields").insertBefore(tt, f.querySelector("[data-err]"));
} };
STEPS.b3_tools = { bloque: "Experiencia", run(i) {
  const x = exp(i); x.tools ||= [];
  bot(`¿Usabas alguna herramienta, programa o inteligencia artificial ahí? 🧰 (Se suman a tus Habilidades)${S.cv.skills.length ? `<br><small class="muted">Ya tienes en tus habilidades: ${e(S.cv.skills.join(", "))}. Agrega aquí las que usabas en este trabajo.</small>` : ""}`);
  const et = ctl.appendChild(etiquetas(x.tools));
  const etiqueta = () => { const b = $("cvDock").querySelector("[data-nav=sig]") || ctl.querySelector("[data-nav=sig]"); if (b) b.textContent = x.tools.length ? "Continuar" : "Ninguna, continuar"; };
  new MutationObserver(etiqueta).observe(et, { childList: true, subtree: true });
  formulario("", { textoSig: x.tools.length ? "Continuar" : "Ninguna, continuar", onSig() {
    x.tools.forEach(t => { if (!S.cv.skills.some(s => R.norm(s) === R.norm(t))) S.cv.skills.push(t); });
    if (x.tools.length) S.eco = x.tools.join(", ");
    S.flash ||= "Listo, guardé esa experiencia ✅"; S.flashMood ||= "feliz"; go("b4_si");
  } });
} };
STEPS.b3_otra = { bloque: "Experiencia", run(i) {
  const n = S.cv.experiencias.filter(x => x.puesto).length;
  // Máximo 5: con más, el CV no cabe en una o dos páginas y el reclutador se pierde lo importante
  bot(n >= 3 ? "¿Tienes otra experiencia? Con 3 o 4 basta para que tu CV quepa en una página." : "¿Tienes otra experiencia?");
  botones([["Sí", "si"], ["No", "no"]], (o, t) => { S.eco = t; go(o === "si" ? "f_exp:" + n : "b4_si"); });
  ctl.appendChild(navegacion());
} };

/* ---- Bloque 4 · Proyectos ---- */
STEPS.b4_si = { bloque: "Proyectos", run() {
  const conExp = S.cv.situacion === "Con experiencia laboral" && S.cv.experiencias.some(x => x.puesto && !R.esEstadia(x));
  const n0 = S.cv.experiencias.filter(x => x.puesto).length;
  if (!S.cv.sinExp && n0 && n0 < 5) bot("Si tienes otra experiencia, agrégala con el botón «＋ Agregar otra experiencia». Si no, sigamos con los proyectos:");
  bot(deEntrada() ? "¿Hiciste algún proyecto escolar, feria, evento o torneo? 🏆 Es opcional: para este puesto pesan más tu actitud y tu disponibilidad."
    : S.cv.sinExp ? "Tus proyectos ahora son tu mejor carta 🏆 ¿Hiciste algún proyecto escolar, integrador, concurso, feria o evento?"
    : conExp ? "¿Tienes algún proyecto relevante que quieras destacar aparte de tus empleos? Por ejemplo, un emprendimiento, una consultoría, un voluntariado o un proyecto que hayas liderado. 🏆 Es opcional: tu experiencia ya es una base sólida."
    : "¿Hiciste algún proyecto escolar, integrador, concurso, feria o evento del que te sientas orgulloso(a)? 🏆");
  const ps = S.cv.proyectos.filter(p => p.nombre); S.cv.proyectos = ps;
  listaEditable(ps, p => p.nombre, i => go("f_proy:" + i), i => { ps.splice(i, 1); pintar(); });
  // Otra experiencia se agrega desde aquí (antes era una pantalla de sí/no aparte)
  const nExp = S.cv.experiencias.filter(x => x.puesto).length, otraExp = !S.cv.sinExp && nExp && nExp < 5 ? [["＋ Agregar otra experiencia", "exp"]] : [];
  botones((ps.length ? [["Agregar otro proyecto", "si"], ["Continuar", "no"]] : [["Sí", "si"], ["No", "no"]]).concat(otraExp), (o, t) => {
    if (o === "exp") return go("f_exp:" + nExp);
    S.eco = t; go(o === "si" ? "f_proy:" + ps.length : "bl_elige"); });
  ctl.appendChild(navegacion());
} };
STEPS.b4_nombre = pasoTexto("Proyectos", { revisaAcentos: true, msg: "¿Cómo se llama el proyecto?", label: "Nombre del proyecto", get: i => proy(i).nombre, limpiar: v => v.charAt(0).toUpperCase() + v.slice(1),
  validar: (v) => R.words(v).length > 14 ? "Escribe solo el nombre del proyecto; los detalles te los pido después." : "",
  aviso: (v, i) => S.cv.proyectos.some((p, k) => k !== i && R.norm(p.nombre) === R.norm(v)) ? "Ya tienes un proyecto con ese nombre. Si es otro, toca «Continuar» otra vez." : "", set: (v, i) => { proy(i).nombre = v; }, ph: () => "Ejemplo: " + ((ejemploDe() || {}).proyecto || { nombre: "Feria de emprendimiento UT 2026" }).nombre, sig: i => "b4_desc:" + i });
STEPS.b4_desc = pasoTexto("Proyectos", { revisaAcentos: true, crece: true, msg: "¿De qué trataba? (en una línea)", label: "De qué trataba", get: i => proy(i).desc, limpiar: R.oracion,
  aviso: (v, i) => R.norm(v) === R.norm(proy(i).nombre) ? "Repetiste el nombre del proyecto. Cuenta en una línea de qué se trataba. Toca «Continuar» otra vez si así lo quieres." : (R.words(v).length > 35 ? "Es un poco largo; intenta dejarlo en una línea. Toca «Continuar» otra vez si así lo quieres." : ""), set: (v, i) => { proy(i).desc = v; }, ph: () => "Ejemplo: " + ((ejemploDe() || {}).proyecto || { desc: "Venta de productos ecológicos hechos por estudiantes" }).desc.replace(/\.$/, ""), sig: i => "b4_logro:" + i });
STEPS.b4_logro = { bloque: "Proyectos", run(i) {
  const p = proy(i);
  bot("¿Qué hiciste tú y qué se logró? (1 o 2 líneas)");
  const xl = ((ejemploDe() || {}).proyecto || {}).logro || "Diseñé la campaña en redes y vendimos 120 productos en 2 días.";
  const f = formulario(campo("Tu aporte y el resultado", `<textarea name="v" rows="3" placeholder="${e(xl.replace(/\.$/, ""))}">${e(p.logro)}</textarea>`), { ejemplo: `❌ Participé en el proyecto.<br>✅ ${e(xl)}`, onSig(f) {
    const ls = R.lineas(f.elements.v.value);
    if (!ls.length) return err(f, "Escribe al menos una línea.");
    if (ls.length > 2) return err(f, "Déjalo en 1 o 2 líneas.");
    if (pedirAcentos(f, f.elements.v)) return;
    if (pedirPrimeraPersona(f, f.elements.v, { actual: false })) return;
    const hueco = ls.find(l => /…|\.\.\./.test(l)); if (hueco) return err(f, `Completa «${R.recorta(hueco, 50)}»: cambia «…» por lo que hiciste exactamente.`);
    if (avisoLogro(f, ls, "v")) return;
    contarAlertas(ls, { actual: false }); p.logro = ls.join("\n"); S.eco = ls[0]; go("b4_otro:" + i);
  } });
  coachActividades(f.elements.v, { maxLineas: 2, actual: false });
} };
STEPS.b4_otro = { bloque: "Proyectos", run() {
  bot("¿Tienes otro proyecto?");
  botones([["Sí", "si"], ["No", "no"]], (o, t) => { S.eco = t; go(o === "si" ? "f_proy:" + S.cv.proyectos.filter(p => p.nombre).length : "bl_elige"); });
  ctl.appendChild(navegacion());
} };

/* ---- Bloque 4b · Habilidades blandas (con evidencia) ---- */
const BLANDAS = Object.keys(CFG.blandas);
const PALABRAS_BLANDAS = { "Servicio al cliente": ["actitud de servicio", "servicio al cliente", "trato amable", "atencion personalizada", "atencion al cliente"], "Comunicación": ["comunicacion"], "Trabajo en equipo": ["trabajo en equipo"], "Liderazgo": ["liderazgo", "liderar"], "Resolución de problemas": ["resolver", "resolucion de problemas", "incidencias", "quejas"], "Organización y manejo del tiempo": ["organizacion", "manejo del tiempo"], "Adaptabilidad": ["adaptabilidad", "rolar turnos"], "Negociación": ["negociacion"], "Tolerancia a la presión": ["presion"], "Iniciativa": ["proactiv", "iniciativa"] };
const PALABRAS_EXTRA = { "Negociación": ["persuasion", "persuadir", "convencer", "negociar", "cierre de ventas"], "Adaptabilidad": ["adaptacion al cambio", "adaptarse", "flexibilidad", "flexible"], "Organización y manejo del tiempo": ["atencion al detalle", "apego a normas", "apego a procedimientos", "procedimientos establecidos", "puntualidad", "planeacion", "seguimiento y control"], "Comunicación": ["expresion oral", "presentaciones", "redaccion", "reportes tecnicos y escritos"], "Trabajo en equipo": ["colaboracion", "colaborativo", "en equipo"], "Liderazgo": ["coordinar equipos", "dirigir", "a cargo de personal", "supervision de personal"], "Pensamiento crítico": ["analitic", "analisis", "toma de decisiones", "macroeconomic"], "Creatividad": ["creativ", "innovacion", "innovador"], "Iniciativa": ["autonom", "proactiv"], "Tolerancia a la presión": ["bajo presion", "metas", "objetivos de venta"], "Servicio al cliente": ["clientes", "huespedes"], "Resolución de problemas": ["solucion de problemas", "resolver"] };
function blandasDeVacante() {
  const v = vac(); if (!v) return [];
  const txt = R.norm([...(v.obligatorios || []), ...(v.deseables || []), ...(v.funciones || [])].join(" "));
  const pal = b => [...new Set([...(PALABRAS_BLANDAS[b] || []), ...(R.BLANDAS_SINONIMOS[b] || []), ...(PALABRAS_EXTRA[b] || []), R.norm(b)])];
  return BLANDAS.filter(b => pal(b).some(w => txt.includes(w))).slice(0, CFG.maxBlandas || 4);
}
STEPS.bl_elige = { bloque: "Habilidades blandas", run() {
  const sel = (S.cv.blandas || []).map(b => b.h);
  bot(`Ahora, algo que las empresas piden muchísimo: tus <b>habilidades blandas</b> 🤝 Elige hasta ${CFG.maxBlandas} en las que eres bueno(a) de verdad. Después te pediré un ejemplo de cada una.`);
  const sug0 = blandasDeVacante(), sug = sug0.length || !deEntrada() ? sug0 : BLANDAS_ENTRADA.filter(b => BLANDAS.includes(b));
  if (!sug0.length && sug.length) bot(`🎯 En puestos de entrada suelen valorar: <b>${e(sug.join(", "))}</b>. Las marqué con una estrella.`, "", "guino");
  else if (sug.length) bot(`🎯 La vacante busca, sobre todo: <b>${e(sug.join(", "))}</b>. Las marqué con una estrella.`, "", "guino");
  const d = document.createElement("div"); d.className = "cv-opts cv-bl"; d.setAttribute("role", "group"); d.setAttribute("aria-label", "Habilidades blandas");
  const orden = [...sug, ...BLANDAS.filter(b => !sug.includes(b))];
  d.innerHTML = orden.map((b, i) => `<button class="chip-btn" type="button" style="--i:${i}" aria-pressed="${sel.includes(b)}" data-b="${e(b)}"><span aria-hidden="true">${(GUIA[b] || {}).icono || "⭐"}</span>${e(b)}${sug.includes(b) ? ' <span class="cv-star-ic" title="La pide la vacante">★</span>' : ""}</button>`).join("");
  ctl.appendChild(d);
  const cnt = document.createElement("p"); cnt.className = "cv-sub"; ctl.appendChild(cnt);
  const contar = () => { const n = d.querySelectorAll('[aria-pressed="true"]').length; cnt.textContent = `${n} de ${CFG.maxBlandas} elegidas`; };
  const orden1 = [...sel];   // el orden en que el estudiante las elige es el orden en que se le piden los ejemplos
  const f = formulario("", { onSig(f) {
    const marcadas = [...d.querySelectorAll('[aria-pressed="true"]')].map(b => b.dataset.b);
    const elegidas = [...orden1.filter(h => marcadas.includes(h)), ...marcadas.filter(h => !orden1.includes(h))];
    if (!elegidas.length) return err(f, "Elige al menos una. Todos tenemos alguna. 😉");
    S.cv.blandas = elegidas.map(h => (S.cv.blandas || []).find(b => b.h === h) || { h, ej: "" });
    S.eco = elegidas.join(", "); go("bl_ej:0");
  } });
  d.addEventListener("click", ev => {
    const b = ev.target.closest("[data-b]"); if (!b) return;
    const on = b.getAttribute("aria-pressed") === "true", n = d.querySelectorAll('[aria-pressed="true"]').length;
    if (!on && n >= CFG.maxBlandas) return err(f, `Elige máximo ${CFG.maxBlandas}: las que mejor te describen.`);
    err(f, ""); b.setAttribute("aria-pressed", String(!on)); contar(); sonar("tick");
    const h = b.dataset.b; if (on) orden1.splice(orden1.indexOf(h), 1); else orden1.push(h);
  });
  contar();
} };
STEPS.bl_ej = { bloque: "Habilidades blandas", run(i) {
  const b = S.cv.blandas[i]; if (!b) return go("b5_tools");
  const g = GUIA[b.h] || {};
  bot(`<span class="cv-reqn">${g.icono || "⭐"} Habilidad ${i + 1} de ${S.cv.blandas.length}</span><b>${e(b.h)}</b>: ${e(g.pregunta || "cuéntame una vez en que lo demostraste.")} En una línea; un hecho dice más que un adjetivo. 💡`);
  const f = formulario(campo(`Tu ejemplo de ${e(b.h.toLowerCase())}`, `<textarea name="v" rows="3" placeholder="${e(ejemploBlanda(b.h))}">${e(b.ej)}</textarea>`, conExperiencia() ? "Puede ser de tu trabajo actual o de uno anterior, un proyecto que coordinaste o un voluntariado." : "Puede ser de la escuela, tu estadía, un trabajo, un proyecto, un voluntariado o el negocio familiar."), {
    ejemplo: `❌ «Soy muy bueno(a) en ${e(b.h.toLowerCase())}».<br>✅ ${e(ejemploBlanda(b.h))}<br><small>📍 Situación · 🛠️ Tu acción · 🏆 Resultado</small>`,
    extra: '<button class="cv-link" type="button" data-omit>Quitar esta habilidad</button>',
    onSig(f) {
      const v = R.oracion(f.elements.v.value.replace(/\s+/g, " "));
      if (!v) return err(f, "Escribe tu ejemplo o toca «Quitar esta habilidad».");
      const c = medir();
      const rep = S.cv.blandas.find((o, k) => k !== i && o.ej && R.norm(o.ej) === R.norm(v));
      if (rep && avisoUnaVez(f, "r", v, `Es el mismo ejemplo que usaste en «${rep.h}». Un ejemplo distinto para cada habilidad convence más. Toca «Continuar» otra vez si quieres dejarlo.`)) return;
      const inc = c.tips.find(x => x.clave === "incoherente");
      if (inc) return err(f, `${inc.msg} Escribe una situación real donde tu ${b.h.toLowerCase()} haya ayudado a alguien o a tu equipo.`);
      if (c.nivel <= 1) return err(f, `Tu ejemplo todavía no demuestra tu ${b.h.toLowerCase()} 🙂 Cuéntame dónde pasó, qué hiciste tú y cómo terminó (las pistas de arriba te ayudan). Si no tienes un ejemplo, toca «Quitar esta habilidad».`);
      if (pedirAcentos(f, f.elements.v)) return;
      c.tips.filter(x => !x.opcional).forEach(x => leccion(x.clave)); if (c.nivel < 3) leccion("star");
      b.ej = v; S.eco = v;
      if (c.nivel === 3) S.flash = c.star.dato ? "🏆 ¡Ejemplo de reclutador! Tiene situación, acción, resultado y hasta un dato." : "🏆 ¡Ejemplo de reclutador! Tiene situación, acción y resultado.";
      go(i + 1 < S.cv.blandas.length ? "bl_ej:" + (i + 1) : "b5_tools");
    } });
  const medir = coachEjemplo(f.elements.v, b.h);
  f.querySelector("[data-omit]").addEventListener("click", () => {
    S.cv.blandas.splice(i, 1);
    if (!S.cv.blandas[i]) { go(S.cv.blandas.length ? "b5_tools" : "bl_elige"); return; }
    guardar(); pintar();
  });
} };

/* ---- Bloque 5 · Habilidades e idiomas ---- */
STEPS.b5_tools = { bloque: "Habilidades", run() {
  bot("Ahora tus habilidades técnicas 🧰 ¿Qué programas, herramientas o inteligencias artificiales dominas? Agrega solo las que podrías demostrar en una entrevista.");
  // De los requisitos que dijo tener, solo los que son herramientas o conocimientos (no carrera, años, horario, residencia ni licencia)
  // Lo que pide la vacante y puede ir en Habilidades: herramientas y conocimientos, nunca experiencia, escolaridad ni lo que ya agregó
  // («Experiencia en despacho contable» no es una herramienta; «facturación» ya está en «Facturación electrónica (CFDI)»)
  const yaTiene = h => (S.cv.skills || []).some(s => R.norm(s).includes(R.norm(h)) || R.norm(h).includes(R.norm(s)));
  const deVac = [...new Set(reqsDe(vac()).filter(x => S.req[x.r] !== "no" && R.tipoReq(x.r) === "habilidad" && !R.idiomaReq(x.r) && !/^(experiencia|anos|años|\d)/i.test(R.limpiaReq(x.r).trim()))
    .flatMap(x => { const hs = R.herramientasEn(x.r); return hs.length ? hs : [R.limpiaReq(x.r).replace(/^(manejo|uso|dominio|conocimientos?)\s+(de|del|en)\s+/i, "")].filter(r => r.split(" ").length <= 4 && !BLANDAS.some(b => R.norm(r).includes(R.norm(b)))); }))]
    .filter(h => !yaTiene(h)).map(h => h.charAt(0).toUpperCase() + h.slice(1));
  const usos = document.createElement("div");
  const pintarUsos = () => {
    if (!tieneIA()) { usos.innerHTML = ""; S.cv.usosIA = []; return; }
    const sel = S.cv.usosIA || [];
    usos.innerHTML = `<div class="cv-ia"><b>🤖 ¡Bien! ¿Para qué usas la IA?</b>${porQue("ia")}<p class="muted" style="font-size:.8rem;margin:2px 0 6px">Elige hasta 3. Se agrega a tu CV y demuestra que la usas con criterio.</p>
      <div class="cv-opts">${CFG.usosIA.map(u => `<button class="chip-btn" type="button" aria-pressed="${sel.includes(u)}" data-u="${e(u)}">${e(u)}</button>`).join("")}</div></div>`;
  };
  usos.addEventListener("click", ev => {
    const b = ev.target.closest("[data-u]"); if (!b) return;
    const u = b.dataset.u, a = S.cv.usosIA ||= [], k = a.indexOf(u);
    if (k >= 0) a.splice(k, 1); else if (a.length < 3) a.push(u);
    pintarUsos();
  });
  ctl.appendChild(etiquetas(S.cv.skills, { extra: { titulo: "Lo pide la vacante (agrégalo solo si lo dominas)", lista: deVac }, alCambiar: pintarUsos }));
  ctl.appendChild(usos); pintarUsos();
  formulario("", { onSig() { if (S.cv.skills.length) S.eco = S.cv.skills.join(", "); if (tieneIA()) leccion("ia"); go("f_extras"); } });
} };
/* Agregar idioma, curso u otro estudio: lo usan la ficha de Extras y las pantallas de edición. Devuelven true si se agregó. */
const htmlIdioma = () => `<div class="cv-row2">${campo("Idioma", inTxt("id", "", { ph: "Inglés" }))}${campo("Nivel o certificación", `<select name="niv"><option value="">Nivel</option>${CFG.nivelesIdioma.map(n => `<option>${n}</option>`).join("")}<option value="__cert">Tengo certificación</option></select>`)}</div>
    <div data-cert hidden>${campo("Certificación", inTxt("cert", "", { ph: "Ejemplo: TOEFL ITP 520" }))}</div>
    <button class="btn btn-ghost" type="button" data-addid style="justify-self:start">Agregar idioma</button>`;
const htmlCurso = () => campo("Nombre del curso o certificación", inTxt("n", "")) + `<div class="cv-row2">${campo("Institución", inTxt("i", ""))}${campo("Año", inTxt("a", "", { ph: "aaaa" }))}</div>
    <button class="btn btn-ghost" type="button" data-addc style="justify-self:start">Agregar curso</button>`;
const htmlEstudio = () => campo("Estudio, curso largo o carrera", inTxt("t", "", { ph: "Ejemplo: Bachillerato técnico en Contabilidad" })) + `<div class="cv-row2">${campo("Institución", inTxt("ins", ""))}${campo("Año de término", inTxt("fin", "", { ph: "aaaa" }))}</div>
    <button class="btn btn-ghost" type="button" data-adde style="justify-self:start">Agregar estudio</button>`;
function agregarIdioma(f) {
  const id = R.idiomaPropio(f.elements.id.value.trim()), nv = f.elements.niv.value === "__cert" ? f.elements.cert.value.trim() : f.elements.niv.value;
  if (!id || !nv) return err(f, "Escribe el idioma y elige el nivel."), false;
  if (/^espa[ñn]ol$/i.test(id) && nv !== "Nativo") return err(f, "Si el español es tu lengua materna, no hace falta agregarlo."), false;
  if (S.cv.idiomas.some(x => R.norm(x.idioma) === R.norm(id))) return err(f, "Ya agregaste ese idioma."), false;
  if (nv === "Nativo" && !/^espa/i.test(id) && !(f.elements.nat && f.elements.nat.checked)) {
    if (!f.elements.nat) f.querySelector("[data-addid]").insertAdjacentHTML("beforebegin", `<label class="cv-check" data-nat><input type="checkbox" name="nat"> Sí, el ${e(id.toLowerCase())} es mi lengua materna (lo aprendí en casa desde niño o niña)</label>`);
    return err(f, `«Nativo» significa que el ${id.toLowerCase()} es tu lengua materna. Si lo aprendiste en la escuela o en un curso, elige tu nivel (A1 a C2). Si de verdad es tu lengua materna, marca la casilla.`), false;
  }
  S.cv.idiomas.push({ idioma: id, nivel: nv }); S.eco = `${id} (${nv})`;
  if (/^(B2|C1|C2)$/.test(nv) || f.elements.niv.value === "__cert") S.flash = `¡Un ${id.toLowerCase()} ${nv} suma muchísimo! 🌎 Prepárate: pueden hacerte parte de la entrevista en ese idioma.`;
  return true;
}
function agregarCurso(f) {
  const n = f.elements.n.value.trim(); if (!n) return err(f, "Escribe el nombre del curso."), false;
  if (pedirAcentos(f, [f.elements.n, f.elements.i])) return false;
  const a = f.elements.a.value.trim(); if (a && (!/^(19|20)\d{2}$/.test(a) || +a > ANIO)) return err(f, "Escribe un año válido de 4 dígitos."), false;
  S.cv.certs.push({ nombre: R.oracion(n), inst: R.titulo(f.elements.i.value.trim()), anio: a }); S.eco = n; return true;
}
function agregarEstudio(f) {
  const t = f.elements.t.value.trim(); if (!t) return err(f, "Escribe el nombre del estudio."), false;
  if (pedirAcentos(f, [f.elements.t, f.elements.ins])) return false;
  const fin = f.elements.fin.value.trim(); if (fin && !/^(19|20)\d{2}$/.test(fin)) return err(f, "Escribe el año con 4 dígitos, por ejemplo 2022."), false;
  if (fin && +fin > ANIO + 6) return err(f, "Revisa el año de término: está muy lejos."), false;
  if (R.norm(t).includes(R.norm(S.cv.carrera || "~")) && /ut|tecnol/i.test(f.elements.ins.value) && avisoUnaVez(f, "x", t, "Tu carrera en la UT Cancún ya aparece en Educación. Aquí van solo otros estudios. Toca «Agregar estudio» otra vez si es diferente.")) return false;
  S.cv.estudios.push({ titulo: R.oracion(t), institucion: R.titulo(f.elements.ins.value.trim()), fin }); S.eco = t; return true;
}
const conectarIdioma = f => { f.elements.niv.addEventListener("change", () => { f.querySelector("[data-cert]").hidden = f.elements.niv.value !== "__cert"; });
  f.querySelector("[data-addid]").addEventListener("click", () => { if (agregarIdioma(f)) pintar(); }); };

/* ---- Extras: idiomas, cursos y otros estudios en una sola ficha (todo opcional) ---- */
STEPS.f_extras = { bloque: "Habilidades", run() {
  bot("Ya casi terminamos 🙌 ¿Tienes algo de esto? Todo es opcional: abre solo lo que aplique.");
  const lista = (xs, t) => xs.length ? `<div class="cv-list">${xs.map((x, i) => `<div class="cv-item"><span>${e(t(x))}</span><button type="button" data-q="${i}" aria-label="Quitar">Quitar</button></div>`).join("")}</div>` : "";
  // Lo que el estudiante iba escribiendo se conserva al agregar o quitar algo en otra sección
  const B = S.extrasBorrador || {}, CAMPOS = { id: ["id", "niv", "cert"], c: ["n", "i", "a"], e: ["t", "ins", "fin"] };
  const conTexto = k => CAMPOS[k].some(x => x !== "niv" && (B[x] || "").trim());
  const ab = new Set([S.extrasAbierta, ...Object.keys(CAMPOS).filter(conTexto)].filter(Boolean));
  const sec = (k, tit, xs, t, html) => `<details class="cv-tools-ficha" data-sec="${k}"${ab.has(k) ? " open" : ""}><summary>${tit}${xs.length ? ` (${xs.length})` : ""}</summary>${lista(xs, t)}${html}</details>`;
  const f = formulario(
    sec("id", "🌎 Idiomas", S.cv.idiomas, x => `${x.idioma} (${x.nivel})`, htmlIdioma()) +
    sec("c", "📜 Cursos y certificaciones", S.cv.certs, x => `${x.nombre}${x.inst ? " · " + x.inst : ""}${x.anio ? " · " + x.anio : ""}`, htmlCurso()) +
    sec("e", "🎓 Otros estudios (bachillerato técnico, otra carrera…)", S.cv.estudios, x => `${x.titulo}${x.institucion ? " · " + x.institucion : ""}`, htmlEstudio()),
    { onSig(f) {
      const NOM = { id: ["Idiomas", "Agregar idioma", "id"], c: ["Cursos y certificaciones", "Agregar curso", "n"], e: ["Otros estudios", "Agregar estudio", "t"] };
      const k = Object.keys(NOM).find(k => f.elements[NOM[k][2]].value.trim());
      if (k) { const d = f.querySelector(`[data-sec="${k}"]`), el = f.elements[NOM[k][2]]; d.open = true;
        err(f, `Escribiste «${R.recorta(el.value.trim(), 30)}» en ${NOM[k][0]} y no lo agregaste: presiona «${NOM[k][1]}» o borra el campo.`);
        el.scrollIntoView({ block: "center", behavior: "smooth" }); el.focus({ preventScroll: true }); return; }
      S.extrasAbierta = ""; S.extrasBorrador = null; go(deEntrada() ? "f_dispo" : sigReq());
    } });
  Object.entries(B).forEach(([k, v]) => { if (f.elements[k] && v != null) f.elements[k].value = v; });
  if (f.elements.niv.value === "__cert") f.querySelector("[data-cert]").hidden = false;
  const guardar = (limpia) => { const b = {}; Object.values(CAMPOS).flat().forEach(x => { if (f.elements[x]) b[x] = f.elements[x].value; }); (CAMPOS[limpia] || []).forEach(x => b[x] = ""); S.extrasBorrador = b; };
  const listas = { id: S.cv.idiomas, c: S.cv.certs, e: S.cv.estudios };
  f.addEventListener("click", ev => { const q = ev.target.closest("[data-q]"); if (!q) return; const k = q.closest("[data-sec]").dataset.sec; guardar(); listas[k].splice(+q.dataset.q, 1); S.extrasAbierta = k; pintar(); });
  f.elements.niv.addEventListener("change", () => { f.querySelector("[data-cert]").hidden = f.elements.niv.value !== "__cert"; });
  f.querySelector("[data-addid]").addEventListener("click", () => { if (agregarIdioma(f)) { guardar("id"); S.extrasAbierta = "id"; pintar(); } });
  f.querySelector("[data-addc]").addEventListener("click", () => { if (agregarCurso(f)) { guardar("c"); S.extrasAbierta = "c"; pintar(); } });
  f.querySelector("[data-adde]").addEventListener("click", () => { if (agregarEstudio(f)) { guardar("e"); S.extrasAbierta = "e"; pintar(); } });
} };
STEPS.f_dispo = { bloque: "Habilidades", run() {
  bot("¿Qué horarios puedes cubrir? 🕒 En puestos de entrada y medio tiempo es de lo primero que mira el reclutador. Lo pongo en una sola línea de tu perfil, sin horas exactas: esas se acuerdan en la entrevista.");
  const sel = new Set(S.cv.disponibilidad || []);
  const d = document.createElement("div"); d.className = "cv-opts cv-bl"; d.setAttribute("role", "group"); d.setAttribute("aria-label", "Disponibilidad de horario");
  d.innerHTML = DISPONIBILIDAD.map((x, i) => `<button class="chip-btn" type="button" style="--i:${i}" aria-pressed="${sel.has(x)}" data-d="${e(x)}">${e(x)}</button>`).join("");
  ctl.appendChild(d);
  d.addEventListener("click", ev => { const b = ev.target.closest("[data-d]"); if (!b) return; const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); });
  formulario("", { textoSig: "Continuar", onSig(f) {
    const elegidas = [...d.querySelectorAll('[aria-pressed="true"]')].map(b => b.dataset.d);
    if (!elegidas.length) return err(f, "Elige al menos un horario. Si de verdad prefieres no ponerla, toca «Prefiero no ponerla».");
    S.cv.disponibilidad = DISPONIBILIDAD.filter(x => elegidas.includes(x)); S.eco = S.cv.disponibilidad.join(", ");
    if (S.cv.perfilEditado) S.cv.perfil = ponDispo(S.cv.perfil);
    go(sigReq());
  } });
  const no = document.createElement("button"); no.type = "button"; no.className = "cv-link"; no.textContent = "Prefiero no ponerla"; ctl.appendChild(no);
  no.addEventListener("click", () => { S.cv.disponibilidad = []; if (S.cv.perfilEditado) S.cv.perfil = ponDispo(S.cv.perfil); S.eco = "Prefiero no ponerla"; go(sigReq()); });
} };
STEPS.b5_idioma = { bloque: "Habilidades", run() {
  bot("¿Hablas otro idioma? 🌎 <span class='muted' style='font-size:.84rem'>A1-A2 básico · B1-B2 intermedio · C1-C2 avanzado</span>");
  listaEditable(S.cv.idiomas, x => `${x.idioma} (${x.nivel})`, null, i => { S.cv.idiomas.splice(i, 1); pintar(); });
  const f = formulario(htmlIdioma(), { textoSig: S.cv.idiomas.length ? "Continuar" : "No, continuar", onSig(f) {
    if (f.elements.id.value.trim()) return err(f, "Presiona «Agregar idioma» para guardarlo, o borra el campo.");
    go("b5_cert");
  } });
  conectarIdioma(f);
} };
STEPS.b5_cert = { bloque: "Habilidades", run() {
  bot("¿Tienes certificaciones o cursos? 📜 Los gratuitos en línea también cuentan.");
  listaEditable(S.cv.certs, x => `${x.nombre}${x.inst ? " · " + x.inst : ""}${x.anio ? " · " + x.anio : ""}`, null, i => { S.cv.certs.splice(i, 1); pintar(); });
  const f = formulario(htmlCurso(), { textoSig: S.cv.certs.length ? "Continuar" : "No, continuar", onSig(f) {
    if (f.elements.n.value.trim()) return err(f, "Presiona «Agregar curso» para guardarlo, o borra el campo.");
    go(sigReq());
  } });
  f.querySelector("[data-addc]").addEventListener("click", () => { if (agregarCurso(f)) pintar(); });
} };

/* ---- Bloque 6 · Contacto ---- */
STEPS.b6_ciudad = { bloque: "Sobre ti", run() {
  bot("¿En qué ciudad y estado vives? 📍 No pongas tu dirección completa.");
  const f = formulario(campo("Ciudad y estado", inTxt("v", S.cv.ciudad, { ph: "Cancún, Q. Roo", ac: "address-level2" })), { onSig(f) {
    const ce = R.ciudadEstado(f.elements.v.value), v = ce.texto; if (!v) return err(f, "Escribe tu ciudad y estado.");
    if (ce.falta && avisoUnaVez(f, "s", v, `Agrega tu estado, por ejemplo: «${v}, Yucatán». Si así está bien, toca «Continuar» otra vez.`)) return;
    if (R.pareceDireccion(v)) { leccion("direccion"); return err(f, "Quita la calle, el número y el código postal: basta con tu ciudad y estado."); }
    S.cv.ciudad = v; S.eco = v; go("b6_tel");
  } });
  const box = document.createElement("div"); f.elements.v.insertAdjacentElement("afterend", box);
  const chk = () => { box.innerHTML = R.pareceDireccion(f.elements.v.value) ? `<div class="cv-alert">Parece una dirección completa. Basta con tu ciudad y estado.${porQue("direccion")}</div>` : ""; };
  f.elements.v.addEventListener("input", chk); chk();
} };
STEPS.b6_tel = pasoTexto("Sobre ti", { msg: "¿Cuál es tu teléfono o WhatsApp? 📱", label: "Teléfono (10 dígitos)", type: "tel", get: () => S.cv.tel, ph: "998 123 4567", sig: "b6_correo",
  limpiar: v => { const d = v.replace(/\D/g, "").replace(/^52(?=\d{10}$)/, "").replace(/^521(?=\d{10}$)/, ""); return d.length === 10 ? d.replace(/(\d{3})(\d{3})(\d{4})/, "$1 $2 $3") : v; },
  set: v => { S.cv.tel = v; }, validar: v => v.replace(/\D/g, "").length !== 10 ? "Escribe un número de 10 dígitos, sin lada internacional." : "" });
STEPS.b6_correo = { bloque: "Sobre ti", run() {
  bot("¿Cuál es tu correo? ✉️");
  const f = formulario(campo("Correo", inTxt("v", S.cv.correo, { type: "email", ph: "nombre.apellido@gmail.com", ac: "email" })), { onSig(f) {
    const v = f.elements.v.value.trim().toLowerCase(); if (!R.EMAIL_RX.test(v) || v.match(R.EMAIL_RX)[0] !== v) return err(f, "Revisa tu correo: debe verse como nombre@dominio.com");
    const sug = R.correoSugerido(v); if (sug) return err(f, `Parece que tu correo tiene un error: ¿es ${sug}? Toca «Usar este correo» o escríbelo de nuevo. Si está mal, las empresas no podrán responderte.`);
    if (/@(example|ejemplo|test|prueba)\./.test(v) || /^(correo|ejemplo|test|prueba|nombre|nombre\.apellido)@/.test(v)) return err(f, "Parece un correo de ejemplo. Escribe tu correo real.");
    if (R.correoPocoProfesional(v)) { leccion("correo"); if (avisoUnaVez(f, "c", v, `Tu correo «${v}» puede hacer que un reclutador no te tome en serio. Te recomiendo crear uno gratis con tu nombre (por ejemplo, nombre.apellido@gmail.com). Si por ahora quieres usar este, toca «Continuar» otra vez; tu calificación quedará por debajo de 70 hasta que lo cambies.`)) return; }
    S.cv.correo = v; S.eco = v; go("b6_link");
  } });
  const box = document.createElement("div"); f.elements.v.insertAdjacentElement("afterend", box);
  const chk = () => { const v = f.elements.v.value, sug = v.includes("@") && R.correoSugerido(v);
    box.innerHTML = (sug ? `<div class="cv-alert">¿Quisiste decir <b>${e(sug)}</b>? <button type="button" class="cv-fix" data-sug="${e(sug)}">Usar este correo</button></div>` : "") +
      (v.includes("@") && R.correoPocoProfesional(v) ? `<div class="cv-alert">Tip: un correo con tu nombre se ve más profesional.${porQue("correo")}</div>` : ""); };
  box.addEventListener("click", ev => { const b = ev.target.closest("[data-sug]"); if (b) { f.elements.v.value = b.dataset.sug; chk(); f.elements.v.focus(); } });
  f.elements.v.addEventListener("input", chk); chk();
} };
STEPS.b6_link = pasoTexto("Sobre ti", { msg: () => `¿Tienes LinkedIn o portafolio? (opcional)${/egresad|experiencia/i.test(S.cv.situacion) ? " A los reclutadores les ayuda mucho a conocerte. 🔗" : ""}`, label: "Enlace (opcional)", type: "url", get: () => S.cv.link, set: v => { S.cv.link = v; }, ph: "linkedin.com/in/tu-nombre", opcional: true, sig: "b7_perfil",
  limpiar: R.normalizarLink, validar: v => /^https:\/\/[^\s.]+\.\S+/.test(v) ? "" : "Revisa el enlace; por ejemplo: linkedin.com/in/tu-nombre" });

/* ---- Bloque 7 · Perfil ---- */
STEPS.b7_perfil = { bloque: "Perfil", run() {
  if (!S.cv.perfilEditado || !S.cv.perfil) S.cv.perfil = perfilAuto();
  bot(`Con todo lo que me contaste redacté tu perfil profesional ✍️ Léelo y ajústalo a tu manera, ${nom()}:`);
  const f = formulario(campo("Perfil profesional", `<textarea name="v" rows="6">${e(S.cv.perfil)}</textarea>`), { ejemplo: "✅ " + e((ejemploDe() || {}).perfil || "Estudiante de TSU en Negocios y Mercadotecnia en la UT Cancún, con manejo de Canva, Excel y ChatGPT. Destaco en comunicación y trabajo en equipo. Gestioné 2 cuentas de Instagram con un calendario mensual."),
    extra: S.cv.perfilEditado ? '<button class="cv-link" type="button" data-regen>Volver a redactarlo</button>' : "", onSig(f) {
    const v = R.oracion(f.elements.v.value) + "."; if (v.length < 3) return err(f, "Tu perfil no puede quedar vacío.");
    if (pedirAcentos(f, f.elements.v)) return;
    if (R.words(v).length > 60) leccion("perfil");
    const g = R.GENERICAS.find(x => R.norm(v).includes(R.norm(x)) && !R.norm(S.cv.perfil).includes(R.norm(x)));
    if (g && avisoUnaVez(f, "p", v, `«${g}» aparece en casi todos los CV. Mejor deja que tus ejemplos lo demuestren. Toca «Continuar» otra vez si quieres dejarlo.`)) return;
    if (v !== S.cv.perfil) S.cv.perfilEditado = true; S.cv.perfil = v; S.eco = "¡Listo mi perfil!"; go("b8_preview");
  } });
  const re = f.querySelector("[data-regen]"); if (re) re.addEventListener("click", () => { S.cv.perfilEditado = false; S.cv.perfil = ""; pintar(); });
  const box = document.createElement("div"); f.elements.v.closest("label").insertAdjacentElement("afterend", box);
  const chk = () => { const n = R.words(f.elements.v.value).length; box.innerHTML = `<div class="cv-count ${n > 60 ? "over" : ""}"><i style="--p:${Math.min(100, n / 60 * 100)}%"></i><span>${n} de 60 palabras</span></div>` + (n > 60 ? `<div class="cv-alert">Tu perfil se lee mejor en 2 o 3 líneas.${porQue("perfil")}</div>` : ""); };
  f.elements.v.addEventListener("input", chk); chk();
} };

/* ---- Bloque 8 · Vista previa, revisión de calidad y descarga ---- */
STEPS.b8_preview = { bloque: "Tu CV", run() {
  { const v0 = vac(); if (v0 && sinGenero(S.cv.objetivo) === sinGenero(v0.puesto)) S.cv.objetivo = puestoVac(v0); }   // título en el género de la persona
  if (!S.cv.perfilEditado) S.cv.perfil = perfilAuto();   // el perfil automático se actualiza con cada cambio
  const v = vac(), q = calidad();
  bot(q.score >= 75 ? `¡Tu CV está casi listo, ${nom()}! 📄 Así quedará:` : `Aquí está tu CV, ${nom()} 📄 Ya tiene forma; abajo te digo con honestidad cómo va y qué lo haría crecer.`, "", q.score >= 75 ? "fiesta" : "feliz");
  ancla = bloque(`<div class="cv-preview" aria-label="Vista previa de tu CV">${DX.vistaPrevia(S.cv, v)}</div>`);
  if (v && DX.reordena && DX.reordena(S.cv, v)) bot("📌 Ordené las actividades de cada trabajo para que el reclutador vea primero lo que pide la vacante. Tu texto no cambió, solo el orden.");
  const qb = bloque(qaHTML(q, { titulo: "Revisión de Carlos Veraza", editable: true }));
  qb.addEventListener("click", ev => {
    const a = ev.target.closest("[data-ir]"), s = ev.target.closest("[data-add-skill]");
    if (a) { const [id] = q.mejoras[+a.dataset.ir].ir.split("|"); editar(id); }
    if (s) { S.cv.skills.push(s.dataset.addSkill); S.flash = `Listo, agregué «${e(s.dataset.addSkill)}» a tus habilidades. ✅`; S.flashMood = "feliz"; ultimo = ""; pintar(); }
    if (ev.target.closest("[data-acentos]")) { corregirTodo(); if (!S.cv.perfilEditado) S.cv.perfil = perfilAuto(); S.flash = "¡Listo! Corregí los acentos en todo tu CV. ✨"; S.flashMood = "fiesta"; ultimo = ""; pintar(); }
  });
  if ((q.faltas.length && !ortoConfirmada(q)) || q.sensibles.length) bot(`Puedes descargarlo cuando quieras. Solo te cuento: para postularte desde aquí tu CV no debe tener <b>faltas de ortografía</b> ni <b>datos personales sensibles</b> (CURP, RFC, NSS o tu dirección completa). Con los «Corregir» de arriba lo arreglas rápido. 😉`, "", "guino");
  else if (q.score < MIN_POSTULAR) bot(`Ya puedes postularte. Te recomiendo llegar a <b>${MIN_POSTULAR} puntos</b> o más con los «Corregir» de arriba: así compites mejor. 😉`, "", "guino");
  if (v && v.deEntrada) bot(valoranHTML(v));
  if (v && reqsDe(v).length) { autoReqs(); bot(matchHTML(R.matchVacante(v, { texto: DX.textoPlano(S.cv, v), respuestas: S.req, modelo: { blandas: S.cv.blandas || [] } }))); }
  const ap = aprendiste(); if (ap) bloque(ap);
  const ed = document.createElement("p"); ed.className = "cv-sub"; ed.textContent = "¿Quieres editar algo?"; ctl.appendChild(ed);
  botones(SECCIONES.map((x, k) => [x[0], k]), k => { S.editando = ""; S.editSolo = null; go("ed_sec:" + k); });
  const d = document.createElement("div"); d.className = "cv-nav";
  d.innerHTML = `<button class="btn btn-ghost" type="button" data-nav="atras">Anterior</button><span class="grow"></span><button class="btn btn-primary cv-big" type="button" data-dl>${ICON.dl}Descargar mi CV (.docx)</button>`;
  d.querySelector("[data-nav]").addEventListener("click", atras);
  d.querySelector("[data-dl]").addEventListener("click", async ev => { if (await descargar(ev.currentTarget)) { S.celebrar = true; go("cierre"); } });
  ctl.appendChild(d);
} };

/* ---- «Mejorarlo con Carlos» desde la revisión de un archivo ----
   · CV hecho con Carlos (marca de agua): solo se corrige lo que falta (requisitos de la vacante y avisos de la vista previa).
   · CV con otro formato: se pasa al diseño de Carlos, rescatando lo esencial del archivo para no empezar de cero. */
const listaRescate = c => [c.nombreCompleto && "tu nombre", (c.correo || c.tel) && "tu contacto", c.perfil && "tu perfil", c.experiencias.length && `${c.experiencias.length} ${c.experiencias.length === 1 ? "experiencia" : "experiencias"}`, c.proyectos.length && "tus proyectos", c.skills.length && "tus herramientas", c.idiomas.length && "tus idiomas"].filter(Boolean);
function mejorarConCarlos(v, confirmado) {
  const imp = S.revImport;
  if (S.revCarlos && cvGuardado()) {
    // Lo hizo con Carlos en este dispositivo: se usa su CV guardado y se va directo a lo que falta
    S.modo = v ? "otra" : "crear"; if (v) elegirVacante(v);
    S.flash = "Reconocí tu CV: lo hicimos juntos 🙌 Vamos solo a lo que le falta; en la vista previa te marco qué corregir y lo editas con un toque."; S.flashMood = "feliz";
    return go(v && reqsDe(v).length ? "vac_resumen" : "b8_preview");
  }
  if (!imp) { S.modo = "crear"; if (!S.cv.situacion) S.cv.situacion = S.sitRev; if (v) S.cv.objetivo = puestoVac(v); return go(v && reqsDe(v).length ? "vac_resumen" : "f_datos"); }
  if (cvGuardado() && !confirmado) return go("rev_imp_conf");
  const vid = v ? idDe(v) : "";
  cvLimpio(); Object.assign(S.cv, JSON.parse(JSON.stringify(imp)), { situacion: S.sitRev || S.cv.situacion });
  if (v) { S.vacId = vid; elegirVacante(v); }
  const rescate = listaRescate(S.cv);
  if (S.revCarlos) {
    // Hecho con Carlos en otro dispositivo: con lo recuperado, directo a lo que falta
    S.terminado = true; S.modo = v ? "otra" : "crear";
    S.flash = `Reconocí tu CV: lo hiciste con Carlos 🙌 Recuperé ${rescate.join(", ") || "lo que pude"}. Revisa la vista previa: te marco solo lo que falta.`; S.flashMood = "feliz";
    return go(v && reqsDe(v).length ? "vac_resumen" : "b8_preview");
  }
  S.modo = "crear";
  S.flash = rescate.length ? `Rescaté de tu archivo ${rescate.join(", ")} ✨ Ya están prellenados: en cada paso revísalos, corrígelos y completa lo que falte.` : "No pude rescatar datos de tu archivo, así que lo armamos juntos desde el principio. 🙂";
  S.flashMood = "feliz"; go("f_datos");
}
STEPS.rev_imp_conf = { bloque: "Resultado", run() {
  const v = vac();
  bot(`Ya tienes un CV de Carlos guardado aquí, ${nom()} 📄 ¿Con cuál trabajamos?`, "", "piensa");
  botones([["📄 Con el archivo que acabo de subir (reemplaza el guardado)", "subido"], ["✍️ Con mi CV guardado de Carlos", "guardado"]], o => {
    if (o === "subido") return mejorarConCarlos(v, true);
    S.modo = v ? "otra" : "crear"; if (v) elegirVacante(v); go(v && reqsDe(v).length ? "vac_resumen" : "b8_preview");
  }, { col: true });
  ctl.appendChild(navegacion());
} };

/* ---- Editar desde la vista previa: se elige la sección y luego el dato; al guardarlo, regresa a la vista previa ---- */
// Inicia la edición de un paso; «extra» son los pasos que siguen siendo parte de la misma edición
const SIGUE_EDICION = { b2_carrera: ["b2_nivel", "b2_tsu", "b2_egreso"], b2_nivel: ["b2_tsu", "b2_egreso"], b2_otros: ["b2_est"], b3_intro: ["f_exp", "b3_tipo", "b3_puesto", "b3_empresa", "b3_ciudad", "b3_fechas", "b3_acts", "b3_tools", "b3_otra"],
  b4_si: ["f_proy", "b4_nombre", "b4_desc", "b4_logro", "b4_otro"], bl_elige: ["bl_ej"] };
function editar(id, extra = []) { S.editando = ""; S.editSolo = [id, ...extra, ...(SIGUE_EDICION[base(id)] || [])]; go(id); }
const SECCIONES = [
  ["👋 Sobre ti", () => [["Tus datos y contacto", "f_datos"], ["Puesto que buscas", "b1_obj"]]],
  ["🎓 Educación", () => [["Carrera, etapa y egreso", "f_edu"], ["Otros estudios", "b2_otros", ["b2_est"]]]],
  ["💼 Experiencia", () => [...S.cv.experiencias.map((x, i) => x.puesto ? [`${R.esEstadia(x) ? "🎓 " : ""}${x.puesto} · ${x.empresa}`, "ed_exp:" + i] : null).filter(Boolean), ["➕ Agregar otra experiencia", "f_exp:" + S.cv.experiencias.filter(x => x.puesto).length, ["b3_acts"]], ["Ver la lista completa", "b3_intro", ["f_exp", "b3_acts", "b3_otra"]]]],
  ["🏆 Proyectos", () => [...S.cv.proyectos.map((p, i) => p.nombre ? [p.nombre, "ed_proy:" + i] : null).filter(Boolean), ["➕ Agregar un proyecto", "f_proy:" + S.cv.proyectos.filter(p => p.nombre).length]]],
  ["🤝 Habilidades blandas", () => [...(S.cv.blandas || []).map((b, i) => [`Ejemplo de ${b.h.toLowerCase()}`, "bl_ej:" + i]), ["Cambiar las habilidades elegidas", "bl_elige", ["bl_ej"]]]],
  ["🧰 Habilidades técnicas", () => [["Herramientas y programas", "b5_tools"], ["Idiomas", "b5_idioma"], ["Cursos y certificaciones", "b5_cert"]]],
  ["📱 Contacto", () => [["Ciudad, teléfono, correo y enlace", "f_datos"]]],
  ["✍️ Perfil", () => [["Perfil profesional", "b7_perfil"], ...(deEntrada() || (S.cv.disponibilidad || []).length ? [["Disponibilidad de horario", "f_dispo"]] : [])]]
];
STEPS.ed_sec = { bloque: "Tu CV", run(k) {
  const sec = SECCIONES[k]; if (!sec) return go("b8_preview");
  const ops = sec[1]();
  bot(`¿Qué quieres cambiar de <b>${sec[0].replace(/^\S+\s/, "")}</b>?`);
  botones(ops.map((o, i) => [e(o[0]), i]), i => { const o = ops[i]; S.eco = o[0]; editar(o[1], o[2] || []); }, { col: ops.length > 3 });
  ctl.appendChild(navegacion());
} };
STEPS.ed_exp = { bloque: "Tu CV", run(i) {
  const x = S.cv.experiencias[i]; if (!x) return go("b8_preview");
  bot(`¿Qué cambiamos de <b>${e(x.puesto)}</b> en <b>${e(x.empresa)}</b>?`);
  const ops = [["Puesto, empresa, ciudad y fechas", "f_exp:" + i], ["Actividades y herramientas", "b3_acts:" + i]];
  botones([...ops.map((o, k) => [o[0], k]), ["🗑️ Quitar esta experiencia", "quitar"]], k => {
    if (k === "quitar") { S.cv.experiencias.splice(i, 1); S.flash = "Listo, quité esa experiencia de tu CV."; S.flashMood = "feliz"; return go("b8_preview"); }
    S.eco = ops[k][0]; editar(ops[k][1]);
  }, { col: true });
  ctl.appendChild(navegacion());
} };
STEPS.ed_proy = { bloque: "Tu CV", run(i) {
  const p = S.cv.proyectos[i]; if (!p) return go("b8_preview");
  bot(`¿Qué cambiamos del proyecto <b>${e(p.nombre)}</b>?`);
  const ops = [["Nombre, de qué trataba y tu aporte", "f_proy:" + i]];
  botones([...ops.map((o, k) => [o[0], k]), ["🗑️ Quitar este proyecto", "quitar"]], k => {
    if (k === "quitar") { S.cv.proyectos.splice(i, 1); S.flash = "Listo, quité ese proyecto de tu CV."; S.flashMood = "feliz"; return go("b8_preview"); }
    S.eco = ops[k][0]; editar(ops[k][1]);
  }, { col: true });
  ctl.appendChild(navegacion());
} };

/* ---- Cierre ---- */
STEPS.cierre = { bloque: "", run() {
  if (S.celebrar) { S.celebrar = false; setTimeout(confeti, 250); }
  bot(`¡Felicidades, ${nom()}! 🎉 Tu CV está listo y descargado.`, "", "fiesta");
  bot("✅ Antes de enviarlo, revisa: nombres de empresas, fechas, tu correo y tu teléfono.<br>📄 Ábrelo en Google Docs o Word y guárdalo como PDF. Si lo pasas a Canva, mantén una sola columna para que los sistemas de las empresas lo lean bien.");
  bot(`Cuando lo tengas listo (en PDF o Word), <b>súbelo aquí para una última revisión</b> y te ayudo a postularte. 😉`);
  tarjetasEntrevista();
  bot(`¿Dudas? Escríbenos a <a href="mailto:${CFG.contacto.correo}">${CFG.contacto.correo}</a> o llama al ${e(CFG.contacto.telefono)}. ¡Mucho éxito! 🍀`);
  botones([["Subir mi CV para la revisión final", "pdf", "", "🔍"], ["Descargar de nuevo", "dl", "", "⬇️"], ["Preparar para otra vacante", "otra", "", "🎯"], ["Borrar mis datos", "borrar", "", "🧹"]].map(x => [x[3] + " " + x[0], x[1]]), async (o, t) => {
    if (o === "pdf") { S.final = true; S.eco = t.replace(/^\S+\s/, ""); go("rev_pdf"); }
    if (o === "dl") descargar();
    if (o === "otra") { S.modo = "otra"; go("vac_lista"); }
    if (o === "borrar") pedirBorrar();
  }, { col: true });
} };

/* ---- Opción 2 · Revisar un PDF ---- */
STEPS.rev_sit = { bloque: "Tu situación", run() {
  bot(`¡Perfecto, ${nom()}! Antes, ¿en qué situación estás? Así ajusto la revisión (por ejemplo, la extensión ideal).`);
  botones(CFG.situaciones.map(s => [s, s]), s => { S.sitRev = s; S.eco = s; go("rev_pdf"); });
  ctl.appendChild(navegacion());
} };
STEPS.rev_pdf = { bloque: "Tu archivo", run() {
  if (S.final) bot(`¡Excelente, ${nom()}! Vamos a darle una última revisada a tu CV antes de que lo envíes. 🔍`, "", "guino");
  bot(`${S.final ? "Sube" : `¡Perfecto, ${nom()}! Sube`} tu CV en PDF o Word (.docx) 📄 Si lo tienes en Drive o en Canva, descárgalo primero en alguno de esos formatos.`);
  const d = document.createElement("label"); d.className = "cv-drop";
  const zona = () => { d.innerHTML = `${ICON.up}<b>Toca para elegir tu CV</b><small>PDF o Word (.docx) · o arrástralo aquí · máximo ${CFG.maxPdfMB} MB</small><input type="file" accept="application/pdf,.pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,.docx" hidden>`; };
  zona(); ctl.appendChild(d); ctl.appendChild(navegacion());
  const tomar = async file => {
    if (!file) return;
    const esDocx = /\.docx$/i.test(file.name), esPdf = /\.pdf$/i.test(file.name) || file.type === "application/pdf";
    if (/\.doc$/i.test(file.name)) return bot("Ese archivo es .doc, una versión antigua de Word. Ábrelo y elige «Guardar como» → Word (.docx) o PDF, y súbelo de nuevo.", "", "piensa");
    if (!esDocx && !esPdf) return bot("Ese formato no lo puedo leer. Súbelo en PDF o en Word (.docx), por favor.", "", "piensa");
    if (file.size > CFG.maxPdfMB * 1024 * 1024) return bot(`Tu archivo pesa más de ${CFG.maxPdfMB} MB. Guárdalo de nuevo más ligero (sin imágenes pesadas) e inténtalo otra vez.`, "", "piensa");
    d.innerHTML = `<span class="cv-scan">${avatar("piensa")}<i></i></span><b>Leyendo tu CV…</b><small>Se procesa aquí en tu dispositivo; no se guarda.</small>`; animo("piensa");
    try {
      if (window.CV_ORTO) await window.CV_ORTO.cargar();
      const pdf = esDocx ? await leerDocx(file) : await leerPdf(file);
      // ¿Lo hizo Carlos? (marca de agua invisible). Se quita antes de calificar para que no cuente como texto
      const deCarlos = R.esDeCarlos(pdf.texto);
      if (deCarlos) { pdf.texto = R.sinMarca(pdf.texto); if (pdf.lineas) pdf.lineas = pdf.lineas.map(R.sinMarca).filter(Boolean); }
      if (pdf.texto.replace(/\s/g, "").length < 40) { zona(); abajo(); return bot(esDocx ? "Tu Word casi no tiene texto que pueda leer; quizá está hecho con imágenes o cuadros de diseño. Súbelo en PDF exportado desde Word o Google Docs." : "No logro leer el texto de tu PDF: está guardado como imagen 📸 Las empresas que usan programas para filtrar CV tampoco lo pueden leer, así que conviene arreglarlo.<br><b>Si lo hiciste en Canva:</b> Compartir → Descargar → elige <b>«PDF estándar»</b> y deja sin marcar <b>«Aplanar PDF»</b>.<br><b>En Word o Google Docs:</b> Archivo → Descargar o Guardar como → PDF.<br>Si es una foto o un escaneo, mejor hazlo conmigo desde cero: te guío y queda listo en Word.", "", "wow"); }
      const modelo = R.modeloDesdePDF({ ...pdf, situacion: S.final ? (S.cv.situacion || S.sitRev) : S.sitRev, vacante: vac() });
      const res = R.evaluarCV(modelo);
      S.revCarlos = deCarlos; S.revImport = S.final ? null : R.importarCV(modelo, CFG.carreras);
      if (vac()) res.match = R.matchVacante(vac(), { texto: pdf.texto, modelo });
      res.mejoras.forEach(m => m.clave && leccion(m.clave));
      S.res = res; S.eco = file.name; go("rev_res");
    } catch (er) {
      console.error(er);
      zona();
      bot(esDocx ? "No pude abrir ese Word 😕 Puede estar dañado o protegido. Guárdalo de nuevo como .docx o expórtalo a PDF." : "No pude abrir ese PDF 😕 Puede estar protegido con contraseña o dañado. Expórtalo de nuevo desde Word, Google Docs o Canva.", "", "wow");
    }
  };
  d.addEventListener("change", () => tomar(d.querySelector("input").files[0]));
  d.addEventListener("dragover", ev => { ev.preventDefault(); d.classList.add("over"); });
  d.addEventListener("dragleave", () => d.classList.remove("over"));
  d.addEventListener("drop", ev => { ev.preventDefault(); d.classList.remove("over"); tomar(ev.dataTransfer.files[0]); });
} };
STEPS.rev_res = { bloque: "Resultado", run() {
  const r = S.res, v = vac(); if (!r) { S.step = "rev_pdf"; return pintar(); }
  if (S.final) bot("<b>Revisión final</b> 🔍", "", "piensa");
  const prio = r.mejoras.filter(m => m.danger);
  if (!S.final) bot(r.score >= 75 ? "¡Buen CV! 🙌 Esto es lo que encontré:" : "Revisé tu CV con los mismos criterios que usa un reclutador. Con honestidad, esto es lo que encontré:", "", r.score >= 75 ? "fiesta" : "feliz");
  bloque(qaHTML(r, { titulo: "📊 Calificación de tu CV" }));
  if (r.match && reqsDe(v).length) bot(matchHTML(r.match, true));
  const ap = aprendiste(); if (ap) bloque(ap);
  if (!S.final && listoParaPostular(r).ok) {
    // Revisión de un CV que ya cumple: puede postularse sin rehacerlo
    const chk = listoParaPostular(r);
    if (chk.avisos.length) bot(`Ya puedes postularte, ${nom()}. Antes te recomiendo atender los consejos de arriba: con ellos tu CV compite mejor. 💡`, "", "piensa");
    else bot(`¡Tu CV ya cumple lo necesario para postularte, ${nom()}! 🙌 Si quieres, todavía puedes mejorarlo con los consejos de arriba.`, "", "fiesta");
    if (v) postularUI(v);
    else { bot("¿A qué vacante te quieres postular?"); if (!tarjetasVacantes(x => { S.vacId = idDe(x); S.eco = x.puesto; go("post"); })) bot("Por ahora no hay vacantes activas. Únete al canal de WhatsApp de Bolsa de Trabajo para enterarte primero."); ctl.appendChild(navegacion()); }
    const ex = document.createElement("div"); ex.className = "cv-nav";
    ex.innerHTML = `<button class="cv-link" type="button" data-crear>${S.revCarlos ? "Corregir solo lo necesario con Carlos" : "Mejorarlo con Carlos paso a paso"}</button><span class="grow"></span><button class="cv-link" type="button" data-otro>Subir otro archivo</button>`;
    ex.querySelector("[data-crear]").addEventListener("click", () => mejorarConCarlos(v));
    ex.querySelector("[data-otro]").addEventListener("click", () => go("rev_pdf"));
    ctl.appendChild(ex);
    return;
  }
  if (!S.final) {
    bot(S.revCarlos ? "Este CV lo hicimos juntos 🙌 ¿Corregimos solo lo que le falta? Te llevo directo a esas partes." : "¿Quieres corregirlo con mi ayuda? Lo paso al diseño de Carlos y <b>rescato lo esencial de tu archivo</b> para que no empieces de cero. 🚀");
    botones([[S.revCarlos ? "Corregir solo lo necesario" : "Mejorarlo con Carlos paso a paso", "crear", "", "✍️"], ["Subir otro archivo", "otro", "", "📄"]].map(x => [x[3] + " " + x[0], x[1]]), o => {
      if (o === "crear") mejorarConCarlos(v); else go("rev_pdf");
    }, { col: true });
    const chk = listoParaPostular(r);
    if (!chk.ok) bot(`Para postularte solo te falta:<ul>${chk.motivos.map(x => `<li>${x}</li>`).join("")}</ul>${chk.ortografia ? "Si alguna palabra marcada en realidad está bien escrita, revisa tu CV y confírmamelo:" : ""}`, "", "guino");
    if (chk.ortografia) { ctl.appendChild(botonOrtoOk(r, () => {
      if (!listoParaPostular(r).ok) { bot("Ahora solo falta quitar los datos personales que te marqué. Cuando lo corrijas, sube tu CV de nuevo. 😉", "", "guino"); botones([["📄 Subir mi CV corregido", "otro"]], () => go("rev_pdf"), { col: true }); ctl.appendChild(navegacion()); return; }
      if (v) return postularUI(v);
      bot("Ya puedes postularte. ¿A qué vacante te quieres postular?");
      if (!tarjetasVacantes(x => { S.vacId = idDe(x); S.eco = x.puesto; go("post"); })) bot("Por ahora no hay vacantes activas. Únete al canal de WhatsApp de Bolsa de Trabajo para enterarte primero.");
      ctl.appendChild(navegacion());
    })); }
    ctl.appendChild(navegacion());
    return;
  }
  if (listoParaPostular(r).ok && !listoParaPostular(r).avisos.length && r.score >= 75) { bot(`¡Tu CV quedó muy bien, ${nom()}! 🙌 Ya estás listo(a) para postularte.`, "", "fiesta"); if (vez("confetiFinal")) setTimeout(confeti, 600); }
  if (v || !listoParaPostular(r).ok) return postularUI(v || { puesto: "una vacante", empresa: "" });
  bot("¿A qué vacante te quieres postular?");
  if (!tarjetasVacantes(x => { S.vacId = idDe(x); S.eco = x.puesto; go("post"); })) bot("Por ahora no hay vacantes activas. Únete al canal de WhatsApp de Bolsa de Trabajo para enterarte primero.");
  ctl.appendChild(navegacion({ extra: '<button class="cv-link" type="button" data-otro>Subir otro archivo</button>' }));
  ctl.querySelector("[data-otro]").addEventListener("click", () => go("rev_pdf"));
} };

/* ---- Postulación (reutiliza postularHref de js/app.js) ---- */
/* Candado: solo las faltas de ortografía y los datos personales sensibles (CURP, RFC, NSS, dirección…) bloquean «Postularme»
   (decisión de Bolsa de Trabajo, 22-12-2026). Los 70 puntos, el lenguaje informal y el contacto son recomendaciones: un CV con detalles
   también consigue empleo (casos de éxito por bolsa). Si Carlos se equivoca con una palabra, el estudiante
   confirma «Ya revisé mi CV…» y se desbloquea para ESAS faltas; si sube otro CV con faltas distintas, vuelve a pedirse. */
const MIN_POSTULAR = 70;
const firmaFaltas = r => (r.faltas || []).map(a => norm(a.mal)).sort().join("|");
const ortoConfirmada = r => !!(r && (r.faltas || []).length && S.ortoOk === firmaFaltas(r));
function listoParaPostular(r) {
  if (!r) return { ok: false, sinRevision: true, motivos: [], avisos: [] };
  const m = [], av = [], f = r.faltas || [];
  if (f.length && !ortoConfirmada(r)) m.push(`Corregir ${f.length === 1 ? "esta falta de ortografía" : `estas ${f.length} faltas de ortografía`}:<ul>${f.slice(0, 20).map(a => `<li>«${e(a.mal)}» → «${e(a.bien)}»</li>`).join("")}</ul>${f.length > 20 ? `<p class="cv-note">…y ${f.length - 20} más.</p>` : ""}`);
  if (r.score < MIN_POSTULAR) av.push(`Subir tu calificación a <b>${MIN_POSTULAR} puntos</b> o más (hoy tienes ${r.score}).`);
  if ((r.informal || []).length) av.push(`Cambiar el lenguaje informal: ${R.informalMsg(r.informal)}`);
  if ((r.sensibles || []).length) m.push(`Quitar ${r.sensibles.length === 1 ? "este dato personal, que no va en el CV y te expone" : "estos datos personales, que no van en el CV y te exponen"}: ${r.sensibles.map(x => x.tipo === "dirección" ? "tu dirección completa" : `«${e(x.texto)}»`).join(", ")}.`);
  r.mejoras.filter(x => x.danger && x.zona === "contacto").forEach(x => av.push(e(x.msg)));
  return { ok: !m.length, motivos: m, avisos: av, ortografia: f.length > 0 && !ortoConfirmada(r) };
}
/* Botón para cuando Carlos marcó como falta una palabra que está bien escrita */
function botonOrtoOk(r, luego) {
  const b = document.createElement("button"); b.type = "button"; b.className = "btn btn-ghost cv-big"; b.style.justifySelf = "start";
  b.textContent = "✅ Ya revisé mi CV y no tiene faltas de ortografía";
  b.addEventListener("click", () => {
    S.ortoOk = firmaFaltas(r); S.ortoOkPalabras = (r.faltas || []).map(a => a.mal); guardar();
    ctl.innerHTML = "";
    bot("¡Gracias por revisarlo! 🙏 Si marqué una palabra que está bien escrita, fue un error mío.", "", "feliz");
    luego();
  });
  return b;
}
function postularUI(v) {
  const chk = listoParaPostular(S.res);
  if (!chk.ok) {
    if (chk.sinRevision) bot(`Antes de postularte, déjame darle una última revisada a tu CV, ${nom()}. 🔍 Súbelo en PDF o Word y enseguida te digo si está listo.`, "", "guino");
    else {
      bot(`¡Ya casi, ${nom()}! 💪 Antes de postularte a <b>${e(v.puesto)}</b>, hay que dejar tu CV seguro y sin faltas: es lo primero que nota un reclutador.`, "", "piensa");
      bot(`Para desbloquear «Postularme» solo falta:<ul>${chk.motivos.map(x => `<li>${x}</li>`).join("")}</ul>Cuando lo corrijas, súbelo de nuevo y te dejo postularte.${chk.ortografia ? " Si alguna palabra marcada en realidad está bien escrita, revisa tu CV y confírmamelo abajo." : ""}`, "", "guino");
    }
    if (chk.ortografia) ctl.appendChild(botonOrtoOk(S.res, () => postularUI(v)));
    const ops = [...(S.cv.nombreCompleto && S.terminado ? [["✍️ Corregir mi CV con Carlos", "editar"]] : []), ["📄 Subir mi CV corregido", "subir"]];
    botones(ops, o => { if (o === "editar") { S.final = false; S.editando = ""; go("b8_preview"); } else { S.final = true; go("rev_pdf"); } }, { col: true });
    ctl.appendChild(navegacion());
    return;
  }
  if (chk.avisos.length) bot(`Ya puedes postularte. 💡 Te recomiendo antes, para que tu CV no se quede fuera en una postulación sin recomendación:<ul>${chk.avisos.map(x => `<li>${x}</li>`).join("")}</ul>`, "", "piensa");
  bot(`¿Listo(a) para dar el siguiente paso? ¡Postúlate a la vacante de <b>${e(v.puesto)}</b> en <b>${e(v.empresa)}</b>! 🚀`, "", "fiesta");
  const d = document.createElement("div"); d.style.display = "grid"; d.style.gap = "10px";
  d.innerHTML = `<p class="cv-note">📎 Importante: al abrirse tu correo, <b>adjunta tu CV en PDF</b> antes de enviarlo.</p>
    <a class="btn btn-primary cv-big" style="justify-self:start" href="${postular(v)}" aria-label="Postularme a ${e(v.puesto)}">🚀 Postularme</a>`;
  d.querySelector("a").addEventListener("click", () => setTimeout(() => go("post_ok"), 400));
  ctl.appendChild(d); ctl.appendChild(navegacion());
}
STEPS.post = { bloque: "", run() { const v = vac(); if (!v) return go("menu"); postularUI(v); } };
STEPS.post_ok = { bloque: "", run() {
  bot(`¡Mucho éxito, ${nom()}! 🍀 Si te llaman a entrevista, estos consejos te van a servir:`, "", "fiesta");
  tarjetasEntrevista();
  bot("Y si quieres postularte a otra vacante, aquí estaré. 😉");
  botones([["🎯 Preparar mi CV para otra vacante", "otra"], ["🧹 Borrar mis datos", "borrar"]], o => {
    if (o === "otra") { S.modo = S.terminado ? "otra" : "vacante"; S.final = false; go("vac_lista"); } else pedirBorrar();
  }, { col: true });
} };

/* ---- Borrar datos ---- */
function pedirBorrar() {
  gen++; animar = false; msgs.innerHTML = ""; ctl.innerHTML = ""; dock.innerHTML = ""; ctl.classList.remove("wait"); dock.classList.remove("wait"); $("cvProg").hidden = true;
  bot("¿Seguro que quieres borrar tus datos? Se eliminará tu avance y tu CV guardados en este dispositivo. (El archivo que ya descargaste no se borra).", "", "wow");
  botones([["Sí, borrar mis datos", "si"], ["Cancelar", "no"]], o => {
    if (o === "si") { borrarTodo(); S = nuevo(); S.vistos = {}; ultimo = ""; S.flash = "Listo, borré todo. 🧹 ¡Aquí estaré cuando me necesites!"; S.flashMood = "feliz"; pintar(); }
    else { ultimo = S.step; pintar(); }
  });
}
document.addEventListener("click", ev => { if (ev.target.closest("[data-cv-borrar]")) { abrir(); pedirBorrar(); } });

/* ======================================================
   ABRIR, CERRAR Y PUNTOS DE ENTRADA
   ====================================================== */
let abiertoAntes = false, foco = null;
const movil = () => matchMedia("(max-width:560px)").matches;
function mostrarPanel() {
  foco = document.activeElement;
  if (window.CV_ORTO) window.CV_ORTO.cargar();   // diccionario de español: también al entrar desde una vacante
  panel.hidden = false; fab.classList.add("is-hidden"); fab.classList.remove("tease"); fab.setAttribute("aria-expanded", "true");
  if (movil()) document.documentElement.style.overflow = "hidden";
  try { sessionStorage.setItem("cvTease", "1"); } catch (_) {}
}
function abrir() {
  if (!panel.hidden) return;
  if (window.CV_ORTO) window.CV_ORTO.cargar();   // diccionario de español: se descarga una vez, en segundo plano
  mostrarPanel();
  if (!abiertoAntes) {
    abiertoAntes = true;
    if (S.nombre && !["inicio", "menu", "reanudar"].includes(base(S.step))) { S.resume = S.step; S.step = "reanudar"; }
  }
  ultimo = ""; pintar(); sonar("abrir");
}
function cerrar() {
  sonar("cerrar");
  panel.hidden = true; fab.classList.remove("is-hidden"); fab.setAttribute("aria-expanded", "false"); $("cvFloat").hidden = true;
  document.documentElement.style.overflow = "";
  if (base(S.step) === "reanudar") { S.step = S.resume || "menu"; S.resume = ""; }
  guardar(); if (foco && foco.focus) foco.focus();
}
function abrirConVacante(id) {
  const v = vacantes().find(x => idDe(x) === id); if (!v) return abrir();
  abiertoAntes = true; S.vacId = idDe(v); S.final = false; S.hist = []; S.resume = "";
  S.step = S.nombre ? "vac_elige" : "inicio"; guardar();
  if (panel.hidden) mostrarPanel();
  ultimo = ""; pintar();
}
fab.addEventListener("click", abrir);
(function ocultarAlBajar() {
  let y = scrollY, t = false;
  addEventListener("scroll", () => {
    if (t) return; t = true;
    requestAnimationFrame(() => { const n = scrollY; if (panel.hidden) fab.classList.toggle("is-hidden", n > y + 4 && n > 200); if (Math.abs(n - y) > 4) y = n; t = false; });
  }, { passive: true });
})();
/* El botón flotante solo aparece en la sección Bolsa de trabajo */
const vistaBolsa = document.querySelector('[data-view="bolsa"]');
const enBolsa = () => !vistaBolsa || !vistaBolsa.hidden;
let teaseT = 0;
function revisarSeccion() {
  const si = enBolsa();
  fab.classList.toggle("fuera", !si);
  if (!si) { fab.classList.remove("tease"); clearTimeout(teaseT); return; }
  // Invitación breve junto al botón, una vez por sesión
  try { if (!sessionStorage.getItem("cvTease")) { clearTimeout(teaseT); teaseT = setTimeout(() => { if (enBolsa() && panel.hidden && !fab.classList.contains("is-hidden")) { fab.classList.add("tease"); setTimeout(() => fab.classList.remove("tease"), 7000); try { sessionStorage.setItem("cvTease", "1"); } catch (_) {} } }, 3500); } } catch (_) {}
}
if (vistaBolsa) new MutationObserver(revisarSeccion).observe(vistaBolsa, { attributes: true, attributeFilter: ["hidden"] });
revisarSeccion();
$("cvClose").addEventListener("click", cerrar);
/* Buzón de quejas, sugerencias y fallas: abre el correo de Bolsa de Trabajo con un asunto fijo (para ubicarlo) y el paso en que estaba.
   No incluye datos personales del CV. */
const ASUNTO_BUZON = "Sugerencia o falla que reportar de Carlos Veraza";
function correoBuzon() {
  const st = STEPS[base(S.step)] || {}, donde = [st.bloque, S.step].filter(Boolean).join(" · ") || "Inicio";
  const cuerpo = ["Hola, equipo de Bolsa de Trabajo:", "", "Quiero reportar una falla o dejar una sugerencia sobre Carlos Veraza.", "",
    "¿Qué pasó o qué te gustaría mejorar?", "", "", "¿Qué esperabas que pasara?", "", "",
    "Si puedes, adjunta capturas de pantalla de la falla que encontraste: nos ayudan a ubicarla y corregirla más rápido.", "",
    `Paso en el que estaba: ${donde}`, `Dispositivo: ${innerWidth <= 560 ? "celular" : "computadora"}`, "", "¡Gracias por ayudarnos a mejorar!"].join("\n");
  return `mailto:bolsadetrabajo@utcancun.edu.mx?subject=${encodeURIComponent(ASUNTO_BUZON)}&body=${encodeURIComponent(cuerpo)}`;
}
$("cvBuzon").addEventListener("click", ev => { ev.currentTarget.href = correoBuzon(); });
$("cvFull").addEventListener("click", () => pantallaCompleta(!panel.classList.contains("cv-full")));
pintarFlotante();
// La ventana flotante también se arrastra tomándola por su barra superior (en computadora)
(() => {
  const fl = $("cvFloat"), top = fl.querySelector(".cv-float-top"); let ini = null, movio = false;
  top.addEventListener("pointerdown", ev => {
    if (innerWidth <= 560 || ev.button !== 0 || ev.target.closest("button")) return;
    const r = fl.getBoundingClientRect(); ini = { dx: ev.clientX - r.left, dy: ev.clientY - r.top }; movio = false;
    top.setPointerCapture(ev.pointerId);
  });
  top.addEventListener("pointermove", ev => {
    if (!ini) return; movio = true;
    const r = fl.getBoundingClientRect(), x = Math.min(Math.max(ev.clientX - ini.dx, 0), innerWidth - r.width), y = Math.min(Math.max(ev.clientY - ini.dy, 0), innerHeight - r.height);
    fl.style.left = x + "px"; fl.style.top = y + "px"; fl.style.bottom = "auto";
  });
  const fin = ev => { if (!ini) return; ini = null; try { top.releasePointerCapture(ev.pointerId); } catch (_) {} };
  top.addEventListener("pointerup", fin); top.addEventListener("pointercancel", fin);
  // Un clic (sin arrastrar) en la barra de la ventana minimizada la vuelve a mostrar
  top.addEventListener("click", ev => { if (movio) { ev.stopPropagation(); movio = false; } }, true);
})();
// «Sí lo tengo: agregar…» del bloque de palabras clave: se suma a Habilidades con la ortografía corregida
panel.addEventListener("click", ev => {
  const b = ev.target.closest("[data-kw-add]"); if (!b) return;
  let k = R.corregirAcentos(b.dataset.kwAdd.trim()); k = k.charAt(0).toUpperCase() + k.slice(1);
  if (!S.cv.skills.some(x => R.norm(x) === R.norm(k))) S.cv.skills.push(k);
  S.flash = `Listo, agregué «${e(k)}» a tus habilidades con las mismas palabras de la vacante. ✅`; S.flashMood = "feliz"; guardar(); pintar();
});
panel.addEventListener("click", ev => { if (!ev.target.closest("[data-vivo]")) return; flotante.abierto = true; flotante.min = false; pintarFlotante(); });
$("cvFloat").addEventListener("click", ev => {
  const b = ev.target.closest("[data-fl]"); if (!b) { if (flotante.min && ev.target.closest(".cv-float-top")) { flotante.min = false; pintarFlotante(); } return; }
  const a = b.dataset.fl;
  if (a === "x") flotante.abierto = false;
  if (a === "min") flotante.min = !flotante.min;
  if (a === "max") { flotante.max = !flotante.max; flotante.min = false; const fl = $("cvFloat"); fl.style.left = fl.style.top = fl.style.bottom = ""; }
  pintarFlotante();
});
try { if (localStorage.getItem(FULL_K)) panel.classList.add("cv-full"), $("cvFull").setAttribute("aria-pressed", "true"), $("cvFull").classList.add("mute"); } catch (_) {}
$("cvSound").addEventListener("click", () => { sonidoOn = !sonidoOn; try { localStorage.setItem("cvSonido", sonidoOn ? "1" : "0"); } catch (_) {} pintarSonido(); if (sonidoOn) sonar("tick"); });
pintarSonido();
/* Botón de inicio: vuelve al menú principal sin borrar nada (el avance y el CV siguen guardados) */
$("cvHome").addEventListener("click", () => {
  const st = STEPS[base(S.step)];
  if (st && (BLOQUES_CREAR.includes(st.bloque) || BLOQUES_REV.includes(st.bloque)) && base(S.step) !== "rev_res") S.retomar = S.step;
  S.hist = []; S.editando = ""; S.final = false; S.resume = ""; S.eco = ""; S.flash = "";
  S.step = S.nombre ? "menu" : "inicio"; guardar(); ultimo = ""; pintar();
});
panel.addEventListener("keydown", ev => { if (ev.key === "Escape") cerrar(); });
document.addEventListener("click", ev => {
  const b = ev.target.closest("[data-cv-vac]"); if (b) { abrirConVacante(b.dataset.cvVac); return; }
  if (ev.target.closest("[data-cv-open]")) { abrir(); return; }
  if (ev.target.closest("[data-cv-priv]") && movil()) cerrar();
});
window.CarlosVeraza = window.CesarVictor = { abrir, cerrar, abrirConVacante };
})();
