/* =========================================================
   CÉSAR VÍCTOR · Reglas, textos y configuración editable
   Todo lo que el equipo puede querer ajustar está en este archivo:
   pesos de la calificación, explicaciones «¿Por qué?», verbos,
   frases genéricas, datos sensibles, ortografía y catálogos.
   ========================================================= */
(function () {
"use strict";

/* ---------- Catálogos ---------- */
const CV_CONFIG = {
  // [COMPLETAR CATÁLOGO OFICIAL] Agrega aquí las carreras oficiales de la UT Cancún, una por renglón.
  carreras: [
    "Gestión y Desarrollo Turístico",
    "Informática",
    "Negocios y Mercadotecnia"
  ],
  niveles: ["TSU", "Licenciatura", "Ingeniería"],
  situaciones: ["Estudiante", "En estadía", "Egresado(a) reciente", "Con experiencia laboral"],
  herramientas: ["Excel", "Word", "PowerPoint", "Canva", "Google Workspace", "Meta Business Suite", "Photoshop", "Opera PMS", "SAP", "CRM"],
  nivelesIdioma: ["A1", "A2", "B1", "B2", "C1", "C2", "Nativo"],
  // Habilidades blandas: lo que más piden hoy las empresas. Cada una con un ejemplo «con evidencia».
  blandas: {
    "Comunicación": "Presenté el proyecto integrador ante 3 docentes y 40 compañeros.",
    "Trabajo en equipo": "Coordiné con 4 compañeros la logística de la feria de emprendimiento.",
    "Liderazgo": "Dirigí a un equipo de 5 personas para organizar un evento de 150 asistentes.",
    "Resolución de problemas": "Resolví quejas de huéspedes en recepción en menos de 10 minutos.",
    "Servicio al cliente": "Atendí a 30 clientes al día en temporada alta, sin quejas registradas.",
    "Organización y manejo del tiempo": "Combiné estudios y trabajo de medio tiempo entregando todos mis proyectos a tiempo.",
    "Adaptabilidad": "Cubrí 3 áreas distintas del hotel durante mi estadía según la necesidad del día.",
    "Negociación": "Negocié con 2 proveedores un descuento del 10 % para la feria escolar.",
    "Pensamiento crítico": "Analicé las ventas del mes y propuse cambiar el horario de promociones.",
    "Creatividad": "Diseñé una campaña en Instagram que duplicó los seguidores del negocio familiar.",
    "Iniciativa": "Propuse un formato digital de inventario que se adoptó en toda el área.",
    "Tolerancia a la presión": "Atendí el mostrador en días de alta afluencia con más de 200 visitantes."
  },
  maxBlandas: 4,
  verbos: ["Coordiné", "Gestioné", "Diseñé", "Elaboré", "Implementé", "Atendí", "Organicé", "Analicé", "Reduje", "Aumenté", "Capacité", "Negocié", "Lancé", "Presenté", "Vendí", "Apoyé"],
  contacto: { correo: "bolsadetrabajo@utcancun.edu.mx", telefono: "(998) 881 1900 ext. 1151" },
  storageKey: "cesarVictorCV",
  maxPdfMB: 5
};

/* ---------- Pesos de la calificación (suman 100) ---------- */
const PESOS = {
  secciones: 12, contacto: 12, sensibles: 12, debiles: 8, genericas: 6, logros: 10,
  fechas: 6, extension: 8, perfil: 6, correo: 4, diseno: 6, ortografia: 6, blandas: 4
};

/* ---------- «¿Por qué?» de cada alerta o regla ---------- */
const POR_QUE = {
  debiles: "Las empresas quieren saber qué lograste, no solo qué te tocaba hacer. Un verbo de acción muestra iniciativa.",
  sinNumeros: "Los números hacen tu experiencia concreta y creíble: «30 clientes al día» dice más que «atendí clientes».",
  larga: "Quien revisa tu CV le dedica pocos segundos; las líneas cortas se leen completas.",
  genericas: "Aparecen en casi todos los CV, así que no te distinguen. Un hecho concreto sí demuestra la cualidad.",
  sensibles: "No sirven para evaluar tu talento y pueden prestarse a discriminación. Además, protegen tu identidad.",
  direccion: "Con tu ciudad basta para saber si puedes llegar al trabajo; tu dirección es información privada.",
  correo: "Es lo primero que ve la empresa para contactarte; un correo con tu nombre da una imagen seria.",
  perfil: "El perfil es tu presentación rápida: 2 o 3 líneas que digan quién eres y qué ofreces.",
  secciones: "Los reclutadores y los sistemas de las empresas buscan secciones con nombres conocidos; si no las encuentran, pueden pasarte por alto.",
  contacto: "Si no encuentran cómo contactarte, no pueden invitarte a una entrevista, aunque tu perfil sea ideal.",
  fechas: "Un formato uniforme se ve ordenado y ayuda a que entiendan tu trayectoria de un vistazo.",
  extension: "Para estudiantes y egresados, una página bien enfocada se lee completa; lo más importante debe verse primero.",
  diseno: "Muchas empresas usan sistemas que leen el CV automáticamente; un diseño de una columna evita que tu información se desordene.",
  ortografia: "Un error ortográfico puede dar la impresión de descuido, aunque seas muy capaz.",
  todaviaNo: "Poner algo que no tienes se descubre en la entrevista o en el trabajo; la honestidad te da credibilidad.",
  palabrasClave: "Las empresas buscan candidatos con las mismas palabras de su anuncio; usarlas (solo si es verdad) te ayuda a aparecer.",
  blandas: "Las empresas contratan por lo que sabes, pero también por cómo te comunicas, resuelves problemas y trabajas con otros. Un ejemplo concreto las hace creíbles.",
  logros: "Los números hacen tu experiencia concreta y creíble: «30 clientes al día» dice más que «atendí clientes»."
};

/* Nombre corto de cada regla, para «Lo que aprendiste hoy». */
const LECCION = {
  debiles: "Empieza cada actividad con un verbo de acción",
  sinNumeros: "Agrega números a tus logros (cuando los sepas)",
  logros: "Agrega números a tus logros (cuando los sepas)",
  larga: "Una actividad, una línea",
  genericas: "Demuestra tus cualidades con hechos, no con adjetivos",
  sensibles: "Hay datos personales que no van en el CV",
  direccion: "Pon solo tu ciudad, no tu dirección",
  correo: "Usa un correo con tu nombre",
  perfil: "Un perfil de 2 o 3 líneas",
  secciones: "Usa secciones con nombres conocidos",
  contacto: "Que siempre puedan contactarte",
  fechas: "Un solo formato de fechas",
  extension: "Una página bien enfocada",
  diseno: "Diseño de una sola columna",
  ortografia: "Revisa la ortografía",
  todaviaNo: "Sé honesto(a) con tus requisitos",
  blandas: "Demuestra tus habilidades blandas con un ejemplo",
  palabrasClave: "Usa las palabras de la vacante (si es verdad)"
};

/* ---------- Listas de detección ---------- */
const DEBILES = ["responsable de", "encargado de", "encargada de", "encargado(a) de", "apoyo en", "apoyé en", "apoye en", "funciones"];
const GENERICAS = ["proactivo", "proactiva", "trabajo en equipo", "apasionado", "apasionada", "orientado a resultados", "orientada a resultados", "responsable y puntual", "ganas de aprender"];
const PALABRAS_SENSIBLES = ["años de edad", "fecha de nacimiento", "estado civil", "edad", "soltero", "soltera", "casado", "casada", "NSS"];
// Palabras frecuentes en correos poco profesionales (apodos). Edita la lista libremente.
const APODOS = ["baby", "bebe", "bby", "nena", "princes", "sexy", "loquit", "crazy", "kitty", "diablit", "chido", "lover", "gamer", "killer", "bichota", "papi", "mami", "bonita", "guapa", "guapo", "swag", "chikit", "chiquit", "muñequit", "pandita", "gatit", "ositobimbo", "rockstar"];
// Errores frecuentes → corrección
const ORTOGRAFIA = {
  exelente: "excelente", administracion: "administración", informacion: "información", atencion: "atención",
  comunicacion: "comunicación", gestion: "gestión", educacion: "educación", formacion: "formación",
  organizacion: "organización", produccion: "producción", operacion: "operación", capacitacion: "capacitación",
  planeacion: "planeación", supervision: "supervisión", relacion: "relación", tecnico: "técnico", tecnica: "técnica",
  basico: "básico", basica: "básica", ingles: "inglés", tambien: "también", analisis: "análisis", logistica: "logística",
  turistico: "turístico", telefono: "teléfono", electronico: "electrónico", area: "área", areas: "áreas",
  numero: "número", academico: "académico", economico: "económico", pagina: "página", linea: "línea", dia: "día", dias: "días", mas: "más"
};
/* Verbos en pasado sin acento: solo se marcan al inicio de una actividad (sin acento también son subjuntivo). */
const ORTO_VERBOS = { atendi: "Atendí", elabore: "Elaboré", coordine: "Coordiné", gestione: "Gestioné", organice: "Organicé",
  analice: "Analicé", implemente: "Implementé", capacite: "Capacité", negocie: "Negocié", aumente: "Aumenté", disene: "Diseñé",
  lance: "Lancé", presente: "Presenté", apoye: "Apoyé", vendi: "Vendí", participe: "Participé", colabore: "Colaboré" };

/* ---------- Utilidades ---------- */
const norm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const words = s => String(s || "").trim().split(/\s+/).filter(Boolean);
const DATE_RX = /\b(\d{1,2}\s*[\/\-.]\s*)?\d{1,2}\s*[\/\-.]\s*(19|20)\d{2}\b|\b(ene(ro)?|feb(rero)?|mar(zo)?|abr(il)?|may(o)?|jun(io)?|jul(io)?|ago(sto)?|sep(t(iembre)?)?|oct(ubre)?|nov(iembre)?|dic(iembre)?)\.?\s*(de\s*)?(19|20)\d{2}\b|\b(19|20)\d{2}\b/gi;
const sinFechas = s => String(s || "").replace(DATE_RX, " ");

const CURP_RX = /\b[A-Z][AEIOUX][A-Z]{2}\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])[HMX](AS|BC|BS|CC|CL|CM|CS|CH|DF|DG|GT|GR|HG|JC|MC|MN|MS|NT|NL|OC|PL|QT|QR|SP|SL|SR|TC|TS|TL|VZ|YN|ZS|NE)[B-DF-HJ-NP-TV-Z]{3}[0-9A-Z]\d\b/i;
const RFC_RX = /\b[A-ZÑ&]{3,4}\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])[A-Z\d]{3}\b/i;
const EMAIL_RX = /[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}/i;

