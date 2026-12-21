/* Lector del bloque que entrega la habilidad de Gemini «lector-de-vacantes-utcancun».
   Convierte el texto pegado en una o varias vacantes con los campos del panel.
   Es tolerante: acepta el bloque aunque llegue con viñetas (•, *, ○), negritas (**), sin las marcas === o
   con los títulos metidos dentro de una viñeta, como pasa al copiar la respuesta ya formateada. */
(function (raiz) {
  const ESCALARES = { "PUESTO": "puesto", "EMPRESA": "empresa", "UBICACION": "ubicacion", "DIRIGIDA A": "dirigida",
    "CARRERAS MENCIONADAS": "carreras", "PALABRAS CLAVE": "palabrasClave", "NOTAS PARA REVISAR": "notas", "SUELDO": "sueldo", "DE ENTRADA": "deEntrada" };
  const LISTAS = { "FUNCIONES": "funciones", "OBLIGATORIOS": "obligatorios", "DESEABLES": "deseables", "CONDICIONES": "condiciones", "OFRECEMOS": "ofrecemos" };
  const sinAcentos = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const vacio = s => !s || /^\[?\s*no indicad[oa]\s*\]?\.?$/i.test(s.trim()) || /^ning[uú]n[oa]?s?\.?$/i.test(s.trim());
  // Quita viñetas, negritas, comillas de código y espacios sobrantes
  const limpia = l => l.replace(/^\s*(?:[-*•·○●◦▪–—]|\d+[.)])\s+/, "").replace(/\*\*|__|`/g, "").replace(/\s+/g, " ").trim();
  const mayus = s => s ? s.charAt(0).toLocaleUpperCase("es") + s.slice(1) : s;
  const sinPunto = s => s.replace(/[.;,]+$/, "").trim();

  function leerVacantes(texto) {
    const t = String(texto || "").replace(/\r/g, "").replace(/```[a-z]*\n?/gi, "");
    // Separa por la marca de inicio (=== VACANTE ===, = VACANTE =, ===VACANTE===)
    const partes = t.split(/^\s*[-*•○]?\s*=+\s*VACANTE\s*=+\s*$/gim);
    const bloques = (partes.length > 1 ? partes.slice(1) : [t]).map(b => b.split(/^\s*[-*•○]?\s*=+\s*FIN\s*=+\s*$/im)[0]);
    return bloques.map(leerBloque).filter(v => v.puesto || v.obligatorios.length || v.funciones.length);
  }

  function leerBloque(b) {
    const v = { puesto: "", empresa: "", ubicacion: "", dirigida: "", carreras: "", sueldo: "", funciones: [], obligatorios: [], deseables: [], condiciones: [], ofrecemos: [], palabrasClave: [], notas: "", deEntrada: false };
    let lista = null;
    for (const crudo of b.split("\n")) {
      const l = limpia(crudo); if (!l) continue;
      const m = l.match(/^([A-ZÁÉÍÓÚÑ ]{5,22}):\s*(.*)$/);
      const k = m ? sinAcentos(m[1]).toUpperCase().trim() : "";
      if (m && ESCALARES[k]) {
        lista = null;
        const val = m[2].trim();
        if (k === "PALABRAS CLAVE") v.palabrasClave = vacio(val) ? [] : val.split(/\s*[;|]\s*/).map(sinPunto).filter(x => x && !vacio(x));
        else if (k === "NOTAS PARA REVISAR") v.notas = [vacio(val) ? "" : val, v.notas].filter(Boolean).join(" ");
        else if (k === "DE ENTRADA") v.deEntrada = /^s[ií](?![a-z])/i.test(val);
        else v[ESCALARES[k]] = vacio(val) ? "" : val;
        continue;
      }
      if (m && LISTAS[k]) {
        lista = LISTAS[k];
        if (m[2] && !vacio(m[2])) v[lista].push(mayus(sinPunto(m[2])));
        continue;
      }
      // Un título en MAYÚSCULAS que no se conoce («SALARIO:», «HORARIO:») cierra la lista: nunca se cuela como requisito
      if (/^[A-ZÁÉÍÓÚÑ ]{4,30}:/.test(l)) { lista = null; v.notas = (v.notas ? v.notas + " " : "") + `Sin acomodar: «${l}».`; continue; }
      if (lista && !vacio(l)) v[lista].push(mayus(sinPunto(l)));
      else if (!lista && v.notas && !m) v.notas += " " + l;   // notas que siguen en otro renglón
    }
    return v;
  }

  /* Campos del panel a partir de una vacante leída:
     las condiciones van al final de los obligatorios (Carlos las marca como «se confirma en entrevista»)
     y «Requisitos» (lo que ve el público) junta obligatorios, condiciones y deseables. */
  function aCampos(v) {
    const obligatorios = [...v.obligatorios, ...v.condiciones];
    return { puesto: mayus(v.puesto), empresa: v.empresa, ubicacion: v.ubicacion, dirigida: v.dirigida, sueldo: v.sueldo, ofrecemos: v.ofrecemos,
      obligatorios, deseables: v.deseables, palabrasClave: v.palabrasClave, funciones: v.funciones, deEntrada: !!v.deEntrada,
      requisitos: [...obligatorios, ...v.deseables] };
  }

  const api = { leerVacantes, aCampos };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  raiz.LECTOR_VACANTES = api;
})(typeof window !== "undefined" ? window : globalThis);
