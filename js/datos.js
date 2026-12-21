/* =========================================================
   DATOS EDITABLES DEL SITIO
   Este archivo lo actualiza el Panel de control (carpeta panel/).
   Si lo editas a mano, respeta comillas, comas y corchetes.
   ========================================================= */
const AGENDA_URL = "docs/Agenda-Estadias-ENE-ABR-2027.pdf";   // Agenda de actividades en PDF (carpeta docs/)
const FECHA_LISTA = "6 de julio de 2026";   // Fecha de actualización del listado de empresas

/* Formatos de la sección Estadías. archivo:true descarga el archivo en lugar de abrir una página. */
const FORMATOS = [
  {"t":"Carta de presentación","sub":"Paso 3 · del 11 de diciembre 2026 al 8 de enero 2027","url":"http://201.134.180.251:8080/estadiasut/"},
  {"t":"Registro de estadía","sub":"Paso 4 · del 7 al 22 de enero","url":"https://forms.gle/xUsjCrLhc23yFSWg7"},
  {"t":"Carta de liberación (Word)","sub":"Paso 9 · pídela a tu empresa antes del 31 de marzo","url":"docs/Carta-de-Liberacion-de-Estadias-Profesionales.doc","archivo":true},
  {"t":"Solicitud de Movilidad Nacional (Word)","sub":"Estadía foránea · entrégala antes del 18 de enero","url":"https://utcancun.edu.mx/wp-content/uploads/2025/08/MON-I02-F01-Solicitud-de-Movilidad-Nacional.docx"}
];

const DIVS = {
  eca: {"n":"Económico-Administrativa","c":"var(--div-eca)"},
  ing: {"n":"Ingeniería y Tecnología","c":"var(--div-ing)"},
  tur: {"n":"Turismo","c":"var(--div-tur)"},
  gas: {"n":"Gastronomía","c":"var(--div-gas)"}
};

/* Beneficios para la comunidad UT (sección Egresados). */
const BENEFICIOS = [
  {"empresa":"Ibis Cancún","tipo":"Hospedaje","detalle":"Tarifas con descuento desde el 15 %","flyer":"img/beneficios/ibis-cancun.jpg"},
  {"empresa":"City Express Junior Cancún","tipo":"Hospedaje","detalle":"Tarifa convenio desde $1,354.69 MXN","flyer":"img/beneficios/city-express-junior-1.jpg"},
  {"empresa":"City Express Junior Cancún","tipo":"Hospedaje","detalle":"Tarifa convenio desde $1,354.69 MXN","flyer":"img/beneficios/city-express-junior-2.jpg"},
  {"empresa":"City Express Cancún","tipo":"Hospedaje","detalle":"Tarifa convenio desde $1,629.36 MXN","flyer":"img/beneficios/city-express.jpg"},
  {"empresa":"Fairfield & Courtyard Cancún Airport","tipo":"Hospedaje","detalle":"Tarifas especiales con desayuno incluido","flyer":"img/beneficios/fairfield-courtyard.jpg"},
  {"empresa":"Residence Inn Cancún Hotel Zone","tipo":"Hospedaje","detalle":"Tarifa preferencial con desayuno incluido","flyer":"img/beneficios/residence-inn.jpg"},
  {"empresa":"Tiendas Assis","tipo":"Compras","detalle":"10 % de descuento + 10 % en monedero electrónico","flyer":"img/beneficios/tiendas-assis.jpg"},
  {"empresa":"Integra Rehabilitación","tipo":"Salud","detalle":"Descuentos en fisioterapia y valoración gratuita","flyer":"img/beneficios/integra-rehabilitacion.jpg"},
  {"empresa":"Mr. Pampas","tipo":"Restaurantes","detalle":"Rodizio adulto a $399","flyer":"img/beneficios/mr-pampas.jpg"}
];

