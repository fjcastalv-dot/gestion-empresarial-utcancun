/* =========================================================
   CÉSAR VÍCTOR · Orden del CV y generación del archivo .docx
   Usa la librería docx (vendor/docx/docx.umd.js), que se carga
   solo cuando el estudiante descarga su CV.
   ========================================================= */
(function () {
"use strict";
const DOCX_SRC = "vendor/docx/docx.umd.js";

/* ---------- Secciones del CV (mismo orden para la vista previa y el .docx) ---------- */
const fecha = f => f && f.m && f.y ? `${String(f.m).padStart(2, "0")}/${f.y}` : (f && f.y ? String(f.y) : "");
const rango = e => { const a = fecha(e.ini), b = e.actual ? "Actualidad" : fecha(e.fin); return a && b ? `${a} – ${b}` : (a || b); };
const hoy = () => { const d = new Date(); return { m: d.getMonth() + 1, y: d.getFullYear() }; };
const futuro = f => { if (!f || !f.y) return false; const h = hoy(); return f.y > h.y || (f.y === h.y && (f.m || 12) > h.m); };

function contieneClave(t, claves) { const n = window.CV_REGLAS.norm(t); return claves.some(k => n.includes(window.CV_REGLAS.norm(k))); }

/* Devuelve { encabezado, secciones:[{titulo, items:[{titulo, sub, fechas, vinetas:[], texto}]}] } */
function estructura(cv, vacante) {
  const claves = vacante && vacante.palabrasClave ? vacante.palabrasClave : [];
  const nivel = cv.nivel ? ` (${cv.nivel})` : "";
  const contacto = [cv.ciudad, cv.tel, cv.correo, cv.link].filter(Boolean).join(" | ");
  const encabezado = { nombre: cv.nombreCompleto || "", objetivo: cv.objetivo || "", contacto };

  // Experiencia: actividades con palabras clave de la vacante primero
  let exps = (cv.experiencias || []).filter(e => e.puesto || e.empresa).map(e => {
    let acts = (e.acts || []).filter(Boolean);
    if (claves.length) acts = acts.slice().sort((a, b) => contieneClave(b, claves) - contieneClave(a, claves));
    return { ...e, acts };
  });
  // Orden de reclutador: el trabajo actual primero y luego del más reciente al más antiguo (por fecha de término y de inicio).
  // Con una vacante solo se reordenan las actividades dentro de cada trabajo, nunca los trabajos.
  const mes = f => f && f.y ? f.y * 12 + (f.m || 1) : 0;
  exps = exps.map((e, i) => ({ e, i })).sort((a, b) => {
    const fa = a.e.actual ? 1e7 : mes(a.e.fin), fb = b.e.actual ? 1e7 : mes(b.e.fin);
    return (fb - fa) || (mes(b.e.ini) - mes(a.e.ini)) || (a.i - b.i);
  }).map(x => x.e);

  const S = {};
  if (cv.perfil) S.perfil = { titulo: "Perfil profesional", items: [{ texto: cv.perfil }] };
  const hab = (cv.skills || []).filter(Boolean), idi = (cv.idiomas || []).filter(i => i.idioma);
  if (hab.length || idi.length) {
    // Agrupa por categoría (Ofimática, Inteligencia artificial…) cuando hay variedad
    const R = window.CV_REGLAS, cats = Object.keys(R.CV_CONFIG.herramientas).concat("Otras"), grupos = {};
    hab.forEach(h => { const c = R.categoriaDe(h); (grupos[c] ||= []).push(h); });
    const usos = (cv.usosIA || []).filter(Boolean).map(u => u.charAt(0).toLowerCase() + u.slice(1));
    const conUsos = (c, lst) => lst.join(" · ") + (c === "Inteligencia artificial" && usos.length ? ` (${usos.join(", ")})` : "");
    const usadas = cats.filter(c => grupos[c]);
    const items = usadas.length > 1 || (usadas[0] === "Inteligencia artificial")
      ? usadas.map(c => ({ etiqueta: c === "Otras" ? "Otras herramientas" : c, texto: conUsos(c, grupos[c]) }))
      : (hab.length ? [{ texto: hab.join(" · ") }] : []);
    if (idi.length) items.push({ etiqueta: "Idiomas", texto: idi.map(i => `${i.idioma}${i.nivel ? (window.CV_REGLAS.NIVEL_PALABRA[i.nivel] ? " " + window.CV_REGLAS.NIVEL_PALABRA[i.nivel] : "") + " (" + i.nivel + ")" : ""}`).join(" · ") });
    S.habilidades = { titulo: "Habilidades y herramientas", items };
  }
  // Habilidades blandas, siempre con su evidencia
  const bl = (cv.blandas || []).filter(b => b.h && b.ej);
  if (bl.length) S.blandas = { titulo: "Habilidades blandas", items: [{ vinetas: bl.map(b => `${b.h}: ${b.ej}`) }] };
  if (exps.length) S.experiencia = { titulo: "Experiencia", items: exps.map(e => ({
    titulo: [e.puesto, e.empresa].filter(Boolean).join(" · "), sub: [e.tipo === "estadia" ? "Estadía profesional" : "", e.ciudad].filter(Boolean).join(" · "), fechas: rango(e), vinetas: e.acts })) };
  const edu = [];
  // Un posgrado (maestría, doctorado, especialidad) es el título más alto: va primero en Educación
  const POSG = /\b(maestr[ií]a|doctorado|especialidad|posgrado|mba|m[aá]ster)\b/i, estu = (cv.estudios || []).filter(x => x.titulo);
  estu.filter(x => POSG.test(x.titulo)).forEach(x => edu.push({ titulo: x.titulo, sub: x.institucion || "", fechas: x.fin || "" }));
  if (cv.carrera) edu.push({ titulo: cv.programa || (window.CV_PROGRAMA ? window.CV_PROGRAMA(cv) : `${cv.nivel ? cv.nivel + " en " : ""}${cv.carrera}`), sub: "Universidad Tecnológica de Cancún", fechas: cv.egreso ? (futuro(cv.egreso) ? `Egreso esperado: ${fecha(cv.egreso)}` : fecha(cv.egreso)) : "" });
  // En la UT la licenciatura o ingeniería viene después del TSU: ambos títulos van en Educación
  if (cv.tsuPrevio && cv.tsuPrevio.nombre) edu.push({ titulo: cv.tsuPrevio.nombre, sub: "Universidad Tecnológica de Cancún", fechas: cv.tsuPrevio.anio || "" });
  estu.filter(x => !POSG.test(x.titulo)).forEach(x => edu.push({ titulo: x.titulo, sub: x.institucion || "", fechas: x.fin || "" }));
  if (edu.length) S.educacion = { titulo: "Educación", items: edu };
  const pro = (cv.proyectos || []).filter(p => p.nombre);
  if (pro.length) S.proyectos = { titulo: "Proyectos", items: pro.map(p => ({ titulo: p.nombre, texto: p.desc || "", vinetas: (p.logro || "").split("\n").map(s => s.trim()).filter(Boolean) })) };
  const cer = (cv.certs || []).filter(c => c.nombre);
  if (cer.length) S.certs = { titulo: "Certificaciones y cursos", items: cer.map(c => ({ titulo: c.nombre, sub: c.inst || "", fechas: c.anio || "" })) };

  const sinExpFormal = cv.sinExp || !exps.length || (cv.situacion === "Estudiante" && !exps.length);
  const orden = sinExpFormal ? ["perfil", "educacion", "proyectos", "blandas", "habilidades", "experiencia", "certs"]
                             : ["perfil", "habilidades", "blandas", "experiencia", "educacion", "proyectos", "certs"];
  return { encabezado, secciones: orden.map(k => S[k]).filter(Boolean), nivel };
}

/* ---------- Vista previa en HTML ---------- */
function vistaPrevia(cv, vacante) {
  const e = window.CV_ESC, d = estructura(cv, vacante);
  return `<div class="cvv-doc">
    <h3 class="cvv-name">${e(d.encabezado.nombre)}</h3>
    ${d.encabezado.objetivo ? `<p class="cvv-obj">${e(d.encabezado.objetivo)}</p>` : ""}
    ${d.encabezado.contacto ? `<p class="cvv-contact">${e(d.encabezado.contacto)}</p>` : ""}
    ${d.secciones.map(s => `<section><h4>${e(s.titulo)}</h4>${s.items.map(it => `
      ${it.titulo || it.fechas ? `<div class="cvv-row"><b>${e(it.titulo || "")}</b><span>${e(it.fechas || "")}</span></div>` : ""}
      ${it.sub ? `<p class="cvv-sub">${e(it.sub)}</p>` : ""}
      ${it.texto ? `<p>${it.etiqueta ? `<b>${e(it.etiqueta)}:</b> ` : ""}${e(it.texto)}</p>` : ""}
      ${it.vinetas && it.vinetas.length ? `<ul>${it.vinetas.map(v => `<li>${s.titulo === "Habilidades blandas" ? e(v).replace(/^([^:]+:)/, "<b>$1</b>") : e(v)}</li>`).join("")}</ul>` : ""}`).join("")}</section>`).join("")}
  </div>`;
}

/* ---------- Carga perezosa de la librería ---------- */
let cargando = null;
function cargarDocx() {
  if (window.docx) return Promise.resolve(window.docx);
  if (cargando) return cargando;
  cargando = new Promise((res, rej) => {
    const s = document.createElement("script"); s.src = DOCX_SRC; s.async = true;
    s.onload = () => window.docx ? res(window.docx) : rej(new Error("No se pudo cargar el generador de Word."));
    s.onerror = () => { cargando = null; rej(new Error("No se pudo cargar el generador de Word.")); };
    document.head.appendChild(s);
  });
  return cargando;
}

/* ---------- Archivo .docx ---------- */
const CM = 567; // twips por centímetro
const ANCHO = 12240 - 4 * CM; // carta menos márgenes de 2 cm
async function generarDocx(cv, vacante) {
  const D = await cargarDocx();
  const { Document, Packer, Paragraph, TextRun, TabStopType, BorderStyle, AlignmentType, LevelFormat } = D;
  const d = estructura(cv, vacante), F = "Arial", T = 21; // 10.5 pt
  const run = (text, o = {}) => new TextRun({ text, font: F, size: T, ...o });
  const kids = [];
  kids.push(new Paragraph({ children: [run(d.encabezado.nombre, { bold: true, size: 38 })], spacing: { after: 40 } }));
  if (d.encabezado.objetivo) kids.push(new Paragraph({ children: [run(d.encabezado.objetivo, { size: 23 })], spacing: { after: 40 } }));
  if (d.encabezado.contacto) kids.push(new Paragraph({ children: [run(d.encabezado.contacto)], spacing: { after: 120 } }));
  for (const s of d.secciones) {
    kids.push(new Paragraph({ children: [run(s.titulo.toUpperCase(), { bold: true, size: 22 })], spacing: { before: 200, after: 80 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "777777", space: 2 } } }));
    for (const it of s.items) {
      if (it.titulo || it.fechas) kids.push(new Paragraph({ tabStops: [{ type: TabStopType.RIGHT, position: ANCHO }], spacing: { before: 80, after: 0 },
        children: [run(it.titulo || "", { bold: true }), ...(it.fechas ? [run("\t" + it.fechas)] : [])] }));
      if (it.sub) kids.push(new Paragraph({ children: [run(it.sub, { italics: true })], spacing: { after: 20 } }));
      if (it.texto) kids.push(new Paragraph({ children: [...(it.etiqueta ? [run(it.etiqueta + ": ", { bold: true })] : []), run(it.texto)], spacing: { after: 40 } }));
      (it.vinetas || []).forEach(v => {
        const m = s.titulo === "Habilidades blandas" && v.match(/^([^:]+:)(.*)$/);
        kids.push(new Paragraph({ numbering: { reference: "vinetas", level: 0 }, spacing: { after: 20 },
          children: m ? [run(m[1], { bold: true }), run(m[2])] : [run(v)] }));
      });
    }
  }
  // Marca de agua invisible (texto blanco de 1 pt): Carlos reconoce sus CV al revisarlos, incluso si se exportan a PDF
  kids.push(new Paragraph({ spacing: { before: 0, after: 0 }, children: [run(window.CV_REGLAS.MARCA_CARLOS, { size: 2, color: "FFFFFF" })] }));
  const doc = new Document({
    creator: "Carlos Veraza · Gestión Empresarial UT Cancún", keywords: "cvutc-carlosveraza",
    styles: { default: { document: { run: { font: F, size: T } } } },
    numbering: { config: [{ reference: "vinetas", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 360, hanging: 240 } } } }] }] },
    sections: [{ properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 2 * CM, bottom: 2 * CM, left: 2 * CM, right: 2 * CM } } }, children: kids }]
  });
  return Packer.toBlob(doc);
}

