/* Puestos de las vacantes → carreras afines de la UT Cancún (aprobado por Javier, 22-12-2026).
   Sirve cuando el flyer no nombra carrera (casi todos los de hotel):
   - Panel: sugiere las divisiones afines según el puesto (se siguen marcando a mano).
   - Carlos: si la vacante no pide carrera y el puesto es afín a la del estudiante, se lo dice.
   «familia» se busca en el nombre del programa del estudiante, tal como lo escribió: los nombres de los TSU
   han cambiado con los años y nunca se corrigen ni se fuerzan. Se usa la primera fila cuyo «puesto» coincida.
   Carreras según https://utcancun.edu.mx/index.php/modalidad-escolarizada/ (cada licenciatura o ingeniería tiene antes su TSU). */
(function (raiz) {
  const PUESTOS_AFINES = [
    { puesto: "mesero|bartender|barman|barista|hostess|capitan de meseros|alimentos y bebidas|a&b|room service|sommelier",
      div: ["gas", "tur"], familia: "gastronom|turis|hoteler", carreras: "Gastronomía (TSU y Lic. en Gastronomía) o Turismo (TSU en Turismo, Área Hotelería)" },
    { puesto: "cocin|chef|pasteler|panader|steward|sushero|tepanyak|parrillero|repostero",
      div: ["gas"], familia: "gastronom", carreras: "Gastronomía (TSU y Lic. en Gastronomía)" },
    { puesto: "spa|terapeut|masajist|cosmet|fisioterap|estetic",
      div: ["tur"], familia: "terapia|bienestar", carreras: "Terapia Física, Área Turismo de Salud y Bienestar (TSU) y Lic. en Gestión del Bienestar" },
    { puesto: "recepci|front desk|concierge|reservaci|relaciones con huesped|guest|ama de llaves|camarist|botones|bell ?boy|animaci|entretenim|grupos y bodas|bodas|agente de viajes|tour|turis|hoteler",
      div: ["tur"], familia: "turis|hoteler", carreras: "Turismo (TSU en Turismo, Área Hotelería o Desarrollo de Productos Alternativos; Lic. en Gestión y Desarrollo Turístico)" },
    { puesto: "marino|naval|embarcaci|lancha|yate|astillero",
      div: ["ing"], familia: "naval|manten", carreras: "Mantenimiento, Área Naval (TSU)" },
    { puesto: "manten|tecnico de a/?a|aire acondicionado|refrigeraci|electricista|electromec|plomer|albercas?\\b|instalaciones|mecatron",
      div: ["ing"], familia: "manten", carreras: "Mantenimiento (TSU en Mantenimiento, Área Instalaciones; Ing. en Mantenimiento Industrial, Área Instalaciones)" },
    { puesto: "sistemas|soporte (tecnico|de ti)|\\bti\\b|\\bit\\b|redes|programador|desarrollador|software|helpdesk|help desk",
      div: ["ing"], familia: "tecnolog|informacion|software|redes|sistemas|informatica", carreras: "Tecnologías de la Información (TSU e Ing. en Tecnología de la Información e Innovación Digital)" },
    { puesto: "recursos humanos|capital humano|reclut|capacitaci|nomina|talento",
      div: ["eca"], familia: "capital humano|administra", carreras: "Administración, Área Capital Humano (TSU) y Lic. en Administración" },
    { puesto: "contab|contador|auditor|ingresos|cuentas por (pagar|cobrar)|tesorer|factur|credito y cobranza|impuestos|fiscal",
      div: ["eca"], familia: "contad|contab", carreras: "Contaduría (TSU y Lic. en Contaduría)" },
    { puesto: "ventas|vendedor|marketing|mercadotec|redes sociales|community|e-commerce|publicidad|ejecutivo comercial|social media",
      div: ["eca"], familia: "mercadotec|negocios|marketing", carreras: "Negocios y Mercadotecnia (TSU en Desarrollo de Negocios, Área Mercadotecnia; Lic. en Negocios y Mercadotecnia)" }
  ];
  const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  // Fila afín al puesto (o null). Ej.: «Recepcionista» → Turismo
  const afinDePuesto = p => PUESTOS_AFINES.find(f => new RegExp(f.puesto).test(norm(p))) || null;
  // ¿El programa del estudiante (como lo escribió) pertenece a la familia de esa fila?
  const esDeSuCarrera = (fila, programa) => !!fila && !!programa && new RegExp(fila.familia).test(norm(programa));
  const api = { PUESTOS_AFINES, afinDePuesto, esDeSuCarrera };
  raiz.PUESTOS_AFINES = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
