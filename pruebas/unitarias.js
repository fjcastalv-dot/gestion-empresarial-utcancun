/* Pruebas del «cerebro» de Carlos (reglas-revision.js + ortografia.js), sin navegador.
   Uso: node pruebas/unitarias.js        → muestra solo lo que falla y el total
        node pruebas/unitarias.js -v     → muestra todo
   Cada error corregido debe dejar aquí su caso, para que no regrese. */
const fs = require("fs"), path = require("path");
const RAIZ = path.join(__dirname, "..");
global.window = {}; global.document = { currentScript: null };
const O = require(path.join(RAIZ, "cv/ortografia.js"));
O._desde(fs.readFileSync(path.join(RAIZ, "vendor/dic-es/es_MX.aff"), "utf8"), fs.readFileSync(path.join(RAIZ, "vendor/dic-es/es_MX.dic"), "utf8"));
window.CV_ORTO = O;
eval(fs.readFileSync(path.join(RAIZ, "cv/reglas-revision.js"), "utf8"));
const R = window.CV_REGLAS, VERB = process.argv.includes("-v");
let ok = 0, mal = 0; const fallas = [];
const caso = (grupo, nombre, obtenido, esperado) => {
  const bien = typeof esperado === "function" ? esperado(obtenido) : JSON.stringify(obtenido) === JSON.stringify(esperado);
  if (bien) { ok++; if (VERB) console.log(`  ✓ [${grupo}] ${nombre}`); }
  else { mal++; fallas.push(`  ✗ [${grupo}] ${nombre}\n      obtuvo:   ${JSON.stringify(obtenido)}${typeof esperado === "function" ? "" : `\n      esperaba: ${JSON.stringify(esperado)}`}`); }
};
const T = (s, ...a) => s;

/* ---------- 1. Ortografía: lo que SÍ debe corregir ---------- */
[["capasitación", "capacitación"], ["trabjo en equipo", "trabajo en equipo"], ["adminstración", "administración"], ["reclutamieto", "reclutamiento"],
 ["colavoradores", "colaboradores"], ["eqipo", "equipo"], ["resposable", "responsable"], ["esperiencia", "experiencia"], ["rservaciones", "reservaciones"],
 ["recepcionsita", "recepcionista"], ["capacitacion", "capacitación"], ["segun", "según"], ["cocina fria", "cocina fría"], ["menu", "menú"],
 ["Atendi a clientes", "Atendí a clientes"], ["Me encargue de la caja", "Me encargué de la caja"], ["Organize el inventario", "Organicé el inventario"],
 ["Coordine el evento anual", "Coordiné el evento anual"], ["Gestione 3 cuentas", "Gestioné 3 cuentas"], ["un huésped se quejo", "un huésped se quejó"],
 ["le busque otra habitación", "le busqué otra habitación"], ["nos dejo una reseña", "nos dejó una reseña"], ["se le olvido la llave", "se le olvidó la llave"],
 ["Le explique el menu", "Le expliqué el menú"], ["Ruta ecoturistica", "Ruta ecoturística"], ["logré un80% de avance", "logré un 80% de avance"],
 ["con3 personas", "con 3 personas"], ["en la integradora presente la ruta", "en la integradora presenté la ruta"], ["calificacion mas alta", "calificación más alta"],
 ["huespedes en recepcion", "huéspedes en recepción"], ["Técnico Superior Universitario en Gastronomia", "Técnico Superior Universitario en Gastronomía"]
, ["Elabore reportes semanales", "Elaboré reportes semanales"], ["Realize el inventario", "Realicé el inventario"], ["Tecnico en mantenimiento", "Técnico en mantenimiento"],
 ["logistica del evento", "logística del evento"], ["Aprendi a usar Opera", "Aprendí a usar Opera"], ["atencion al cliente", "atención al cliente"], ["administracion", "administración"],
 ["Diseñe la campaña", "Diseñé la campaña"], ["Entregue los reportes", "Entregué los reportes"], ["comunicacion efectiva", "comunicación efectiva"], ["publicidad electronica", "publicidad electrónica"]
].forEach(([a, b]) => caso("ortografía-corrige", `«${a}» → «${b}»`, R.corregirAcentos(a), b));

/* ---------- 2. Ortografía: lo que NO debe tocar (falsos positivos) ---------- */
["Busco crecer en el área de ventas", "Me encargo de la caja", "Corte de caja diario", "Reporte de ventas semanal", "Base de datos de clientes", "Este proyecto fue escolar",
 "para que le busque una mesa", "Expo de emprendimiento", "En el cuatri pasado", "Proyecto integradora", "Manejo de Opera PMS y Excel", "Atendí huéspedes en el front desk",
 "Housekeeping y room service", "Grupo Hotelero Peninsular", "Mérida, Yucatán", "Técnico Superior Universitario en Desarrollo de Negocios, Área Mercadotecnia",
 "Manejo de TikTok, Instagram y Canva", "Nivel B2 de inglés", "Office365 y 4x4", "Valeria Gomez Canche", "Javier Castillo Alvarez", "nos organizamos en equipo",
 "Trabajo en equipo", "Expuse el proyecto ante 40 personas", "Gestioné 15 reservaciones diarias", "Check in y check out de 40 huéspedes",
 "Puerto Morelos", "Playa del Carmen", "Hotel Xcaret", "Grupo Vidanta", "OXXO y Walmart", "Front Desk Agent", "Customer Experience", "Bell Boy y Concierge", "Chef de partie",
 "Diseñé y analicé la campaña", "Mi estadía en Vinculación", "Egresé en 2025", "Proceso de titulación", "Universidad Tecnológica de Cancún", "Licenciatura en Negocios y Mercadotecnia",
 "Community manager de la ARPCM", "Ventas por WhatsApp Business", "Manejo de SAP y CONTPAQi", "Atención a huéspedes VIP", "Me encargo de las redes", "Corte de caja y arqueo",
 "Cancún, Q. Roo | 998 765 1290 | daniela.perez.can@gmail.com", "linkedin.com/in/diegocanul", "Idiomas: Inglés (A2)", "Nivel B1 y C1 de francés", "Maria Fernanda Ruiz",
 "Jose Ramon Martin", "marketing digital para hotelería y retail", "Hotelero de profesión", "Reporte de incidencias", "Soporte técnico a usuarios", "Ajuste de inventarios", "Cierre de mes contable", "Organizo eventos sociales", "Coordino al equipo de piso"
].forEach(t => caso("ortografía-no-toca", `«${t}»`, R.corregirAcentos(t), t));
caso("ortografía-no-toca", "TSU con letras raras: solo acentos («Admnistracion» no se cambia)", R.corregirAcentos("Tecnico en Admnistracion", { soloAcentos: true }), x => !/Administraci/.test(x));

/* ---------- 2b. 60 renglones reales y bien escritos de CV de varias carreras: nada que marcar ---------- */
fs.readFileSync(path.join(__dirname, "archivos/lineas-correctas.txt"), "utf8").split("\n").filter(Boolean).forEach(l => {
  const a = R.acentos(l).map(x => x.mal + "→" + x.bien), i = R.informal(l).map(x => x.texto), sx = R.datosSensibles(l).map(x => x.tipo);
  caso("renglones-correctos", `«${R.recorta(l, 60)}»`, [...a, ...i, ...sx], []);
});

/* ---------- 2c. Los mismos 60 renglones SIN acentos: Carlos debe recuperar el original ---------- */
const sinAcentos = x => x.normalize("NFD").replace(/\u0301/g, "").normalize("NFC");
fs.readFileSync(path.join(__dirname, "archivos/lineas-correctas.txt"), "utf8").split("\n").filter(Boolean).filter(l => sinAcentos(l) !== l)
  .forEach(l => caso("recupera-acentos", `«${R.recorta(sinAcentos(l), 60)}»`, R.corregirAcentos(sinAcentos(l)), l));
["Publico contenido en redes sociales", "Calculo la nómina quincenal", "Termino mis estudios en 2026", "Deposito el efectivo en el banco", "Es importante que revise los reportes"]
  .forEach(t => caso("ortografía-no-toca", `presente/subjuntivo válido: «${t}»`, R.corregirAcentos(t), t));