/* Vacantes publicadas (sección Bolsa de trabajo y asistente Carlos Veraza).
   PLANTILLA para una vacante nueva (copia, pega y llena; los campos marcados con * son obligatorios):
   {
     id:"puesto-empresa-001",          // * identificador único, sin espacios ni acentos
     activa:true,                       // false = se oculta de la página y del asistente sin borrarla
     puesto:"Auxiliar de Mercadotecnia", empresa:"Nombre de la empresa",   // *
     flyer:"img/vacantes/archivo.jpg",  // cartel (imagen) de la vacante
     div:["eca"],                       // divisiones: eca, ing, tur, gas
     ubicacion:"Cancún, Q. Roo", modalidad:"Presencial", sueldo:"", dirigida:"", fecha:"AAAA-MM-DD",
     obligatorios:["Excel intermedio"], deseables:["Canva"],                 // requisitos que pregunta Carlos Veraza
     funciones:["Crear contenido para redes"], requisitos:[], ofrecemos:[],
     palabrasClave:["Excel","redes sociales"]                                // palabras que buscará en el CV
   }
   Si una vacante no tiene obligatorios ni deseables, Carlos Veraza solo usa el puesto y la empresa. */
const VACANTES = [
  {"flyer":"img/vacantes/grupo-sergran-auxiliar-contable-e1dip.jpg","puesto":"Auxiliar contable","empresa":"Grupo Sergran","div":["eca"],"ubicacion":"Cancún","sueldo":"Sueldo base competitivo","dirigida":"Egresados","fecha":"2026-12-21","activa":true,"id":"auxiliar-contable-e1diq","obligatorios":["Licenciatura en contabilidad","Experiencia en despacho contable","Conocimiento en facturación","Manejo en sistemas contables"],"palabrasClave":["Auxiliar contable","Contabilidad","Despacho contable","Facturación","Sistemas contables"],"requisitos":["Licenciatura en contabilidad","Experiencia en despacho contable","Conocimiento en facturación","Manejo en sistemas contables"],"ofrecemos":["Prestaciones de ley","Capacitación constante","Crecimiento profesional","Buen ambiente laboral"]},
  {"flyer":"img/vacantes/circle-k-asesor-de-expansion-9a0wv.jpg","puesto":"Asesor de Expansión","empresa":"Circle K","div":["eca"],"ubicacion":"Cancún","dirigida":"Egresados de Administración o Negocios","fecha":"2026-12-04","funciones":["Identificar y evaluar ubicaciones estratégicas","Negociar con arrendadores según los parámetros de la región","Presentar opciones viables al jefe de expansión","Cumplir el plan de crecimiento de tiendas"],"requisitos":["Licenciatura en Arquitectura, Ingeniería Civil o Administración","2 años de experiencia en el puesto","Conocimientos macroeconómicos y demográficos (INEGI)","Trabajo de campo y conocimiento de franquicias y tiendas de conveniencia","Comunicación, persuasión, adaptación al cambio, atención al detalle y apego a normas"],"id":"circle-k-asesor-de-expansion","activa":true,"obligatorios":["Licenciatura en Arquitectura, Ingeniería Civil o Administración","2 años de experiencia en el puesto","Conocimientos macroeconómicos y demográficos (INEGI)","Trabajo de campo y conocimiento de franquicias y tiendas de conveniencia"],"deseables":["Comunicación, persuasión, adaptación al cambio, atención al detalle y apego a normas"],"palabrasClave":["expansión","ubicaciones estratégicas","negociación","arrendadores","INEGI","demográficos","franquicias","tiendas de conveniencia","trabajo de campo"]},
  {"flyer":"img/vacantes/chlor-king-ingeniero-de-servicio-tecnico-98qvk.jpg","puesto":"Ingeniero de servicio Técnico","empresa":"Chlor King","div":["ing"],"ubicacion":"Cancún","dirigida":"Egresados en Mantenimiento","fecha":"2026-12-04","funciones":["Mantenimiento especializado preventivo y correctivo de equipos generadores de cloro a base de sal, sistemas de luz UV y generadores de ácido hipoclorito (se da capacitación)","Generación de reportes técnicos y escritos","Seguimiento y control de servicios","Respetar procedimientos establecidos"],"requisitos":["Técnico en mantenimiento, Ingeniería en Mantenimiento Industrial, o carrera técnica o ingeniería afín","Vivir en Cancún","Mayor de edad","De preferencia, licencia de conducir y saber manejar automóvil estándar"],"ofrecemos":["Sueldo competitivo","Capacitación continua","Estabilidad laboral y oportunidad de crecimiento","Prestaciones de ley"],"id":"chlor-king-ingeniero-de-servicio-tecnico","activa":true,"obligatorios":["Carrera técnica o ingeniería en mantenimiento o afín","Vivir en Cancún"],"deseables":["Licencia de conducir y manejo de automóvil estándar"],"palabrasClave":["mantenimiento preventivo","mantenimiento correctivo","mantenimiento industrial","reportes técnicos","servicio técnico","luz UV","generadores de cloro"]},
  {"flyer":"img/vacantes/boston-s-pizza-cocinero-975lb.jpg","puesto":"Cocinero","empresa":"Boston's Pizza","div":["eca","ing","tur","gas"],"ubicacion":"Cancún","dirigida":"Egresados y/o Estudiantes","fecha":"2026-12-04","ofrecemos":["Contratación inmediata","Prestaciones de ley","Uniformes","Capacitación","Oportunidad de crecimiento","Descuentos de colaborador"],"id":"boston-s-pizza-cocinero","activa":true,"deEntrada":true,"obligatorios":[],"deseables":[],"palabrasClave":["cocina","cocinero"]},
  {"flyer":"img/vacantes/aguakan-analista-de-capacitacion-y-desarrollo-or-95ykn.jpg","puesto":"Analista de Capacitación y Desarrollo Organizacional","empresa":"Aguakan","div":["eca"],"ubicacion":"Cancún","dirigida":"Egresados de Administración o Negocios","fecha":"2026-12-04","requisitos":["Licenciatura concluida en Psicología, Gestión del Talento Humano o afín","Manejo de vehículo estándar (indispensable)","Manejo de Excel intermedio (deseable)","Experiencia en NOM-035, clima laboral, programas integrales de salud mental enfocada al trabajo, planes de sucesión, metodología GPTW y eventos de personal","Disponibilidad de horario"],"ofrecemos":["90 días de utilidades","Fondo de ahorro","Plan de desarrollo","Vales de despensa"],"id":"aguakan-analista-de-capacitacion-y-desarrollo-organizacional","activa":true,"obligatorios":["Licenciatura concluida en Psicología, Gestión del Talento Humano o afín","Manejo de vehículo estándar","Experiencia en NOM-035, clima laboral, programas de salud mental laboral, planes de sucesión, metodología GPTW y eventos de personal","Disponibilidad de horario"],"deseables":["Manejo de Excel intermedio"],"palabrasClave":["NOM-035","clima laboral","salud mental","planes de sucesión","GPTW","eventos de personal","capacitación","desarrollo organizacional","Excel"]},
  {"flyer":"img/vacantes/aguakan-analista-de-capacitacion-94mly.jpg","puesto":"Analista de Capacitación","empresa":"Aguakan","div":["eca"],"ubicacion":"Cancún","dirigida":"Egresados de Administración o Negocios","fecha":"2026-12-04","requisitos":["Licenciatura en Administración, Pedagogía, Psicología o afín","Experiencia mínima de 1 año en actividades de capacitación y desarrollo","Conocimientos en logística de eventos y seguimiento de programas de capacitación","Manejo de camionetas de transmisión estándar (indispensable)"],"ofrecemos":["90 días de utilidades","Fondo de ahorro","Plan de desarrollo","Vales de despensa"],"id":"aguakan-analista-de-capacitacion","activa":true,"obligatorios":["Licenciatura en Administración, Pedagogía, Psicología o afín","Experiencia mínima de 1 año en actividades de capacitación y desarrollo","Conocimientos en logística de eventos y seguimiento de programas de capacitación","Manejo de camionetas de transmisión estándar"],"deseables":[],"palabrasClave":["capacitación","desarrollo","logística de eventos","programas de capacitación"]},
  {"puesto":"Técnico electromecánico y auxiliar de mantenimiento","empresa":"Vanderlande","flyer":"img/vacantes/vanderlande-tecnico-electromecanico.jpg","div":["ing"],"ubicacion":"Aeropuerto de Cancún","sueldo":"$12,000 a $13,200 brutos al mes","fecha":"2026-11-05","requisitos":["Mantenimiento preventivo y correctivo (deseable)","Disponibilidad para rolar turnos"],"ofrecemos":["Primeros 3 meses: prestaciones de ley (seguro social, 12 días de vacaciones el primer año, 15 días de aguinaldo y 25 % de prima vacacional)","Apoyo de transporte de $54 netos por día laborado","Apoyo de reubicación de $3,500 netos mensuales por 2 meses","A partir del 4.º mes: vales de despensa de $1,000 mensuales, fondo de ahorro de $300 mensuales, bono de asistencia y puntualidad del 5 % del sueldo y seguro de vida"],"id":"vanderlande-tecnico-electromecanico","activa":true,"obligatorios":["Disponibilidad para rolar turnos"],"deseables":["Mantenimiento preventivo y correctivo"],"palabrasClave":["mantenimiento preventivo","mantenimiento correctivo","electromecánico","turnos"]},
  {"puesto":"Analista de capacitación y desarrollo organizacional","empresa":"Aguakan","flyer":"img/vacantes/aguakan-analista-capacitacion.jpg","div":["eca"],"dirigida":"Egresados","fecha":"2026-11-05","requisitos":["Licenciatura concluida en Psicología, Psicopedagogía o Administración (indispensable)","Manejo de vehículo estándar (indispensable)","Manejo de Excel avanzado","Experiencia en NOM-035, clima laboral, programas de salud mental laboral, manejo de estrés laboral, planes de sucesión y metodología GPTW","Disponibilidad de horario"],"ofrecemos":["90 días de utilidades","Fondo de ahorro","Plan de desarrollo","Vales de despensa"],"id":"aguakan-analista-capacitacion","activa":true,"obligatorios":["Licenciatura concluida en Psicología, Psicopedagogía o Administración","Manejo de vehículo estándar","Manejo de Excel avanzado","Experiencia en NOM-035, clima laboral, programas de salud mental laboral, manejo de estrés laboral, planes de sucesión y metodología GPTW","Disponibilidad de horario"],"deseables":[],"palabrasClave":["Excel","NOM-035","clima laboral","capacitación","desarrollo organizacional","planes de sucesión","GPTW"]},
  {"puesto":"Técnico administrativo","empresa":"Aguakan","flyer":"img/vacantes/aguakan-tecnico-administrativo.jpg","div":["eca"],"ubicacion":"Cancún, Q. Roo","fecha":"2026-11-05","requisitos":["Bachillerato concluido","Experiencia administrativa","Manejo de paquetería Office","Licencia de conducir vigente","Manejo de motocicleta estándar y automóvil (indispensable)","Disponibilidad para trabajo en campo y oficina","Radicar en Cancún, Q. Roo"],"ofrecemos":["90 días de utilidades","Fondo de ahorro","Plan de desarrollo","Vales de despensa"],"id":"aguakan-tecnico-administrativo","activa":true,"obligatorios":["Bachillerato concluido","Experiencia administrativa","Manejo de paquetería Office","Licencia de conducir vigente","Manejo de motocicleta estándar y automóvil","Disponibilidad para trabajo en campo y oficina","Radicar en Cancún, Q. Roo"],"deseables":[],"palabrasClave":["administrativo","Office","licencia de conducir","trabajo en campo"]},
  {"puesto":"Customer Experience","empresa":"AVASA (Hertz, Dollar, Thrifty, Firefly)","flyer":"img/vacantes/avasa-customer-experience.jpg","div":["tur","eca"],"ubicacion":"Cancún","fecha":"2026-11-05","funciones":["Brindar atención personalizada a los clientes","Verificar reservaciones y documentación","Atender dudas e incidencias y dar seguimiento","Orientar al cliente durante la entrega del vehículo"],"requisitos":["Inglés intermedio-avanzado (indispensable)","Disponibilidad de horario","Actitud de servicio y trato amable con el cliente"],"ofrecemos":["Prestaciones de ley","Capacitación continua","Oportunidades de crecimiento","Excelente ambiente de trabajo"],"id":"avasa-customer-experience","activa":true,"obligatorios":["Inglés intermedio-avanzado","Disponibilidad de horario","Actitud de servicio y trato amable con el cliente"],"deseables":[],"palabrasClave":["inglés","atención personalizada","reservaciones","incidencias","servicio al cliente"]}
];

