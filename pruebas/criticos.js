/* Recorridos críticos: volver otro día, Anterior, editar cada sección, CV guardado + vacante, crear nuevo, borrar datos,
   cambiar de vacante, revisar archivos (con y sin marca de Carlos), archivo inválido y botón de inicio.
   Uso: node pruebas/criticos.js  (necesita el sitio en http://localhost:8810) */
const { chromium } = require("playwright"), path = require("path"), fs = require("fs");
const URL = "http://localhost:8810/#bolsa";
const CV = { nombreCompleto: "Valeria Gomez Canche", situacion: "Egresado(a) reciente", objetivo: "Recepcionista", carrera: "Licenciatura en Gestión y Desarrollo Turístico", nivel: "Licenciatura",
  egreso: { m: 7, y: 2025 }, tsuPrevio: { nombre: "Técnico Superior Universitario en Turismo, Área Hotelería", anio: "2023" }, programa: "Licenciatura en Gestión y Desarrollo Turístico", estudios: [],
  experiencias: [{ tipo: "estadia", puesto: "Recepcionista", empresa: "Hotel Riu Palace", ciudad: "Cancún, Q. Roo", ini: { m: 1, y: 2025 }, fin: { m: 4, y: 2025 }, actual: false,
    acts: ["Atendí a 60 huéspedes al día en recepción", "Gestioné 15 reservaciones diarias por teléfono y correo"], tools: ["Opera PMS"] }],
  proyectos: [{ nombre: "Ruta ecoturística en Puerto Morelos", desc: "Diseño de un recorrido turístico sustentable", logro: "Presenté la ruta ante 3 profesores y obtuvimos la calificación más alta" }],
  blandas: [{ h: "Servicio al cliente", ej: "En mi estadía un huésped se quejó por una reservación duplicada, le busqué otra habitación en 10 minutos y nos dejó 5 estrellas" }],
  skills: ["Opera PMS", "Excel"], usosIA: [], idiomas: [{ idioma: "Inglés", nivel: "B1" }], certs: [], sinExp: false,
  ciudad: "Cancún, Q. Roo", tel: "998 123 4567", correo: "valeria.gomez@gmail.com", link: "", perfil: "", perfilEditado: false };