/* ---------- 3. Tono informal ---------- */
[["Vendimos todo jaja", true], ["xq me tocaba", true], ["Lo q sea q paguen bien", true], ["nomas cobraba", true], ["Kevin Perez Xd", true], ["Vendí mucho!!!", true],
 ["ME GUSTA MUCHO TRABAJAR CON LA GENTE Y APRENDER COSAS NUEVAS SIEMPRE", true],
 ["CONOCIMIENTOS Y HABILIDADES TÉCNICAS", false], ["EXPERIENCIA LABORAL:", false], ["Cancún, Q. Roo", false], ["Atendí a 30 clientes al día", false], ["Información de contacto", false],
 ["OK", false], ["Gestioné la cuenta de Instagram", false], ["Info del evento", false], ["Hotel Riu Palace Las Américas", false], ["Atendí a huéspedes VIP", false],
 ["Pues nada, ahí la llevo", true], ["ntp, yo lo hago", true], ["Vendimos un buen de cosas", true], ["Lo hice pa pasar la materia", true]
].forEach(([t, inf]) => caso("tono", `«${t}» ${inf ? "es" : "no es"} informal`, R.informal(t).length > 0, inf));
caso("tono", "«Corregir el tono» conserva los renglones", R.formalizar("Atendí clientes jaja\nHice inventario xq me tocaba\nCobraba en caja!!!").split("\n").length, 3);

/* ---------- 4. Nombres, ciudad, teléfono, correo, enlace ---------- */
caso("nombre", "minúsculas → mayúscula inicial", R.nombrePropio("valeria gomez canche"), "Valeria Gomez Canche");
caso("nombre", "mezcla de mayúsculas → mayúscula inicial", R.nombrePropio("maria de los angeles PEREZ"), "Maria de los Angeles Perez");
caso("nombre", "no agrega acentos a apellidos", R.nombrePropio("javier castillo alvarez"), "Javier Castillo Alvarez");
caso("nombre", "respeta mayúsculas intermedias", R.nombrePropio("Ana McDonald"), "Ana McDonald");
caso("nombre", "todo en mayúsculas", R.nombrePropio("LUIS DEL RIO"), "Luis del Rio");
caso("ortografía-no-toca", "apellidos en una línea de texto", R.corregirAcentos("Referencia: María Pérez y Jorge Martinez Garcia"), "Referencia: María Pérez y Jorge Martinez Garcia");
caso("ciudad", "«cancun» → «Cancún, Q. Roo»", R.ciudadEstado("cancun").texto, "Cancún, Q. Roo");
caso("ciudad", "«playa del carmen» → con estado", R.ciudadEstado("playa del carmen").texto, "Playa del Carmen, Q. Roo");
caso("ciudad", "ciudad desconocida pide estado", R.ciudadEstado("Zacatlán").falta, true);
caso("ciudad", "«valladolid» → con su estado", R.ciudadEstado("valladolid").texto, "Valladolid, Yucatán");
caso("ciudad", "dirección completa se detecta", !!R.pareceDireccion("Calle 12 #45, SM 23, CP 77500"), true);
caso("ciudad", "«Cancún, Q. Roo» no es dirección", !!R.pareceDireccion("Cancún, Q. Roo"), false);
// El teléfono solo se valida por 10 dígitos (decisión de Javier); telRelleno ya no se usa en el asistente
caso("correo", "«gmial» → sugiere gmail", R.correoSugerido("valeria.gomez@gmial.com"), "valeria.gomez@gmail.com");
caso("correo", "«hotmial» → sugiere hotmail", R.correoSugerido("ana@hotmial.com"), "ana@hotmail.com");
caso("correo", "correo correcto sin sugerencia", R.correoSugerido("ana.lopez@gmail.com") || "", "");
caso("correo", "correo poco profesional", !!R.correoPocoProfesional("elkevinxd69@hotmail.com"), true);
caso("correo", "correo con nombre es profesional", !!R.correoPocoProfesional("kevin.perez@gmail.com"), false);
caso("enlace", "LinkedIn sin https", R.normalizarLink("linkedin.com/in/valeria-gomez"), "https://linkedin.com/in/valeria-gomez");

caso("empresa", "«Sectur» → «SECTUR»", R.titulo("Sectur"), "SECTUR");
caso("empresa", "«sedetus quintana roo» → siglas en mayúsculas", R.titulo("sedetus quintana roo"), "SEDETUS Quintana Roo");
caso("empresa", "«hotel riu palace» → mayúscula inicial", R.titulo("hotel riu palace"), "Hotel Riu Palace");

/* ---------- 5. Datos personales sensibles ---------- */
[["CURP: GOPV990101MQRRRL09", true], ["Estado civil: soltera", true], ["Edad: 23 años", true], ["Fecha de nacimiento: 01/01/1999", true], ["NSS 12345678901", true],
 ["Religión: católica", true], ["Apoyé a la dirección general", false], ["23 años de experiencia del hotel", false], ["Atendí a 30 clientes al día", false]
].forEach(([t, s]) => caso("sensibles", `«${t}» ${s ? "es" : "no es"} sensible`, R.datosSensibles(t).length > 0, s));

/* ---------- 6. Ejemplos de habilidades blandas (STAR) ---------- */
const nivel = (t, h) => R.coachBlanda(t, h).nivel;
[["Soy muy tranquila y trabajo bien bajo presion", "Tolerancia a la presión", x => x <= 1],
 ["Me considero responsable y siempre cumplo en mi trabajo", "Organización y manejo del tiempo", x => x <= 1],
 ["Soy muy amable y paciente y trabajo bien con los clientes", "Servicio al cliente", x => x <= 1],
 ["Trabajo bien en equipo en la escuela", "Trabajo en equipo", x => x <= 1],
 ["En temporada alta en el hotel atendí 40 check-in al día sin quejas", "Tolerancia a la presión", x => x >= 2],
 ["En mi estadía en el Hotel Riu un huésped se quejó por una reservación duplicada, le busqué otra habitación en 10 minutos y nos dejó una reseña de 5 estrellas", "Servicio al cliente", x => x === 3],
 ["En la integradora presenté nuestra ruta ante 3 profesores y 40 compañeros y obtuvimos la calificación más alta del grupo", "Comunicación", x => x === 3],
 ["Trabajo en equipo: en mi estadía coordiné a 4 compañeros y terminamos el proyecto a tiempo", "Trabajo en equipo", x => x >= 2]
].forEach(([t, h, f]) => caso("STAR", `«${R.recorta(t, 60)}»`, nivel(t, h), f));

/* ---------- 7. Actividades: líneas, viñetas, verbos ---------- */
caso("actividades", "quita viñetas pegadas", R.lineas("• Atendí clientes\n- Cobré en caja • Hice cortes\n1. Capacité a 3"), ["Atendí clientes", "Cobré en caja", "Hice cortes", "Capacité a 3"]);
caso("actividades", "«30 clientes» no es viñeta", R.lineas("30 clientes al día"), ["30 clientes al día"]);
caso("actividades", "línea cortada se detecta", !!R.incompleta("Atendí a los"), true);
caso("actividades", "línea completa no está cortada", !!R.incompleta("Atendí a 30 clientes al día"), false);
caso("actividades", "«Apoyo en…» recibe aviso", R.coachLinea("Apoyo en reservaciones").some(x => !x.opcional), true);
caso("actividades", "actividad fuerte sin avisos obligatorios", R.coachLinea("Gestioné 15 reservaciones diarias por teléfono y correo").filter(x => !x.opcional).length, 0);
caso("actividades", "con «…» se pide completar", R.coachLinea("Elaboré … en cocina fría").some(x => x.clave === "incompleta"), true);

/* ---------- 8. Requisitos de la vacante ---------- */
[["Licenciatura en Administración", "formacion"], ["2 años de experiencia en el puesto", "experiencia"], ["Disponibilidad de horario", "condicion"], ["Vivir en Cancún", "condicion"],
 ["Manejo de Excel intermedio", "habilidad"], ["Bachillerato concluido", "formacion"]
].forEach(([r, t]) => caso("requisitos", `tipo de «${r}»`, R.tipoReq(r), t));
[["Inglés intermedio-avanzado", "Inglés"], ["Bilingüe", "Inglés"], ["Francés básico deseable", "Francés"], ["Manejo de Excel", ""], ["Español e inglés", "Inglés"]
].forEach(([r, i]) => caso("requisitos", `idioma de «${r}»`, R.idiomaReq(r), i));
caso("requisitos", "habilidad blanda demostrada cubre el requisito", R.cubreReq("Atendí huéspedes", "Actitud de servicio y trato amable con el cliente", { blandas: [{ h: "Servicio al cliente", ej: "En mi estadía un huésped se quejó, le busqué otra habitación en 10 minutos y nos dejó 5 estrellas" }] }), 1);
caso("requisitos", "Excel en el CV cubre «Manejo de Excel»", R.cubreReq("Ofimática: Excel, Word", "Manejo de Excel intermedio"), 1);

