/* Capturas de celular (360 y 390 px) de cada pantalla de Carlos y revisión automática de desbordes.
   Uso: node pruebas/capturas-movil.js   → guarda las imágenes en /tmp/cv-capturas y falla si algo se sale de la pantalla. */
const { chromium } = require("playwright"), fs = require("fs");
const OUT = process.env.CV_CAPTURAS || "/tmp/cv-capturas"; fs.mkdirSync(OUT, { recursive: true });
const CV = { nombreCompleto: "Valeria Gomez Canche", situacion: "Egresado(a) reciente", objetivo: "Customer Experience", carrera: "Licenciatura en Gestión y Desarrollo Turístico", nivel: "Licenciatura",
  egreso: { m: 7, y: 2025 }, tsuPrevio: { nombre: "Técnico Superior Universitario en Turismo, Área Hotelería", anio: "2023" }, programa: "Licenciatura en Gestión y Desarrollo Turístico", estudios: [],
  experiencias: [{ tipo: "estadia", puesto: "Recepcionista", empresa: "Hotel Riu Palace Las Américas", ciudad: "Cancún, Q. Roo", ini: { m: 1, y: 2025 }, fin: { m: 4, y: 2025 }, actual: false,
    acts: ["Atendí a 60 huéspedes al día en recepción", "Gestioné 15 reservaciones diarias por teléfono y correo"], tools: ["Opera PMS"] }],
  proyectos: [{ nombre: "Ruta ecoturística en Puerto Morelos", desc: "Diseño de un recorrido turístico sustentable", logro: "Presenté la ruta ante 3 profesores y obtuvimos la calificación más alta" }],
  blandas: [{ h: "Servicio al cliente", ej: "" }], skills: ["Opera PMS", "Excel"], usosIA: [], idiomas: [{ idioma: "Inglés", nivel: "B1" }], certs: [],
  ciudad: "Cancún, Q. Roo", tel: "998 123 4567", correo: "valeria.gomez@gmail.com", link: "", perfil: "", perfilEditado: false };
// El mismo CV con palabras larguísimas sin espacios (correo, enlace y empresa pegados): nada debe salirse de la pantalla
const LARGO = JSON.parse(JSON.stringify(CV)); Object.assign(LARGO, { correo: "valeria.fernanda.gomez.canche.2025@gmail.com", link: "linkedin.com/in/valeria-fernanda-gomez-canche-licenciada-en-turismo-cancun",
  experiencias: [{ ...CV.experiencias[0], empresa: "CorporacionInternacionalDeServiciosTuristicosDelCaribeMexicano", acts: ["Atendí a 60 huéspedes al día en recepción con el sistema https://reservaciones.hotelriupalacelasamericas.com/panel/administracion", ...CV.experiencias[0].acts] }] });