/* Datos sensibles en un texto → lista de {texto, tipo} */
function datosSensibles(text) {
  const s = String(text || ""), out = [];
  let m;
  if ((m = s.match(CURP_RX))) out.push({ texto: m[0], tipo: "CURP" });
  else if ((m = s.match(RFC_RX))) out.push({ texto: m[0], tipo: "RFC" });
  const n = norm(s);
  for (const p of PALABRAS_SENSIBLES) {
    const rx = new RegExp("(^|[^a-z0-9])" + escRe(norm(p)) + "([^a-z0-9]|$)", "i");
    const hit = n.match(rx);
    if (hit) {
      if (p === "edad" && out.some(o => norm(o.texto).includes("edad"))) continue;
      const i = hit.index + hit[1].length;
      out.push({ texto: s.substr(i, p.length), tipo: p });
    }
  }
  return out;
}

/* ¿Parece una dirección completa? (calle, número, colonia, C.P.) */
function pareceDireccion(text) {
  const n = norm(text);
  return /\b(calle|av\.?|avenida|col\.?|colonia|fracc\.?|fraccionamiento|mz\.?|manzana|lt\.?|lote|sm\.?|supermanzana|region|c\.?\s?p\.?|codigo postal|#|num\.?|numero|depto|departamento|interior)\b/.test(n) || /\b\d{5}\b/.test(n);
}

/* Correo poco profesional */
function correoPocoProfesional(correo) {
  const local = norm(String(correo || "").split("@")[0]);
  if (!local) return false;
  if (/\d{5,}/.test(local)) return true;
  return APODOS.some(a => local.includes(a));
}

/* Alertas en vivo de una línea de actividad (Opción 1). Devuelve [{clave, msg, verbos?}] */
function alertasLinea(linea) {
  const t = String(linea || "").trim(), n = norm(t), out = [];
  if (!t) return out;
  if (DEBILES.some(d => n.startsWith(norm(d)))) out.push({ clave: "debiles", msg: "Tip: empieza con una acción, por ejemplo «Coordiné…» o «Atendí…»", verbos: true });
  if (!/\d/.test(t)) out.push({ clave: "sinNumeros", msg: "¿Puedes agregar cuántos, cada cuánto o para cuántas personas? Por ejemplo: «Atendí a 30 clientes al día». Si no lo sabes, déjalo así; no inventes datos." });
  if (words(t).length > 30) out.push({ clave: "larga", msg: "Intenta resumirlo en una sola línea." });
  const g = GENERICAS.find(x => n.includes(norm(x)));
  if (g) out.push({ clave: "genericas", msg: "Mejor demuéstralo con un hecho: ¿qué hiciste que lo muestre?" });
  return out;
}
/* Reemplaza el inicio débil de una línea por un verbo */
function cambiarInicio(linea, verbo) {
  const t = String(linea || "").trim(), n = norm(t);
  const d = DEBILES.slice().sort((a, b) => b.length - a.length).find(x => n.startsWith(norm(x)));
  let resto = d ? t.slice(d.length).replace(/^[\s:,\-]+/, "") : t;
  if (resto) resto = resto.charAt(0).toLowerCase() + resto.slice(1);
  return (verbo + " " + resto).trim();
}

/* ---------- Revisión de un CV en texto (Opción 2 y revisión final) ----------
   entrada: { texto, lineas:[str], paginas, imagenes:bool, columnas:bool, situacion, vacante }
   salida:  { score, bien:[str], mejoras:[{clave, peso, msg, cita?}], match? } */
const SECCIONES = {
  "Experiencia": ["experiencia", "experiencia laboral", "experiencia profesional", "estadias", "estadia", "historial laboral", "trayectoria"],
  "Educación": ["educacion", "formacion", "formacion academica", "estudios", "escolaridad"],
  "Habilidades": ["habilidades", "competencias", "herramientas", "conocimientos", "aptitudes", "skills"],
  "Perfil": ["perfil", "perfil profesional", "resumen", "resumen profesional", "objetivo", "objetivo profesional", "acerca de mi", "sobre mi"]
};
const TODOS_TITULOS = Object.values(SECCIONES).flat().concat(["idiomas", "proyectos", "certificaciones", "cursos", "contacto", "datos de contacto", "referencias", "logros", "voluntariado", "informacion adicional"]);
const esTitulo = l => { const n = norm(l).replace(/[:•|]/g, "").trim(); return n.length <= 40 && TODOS_TITULOS.some(t => n === t || n.startsWith(t + " ") || n.endsWith(" " + t)); };

function telefono10(texto) {
  const rx = /(\+?\s?52[\s\-.]*)?(\(?\d{2,3}\)?[\s\-.]*)?\d{3,4}[\s\-.]*\d{4}/g;
  let m;
  while ((m = rx.exec(texto))) { const d = m[0].replace(/\D/g, "").replace(/^52(?=\d{10}$)/, ""); if (d.length === 10) return m[0]; }
  return null;
}

function revisarTexto(e) {
  const texto = e.texto || "", lineas = (e.lineas || texto.split("\n")).map(l => l.trim()).filter(Boolean);
  const n = norm(texto), R = [], ok = [];
  const add = (clave, frac, msg, cita, extra) => R.push({ clave, peso: PESOS[clave] || 0, frac, msg, cita, ...(extra || {}) });

  // 1 Secciones
  const titulos = lineas.filter(esTitulo).map(norm);
  const tiene = alias => titulos.some(t => alias.some(a => t === a || t.startsWith(a + " ") || t.endsWith(" " + a) || t.replace(/[:•|]/g, "").trim() === a));
  const estudiante = /^estudiante$/.test(norm(e.situacion || ""));
  // Un estudiante sin experiencia formal que muestra proyectos no se penaliza por no tener «Experiencia».
  const falt = Object.entries(SECCIONES).filter(([k, alias]) => !tiene(alias) && !(k === "Experiencia" && estudiante && tiene(["proyectos"])));
  if (falt.length) falt.forEach(([s]) => add("secciones", 1 - falt.length / 4, `No encontré la sección de ${s}. Agregarla ayuda a que te entiendan rápido.`));
  else ok.push("Tu CV tiene las secciones que buscan las empresas: perfil, experiencia, educación y habilidades.");

  // 2 Contacto
  const correo = (texto.match(EMAIL_RX) || [])[0], tel = telefono10(texto);
  if (!correo) add("contacto", tel ? .5 : 0, "No encontré tu correo. ¡Sin él no pueden contactarte!");
  if (!tel) add("contacto", correo ? .5 : 0, "No encontré tu teléfono de 10 dígitos. ¡Sin él no pueden contactarte!");
  if (correo && tel) ok.push("Tus datos de contacto (correo y teléfono) están completos.");

  // 3 Sensibles
  const sens = datosSensibles(texto);
  sens.forEach(s => add("sensibles", 0, `Encontré «${s.texto}». Ese dato no va en el CV; mejor quítalo.`, s.texto, { prioridad: true }));
  if (!sens.length) ok.push("No incluiste datos personales sensibles. ¡Bien cuidado!");

  // Líneas de contenido (para 4, 5, 6)
  let seccion = "", contenido = [];
  for (const l of lineas) {
    if (esTitulo(l)) { seccion = norm(l); continue; }
    contenido.push({ l, seccion });
  }
  // 4 Frases débiles
  const deb = contenido.filter(c => DEBILES.some(d => norm(c.l.replace(/^[•\-*▪●◦·–]\s*/, "")).startsWith(norm(d))));
  deb.slice(0, 4).forEach(c => add("debiles", 0, "Prueba empezar con un verbo: «Coordiné…», «Elaboré…»", c.l));
  if (!deb.length) ok.push("Tus actividades no empiezan con frases débiles como «Responsable de».");

  // 5 Frases genéricas
  const gen = [];
  for (const c of contenido) {
    const g = GENERICAS.find(x => norm(c.l).includes(norm(x)));
    // Si la línea trae un hecho (8+ palabras con un verbo en pasado o un número), la cualidad ya está demostrada
    const conHecho = words(c.l).length >= 8 && (/\d/.test(sinFechas(c.l)) || /[a-zñ][éíó](?![a-záéíóúñ])/i.test(c.l));
    if (g && !conHecho && !gen.includes(g)) { gen.push(g); add("genericas", 0, `«${g}» aparece en muchísimos CV. Cámbiala por un ejemplo de algo que hiciste.`, c.l); }
  }

  // 6 Logros medibles (líneas de la sección de experiencia)
  DATE_RX.lastIndex = 0;
  const conFecha = l => { DATE_RX.lastIndex = 0; return DATE_RX.test(l); };
  const exp = contenido.filter(c => SECCIONES["Experiencia"].some(a => c.seccion.includes(a)) && words(c.l).length >= 4 && !EMAIL_RX.test(c.l) && !conFecha(c.l));
  if (exp.length) {
    const con = exp.filter(c => /\d/.test(sinFechas(c.l))).length;
    if (con / exp.length < .5) add("logros", con / exp.length, `Solo ${con} de ${exp.length} actividades tienen datos. Agrega cantidades, frecuencia o alcance donde puedas.`);
    else ok.push(`${con} de ${exp.length} actividades de tu experiencia tienen datos concretos.`);
  }

  // 7 Fechas consistentes
  const fmts = new Set();
  if (/\b\d{1,2}\s*[\/\-.]\s*(19|20)\d{2}\b/.test(texto)) fmts.add("mm/aaaa");
  if (/\b\d{1,2}\s*[\/\-.]\s*\d{1,2}\s*[\/\-.]\s*(19|20)\d{2}\b/.test(texto)) fmts.add("dd/mm/aaaa");
  if (/\b(ene(ro)?|feb(rero)?|mar(zo)?|abr(il)?|mayo|jun(io)?|jul(io)?|ago(sto)?|sep(t(iembre)?)?|oct(ubre)?|nov(iembre)?|dic(iembre)?)\.?\s*(de\s*)?(19|20)\d{2}\b/i.test(texto)) fmts.add("mes aaaa");
  if (fmts.size > 1) add("fechas", 0, "Usa el mismo formato en todas las fechas, por ejemplo 03/2025.");

  // 8 Extensión
  const pag = e.paginas || 1, joven = /estudiante|estadia|egresad/.test(norm(e.situacion || ""));
  if (pag > 2) add("extension", 0, "Recórtalo a 2 páginas como máximo.");
  else if (pag > 1 && joven) add("extension", .3, "Intenta dejarlo en 1 página.");
  else ok.push(pag === 1 ? "Tu CV cabe en una página." : "La extensión de tu CV es adecuada.");

  // 9 Perfil
  const iP = lineas.findIndex(l => esTitulo(l) && SECCIONES["Perfil"].some(a => norm(l).includes(a)));
  if (iP >= 0) {
    const par = []; for (let i = iP + 1; i < lineas.length && !esTitulo(lineas[i]); i++) par.push(lineas[i]);
    const pt = par.join(" "), cl = GENERICAS.some(g => norm(pt).includes(norm(g)));
    if (words(pt).length > 80 || cl) add("perfil", 0, "Tu perfil puede ser más corto y concreto: 2 o 3 líneas.", words(pt).slice(0, 18).join(" ") + "…");
  }

  // 10 Correo profesional
  if (correo && correoPocoProfesional(correo)) add("correo", 0, "Considera un correo con tu nombre.", correo);

  // 11 Diseño
  if (e.imagenes || e.columnas) add("diseno", 0, "Tu CV parece tener columnas, tablas o imágenes. Los sistemas de las empresas leen mejor un diseño de una sola columna.");
  else ok.push("Tu diseño es de una sola columna, fácil de leer para los sistemas de las empresas.");

  // 12 Ortografía
  const vistos = new Set();
  for (const w of texto.split(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/)) {
    const k = w.toLowerCase();
    if (k && ORTOGRAFIA[k] && !vistos.has(k)) { vistos.add(k); add("ortografia", 0, `Revisa: «${w}» → «${ORTOGRAFIA[k]}».`, w); }
    if (vistos.size >= 6) break;
  }
  for (const l of lineas) {
    const w = (l.replace(/^[•\-*▪●◦·–]\s*/, "").match(/^[A-Za-zñÑ]+/) || [""])[0], k = w.toLowerCase();
    if (ORTO_VERBOS[k] && !vistos.has(k) && vistos.size < 8) { vistos.add(k); add("ortografia", 0, `Revisa: «${w}» → «${ORTO_VERBOS[k]}».`, l); }
  }

  // 13 Habilidades blandas
  const blandas = Object.keys(CV_CONFIG.blandas).concat(["actitud de servicio", "trabajo bajo presion", "proactividad", "empatia", "responsabilidad"]);
  if (!blandas.some(b => n.includes(norm(b)))) add("blandas", 0, "No encontré habilidades blandas (comunicación, trabajo en equipo, liderazgo, servicio al cliente…). Las empresas las buscan: agrega 2 o 3, cada una con un ejemplo.");
  else ok.push("Mencionas habilidades blandas, algo que las empresas valoran mucho.");

  // Calificación: cada regla con fallas aporta su fracción una sola vez (la menor)
  const peor = {};
  R.forEach(r => { peor[r.clave] = Math.min(peor[r.clave] ?? 1, r.frac); });
  let score = 0;
  for (const [k, p] of Object.entries(PESOS)) score += p * (peor[k] ?? 1);
  score = Math.round(score);

  // Orden: primero lo más importante (peso) y las prioridades
  R.sort((a, b) => (b.prioridad ? 1 : 0) - (a.prioridad ? 1 : 0) || b.peso - a.peso);
  const out = { score, bien: ok.slice(0, 3), mejoras: R };
  if (e.vacante) out.match = matchVacante(e.vacante, { texto });
  return out;
}

/* ---------- Match con la vacante ----------
   modo crear: respuestas { req: "si"|"poco"|"no" }; modo PDF: busca en el texto */
const limpiaReq = r => String(r || "").replace(/\s*\((indispensable|deseable|obligatorio|obligatoria)\)\s*/gi, " ").replace(/\s+/g, " ").trim();
/* Qué tanto aparece un requisito en el texto: 1 completo, 0.5 en parte, 0 no aparece */
const VACIAS = ["manejo", "conocimiento", "conocimientos", "experiencia", "nivel", "minimo", "deseable", "indispensable", "concluida", "concluido", "para", "como", "entre", "sobre", "desde"];
function cobertura(texto, termino) {
  const t = norm(texto), q = norm(limpiaReq(termino));
  if (!q) return 0;
  if (t.includes(q)) return 1;
  const ws = [...new Set(q.split(/[^a-z0-9+#]+/).filter(w => w.length >= 4 && !VACIAS.includes(w)))];
  if (!ws.length) return 0;
  const r = ws.filter(w => t.includes(w.length > 6 ? w.slice(0, -1) : w)).length / ws.length;   // tolera plural/singular
  return r >= .67 ? 1 : r >= .3 ? .5 : 0;
}
const contiene = (texto, termino) => cobertura(texto, termino) === 1;
function matchVacante(v, { texto = "", respuestas = null } = {}) {
  const reqs = [...(v.obligatorios || []).map(r => ({ r, tipo: "obligatorio" })), ...(v.deseables || []).map(r => ({ r, tipo: "deseable" }))];
  const items = reqs.map(({ r, tipo }) => {
    let estado;
    if (respuestas) { const a = respuestas[r]; estado = a === "si" ? "si" : a === "poco" ? "poco" : "no"; }
    else { const c = cobertura(texto, r); estado = c === 1 ? "si" : c ? "poco" : "no"; }
    return { req: limpiaReq(r), tipo, estado };
  });
  const kws = v.palabrasClave || [];
  const enc = kws.filter(k => contiene(texto, k));
  return { items, palabras: kws.map(k => ({ k, ok: enc.includes(k) })), pct: kws.length ? Math.round(enc.length / kws.length * 100) : null };
}

window.CV_REGLAS = { ORTO_VERBOS, CV_CONFIG, PESOS, POR_QUE, LECCION, DEBILES, GENERICAS, ORTOGRAFIA, APODOS,
  norm, words, datosSensibles, pareceDireccion, correoPocoProfesional, alertasLinea, cambiarInicio,
  revisarTexto, matchVacante, limpiaReq, contiene, EMAIL_RX };
})();