/* CV-Nombre-Apellido(-Puesto).docx, sin acentos ni caracteres especiales */
function nombreArchivo(cv, vacante) {
  const limpio = s => window.CV_REGLAS.norm(s).replace(/['’`´]/g, "").replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join("-");
  const ps = limpio(cv.nombreCompleto || "Mi CV").split("-");
  // Con 3 palabras, si la segunda es un nombre de pila («Ana Sofía O'Connor»), el apellido es la tercera
  const SEGUNDO = /^(maria|jose|sofia|fernanda|guadalupe|alejandra|alejandro|isabel|elena|daniela|gabriela|carolina|valeria|antonio|manuel|luis|angel|eduardo|francisco|javier|alberto|enrique|ivan|david|miguel|carlos|andres|fernando|jesus|ricardo|armando|adrian|paola|monserrat|montserrat|yamileth|guillermo|ernesto|alonso|emiliano|ximena|camila|paulina|abigail|lizbeth|rodrigo|joaquin|sebastian|mariana|natalia|jazmin|itzel|del|de)$/i;
  const base = "CV-" + (ps.length > 2 ? [ps[0], ps.length === 3 && SEGUNDO.test(ps[1]) ? ps[2] : ps[ps.length - 2]] : ps).join("-");
  return (vacante ? `${base}-${limpio(vacante.puesto).split("-").slice(0, 4).join("-")}` : base) + ".docx";
}

/* Texto plano del CV (para palabras clave y revisión) */
function textoPlano(cv, vacante) {
  const d = estructura(cv, vacante);
  return [d.encabezado.nombre, d.encabezado.objetivo, d.encabezado.contacto, ...d.secciones.flatMap(s => [s.titulo, ...s.items.flatMap(i => [i.titulo, i.sub, i.fechas, i.etiqueta ? i.etiqueta + ": " + i.texto : i.texto, ...(i.vinetas || [])])])].filter(Boolean).join("\n");
}

/* ¿La vacante cambió el orden de alguna actividad? (para avisarle a la persona) */
const reordena = (cv, vacante) => { const claves = vacante && vacante.palabrasClave ? vacante.palabrasClave : [];
  return !!claves.length && (cv.experiencias || []).some(e => { const a = (e.acts || []).filter(Boolean); return a.slice().sort((x, y) => contieneClave(y, claves) - contieneClave(x, claves)).some((x, i) => x !== a[i]); }); };
window.CV_DOCX = { reordena, estructura, vistaPrevia, generarDocx, nombreArchivo, textoPlano, futuro, fecha };
})();