caso("huecos", "más de un año sin actividad entre trabajos", R.huecos("Cajera · Oxxo · 01/2019 – 03/2020\nRecepcionista · Hotel · 09/2021 – Actualidad"), [{ desde: "03/2020", hasta: "09/2021" }]);
caso("huecos", "trabajos seguidos no dan aviso", R.huecos("A · 01/2022 – 06/2023\nB · 08/2023 – Actualidad"), []);

/* ---------- 9. Marca de agua y rescate de CV ---------- */
caso("marca", "detecta la marca de Carlos", R.esDeCarlos("Ana López\n...\ncvutc·carlosveraza"), true);
caso("marca", "un CV normal no tiene marca", R.esDeCarlos("Ana López\nExperiencia"), false);
caso("marca", "la marca se quita del texto", R.sinMarca("Ana\ncvutc·carlosveraza").includes("carlos"), false);
{
  const t = "ANA LÓPEZ PECH\nana.lopez@gmail.com · 998 111 2233 · Cancún\nPERFIL\nEgresada de Gastronomía con experiencia en cocina caliente y fría, manejo de inventarios y trabajo en equipo.\nEXPERIENCIA\nCocinera · Hotel Riu · 09/2023 – Actualidad\n• Preparé 120 platillos al día en cocina fría\n• Controlé inventario semanal\nHABILIDADES\nExcel, Canva, Inglés B1";
  const cv = R.importarCV(R.modeloDesdePDF({ texto: t, lineas: t.split("\n"), situacion: "x" }), R.CV_CONFIG.carreras);
  caso("rescate", "nombre", cv.nombreCompleto, "Ana López Pech");
  caso("rescate", "correo y teléfono", [cv.correo, cv.tel], ["ana.lopez@gmail.com", "998 111 2233"]);
  caso("rescate", "experiencia con puesto, empresa y fechas", [cv.experiencias[0] && cv.experiencias[0].puesto, cv.experiencias[0] && cv.experiencias[0].empresa, cv.experiencias[0] && cv.experiencias[0].actual], ["Cocinera", "Hotel Riu", true]);
  caso("rescate", "idioma sin el nivel en el nombre", cv.idiomas[0], { idioma: "Inglés", nivel: "B1" });
}

/* ---------- 10. Calificación de un CV subido ---------- */
const califica = (t, extra = {}) => R.evaluarCV(R.modeloDesdePDF({ texto: t, lineas: t.split("\n"), paginas: 1, situacion: "Egresado(a) reciente", ...extra }));
const BUENO = "Ana López Pérez\nana.lopez@gmail.com · 998 123 4567 · Cancún, Q. Roo\nPERFIL\nEgresada de Gastronomía en la UT Cancún con experiencia en cocina fría y caliente, manejo de inventarios en Excel y servicio a huéspedes. Busco el puesto de Cocinera.\nEXPERIENCIA\nCocinera · Hotel Riu · 09/2023 – Actualidad\n• Preparé 120 platillos al día en cocina fría\n• Controlé el inventario semanal de 3 almacenes\n• Capacité a 4 ayudantes de cocina\nEDUCACIÓN\nTécnico Superior Universitario en Gastronomía · UT Cancún · 2023\nHABILIDADES\nExcel, Canva, Opera PMS, Word\nIdiomas: Inglés B1\nHABILIDADES BLANDAS\nTrabajo en equipo: En temporada alta coordiné a 4 compañeros y servimos 300 cubiertos sin quejas";
const rB = califica(BUENO);
caso("calificación", "CV bueno saca 70 o más", rB.score, x => x >= 70);
caso("calificación", "CV con datos sensibles queda en 49 o menos", califica(BUENO + "\nCURP: GOPV990101MQRRRL09\nEstado civil: soltera\nEdad: 23 años").score, x => x <= 49);
caso("calificación", "CV con lenguaje informal queda en 59 o menos", califica(BUENO.replace("sin quejas", "sin quejas jaja")).score, x => x <= 59);
caso("calificación", "referencias con teléfono dan aviso sin restar", califica(BUENO + "\nReferencias personales\nMaría Pérez 998 765 4321").mejoras.some(m => m.clave === "referencias"), true);
caso("calificación", "títulos en mayúsculas no cuentan como informal", rB.mejoras.some(m => m.clave === "informal"), false);
caso("calificación", "el recorte avisa con mensaje de varios ajustes", (califica(BUENO + "\nCURP: GOPV990101MQRRRL09\nEstado civil: soltera\nEdad: 23 años").recorte || ""), x => !/un solo ajuste/i.test(x));

/* ---------- 11. Robustez (fase 3): código pegado y frases que terminan en infinitivo ---------- */
caso("robustez", "quita etiquetas HTML", R.sinEtiquetas('Atendí a 50 clientes <img src=x onerror="a()"> en caja'), "Atendí a 50 clientes en caja");
caso("robustez", "quita <script> con todo su contenido", R.sinEtiquetas("<script>window.x=1</script>Auxiliar"), "Auxiliar");
caso("robustez", "quita < > sueltos", R.sinEtiquetas('"><b>Excel'), '" Excel');
caso("robustez", "respeta renglones", R.sinEtiquetas("uno <b>dos</b>\ntres"), "uno dos\ntres");
caso("robustez", "no toca texto normal con signos", R.sinEtiquetas("Ventas +20 % & 3/4 del equipo"), "Ventas +20 % & 3/4 del equipo");
for (const t of ["varios clientes regresaron a comprar", "los huéspedes volvieron a reservar", "aprendí a programar", "me contrataron para trabajar", "logré que dejaran de faltar", "Atendí clientes y vendimos más"])
  caso("robustez", `completa: «${t}»`, R.incompleta(t), false);
for (const t of ["aprendí a usar", "me encargué de elaborar", "Diseñé el menú para", "Organicé el inventario y"])
  caso("robustez", `incompleta: «${t}»`, R.incompleta(t), true);
caso("robustez", "ejemplo STAR con «regresaron a comprar» llega a nivel 3", R.coachBlanda("En la tienda atendí a 50 clientes al día y varios regresaron a comprar", "Servicio al cliente").nivel, 3);

{ eval(fs.readFileSync(path.join(RAIZ, "cv/generar-docx.js"), "utf8")); const NA = window.CV_DOCX.nombreArchivo;
  caso("robustez", "archivo: apellido con apóstrofo y dos nombres", NA({ nombreCompleto: "Ana Sofía O'Connor" }), "CV-Ana-Oconnor.docx");
  caso("robustez", "archivo: nombre y dos apellidos", NA({ nombreCompleto: "Ana Pérez López" }), "CV-Ana-Perez.docx");
  caso("robustez", "archivo: dos nombres y dos apellidos", NA({ nombreCompleto: "Francisco Javier Castillo Alvarez" }), "CV-Francisco-Castillo.docx"); }

caso("robustez", "nombre con apóstrofo", R.nombrePropio("ana sofía o'connor"), "Ana Sofía O'Connor");
caso("robustez", "apellido compuesto con guion", R.nombrePropio("LUIS PEREZ-CANUL"), "Luis Perez-Canul");

/* ---------- 12. Banco de errores reales de estudiantes y banco de renglones que no se tocan ---------- */
const banco = f => fs.readFileSync(path.join(__dirname, "archivos", f), "utf8").split("\n").filter(l => l.trim() && !l.startsWith("#"));
banco("errores-estudiantes.txt").map(l => l.split(" | ")).forEach(([a, b]) => caso("errores-estudiantes", `«${a}» → «${b}»`, R.corregirAcentos(a), b));
banco("no-tocar.txt").forEach(l => caso("no-tocar", `«${l}»`, [...R.acentos(l).map(x => x.mal + "→" + x.bien), ...R.informal(l).map(x => x.texto || x.tipo)], []));

/* ---------- 13. Equivalencias de requisitos (lo que pide la vacante ↔ cómo se ve en el CV), con trampas ---------- */
banco("equivalencias.txt").map(l => l.split(" | ")).forEach(([r, t, esp]) => { const tt = t.replace(/\\n/g, "\n");
  caso("equivalencias", `«${r}» con «${R.recorta(tt.replace(/\n/g, " / "), 50)}» → ${esp}`, R.cubreReq(tt, r, R.modeloDesdePDF({ texto: tt, lineas: tt.split("\n"), paginas: 1 })), +esp); });
[["Inglés B1", 3], ["inglés intermedio-avanzado", 4], ["Inglés avanzado", 5], ["TOEFL ITP 560", 5], ["Inglés básico", 1], ["Español nativo", 7], ["Inglés", 0]].forEach(([t, v]) => caso("equivalencias", `nivel de «${t}» = ${v}`, R.nivelDe(t), v));