const TEL = "+529988811900";
const PEOPLE_GE = [
  {"role":"Bolsa de trabajo","name":"Lic. Javier Castillo","mail":"bolsadetrabajo@utcancun.edu.mx","ext":"1151","feature":true},
  {"role":"Convenios","name":"Lic. Rubí Quintero","mail":"rquintero@utcancun.edu.mx","ext":"1131","feature":true},
  {"role":"Gestión Empresarial","name":"Lic. Carlos Antonio Peraza Magaña","mail":"cperaza@utcancun.edu.mx","ext":"1102"},
  {"role":"Estadías","name":"Lic. Flor Abigail Pacheco Dzul","mail":"estadia@utcancun.edu.mx","ext":"1319"},
  {"role":"Estadías","name":"Lic. Remedios Sánchez May","mail":"rsanchez@utcancun.edu.mx","ext":"1141"}
];
const PEOPLE_DIV = [
  {"role":"Económico-Administrativa","name":"Lic. Karla Mónica Flores García","mail":"kflores@utcancun.edu.mx","c":"var(--div-eca)"},
  {"role":"Ingeniería y Tecnología","name":"Dra. Rocío Arceo Díaz","mail":"rarceo@utcancun.edu.mx","c":"var(--div-ing)"},
  {"role":"Turismo","name":"Mtra. Mariana Recio López","mail":"mrecio@utcancun.edu.mx","c":"var(--div-tur)"},
  {"role":"Gastronomía","name":"Mtro. Manuel Rivero Rivero","mail":"mrivero@utcancun.edu.mx","c":"var(--div-gas)"}
];