const res = []; let p, errs = [];
const W = ms => p.waitForTimeout(ms);
const St = () => p.evaluate(() => JSON.parse(localStorage.getItem("cesarVictorCV") || "{}"));
const paso = async () => ((await St()).step || "");
const btn = async (t, n = 0) => { await p.locator("#cvCtl button", { hasText: t }).nth(n).click(); await W(1300); };
const sig = async () => { await p.click("#cvDock [data-nav=sig]"); await W(1300); };
const msgs = () => p.$eval("#cvMsgs", x => x.innerText.replace(/\s+/g, " "));
const estado = async (s) => { await p.evaluate(s => { localStorage.setItem("cesarVictorCV", JSON.stringify(s)); }, s); await p.reload(); await W(600); };
const abrir = async () => { await p.click("#cvFab"); await W(1500); };
const base = (extra = {}) => ({ v: 1, nombre: "Valeria", modo: "crear", vacId: "", step: "menu", hist: [], req: {}, donde: {}, cv: JSON.parse(JSON.stringify(CV)), terminado: true, ...extra });
async function prueba(nombre, fn) {
  errs = [];
  try { const r = await fn(); const ok = r === true || (r && r.ok); res.push([ok && !errs.length, nombre, (r && r.nota) || "", errs.join(" | ")]); }
  catch (e) { res.push([false, nombre, "EXCEPCIÓN: " + e.message.split("\n")[0], errs.join(" | ")]); }
}
(async () => {
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 1300, height: 860 }, acceptDownloads: true });
  p = await ctx.newPage(); p.on("pageerror", e => errs.push(e.message));
  await p.goto(URL); await W(700);

  await prueba("Volver otro día a mitad del CV: «Seguir donde me quedé» regresa al mismo paso", async () => {
    await estado(base({ terminado: false, step: "f_exp:0", hist: ["menu", "f_datos", "f_edu"] })); await abrir();
    const s1 = await paso(); const b1 = await p.$$eval("#cvCtl button", x => x.map(y => y.innerText));
    await btn("Seguir"); const s2 = await paso();
    return { ok: s1 === "reanudar" && s2 === "f_exp:0", nota: `al abrir: ${s1} · botones: ${b1.slice(0, 3).join(" / ")} · tras seguir: ${s2}` };
  });
  await prueba("Volver otro día con el CV terminado: ofrece ver, revisar y descargar", async () => {
    await estado(base({ step: "cierre" })); await abrir();
    const b1 = (await p.$$eval("#cvCtl button", x => x.map(y => y.innerText.trim()))).join(" / ");
    return { ok: /Ver y editar/.test(b1) && /revisión final/.test(b1) && /Descargar/.test(b1), nota: b1 };
  });
  await prueba("«Anterior» en las fichas conserva lo escrito", async () => {
    await estado(base({ terminado: false, step: "f_datos", hist: ["menu"], cv: { ...JSON.parse(JSON.stringify(CV)), nombreCompleto: "" } })); await abrir();
    if (await paso() === "reanudar") await btn("Seguir");
    await p.fill("#cvCtl [name=nombre]", "Valeria Gomez Canche"); await sig();
    const s1 = await paso(); await p.click("#cvDock [data-nav=atras]"); await W(1200);
    const s2 = await paso(), v = await p.inputValue("#cvCtl [name=nombre]").catch(() => "");
    return { ok: s1 !== "f_datos" && s2 === "f_datos" && v === "Valeria Gomez Canche", nota: `${s1} → atrás → ${s2} · nombre: «${v}»` };
  });
  // Editar cada sección desde la vista previa y regresar
  const SECC = ["Sobre ti", "Educación", "Experiencia", "Proyectos", "Habilidades blandas", "Habilidades técnicas", "Contacto", "Perfil"];
  for (const sec of SECC) await prueba(`Editar «${sec}» desde la vista previa y regresar`, async () => {
    await estado(base({ step: "b8_preview", hist: ["b7_perfil"] })); await abrir();
    if (await paso() === "reanudar") await btn("Ver y editar");
    await p.locator("#cvCtl button", { hasText: sec }).first().click(); await W(1300);
    let s = await paso(); const ops = await p.$$eval("#cvCtl button", x => x.map(y => y.innerText.trim()));
    if (/^ed_/.test(s)) { await p.locator("#cvCtl button").first().click(); await W(1300); s = await paso(); }
    if (/^ed_exp|^ed_proy/.test(s)) { await p.locator("#cvCtl button").first().click(); await W(1300); s = await paso(); }
    const editado = s;
    // Guardar sin cambios
    if (await p.$("#cvDock [data-nav=sig]")) { await sig(); for (let k = 0; k < 3 && /^(f_|b|bl_)/.test(await paso()) && await paso() !== "b8_preview"; k++) { if (await p.$("#cvDock [data-nav=sig]")) await sig(); else break; } }
    else { const b2 = p.locator("#cvCtl button").first(); await b2.click(); await W(1300); }
    const fin = await paso();
    return { ok: fin === "b8_preview", nota: `menú: ${ops.slice(0, 4).join(" / ")} · editó en ${editado} · terminó en ${fin}` };
  });
  await prueba("CV guardado + vacante: «Usar el CV que hice con Carlos» lleva a los requisitos", async () => {
    await estado(base({ step: "menu" }));
    await p.evaluate(() => window.CarlosVeraza.abrirConVacante("aguakan-tecnico-administrativo")); await W(1800);
    const b1 = (await p.$$eval("#cvCtl button", x => x.map(y => y.innerText.trim().split("\n")[0]))).join(" / ");
    await btn("Usar el CV"); const s = await paso(), S = await St();
    return { ok: /^vac_resumen|^req/.test(s) && S.cv.nombreCompleto === CV.nombreCompleto, nota: `${b1} → ${s} · objetivo: ${S.cv.objetivo}` };
  });
  await prueba("«Crear un CV nuevo» con uno guardado pide confirmar y no borra si se arrepiente", async () => {
    await estado(base({ step: "menu" })); await abrir(); if (await paso() === "reanudar") await p.click("#cvHome"), await W(1200);
    await btn("Crear un CV nuevo"); const s1 = await paso();
    await btn("Ver y editar mi CV guardado"); const S = await St();
    return { ok: s1 === "crear_conf" && S.cv.nombreCompleto === CV.nombreCompleto && (await paso()) === "b8_preview", nota: `${s1} → ${await paso()}` };
  });
  await prueba("«Crear un CV nuevo» confirmado empieza en blanco", async () => {
    await estado(base({ step: "menu" })); await abrir(); if (await paso() === "reanudar") { await p.click("#cvHome"); await W(1200); }
    await btn("Crear un CV nuevo"); await btn("empezar uno nuevo"); const S = await St();
    return { ok: S.step === "f_datos" && !S.cv.experiencias.length && !S.terminado, nota: `${S.step} · experiencias ${S.cv.experiencias.length}` };
  });
  await prueba("«Borrar mis datos» borra todo", async () => {
    await estado(base({ step: "b8_preview" })); await abrir();
    await p.click("[data-cv-borrar]"); await W(1200);
    const b1 = (await p.$$eval("#cvCtl button", x => x.map(y => y.innerText.trim()))).join(" / ");
    const si = p.locator("#cvCtl button", { hasText: /Sí|borrar/i }).first(); if (await si.count()) { await si.click(); await W(1300); }
    const S = await St();
    return { ok: !S.cv || !S.cv.nombreCompleto, nota: `botones: ${b1} · después: paso ${S.step}, nombre «${S.nombre || ""}»` };
  });
  await prueba("Cambiar de vacante a medio camino usa la nueva vacante", async () => {
    await estado(base({ terminado: false, step: "req:0", vacId: "aguakan-tecnico-administrativo", modo: "otra" }));
    await p.evaluate(() => window.CarlosVeraza.abrirConVacante("avasa-customer-experience")); await W(1800);
    const S = await St(), m = await msgs();
    return { ok: S.vacId === "avasa-customer-experience" && /Customer Experience/.test(m), nota: `vacante: ${S.vacId} · paso: ${S.step}` };
  });
  await prueba("Botón de inicio a media ficha regresa al menú sin perder datos", async () => {
    await estado(base({ terminado: false, step: "f_edu", hist: ["menu", "f_datos"] })); await abrir(); if (await paso() === "reanudar") await btn("Seguir");
    await p.click("#cvHome"); await W(1300); const S = await St();
    return { ok: S.step === "menu" && S.cv.carrera === CV.carrera, nota: `${S.step} · carrera conservada: ${!!S.cv.carrera}` };
  });
  const sube = async (archivo, carlos) => {
    await estado(base({ terminado: !!carlos, step: "menu" })); await abrir(); if (await paso() === "reanudar") { await p.click("#cvHome"); await W(1200); }
    await btn("Revisar el CV"); await p.locator("#cvCtl button").first().click(); await W(1300);
    await p.setInputFiles("#cvCtl input[type=file]", archivo); await W(6000);
  };
  await prueba("Revisar un CV de otro formato: rescata datos al mejorarlo", async () => {
    await sube(path.join(__dirname, "archivos/p3_cv.docx"));
    const s = await paso(), m = (await msgs()).slice(-300);
    const b1 = await p.$$eval("#cvCtl button, #cvCtl .cv-link", x => x.map(y => y.innerText.trim()));
    const mejora = b1.find(t => /Mejorarlo/.test(t)); if (mejora) { await p.locator("#cvCtl button, #cvCtl .cv-link", { hasText: "Mejorarlo" }).first().click(); await W(1500); }
    const after = await paso(), cnf = after === "rev_imp_conf"; if (cnf) { await btn("archivo que acabo de subir"); }
    const S = await St();
    return { ok: s === "rev_res" && !!mejora && S.step === "f_datos" && !!S.cv.nombreCompleto, nota: `${s} · botón «${mejora || "—"}» · ${cnf ? "pidió confirmar · " : ""}→ ${S.step} · rescató: ${S.cv.nombreCompleto || "nada"}, ${S.cv.experiencias.length} exp.` };
  });
  await prueba("Revisar un CV hecho con Carlos: lo reconoce y ofrece corregir solo lo necesario", async () => {
    // Genera el Word de Carlos en la página y lo vuelve a subir
    await estado(base({ step: "menu" }));
    const b64 = await p.evaluate(async () => { const s = JSON.parse(localStorage.getItem("cesarVictorCV")); const blob = await window.CV_DOCX.generarDocx(s.cv, null); const u = new Uint8Array(await blob.arrayBuffer()); let x = ""; u.forEach(c => x += String.fromCharCode(c)); return btoa(x); });
    const f = "/tmp/cv-carlos-prueba.docx"; fs.writeFileSync(f, Buffer.from(b64, "base64"));
    await sube(f, true);
    const S = await St(), txt = (await p.$$eval("#cvCtl button, #cvCtl .cv-link", x => x.map(y => y.innerText.trim()))).join(" / ");
    return { ok: S.revCarlos === true && /solo lo necesario/i.test(txt), nota: `reconocido: ${S.revCarlos} · ${txt.slice(-120)}` };
  });
  await prueba("Subir un archivo que no es CV (imagen renombrada) da un mensaje claro", async () => {
    const f = "/tmp/no-es-cv.pdf"; fs.writeFileSync(f, "esto no es un pdf");
    await estado(base({ terminado: false, step: "menu" })); await abrir(); await btn("Revisar el CV"); await p.locator("#cvCtl button").first().click(); await W(1300);
    await p.setInputFiles("#cvCtl input[type=file]", f); await W(4000);
    const m = (await msgs()).slice(-260);
    return { ok: /No pude abrir|no tiene texto|protegido|dañado/i.test(m), nota: m.slice(-160) };
  });
  await prueba("Subir un PDF escaneado (sin texto) da un mensaje claro", async () => {
    await estado(base({ terminado: false, step: "menu" })); await abrir(); await btn("Revisar el CV"); await p.locator("#cvCtl button").first().click(); await W(1300);
    const f = path.join(__dirname, "archivos", "cv_escaneado.pdf");
    await p.setInputFiles("#cvCtl input[type=file]", f); await W(5000);
    const m = (await msgs()).slice(-260);
    return { ok: /imagen|escane|no tiene texto|casi no tiene/i.test(m), nota: m.slice(-160) };
  });

  await prueba("Subir un Word dañado da un mensaje claro", async () => {
    await estado(base({ terminado: false, step: "menu" })); await abrir(); await btn("Revisar el CV"); await p.locator("#cvCtl button").first().click(); await W(1300);
    await p.setInputFiles("#cvCtl input[type=file]", path.join(__dirname, "archivos", "cv_danado.docx")); await W(4000);
    const m = (await msgs()).slice(-260);
    return { ok: /No pude abrir|dañado|no tiene texto|protegido/i.test(m), nota: m.slice(-160) };
  });
  await prueba("Subir un Word casi vacío no da una calificación engañosa", async () => {
    await estado(base({ terminado: false, step: "menu" })); await abrir(); await btn("Revisar el CV"); await p.locator("#cvCtl button").first().click(); await W(1300);
    await p.setInputFiles("#cvCtl input[type=file]", path.join(__dirname, "archivos", "cv_casi_vacio.docx")); await W(5000);
    const m = (await msgs()).slice(-400), n = +((await p.$eval(".cv-score b, .cv-qa b", x => x.innerText).catch(() => "")).match(/\d+/) || [0])[0];
    return { ok: (/casi no tiene|muy poco|no tiene texto|parece incompleto/i.test(m) || (n > 0 && n < 50)), nota: `calificación ${n || "—"} · ${m.slice(-160)}` };
  });

  await prueba("Palabras clave: «ya lo tienes» con botón que agrega la palabra exacta de la vacante", async () => {
    await estado(base({ modo: "vacante", vacId: "avasa-customer-experience", step: "b8_preview", terminado: false,
      req: { "Inglés intermedio-avanzado": "si", "Disponibilidad de horario": "si", "Actitud de servicio y trato amable con el cliente": "si" } }));
    await abrir(); if (await paso() === "reanudar") await btn("Seguir"); await W(3500);
    const m = await msgs(), b = await p.$("#cvMsgs [data-kw-add]");
    if (!/Palabras clave para los filtros/.test(m) || !b) return { ok: false, nota: m.slice(-300) };
    const k = await b.getAttribute("data-kw-add"); await b.click(); await W(2500);
    const S = await St(), m2 = await msgs();
    return { ok: S.cv.skills.some(x => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") === k.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")) && /agregué/.test(m2),
      nota: `agregó «${k}» · habilidades: ${S.cv.skills.join(", ")}` };
  });

  await prueba("Requisitos al final: lo que el CV ya demuestra no se pregunta", async () => {
    await estado(base({ modo: "vacante", vacId: "auxiliar-contable-e1diq", step: "f_extras", terminado: false, req: {},
      cv: { ...base().cv, carrera: "Contaduría", nivel: "Licenciatura", programa: "Licenciatura en Contaduría",
        experiencias: [{ puesto: "Auxiliar contable", empresa: "Despacho Pérez y Asociados", ciudad: "Cancún, Q. Roo", ini: { m: 3, a: 2024 }, fin: null, actual: true,
          acts: ["Emití 200 facturas electrónicas al mes en CONTPAQi"], tools: ["CONTPAQi"] }] } }));
    await abrir(); if (await paso() === "reanudar") await btn("Seguir"); await W(1500);
    await p.click("#cvDock [data-nav=sig]").catch(() => {}); await W(1800);
    const st = await paso(), m = (await msgs()).slice(-400), S = await St();
    const auto = Object.keys(S.reqAuto || {});
    return { ok: st === "req_auto" && /ya demuestra/.test(m) && auto.length >= 3, nota: `paso ${st} · automáticos: ${auto.join(" | ")}` };
  });


  const CONTA = (extra = {}) => ({ ...base().cv, carrera: "Contaduría", nivel: "Licenciatura", programa: "Licenciatura en Contaduría",
    experiencias: [{ puesto: "Auxiliar contable", empresa: "Despacho Pérez y Asociados", ciudad: "Cancún, Q. Roo", ini: { m: 3, a: 2024 }, fin: null, actual: true,
      acts: ["Emití 200 facturas electrónicas al mes en CONTPAQi"], tools: ["CONTPAQi"] }], ...extra });

  await prueba("Sesión vieja sin experiencia: al terminar requisitos vuelve a Experiencia", async () => {
    await estado(base({ modo: "vacante", vacId: "auxiliar-contable-e1diq", step: "req:3", hist: ["menu", "vac_resumen", "req:0", "req:1", "req:2"], terminado: false,
      req: { "Licenciatura en contabilidad": "si", "Experiencia en despacho contable": "no", "Conocimiento en facturación": "si" }, cv: { ...base().cv, experiencias: [] } }));
    await abrir(); if (await paso() === "reanudar") await btn("Seguir"); await W(800);
    await btn("No"); await W(800); if (/^req_/.test(await paso())) { const b2 = await p.$$eval("#cvCtl button", x => x.map(y => y.innerText)); await btn(b2[0]); }
    return { ok: await paso() === "b3_intro", nota: `termina en ${await paso()}` };
  });

  await prueba("Si borra la experiencia, el match ya no la da por cumplida", async () => {
    await estado(base({ modo: "vacante", vacId: "auxiliar-contable-e1diq", step: "f_extras", hist: ["menu", "b3_intro", "b5_tools"], terminado: false, req: {}, cv: CONTA() }));
    await abrir(); if (await paso() === "reanudar") await btn("Seguir"); await W(800); await sig(); await btn("Continuar");
    const s = await St(); s.cv.experiencias = []; s.cv.sinExp = true; s.step = "b8_preview"; s.terminado = true; await estado(s);
    await abrir(); if (await paso() === "reanudar") await p.locator("button:visible", { hasText: "Ver y editar mi CV" }).first().click(); await W(2500);
    const m = (await msgs()).match(/Match con la vacante.{0,200}/) || [""];
    return { ok: /⏳ Experiencia en despacho contable/.test(m[0]), nota: m[0].slice(0, 160) };
  });

  await prueba("TSU con vacante de licenciatura: cuenta a medias y no dice «¡Perfecto!»", async () => {
    await estado(base({ modo: "vacante", vacId: "auxiliar-contable-e1diq", step: "f_extras", hist: ["menu", "b3_intro", "b5_tools"], terminado: false, req: {},
      cv: CONTA({ nivel: "TSU", programa: "Técnico Superior Universitario en Contaduría", experiencias: [], sinExp: true }) }));
    await abrir(); if (await paso() === "reanudar") await btn("Seguir"); await W(800); await sig();
    const m = (await msgs()).slice(-500), S = await St();
    return { ok: /🟡 Licenciatura en contabilidad/.test(m) && S.req["Licenciatura en contabilidad"] === "poco" && !/Perfecto/.test(m), nota: m.slice(-200) };
  });

  await prueba("Un nivel que el CV no muestra («Excel intermedio») se pregunta", async () => {
    await estado(base({ modo: "vacante", vacId: "aguakan-analista-de-capacitacion-y-desarrollo-organizacional", step: "f_extras", hist: ["menu", "b3_intro"], terminado: false, req: {} }));
    await abrir(); if (await paso() === "reanudar") await btn("Seguir"); await W(800); await sig();
    const S = await St();
    return { ok: !Object.keys(S.reqAuto || {}).some(r => /Excel/.test(r)), nota: "automáticos: " + Object.keys(S.reqAuto || {}).join(" | ") };
  });

  await prueba("Extras: lo escrito sin agregar no se pierde y el error dice dónde", async () => {
    await estado(base({ modo: "crear", step: "f_extras", hist: ["menu", "b3_intro"], terminado: false, cv: { ...base().cv, idiomas: [], cursos: [], otrosEstudios: [] } }));
    await abrir(); if (await paso() === "reanudar") await btn("Seguir"); await W(800);
    await p.click("#cvCtl details[data-sec=id] summary"); await W(500);
    const campo = p.locator("#cvCtl input[name=id]").first(); await campo.fill("Francés"); await W(300);
    await p.locator("#cvCtl button, #cvDock button", { hasText: "Continuar" }).first().click(); await W(1000);
    const t = await p.$eval("#cvCtl", x => x.innerText);
    return { ok: await paso() === "f_extras" && /en Idiomas y no lo agregaste/.test(t), nota: t.replace(/\s+/g, " ").slice(0, 160) };
  });


  await prueba("Vacante de entrada: pide disponibilidad, la pone en el perfil y muestra «Lo que valoran»", async () => {
    const cv = { ...base().cv, situacion: "Estudiante", experiencias: [{ puesto: "Ayudante de cocina", empresa: "Cocina económica familiar", ciudad: "Cancún, Q. Roo", ini: { m: 1, a: 2024 }, fin: null, actual: true,
      acts: ["Atendí la caja y cobré a 40 clientes al día sin faltantes"], tools: [] }] };
    await estado(base({ modo: "vacante", vacId: "boston-s-pizza-cocinero", step: "f_extras", hist: ["menu", "b3_intro", "b5_tools"], terminado: false, req: {}, cv }));
    await abrir(); if (await paso() === "reanudar") await btn("Seguir"); await W(800); await sig();
    const p1 = await paso();
    await p.locator("#cvCtl [data-d]", { hasText: "Fines de semana" }).click(); await sig();
    const perfil = await p.$eval("#cvCtl textarea", x => x.value).catch(() => ""); await sig(); await W(1500);
    const m = await msgs();
    return { ok: p1 === "f_dispo" && /Disponibilidad: Fines de semana\.$/.test(perfil) && /Lo que valoran en estos puestos/.test(m) && !/Match con la vacante/.test(m), nota: `${p1} · ${perfil.slice(-60)}` };
  });

  await prueba("«De entrada» no se ve en la página pública", async () => {
    await p.evaluate(() => localStorage.removeItem("cesarVictorCV")); await p.goto("http://localhost:8810/#bolsa"); await W(1500);
    const t = await p.evaluate(() => [...document.querySelectorAll("body > *:not(#cvPanel):not(#cvFloat)")].map(x => x.innerText).join(" "));
    return { ok: /Boston/.test(t) && !/de entrada|deEntrada/i.test(t), nota: "" };
  });


  await prueba("Puesto afín: vacante sin carrera y estudiante de Gastronomía → Carlos se lo dice; de otra carrera, no", async () => {
    const leer = async prog => { await estado(base({ modo: "vacante", vacId: "boston-s-pizza-cocinero", step: "b3_intro", hist: ["menu", "vac_resumen", "f_datos", "f_edu"], terminado: false, req: {},
      cv: { ...base().cv, programa: prog, experiencias: [] } })); await abrir(); if (await paso() === "reanudar") await btn("Seguir"); await W(800); return await msgs(); };
    const si = await leer("Técnico Superior Universitario en Gastronomía"), no = await leer("Técnico Superior Universitario en Administración, Área Capital Humano");
    return { ok: /puesto afín a tu carrera/.test(si) && !/puesto afín a tu carrera/.test(no), nota: (si.match(/🎓[^\n]{0,120}/) || [""])[0] };
  });

  // Candado de postulación (22-12-2026): solo la ortografía bloquea; lo demás es recomendación
  await prueba("Candado: CV con faltas de ortografía muestra cuáles y se desbloquea con «Ya revisé mi CV»", async () => {
    await sube(path.join(__dirname, "archivos", "cv_faltas.docx"));
    const m1 = await msgs(), b = p.locator("#cvCtl button", { hasText: "Ya revisé mi CV" });
    const hay = await b.count(); if (hay) { await b.first().click(); await W(3000); }
    const m2 = (await msgs()).slice(-700);
    return { ok: /«recepcion» → «recepción»/.test(m1) && /«atencion» → «atención»/.test(m1) && hay === 1 && /error mío/.test(m2) && /vacante te quieres postular/.test(m2),
      nota: `botón: ${hay} · ${(m2.match(/Ya puedes postularte[^.]*\./) || ["sin aviso"])[0]}` };
  });
  await prueba("Candado: CV con menos de 70 y sin faltas puede postularse con recomendación", async () => {
    await sube(path.join(__dirname, "archivos", "cv_flojo.docx"));
    const m = (await msgs()).slice(-900), n = +((await p.$eval(".cv-score b, .cv-qa b", x => x.innerText).catch(() => "")).match(/\d+/) || [0])[0];
    return { ok: n < 70 && /Ya puedes postularte/.test(m) && /vacante te quieres postular/.test(m) && !(await p.locator("#cvCtl button", { hasText: "Ya revisé mi CV" }).count()), nota: `${n} puntos` };
  });

  await prueba("Candado: CV con CURP no deja postularse, dice cuál dato quitar y no ofrece «Ya revisé»", async () => {
    await sube(path.join(__dirname, "archivos", "cv_sensibles.docx"));
    const m = (await msgs()).slice(-900);
    return { ok: /Para postularte solo te falta/.test(m) && /XAXX010101MQRXXX01/.test(m) && !/vacante te quieres postular/.test(m) && !(await p.locator("#cvCtl button", { hasText: "Ya revisé mi CV" }).count()), nota: (m.match(/Quitar[^.]*\./) || [""])[0].slice(0, 120) };
  });

  // Simulación Kevin (22-12-2026): estudiante de Contaduría a una vacante para egresados que pide la licenciatura
  const KEVIN = { ...JSON.parse(JSON.stringify(CV)), nombreCompleto: "Kevin Prueba Uc", situacion: "Estudiante", objetivo: "Auxiliar contable", carrera: "Licenciatura en Contaduría", programa: "Licenciatura en Contaduría",
    nivel: "Licenciatura", egreso: { m: 8, y: 2099 }, tsuPrevio: { nombre: "Técnico Superior Universitario en Contaduría", anio: "2025" },
    experiencias: [{ tipo: "estadia", puesto: "Auxiliar contable", empresa: "Despacho Ejemplo", ciudad: "Cancún, Q. Roo", ini: { m: 1, y: 2025 }, fin: { m: 4, y: 2025 }, actual: false,
      acts: ["Registré facturas de proveedores en CONTPAQi", "Elaboré conciliaciones bancarias de 3 cuentas cada mes"], tools: ["CONTPAQi"] }],
    skills: ["CONTPAQi", "Facturación electrónica (CFDI)", "Excel"], proyectos: [], blandas: [] };
  await prueba("Estudiante de licenciatura en curso: el requisito «Licenciatura» cuenta a medias y avisa que el flyer es para egresados", async () => {
    await estado(base({ modo: "vacante", vacId: "auxiliar-contable-e1diq", step: "f_extras", hist: ["menu", "b5_tools"], terminado: false, req: {}, cv: KEVIN }));
    await abrir(); if (await paso() === "reanudar") await btn("Seguir"); await W(800); await sig();
    const s = await paso(), m = await msgs();
    return { ok: s === "req_auto" && /todavía estás cursando la carrera/.test(m) && /Ojo: el flyer dice que es para/.test(m) && !/Cumples con todo/.test(m) && !/ya demuestra:[^.]*Licenciatura/.test(m),
      nota: (m.match(/🔎[^]*?(?=Continuar|$)/) || [""])[0].slice(0, 260) };
  });
  await prueba("Habilidades: lo que pide la vacante no incluye experiencia ni lo que ya agregó", async () => {
    await estado(base({ modo: "vacante", vacId: "auxiliar-contable-e1diq", step: "b5_tools", hist: ["menu"], terminado: false, req: {}, cv: KEVIN }));
    await abrir(); if (await paso() === "reanudar") await btn("Seguir"); await W(800);
    const t = await p.$eval("#cvCtl", x => x.innerText);
    return { ok: /Lo pide la vacante/.test(t) && !/Experiencia en despacho/i.test(t) && !/\+ ?facturación\b/i.test(t) && /Sistemas contables/.test(t) && !/dijiste que lo tienes/.test(t), nota: (t.match(/Lo pide la vacante[^\n]*\n[^]{0,120}/) || [""])[0].replace(/\s+/g, " ") };
  });
  await prueba("Proyecto: un aporte con resultado no pide «¿Y qué se logró?»", async () => {
    await estado(base({ step: "f_proy:0", hist: ["menu"], terminado: false, cv: { ...KEVIN, proyectos: [{}] } }));
    await abrir(); if (await paso() === "reanudar") await btn("Seguir"); await W(800);
    await p.fill("#cvCtl [name=nombre]", "Contabilidad de una cafetería escolar");
    await p.fill("#cvCtl [name=desc]", "Llevamos la contabilidad de un negocio real durante un cuatrimestre");
    await p.fill("#cvCtl [name=logro]", "Armé el estado de resultados y encontramos gastos duplicados por 4,000 pesos"); await sig();
    const t = await p.$eval("#cvCtl", x => x.innerText).catch(() => ""), s = await paso();
    return { ok: !/Y qué se logró/.test(t) && s !== "f_proy:0", nota: s };
  });

  await prueba("Buzón (!) en el encabezado: abre el correo de Bolsa con el asunto fijo, invita a adjuntar capturas y dice el paso", async () => {
    await estado(base({ terminado: false, step: "f_edu", hist: ["menu", "f_datos"] })); await abrir(); if (await paso() === "reanudar") await btn("Seguir");
    await p.evaluate(() => { const a = document.querySelector("#cvBuzon"); a.addEventListener("click", ev => ev.preventDefault(), { once: true }); a.click(); });
    const h = decodeURIComponent(await p.getAttribute("#cvBuzon", "href"));
    return { ok: h.startsWith("mailto:bolsadetrabajo@utcancun.edu.mx?subject=Sugerencia o falla que reportar de Carlos Veraza&body=") && /adjunta capturas/.test(h) && /Paso en el que estaba: Educación · f_edu/.test(h) && !/Valeria|valeria\.gomez/.test(h),
      nota: (h.match(/Paso en el que estaba: [^\n]*/) || [""])[0] };
  });

  await b.close();
  let malas = 0;
  for (const [ok, n, nota, e] of res) { if (!ok) malas++; console.log(`${ok ? "✓" : "✗"} ${n}${nota ? "\n     " + nota : ""}${e ? "\n     errores JS: " + e : ""}`); }
  console.log(`\n${malas ? "❌" : "✅"} ${res.length - malas} de ${res.length} recorridos críticos pasaron.`);
  process.exitCode = malas ? 1 : 0;
})();