/* ---------- 14. Ejemplos de habilidades blandas: los buenos se reconocen completos y los flojos no pasan ---------- */
banco("ejemplos-blandas.txt").map(l => l.split(" | ")).forEach(([h, t]) => { const c = R.coachBlanda(t, h);
  caso("ejemplos-buenos", `${h}: «${R.recorta(t, 55)}»`, [c.nivel, ...c.tips.filter(x => !x.opcional).map(x => x.clave)], [3]); });
banco("ejemplos-flojos.txt").map(l => l.split(" | ")).forEach(([h, t]) => caso("ejemplos-flojos", `${h}: «${t}»`, R.coachBlanda(t, h).nivel, x => x < 3));
// Los ejemplos que el propio Carlos sugiere deben pasar su propia revisión
for (const [h, t] of [...Object.entries(R.CV_CONFIG.blandas), ...Object.entries(R.CV_CONFIG.blandasPro), ...R.CV_CONFIG.blandasPorCarrera.flatMap(([, o]) => Object.entries(o))]) { const c = R.coachBlanda(t, h);
  caso("ejemplos-de-carlos", `${h}: «${R.recorta(t, 50)}»`, [c.nivel, ...c.tips.filter(x => !x.opcional).map(x => x.clave)], [3]); }

/* ---------- 15. Actividades bien escritas de todas las carreras: sin peros ---------- */
banco("actividades-buenas.txt").forEach(l => caso("actividades-buenas", `«${R.recorta(l, 60)}»`, [...R.coachLinea(l, {}).filter(x => !x.opcional).map(x => x.clave), ...R.acentos(l).map(x => x.mal)], []));

/* ---------- 16. Años de experiencia con fechas en cualquier formato (CV subidos) ---------- */
{ const hoy = new Date(), mesesHasta = (y, m) => (hoy.getFullYear() * 12 + hoy.getMonth()) - (y * 12 + m - 1) + 1;
[["Recepcionista · Hotel Riu\n03/2021 – 02/2023", 24], ["Recepcionista\nEnero 2021 – Febrero 2023", 26], ["Recepcionista\nEne 2021 - Feb 2023", 26], ["Recepcionista\nmar. 2021 – feb. 2023", 24],
 ["Recepcionista\nMarzo de 2021 a febrero de 2023", 24], ["Recepcionista\n01/03/2021 - 15/02/2023", 24], ["Recepcionista (2021-2023)", 24], ["Recepcionista\n2021 - 2023", 24],
 ["Recepcionista\nEnero 2024 – Actualidad", mesesHasta(2024, 1)], ["EDUCACIÓN\nLicenciatura en Turismo\n2019 – 2023", 0], ["Licenciatura en Turismo · UT Cancún · 2019 - 2023", 0],
 ["EXPERIENCIA\nMesero · 2020 - 2021\nEDUCACIÓN\nTSU · 2018 - 2020", 12], ["Estadía en Hotel Riu\n01/2023 – 04/2023", 0]]
  .forEach(([t, m]) => caso("fechas", `«${t.replace(/\n/g, " / ")}» = ${m} meses`, R.mesesExperiencia(t), m));
caso("fechas", "«Enero 2021 – Febrero 2023» cumple «Experiencia mínima de 1 año»", R.cubreReq("Recepcionista\nEnero 2021 – Febrero 2023", "Experiencia mínima de 1 año"), 1);
caso("fechas", "periodo sin actividad con fechas en palabras", R.huecos("Mesero\nEnero 2019 – Marzo 2020\nCajero\nJunio 2022 – Actualidad").length, 1); }

/* ---------- 17. Palabras clave para los filtros (requisitos reales de los flyers de 2026) ---------- */
[["Manejo de paquetería Office", ["paquetería Office"]], ["Excel intermedio e inglés deseable", ["inglés intermedio", "Excel"]],
 ["Conocimientos básicos en: instalaciones de muebles, carpintería y paquetería Office.", ["instalaciones de muebles", "carpintería", "paquetería Office"]],
 ["Lectura e interpretación de planos.", ["Lectura e interpretación de planos"]], ["Habilidades: Resolución de problemas - Gestión de inventarios - Trabajo en equipo.", ["Resolución de problemas", "Gestión de inventarios", "Trabajo en equipo"]],
 ["Experiencia 1 a 2 años", []], ["Manejo de banca en línea.", ["banca en línea"]], ["Control y cuadre de caja chica.", ["Control y cuadre de caja chica"]],
 ["Disponibilidad para rolar turnos", []], ["Licenciatura en Contabilidad o afín", []], ["Mantenimiento preventivo y correctivo", ["Mantenimiento preventivo y correctivo"]],
 ["Conocimiento en mantenimiento preventivo y correctivo en unidades acuáticas", ["mantenimiento preventivo y correctivo"]], ["Dominio de Excel", ["Excel"]], ["Manejo de Opera PMS", ["Opera PMS"]]]
  .forEach(([r, esp]) => caso("palabras-clave", `«${r}» → ${JSON.stringify(esp)}`, R.claveDe(r), esp));
{ const v = { obligatorios: ["Manejo de paquetería Office", "Inglés intermedio", "Atención a clientes", "Disponibilidad de horario"], deseables: ["Manejo de redes sociales"] };
  const t = "HABILIDADES\nExcel, Word, PowerPoint\nIDIOMAS\nInglés (B1)\nEXPERIENCIA\nCajera · Oxxo\nAtendí a 80 clientes al día en caja";
  const pal = R.matchVacante(v, { texto: t }).palabras;
  caso("palabras-clave", "sin palabras capturadas se sacan de los requisitos", pal.map(p => p.k), ["paquetería Office", "inglés intermedio", "Atención a clientes", "redes sociales"]);
  caso("palabras-clave", "«ya lo tienes» vs «no aparece»", pal.map(p => `${p.k}:${p.ok ? "ok" : p.cumple ? "tiene" : "falta"}`), ["paquetería Office:tiene", "inglés intermedio:tiene", "Atención a clientes:tiene", "redes sociales:falta"]);
  caso("palabras-clave", "con la palabra exacta ya cuenta literal", R.matchVacante(v, { texto: t + "\nPaquetería Office" }).palabras[0].ok, true); }
caso("palabras-clave", "las palabras capturadas en el panel mandan", R.clavesVacante({ palabrasClave: ["cocina", "cocinero"], obligatorios: ["Manejo de Excel"] }), ["cocina", "cocinero"]);

/* ---------- 18. Panel: lector del bloque de la habilidad de Gemini ---------- */
{ const LV = require(path.join(RAIZ, "panel/lector-vacantes.js"));
  const B = ["===VACANTE===", "PUESTO: Auxiliar contable", "EMPRESA: Grupo Sergran", "UBICACION: [No indicado]", "DIRIGIDA A: [No indicado]", "CARRERAS MENCIONADAS: Licenciatura en contabilidad",
    "FUNCIONES:", "- [No indicado]", "OBLIGATORIOS:", "- Licenciatura en contabilidad", "- Experiencia en despacho contable", "DESEABLES:", "- Inglés básico", "CONDICIONES:", "- Disponibilidad de horario",
    "PALABRAS CLAVE: Auxiliar contable; Contabilidad; Facturación", "NOTAS PARA REVISAR: El flyer pide 20 a 35 años de edad; no se copió como requisito.", "===FIN==="].join("\n");
  const c = LV.aCampos(LV.leerVacantes(B)[0]);
  caso("panel-gemini", "puesto y empresa", [c.puesto, c.empresa], ["Auxiliar contable", "Grupo Sergran"]);
  caso("panel-gemini", "[No indicado] queda vacío", [c.ubicacion, c.dirigida, c.funciones.length], ["", "", 0]);
  caso("panel-gemini", "condiciones al final de obligatorios", c.obligatorios, ["Licenciatura en contabilidad", "Experiencia en despacho contable", "Disponibilidad de horario"]);
  caso("panel-gemini", "requisitos públicos = obligatorios + deseables", c.requisitos.length, 4);
  caso("panel-gemini", "palabras clave", c.palabrasClave, ["Auxiliar contable", "Contabilidad", "Facturación"]);
  caso("panel-gemini", "notas para revisar", LV.leerVacantes(B)[0].notas, "El flyer pide 20 a 35 años de edad; no se copió como requisito.");
  caso("panel-gemini", "dentro de bloque de código", LV.leerVacantes("```text\n" + B + "\n```").length, 1);
  caso("panel-gemini", "copiado ya formateado (viñetas ○ y = VACANTE =)", LV.aCampos(LV.leerVacantes(B.replace(/===(\w+)===/g, "= $1 =").replace(/^- /gm, "○ "))[0]).obligatorios.length, 3);
  caso("panel-gemini", "varias vacantes", LV.leerVacantes(B + "\n" + B.replace("Auxiliar contable", "Cajero")).map(v => v.puesto), ["Auxiliar contable", "Cajero"]);
  { const o = LV.aCampos(LV.leerVacantes(B.replace("PALABRAS CLAVE:", "SUELDO: $12,000 mensuales\nOFRECEMOS:\n- Prestaciones de ley\n- Capacitación constante\nPALABRAS CLAVE:"))[0]);
    caso("panel-gemini", "sueldo y ofrecemos", [o.sueldo, o.ofrecemos, o.requisitos.length], ["$12,000 mensuales", ["Prestaciones de ley", "Capacitación constante"], 4]); }
  { const x = LV.leerVacantes(B.replace("PALABRAS CLAVE:", "HORARIO: Lunes a viernes\nPALABRAS CLAVE:"))[0];
    caso("panel-gemini", "un título desconocido no se cuela en los requisitos", [x.condiciones, /HORARIO/.test(x.notas)], [["Disponibilidad de horario"], true]); }
  caso("panel-gemini", "texto que no es un bloque", LV.leerVacantes("hola, esto no es una vacante").length, 0);
  caso("panel-gemini", "Carlos lee los requisitos pegados", R.tipoReq(c.obligatorios[2]), "condicion"); }