/* Calendario del periodo: fechas "AAAA-MM-DD". m:true marca una fecha clave sin número. */
const STEPS = [
  {"n":"1","t":"Pláticas de inducción","s":"2026-10-26","e":"2026-10-30","w":"26 – 30 oct 2026","d":"Acude en la fecha y horario que te asignen; el calendario se envía a tu división. Si eres de reingreso, preséntate en Gestión Empresarial."},
  {"n":"2","t":"Elige tu empresa","s":"2026-10-26","e":"2026-11-13","w":"26 oct – 13 nov 2026","d":"Elige una empresa vinculada. Si la tuya no está en la lista, este es el periodo para solicitar su vinculación.","link":["#empresas","Ver empresas vinculadas"]},
  {"n":"3","t":"Descarga tu carta de presentación","s":"2026-12-11","e":"2027-01-08","w":"11 dic 2026 – 8 ene 2027","d":"Llévala a la empresa para que Recursos Humanos o el área asignada la firme, selle y escriba el nombre del responsable. Guárdala para el paso 5.","link":["http://201.134.180.251:8080/estadiasut/","Descargar carta de presentación"]},
  {"m":true,"t":"Inicia tu estadía","s":"2027-01-07","e":"2027-01-07","w":"7 ene 2027"},
  {"n":"4","t":"Haz tu registro de estadía","s":"2027-01-07","e":"2027-01-22","w":"7 – 22 ene","d":"Captura tus datos, los de la empresa, tu asesor empresarial y la modalidad.","link":["https://forms.gle/xUsjCrLhc23yFSWg7","Hacer mi registro"]},
  {"n":"5","t":"Entrega tu carta de presentación","s":"2027-01-07","e":"2027-01-22","w":"7 – 22 ene","d":"En Gestión Empresarial, Edificio D, de 8:00 a 17:00 h. Original y copia, firmada, sellada y con el nombre del responsable."},
  {"m":true,"t":"Límite para cambio de empresa y documentos de estadía foránea","s":"2027-01-18","e":"2027-01-18","w":"18 ene 2027"},
  {"n":"6","t":"Responde las encuestas de egresados","s":"2027-03-16","e":"2027-03-19","w":"16 – 19 mar","link":["#egresados","Ir a las encuestas"],"d":"Registro y actualización de datos de egresados, y encuesta de satisfacción. Ambas obligatorias."},
  {"n":"7","t":"Entrega documentos en tu división","w":"Fecha que indique tu división","d":"Entrega los documentos que solicite tu división académica en la fecha y horario que te indiquen."},
  {"n":"8","t":"Evaluación académica","w":"Fecha que indique tu división","d":"Pide el formato a tu asesor académico, dáselo a tu asesor empresarial para que lo califique y firme, y regrésalo."},
  {"n":"9","t":"Pide tu carta de liberación","s":"2027-03-31","e":"2027-03-31","w":"A más tardar 31 mar","d":"Dirigida al Lic. Carlos Antonio Peraza Magaña. Debe incluir tu nombre completo, carrera y matrícula, periodo, área asignada y total de horas. Con fecha de la última semana de marzo en adelante.","link":["docs/Carta-de-Liberacion-de-Estadias-Profesionales.doc","Descargar formato de carta"]},
  {"m":true,"t":"Termina tu estadía","s":"2027-04-16","e":"2027-04-16","w":"16 abr 2027"},
  {"n":"10","t":"Entrega final en Gestión Empresarial","s":"2027-04-01","e":"2027-04-30","w":"Abril, según calendario","d":"Carta de liberación (original y copia) y 2 fotos tamaño infantil. Consulta tu día y hora en el Facebook de Estadía Profesional.","link":["https://www.facebook.com/EstadiaProfesionalUTCancun/","Ver Facebook de Estadía Profesional"]}
];