const PANTALLAS = [
  ["menu", "menu"], ["f_datos", "datos"], ["f_datos", "datos-error", async p => { await p.fill("#cvCtl [name=correo]", "valeria@gmial.com"); await p.click("#cvDock [data-nav=sig]"); await p.waitForTimeout(600); }],
  ["f_edu", "educacion"], ["f_exp:0", "experiencia"], ["f_exp:0", "experiencia-error", async p => { await p.fill("#cvCtl [name=fy]", "2024"); await p.click("#cvDock [data-nav=sig]"); await p.waitForTimeout(600); }],
  ["b3_acts:0", "actividades", async p => { await p.click("#cvCtl .cv-tools-ficha summary"); await p.waitForTimeout(300); }], ["f_proy:0", "proyecto"],
  ["req:0", "requisito"], ["req_idioma:0", "idioma"], ["bl_ej:0", "blanda"], ["b5_tools", "herramientas"], ["b7_perfil", "perfil"], ["b8_preview", "vista-previa"],
  ["b3_acts:0", "cv-en-vivo", async p => { await p.click("[data-vivo]:visible"); await p.waitForTimeout(500); }],
  ["b8_preview", "palabras-clave", async p => { await p.waitForTimeout(2500); await p.evaluate(() => { const b = document.querySelector("#cvMsgs [data-kw-add]"); if (b) b.scrollIntoView({ block: "center" }); }); await p.waitForTimeout(500); }, { ...CV, __vac: "avasa-customer-experience" }],
  ["f_extras", "extras", async p => { await p.evaluate(() => document.querySelectorAll("#cvCtl details").forEach(d => d.open = true)); await p.waitForTimeout(300); }],
  ["req_auto", "requisitos-auto"],
  ["f_dispo", "disponibilidad", async p => { await p.click("#cvCtl [data-d]:nth-child(2)"); await p.waitForTimeout(300); }, { ...CV, __vac: "boston-s-pizza-cocinero" }],
  ["b8_preview", "de-entrada", async p => { await p.waitForTimeout(2500); await p.evaluate(() => { const b = [...document.querySelectorAll("#cvMsgs b")].find(x => /Lo que valoran/.test(x.textContent)); if (b) b.scrollIntoView({ block: "start" }); }); await p.waitForTimeout(500); }, { ...CV, disponibilidad: ["Tardes"], __vac: "boston-s-pizza-cocinero" }],
  ["f_datos", "largo-datos", null, LARGO], ["f_exp:0", "largo-experiencia", null, LARGO], ["b8_preview", "largo-vista-previa", null, LARGO],
  ["b3_acts:0", "largo-cv-en-vivo", async p => { await p.click("[data-vivo]:visible"); await p.waitForTimeout(500); }, LARGO]
];
(async () => {
  const b = await chromium.launch(); let malas = 0;
  for (const ancho of [360, 390]) {
    const ctx = await b.newContext({ viewport: { width: ancho, height: 780 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    const p = await ctx.newPage(), errs = []; p.on("pageerror", e => errs.push(e.message));
    await p.goto("http://localhost:8810/#bolsa"); await p.waitForTimeout(600);
    for (const [paso, nom, accion, cvx] of PANTALLAS) {
      await p.evaluate(([cv, paso]) => { localStorage.removeItem("cesarVictorFlotante"); localStorage.setItem("cesarVictorCV", JSON.stringify({ v: 1, nombre: "Valeria", modo: "crear", vacId: cv.__vac || "avasa-customer-experience", step: paso, hist: ["menu"], req: {}, donde: {}, cv })); }, [cvx || CV, paso]);
      await p.reload(); await p.waitForTimeout(500); await p.click("#cvFab"); await p.waitForTimeout(1200);
      if (await p.locator("#cvCtl button", { hasText: "Seguir" }).count()) { await p.locator("#cvCtl button", { hasText: "Seguir" }).first().click(); await p.waitForTimeout(1200); }
      if (accion) await accion(p).catch(e => errs.push(`${nom}: ${e.message.split("\n")[0]}`));
      // Desbordes: el panel o algún elemento visible más ancho que la pantalla
      const d = await p.evaluate(w => {
        const pagina = document.documentElement.scrollWidth - document.documentElement.clientWidth;
        const body = document.querySelector("#cvBody"), fuera = [...document.querySelectorAll("#cvPanel *, #cvFloat *")].filter(el => { const r = el.getBoundingClientRect(); return r.width && el.offsetParent !== null && r.left > -1000 && !el.classList.contains("sr") && (r.right > w + 1 || r.left < -1); }).slice(0, 3).map(el => (el.className || el.tagName) + "");
        return { horiz: Math.max(pagina, body ? body.scrollWidth - body.clientWidth : 0), fuera };
      }, ancho);
      const bien = d.horiz <= 1 && !d.fuera.length;
      if (!bien) malas++;
      await p.screenshot({ path: `${OUT}/${ancho}-${nom}.png` });
      console.log(`${bien ? "✓" : "✗"} ${ancho}px ${nom}${bien ? "" : ` · desborde ${d.horiz}px ${d.fuera.join(", ")}`}`);
    }
    if (errs.length) { malas++; console.log(`✗ ${ancho}px errores: ${errs.join(" | ")}`); }
    await ctx.close();
  }
  await b.close();
  console.log(malas ? `${malas} pantalla(s) con problemas (capturas en ${OUT})` : `Todas las pantallas caben (capturas en ${OUT})`);
  process.exitCode = malas ? 1 : 0;
})();