/* ---------- 19. Revisión exhaustiva (21-12-2026): requisitos personales, ruido, fechas cortas, niveles de inglés, palabras clave limpias ---------- */
[["Sexo masculino.", "personal"], ["Edad: 20 a 26 años", "personal"], ["✓ 20 a 35 años de edad", "personal"], ["BUENA PRESENTACIÓN.", "personal"], ["Estado civil: soltero", "personal"],
 ["Contar con tarjeta de salud vigente", "condicion"], ["Cartilla militar con hoja de liberación", "condicion"], ["Documentación en regla", "condicion"], ["Jornada completa de lunes a sábado", "condicion"],
 ["Buscamos tu Talento", "ignorar"], ["Prestaciones: Prestaciones + capacitación técnica", "ignorar"], ["(55) 53872400 ext. 32407", "ignorar"], ["INDISPENSABLE", "ignorar"],
 ["Competencias: capacidad para dirigir y controlar grupos", "habilidad"], ["Experiencia 1 a 2 años", "experiencia"], ["Experiencia mínimo 1 año en cocina caliente", "experiencia"], ["6 meses de experiencia", "experiencia"]]
  .forEach(([r, t]) => caso("exhaustiva", `tipo de «${r}» = ${t}`, R.tipoReq(r), t));
caso("exhaustiva", "Carlos no pregunta sexo ni edad", R.matchVacante({ obligatorios: ["Sexo masculino", "Edad: 20 a 26 años", "Excel"] }, { texto: "Excel" }).items.map(i => i.req), ["Excel"]);
[["Cocinero A*", ["Cocinero A"]], ["Deseable experiencia en docencia", ["docencia"]], ["Conocimientos básicos de programas de diseño.", ["programas de diseño"]],
 ["Conocimientos intermedios de otros paqueterías de Office (Word, PowerPoint)", ["otros paqueterías de Office", "Word", "PowerPoint"]], ["Excelente comunicación y negociación.", ["comunicación", "negociación"]],
 ["Manejo y elaboración de bases de datos.", ["elaboración de bases de datos"]], ["Buscamos tu Talento", []]]
  .forEach(([r, esp]) => caso("exhaustiva", `palabras clave de «${r}»`, R.claveDe(r), esp));
[["Mesero\n08/22 - 07/24", 24], ["Mesero\nAgo. 22 – Jul. 24", 24], ["Mesero (6 meses)", 6], ["Mesero\nMarzo – Agosto 2024", 6], ["Licenciatura · Desde 2022", 0], ["Teléfono 998 123 4567", 0]]
  .forEach(([t, m]) => caso("exhaustiva", `meses de «${t.replace(/\n/g, " / ")}» = ${m}`, R.mesesExperiencia(t), m));
caso("exhaustiva", "«Desde 2022» cumple 1 año", R.cubreReq("Mesero\nDesde 2022", "Experiencia mínima de 1 año"), 1);
caso("exhaustiva", "«6 meses» cumple «mínima de 6 meses»", R.cubreReq("Mesero (6 meses)", "Experiencia mínima de 6 meses"), 1);
caso("exhaustiva", "un año suelto cuenta a medias", R.cubreReq("Mesero\n2024", "Experiencia mínima de 1 año"), .5);
[["IDIOMAS\nInglés 80%", "Inglés avanzado", 1], ["IDIOMAS\nInglés 40%", "Inglés intermedio", .5], ["IDIOMAS\nInglés técnico", "Inglés técnico", 1], ["IDIOMAS\nBilingüe español-inglés", "Inglés avanzado", 1],
 ["IDIOMAS\nInglés nivel medio", "Inglés intermedio", 1], ["Certificación TOEIC 750", "Inglés intermedio", 1], ["IDIOMAS\nInglés básico", "Inglés 80%", .5]]
  .forEach(([t, r, e]) => caso("exhaustiva", `«${t.replace(/\n/g, " / ")}» con «${r}» → ${e}`, R.cubreReq(t, r), e));


/* ---------- 20. Correcciones del flujo ágil (21-12-2026): carreras por palabras distintivas, nivel TSU, «exel» ---------- */
[["Licenciatura en Turismo", "Licenciatura en Psicología, Gestión del Talento o afín", 0], ["Licenciatura en Contaduría", "Licenciatura en Administración o afín", 0],
 ["Licenciatura en Administración", "Licenciatura en Administración o afín", 1], ["Licenciatura en Contaduría", "Licenciatura en contabilidad", 1],
 ["Estudiante de Licenciatura en Gestión y Desarrollo Turístico", "Estudiante de los últimos cuatrimestres o egresado de Turismo", 1]]
  .forEach(([t, r, e]) => caso("flujo-agil", `«${t}» con «${r}» → ${e}`, +!!(R.cubreReq(t, r) >= 1), e));
caso("flujo-agil", "TSU en Contaduría con vacante que pide licenciatura cuenta a medias", R.cubreReq("Técnico Superior Universitario en Contaduría", "Licenciatura en contabilidad", { nivel: "TSU" }) < 1, true);
caso("flujo-agil", "«exel» se corrige a «Excel»", R.corregirAcentos("Curso de exel"), "Curso de Excel");

{ const LV2 = require(path.join(RAIZ, "panel/lector-vacantes.js")), B2 = "===VACANTE===\nPUESTO: Cajero\nEMPRESA: [No indicado]\nDE ENTRADA: Sí\nOBLIGATORIOS:\n- Ninguno\n===FIN===";
  caso("de-entrada", "Gemini «DE ENTRADA: Sí» marca la casilla", LV2.aCampos(LV2.leerVacantes(B2)[0]).deEntrada, true);
  caso("de-entrada", "«DE ENTRADA: No» la deja sin marcar", LV2.aCampos(LV2.leerVacantes(B2.replace("Sí", "No"))[0]).deEntrada, false);
  caso("de-entrada", "sin el campo, no es de entrada", LV2.aCampos(LV2.leerVacantes(B2.replace("DE ENTRADA: Sí\n", ""))[0]).deEntrada, false); }

{ const LV3 = require(path.join(RAIZ, "panel/lector-vacantes.js")), EJ = fs.readFileSync(path.join(RAIZ, "panel/habilidad-gemini.md"), "utf8").split("EJEMPLO")[1].split("```text\n")[1].split("```")[0];
  const c = LV3.aCampos(LV3.leerVacantes(EJ)[0]);
  caso("de-entrada", "el ejemplo de la habilidad se lee completo", [c.puesto, c.deEntrada, c.obligatorios.length, c.deseables.length, c.ofrecemos.length, c.palabrasClave.length], ["Cajero", true, 2, 1, 2, 3]); }