/* Actividades del checklist de estadía. */
const CHECK = [
  "Asistí a la plática de inducción",
  "Elegí empresa vinculada",
  "Descargué la carta de presentación",
  "Registro de estadía capturado",
  "Carta de presentación entregada (original y copia)",
  "Encuestas de egresados respondidas",
  "Documentos entregados en mi división",
  "Evaluación académica realizada",
  "Carta de liberación revisada",
  "2 fotos tamaño infantil listas",
  "Entrega final en Gestión Empresarial"
];

/* ================= EGRESADOS =================
   Encuestas: t = título, sub = texto de apoyo, url = enlace.
   Cápsulas: red = "facebook" o "youtube"; enlace = link del video; miniatura = imagen
   (obligatoria en Facebook; YouTube la toma sola); nombre, cargo y frase son opcionales. */
const ENCUESTAS_DATOS = [
  {"t":"Actualización de datos de egresados – UT Cancún","sub":"Para personas egresadas","url":"https://forms.gle/7Sa2TKtyy3gpVgkr6","oculta":true},
  {"t":"Registro y Actualización de Datos de Egresados, periodo de Estadías","sub":"Durante tu estadía · paso 6 de la agenda","url":"https://forms.gle/pgK5xtEfJaidjPsm9"}
];
const ENCUESTAS_SATISF = [
  {"t":"Encuesta de Satisfacción de Egresados (as) TSU","sub":"Técnico Superior Universitario","url":"https://forms.gle/La4PdiL513ppKamW6"},
  {"t":"Encuesta de Satisfacción de Egresados (as) de Licenciaturas e Ingenierías","sub":"Licenciatura e Ingeniería","url":"https://forms.gle/SF4J5nZgkQf1qAfu5"},
  {"t":"Encuesta de Satisfacción del Servicio de Seguimiento de Egresados y Apoyo de Bolsa de Trabajo","sub":"Sobre la atención que recibiste","url":"https://forms.gle/qEKBZoATUJfVW9XT9"}
];
const CAPSULAS = [
  {"red":"facebook","enlace":"https://www.facebook.com/share/v/1CMJvxuGYy/","miniatura":"img/videos/fb-egresado-1.jpg","nombre":"Ariel Valtierra","cargo":"Director Técnico en la Secretaría de Turismo de Quintana Roo","frase":"“Para mí, la UT son los cimientos de lo que ha sido mi vida profesional”"},
  {"red":"facebook","enlace":"https://www.facebook.com/share/v/1DTuKuk3UY/","miniatura":"img/videos/fb-egresado-2.jpg","nombre":"Mar Ríos","cargo":"Chef Ejecutiva del Centro Comunitario Integral para las Juventudes","frase":"Nunca dejen de luchar por sus sueños: el consejo de nuestra egresada"},
  {"red":"facebook","enlace":"https://www.facebook.com/share/v/1Jnktr1sG4/","miniatura":"img/videos/fb-egresado-3.jpg","nombre":"Isaac Rodríguez Flores","cargo":"Coordinador de Vinculación Interinstitucional y con Organizaciones no Gubernamentales para la CDHEQROO","frase":"De la UT Cancún al servicio de la comunidad"},
  {"red":"youtube","enlace":"https://www.youtube.com/watch?v=4UP5FJj1fxQ","frase":"¡Conoce a Edgar Ulises Hernández Cruz, egresado de la Licenciatura en Gestión y Desarrollo Turístico"},
  {"red":"youtube","enlace":"https://www.youtube.com/watch?v=J4GRjCkdXO8","frase":"¡Conoce a Rocío Arceo, egresada de la generación 97-99 del TSU en informática!"},
  {"red":"youtube","enlace":"https://www.youtube.com/watch?v=BqtEBbTAdPw","frase":"¡Conoce a Nayeli Vargas, egresada de la Licenciatura en Gestión y desarrollo turístico!"}
];
const PLAYLIST_URL = "https://www.youtube.com/playlist?list=PLQZ0N-XiuCKG64-ivedSlefxiGqpRBtNX";   // Botón «Ver todos los egresados»
