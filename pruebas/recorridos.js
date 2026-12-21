// Recorridos completos con estudiantes ficticios. Uso: node pruebas/recorridos.js <p1|p2|p3> <crear|revisar|vacante>
const { chromium } = require('playwright');
const { execSync } = require('child_process');
const [, , PER, MODO] = process.argv;
const OUT = process.env.CV_OUT || '/tmp/cv-recorridos', FIX = require('path').join(__dirname, 'archivos'); require('fs').mkdirSync(OUT, { recursive: true });
const log = [], errs = [];
const P = {
  p1: { // estudiante de 6.º cuatrimestre con dificultad de comprensión
    nombre: 'fer', completo: ['maria fernanda', 'maria fernanda ruiz'], sit: 'Estudiante', obj: ['lo que sea de marketing', 'auxiliar de mercadotecnia'],
    prog: 'Licenciatura en Negocios y Mercadotecnia', nivel: 'TSU', tsu: 'mercadotecnia', egreso: [['5', '2025'], ['8', '2026']],
    exps: [{ puesto: 'trabajo en la tienda de mi tia vendiendo ropa y cobrando', empresa: 'tienda de mi tia', ciudad: 'cancun', ini: ['3', '2025'], fin: ['1', '2025'], fin2: ['12', '2025'],
      acts: 'atencion a clientes\nresponsable de la caja\nhacer inventario siempre', tools: [] }],
    proyecto: null, blandas: ['Comunicación'], ej: ['soy muy buena para hablar con la gente'], ej2: ['En la tienda de mi tia explique las promociones a los clientes y vendimos mas ropa ese mes'],
    skills: ['Canva'], idioma: ['ingles', 'Nativo', 'A2'], tel: ['9981234', '998 123 4567'], correo: 'ferchis_bebe@hotmial.com', link: '', req: 'si', donde: 'en la escuela',
    file: 'p1_cv.docx', vac: 1
  },
  p2: { // profesional con años de experiencia
    nombre: 'Ricardo', completo: ['Ricardo Mendoza Salas'], sit: 'Con experiencia laboral', obj: ['Gerente de Marketing Digital'],
    prog: 'Licenciatura en Negocios y Mercadotecnia', nivel: 'Licenciatura', egreso: [['7', '2016']],
    exps: [
      { puesto: 'Gerente de Marketing Digital', empresa: 'Grupo Hotelero Caribe', ciudad: 'Cancún, Q. Roo', ini: ['3', '2021'], actual: true,
        acts: 'Dirijo un equipo de 8 personas en 4 hoteles de la Riviera Maya\nAumenté 38 % las reservaciones directas en 2 años con Google Ads y Meta\nReduje 22 % el costo por adquisición al implementar HubSpot\nNegocié con 6 agencias y ahorré 15 % del presupuesto anual', tools: ['Google Ads', 'HubSpot'] },
      { puesto: 'Coordinador de Mercadotecnia', empresa: 'Plaza Las Américas', ciudad: 'Cancún, Q. Roo', ini: ['1', '2018'], fin: ['2', '2021'],
        acts: 'Coordiné 40 eventos al año con 3,000 visitantes en promedio\nGestioné 5 redes sociales y crecí 120 % la comunidad en Instagram\nElaboré reportes mensuales de tráfico para 180 locatarios', tools: ['Meta Business Suite'] },
      { puesto: 'Analista de Marketing', empresa: 'Agencia Brava', ciudad: 'Cancún, Q. Roo', ini: ['6', '2016'], fin: ['12', '2017'],
        acts: 'Analicé campañas de 12 clientes en Google Analytics\nDiseñé 30 tableros en Power BI para seguimiento de ventas', tools: ['Power BI', 'Google Analytics'] }],
    proyecto: null, blandas: ['Liderazgo', 'Negociación', 'Pensamiento crítico'],
    ej: ['En Grupo Hotelero Caribe dirigí un equipo de 8 personas que superó la meta anual de ventas directas en 2023.', 'En Grupo Hotelero Caribe negocié con 6 agencias y conseguí un ahorro del 15 % del presupuesto.', 'En Grupo Hotelero Caribe analicé el embudo de reservaciones, detecté una falla en el pago y la corrección aumentó 12 % las conversiones.'],
    skills: ['Excel', 'ChatGPT'], idioma: ['Inglés', 'C1'], cert: ['Google Ads Search Certification', 'Google', '2024'], tel: ['998 456 7890'], correo: 'ricardo.mendoza@gmail.com', link: 'linkedin.com/in/ricardomendoza', req: 'si', donde: 'En Grupo Hotelero Caribe',
    file: 'p2_cv.pdf', vac: 3
  },
  p3: { // recién egresada con ganas de aprender
    nombre: 'Daniela', completo: ['Daniela Pérez Can'], sit: 'Egresado(a) reciente', obj: ['Auxiliar de Mercadotecnia'],
    prog: 'Licenciatura en Negocios y Mercadotecnia', nivel: 'TSU', tsuClick: true, egreso: [['4', '2026']],
    exps: [{ puesto: 'Estadía en Mercadotecnia', empresa: 'Hotel Oasis', ciudad: 'Cancún, Q. Roo', ini: ['1', '2026'], fin: ['4', '2026'],
      acts: 'Apoyo en redes sociales del hotel\nElaboré 20 publicaciones mensuales en Canva\nParticipé en la organización de un evento para 80 huéspedes', tools: ['Canva', 'Instagram'] }],
    proyecto: { nombre: 'Feria de emprendimiento UT 2025', desc: 'Venta de productos ecológicos hechos por estudiantes', logro: 'Diseñé la campaña en redes y vendimos 120 productos en 2 días' },
    blandas: ['Trabajo en equipo', 'Comunicación'],
    ej: ['En la feria de emprendimiento coordiné con 4 compañeros el montaje y terminamos a tiempo.', 'Presenté nuestra propuesta ante 3 docentes y fue aprobada'],
    skills: ['Excel', 'ChatGPT'], idioma: ['Inglés', 'B1'], tel: ['998 765 1290'], correo: 'daniela.perez.can@gmail.com', link: '', req: 'poco', donde: 'En mi estadía',
    file: 'p3_cv.docx', vac: 1
  }
  ,p4: { // egresada con años de experiencia (caso real reportado)
    nombre: 'Laura', completo: ['Laura Martínez Pech'], sit: 'Con experiencia laboral', obj: ['Asesora de Expansión'],
    prog: 'Licenciatura en Gestión y Desarrollo Turístico', nivel: 'Licenciatura', egreso: [['9', '2020']],
    exps: [
      { tipo: 'Experiencia laboral', puesto: 'Jefa de oficina de estadías profesionales', empresa: 'Universidad Tecnológica de Cancún', ciudad: 'Cancún', ini: ['3', '2021'], actual: true,
        acts: 'Atiendo a más de 60 estudiantes al mes\nCoordino la vinculación con 40 empresas', tools: [] },
      { tipo: 'Estadía profesional', puesto: 'Auxiliar de cuentas por cobrar', empresa: 'Original Group', ciudad: 'Cancún', ini: ['1', '2018'], fin: ['4', '2018'],
        acts: 'Facturé a 80 clientes al mes', tools: [] }],
    proyecto: null, blandas: ['Servicio al cliente'],
    ej: ['Atendí en la estadía, me cai y logré así aumentar mi daño un 80%'], ej2: ['En la oficina de estadías resolví las dudas de 60 estudiantes al mes y redujimos las quejas un 30%'],
    skills: ['Excel'], idioma: ['Inglés', 'B2'], tel: ['998 111 2233'], correo: 'laura.martinez.pech@gmail.com', link: '', req: 'si', donde: 'En la Universidad Tecnológica de Cancún, 4 años',
    file: 'p4_cv.docx', vac: 0
  },
  p5: { // joven egresado con 5 años de experiencia (simulación en vivo)
    nombre: 'Diego', completo: ['Diego Alejandro Canul Herrera'], sit: 'Con experiencia laboral', obj: ['Asesor de Expansión'],
    prog: 'Licenciatura en Administración', nivel: 'Licenciatura', egreso: [['8', '2023']],
    exps: [
      { tipo: 'Experiencia laboral', puesto: 'Analista de expansión', empresa: 'cadena comercial oxxo', ciudad: 'cancun q roo', ini: ['9', '2023'], actual: true,
        acts: 'Identifico ubicaciones para nuevas tiendas con datos del INEGI\nAtención a propietarios de locales\nAbrí 18 tiendas nuevas en la zona norte de Quintana Roo', tools: ['Excel', 'Power BI'] },
      { tipo: 'Experiencia laboral', puesto: 'Auxiliar administrativo', empresa: 'Inmobiliaria Costa Maya', ciudad: 'Cancún, Q. Roo', ini: ['6', '2021'], fin: ['8', '2023'],
        acts: 'Registré 150 contratos de renta al año en Excel\nAtendí a 20 clientes por semana', tools: [] },
      { tipo: 'Estadía profesional', puesto: 'Auxiliar de compras', empresa: 'Hotel Playa Turquesa', ciudad: 'Cancún, Q. Roo', ini: ['1', '2023'], fin: ['4', '2023'],
        acts: 'Comparé cotizaciones de 12 proveedores al mes', tools: [] }],
    proyecto: null, blandas: ['Negociación', 'Comunicación'],
    ej: ['En OXXO negocié con 5 propietarios de locales y conseguí rentas 12% más bajas que el presupuesto', 'Presenté el análisis de 6 ubicaciones al comité regional y aprobaron 4 aperturas'],
    skills: ['ChatGPT'], idioma: ['Inglés', 'B2'], tel: ['998 284 7316'], correo: 'diego.canul.h@gmail.com', link: 'linkedin.com/in/diegocanulh', req: 'si', donde: 'En OXXO, 3 años',
    file: 'p5_cv.docx', vac: 0
  },
  p6: { // estudiante que lo hace «por hacer» (caso de Kevin)
    nombre: 'kevin', completo: ['Kevin Perez Xd', 'Kevin Perez'], sit: 'Estudiante', obj: ['Lo q sea q paguen bien jaja', 'Auxiliar administrativo'],
    prog: 'Licenciatura en Administración', nivel: 'TSU', tsu: 'Admin Nose', tsu2: 'Administración', egreso: [['8', '2027']],
    exps: [], proyecto: { nombre: 'Una expo de la escuela q hicimos en equipo', nombre2: 'Expo de emprendimiento escolar', desc: 'Vendimos cosas nomas pa pasar la materia jaja', desc2: 'Venta de productos en la expo de la escuela', logro: 'Yo nomas cobraba y ya, si pasamos', logro2: 'Cobré las ventas del equipo durante la expo' },
    blandas: ['Trabajo en equipo'], ej: ['En la expo de la escuela eramos 5, yo cobraba y vendimos todo'],
    skills: ['Excel', 'ChatGPT', 'tiktok'], idioma: ['Inglés', 'A1'], tel: ['998 123 4567'], correo: 'elkevinxd69@hotmail.com', link: '', req: 'si', donde: 'en la escuela',
    file: 'p6_cv.docx', vac: 1
  },
  p7: { // Mariana: egresada con 5 años en Recursos Humanos (con un error fino a propósito)
    nombre: 'Mariana', completo: ['Mariana Itzel Pech Canul'], sit: 'Con experiencia laboral', obj: ['Analista de Capacitación'],
    prog: 'Licenciatura en Administración', nivel: 'Licenciatura', egreso: [['7', '2021']],
    exps: [
      { tipo: 'Experiencia laboral', puesto: 'Coordinadora de Recursos Humanos', empresa: 'Hotel Brisas del Caribe', ciudad: 'cancun', ini: ['3', '2023'], actual: true,
        acts: 'Coordino el programa de NOM-035 para 350 colaboradores\nReduje la rotación 18 % en un año con entrevistas de salida', tools: ['Power BI'] },
      { tipo: 'Experiencia laboral', puesto: 'Analista de Reclutamiento y Capacitación', empresa: 'Grupo Comercial Peninsular', ciudad: 'Cancún, Q. Roo', ini: ['8', '2021'], fin: ['2', '2023'],
        acts: 'Impartió la inducción a 40 colaboradores al mes\nCubrí 120 vacantes operativas al año\nRealicé la DNC anual de 6 áreas y diseñé el plan de capacitación', tools: ['SAP SuccessFactors'] }],
    proyecto: null, blandas: ['Comunicación', 'Organización y manejo del tiempo'],
    ej: ['En el hotel presenté el diagnóstico de clima laboral a la dirección y aprobaron 3 de mis 4 propuestas', 'Organicé el calendario de 24 cursos al año y cumplimos el 100 % del programa'],
    skills: ['Word', 'PowerPoint'], idioma: ['Inglés', '__cert', 'TOEFL ITP 560'], tel: ['998 987 6543'], correo: 'mariana.pech.canul@gmail.com', link: 'linkedin.com/in/marianapech', req: 'si', donde: 'En Hotel Brisas del Caribe, 3 años', cert: ['Diplomado en Gestión del Talento Humano', 'UT Cancún', '2024'],
    file: 'p7_cv.docx', vac: 3
  }
  ,p9: { // Grupo Sergran · Auxiliar contable: licenciada en Contaduría con despacho y facturación (debe cumplir)
    nombre: 'María', completo: ['María Fernanda López Canul'], sit: 'Con experiencia laboral', obj: ['Auxiliar contable'],
    prog: 'Licenciatura en Contaduría', nivel: 'Licenciatura', egreso: [['8', '2024']],
    exps: [{ tipo: 'Experiencia laboral', puesto: 'Auxiliar contable', empresa: 'Despacho Pérez y Asociados', ciudad: 'Cancún, Q. Roo', ini: ['3', '2024'], actual: true,
      acts: 'Emití 200 facturas electrónicas al mes en CONTPAQi\nElaboré las conciliaciones bancarias de 4 cuentas cada mes\nPresenté las declaraciones mensuales de 10 clientes ante el SAT', tools: ['CONTPAQi', 'Excel'] }],
    proyecto: null, blandas: ['Organización y manejo del tiempo'],
    ej: ['En el despacho organicé las declaraciones de 15 clientes en un calendario y ninguna se presentó tarde'],
    skills: [], idioma: ['Inglés', 'A2'], tel: ['998 555 0101'], correo: 'maria.lopez.c@gmail.com', link: '', req: 'si', donde: 'En el despacho, desde 2024',
    file: 'p5_cv.docx', vacId: 'auxiliar-contable-e1diq'
  }
  ,p10: { // Grupo Sergran · Auxiliar contable: TSU en Contaduría con estadía en hotel (cumple a medias; no debe pasar como si tuviera licenciatura)
    nombre: 'Luis', completo: ['Luis Ángel Chan Pech'], sit: 'Egresado(a) reciente', obj: ['Auxiliar contable'],
    prog: 'Licenciatura en Contaduría', nivel: 'TSU', tsu: 'Contaduría', egreso: [['4', '2025'], ['8', '2027']],
    exps: [{ tipo: 'Estadía profesional', puesto: 'Auxiliar de contabilidad', empresa: 'Hotel Riu Caribe', ciudad: 'Cancún, Q. Roo', ini: ['1', '2025'], fin: ['4', '2025'],
      acts: 'Capturé 300 pólizas de ingresos al mes en Excel\nArchivé las facturas de 40 proveedores', tools: ['Excel'] }],
    proyecto: null, blandas: ['Trabajo en equipo'],
    ej: ['En mi estadía apoyé a 3 auxiliares a cerrar el mes y entregamos los reportes a tiempo'],
    skills: [], idioma: ['Inglés', 'A2'], tel: ['998 555 0102'], correo: 'luis.chan.p@gmail.com', link: '', req: 'no', donde: '',
    file: 'p5_cv.docx', vacId: 'auxiliar-contable-e1diq'
  }
  ,p8: { // entradas hostiles: HTML, comillas, emojis, textos larguísimos y espacios raros (nada debe ejecutarse ni romperse)
    nombre: '<b>Ana</b>', completo: ['<img src=x onerror="window.__xss=1">', '  ana   sofía   o\'connor  '], sit: 'Egresado(a) reciente', obj: ['<script>window.__xss=1</script>', 'Auxiliar "administrativo" & ventas'],
    prog: 'Licenciatura en Administración', nivel: 'Licenciatura', egreso: [['7', '2025']],
    exps: [{ tipo: 'Experiencia laboral', puesto: 'Cajera 🛒💸 <i>senior</i>', empresa: 'O\'Reilly & <Co> "Tiendas"', ciudad: '   cancún   ', ini: ['2', '2024'], fin: ['6', '2025'],
      acts: 'Atendí a 50 clientes al día en caja <img src=x onerror=window.__xss=1>\n' + 'Organicé el inventario semanal de la tienda y redujimos las mermas un 10 % '.repeat(12).trim() + '\n\n\n   \nCobré con terminal 💳 sin errores en el corte', tools: ['<svg onload=window.__xss=1>'] }],
    proyecto: { nombre: 'Expo ${alert(1)} {{7*7}}', desc: 'Venta de "postres" & café ☕ en la UT', logro: 'Diseñé el menú y vendimos 200 piezas en 1 día' },
    blandas: ['Servicio al cliente'], ej: ['En la tienda atendí a 50 clientes al día 😊 y varios regresaron <b>a comprar</b>'],
    skills: ['Excel', '"><img src=x onerror=window.__xss=1>'], idioma: ['Inglés', 'B1'], tel: ['998 555 0199'], correo: 'ana.oconnor@gmail.com', link: '', req: 'si', donde: 'En la tienda <b>OK</b>',
    file: 'p3_cv.docx', vac: 1
  }
}[PER];

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: PER === 'p1' ? { width: 390, height: 844 } : { width: 1366, height: 768 }, deviceScaleFactor: 1, acceptDownloads: true, isMobile: PER === 'p1', hasTouch: PER === 'p1' });
  const p = await ctx.newPage();
  // Con CV_DIALOGO=1 se guarda todo lo que dice Carlos, paso por paso (para revisar mensajes repetidos o contradictorios)
  if (process.env.CV_DIALOGO) await p.addInitScript(() => { setInterval(() => {
      const st = (JSON.parse(localStorage.getItem('cesarVictorCV') || '{}').step) || '', ms = [...document.querySelectorAll('#cvMsgs .cv-msg')].map(n => (n.classList.contains('me') ? 'TÚ: ' : '') + n.innerText.replace(/\s+/g, ' ').trim()).filter(Boolean);
      const d = JSON.parse(sessionStorage.getItem('dlg') || '[]'), u = d[d.length - 1];
      if (u && u.st === st) u.ms = ms; else d.push({ st, ms });
      sessionStorage.setItem('dlg', JSON.stringify(d)); }, 250); });
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  const W = ms => p.waitForTimeout(ms);
  const listo = async () => { await p.waitForSelector('#cvCtl:not(.wait)', { timeout: 15000 }); await W(250); };
  const sig = async () => { await p.click('#cvDock:not(.wait) [data-nav=sig]'); await W(900); };
  const err = async () => (await p.$('#cvCtl [data-err]')) ? (await p.textContent('#cvCtl [data-err]')).trim() : '';
  const btn = async t => { await p.locator('#cvCtl button', { hasText: t }).first().click(); await W(900); };
  const fill = async (sel, v) => p.locator('#cvCtl ' + sel).first().fill(v);
  const paso = async () => (await p.evaluate(() => JSON.parse(localStorage.getItem('cesarVictorCV') || '{}').step)) || '';
  const nota = (t) => { log.push(t); };
  const arreglaAcentos = async () => { const t = await p.$('#cvCtl [data-formal]'); if (t && PER === 'p8') { await t.click(); await W(300); nota('   → usó «Corregir el tono»'); return true; } const b = await p.$('#cvCtl [data-acc-fix]'); if (b) { await b.click(); await W(300); nota('   → usó «Corregir acentos»'); return true; } return false; };
  const sigCon = async (etq) => { await sig(); let m = await err(); if (m && await p.$('#cvCtl [data-p1]')) { nota(`[${etq}] tercera persona: ${m}`); await p.click('#cvCtl [data-p1]'); await W(300); nota(`[${etq}] tras corregir: ${(await p.inputValue('#cvCtl [name=v]')).replace(/\n/g, ' / ')}`); await sig(); m = await err(); }
    if (m) { nota(`[${etq}] aviso/error: ${m}`); if (await arreglaAcentos()) { await sig(); m = await err(); if (m) nota(`[${etq}] luego: ${m}`); } if (m && !/^Escribe|^Elige|acentos|cortada/.test(m)) await sig(); } };
  let i = 0, repet = {}, cnt = { exp: 0, bl: 0 }, mesFecha = 0, eg = 0, tel = 0, idi = 0;
  await p.goto('http://localhost:8810/#bolsa'); await W(900);
  // vac: posición en la lista original de vacantes; se elige por id para que agregar vacantes nuevas no cambie la prueba
  const VAC_ID = ['circle-k-asesor-de-expansion', 'chlor-king-ingeniero-de-servicio-tecnico', 'boston-s-pizza-cocinero', 'aguakan-analista-de-capacitacion-y-desarrollo-organizacional',
    'aguakan-analista-de-capacitacion', 'vanderlande-tecnico-electromecanico', 'aguakan-analista-capacitacion', 'aguakan-tecnico-administrativo', 'avasa-customer-experience'];
  if (MODO === 'vacante') { await p.locator(`.cv-vac-btn[data-cv-vac="${process.env.CV_VAC_ID || P.vacId || VAC_ID[P.vac]}"]`).first().click(); } else await p.click('#cvFab');
  await W(1500);
  const fin = { crear: ['cierre'], revisar: ['rev_res'], vacante: ['post_ok'] }[MODO];
  while (i++ < 140) {
    await listo(); const st = await paso(), base = st.split(':')[0], k = +(st.split(':')[1] || 0);
    repet[st] = (repet[st] || 0) + 1; if (repet[st] > 6) { nota(`ATASCO en ${st}`); break; }
    if (fin.includes(base)) break;
    try {
      switch (base) {
        case 'vac_resumen': nota(`[avance en resumen] ${await p.textContent('#cvSideProg').catch(() => '')}`.replace(/\s+/g, ' ').slice(0, 120)); await sig(); break;
        case 'inicio': await fill('[name=v]', P.nombre); await sig(); break;
        case 'menu': await btn(MODO === 'revisar' ? 'Revisar el CV' : 'Crear mi CV'); break;
        case 'vac_elige': await btn('Empezar desde cero'); break;
        case 'b1_nombre': for (const n of P.completo) { await fill('[name=v]', n); await sig(); const m = await err(); if (m) nota(`[nombre «${n}»] ${m}`); else break; } if (await paso() === 'b1_nombre') await sig(); break;
        case 'b1_sit': await btn(P.sit); break;
        case 'b1_obj': for (const o of P.obj) { await fill('[name=v]', o); await sig(); const m = await err(); if (m) nota(`[objetivo «${o}»] ${m}`); else break; } break;
        case 'b2_carrera': await p.selectOption('#cvCtl [name=sel]', P.prog); await sig(); break;
        case 'b2_nivel': await btn(P.nivel); break;
        case 'b2_tsu': if (await p.$('#cvCtl [name=anio]')) { await fill('[name=v]', P.tsuPrevio || 'Técnico Superior Universitario en Administración, Área Capital Humano'); await fill('[name=anio]', String(+P.egreso[0][1] - 2)); await sig(); nota(`[TSU previo] ${await p.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem('cesarVictorCV')).cv.tsuPrevio))}`); break; }
          if (P.tsuClick) await p.locator('#cvCtl .cv-sug button').first().click(); else await fill('[name=v]', P.tsu); await sig(); { const m = await err(); if (m) { nota(`[TSU «${P.tsu}»] ${m}`); await fill('[name=v]', P.tsu2 || P.tsu); await sig(); } } nota(`[TSU] programa guardado: ${await p.evaluate(() => JSON.parse(localStorage.getItem('cesarVictorCV')).cv.programa)}`); break;
        case 'b2_egreso': { const e = P.egreso[Math.min(eg++, P.egreso.length - 1)]; await p.selectOption('#cvCtl [name=em]', e[0]); await fill('[name=ey]', e[1]); await sig(); const m = await err(); if (m) nota(`[egreso ${e.join('/')}] ${m}`); break; }
        case 'b2_otros': await btn('No'); break;
        case 'req': { const q = await p.$eval('#cvMsgs', x => [...x.querySelectorAll('.cv-msg')].pop().innerText.replace(/\s+/g, ' ')).catch(() => ''); const ops = await p.$$eval('#cvCtl button', bs => bs.map(b => b.innerText.trim()));
          const a = P.req === 'si' ? 'Sí' : P.req === 'poco' ? 'Un poco' : 'Todavía no'; const want = ops.some(o => o.includes(a)) ? a : 'Sí'; await btn(want); nota(`[req] ${q.slice(-110)} | opciones: ${ops.filter(o => !/Anterior|Continuar/.test(o)).join(' / ')} → ${want} → siguiente: ${await paso()}`); break; }
        case 'req_donde': nota(`[req_donde] pregunta: ${await p.$eval('#cvMsgs', x => [...x.querySelectorAll('.cv-msg')].pop().innerText.replace(/\s+/g, ' ')).catch(() => '')}`); await fill('[name=v]', P.donde); await sig(); break;
        case 'b3_tipo': await btn(P.exps[k].tipo || (/^estad/i.test(P.exps[k].puesto) ? 'Estadía profesional' : 'Experiencia laboral')); break;
        case 'b3_intro': await btn(cnt.exp < P.exps.length ? (cnt.exp ? 'Agregar otra' : 'Agregar experiencia') : (P.exps.length ? 'Continuar' : 'No tengo')); break;
        case 'b3_puesto': await fill('[name=v]', P.exps[k].puesto); await sigCon('puesto'); break;
        case 'b3_empresa': await fill('[name=v]', P.exps[k].empresa); await sigCon('empresa'); break;
        case 'b3_ciudad': await fill('[name=v]', P.exps[k].ciudad); await sig(); break;
        case 'f_datos': { let ni = 0, ti = 0;
          await fill('[name=nombre]', P.completo[0]); await p.locator('#cvCtl .cv-chip', { hasText: P.sit }).first().click();
          await fill('[name=ciudad]', P.exps[0] ? P.exps[0].ciudad : 'Cancún'); await fill('[name=tel]', P.tel[0]); await fill('[name=correo]', P.correo); await fill('[name=link]', P.link || '');
          for (let t = 0; t < 10; t++) { await sig(); if (await paso() !== st) break; const m = await err(); nota(`[datos] ${m}`);
            const bad = await p.$eval('#cvCtl .cv-bad', x => (x.querySelector('input,select,textarea') || {}).name || '').catch(() => '');
            if (await arreglaAcentos()) continue;
            if (/tono/.test(m) && ni + 1 < P.completo.length) { await fill('[name=nombre]', P.completo[++ni]); continue; }
            if (bad === 'nombre' && ni + 1 < P.completo.length) await fill('[name=nombre]', P.completo[++ni]);
            else if (bad === 'tel' && ti + 1 < P.tel.length) await fill('[name=tel]', P.tel[++ti]);
            else if (bad === 'correo') { const s2 = await p.$('#cvCtl [data-sug]'); if (s2) { await s2.click(); nota('   → usó la sugerencia'); } } }
          break; }
        case 'f_edu': { let ei = 0;
          await p.selectOption('#cvCtl [name=sel]', P.prog); await W(200); await p.locator('#cvCtl .cv-chip', { hasText: P.nivel }).first().click(); await W(200);
          if (await p.$('#cvCtl [name=tsu]')) { if (await p.$('#cvCtl [name=anio]')) { await fill('[name=tsu]', P.tsuPrevio || 'Técnico Superior Universitario en Administración, Área Capital Humano'); await fill('[name=anio]', String(+P.egreso[0][1] - 2)); }
            else if (P.tsuClick) await p.locator('#cvCtl .cv-sug button').first().click(); else await fill('[name=tsu]', P.tsu); }
          const eg = () => P.egreso[Math.min(ei, P.egreso.length - 1)];
          await p.selectOption('#cvCtl [name=em]', eg()[0]); await fill('[name=ey]', eg()[1]);
          for (let t = 0; t < 8; t++) { await sig(); if (await paso() !== st) break; const m = await err(); nota(`[educación] ${m}`);
            const bad = await p.$eval('#cvCtl .cv-bad', x => (x.querySelector('input,select,textarea') || {}).name || '').catch(() => '');
            if (await arreglaAcentos()) continue;
            if ((bad === 'ey' || bad === 'em') && ei + 1 < P.egreso.length) { ei++; await p.selectOption('#cvCtl [name=em]', eg()[0]); await fill('[name=ey]', eg()[1]); }
            else if (bad === 'tsu' && P.tsu2) await fill('[name=tsu]', P.tsu2); }
          nota(`[educación] programa: ${await p.evaluate(() => { const c = JSON.parse(localStorage.getItem('cesarVictorCV')).cv; return c.programa + ' | TSU previo ' + JSON.stringify(c.tsuPrevio); })}`);
          break; }
        case 'f_exp': { const x = P.exps[k];
          if (/^estad/i.test(x.tipo || x.puesto)) await p.check('#cvCtl [name=est]');
          await fill('[name=puesto]', x.puesto); await fill('[name=empresa]', x.empresa); await fill('[name=ciudad]', x.ciudad);
          await p.selectOption('#cvCtl [name=im]', x.ini[0]); await fill('[name=iy]', x.ini[1]);
          if (x.actual) await p.check('#cvCtl [name=act]');
          else { const f = mesFecha++ === 0 || !x.fin2 ? x.fin : x.fin2; await p.selectOption('#cvCtl [name=fm]', f[0]); await fill('[name=fy]', f[1]); }
          for (let t = 0; t < 8; t++) { await sig(); if (await paso() !== st) break; const m = await err(); nota(`[experiencia ${k + 1}] ${m}`);
            const bad = await p.$eval('#cvCtl .cv-bad', x => (x.querySelector('input,select,textarea') || {}).name || '').catch(() => '');
            if (await arreglaAcentos()) continue;
            if (/^f[my]$/.test(bad) && x.fin2) { await p.selectOption('#cvCtl [name=fm]', x.fin2[0]); await fill('[name=fy]', x.fin2[1]); } }
          break; }
        case 'f_proy': { const P2 = P.proyecto;
          await fill('[name=nombre]', P2.nombre); await p.fill('#cvCtl [name=desc]', P2.desc); await p.fill('#cvCtl [name=logro]', P2.logro); await W(500);
          for (let t = 0; t < 8; t++) { await sig(); if (await paso() !== st) break; const m = await err(); nota(`[proyecto] ${m}`);
            const bad = await p.$eval('#cvCtl .cv-bad', x => (x.querySelector('input,select,textarea') || {}).name || '').catch(() => '');
            if (await arreglaAcentos()) continue;
            if (await p.$('#cvCtl [data-p1]')) { await p.click('#cvCtl [data-p1]'); await W(300); continue; }
            if (bad && P2[bad + '2']) await p.fill(`#cvCtl [name=${bad}]`, P2[bad + '2']); }
          break; }
        case 'b3_fechas': { const x = P.exps[k];
          await p.selectOption('#cvCtl [name=im]', x.ini[0]); await fill('[name=iy]', x.ini[1]);
          if (x.actual) await p.check('#cvCtl [name=act]');
          else { const f = mesFecha++ === 0 || !x.fin2 ? x.fin : x.fin2; await p.selectOption('#cvCtl [name=fm]', f[0]); await fill('[name=fy]', f[1]); }
          await sig(); const m = await err(); if (m) { nota(`[fechas] ${m}`); if (x.fin2) { await p.selectOption('#cvCtl [name=fm]', x.fin2[0]); await fill('[name=fy]', x.fin2[1]); await sig(); } else await sig(); } break; }
        case 'b3_acts': { if (P.exps[k].actual) { await p.fill('#cvCtl [name=v]', 'Responsable de reportes semanales'); await W(700); nota(`[verbos actual] ${await p.$$eval('#cvCtl .cv-verbs button', b => b.slice(0, 6).map(x => x.innerText).join(' '))}`); } await p.fill('#cvCtl [name=v]', P.exps[k].acts); await W(700);
          const tips = await p.$$eval('#cvCtl .cv-line', a => a.map(x => x.innerText.replace(/\s+/g, ' ').slice(0, 150)));
          nota(`[actividades exp ${k + 1}] coach: ${tips.join(' || ')}`);
          if (PER === 'p3') { const f = await p.$('#cvCtl .cv-fix'); if (f) { await f.click(); await W(300); nota(`[actividades] tras arreglo: ${(await p.inputValue('#cvCtl [name=v]')).replace(/\n/g, ' / ')}`); } }
          if ((P.exps[k].tools || []).length && !(await p.$('#cvCtl .cv-tools-ficha[open]'))) await p.click('#cvCtl .cv-tools-ficha summary');
          for (const t of P.exps[k].tools || []) { await fill('[data-new]', t); await p.click('#cvCtl [data-add]'); await W(150); }
          await sigCon('actividades'); break; }
        case 'b3_tools': { const lbl0 = await p.textContent('#cvDock [data-nav=sig]'); if (P.exps[k].tools.length) { await fill('[data-new]', P.exps[k].tools[0]); await p.click('#cvCtl [data-add]'); await W(200); nota(`[botón herramientas] antes: ${lbl0} → después de agregar: ${await p.textContent('#cvDock [data-nav=sig]')}`); P.exps[k].tools = P.exps[k].tools.slice(1); } } for (const t of P.exps[k].tools) { await fill('[data-new]', t); await p.click('#cvCtl [data-add]'); await W(150); } await sig(); break;
        case 'b3_otra': { cnt.exp++; await btn(cnt.exp < P.exps.length ? 'Sí' : 'No'); break; }
        case 'req_auto': nota(`[req_auto] ${await p.$eval('#cvMsgs', x => [...x.querySelectorAll('.cv-msg')].pop().innerText.replace(/\s+/g, ' ')).catch(() => '')}`); await btn('Continuar'); break;
        case 'f_extras': {
          const abre = () => p.evaluate(() => document.querySelectorAll('#cvCtl details').forEach(d => d.open = true));
          if (P.idioma && !cnt.id) { cnt.id = 1; await abre(); await fill('[name=id]', P.idioma[0]); await p.selectOption('#cvCtl [name=niv]', P.idioma[1]); if (P.idioma[1] === '__cert') await fill('[name=cert]', P.idioma[2]);
            await p.click('#cvCtl [data-addid]'); await W(500); const m = await err(); if (m) { nota(`[idioma] ${m}`); if (P.idioma[2] && P.idioma[1] !== '__cert') { await abre(); await p.selectOption('#cvCtl [name=niv]', P.idioma[2]); await p.click('#cvCtl [data-addid]'); } } await W(900); }
          else if (P.cert && !cnt.cert) { cnt.cert = 1; await abre(); await fill('[name=n]', P.cert[0]); await fill('[name=i]', P.cert[1]); await fill('[name=a]', P.cert[2]); await p.click('#cvCtl [data-addc]'); await W(900); }
          else await sig(); break; }
        case 'b4_si': {
          const nExp = await p.evaluate(() => JSON.parse(localStorage.cesarVictorCV).cv.experiencias.filter(x => x.puesto).length).catch(() => 0);
          if (P.exps && nExp < P.exps.length && await p.$('#cvCtl button:has-text("Agregar otra experiencia")')) { await btn('Agregar otra experiencia'); break; } }
          nota(`[proyectos] ${await p.$eval('#cvMsgs', x => [...x.querySelectorAll('.cv-msg')].pop().innerText.replace(/\s+/g, ' ')).catch(() => '')}`); await btn(P.proyecto && !cnt.pr ? 'Sí' : (P.proyecto ? 'Continuar' : 'No')); break;
        case 'b4_nombre': case 'b4_desc': case 'b4_logro': { const f = { b4_nombre: 'nombre', b4_desc: 'desc', b4_logro: 'logro' }[base]; await p.fill('#cvCtl [name=v]', P.proyecto[f]); await W(400); await sig(); const m = await err(); if (m) { nota(`[${f}] ${m}`); if (P.proyecto[f + '2']) { await p.fill('#cvCtl [name=v]', P.proyecto[f + '2']); await W(300); await sig(); } else await sig(); } break; }
        case 'b4_otro': cnt.pr = 1; await btn('No'); break;
        case 'bl_elige': nota(`[estrellas] ${await p.$eval('#cvMsgs', x => [...x.querySelectorAll('.cv-msg')].map(m => m.innerText).filter(t => /vacante busca/.test(t)).pop() || 'ninguna').catch(() => '')}`); for (const h of P.blandas) await p.click(`#cvCtl [data-b="${h}"]`); await sig(); break;
        case 'bl_ej': { await p.fill('#cvCtl [name=v]', P.ej[k] || P.ej[0]); await W(700);
          const star = await p.$eval('#cvCtl .cv-star', x => x.innerText.replace(/\s+/g, ' ').slice(0, 260)).catch(() => '');
          nota(`[blanda ${P.blandas[k]}] ${star}`); await sigCon('blanda');
          if ((await paso()) === st && P.ej2) { await p.fill('#cvCtl [name=v]', P.ej2[k] || P.ej2[0]); await W(600); nota(`[blanda] reintento: ${await p.$eval('#cvCtl .cv-star', x => x.innerText.replace(/\s+/g, ' ').slice(0, 120))}`); await sigCon('blanda reintento'); }
          break; }
        case 'b5_tools': { for (const t of P.skills) { await fill('[data-new]', t); await p.click('#cvCtl [data-add]'); await W(150); }
          if (await p.$('#cvCtl [data-u]')) await p.click('#cvCtl [data-u] >> nth=0'); await sig(); break; }
        case 'b5_idioma': if (idi++ === 0 && P.idioma) { await fill('[name=id]', P.idioma[0]); await p.selectOption('#cvCtl [name=niv]', P.idioma[1]); if (P.idioma[1] === '__cert') await fill('[name=cert]', P.idioma[2]); await p.click('#cvCtl [data-addid]'); await W(500); const m = await err(); if (m) { nota(`[idioma] ${m}`); if (P.idioma[2] && P.idioma[1] !== '__cert') { await p.selectOption('#cvCtl [name=niv]', P.idioma[2]); await p.click('#cvCtl [data-addid]'); } } await W(900); } else await sig(); break;
        case 'b5_cert': if (P.cert && !cnt.cert) { cnt.cert = 1; await fill('[name=n]', P.cert[0]); await fill('[name=i]', P.cert[1]); await fill('[name=a]', P.cert[2]); await p.click('#cvCtl [data-addc]'); await W(900); } else await sig(); break;
        case 'b6_ciudad': await fill('[name=v]', P.exps[0] ? P.exps[0].ciudad : 'Cancún'); await sig(); break;
        case 'b6_tel': { await fill('[name=v]', P.tel[Math.min(tel++, P.tel.length - 1)]); await sig(); const m = await err(); if (m) nota(`[tel] ${m}`); break; }
        case 'b6_correo': await fill('[name=v]', P.correo); await W(400); { const s = await p.$('#cvCtl [data-sug]'); nota(`[correo ${P.correo}] sugerencia: ${s ? await s.getAttribute('data-sug') : 'ninguna'}`); } await sig(); { const m = await err(); if (m) { nota(`[correo] ${m}`); const s2 = await p.$('#cvCtl [data-sug]'); if (s2) { await s2.click(); nota('   → usó la sugerencia'); } await sig(); } } break;
        case 'b6_link': await fill('[name=v]', P.link); await sig(); break;
        case 'b7_perfil': nota(`[perfil auto] ${await p.inputValue('#cvCtl [name=v]')}`); await sig(); break;
        case 'b8_preview': {
          await W(2600);
          nota(`[PREVIEW] ${await p.$eval('.cv-qa', x => x.innerText.replace(/\n+/g, ' | ').slice(0, 900))}`);
          const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#cvDock [data-dl]')]);
          const f = `${OUT}/${PER}_${MODO}_${dl.suggestedFilename()}`; await dl.saveAs(f); nota(`[archivo] ${dl.suggestedFilename()}`);
          execSync(`cd ${OUT} && soffice --headless --convert-to pdf "${f}" >/dev/null 2>&1`);
          const pag = execSync(`pdfinfo "${f.replace(/docx$/, 'pdf')}" | grep Pages`).toString().trim(); nota(`[pdf] ${pag}`);
          P._pdf = f.replace(/docx$/, 'pdf'); await W(2500); break; }
        case 'cierre':
          break;
        case 'rev_sit': await btn(P.sit); break;
        case 'rev_pdf': await p.setInputFiles('#cvCtl .cv-drop input', MODO === "revisar" ? `${FIX}/${P.file}` : P._pdf); await W(5000); break;
        case 'rev_res': break;
        case 'post': break;
        default: nota(`(paso sin manejar: ${st})`); await sig();
      }
    } catch (e) { nota(`EXCEPCIÓN en ${st}: ${e.message.split('\n')[0]}`); break; }
    // En modo vacante: tras descargar, sube el PDF para revisión final y postúlate
    if (MODO === 'vacante' && (await paso()) === 'cierre') { await listo(); await btn('Subir mi CV'); }
    if (MODO === 'vacante' && (await paso()).startsWith('rev_res')) {
      await W(4500); nota(`[REVISIÓN FINAL] ${await p.$eval('.cv-qa', x => x.innerText.replace(/\n+/g, ' | ').slice(0, 700))}`);
      const a = await p.$('#cvCtl a.btn'); nota(`[postular] ${a ? 'BOTÓN DISPONIBLE ' + (await a.getAttribute('href')).slice(0, 60) : 'BLOQUEADO: ' + (await p.$eval('#cvMsgs', x => x.innerText.replace(/\n+/g, ' | ').slice(-520)))}`); break;
    }
  }
  if (MODO === 'revisar') { await W(4500); nota(`[RESULTADO] ${await p.$eval('#cvMsgs', x => x.innerText.replace(/\n+/g, ' | ').slice(0, 1600)).catch(() => 'sin resultado')}`); }
  if (MODO === 'crear') { nota(`[CIERRE] ${await p.$eval('#cvMsgs', x => x.innerText.replace(/\n+/g, ' | ').slice(0, 300))}`); }
  nota(`[ánimos] ${await p.$$eval('#cvMsgs .cheer', xs => xs.map(x => x.innerText.trim()).join(' | ')).catch(() => '')}`);
  if (await p.evaluate(() => window.__xss).catch(() => 0)) errs.push('XSS: se ejecutó HTML inyectado');
  if (PER === 'p8') { const inj = await p.evaluate(() => [...document.querySelectorAll('#cvMsgs img:not([src*="img/"]):not([src^="data:"]), #cvMsgs script, #cvLiveDoc img, #cvLiveDoc script, a[href^="javascript:"]')].map(n => n.outerHTML.slice(0, 80))).catch(() => []); if (inj.length) errs.push('Etiquetas inyectadas en la página: ' + inj.join(' · ')); }
  await p.screenshot({ path: `${OUT}/${PER}_${MODO}_fin.png` });
  if (process.env.CV_DIALOGO) { const d = await p.evaluate(() => sessionStorage.getItem('dlg') || '[]').catch(() => '[]'); require('fs').writeFileSync(`${OUT}/${PER}_${MODO}_dialogo.txt`, JSON.parse(d).map(x => `## ${x.st}\n` + x.ms.map(m => '  ' + m).join('\n')).join('\n')); }
  console.log(`===== ${PER} · ${MODO} · pasos ${i}`); log.forEach(l => console.log('· ' + l)); console.log('JS errors:', errs);
  await b.close();
})();