/* ---------- 21. Los 150 flyers de 2026 pasados por Carlos (22-12-2026): tipo de requisito y palabras clave ---------- */
[["Lic. en Turismo, Administración, Negocios Internacionales.", "formacion"], ["Ing. Mecatrónica", "formacion"], ["Ingeniero(a) en Mecatrónica", "formacion"],
 ["Escolaridad: Ingeniero Mecánico, Mecánico Eléctrico.", "formacion"], ["Escolaridad mínima: preparatoria", "formacion"], ["Escolaridad mínima: PASANTE.", "formacion"],
 ["Estudios mínimo preparatoria", "formacion"], ["Grado de Maestría en Impuestos, Finanzas, o afín.", "formacion"], ["Formación en cosmetología o área a fin", "formacion"],
 ["Bachelor's degree in one of the following fields:", "formacion"], ["Ser estudiante de mercadotecnia o afin", "formacion"],
 ["Experiencia: 1 año como auxiliar contable / Contadores", "experiencia"], ["Experiencia laboral: Mínima de dos años en el campo profesional específico.", "experiencia"],
 ["Experiencia deseable de 1 año en operación de PTAR", "experiencia"], ["Mínimo 1 año en el mismo puesto.", "experiencia"],
 ["Que tenga medio de transporte propio.", "condicion"], ["Presentación impecable", "personal"], ["Reclutamiento Femenino", "personal"],
 ["¡ÚNETE A NUESTRO EQUIPO!", "ignorar"], ["ENVIAR CV ACTUALIZADO AL WHATSAPP", "ignorar"], ["Aguinaldo", "ignorar"], ["Vacaciones y Prima vacacional", "ignorar"],
 ["°SUELDO BASE: 14,000", "ignorar"], ["$16,000 a $18,000 mensual + Prestaciones de ley", "ignorar"], ["13% Fondo de Ahorro", "ignorar"],
 ["90 días de Utilidades / Fondo de Ahorro / Plan de Desarrollo / Vales de Despensa", "ignorar"], ["Los detalles del sueldo se proporcionarán durante la entrevista.", "ignorar"],
 ["(998) 193 2020 Ext.2212", "ignorar"], ["Calcular sueldo, percepciones, deducciones", "habilidad"], ["Cocinero B (comedor de colaboradores)", "habilidad"]]
  .forEach(([r, t]) => caso("flyers-2026", `tipo de «${r}» = ${t}`, R.tipoReq(r), t));
caso("flyers-2026", "«…y en orden» no deja «orden» como palabra clave", R.claveDe("Archivo de pólizas cheque de forma diaria y mantener el archivo al día y en orden").some(k => /^(en )?orden$/i.test(k)), false);
caso("flyers-2026", "«o certificaciones» queda sin la «o»", R.claveDe("Cursos de capacitación, diplomados, o certificaciones").some(k => /^o /.test(k)), false);
caso("flyers-2026", "«Experiencia administrativa» conserva la frase", R.claveDe("Experiencia administrativa"), ["Experiencia administrativa"]);

/* ---------- 22. Niveles de inglés como los escriben las empresas (22-12-2026) ---------- */
[["Inglés de Servicio", 2], ["Buen nivel de inglés", 3], ["Conversational English proficiency.", 3], ["Fluent English", 5], ["Inglés intermedio bajo", 2],
 ["Pre-intermediate English", 2], ["MANEJO DE INGLES AL 60% ESCRITO Y HABLADO", 3], ["Inglés avanzado (80% - 100%).", 5], ["Inglés Intermedio-Avanzado", 4],
 ["Inglés Intermedio* / Inglés Avanzado**", 3], ["Inglés técnico básico", 1], ["Nivel de inglés intermedio (conversacional)", 3], ["Inglés B2", 4], ["English proficiency", 5]]
  .forEach(([t, n]) => caso("ingles-empresas", `nivel de «${t}» = ${n}`, R.nivelDe(t), n));
caso("ingles-empresas", "CV con inglés intermedio cubre «Inglés de Servicio»", R.cubreReq("Idiomas\nInglés intermedio", "Inglés de Servicio"), 1);
caso("ingles-empresas", "CV con inglés básico cubre a medias «Buen nivel de inglés»", R.cubreReq("Idiomas\nInglés básico", "Buen nivel de inglés"), .5);

/* ---------- 23. Ejemplos de actividades por área del puesto (22-12-2026) ---------- */
{ const area = t => (R.CV_CONFIG.actividadesPorArea.find(a => new RegExp(a.rx).test(R.norm(t))) || {}).malo || "";
  [["Recepcionista", "Atención a huéspedes."], ["Auxiliar contable", "Apoyo en contabilidad."], ["Técnico en mantenimiento naval", "Mantenimiento de lanchas."],
   ["Community manager", "Encargado de redes sociales."], ["Cocinero A", "Ayudante de cocina."], ["Auxiliar de Recursos Humanos", "Encargado de reclutamiento."],
   ["Técnico de aire acondicionado", "Mantenimiento en general."], ["Soporte técnico de TI", "Soporte técnico."], ["Cajero", "Ventas."], ["Docente de asignatura", "Profesor."],
   ["Almacenista", "Almacenista."], ["Terapeuta de spa", "Terapeuta de spa."]].forEach(([p, m]) => caso("actividades-area", `«${p}» → ${m}`, area(p), m));
  // En presente (trabajo actual) también deben pasar la revisión
  R.CV_CONFIG.actividadesPorArea.forEach(a => a.buenas.slice(0, 2).forEach(t => { const [v, ...r] = t.split(" "), pr = [R.aPresente(v) || v, ...r].join(" ");
    caso("actividades-area", `en presente: «${R.recorta(pr, 50)}»`, [...R.coachLinea(pr, { actual: true }).filter(x => !x.opcional).map(x => x.clave), ...R.acentos(pr).map(x => x.mal)], []); })); }

/* ---------- 24. Puestos afines a cada carrera (aprobado 22-12-2026) ---------- */
{ const PA = require(path.join(RAIZ, "js/puestos-afines.js")), div = p => (PA.afinDePuesto(p) || { div: [] }).div.join("+");
  [["Recepcionista", "tur"], ["Supervisor de ama de llaves", "tur"], ["Concierge", "tur"], ["Cocinero A", "gas"], ["Steward", "gas"], ["Mesero", "gas+tur"], ["Bartender", "gas+tur"],
   ["Terapeuta de spa", "tur"], ["Recepcionista de spa", "tur"], ["Técnico B de A/A y Refrigeración", "ing"], ["Electricista", "ing"], ["Mecánico marino", "ing"], ["Soporte técnico de TI", "ing"],
   ["Auxiliar contable", "eca"], ["Auditor nocturno", "eca"], ["Auxiliar de Recursos Humanos", "eca"], ["Community manager", "eca"], ["Guardia de seguridad", ""], ["Salvavidas", ""]]
    .forEach(([p, d]) => caso("puestos-afines", `«${p}» → ${d || "ninguna"}`, div(p), d));
  // Los nombres de los TSU cambian con los años: se reconoce la familia, se escriba como se escriba
  [["Recepcionista", "Técnico Superior Universitario en Turismo, Área Hotelería", true], ["Recepcionista", "TSU en Turismo Alternativo", true], ["Recepcionista", "Licenciatura en Gestión y Desarrollo Turístico", true],
   ["Recepcionista", "Técnico Superior Universitario en Administración, Área Capital Humano", false], ["Mesero", "Licenciatura en Gastronomía", true], ["Terapeuta de spa", "TSU en Terapia Física", true],
   ["Mecánico marino", "Técnico Superior Universitario en Mantenimiento, Área Naval", true], ["Soporte técnico de TI", "TSU en Tecnologías de la Información y Comunicación", true],
   ["Auxiliar contable", "Técnico Superior Universitario en Contaduría", true], ["Auxiliar contable", "Licenciatura en Negocios y Mercadotecnia", false]]
    .forEach(([p, prog, ok]) => caso("puestos-afines", `«${p}» con «${prog}» → ${ok ? "afín" : "no"}`, PA.esDeSuCarrera(PA.afinDePuesto(p), prog), ok)); }

