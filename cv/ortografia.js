/* ============================================================================
   Ortografía de Carlos Veraza: diccionario de español (México) de RLA-ES
   (vendor/dic-es, formato Hunspell) leído por un verificador ligero.
   - existe(palabra): ¿la palabra está bien escrita? (con plurales, conjugaciones,
     prefijos y sufijos del diccionario)
   - sugerir(palabra): correcciones cercanas («capasitación» → «capacitación»,
     «segun» → «según»)
   - revisar(texto): [{ mal, bien, tipo: "acento" | "dedo" }]
   Se carga una sola vez, cuando se abre Carlos. Mientras no termina de cargar,
   la revisión usa la lista corta de reglas-revision.js.
   ============================================================================ */
(function () {
  "use strict";
  const BASE = (document.currentScript && document.currentScript.src || "").replace(/cv\/ortografia\.js.*$/, "") + "vendor/dic-es/";
  let D = null, promesa = null;
  const quita = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").normalize("NFC");

  /* ---------- Lectura del .aff y del .dic ---------- */
  function leerAff(txt) {
    const sfx = new Map(), pfx = new Map(), rep = [], cont = new Map();   // add → [regla]
    let tryChars = "";
    const cond = (c, suf) => { if (c === "." || !c) return null; try { return new RegExp(suf ? c + "$" : "^" + c, "u"); } catch (_) { return null; } };
    const cruza = {};
    for (const linea of txt.split(/\r?\n/)) {
      const p = linea.trim().split(/\s+/);
      if (p[0] === "TRY") tryChars = p[1] || "";
      else if (p[0] === "REP" && p.length === 3) rep.push([p[1], p[2]]);
      else if ((p[0] === "SFX" || p[0] === "PFX") && p.length === 4 && /^[YN]$/.test(p[2])) cruza[p[0] + p[1]] = p[2] === "Y";
      else if ((p[0] === "SFX" || p[0] === "PFX") && p.length >= 5) {
        const suf = p[0] === "SFX", [add, flags = ""] = p[3].split("/");
        const r = { flag: p[1], strip: p[2] === "0" ? "" : p[2], add: add === "0" ? "" : add, cont: flags, cond: cond(p[4], suf), cross: cruza[p[0] + p[1]] !== false };
        const m = suf ? sfx : pfx; if (!m.has(r.add)) m.set(r.add, []); m.get(r.add).push(r);
        if (suf && flags) for (const f of flags) { if (!cont.has(f)) cont.set(f, []); cont.get(f).push(r); }
      }
    }
    return { sfx, pfx, rep, cont, tryChars, maxS: Math.max(0, ...[...sfx.keys()].map(k => k.length)), maxP: Math.max(0, ...[...pfx.keys()].map(k => k.length)) };
  }
  function leerDic(txt) {
    const m = new Map();
    txt.split(/\r?\n/).slice(1).forEach(l => {
      if (!l || l[0] === "\t") return;
      const i = l.indexOf("/"), w = (i < 0 ? l : l.slice(0, i)).trim(), f = i < 0 ? "" : l.slice(i + 1).split(/\s/)[0];
      if (w) m.set(w, (m.get(w) || "") + f);
    });
    return m;
  }

  /* ---------- Verificación ---------- */
  const tiene = (w, flag) => { const f = D.dic.get(w); return f !== undefined && f.includes(flag); };
  function porSufijo(w, conFlag) {   // ¿w = raíz + sufijo? (conFlag: además la raíz debe aceptar ese prefijo)
    for (let n = 0; n <= Math.min(D.aff.maxS, w.length - 1); n++) {
      const add = n ? w.slice(-n) : "", rs = D.aff.sfx.get(add); if (!rs) continue;
      const base = w.slice(0, w.length - n);
      for (const r of rs) {
        const raiz = base + r.strip;
        if (r.cond && !r.cond.test(raiz)) continue;
        if (tiene(raiz, r.flag) && (!conFlag || tiene(raiz, conFlag))) return true;
        // Doble sufijo: capacitar → capacitación (A) → capacitaciones (S)
        const previas = D.aff.cont.get(r.flag);
        if (previas && !conFlag) for (const r1 of previas) {
          if (!raiz.endsWith(r1.add)) continue;
          const raiz1 = raiz.slice(0, raiz.length - r1.add.length) + r1.strip;
          if ((!r1.cond || r1.cond.test(raiz1)) && tiene(raiz1, r1.flag)) return true;
        }
      }
    }
    return false;
  }
  function existeExacta(w) {
    if (D.dic.has(w)) return true;
    if (porSufijo(w)) return true;
    for (let n = 1; n <= Math.min(D.aff.maxP, w.length - 1); n++) {
      const rs = D.aff.pfx.get(w.slice(0, n)); if (!rs) continue;
      for (const r of rs) {
        const raiz = r.strip + w.slice(n);
        if (r.cond && !r.cond.test(raiz)) continue;
        if (tiene(raiz, r.flag)) return true;
        if (r.cross && porSufijoConPrefijo(raiz, r.flag)) return true;
      }
    }
    return false;
  }
  const porSufijoConPrefijo = (w, flag) => porSufijo(w, flag);
  const cache = new Map();
  function existe(palabra) {
    const w = String(palabra || "");
    if (cache.has(w)) return cache.get(w);
    const low = w.toLocaleLowerCase("es"), cap = low.charAt(0).toUpperCase() + low.slice(1);
    const ok = existeExacta(w) || existeExacta(low) || existeExacta(cap);
    if (cache.size > 20000) cache.clear();
    cache.set(w, ok); return ok;
  }

  /* ---------- Sugerencias ---------- */
  function sugerir(palabra) {
    const w = palabra.toLocaleLowerCase("es"), out = new Set(), add = c => { if (c && c !== w && existe(c)) out.add(c); };
    // 1) Solo acentos: «segun» → «según», «capacitacion» → «capacitación»
    const ac = { a: "á", e: "é", i: "í", o: "ó", u: "ú" };
    for (let i = 0; i < w.length; i++) if (ac[w[i]]) add(w.slice(0, i) + ac[w[i]] + w.slice(i + 1));
    if (w.includes("u")) add(w.replace(/u/g, "ü"));
    if (w.includes("n")) for (let i = 0; i < w.length; i++) if (w[i] === "n") add(w.slice(0, i) + "ñ" + w.slice(i + 1));
    const acento = [...out];
    if (acento.length) return { lista: acento, tipo: "acento" };
    // 2) Confusiones frecuentes del diccionario (s/c/z, b/v, ll/y, h…)
    for (const [a, b] of D.aff.rep) { let i = w.indexOf(a); while (i >= 0) { add(w.slice(0, i) + b + w.slice(i + a.length)); i = w.indexOf(a, i + 1); } }
    for (const [a, b] of [["s", "c"], ["c", "s"], ["z", "s"], ["s", "z"], ["c", "z"], ["z", "c"], ["b", "v"], ["v", "b"], ["y", "ll"], ["ll", "y"], ["g", "j"], ["j", "g"]]) {
      let i = w.indexOf(a); while (i >= 0) { const x = w.slice(0, i) + b + w.slice(i + a.length); add(x);
        // …y además con acento («precion» → «presion» → «presión»)
        for (let j = 0; j < x.length; j++) if (ac[x[j]]) add(x.slice(0, j) + ac[x[j]] + x.slice(j + 1));
        i = w.indexOf(a, i + 1); }
    }
    // 3) Errores de dedo: una letra de más, de menos, cambiada o dos letras volteadas
    const abc = "abcdefghijklmnopqrstuvwxyzáéíóúñü";
    for (let i = 0; i <= w.length; i++) {
      if (i < w.length) add(w.slice(0, i) + w.slice(i + 1));
      if (i < w.length - 1) add(w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2));
      for (const c of abc) { add(w.slice(0, i) + c + w.slice(i)); if (i < w.length) add(w.slice(0, i) + c + w.slice(i + 1)); }
      if (out.size > 12) break;
    }
    // Primero las que solo cambian acentos, luego las más parecidas
    // Orden: solo acentos; letra que faltó («trabjo» → «trabajo»); letra cambiada o volteada; letra de más
    const sub = (corta, larga) => { let j = 0; for (const ch of quita(larga)) if (ch === quita(corta)[j]) j++; return j === quita(corta).length; };
    // Dos letras volteadas («ventsa» → «ventas») es el error de dedo más común: va antes que una letra de más o de menos
    const volteada = c => c.length === w.length && [...quita(c)].sort().join("") === [...quita(w)].sort().join("");
    // Misma pronunciación con s/c/z, b/v, h o ll/y («precion» → «presión») va justo después de los acentos
    const suena = x => quita(x.toLowerCase()).replace(/h/g, "").replace(/[cz](?=[ei])|z/g, "s").replace(/v/g, "b").replace(/ll/g, "y");
    const rango = c => quita(c) === quita(w) ? 0 : suena(c) === suena(w) ? .3 : volteada(c) ? .5 : c.length === w.length + 1 && sub(w, c) ? 1 : c.length === w.length ? 2 : c.length > w.length ? 3 : 4;
    const lista = [...out].sort((a, b) => rango(a) - rango(b));
    return { lista, tipo: lista.length && quita(lista[0]) === quita(w) ? "acento" : "dedo" };
  }

  /* ---------- Palabras que no se revisan ---------- */
  // Términos en inglés y de oficio que se usan en los CV de Cancún y no están en el diccionario
  const PERMITIDAS = new Set(("software hardware marketing online offline email e-mail web website blog buffet staff front desk housekeeping check checkin checkout room service " +
    "hotelería hotelerías hotelero hotelera hoteleros hoteleras restaurantero restaurantera mercadólogo mercadóloga estadía estadías egresada egresado " +
    "expo expos cuatri cuatrimestre cuatrimestres integradora integradoras ecoturismo ecoturístico ecoturística ecoturísticos ecoturísticas coworking freelance home office influencer influencers podcast reel reels stories post posts " +
    "chef sous barista bartender community manager influencer branding feedback coaching coach networking freelance startup mailing ads app apps smartphone tablet laptop " +
    "router switch firewall cloud backup help call center contact telemarketing retail merchandising trade stock outlet delivery catering gourmet sommelier concierge bell boy " +
    "valet lobby spa resort all inclusive tour tours travel tips show shows performance scrum agile design frontend backend fullstack python java javascript php html css sql " +
    "mysql excel word powerpoint outlook canva photoshop illustrator figma tiktok instagram facebook whatsapp linkedin youtube google drive meet zoom teams notion trello " +
    "booking airbnb expedia opera fidelio micros sabre amadeus contpaqi aspel sap odoo hubspot salesforce wordpress shopify mailchimp capcut chatgpt copilot gemini claude " +
    "midjourney looker tableau power bi kpi kpis crm erp pos seo sem ux ui it ti rrhh nom stps imss sat infonavit fonacot dnc gptw kaizen lean six sigma iso haccp " +
    "brunch room-service a-la-carte la carte chef de partie steward stewarding banquetes mixology vlog podcast streamer gamer e-commerce ecommerce marketplace dropshipping " +
    "webinar webinars bootcamp workshop coworking home office remote part time full time freelancer branding storytelling copywriting copy community-manager " +
    // Monosílabos que la RAE escribe sin acento desde 2010
    "guie guio guion guiones hui huis lie lio fie fio crie crio frie truhan " +
    "coctelería cocteleria coctelero coctelera mixología mixologia mixólogo barismo cobá chichén itzá ek balam " +
    "subgerente subgerentes subgerencia subdirector subdirectora subjefe subcontador sommelier sommeliers garrotero garrotera camarista camaristas monitorista cantinero " +
    // Hotelería y restaurantes en Cancún
    "minibar minibares frigobar audit auditor night mise place amenities hostess runner busser houseman laundry overbooking upgrade upgrades late early walk-in no-show " +
    "rack rate voucher vouchers transfer transfers shuttle front-desk guest guests experience relations reservations agent supervisor manager pool beach butler " +
    "turndown minibar check-in check-out checkin checkout wedding weddings planner coordinator banquet banquets breakfast lunch dinner buffet-style a-la-carte " +
    "snack bar lounge sports sport kids club entertainment animación animador animadora timeshare closer liner opc opcs " +
    // Mantenimiento e industria
    "pailería paileria pailero chiller chillers fan coil coils minisplit minisplits mini-split boiler boilers tablero tableros multímetro megger plc plcs hvac " +
    // Sistemas
    // Vocabulario real de los flyers 2026 y de CV de egresados (21-12-2026)
    "plomería plomeria plomero plomeros frigorista frigoristas pasillero pasilleros contáctanos contactanos escríbenos postúlate egresos variador variadores timer timers izaje izajes " +
    "copys leads lead prospectos prospecto juguetería tarifaria tarifarias tarifario tarifarios carátula carátulas vehicular vehiculares aplicantes autoestudio chocolatería resorts " +
    "class vitae curriculum decolar viajanet stays dollar hertz thrifty firefly agents previous min emarketing landing fluent conversational english skills postural posturales gasolinero gasolineros currículums periodo periodos amstar tepanyakero tepanyakeros sushero susheros diligenciero diligencieros controlista telefonista telefonistas " +
    "cristalero escaparatista tramoyista bolera frigobares embarcación embarcaciones ósmosis potabilizadora potabilizadoras metrología conveyor teleselling postventa " +
    "cisco react angular vue node nodejs docker kubernetes api apis rest json git github gitlab linux ubuntu android ios flutter kotlin swift laravel django firebase").split(/\s+/));
  // Nombres de pila con acento frecuente: no se corrigen (cada quien lo escribe como su acta)
  const NOMBRES = new Set(("maria jose jesus ramon martin andres tomas julian ines sebastian adrian joaquin german ruben raul hector oscar victor monica veronica sofia lucia " +
    "angel angeles fatima belen ivan simon nicolas efrain ismael rocio dalia noemi zoe beatriz ruth aaron moises abraham isaias elias josue lazaro matias agustin cristian " +
    "maximo cesar fermin valentin benjamin damian fabian alan jazmin yazmin ximena paola pamela marian marisol nayeli itzel").split(/\s+/));
  function saltar(w, siglas) {
    if (w.length < 3 || /\d/.test(w)) return true;
    if (w === w.toUpperCase() && w.length <= 6) return true;              // siglas: SAT, IMSS, SECTUR
    if (/[A-ZÁÉÍÓÚÑ]/.test(w.slice(1))) return true;                     // CamelCase: HubSpot, TikTok
    const k = w.toLowerCase();
    return PERMITIDAS.has(k) || (siglas && siglas.has(k));
  }

  /* ---------- Revisión de un texto ---------- */
  function revisar(texto, { siglas } = {}) {
    if (!D) return [];
    const out = [], vistos = new Set(), t = String(texto || "");
    if (/@|https?:|www\./.test(t) && t.split(/\s+/).length <= 2) return out;
    const re = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:-[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*/g;
    // Renglones en inglés (flyers de hoteles, «Be curious. Be you.»): no se revisan con el diccionario de español
    const INGLES = /^(the|and|of|to|in|for|with|your|you|we|our|are|is|be|an|on|at|by|from|this|that|it|will|can|or|per|us|join|who|what|how|all|new)$/;
    const renglonIngles = new Set(); { let p = 0; for (const l of t.split("\n")) { const ws = l.toLowerCase().match(/[a-z']+/g) || []; const ni = ws.filter(w => INGLES.test(w)).length; if (ni >= 2 || (ws.length >= 2 && ni / ws.length >= .3 && ni >= 1 && ws.length <= 6)) renglonIngles.add(p); p += l.length + 1; } }
    const enIngles = ix => { let p = 0; for (const l of t.split("\n")) { if (ix < p + l.length + 1) return renglonIngles.has(p); p += l.length + 1; } return false; };
    let m;
    while ((m = re.exec(t))) {
      const w = m[0], k = w.toLowerCase();
      if (vistos.has(k) || saltar(w, siglas)) continue;
      vistos.add(k);
      if (/^[a-záéíóúüñ]/i.test(w) && w.includes("-")) continue;
      if (existe(w)) continue;
      if (enIngles(m.index)) continue;
      // Nombre de un lugar o negocio: con mayúscula y junto a otra palabra con mayúscula que no es español («Golden House», «Le Jardin», «Cafe Marbel»)
      // o con k/w («Xel Kán»): se escribe como lo registró su dueño
      if (/^[A-ZÁÉÍÓÚÑ]/.test(w) && !/^[A-ZÁÉÍÓÚÑ]+$/.test(w)) {
        const antes = (t.slice(0, m.index).match(/([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)\s*$/) || [])[1] || "", despues = (t.slice(m.index + w.length).match(/^\s*([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)/) || [])[1] || "";
        // El vecino cuenta como nombre si no es español ni es una palabra española sin su acento («Cancun» no es nombre: le falta la tilde)
        const nombrePropio = x => /^[A-ZÁÉÍÓÚÑ]/.test(x) && !/^(cancun|merida|mexico|yucatan|quintana|tulum|campeche|chetumal|leon|queretaro|michoacan|peten)$/i.test(quita(x)) && ((!existe(x) && sugerir(x).tipo !== "acento") || /^(le|les|the)$/i.test(x) && x === antes);
        if (/[kw]/i.test(w) || nombrePropio(despues) || (nombrePropio(antes) && !/^(de|del|la|el|en|y)$/i.test(antes))) continue;
      }
      const mayus = /^[A-ZÁÉÍÓÚÑ]/.test(w);
      const s = sugerir(w);
      if (!s.lista.length) continue;                          // palabra desconocida sin parecido: puede ser un nombre o un término técnico
      // Con mayúscula puede ser nombre propio: solo se corrigen acentos. Excepción: la primera palabra de un renglón o de una oración
      // («Conosimiento de Excel», «Mantenimeinto preventivo»), si la corrección es una palabra común y no un nombre
      const inicio = !t.slice(0, m.index).trim() || /[.!?:;\n•·|()\-–—]\s*$/.test(t.slice(Math.max(0, m.index - 4), m.index));
      // Solo confusiones de sonido (s/c/z, b/v, h, ll/y) o, en palabras largas, letras volteadas; nunca verbos en -ze (los corrige otra regla)
      // ni palabras con k o w (marcas y nombres mayas: «Aguakan»)
      const fon = x => quita(x.toLocaleLowerCase("es")).replace(/h/g, "").replace(/[cz](?=[ei])|z/g, "s").replace(/v/g, "b").replace(/ll/g, "y");
      // Palabras cortas («Hise», «Tube») solo por sonido; palabras cortadas («Particip») si la corrección solo las completa
      const sug = s.lista[0].toLocaleLowerCase("es");
      const segura = inicio && w.length >= 4 && !NOMBRES.has(k) && !/[kw]/i.test(w) && !/ze$/i.test(w) && existeExacta(sug)
        && (fon(sug) === fon(w) || (w.length >= 9) || (w.length >= 6 && quita(sug).startsWith(quita(k)) && sug.length - k.length <= 2));
      if (mayus && s.tipo !== "acento" && !segura) continue;
      if (s.tipo === "dedo" && w.length < 5) continue;   // palabras cortas («expo», «cuatri»): demasiado ambiguas para cambiar letras
      let bien = s.lista[0];
      // Con mayúscula y cuya forma con acento solo existe como nombre propio («Gomez» → «Gómez», «Alvarez» → «Álvarez»):
      // es un apellido o nombre, y esos se escriben como vienen en el acta; no se corrigen
      if (mayus && !existeExacta(bien.toLocaleLowerCase("es"))) continue;
      if (mayus && NOMBRES.has(quita(bien).toLowerCase())) continue;   // nombres de pila («Maria», «Jose», «Ramon»): se escriben como en el acta
      if (mayus) bien = w === w.toUpperCase() ? bien.toLocaleUpperCase("es") : bien.charAt(0).toUpperCase() + bien.slice(1);
      out.push({ mal: w, bien, tipo: s.tipo });
    }
    return out;
  }

  /* ---------- Carga ---------- */
  function cargar() {
    if (promesa) return promesa;
    promesa = Promise.all([fetch(BASE + "es_MX.aff").then(r => { if (!r.ok) throw new Error(r.status); return r.text(); }), fetch(BASE + "es_MX.dic").then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })])
      .then(([aff, dic]) => { D = { aff: leerAff(aff), dic: leerDic(dic) }; return true; })
      .catch(() => { promesa = null; return false; });
    return promesa;
  }

  const api = { cargar, listo: () => !!D, existe: w => !!D && existe(w), sugerir: w => D ? sugerir(w) : { lista: [] }, revisar, _desde: (aff, dic) => { D = { aff: leerAff(aff), dic: leerDic(dic) }; } };
  if (typeof window !== "undefined") window.CV_ORTO = api;
  if (typeof module !== "undefined") module.exports = api;
})();