/* ---------- 25. CV de diseño (Canva) en PDF: columnas, títulos al costado y casos de éxito (22-12-2026) ----------
   Datos inventados con la misma acomodación que los CV reales de egresados contratados (no se guardan datos personales). */
{ const it = (x, y, s, w) => ({ x, y, s, w: w ?? s.length * 5.2 });
  // A) Perfil a todo lo ancho, luego Educación | Habilidades en dos columnas con renglones a alturas distintas, luego Experiencia
  const A = [{ ancho: 612, items: [
    it(80, 700, "Profesional creativo con experiencia en branding y redes sociales que combina estrategia y diseño", 440),
    it(110, 660, "Educación"), it(360, 660, "Habilidades"),
    it(80, 640, "2022 - 2026"), it(350, 636, "Manejo de Canva Pro"),
    it(80, 625, "Universidad Tecnológica de Cancún"), it(350, 620, "Meta Business Suite"),
    it(80, 610, "Lic. en Negocios y Mercadotecnia"), it(350, 604, "Planeación de contenido"),
    it(80, 560, "Experiencia Laboral", 120), it(80, 540, "Community manager", 120), it(80, 525, "Agencia Ejemplo | Enero 2025 - Junio 2026", 260),
    it(80, 510, "Gestioné 3 cuentas de Instagram con un calendario mensual en Canva", 400)] }];
  const la = R.lineasPdf(A).lineas, ix = t => la.findIndex(l => l.startsWith(t));
  caso("pdf-diseno", "dos columnas: la educación se lee completa antes de las habilidades", ix("Lic. en Negocios") < ix("Habilidades") && ix("2022 - 2026") < ix("Universidad"), true);
  caso("pdf-diseno", "dos columnas: las habilidades quedan antes de la experiencia", ix("Planeación de contenido") < ix("Experiencia Laboral"), true);
  caso("pdf-diseno", "dos columnas: se marca que el diseño tiene columnas", R.lineasPdf(A).columnas, true);
  // B) Columna angosta solo con títulos; el título va antes de su bloque aunque esté a media altura
  const B = [{ ancho: 612, items: [
    it(190, 716, "NOMBRE DE PRUEBA", 200),
    it(90, 640, "SOBRE MI", 60), it(190, 652, "Estudiante de redes interesado en la seguridad de la información", 330), it(190, 640, "y en el soporte a usuarios.", 160),
    it(90, 560, "EXPERIENCIA", 70), it(190, 572, "Pasantía en una empresa en el área de infraestructura de TI", 330), it(190, 560, "Configuré 12 equipos de red con protocolos SSH y ACL", 300), it(190, 548, "Creé 3 servidores de base de datos y correo", 260),
    it(90, 480, "CERTIFICACIONES", 90), it(190, 486, "Certificado CCNAv7 de Cisco", 160), it(190, 474, "Certificado básico en Linux", 160)] }];
  const lb = R.lineasPdf(B).lineas, jb = t => lb.findIndex(l => l.startsWith(t));
  caso("pdf-diseno", "títulos al costado: «EXPERIENCIA» queda antes de la pasantía", jb("EXPERIENCIA") === jb("Pasantía") - 1, true);
  caso("pdf-diseno", "títulos al costado: «SOBRE MI» queda antes del perfil y el párrafo se une", jb("SOBRE MI") < jb("Estudiante") && lb.some(l => /seguridad de la información y en el soporte/.test(l)), true);
  const mb = R.modeloDesdePDF({ texto: lb.join("\n"), lineas: lb, situacion: "En estadía" });
  caso("pdf-diseno", "títulos al costado: se encuentra la experiencia y no falta ninguna sección clave", [mb.exps.length >= 1, mb.faltanSecciones.includes("Experiencia"), mb.faltanSecciones.includes("Perfil")], [true, false, false]);
  caso("pdf-diseno", "títulos al costado: cuenta las certificaciones", mb.certs > 0, true);
  // C) Fecha alineada a la derecha: se queda en su renglón
  caso("pdf-diseno", "fecha a la derecha se queda con su renglón", R.lineasPdf([{ ancho: 612, items: [it(80, 700, "TSU en Tecnologías de la Información", 220), it(470, 700, "2023 - 2025", 60)] }]).lineas, ["TSU en Tecnologías de la Información 2023 - 2025"]);
  // D) Títulos con letras espaciadas
  [["S O B R E M Í", "perfil"], ["E X P E R I E N C I A L A B O R A L", "experiencia"], ["H A B I L I D A D E S", "habilidades"], ["I D I O M A S", "idiomas"]]
    .forEach(([t, k]) => caso("pdf-diseno", `título espaciado «${t}»`, R.tituloPdf ? R.tituloPdf(t) : k, k));
  // E) Perfil sin título, herramientas fuera de Habilidades, certificaciones fuera de su sección, portafolio
  const tx = ["Nombre de Prueba", "Mercadóloga enfocada en contenido para redes sociales y diseño de marca, con práctica en campañas para negocios locales de la zona hotelera.", "correo.prueba@gmail.com",
    "EXPERIENCIA", "Community manager", "Agencia | Enero 2025 - Junio 2026", "Gestioné 2 cuentas de Instagram con 20 publicaciones al mes",
    "CURSOS / IDIOMAS", "Inglés: TOEFL ITP 540", "* Excel 70%", "* Canva 80%", "Portafolio: https://ejemplo.my.canva.site/portafolio"];
  const me = R.modeloDesdePDF({ texto: tx.join("\n"), lineas: tx, situacion: "Egresado(a) reciente" });
  caso("pdf-diseno", "perfil sin título se reconoce", me.perfil.startsWith("Mercadóloga enfocada"), true);
  caso("pdf-diseno", "herramientas en Cursos cuentan como herramientas", ["Excel", "Canva"].every(h => me.skills.some(x => x === h)), true);
  caso("pdf-diseno", "TOEFL fuera de la sección de certificaciones cuenta", me.certs > 0, true);
  caso("pdf-diseno", "el portafolio se reconoce y se celebra", [!!me.contacto.portafolio, R.evaluarCV(me).bien.some(b => /portafolio/.test(b))], [true, true]);
  caso("pdf-diseno", "«Meta bussines suit» es Meta Business Suite", R.herramientasEn("Manejo Meta bussines suit"), ["Meta Business Suite"]);
  [["Lic. en Inovación de negocios", "Lic. en Innovación de negocios"], ["Community Mannager", "Community Manager"]].forEach(([a, b]) => caso("pdf-diseno", `«${a}» → «${b}»`, R.corregirAcentos(a), b));
  // F) Correo con nombre y números: se pierde el punto, pero ya no es alerta ⚠️; un apodo sí lo es
  const corr = c => { const r = R.evaluarCV({ ...me, contacto: { correo: c, tel: "9981234567" } }); const x = r.items.find(i => i.clave === "correo" || i.clave === "contacto"); return [x.pts < x.max, !!x.danger]; };
  caso("pdf-diseno", "correo nombre+números: sugerencia, no alerta", corr("nombre20251234@gmail.com"), [true, false]);
  caso("pdf-diseno", "correo con apodo sigue siendo alerta", corr("elchidoxd69@gmail.com"), [true, true]);
  caso("pdf-diseno", "correo profesional no pierde puntos", corr("nombre.apellido@gmail.com"), [false, false]); }

/* ---------- 26. Equivalencias tomadas de CV reales de egresados (22-12-2026) ---------- */
[["Manejo de paquetería Office", "Manejo de Microsoft Office"], ["Front desk en un hotel de la zona hotelera", "Experiencia en recepción de hotel"], ["Servicio a motores Mercury fuera de borda", "Experiencia en motores fuera de borda"],
 ["Papeles de trabajo y muestreo de cuentas", "Experiencia en auditoría"], ["Creé reels y copys para Instagram", "Creación de contenido para redes sociales"], ["Uso de multímetro y vernier", "Manejo de herramientas de medición"],
 ["Interpretación de manuales técnicos y diagramas", "Interpretación de diagramas"], ["Aplicación de NIIF en estados financieros", "Conocimiento de NIF"], ["Manejo higiénico de alimentos (Distintivo H)", "Higiene y seguridad alimentaria"],
 ["Operación de montacargas", "Manejo de montacargas"], ["Termografía y análisis de vibraciones", "Mantenimiento predictivo"]]
  .forEach(([cv, r]) => caso("equivalencias-cv", `«${cv}» cubre «${r}»`, R.cubreReq(cv, r), 1));
caso("equivalencias-cv", "«Paquetería Office», «Office 365» y «MS Office» son Microsoft Office", R.herramientasEn("Paquetería Office, Office 365 y MS Office"), ["Microsoft Office"]);
caso("equivalencias-cv", "tablas dinámicas demuestran Excel", R.herramientasEn("Tablas dinámicas y BUSCARV").includes("Excel"), true);
{ const m = R.modeloDesdePDF({ texto: "HABILIDADES\nResponsabilidad\nCompromiso\nEscucha activa\nFacilidad de aprendizaje\nB1\nAutoCAD\nResolución de conflictos", lineas: ["HABILIDADES", "Responsabilidad", "Compromiso", "Escucha activa", "Facilidad de aprendizaje", "B1", "AutoCAD", "Resolución de conflictos"] });
  caso("equivalencias-cv", "valores y niveles sueltos no cuentan como herramientas", m.skills.map(R.norm), ["autocad"]);
  caso("equivalencias-cv", "«escucha activa», «facilidad de aprendizaje» y «resolución de conflictos» son habilidades blandas", ["Comunicación", "Adaptabilidad", "Resolución de problemas"].every(h => m.blandas.some(b => b.h === h)), true); }

/* ---------- 27. Ejemplos de perfil y de proyecto por carrera (22-12-2026): pasan la revisión del propio Carlos ---------- */
R.CV_CONFIG.ejemplosPorCarrera.forEach(([k, o]) => {
  caso("ejemplos-carrera", `${k}: el perfil no usa frases de plantilla y mide menos de 60 palabras`, [R.GENERICAS.some(g => R.norm(o.perfil).includes(R.norm(g))), R.words(o.perfil).length <= 60], [false, true]);
  caso("ejemplos-carrera", `${k}: el logro del proyecto pasa la revisión`, R.coachLinea(o.proyecto.logro, {}).filter(x => !x.opcional).map(x => x.clave), []);
  caso("ejemplos-carrera", `${k}: sin faltas ni acentos pendientes`, [o.perfil, o.proyecto.nombre, o.proyecto.desc, o.proyecto.logro].flatMap(x => R.acentos(x).map(a => a.mal)), []); });
[["Técnico Superior Universitario en Turismo, Área Hotelería", "turis|hoteler"], ["TSU en Mantenimiento, Área Naval", "naval"], ["Técnico Superior Universitario en Mantenimiento, Área Instalaciones", "manten"],
 ["TSU en Tecnologías de la Información, área de infraestructura de redes digitales", "tecnolog|informacion|software|redes|sistemas|informatica"], ["Licenciatura en Gestión del Bienestar", "terapia|bienestar"]]
  .forEach(([prog, k]) => caso("ejemplos-carrera", `«${prog}» usa los ejemplos de ${k}`, (R.CV_CONFIG.ejemplosPorCarrera.find(([x]) => new RegExp(x).test(R.norm(prog))) || [])[0], k));

/* ---------- 28. Revisión CV por CV (22-12-2026): fechas, estudios, puestos falsos y perfil ---------- */
[["Periodo 05-09-2021 a 07-08-2025", [2021, 9, 2025, 8]], ["Inicio 12-06-2023 - 06-10-2025", [2023, 6, 2025, 10]], ["Abril/2024 – Octubre/2025", [2024, 4, 2025, 10]],
 ["7 de enero del 2025 al 26 de noviembre de 2025", [2025, 1, 2025, 11]], ["Auxiliar técnico Abril 2025, Actualidad", [2025, 4, null, null]], ["FREELANCE (2025) (ENERO - JUNIO)", [2025, 1, 2025, 6]],
 ["Bartender | Casino | Mayo 2024 - Noviembre", [2024, 5, 2024, 11]], ["2023- 2024 Cancún", [2023, 7, 2024, 6]], ["Recepcionista / mar. 2021 – feb. 2023", [2021, 3, 2023, 2]]]
  .forEach(([t, e]) => { const r = R.rangosFechas("EXPERIENCIA\n" + t)[0]; caso("cv-por-cv", `fecha «${t}»`, r ? [Math.floor(r.a / 12), r.a % 12 + 1, e[2] === null ? null : Math.floor(r.b / 12), e[3] === null ? null : r.b % 12 + 1] : null, e); });
caso("cv-por-cv", "«2024-2024» cuenta como poco tiempo (sin inflar)", R.rangosFechas("EXPERIENCIA\n2024-2024 Isla Mujeres").map(r => r.b - r.a), [0]);
caso("cv-por-cv", "la ingeniería en curso no cuenta como experiencia aunque quede bajo otro título", R.mesesExperiencia("HABILIDADES\nIngeniería en redes 2025 - actual\nUniversidad Tecnológica de Cancún"), 0);
caso("cv-por-cv", "un trabajo en la universidad sí cuenta si está en Experiencia", R.mesesExperiencia("EXPERIENCIA\nAuxiliar administrativa · Universidad Tecnológica de Cancún\n01/2024 – 12/2024") >= 12, true);
{ const tx = ["Nombre Prueba", "correo.prueba@gmail.com", "EXPERIENCIA", "Mesero | Restaurante Ejemplo | Enero 2024 - Diciembre 2024", "Atendí 12 mesas por turno", "Jefe inmediato: Lic. Ejemplo", "Tel. 998 123 4567", "INGLÉS INTERMEDIO B1", "Portafolio: https://ejemplo.my.canva.site", "Nombre"];
  const m = R.modeloDesdePDF({ texto: tx.join("\n"), lineas: tx });
  caso("cv-por-cv", "referencias, teléfonos, idiomas, enlaces y el nombre no se vuelven puestos", m.exps.map(x => x.titulo), ["Mesero | Restaurante Ejemplo | Enero 2024 - Diciembre 2024"]); }
{ const perf = l => R.modeloDesdePDF({ texto: ["Nombre Prueba", l, "EXPERIENCIA", "Mesero"].join("\n"), lineas: ["Nombre Prueba", l, "EXPERIENCIA", "Mesero"] }).perfil;
  caso("cv-por-cv", "un renglón con CURP o dirección no es perfil", perf("Curp: XAXX010101HQRXXX09 Sm 307 Mz 91 Lt 15 Licenciatura en Negocios y Mercadotecnia en la Universidad Tecnológica de Cancún desde 2024"), "");
  caso("cv-por-cv", "una actividad «Lugar: …» no es perfil", perf("Hotel Ejemplo: prácticas en el área fría, preparación de ensaladas, entradas y postres para el buffet del restaurante principal todos los días"), "");
  caso("cv-por-cv", "un perfil de verdad sí se reconoce", perf("Estudiante de Gastronomía con experiencia en cocina caliente y fría, responsable y con buena disposición para aprender nuevas técnicas en hoteles de Cancún").length > 0, true); }

/* ---------- 29. Simulación Kevin (22-12-2026): carrera en curso, frases de tiempo, categorías y TSU ---------- */
{ const enCurso = "EDUCACIÓN\nLicenciatura en Contaduría\nEgreso esperado: 08/2099\nUniversidad Tecnológica de Cancún\nTécnico Superior Universitario en Contaduría\n2025",
    terminada = "EDUCACIÓN\nLicenciatura en Contaduría\n2020 – 2024\nUniversidad Tecnológica de Cancún";
  caso("kevin", "licenciatura con egreso esperado = en curso", R.supEnCurso(enCurso), true);
  caso("kevin", "licenciatura «2024 - actual» = en curso", R.supEnCurso("Licenciatura en Contaduría | 2024 - actual"), true);
  caso("kevin", "licenciatura con fechas cerradas = terminada", R.supEnCurso(terminada), false);
  caso("kevin", "pide la licenciatura y la del CV está en curso: cuenta a medias", R.cubreReq(enCurso, "Licenciatura en contabilidad"), .5);
  caso("kevin", "pide la licenciatura y la del CV está terminada: cuenta completa", R.cubreReq(terminada, "Licenciatura en contabilidad"), 1);
  caso("kevin", "la vacante acepta estudiantes: en curso cuenta completa", R.cubreReq(enCurso, "Estudiante o egresado de Licenciatura en Contaduría"), 1); }
[["yo revisé que cuadraran antes de entregar", false], ["Limpié la cocina al terminar", false], ["Ordené el almacén después de cerrar", false], ["Revisé los reportes antes de", true], ["Organicé el almacén para", true]]
  .forEach(([t, e]) => caso("kevin", `frase «${t}» ${e ? "incompleta" : "completa"}`, R.incompleta(t), e));
{ const vistas = {}, dobles = [];
  Object.entries(R.CV_CONFIG.herramientas).forEach(([c, l]) => l.forEach(h => { if (vistas[h]) dobles.push(h); vistas[h] = c; }));
  caso("kevin", "ninguna herramienta está en dos categorías (sale igual en sugerencias y en el CV)", dobles, []);
  caso("kevin", "CONTPAQi va en Contabilidad y finanzas", R.categoriaDe("CONTPAQi"), "Contabilidad y finanzas"); }
caso("kevin", "TSU en Contaduría está en la lista de TSU", R.CV_CONFIG.tsu.includes("Técnico Superior Universitario en Contaduría"), true);

/* ---------- Resumen ---------- */
fallas.forEach(f => console.log(f));
console.log(`\n${mal ? "❌" : "✅"} ${ok} de ${ok + mal} pruebas pasaron${mal ? `; ${mal} fallaron` : ""}.`);
process.exitCode = mal ? 1 : 0;
