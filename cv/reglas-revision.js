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
  // Programas oficiales (fuente: utcancun.edu.mx › T.S.U. y Licenciatura › Modalidad escolarizada y mixta).
  // nivel = el grado del programa; el estudiante también puede elegir «TSU».
  carreras: [
    { nombre: "Licenciatura en Negocios y Mercadotecnia", nivel: "Licenciatura" },
    { nombre: "Licenciatura en Contaduría", nivel: "Licenciatura" },
    { nombre: "Licenciatura en Administración", nivel: "Licenciatura" },
    { nombre: "Licenciatura en Gestión del Bienestar", nivel: "Licenciatura" },
    { nombre: "Licenciatura en Gestión y Desarrollo Turístico", nivel: "Licenciatura" },
    { nombre: "Licenciatura en Gastronomía", nivel: "Licenciatura" },
    { nombre: "Ingeniería en Mantenimiento Industrial, Área Instalaciones", nivel: "Ingeniería" },
    { nombre: "Ingeniería en Tecnología de la Información e Innovación Digital, Área Desarrollo de Software Multiplataforma", nivel: "Ingeniería" },
    { nombre: "Ingeniería en Tecnología de la Información e Innovación Digital, Área Infraestructura de Redes Digitales", nivel: "Ingeniería" }
  ],
  // Nombres de TSU (fuente: Guía de inscripción a Licenciaturas e Ingenierías BIS ene-abr 2026, utcancun.edu.mx).
  // TSU en Contaduría: confirmado por Bolsa de Trabajo (22-12-2026). [COMPLETAR] Falta el TSU de Tecnologías de la Información con su nombre oficial.
  tsu: [
    "Técnico Superior Universitario en Desarrollo de Negocios, Área Mercadotecnia",
    "Técnico Superior Universitario en Administración, Área Capital Humano",
    "Técnico Superior Universitario en Contaduría",
    "Técnico Superior Universitario en Turismo, Área Hotelería",
    "Técnico Superior Universitario en Turismo, Área Desarrollo de Productos Alternativos",
    "Técnico Superior Universitario en Gastronomía",
    "Técnico Superior Universitario en Mantenimiento, Área Instalaciones",
    "Técnico Superior Universitario en Mantenimiento, Área Naval",
    "Técnico Superior Universitario en Terapia Física, Área Turismo de Salud y Bienestar"
  ],
  niveles: ["TSU", "Licenciatura", "Ingeniería"],
  situaciones: ["Estudiante", "En estadía", "Egresado(a) reciente", "Con experiencia laboral"],
  // Herramientas por categoría. El orden de las categorías se ajusta a la carrera (ver herramientasPorCarrera).
  herramientas: {
    "Ofimática": ["Excel", "Word", "PowerPoint", "Google Workspace", "Microsoft Teams"],
    "Inteligencia artificial": ["ChatGPT", "Microsoft Copilot", "Gemini", "Claude", "Canva IA", "Meta AI", "Perplexity"],
    "Diseño y contenido": ["Canva", "Photoshop", "Illustrator", "CapCut", "Figma"],
    "Marketing digital": ["Meta Business Suite", "Google Analytics", "Google Ads", "Mailchimp", "TikTok"],
    "Gestión y datos": ["Power BI", "SAP", "HubSpot", "Salesforce"],
    "Turismo y hotelería": ["Opera PMS", "Amadeus", "Sabre", "Booking Extranet"],
    "Mantenimiento e industria": ["AutoCAD", "SolidWorks", "PLC", "Neumática e hidráulica", "Instalaciones eléctricas", "SAP PM"],
    "Contabilidad y finanzas": ["CONTPAQi", "Aspel", "Facturación electrónica (CFDI)"],
    "Gastronomía": ["Costeo de recetas", "Control de inventarios", "Software de punto de venta"],
    "Tecnología": ["HTML y CSS", "JavaScript", "Python", "SQL", "Git y GitHub", "WordPress"]
  },
  iconosHerramientas: { "Ofimática": "📊", "Inteligencia artificial": "🤖", "Diseño y contenido": "🎨", "Marketing digital": "📣", "Gestión y datos": "📈", "Turismo y hotelería": "🏨", "Tecnología": "💻", "Mantenimiento e industria": "🔧", "Contabilidad y finanzas": "🧮", "Gastronomía": "🍳", "Otras": "🧰" },
  // Categorías que se muestran primero según la carrera (las demás quedan debajo).
  // Categorías que se muestran primero: se elige la primera regla cuya palabra aparezca en el nombre del programa
  herramientasPorCarrera: [
    ["turis", ["Turismo y hotelería", "Ofimática", "Inteligencia artificial", "Marketing digital"]],
    ["tecnologia de la informacion", ["Tecnología", "Inteligencia artificial", "Ofimática", "Gestión y datos"]],
    ["mantenimiento", ["Mantenimiento e industria", "Ofimática", "Inteligencia artificial"]],
    ["contad", ["Contabilidad y finanzas", "Ofimática", "Inteligencia artificial", "Gestión y datos"]],
    ["gastronom", ["Gastronomía", "Ofimática", "Inteligencia artificial", "Diseño y contenido"]],
    ["negocios", ["Marketing digital", "Diseño y contenido", "Inteligencia artificial", "Ofimática", "Gestión y datos"]],
    ["administr", ["Ofimática", "Gestión y datos", "Inteligencia artificial", "Contabilidad y finanzas"]],
    ["bienestar", ["Ofimática", "Inteligencia artificial", "Diseño y contenido"]]
  ],

  // Para qué usa la IA (se muestra en el CV entre paréntesis)
  usosIA: ["Redactar borradores", "Investigar y resumir información", "Crear imágenes o diseños", "Analizar datos", "Preparar presentaciones", "Programar", "Traducir textos"],
  nivelesIdioma: ["A1", "A2", "B1", "B2", "C1", "C2", "Nativo"],
  // Habilidades blandas: lo que más piden hoy las empresas. Cada una con un ejemplo «con evidencia».
  blandas: {
    "Comunicación": "En el proyecto integrador presenté nuestra propuesta ante 3 docentes y 40 compañeros, y fue aprobada para la feria.",
    "Trabajo en equipo": "En la feria de emprendimiento coordiné la logística con 4 compañeros y terminamos el montaje a tiempo.",
    "Liderazgo": "En la semana cultural dirigí a 5 compañeros para organizar un evento al que asistieron 150 personas.",
    "Resolución de problemas": "En mi estadía en recepción resolví quejas de huéspedes en menos de 10 minutos, sin escalarlas a gerencia.",
    "Servicio al cliente": "En temporada alta atendí a 30 clientes al día en la tienda y varios regresaron a comprar.",
    "Organización y manejo del tiempo": "Durante el cuatrimestre combiné clases y un trabajo de medio tiempo, y entregué todos mis proyectos a tiempo.",
    "Adaptabilidad": "En mi estadía en el hotel cubrí 3 áreas distintas según la necesidad del día y cumplí con las tareas de cada una.",
    "Negociación": "Para la feria escolar negocié con 2 proveedores y conseguí un descuento del 10 %.",
    "Pensamiento crítico": "En el negocio familiar analicé las ventas del mes, propuse cambiar el horario de promociones y aumentaron las ventas de la tarde.",
    "Creatividad": "En el negocio familiar diseñé una campaña en Instagram que duplicó los seguidores en 2 meses.",
    "Iniciativa": "En mi estadía propuse un formato digital de inventario que se adoptó en toda el área.",
    "Tolerancia a la presión": "En temporada alta atendí el mostrador con más de 200 visitantes al día y cumplí con todas las entregas."
  },
  // Los mismos ejemplos, pensados para quien ya tiene experiencia laboral
  blandasPro: {
    "Comunicación": "En mi puesto de coordinación presenté el informe trimestral a la dirección y aprobaron 2 de mis 3 propuestas.",
    "Trabajo en equipo": "En el cierre de mes coordiné la información de 3 departamentos y entregamos los reportes 2 días antes de la fecha límite.",
    "Liderazgo": "En recepción dirigí a un equipo de 6 personas y en un semestre bajamos las quejas un 25 %.",
    "Resolución de problemas": "En el área de facturación detecté un error en el proceso, propuse una lista de verificación y los rechazos bajaron a cero.",
    "Servicio al cliente": "En temporada alta atendí a 40 huéspedes al día en recepción y mantuve una calificación de 4.8 en las encuestas.",
    "Organización y manejo del tiempo": "En mi trabajo actual organicé el calendario de capacitación de 120 colaboradores y cumplimos el 100 % del programa anual.",
    "Adaptabilidad": "Cuando la empresa cambió de sistema, aprendí la nueva plataforma en 2 semanas, capacité a 3 compañeros y la operación siguió sin retrasos.",
    "Negociación": "En el área de compras negocié con 4 proveedores y conseguí un ahorro del 12 % en el presupuesto anual de insumos.",
    "Pensamiento crítico": "En Recursos Humanos analicé los indicadores de rotación, identifiqué la causa principal y propuse cambios que la redujeron un 15 %.",
    "Creatividad": "En mi empleo anterior diseñé una campaña interna de reconocimiento que duplicó la participación del personal en los eventos.",
    "Iniciativa": "En el área administrativa propuse digitalizar los expedientes y lo implementé en 3 meses sin costo adicional.",
    "Tolerancia a la presión": "Durante la auditoría anual coordiné la entrega de 300 documentos en 48 horas y no hubo observaciones."
  },

  // Ejemplos de habilidades blandas según la carrera (para estudiantes y recién egresados).
  // Se elige la primera regla cuya palabra aparezca en el nombre del programa; si ninguna aplica, se usa «blandas».
  // Ejemplos de actividades según el área del puesto (o de la carrera, si el puesto no lo dice). Salen de los 150 flyers de 2026.
  // Se elige la primera área cuya expresión aparezca en el puesto; todas las «buenas» pasan la revisión del propio Carlos.
  actividadesPorArea: [
    { rx: "recepci|concierge|front|huesped|ama de llaves|camarist|botones|guest|hoteler|turism|reservaci|grupos y bodas|animaci|entretenim", malo: "Atención a huéspedes.", buenas: ["Atendí a 40 huéspedes al día en el check-in y check-out con Opera PMS", "Resolví las quejas de los huéspedes en recepción y las calificaciones del turno subieron en las encuestas", "Registré 25 reservaciones al día por teléfono y correo sin errores de tarifa", "Coordiné con ama de llaves la entrega de 60 habitaciones al día antes de las 15:00", "Recomendé tours y restaurantes a 30 huéspedes por semana desde el módulo de concierge", "Supervisé la limpieza de 18 habitaciones por turno con la lista de revisión del hotel"] },
    { rx: "cocin|chef|pasteler|panader|steward|alimentos y bebidas|mesero|bartender|barista|hostess|restaurant|gastronom|sushi|parrill", malo: "Ayudante de cocina.", buenas: ["Preparé la mise en place para 150 cubiertos por turno en el restaurante del hotel", "Elaboré 80 piezas de pan dulce al día siguiendo las recetas estándar", "Controlé las temperaturas de las cámaras de refrigeración 2 veces por turno", "Atendí 12 mesas por turno y vendí el postre del día a la mitad de los comensales", "Costeé 15 recetas del menú en Excel y el chef ajustó los precios con esos datos", "Llevé el inventario semanal de abarrotes y bajó la merma del almacén de cocina"] },
    { rx: "contab|contad|auditor|ingresos|cuentas por|tesorer|factur|nomin|fiscal|impuesto|finanz|administra|compras|asistente", malo: "Apoyo en contabilidad.", buenas: ["Emití 200 facturas electrónicas al mes en CONTPAQi sin cancelaciones por error", "Concilié las 3 cuentas bancarias de la empresa cada semana en Excel", "Capturé las pólizas de egresos del mes y las entregué antes del cierre contable", "Calculé la nómina quincenal de 45 colaboradores con el sistema de la empresa", "Registré las compras de 20 proveedores y di seguimiento a sus pagos", "Archivé y digitalicé 500 expedientes de clientes en Google Drive"] },
    { rx: "recursos humanos|capital humano|reclut|capacitaci|nomina|talento|personal", malo: "Encargado de reclutamiento.", buenas: ["Publiqué 15 vacantes en bolsas de trabajo y filtré 120 currículums en un mes", "Agendé y apliqué 40 entrevistas iniciales para puestos operativos", "Organicé 6 cursos de inducción para 80 colaboradores de nuevo ingreso", "Integré los expedientes de 50 colaboradores y quedaron completos para la auditoría", "Apliqué la encuesta de clima laboral a 120 colaboradores y presenté los resultados en Excel", "Di seguimiento a las altas y bajas del IMSS de 30 colaboradores al mes"] },
    { rx: "naval|marin|embarcaci|lancha|yate|motor fuera de borda", malo: "Mantenimiento de lanchas.", buenas: ["Realicé el servicio preventivo de 6 motores fuera de borda por semana en el taller de la marina", "Cambié impulsores y filtros de combustible a 12 embarcaciones antes de la temporada alta", "Revisé el sistema eléctrico de 4 lanchas al día antes de cada salida", "Lijé y pinté el casco de 3 embarcaciones durante la varada", "Llevé la bitácora de horas de uso de 10 motores marinos", "Reparé el sistema de achique de una lancha de 30 pies"] },
    { rx: "sistemas|soporte|redes|software|program|desarroll|tecnolog|informatica|datos|web|it\\b", malo: "Soporte técnico.", buenas: ["Resolví 15 tickets de soporte al día para 80 usuarios de la oficina", "Configuré 25 equipos de cómputo nuevos con Windows y Office", "Instalé la red de 3 oficinas con 40 nodos y quedó funcionando sin caídas", "Desarrollé una página web en WordPress para un negocio local que recibe 200 visitas al mes", "Automaticé un reporte semanal en Excel con macros y bajó de 2 horas a 10 minutos", "Respaldé la información de 30 equipos cada semana en la nube"] },
    { rx: "manten|tecnico|electric|electromec|mecatron|refrigeraci|aire acondicionado|plomer|alberca|instalaci|industrial|ingenier|soporte operativo", malo: "Mantenimiento en general.", buenas: ["Realicé el mantenimiento preventivo de 12 minisplits cada mes", "Reparé fallas eléctricas en 30 habitaciones del hotel", "Revisé el cloro y el pH de 3 albercas 2 veces al día", "Atendí 8 órdenes de trabajo al día con el sistema de mantenimiento del hotel", "Instalé el cableado de 2 tableros de distribución en baja tensión", "Cambié 40 luminarias por LED y bajó el consumo de energía del área"] },
    { rx: "marketing|mercadotec|redes sociales|community|contenido|dise\u00f1|publicidad|comunicaci|social media|e-commerce", malo: "Encargado de redes sociales.", buenas: ["Gestioné 2 cuentas de Instagram con un calendario mensual en Canva", "Diseñé 20 publicaciones al mes y los seguidores crecieron 15 % en 3 meses", "Edité 8 videos cortos al mes en CapCut para TikTok e Instagram", "Medí los resultados de las campañas con Meta Business Suite y presenté un reporte mensual", "Redacté los textos de 4 correos de promoción al mes en Mailchimp", "Tomé y edité las fotos de 60 productos para la tienda en línea"] },
    { rx: "ventas|vendedor|ejecutiv|asesor|cajer|call center|telefon|teleselling|atencion a cliente|atencion al cliente|postventa|comercial", malo: "Ventas.", buenas: ["Atendí a 30 clientes al día en tienda y cerré 5 ventas diarias en promedio", "Cumplí la meta mensual de ventas durante 6 meses seguidos", "Hice el corte de caja diario sin faltantes durante todo el periodo", "Di seguimiento por WhatsApp a 40 prospectos al mes y 10 se volvieron clientes", "Atendí 50 llamadas al día de clientes y resolví sus dudas en la primera llamada", "Registré las ventas del día en el sistema de punto de venta"] },
    { rx: "docen|profesor|maestr|instructor|tutor|capacitador|asesor academico", malo: "Profesor.", buenas: ["Impartí 3 materias de contabilidad a 2 grupos de 30 alumnos por cuatrimestre", "Diseñé las planeaciones y los exámenes de 4 materias con base en el programa oficial", "Asesoré a 12 alumnos en sus proyectos de estadía y todos terminaron a tiempo", "Preparé 15 prácticas de taller con material de la universidad", "Llevé el registro de calificaciones de 60 alumnos en la plataforma escolar", "Organicé una feria de proyectos con 20 equipos de alumnos"] },
    { rx: "almac|logistic|bodega|inventari|repart|chofer|diligenc|distribuci|embarques|compras", malo: "Almacenista.", buenas: ["Recibí y acomodé la mercancía de 15 proveedores por semana en el almacén", "Llevé el inventario mensual de 300 productos sin diferencias contra el sistema", "Surtí 40 pedidos al día para las tiendas de la zona", "Entregué paquetería y documentos en 10 puntos de la ciudad cada día", "Registré entradas y salidas del almacén en Excel", "Organicé el almacén por familias de productos y se surtía más rápido"] },
    { rx: "spa|terapeut|masaj|cosmet|estetic|bienestar|fisioterap|terapia", malo: "Terapeuta de spa.", buenas: ["Realicé 6 masajes relajantes al día a huéspedes del spa del hotel", "Apliqué faciales con la línea de productos de la marca a 20 clientas por semana", "Vendí productos de la línea del spa a la cuarta parte de mis clientes", "Preparé las cabinas y el material antes de cada servicio según el protocolo de higiene", "Di sesiones de rehabilitación a 8 pacientes al día con el plan del fisioterapeuta", "Registré la historia clínica de 30 pacientes en el sistema de la clínica"] }
  ],
  // Ejemplos de perfil profesional y de proyecto escolar según la carrera (22-12-2026). Inventados: no copian a ningún egresado.
  // Se elige la primera regla cuya expresión aparezca en el programa; todos pasan la revisión del propio Carlos.
  ejemplosPorCarrera: [
    ["turis|hoteler", {"perfil": "Estudiante de TSU en Turismo, Área Hotelería en la UT Cancún, con manejo de Opera PMS, Excel e inglés intermedio. Destaco en servicio al cliente y adaptabilidad. En mi estadía atendí a 40 huéspedes al día en recepción.", "proyecto": {"nombre": "Ruta gastronómica por el centro de Cancún", "desc": "Diseño de un recorrido turístico para visitantes nacionales.", "logro": "Diseñé el itinerario y los costos del recorrido, y lo presentamos ante 3 agencias de viajes."}}],
    ["gastronom", {"perfil": "Estudiante de TSU en Gastronomía en la UT Cancún, con manejo de costeo de recetas, control de inventarios y normas de higiene. Destaco en organización y tolerancia a la presión. En mi estadía preparé la mise en place para 150 cubiertos por turno.", "proyecto": {"nombre": "Menú de temporada con productos regionales", "desc": "Propuesta de menú de 5 tiempos con ingredientes de la península.", "logro": "Costeé las 5 recetas y vendimos 60 cubiertos en la muestra gastronómica de la UT."}}],
    ["naval", {"perfil": "Estudiante de TSU en Mantenimiento, Área Naval en la UT Cancún, con experiencia en motores fuera de borda y sistemas eléctricos de embarcaciones. Destaco en resolución de problemas e iniciativa. En mi estadía realicé el servicio preventivo de 6 motores por semana.", "proyecto": {"nombre": "Sistema de achique automático", "desc": "Propuesta para vaciar el agua de una lancha sin ayuda del operador.", "logro": "Armé el circuito con un sensor de nivel y la bomba funcionó en las 3 pruebas del taller."}}],
    ["manten", {"perfil": "Estudiante de TSU en Mantenimiento, Área Instalaciones en la UT Cancún, con manejo de AutoCAD, instalaciones eléctricas y aire acondicionado. Destaco en resolución de problemas y organización. En mi estadía realicé el mantenimiento preventivo de 12 minisplits al mes.", "proyecto": {"nombre": "Ahorro de energía en el taller de la UT", "desc": "Propuesta para cambiar la iluminación del taller por luminarias LED.", "logro": "Calculé el consumo de 40 luminarias y la propuesta bajaba el gasto de luz del taller en 30 %."}}],
    ["tecnolog|informacion|software|redes|sistemas|informatica", {"perfil": "Estudiante de Tecnologías de la Información en la UT Cancún, con manejo de redes, Python y SQL. Destaco en resolución de problemas y adaptabilidad. En mi estadía configuré 25 equipos de cómputo y la red de una oficina.", "proyecto": {"nombre": "Sistema de inventario para una cafetería", "desc": "Aplicación web para registrar entradas y salidas de productos.", "logro": "Programé el sistema en Python con una base de datos SQL y la cafetería lo usa para 120 productos."}}],
    ["contad|contab", {"perfil": "Estudiante de Contaduría en la UT Cancún, con manejo de CONTPAQi, Excel y facturación electrónica. Destaco en organización y pensamiento crítico. En mi estadía emití 200 facturas al mes y concilié 3 cuentas bancarias.", "proyecto": {"nombre": "Contabilidad de un negocio familiar", "desc": "Registro contable de 6 meses de una tienda de abarrotes.", "logro": "Ordené los ingresos y gastos en Excel y encontré 2 gastos que la dueña redujo a la mitad."}}],
    ["capital humano|administra", {"perfil": "Estudiante de TSU en Administración, Área Capital Humano en la UT Cancún, con manejo de Excel, Word y bolsas de trabajo en línea. Destaco en comunicación y organización. En mi estadía filtré 120 currículums y agendé 40 entrevistas.", "proyecto": {"nombre": "Programa de inducción para personal nuevo", "desc": "Propuesta de inducción para una empresa de servicios.", "logro": "Diseñé la guía de bienvenida de 10 páginas y la empresa la usó con 15 colaboradores nuevos."}}],
    ["mercadotec|negocios|marketing", {"perfil": "Estudiante de TSU en Desarrollo de Negocios, Área Mercadotecnia en la UT Cancún, con manejo de Canva, Meta Business Suite y ChatGPT. Destaco en creatividad y comunicación. Gestioné 2 cuentas de Instagram y los seguidores crecieron 15 % en 3 meses.", "proyecto": {"nombre": "Campaña en redes para un negocio local", "desc": "Estrategia en redes sociales para una cafetería de Cancún.", "logro": "Diseñé 20 publicaciones en Canva y las visitas al perfil de la cafetería subieron 40 % en un mes."}}],
    ["terapia|bienestar", {"perfil": "Estudiante de TSU en Terapia Física, Área Turismo de Salud y Bienestar en la UT Cancún, con formación en masaje terapéutico y rehabilitación. Destaco en servicio al cliente y comunicación. En mi estadía atendí a 8 pacientes al día en una clínica.", "proyecto": {"nombre": "Jornada de salud postural en la UT", "desc": "Taller de pausas activas para el personal administrativo.", "logro": "Impartí el taller a 30 colaboradores y 25 dijeron en la encuesta que aplicarían los ejercicios."}}]
  ],
  blandasPorCarrera: [
    ["turis", {
      "Comunicación": "En mi estadía en recepción expliqué el plan todo incluido a 30 huéspedes al día y las dudas en el lobby bajaron a la mitad.",
      "Trabajo en equipo": "En la feria de turismo de la UT organicé el stand junto con 4 compañeros y logramos atender a 200 visitantes en 2 días.",
      "Liderazgo": "En la práctica de campo a Chichén Itzá dirigí a un grupo de 12 compañeros y cumplimos el itinerario sin retrasos.",
      "Resolución de problemas": "En mi estadía un huésped llegó sin reservación registrada; encontré el error en el correo de confirmación, le asigné otra habitación en 10 minutos y dejó una reseña de 5 estrellas.",
      "Servicio al cliente": "En temporada alta atendí a 40 huéspedes al día en el módulo de concierge y mantuvimos 4.8 de calificación en las encuestas.",
      "Organización y manejo del tiempo": "Durante el cuatrimestre combiné clases con mi estadía en reservaciones y entregué a tiempo los 5 proyectos de las materias.",
      "Adaptabilidad": "En mi estadía en el hotel cubrí recepción, concierge y reservaciones según la ocupación y aprendí las 3 áreas en un mes.",
      "Negociación": "Para el viaje de prácticas negocié con 2 agencias de transporte y conseguimos un 15 % de descuento para el grupo.",
      "Pensamiento crítico": "En el proyecto integrador analicé 100 reseñas de un hotel, encontré las 3 quejas más repetidas y propuse mejoras que el profesor eligió para presentarlas.",
      "Creatividad": "En la materia de productos turísticos diseñé un recorrido gastronómico por el centro de Cancún que obtuvo la calificación más alta del grupo.",
      "Iniciativa": "En mi estadía propuse una lista de restaurantes recomendados en inglés para el lobby y el área la sigue usando.",
      "Tolerancia a la presión": "En el check-in de un grupo de 80 personas registré a todos en menos de 2 horas y sin errores en las habitaciones."
    }],
    ["gastronom", {
      "Comunicación": "En la práctica de cocina expliqué la receta de la salsa base a 5 compañeros nuevos y todos lograron prepararla bien en el primer intento.",
      "Trabajo en equipo": "En el banquete de graduación de la UT trabajé en la línea de cocina con 6 compañeros y servimos 150 platos a tiempo.",
      "Liderazgo": "En la práctica de cocina internacional dirigí la partida de entradas con 3 compañeros y sacamos 40 platos sin devoluciones.",
      "Resolución de problemas": "En un evento faltó un ingrediente del postre; resolví el problema con un sustituto del almacén y se sirvieron los 60 postres a tiempo.",
      "Servicio al cliente": "En el restaurante escuela atendí a 25 comensales por turno y quedaron satisfechos en todas las encuestas de la semana.",
      "Organización y manejo del tiempo": "Para el examen práctico organicé mi mise en place con una lista por tiempos y terminé los 3 platillos 10 minutos antes del límite.",
      "Adaptabilidad": "En mi estadía me cambiaron de la cocina fría a pastelería por falta de personal; aprendí las recetas nuevas y en una semana logré sacar sola la producción del día.",
      "Negociación": "Para la feria gastronómica negocié con 2 proveedores de la central de abasto y bajamos un 10 % el costo de los insumos.",
      "Pensamiento crítico": "En la materia de costos analicé las recetas estándar del menú, detecté 2 platillos con pérdida y los ajustes de porción que propuse los aprobó el profesor.",
      "Creatividad": "En el concurso de cocina regional creé un postre con ingredientes mayas que obtuvo el segundo lugar.",
      "Iniciativa": "En mi estadía propuse etiquetar los insumos con fecha de caducidad y la merma del almacén bajó en el mes.",
      "Tolerancia a la presión": "En hora pico de mi estadía saqué 30 comandas en una hora desde la plancha sin errores en los pedidos."
    }],
    ["naval", {
      "Comunicación": "En mi estadía en la marina redacté los reportes de servicio de 6 motores fuera de borda y el jefe de taller los aprobó sin correcciones.",
      "Trabajo en equipo": "En la práctica de varada me encargué de lijar y pintar la mitad del casco de una embarcación de 30 pies junto con 4 compañeros y la entregamos en un día.",
      "Liderazgo": "En el proyecto integrador coordiné a 3 compañeros para reparar el sistema de achique de una lancha y lo entregamos funcionando en la fecha acordada.",
      "Resolución de problemas": "En mi estadía un motor marino perdía potencia; revisé el sistema de combustible, encontré un filtro tapado, lo cambié y la lancha salió a tiempo a su recorrido.",
      "Servicio al cliente": "En mi estadía atendí a 5 dueños de embarcaciones por semana, les expliqué el servicio que necesitaba su motor y todos aceptaron el presupuesto.",
      "Organización y manejo del tiempo": "En mi estadía organicé el calendario de mantenimiento preventivo de 12 embarcaciones y ninguna salió tarde por falta de servicio.",
      "Adaptabilidad": "En mi estadía cubrí el taller de motores y el área de electricidad marina según la necesidad del día y cumplí con los servicios de las 2 áreas.",
      "Negociación": "En mi estadía comparé precios de refacciones con 3 proveedores y conseguí un 10 % de descuento en impulsores para el taller.",
      "Pensamiento crítico": "En mi estadía analicé 50 reportes de fallas de motores marinos, encontré las 3 más repetidas y propuse un cambio en el servicio que las redujo un 20 %.",
      "Creatividad": "En el taller de la UT diseñé un soporte con material de desecho para sostener motores fuera de borda; lo usan 20 compañeros en las prácticas desde entonces.",
      "Iniciativa": "En mi estadía hice por mi cuenta una lista de revisión antes de cada salida y el jefe de taller la adoptó para las 12 embarcaciones.",
      "Tolerancia a la presión": "En temporada alta reparé el sistema de enfriamiento de una lancha 2 horas antes de un tour con 20 turistas y salió a tiempo."
    }],
    ["mantenimiento", {
      "Comunicación": "En mi estadía redacté los reportes de servicio de 15 equipos de aire acondicionado y el supervisor los aprobó sin correcciones.",
      "Trabajo en equipo": "En la práctica de instalaciones eléctricas armé el cableado de un tablero junto con 4 compañeros y el profesor lo aprobó a la primera.",
      "Liderazgo": "En el proyecto integrador coordiné a 3 compañeros para el mantenimiento de un motor trifásico y lo entregamos funcionando en la fecha acordada.",
      "Resolución de problemas": "En mi estadía una bomba de la alberca se detenía; revisé el arrancador, encontré una pieza dañada, la cambié y quedó funcionando el mismo día.",
      "Servicio al cliente": "En mi estadía atendí 8 reportes de mantenimiento al día de las habitaciones y cerré todos dentro del tiempo que pedía el hotel.",
      "Organización y manejo del tiempo": "En mi estadía organicé el calendario de mantenimiento preventivo de 20 equipos y no se atrasó ninguno en el cuatrimestre.",
      "Adaptabilidad": "En mi estadía cubrí refrigeración, instalaciones hidráulicas y electricidad según la necesidad del día y aprendí a usar 3 equipos de medición nuevos en un mes.",
      "Negociación": "Para el proyecto integrador coticé con 3 proveedores de material eléctrico y conseguí un 12 % de descuento.",
      "Pensamiento crítico": "En la práctica de eficiencia energética comparé el consumo de 2 áreas, detecté un equipo que trabajaba de más y propuse un horario que bajó el consumo.",
      "Creatividad": "En el taller de la UT diseñé un soporte para alinear motores con material reciclado y el profesor lo adoptó para la práctica de 30 alumnos.",
      "Iniciativa": "En mi estadía propuse una bitácora digital de fallas y el área la adoptó para dar seguimiento a los equipos.",
      "Tolerancia a la presión": "Durante una falla eléctrica en temporada alta ayudé a restablecer el servicio en 2 horas y logramos evitar el cierre de los restaurantes del hotel."
    }],
    ["tecnologia de la informacion", {
      "Comunicación": "En mi estadía expliqué por chat las soluciones a 20 usuarios al día y redacté una guía que el equipo adoptó para responder más rápido.",
      "Trabajo en equipo": "En el proyecto integrador desarrollé una app junto con 4 compañeros usando Git y entregamos las 3 versiones a tiempo.",
      "Liderazgo": "En el hackathon de la UT coordiné a 4 compañeros, repartí las tareas por día y ganamos el tercer lugar.",
      "Resolución de problemas": "En mi estadía la red de un área se caía cada día; revisé el switch, encontré un bucle en el cableado y la conexión quedó estable.",
      "Servicio al cliente": "En la mesa de ayuda de mi estadía atendí 15 tickets al día y cerré el 90 % en menos de 24 horas.",
      "Organización y manejo del tiempo": "En el proyecto final organicé las tareas en un tablero Kanban y entregamos el sistema una semana antes.",
      "Adaptabilidad": "En mi estadía el proyecto cambió de PHP a Python; aprendí el nuevo lenguaje y en 2 semanas logré entregar mis módulos a tiempo.",
      "Negociación": "En el proyecto integrador acordé con el cliente escolar priorizar 3 funciones clave y entregamos a tiempo sin recortar la calidad.",
      "Pensamiento crítico": "En mi estadía analicé los registros de errores del sistema, encontré la consulta más lenta y la optimicé; el tiempo de carga se redujo a la mitad.",
      "Creatividad": "En la materia de desarrollo web diseñé una página para un negocio familiar que aumentó sus pedidos por WhatsApp.",
      "Iniciativa": "En mi estadía propuse e implementé un script para el respaldo diario de la base de datos y el área ahorró una hora de trabajo al día.",
      "Tolerancia a la presión": "El día de la entrega, bajo presión y con el reloj encima, falló el servidor de pruebas; lo restablecí en 1 hora y presentamos a tiempo."
    }],
    ["contad", {
      "Comunicación": "En mi estadía expliqué a 3 proveedores cómo emitir correctamente sus facturas y los rechazos de CFDI bajaron ese mes.",
      "Trabajo en equipo": "En el cierre de mes de mi estadía concilié 4 cuentas bancarias con 2 compañeros y entregamos los reportes un día antes.",
      "Liderazgo": "En la práctica de auditoría coordiné a 3 compañeros para revisar 60 pólizas y entregamos el informe sin observaciones.",
      "Resolución de problemas": "En mi estadía una conciliación no cuadraba; revisé movimiento por movimiento, encontré un depósito duplicado y la cuenta quedó cuadrada.",
      "Servicio al cliente": "En el despacho donde hice mi estadía atendí a 10 clientes por semana para entregar sus declaraciones y todos quedaron al corriente.",
      "Organización y manejo del tiempo": "En mi estadía organicé el archivo de 200 facturas por mes y proveedor, y se redujo el tiempo para encontrar documentos en las auditorías.",
      "Adaptabilidad": "En mi estadía el área cambió de Excel a CONTPAQi; aprendí el nuevo sistema en una semana y capturé las pólizas del mes sin errores.",
      "Negociación": "En la práctica de finanzas negocié con el equipo un presupuesto para el evento escolar y nos ajustamos al 100 % del monto aprobado.",
      "Pensamiento crítico": "En la materia de costos analicé los gastos de un negocio familiar, detecté un insumo con sobreprecio y con el proveedor que propuse ahorraron un 8 % al mes.",
      "Creatividad": "En la integradora diseñé una plantilla de Excel para controlar gastos personales y la adoptaron 20 compañeros del grupo.",
      "Iniciativa": "En mi estadía propuse un control semanal de cuentas por pagar y se evitaron 2 pagos tardíos en el mes.",
      "Tolerancia a la presión": "En la temporada de declaración anual de mi estadía preparé 30 papeles de trabajo en 2 semanas y se presentaron todas a tiempo."
    }],
    ["negocios", {
      "Comunicación": "En la integradora presenté el plan de marketing ante 4 docentes y lo eligieron para la muestra de proyectos.",
      "Trabajo en equipo": "En la feria de emprendimiento organicé el stand con 4 compañeros y vendimos 120 productos en 2 días.",
      "Liderazgo": "En el proyecto de investigación de mercados dirigí a 5 compañeros y logramos aplicar 150 encuestas en una semana.",
      "Resolución de problemas": "En las redes de un negocio local detecté que el alcance había bajado; cambié el horario de publicación y las interacciones aumentaron en 2 semanas.",
      "Servicio al cliente": "En el negocio familiar atendí los mensajes de Instagram y WhatsApp, respondí en menos de una hora y las ventas por redes subieron.",
      "Organización y manejo del tiempo": "En mi estadía organicé el calendario mensual de contenido de 2 cuentas de Instagram y cumplí el 100 % de las publicaciones a tiempo.",
      "Adaptabilidad": "En mi estadía me cambiaron de diseño en Canva a anuncios en Meta Business Suite; aprendí la herramienta y en un mes logré administrar 2 campañas.",
      "Negociación": "Para la feria escolar negocié con 2 proveedores y conseguí un descuento del 15 % en el material.",
      "Pensamiento crítico": "En mi estadía analicé las métricas de 3 meses de una cuenta de Facebook, identifiqué el tipo de publicación que más funcionaba y con mi propuesta aumentaron las interacciones.",
      "Creatividad": "En la materia de publicidad creé una campaña para una marca local que duplicó los seguidores de su cuenta en un mes.",
      "Iniciativa": "En mi estadía propuse un banco de imágenes y textos para redes y el equipo redujo a la mitad el tiempo de cada publicación.",
      "Tolerancia a la presión": "Para el lanzamiento de un evento, con un plazo muy corto, diseñé 10 piezas para redes en 2 días y todas se publicaron a tiempo."
    }],
    ["administr", {
      "Comunicación": "En mi estadía redacté los avisos internos para 40 colaboradores y las dudas al área bajaron ese mes.",
      "Trabajo en equipo": "En la integradora elaboré el manual de procedimientos de un negocio junto con 4 compañeros y lo entregamos completo a tiempo.",
      "Liderazgo": "En la semana cultural coordiné a 5 compañeros para la logística del evento y asistieron 300 personas.",
      "Resolución de problemas": "En mi estadía detecté que los expedientes del personal estaban incompletos; armé una lista de verificación y logré completar 50 expedientes en un mes.",
      "Servicio al cliente": "En mi estadía en recepción de oficinas atendí 20 visitas al día y los visitantes quedaron satisfechos con la atención.",
      "Organización y manejo del tiempo": "En mi estadía organicé la agenda de 3 gerentes y cumplí todas sus juntas a tiempo, sin retrasos en el cuatrimestre.",
      "Adaptabilidad": "En mi estadía apoyé en compras, recursos humanos y recepción según la carga de trabajo y aprendí los 3 procesos en un mes.",
      "Negociación": "En la práctica de compras comparé 3 cotizaciones de papelería, negocié con el proveedor elegido y conseguí un 10 % de descuento.",
      "Pensamiento crítico": "En la integradora analicé el proceso de inventario de un negocio familiar, detecté pasos repetidos y propuse un formato que redujo el tiempo de conteo.",
      "Creatividad": "Para la feria de la UT diseñé un formato digital de registro de visitantes y logramos registrar a 300 asistentes en 2 días.",
      "Iniciativa": "En mi estadía propuse digitalizar el archivo de contratos y escaneé 300 documentos en 2 meses.",
      "Tolerancia a la presión": "En el cierre de nómina de mi estadía capturé las incidencias de 80 colaboradores en un día y la nómina se pagó a tiempo."
    }],
    ["bienestar", {
      "Comunicación": "En la clínica escuela expliqué los cuidados en casa a 10 pacientes por semana y todos cumplieron su plan de ejercicios.",
      "Trabajo en equipo": "En la feria de salud de la UT organicé las valoraciones de postura junto con 4 compañeros y logramos atender a 80 personas.",
      "Liderazgo": "En la práctica de spa coordiné a 3 compañeros para un evento de masajes y logramos atender a 40 personas en una tarde.",
      "Resolución de problemas": "En mi estadía detecté que un paciente no toleraba un ejercicio; cambié la rutina con el fisioterapeuta y logró terminar su tratamiento completo.",
      "Servicio al cliente": "En mi estadía en el spa del hotel atendí a 6 huéspedes por turno y quedaron satisfechos, con 5 estrellas en las encuestas.",
      "Organización y manejo del tiempo": "En mi estadía organicé la agenda de cabinas del spa y no hubo citas empalmadas en todo el mes.",
      "Adaptabilidad": "En mi estadía apoyé en masajes, faciales y recepción del spa según la ocupación y aprendí los 3 protocolos en 3 semanas.",
      "Negociación": "Para la feria de bienestar negocié con 2 marcas de productos y conseguí muestras gratis para 100 asistentes.",
      "Pensamiento crítico": "En la clínica escuela analicé las valoraciones de 20 pacientes, encontré la molestia más común y el taller de postura que propuse lo aprobó la coordinación.",
      "Creatividad": "En la materia de servicios de bienestar diseñé un paquete de relajación para parejas y obtuvo la calificación más alta del grupo.",
      "Iniciativa": "En mi estadía propuse una ficha de seguimiento para cada cliente del spa y el área la sigue usando.",
      "Tolerancia a la presión": "En temporada alta de mi estadía atendí 8 tratamientos seguidos en un turno y terminé todos a tiempo, sin retrasos."
    }]
  ],

  maxBlandas: 4,
  verbos: ["Coordiné", "Gestioné", "Diseñé", "Elaboré", "Implementé", "Atendí", "Organicé", "Analicé", "Reduje", "Aumenté", "Capacité", "Negocié", "Lancé", "Presenté", "Vendí", "Resolví"],
  contacto: { correo: "bolsadetrabajo@utcancun.edu.mx", telefono: "(998) 881 1900 ext. 1151" },
  storageKey: "cesarVictorCV",
  maxPdfMB: 5
};

/* ---------- Guía de cada habilidad blanda ----------
   pregunta: lo que Carlos Veraza pregunta para sacar el ejemplo
   verbos:   verbos que se ofrecen para empezar
   resultado: cómo pedir el resultado si falta
   pistas:   raíces de palabras que muestran esa habilidad (sin acentos)
   entrevista: pregunta típica de entrevista sobre esa habilidad */
const BLANDAS_GUIA = {
  "Comunicación": { icono: "🗣️", pregunta: "¿A quién le explicaste, presentaste o escribiste algo, y qué pasó después?", verbos: ["Presenté", "Expliqué", "Expuse", "Redacté"],
    resultado: "¿Te entendieron, aprobaron tu propuesta o tomaron una decisión gracias a eso?", pistas: ["present", "expus", "expli", "redact", "traduj", "ensen", "instru", "convers", "platiq", "inform", "difund", "comuniq", "habl", "public", "audiencia", "reunion", "capacit", "correo", "informe", "docente", "jurado", "asistentes"],
    foco: "a quién le comunicaste algo y qué se logró", entrevista: "Cuéntame de una vez en que tuviste que explicar algo difícil." },
  "Trabajo en equipo": { icono: "🤝", pregunta: "¿Con cuántas personas trabajaste, cuál fue tu parte y qué lograron juntos?", verbos: ["Coordiné", "Organicé", "Repartí", "Acordé"],
    resultado: "¿Qué lograron juntos? ¿Terminaron a tiempo, ganaron, vendieron?", pistas: ["equipo", "compan", "junto", "colabor", "grupo", "personas", "integrantes", "area", "departamento", "brigada"],
    foco: "con quiénes trabajaste y cuál fue tu parte", entrevista: "Háblame de un trabajo en equipo y de un desacuerdo que hayan resuelto." },
  "Liderazgo": { icono: "🧭", pregunta: "¿A cuántas personas guiaste y qué lograron bajo tu coordinación?", verbos: ["Dirigí", "Coordiné", "Organicé", "Guie"],
    resultado: "¿Cumplieron la meta? ¿Cuántos asistentes, ventas o entregas lograron?", pistas: ["dirig", "lider", "coordin", "guie", "guiar", "deleg", "a cargo", "equipo de", "organic", "jefe", "capitan", "president", "representante", "jefa"],
    foco: "a cuántas personas guiaste y qué lograron", entrevista: "Cuéntame de una vez que tuviste que motivar o guiar a otras personas." },
  "Resolución de problemas": { icono: "🧩", pregunta: "¿Cuál era el problema concreto, qué hiciste tú y cómo terminó?", verbos: ["Resolví", "Detecté", "Propuse", "Corregí"],
    resultado: "¿Se resolvió? ¿En cuánto tiempo, o qué se evitó?", pistas: ["problema", "queja", "falla", "error", "resolv", "perdi", "encontr", "busq", "cambi", "reemplac", "repar", "cuadr", "diferencia", "averi", "soluc", "incidenc", "imprevist", "reclam", "conflicto", "retraso", "detect", "correg", "arregl"],
    foco: "cuál era el problema y cómo lo resolviste", entrevista: "Cuéntame de un problema difícil que hayas resuelto." },
  "Servicio al cliente": { icono: "😊", pregunta: "¿A quiénes atendías (clientes, huéspedes, usuarios), cuántos y qué pasó gracias a tu atención?", verbos: ["Atendí", "Asesoré", "Orienté", "Resolví"],
    resultado: "¿Te felicitaron, regresaron, compraron o quedaron satisfechos?", pistas: ["client", "huesped", "usuario", "visitante", "pacient", "comensal", "turista", "atend", "asesor", "orient", "venta", "mostrador", "recepcion", "publico", "ayud", "familia", "pasajer", "viajer", "recomend", "reservacion", "vuelo"],
    foco: "a quién atendiste y cómo quedó", entrevista: "¿Qué haces cuando un cliente llega molesto?" },
  "Organización y manejo del tiempo": { icono: "🗓️", pregunta: "¿Qué actividades combinaste o planeaste, y cómo cumpliste los plazos?", verbos: ["Organicé", "Planeé", "Prioricé", "Programé"],
    resultado: "¿Entregaste a tiempo? ¿Qué se logró gracias a tu organización?", pistas: ["agenda", "calendario", "plazo", "a tiempo", "horario", "planific", "plane", "prioriz", "organic", "combin", "cronograma", "entreg", "fecha"],
    foco: "qué organizaste y cómo cumpliste", entrevista: "¿Cómo te organizas cuando tienes varias entregas al mismo tiempo?" },
  "Adaptabilidad": { icono: "🔄", pregunta: "¿Qué cambió (área, horario, herramienta o plan) y cómo te ajustaste?", verbos: ["Cubrí", "Aprendí", "Asumí", "Me adapté"],
    resultado: "¿Qué lograste a pesar del cambio?", pistas: ["cambi", "nuev", "distint", "cubr", "ajust", "aprend", "adapt", "rol", "turno", "imprevist", "sustitu", "reemplaz", "rote"],
    foco: "qué cambió y cómo te ajustaste", entrevista: "Cuéntame de un cambio inesperado y cómo lo manejaste." },
  "Negociación": { icono: "💬", pregunta: "¿Con quién negociaste, qué estaba en juego y qué acordaron?", verbos: ["Negocié", "Acordé", "Convencí", "Gestioné"],
    resultado: "¿Qué obtuviste: un descuento, un plazo, un patrocinio, un acuerdo?", pistas: ["negoci", "acuerd", "acord", "descuento", "proveedor", "convenc", "precio", "trato", "contrato", "patrocin", "plazo"],
    foco: "con quién negociaste y qué obtuviste", entrevista: "Cuéntame de una vez que lograste un acuerdo difícil." },
  "Pensamiento crítico": { icono: "🔍", pregunta: "¿Qué información analizaste, qué detectaste y qué propusiste?", verbos: ["Analicé", "Detecté", "Comparé", "Evalué"],
    resultado: "¿Qué cambió gracias a tu propuesta?", pistas: ["analic", "analis", "dato", "compar", "evalu", "detect", "propus", "revis", "identific", "investig", "encuesta", "report", "indicador"],
    foco: "qué analizaste y qué decidiste", entrevista: "Cuéntame de una decisión que hayas tomado con base en datos." },
  "Creatividad": { icono: "🎨", pregunta: "¿Qué idea nueva tuviste y qué resultado dio?", verbos: ["Diseñé", "Creé", "Propuse", "Ideé"],
    resultado: "¿Cuántas personas lo vieron, usaron o compraron?", pistas: ["dise", "idea", "cre", "invent", "propus", "nuev", "campan", "original", "contenido", "video", "logo", "dinamica"],
    foco: "qué creaste y qué resultado dio", entrevista: "Cuéntame de una idea tuya que se haya puesto en práctica." },
  "Iniciativa": { icono: "🚀", pregunta: "¿Qué propusiste o hiciste sin que te lo pidieran, y qué pasó?", verbos: ["Propuse", "Implementé", "Creé", "Mejoré"],
    resultado: "¿Se adoptó tu idea? ¿Qué mejoró?", pistas: ["propus", "sin que", "por mi cuenta", "inici", "implement", "mejor", "voluntari", "cre", "adopt", "suger"],
    foco: "qué hiciste sin que te lo pidieran", entrevista: "Cuéntame de algo que hayas mejorado sin que te lo pidieran." },
  "Tolerancia a la presión": { icono: "⏱️", pregunta: "¿Qué situación de presión fue (temporada alta, cierre, urgencia) y cómo respondiste?", verbos: ["Atendí", "Resolví", "Cumplí", "Mantuve"],
    resultado: "¿Cumpliste? ¿Cuántas personas o tareas sacaste adelante?", pistas: ["presion", "alta", "temporada", "urgent", "auditor", "horas", "contrarreloj", "plazo", "simultan", "afluencia", "cierre", "rapid", "emergenc", "demanda", "lleno", "pico"],
    foco: "qué presión había y cómo respondiste", entrevista: "Cuéntame de un día muy pesado y cómo lo sacaste adelante." }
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
  informal: "Un reclutador lee tu CV como una carta formal. Risas, abreviaturas de chat o frases como «lo que sea» hacen que lo descarte en segundos, aunque tengas buenas habilidades.",
  perfil: "El perfil es tu presentación rápida: 2 o 3 líneas que digan quién eres y qué ofreces.",
  secciones: "Los reclutadores y los sistemas de las empresas buscan secciones con nombres conocidos; si no las encuentran, pueden pasarte por alto.",
  contacto: "Si no encuentran cómo contactarte, no pueden invitarte a una entrevista, aunque tu perfil sea ideal.",
  fechas: "Un formato uniforme se ve ordenado y ayuda a que entiendan tu trayectoria de un vistazo.",
  extension: "Para estudiantes y egresados, una página bien enfocada se lee completa; lo más importante debe verse primero.",
  diseno: "Muchas empresas usan sistemas que leen el CV automáticamente; un diseño de una columna evita que tu información se desordene.",
  ortografia: "Un error ortográfico puede dar la impresión de descuido, aunque seas muy capaz.",
  todaviaNo: "Poner algo que no tienes se descubre en la entrevista o en el trabajo; la honestidad te da credibilidad.",
  palabrasClave: "Muchas empresas filtran los CV con apps o IA que buscan las mismas palabras de su anuncio: si escribes «Excel y Word» pero la vacante pide «paquetería Office», el filtro puede descartarte. Usa sus palabras exactas (solo si es verdad).",
  blandas: "Las empresas contratan por lo que sabes, pero también por cómo te comunicas, resuelves problemas y trabajas con otros. Un ejemplo concreto las hace creíbles.",
  logros: "Los números hacen tu experiencia concreta y creíble: «30 clientes al día» dice más que «atendí clientes».",
  nominal: "«Atención a clientes» describe un puesto; «Atendí a clientes» dice lo que tú hiciste. El verbo en primera persona te pone como protagonista.",
  infinitivo: "«Atender clientes» suena a lista de funciones de la vacante. «Atendí» muestra que ya lo hiciste.",
  tiempo: "Si ya no trabajas ahí, las actividades van en pasado («Atendí»). Si sigues ahí, puedes usar presente («Atiendo»). Mezclar tiempos se ve descuidado.",
  absolutos: "Palabras como «siempre», «nunca» o «cualquier» suenan a exageración y nadie puede comprobarlas. Un caso real y concreto convence más.",
  star: "Los reclutadores evalúan las habilidades blandas con el método STAR: Situación, Acción y Resultado. Si tu ejemplo tiene las tres partes, es creíble y fácil de contar en la entrevista.",
  autodescripcion: "Cualquiera puede decir «soy responsable». Lo que convence es un hecho que lo demuestre.",
  plural: "Está bien mencionar al equipo, pero la empresa te contrata a ti: necesita saber cuál fue tu parte.",
  incompleta: "Una frase cortada da la impresión de un CV hecho con prisa. Revisa que cada línea termine la idea.",
  corta: "Una actividad de dos palabras no dice cuánto ni para quién. Con un poco de contexto, el reclutador entiende el tamaño de tu responsabilidad.",
  ia: "Cada vez más empresas valoran que sepas usar inteligencia artificial con criterio. Decir para qué la usas demuestra que la aprovechas de forma responsable.",
  coherencia: "Si en la entrevista dices que dominas algo que no aparece en tu CV, pierdes la oportunidad de que el reclutador lo vea antes."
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
  informal: "Escribe en tono profesional",
  perfil: "Un perfil de 2 o 3 líneas",
  secciones: "Usa secciones con nombres conocidos",
  contacto: "Que siempre puedan contactarte",
  fechas: "Un solo formato de fechas",
  extension: "Una página bien enfocada",
  diseno: "Diseño de una sola columna",
  ortografia: "Revisa la ortografía",
  todaviaNo: "Sé honesto(a) con tus requisitos",
  blandas: "Demuestra tus habilidades blandas con un ejemplo",
  palabrasClave: "Usa las palabras de la vacante (si es verdad)",
  nominal: "Empieza cada actividad con un verbo de acción",
  infinitivo: "Empieza cada actividad con un verbo de acción",
  tiempo: "Usa el mismo tiempo verbal en cada experiencia",
  absolutos: "Cambia «siempre» y «cualquier» por un caso real",
  star: "Cuenta tus habilidades con Situación, Acción y Resultado",
  autodescripcion: "Demuestra tus cualidades con hechos, no con adjetivos",
  plural: "Cuenta cuál fue tu parte, no solo la del equipo",
  ia: "Di para qué usas la inteligencia artificial",
  corta: "Di qué hiciste, para quién y cuánto",
  incompleta: "Termina cada idea antes de pasar a la siguiente"
};

/* ---------- Listas de detección ---------- */
const DEBILES = ["responsable de", "encargado de", "encargada de", "encargado(a) de", "apoyo en", "apoyé en", "apoye en", "funciones"];
const GENERICAS = ["proactivo", "proactiva", "trabajo en equipo", "apasionado", "apasionada", "orientado a resultados", "orientada a resultados", "responsable y puntual", "ganas de aprender",
  // Objetivos de plantilla: suenan igual en cualquier CV y no dicen qué puesto se busca ni qué se aporta
  "crecer profesionalmente", "crecimiento profesional", "desarrollarme profesionalmente", "desarrollo profesional", "poner en practica mis conocimientos", "aplicar mis conocimientos", "adquirir experiencia",
  "formar parte de una empresa", "formar parte de una gran empresa", "empresa lider", "empresa solida", "oportunidad de crecimiento", "aportar mis conocimientos", "superarme", "superacion personal", "seguir aprendiendo", "en constante crecimiento", "dar lo mejor de mi"];
const PALABRAS_SENSIBLES = ["años de edad", "fecha de nacimiento", "estado civil", "edad", "soltero", "soltera", "casado", "casada", "NSS", "religión", "religion"];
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
  numero: "número", academico: "académico", economico: "económico", pagina: "página", tia: "tía", tio: "tío", tias: "tías", tios: "tíos", linea: "línea", dia: "día", dias: "días", mas: "más",
  estadia: "estadía", cai: "caí", estadias: "estadías", practicas: "prácticas", tambien: "también", ademas: "además", despues: "después", rapido: "rápido", rapida: "rápida",
   huespedes: "huéspedes", huesped: "huésped", maquina: "máquina", maquinas: "máquinas",
  electrico: "eléctrico", electrica: "eléctrica", mecanico: "mecánico", mecanica: "mecánica", hidraulica: "hidráulica", neumatica: "neumática", metodo: "método", tecnologia: "tecnología",
  ingenieria: "ingeniería", logistico: "logístico", util: "útil", facil: "fácil", dificil: "difícil", unico: "único",
  eramos: "éramos", estabamos: "estábamos", ibamos: "íbamos", teniamos: "teníamos", haciamos: "hacíamos", podiamos: "podíamos", habia: "había", habian: "habían",
  tenia: "tenía", tenian: "tenían", sabia: "sabía", queria: "quería", aqui: "aquí", asi: "así", ultimo: "último", ultima: "última", ultimos: "últimos",
  publicacion: "publicación", presentacion: "presentación", satisfaccion: "satisfacción", solucion: "solución", funcion: "función", region: "región",
  decision: "decisión", compania: "compañía", companeros: "compañeros", companero: "compañero", companera: "compañera", anos: "años", diseno: "diseño", disenos: "diseños",
  busqueda: "búsqueda", proposito: "propósito", credito: "crédito", codigo: "código", musica: "música", fisica: "física", quimica: "química", matematicas: "matemáticas",
  electronica: "electrónica", grafico: "gráfico", graficos: "gráficos", estrategico: "estratégico", estrategica: "estratégica", catalogo: "catálogo", metrica: "métrica", metricas: "métricas",
  clinica: "clínica", politica: "política", politicas: "políticas", lider: "líder", lideres: "líderes", caracter: "carácter", facilmente: "fácilmente", comite: "comité", exito: "éxito",
  vehiculo: "vehículo", vehiculos: "vehículos", mecanicos: "mecánicos", tecnicos: "técnicos", rapidamente: "rápidamente", unicamente: "únicamente", basicamente: "básicamente"
};
/* Errores frecuentes de estudiantes que están a más de una letra de distancia (el diccionario no los alcanza solo) */
const ERRORES_COMUNES = { cancun: "Cancún", integrate: "intégrate", inovacion: "innovación", inovador: "innovador", inovadora: "innovadora", mannager: "manager", managger: "manager", bussines: "business", busines: "business", bussiness: "business", comunity: "community", iels: "IELTS", avilidad: "habilidad", abilidad: "habilidad", havilidad: "habilidad", avilidades: "habilidades", abilidades: "habilidades", havilidades: "habilidades",
  desicion: "decisión", desiciones: "decisiones", conosimiento: "conocimiento", conosimientos: "conocimientos", sertificado: "certificado", sertificados: "certificados",
  sertificacion: "certificación", nesesario: "necesario", nesesaria: "necesaria", nesesidades: "necesidades", ecselente: "excelente", exelentes: "excelentes",
  atravez: "a través", travez: "través", aveces: "a veces", porfavor: "por favor", enbase: "con base", serbicio: "servicio", serbicios: "servicios",
  probedor: "proveedor", probedores: "proveedores", provedor: "proveedor", provedores: "proveedores", recepsion: "recepción", recepsionista: "recepcionista",
  organisacion: "organización", organisación: "organización", capasitacion: "capacitación", capasitación: "capacitación", cotisacion: "cotización", cotisaciones: "cotizaciones",
  cotisación: "cotización", revice: "revisé", revicé: "revisé", analise: "analicé", inisiativa: "iniciativa", ofisina: "oficina",
  adminsitracion: "administración", adminsitración: "administración", administarcion: "administración", mantenimeinto: "mantenimiento", matenimiento: "mantenimiento",
  manteniento: "mantenimiento", proveedroes: "proveedores", experencia: "experiencia", esperiencia: "experiencia", expreiencia: "experiencia", resivir: "recibir", resibí: "recibí",
  resibi: "recibí", exel: "Excel", exell: "Excel", excell: "Excel", powerpoin: "PowerPoint", hise: "hice", hize: "hice", hiso: "hizo", tube: "tuve", obtube: "obtuve", mantube: "mantuve", estube: "estuve", contube: "contuve", detube: "detuve",
  tubimos: "tuvimos", obtubimos: "obtuvimos", hisimos: "hicimos", acesoria: "asesoría", asesoria: "asesoría", asecoria: "asesoría", dezarrollo: "desarrollo", desarroyo: "desarrollo", ejecusion: "ejecución", contavilidad: "contabilidad" };
/* Verbos en pasado sin acento: solo se marcan al inicio de una actividad (sin acento también son subjuntivo). */
const ORTO_VERBOS = { atendi: "Atendí", elabore: "Elaboré", coordine: "Coordiné", gestione: "Gestioné", organice: "Organicé",
  analice: "Analicé", implemente: "Implementé", capacite: "Capacité", negocie: "Negocié", aumente: "Aumenté", disene: "Diseñé",
  lance: "Lancé", presente: "Presenté", apoye: "Apoyé", vendi: "Vendí", participe: "Participé", colabore: "Colaboré",
  logre: "Logré", implemente_: "", realice: "Realicé", desarrolle: "Desarrollé", mejore: "Mejoré", resolvi: "Resolví", aprendi: "Aprendí", cumpli: "Cumplí",
  trabaje: "Trabajé", ayude: "Ayudé", asesore: "Asesoré", oriente: "Orienté", controle: "Controlé", registre: "Registré", capture: "Capturé", prepare: "Preparé",
  redacte: "Redacté", revise: "Revisé", supervise: "Supervisé", administre: "Administré", maneje: "Manejé", programe: "Programé", instale: "Instalé",
  repare: "Reparé", opere: "Operé", dirigi: "Dirigí", converti: "Convertí", reduje_: "", aumentee_: "", detecte: "Detecté", propuse_: "", corregi: "Corregí",
  atendi_: "", diseñe: "Diseñé", elabore_: "", obtuve_: "", consegui: "Conseguí", gane: "Gané", alcance: "Alcancé", ensene: "Enseñé", explique: "Expliqué", expuse_: "" };
Object.keys(ORTO_VERBOS).forEach(k => { if (!ORTO_VERBOS[k]) delete ORTO_VERBOS[k]; });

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
  // Dirección completa en un renglón (calle, número, colonia, C.P.)
  // «la dirección» también es la gerencia: solo cuenta como domicilio con «Dirección:» o con calle, colonia, C.P., SM, Mz…
  const dir = s.split(/\n/).find(l => /\d/.test(l) && /\b(direccion|domicilio)\s*:|\bcalle\s+\S+[^\n]*\d|\b(colonia|col\.)\s+\S|\bc\.?\s?p\.?\s*\d{5}|\bcodigo postal\b|\bsupermanzana\b|\bfraccionamiento\s+\S[^\n]*\d|\bsm\.?\s?\d+|\bmz\.?\s?\d+|\blote\s+\d+/i.test(norm(l)));
  if (dir) out.push({ texto: dir.trim().slice(0, 50), tipo: "dirección" });
  return out;
}

/* ¿Parece una dirección completa? (calle, número, colonia, C.P.) */
function pareceDireccion(text) {
  const n = norm(text);
  return /\b(calle|av\.?|avenida|col\.?|colonia|fracc\.?|fraccionamiento|mz\.?|manzana|lt\.?|lote|sm\.?|supermanzana|region|c\.?\s?p\.?|codigo postal|#|num\.?|numero|depto|departamento|interior)\b/.test(n) || /\b\d{5}\b/.test(n);
}

/* Correo poco profesional */
const nombreConNumeros = correo => /^[a-z]{4,}[._-]?[a-z]*[._-]?\d{5,}$/.test(norm(String(correo || "").split("@")[0])) && !APODOS.some(a => norm(correo).includes(a));
function correoPocoProfesional(correo) {
  const local = norm(String(correo || "").split("@")[0]);
  if (!local) return false;
  if (/\d{5,}/.test(local)) return true;
  if (/(^|[._\-\d])xd($|[._\-\d])|xd\d|(^|\D)(69|420|666)(\D|$)|uwu|owo|lmao|jaja|jeje|kawai|otaku|fortnite|freefire|minecraft|roblox|putit|cachond|diablit|malot[ao]/.test(local)) return true;
  return APODOS.some(a => local.includes(a));
}

/* =========================================================
   COACH DE REDACCIÓN (sin IA: reglas del español y de reclutamiento)
   ========================================================= */
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
const primera = t => (String(t || "").trim().match(/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/) || [""])[0];

// Sustantivo al inicio → verbo en pasado. q: qué hacer con la preposición siguiente.
const NOMINAL = { atencion: ["Atendí", "a"], elaboracion: ["Elaboré"], gestion: ["Gestioné"], coordinacion: ["Coordiné"], organizacion: ["Organicé"],
  planeacion: ["Planeé"], planificacion: ["Planifiqué"], realizacion: ["Realicé"], creacion: ["Creé"], diseno: ["Diseñé"], analisis: ["Analicé"],
  control: ["Controlé"], registro: ["Registré"], captura: ["Capturé"], manejo: ["Manejé"], administracion: ["Administré"], supervision: ["Supervisé"],
  capacitacion: ["Capacité", "a"], venta: ["Vendí"], ventas: ["Vendí"], seguimiento: ["Di seguimiento", "a"], recepcion: ["Recibí"], revision: ["Revisé"],
  actualizacion: ["Actualicé"], preparacion: ["Preparé"], redaccion: ["Redacté"], digitalizacion: ["Digitalicé"], implementacion: ["Implementé"],
  promocion: ["Promoví"], difusion: ["Difundí"], programacion: ["Programé"], desarrollo: ["Desarrollé"], mantenimiento: ["Di mantenimiento", "a"],
  archivo: ["Archivé"], cobranza: ["Cobré"], asesoria: ["Asesoré", "a"], orientacion: ["Orienté", "a"], logistica: ["Organicé la logística", "de"],
  monitoreo: ["Monitoreé"], verificacion: ["Verifiqué"], evaluacion: ["Evalué"], investigacion: ["Investigué"], produccion: ["Produje"] };
// Infinitivos irregulares (los regulares se conjugan con reglas)
const IRREG = { hacer: "Hice", dar: "Di", tener: "Tuve", poner: "Puse", proponer: "Propuse", traducir: "Traduje", conducir: "Conduje", producir: "Produje",
  reducir: "Reduje", decir: "Dije", ir: "Fui", ser: "Fui", estar: "Estuve", venir: "Vine", traer: "Traje", leer: "Leí", guiar: "Guie", construir: "Construí",
  incluir: "Incluí", distribuir: "Distribuí", contribuir: "Contribuí", obtener: "Obtuve", mantener: "Mantuve", atraer: "Atraje", introducir: "Introduje", elegir: "Elegí" };
const NO_INF = ["estandar", "radar", "circular", "nectar", "azar", "angular", "triangular", "rectangular", "peculiar", "muscular", "vascular", "ocular", "nuclear", "lunar", "polar", "collar", "pilar", "dolar", "celular", "modular", "lugar", "hogar", "bienestar", "altar", "militar", "similar", "popular", "particular", "titular", "familiar", "auxiliar", "escolar", "regular",
  "celular", "solar", "taller", "mujer", "poder", "placer", "deber", "ayer", "alfiler", "nivel", "par", "mar", "bar", "ser", "dolar", "hospitalar", "estelar", "polar", "modular", "molecular", "exterior", "interior", "superior", "anterior",
  "lider", "primer", "tercer", "caracter", "alquiler", "bachiller", "master", "poster", "banner", "flyer", "sticker", "freelancer", "manager", "designer", "developer",
  "partner", "leader", "server", "folder", "computer", "customer", "planner", "trainer", "influencer", "seller", "buyer", "speaker", "sugar", "car", "mayor", "cancer"];
function conjugar(inf) {
  const n = norm(inf);
  if (IRREG[n]) return IRREG[n];
  if (n.length < 4 || NO_INF.includes(n) || !/(ar|er|ir)$/.test(n)) return "";
  const raiz = inf.slice(0, -2), fin = n.slice(-2);
  if (fin === "ar") {
    if (/car$/.test(n)) return cap(inf.slice(0, -3) + "qué");
    if (/gar$/.test(n)) return cap(inf.slice(0, -3) + "gué");
    if (/zar$/.test(n)) return cap(inf.slice(0, -3) + "cé");
    return cap(raiz + "é");
  }
  return cap(raiz + "í");
}
/* Verbo en tercera persona al inicio («Impartió», «Coordina») → primera persona («Impartí»). Devuelve "" si no lo es */
const TERCERA_IRREG = { hizo: "Hice", dio: "Di", tuvo: "Tuve", propuso: "Propuse", condujo: "Conduje", redujo: "Reduje", produjo: "Produje", tradujo: "Traduje", obtuvo: "Obtuve", mantuvo: "Mantuve", fue: "Fui", puso: "Puse", supo: "Supe", pudo: "Pude", estuvo: "Estuve", vino: "Vine", trajo: "Traje", dijo: "Dije", quiso: "Quise", atendio: "Atendí", dirigio: "Dirigí", resolvio: "Resolví", midio: "Medí", sirvio: "Serví", pidio: "Pedí", siguio: "Seguí", consiguio: "Conseguí", eligio: "Elegí", repitio: "Repetí", sintio: "Sentí", prefirio: "Preferí", sugirio: "Sugerí", convirtio: "Convertí", invirtio: "Invertí", compitio: "Competí", corrigio: "Corregí", persiguio: "Perseguí", impidio: "Impedí", despidio: "Despedí", vistio: "Vestí", leyo: "Leí" };
const IAR = ["envi", "inici", "cambi", "negoci", "copi", "estudi", "anunci", "financi", "vari", "ampli", "diferenci", "denunci", "remedi", "asoci", "medi", "licenci", "renunci", "premi", "limpi", "acopi", "confi", "desafi", "audi", "propici", "agenci", "auspici", "beneficie", "presenci", "potenci", "intercambi", "contagi", "elogi", "plagi", "angusti", "noti", "reenvi", "averi", "glorifi"];
function primeraPersona(p) {
  const w = String(p || ""), k = norm(w), lw = w.toLowerCase();
  if (TERCERA_IRREG[k]) return TERCERA_IRREG[k];
  if (w.length >= 4 && /ó$/.test(lw)) {
    let r = lw;
    if (/[aeiu]yó$/.test(r)) r = r.replace(/yó$/, "í");               // construyó → construí, leyó → leí
    else if (/uó$/.test(r)) r = r.replace(/uó$/, "ué");                // evaluó → evalué
    else if (/ió$/.test(r) && IAR.some(x => r.startsWith(x))) r = r.replace(/ió$/, "ié");   // envió → envié (verbos en -iar)
    else if (/ió$/.test(r)) r = r.replace(/ió$/, "í");                 // impartió → impartí
    else if (/có$/.test(r)) r = r.replace(/có$/, "qué");               // buscó → busqué
    else if (/gó$/.test(r)) r = r.replace(/gó$/, "gué");               // llegó → llegué
    else if (/zó$/.test(r)) r = r.replace(/zó$/, "cé");                // organizó → organicé
    else r = r.replace(/ó$/, "é");                                       // coordinó → coordiné
    return cap(r);
  }
  // Presente en 3.ª persona solo si es un verbo conocido («Coordina» ← «coordino»)
  if (/[éí]$/.test(lw)) return "";   // «Elaboré», «Atendí»: ya están en primera persona
  const pres = Object.keys(PRESENTE).find(x => k === x.replace(/o$/, "a") || k === x.replace(/o$/, "e"));
  return pres ? cap(pres === "diseno" ? "diseño" : pres) : "";
}
// Pasado → presente (1.ª persona), para el trabajo actual: «Coordiné» → «Coordino»
const PRES_IRREG = { atendi: "Atiendo", reduje: "Reduzco", expuse: "Expongo", resolvi: "Resuelvo", dirigi: "Dirijo", hice: "Hago", di: "Doy", propuse: "Propongo", obtuve: "Obtengo", conduje: "Conduzco", produje: "Produzco", traduje: "Traduzco", mantuve: "Mantengo", supe: "Sé", tuve: "Tengo", pude: "Puedo", fui: "Voy", consegui: "Consigo", segui: "Sigo", servi: "Sirvo", ofreci: "Ofrezco", obedeci: "Obedezco", establecí: "Establezco", estableci: "Establezco", agradeci: "Agradezco" };
function aPresente(v) {
  const w = String(v || ""), k = norm(w);
  if (PRES_IRREG[k]) return PRES_IRREG[k];
  const inv = Object.keys(PRESENTE).find(p => norm(PRESENTE[p]) === k);
  if (inv) return cap(inv === "diseno" ? "diseño" : inv);
  let r = w.toLowerCase();
  if (/qué$/.test(r)) r = r.replace(/qué$/, "co"); else if (/gué$/.test(r)) r = r.replace(/gué$/, "go"); else if (/cé$/.test(r)) r = r.replace(/cé$/, "zo");
  else if (/é$/.test(r)) r = r.replace(/é$/, "o"); else if (/í$/.test(r)) r = r.replace(/í$/, "o"); else return w;
  return cap(r);
}
// Presente (1.ª persona) → pasado, para experiencias que ya terminaron
const PRESENTE = { atiendo: "Atendí", coordino: "Coordiné", elaboro: "Elaboré", gestiono: "Gestioné", organizo: "Organicé", realizo: "Realicé", superviso: "Supervisé",
  capacito: "Capacité", vendo: "Vendí", diseno: "Diseñé", analizo: "Analicé", administro: "Administré", manejo: "Manejé", controlo: "Controlé", registro: "Registré",
  doy: "Di", hago: "Hice", llevo: "Llevé", creo: "Creé", propongo: "Propuse", resuelvo: "Resolví", dirijo: "Dirigí", presento: "Presenté", planeo: "Planeé",
  reviso: "Revisé", redacto: "Redacté", asesoro: "Asesoré", oriento: "Orienté", capturo: "Capturé", archivo: "Archivé", actualizo: "Actualicé", publico: "Publiqué",
  preparo: "Preparé", recibo: "Recibí", cobro: "Cobré", programo: "Programé", desarrollo: "Desarrollé", apoyo: "Apoyé", colaboro: "Colaboré", ayudo: "Ayudé", trabajo: "Trabajé" };
const NO_VERBO = ["cafe", "comite", "bebe", "aqui", "alli", "asi", "ahi", "si", "mi", "tambien", "jabali", "mani", "aji", "rubi", "pure", "porque", "bufe", "fue", "ti", "que", "se", "te", "de", "le", "me", "ni", "y", "pie", "fe", "vi"];
const IRREG_PASADO = ["hice", "di", "fui", "puse", "tuve", "propuse", "traje", "dije", "supe", "pude", "estuve", "vine", "conduje", "reduje", "produje", "traduje", "obtuve", "mantuve", "guie", "vi"];
const SOLO_RESULTADO = ["logre", "consegui", "obtuve", "gane", "alcance"];
const RESULTADO_RX = /\b(baj(amos|aron|e|o)\b|bajaron|disminu\w*|crec(io|ieron|imos)\b|subi(o|eron|mos)\b|implement\w*|sin (retrasos|errores|quejas|observaciones|accidentes|reclamos|costo adicional)|no hubo (quejas|observaciones|errores|accidentes|retrasos)|a cero|en cero|logr\w*|consegu\w*|obtuv\w*|gan(e|amos|o|aron)\b|alcanc\w*|aument\w*|reduj\w*|reduc\w*|mejor(e|o|amos|aron)\w*|duplic\w*|triplic\w*|ahorr\w*|evit\w*|resolv\w*|resuelt\w*|soluciona\w*|gracias a|lo que (permitio|ayudo|redujo|aumento|genero|logro)|permiti\w*|sin quejas|a tiempo|en tiempo|antes de|satisfech\w*|felicit\w*|reconoc\w*|recomend\w*|aprob\w*|adopt\w*|primer lugar|segundo lugar|tercer lugar|vend(i|imos|io)\w*|cerr(e|amos)\w*|terminamos|termine|entregu\w*|cumpl(i|imos)\w*|quedaron|quedo|regresaron|volvieron|crecio|crecimos|subio|bajo|recaud\w*|asistieron|participaron|acept\w*|contrat\w*|calificacion|super(e|o|amos|aron|ando)|meta|metas|increment\w*|gener(e|o|amos|aron)\w*|capt(e|o|amos|aron)|conversion\w*|ingresos|ventas|record|certific\w*|promovi\w*|ascend\w*|ascenso|inscrib\w*|registraron|reunimos|reuni|entregamos|(una|un|\d+) (semana|dia|mes|hora)s? antes|solos|solas|por su cuenta|correg\w*|resenas?|propinas?|menciones|volvio a (funcionar|enfriar|operar|encender|trabajar)|volvieron a (funcionar|comprar|reservar|venir)|ningun[ao]? (se )?(\w+ )?(tarde|retraso|queja|error|falta)|en un solo (turno|dia)|el mismo dia|ese mismo dia|subieron|bajaron|cuadr(o|aron)|sin diferencias|aprend\w*[^.;]{0,40} en (una|un|\d+) (semanas?|dias?|mes|meses))\b/;
const CONTEXTO_RX = /\b(en (mi|mis|la|el|los|las|un|una|nuestra|nuestro)|durante|cuando|mientras|al (organizar|atender|preparar|presentar|cubrir|cerrar|abrir)|estadia|escuela|universidad|clase|materia|proyecto|trabajo|empresa|hotel|tienda|negocio|restaurante|oficina|feria|evento|voluntariado|servicio social|practicas|temporada|congreso|concurso|torneo|club|iglesia|comunidad|recepcion|area|departamento|como (jef[ae]|president[ae]|representante|encargad[ao]|capitan|coordinador[a]?|lider|voluntari[ao])|compras|almacen|bodega|cocina|taller|caja|despacho|colecta|cuatrimestre|restaurante|bar|temporada|cierre de mes|auditoria|turno)\b/;
const ABSOLUTOS_RX = /\b(siempre|nunca|jamas|cualquier|cualquiera|todo tipo|en todo momento|todas las veces|todos los problemas|toda necesidad|sin excepcion)\b/;
const AUTODESC_RX = /^(yo\s+)?(soy|me considero|me caracterizo|me describo|tengo (facilidad|capacidad|habilidad|gran|buena|mucha|excelente)|cuento con|poseo|me gusta|me encanta|se me facilita|se me da|mi fortaleza|destaco por|me distingo|me adapto|siempre (soy|estoy|ayudo|apoyo|he sido))|\bme llevo (muy )?bien\b|\btodos me (quieren|buscan|piden)\b/;
const NUM_PALABRA = /\b(dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|quince|veinte|treinta|cuarenta|cincuenta|cien|cientos|mil|mitad|doble|triple|docena)\b/;
const tieneDato = t => /\d/.test(sinFechas(t)) || NUM_PALABRA.test(norm(t));

/* Palabras sin acento en un texto libre (CV del estudiante). Los verbos en pasado se marcan en cualquier posición
   porque en un CV casi siempre son primera persona («logre» → «logré»). */
/* Verbos frecuentes en un CV, en pasado («Clasifiqué», «Recibí»), generados desde el infinitivo.
   Se excluyen los que sin acento también son sustantivos («corte», «reporte», «pase»…). */
const VERBOS_CV = (() => {
  const ar = "administrar analizar apoyar aplicar archivar asesorar asignar atender auditar automatizar buscar calcular capacitar capturar clasificar cobrar colaborar comunicar conciliar configurar contactar controlar coordinar cotizar crear cuidar diagnosticar digitalizar dirigir diseñar documentar elaborar empacar encargar enseñar entregar entrenar estandarizar evaluar facturar gestionar guiar identificar implementar impulsar incrementar informar inspeccionar instalar integrar investigar lanzar liderar limpiar llenar lograr manejar mantener mejorar modificar monitorear motivar negociar operar optimizar organizar orientar participar planear planificar preparar presentar priorizar programar promocionar publicar recabar recomendar redactar registrar reorganizar reparar representar reservar revisar redujo seleccionar solucionar supervisar trabajar tramitar traducir ubicar validar verificar visitar".split(" ");
  const erir = "aprender atender cumplir decidir describir dirigir escribir imprimir invertir mover percibir permitir recibir resolver responder servir subir vender abrir asistir conducir construir distribuir incluir producir proveer reducir".split(" ");
  const NO = new Set(["corte", "reporte", "soporte", "ajuste", "cierre", "base", "aporte", "pase", "porte", "enlace", "avance", "balance", "alcance", "cobre", "cante", "pague", "entrene", "llene", "maneje", "opere", "trabaje", "guie", "busque"]);
  const out = {};
  ar.filter(v => /ar$/.test(v)).forEach(v => {
    const r = v.slice(0, -2), [sin, con] = /c$/.test(r) ? [r.slice(0, -1) + "que", r.slice(0, -1) + "qué"] : /g$/.test(r) ? [r + "ue", r + "ué"] : /z$/.test(r) ? [r.slice(0, -1) + "ce", r.slice(0, -1) + "cé"] : [r + "e", r + "é"];
    if (!NO.has(norm(sin))) out[norm(sin)] = con;
  });
  erir.forEach(v => { const r = v.slice(0, -2); out[norm(r + "i")] = r + "í"; });
  Object.assign(out, { trabaje: "trabajé", maneje: "manejé", opere: "operé", busque: "busqué", llene: "llené", entrene: "entrené" });   // ya sin riesgo de sustantivo
  delete out.trabaje; delete out.opere;   // «trabaje», «opere» se usan como subjuntivo en frases comunes; se dejan a la revisión del inicio de renglón
  return out;
})();
const LUGARES_ACENTO = { cancun: "Cancún", merida: "Mérida", yucatan: "Yucatán", chichen: "Chichén", itza: "Itzá", mexico: "México", queretaro: "Querétaro", michoacan: "Michoacán", mazatlan: "Mazatlán" };
/* Sustantivos de CV cuya forma sin acento también existe como verbo («auditorias», «ordenes»): en un CV casi siempre es el sustantivo */
const SUSTANTIVOS_CV = { ordenes: "órdenes", trifasico: "trifásico", trifasicos: "trifásicos", trifasica: "trifásica", monofasico: "monofásico", hidraulica: "hidráulica", hidraulico: "hidráulico", logistica: "logística", practicas: "prácticas", tecnica: "técnica", tecnicas: "técnicas", catalogo: "catálogo", depositos: "depósitos",
  auditoria: "auditoría", graficas: "gráficas", publicas: "públicas", publicos: "públicos", estadisticas: "estadísticas", estadistica: "estadística", analiticas: "analíticas",
  metodologia: "metodología", psicologia: "psicología", pedagogia: "pedagogía", paqueteria: "paquetería", mercancia: "mercancía", contraloria: "contraloría", tesoreria: "tesorería",
  lavanderia: "lavandería", cafeteria: "cafetería", panaderia: "panadería", reposteria: "repostería", cocteleria: "coctelería", carniceria: "carnicería", papeleria: "papelería",
  consultoria: "consultoría", asesorias: "asesorías", auditorias: "auditorías", garantias: "garantías", categorias: "categorías", energia: "energía", fotografia: "fotografía" };
/* Ortografía: acentos y errores de dedo.
   1) Lista propia (rápida, siempre disponible).
   2) Diccionario completo de español (cv/ortografia.js) en cuanto termina de cargar.
   3) Contexto: al inicio de una actividad, «Me encargue de…» → «Me encargué de…» (la forma sin acento también existe).
   opciones.soloAcentos: no propone cambios de letras (para nombres de carreras o TSU, que no se corrigen). */
/* Palabras que tras artículo son correctas sin acento aunque exista otra con acento («la practica» se corrige, pero «el limite» no siempre): lista de excepciones */
const SIN_ACENTO_TRAS_ARTICULO = ["periodo", "periodos", "animo", "canto", "pago", "cambio", "registro", "control", "apoyo", "manejo", "cargo", "trabajo", "inicio", "envio", "uso", "estudio", "anuncio", "servicio",
  "esfuerzo", "acuerdo", "seguimiento", "contacto", "trato", "reporte", "corte", "ajuste", "cierre", "costo", "gasto", "precio", "aumento", "ahorro", "presupuesto", "puesto", "proyecto"];
const ORTO = () => typeof window !== "undefined" && window.CV_ORTO && window.CV_ORTO.listo() ? window.CV_ORTO : null;
/* La única forma esdrújula con acento de una palabra que existe en el diccionario («computo» → «cómputo», «nomina» → «nómina»), o "" */
function esdrujula(k) {
  const O = ORTO(); if (!O || !/[aeo]s?$/.test(k)) return "";
  const T = { a: "á", e: "é", i: "í", o: "ó", u: "ú" };
  // Fuera los verbos con pronombre pegado («anímales», «genérales»): «animales» y «generales» ya están bien escritas
  if (/^(videos?|animales|generales|materiales|personales|manuales|finales|iniciales|especiales|anuales|mensuales|semanales)$/.test(k)) return "";
  const alt = [...k].map((c, j) => T[c] ? k.slice(0, j) + T[c] + k.slice(j + 1) : "").filter(x => x && /[áéíóú][^aeiouáéíóú]*[aeiou][^aeiou]*[aeiou]s?$/.test(x) && O.existe(x)
    && !/[áéíóú][^aeiouáéíóú]*[aeiou][^aeiouáéíóú]*[aeiou](les|los|las|nos|selo|sela|melo|tela)$/.test(x));
  return alt.length === 1 ? alt[0] : "";
}
function acentos(texto, opciones = {}) {
  // Correos y enlaces no se revisan («daniela.perez@gmail.com» no lleva acentos)
  const out = [], vistos = new Set(), t = String(texto || "").normalize("NFC").replace(/\S+@\S+|https?:\/\/\S+|www\.\S+|\b\S+\.(com|mx|net|org)\S*/gi, " ");
  // Respeta cómo venía escrita: TODO EN MAYÚSCULAS, Con mayúscula inicial o en minúsculas
  const capi = (w, ok) => w.length > 1 && w === w.toUpperCase() && w !== w.toLowerCase() ? ok.toLocaleUpperCase("es") : w[0] === w[0].toUpperCase() ? ok.charAt(0).toUpperCase() + ok.slice(1) : ok.toLowerCase();
  const pal = t.split(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/);
  // «2024 – Presente», «2025 | Presente», «2024-presente»: es la fecha de un trabajo actual, no el verbo «presenté»
  const presenteFecha = /(\d{4}|[–—-]|\|)\s*\|?\s*presente\b/i.test(t);
  pal.forEach((w, i) => {
    const k = w.toLowerCase(); if (!k || vistos.has(k)) return;
    if (k === "presente" && presenteFecha) return;
    // Verbo en pasado sin acento; después de «que» puede ser subjuntivo correcto («para que revise»), así que no se toca
    // Tras artículo o determinante es sustantivo («el informe», «un reporte», «cada envío»), no verbo
    const DET = /^(el|un|del|al|este|ese|cada|mi|su|tu|primer|ultimo|nuevo|buen|mismo|otro)$/i;
    const verbo = (ORTO_VERBOS[k] || VERBOS_CV[k]) && !/^que$/i.test(pal[i - 1] || "") && !/^que$/i.test(pal[i - 2] || "") && !DET.test(pal[i - 1] || "") ? (ORTO_VERBOS[k] || VERBOS_CV[k]).toLowerCase() : "";
    // Lugares con mayúscula («Cancun» → «Cancún»); los nombres de personas no se tocan
    const lugar = /^[A-Z]/.test(w) && LUGARES_ACENTO[k];
    const ok = ORTOGRAFIA[k] || verbo || lugar || SUSTANTIVOS_CV[k];
    if (ok) { vistos.add(k); out.push({ mal: w, bien: capi(w, ok), tipo: "acento" }); return; }
    const ec = ERRORES_COMUNES[k] || ERRORES_COMUNES[norm(k)];
    // Marcas («Excel», «PowerPoint») conservan su mayúscula
    // Ya escrita bien («Asesoría» encuentra «asesoria» → «asesoría» al quitarle acentos): no es error
    if (ec && ec.toLocaleLowerCase("es") !== k && !opciones.soloAcentos) { vistos.add(k); out.push({ mal: w, bien: /^[A-Z]/.test(ec) ? ec : capi(w, ec), tipo: "dedo" }); }
  });
  // Palabra pegada a un número: «un80%» → «un 80%», «de3 personas» → «de 3 personas»
  for (const m of t.matchAll(/(^|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9])((?:un|una|unos|el|la|los|las|de|del|en|al|con|por|a|y|mas|más|casi|hasta|cada|solo|sólo)(\d[\d.,]*%?))(?![A-Za-z])/gi)) {
    if (/^[a-z]\d{1,2}[.,]?$/i.test(m[2])) continue;   // «A2», «B1», «y2»: niveles de idioma y códigos, no palabras pegadas
    const k = m[2].toLowerCase(); if (vistos.has(k)) continue; vistos.add(k);
    out.push({ mal: m[2], bien: m[2].replace(/^([^\d]+)(\d)/, "$1 $2"), tipo: "dedo" });
  }
  const O = ORTO();
  if (O) {
    O.revisar(t, { siglas: new Set(SIGLAS) }).forEach(x => { const k = x.mal.toLowerCase(); if (!vistos.has(k) && !(opciones.soloAcentos && x.tipo !== "acento")) {
      // Si la palabra corregida abre el renglón y es un verbo en pasado sin acento («Supervice» → «Supervise» → «Supervisé»), se entrega ya con acento
      const b = x.bien.toLowerCase(), alInicio = new RegExp("(^|\\n)\\s*[-•·*]?\\s*" + x.mal.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b").test(t);
      // Palabra cortada al inicio («Particip») → pasado en primera persona si existe («Participé»)
      const cortada = alInicio && b.startsWith(k) && O.existe(k + "é") ? k + "é" : "";
      const pas = cortada || alInicio && (VERBOS_CV[b] || ORTO_VERBOS[b] || (/e$/.test(b) && O.existe(b.replace(/e$/, "é")) && !/(je|ge|ce|que|gue)$/.test(b) && O.existe(b.slice(0, -1) + "ar") ? b.replace(/e$/, "é") : ""));
      vistos.add(k); out.push(pas ? { ...x, bien: capi(x.mal, pas) } : x); } });
    // A media frase, tras «se / le / les / nos / me»: «se quejo» → «se quejó», «le busque» → «le busqué» (no después de «que»: «para que le busque»)
    for (const m of t.matchAll(/(^|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ])(que\s+)?(se|le|les|nos|me)\s+([A-Za-zñÑ]{3,}[eo])(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/gi)) {
      if (m[2]) continue;
      const w = m[4], k = w.toLowerCase(), pron = m[3].toLowerCase();
      if (vistos.has(k) || (pron === "me" && k.endsWith("o"))) continue;   // «me encargo de» es presente correcto
      const con = k.slice(0, -1) + (k.endsWith("e") ? "é" : "ó");
      if (O.existe(con) && !PRESENTE[k]) { vistos.add(k); out.push({ mal: w, bien: capi(w, con), tipo: "acento" }); }
    }
    // Palabras con prefijo que el diccionario no trae completas: «ecoturistica» → «ecoturística»
    for (const w of t.split(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/)) {
      const k = w.toLowerCase(), pm = k.match(/^(eco|micro|macro|auto|multi|inter|super|bio|agro|socio|tele|mini|semi)(.{4,})$/);
      // «autoestudio»: si la palabra sin prefijo ya existe tal cual («estudio»), no hay nada que corregir
      if (!pm || vistos.has(k) || O.existe(k) || O.existe(pm[2])) continue;
      const sg = O.sugerir(pm[2]);
      if (sg && sg.tipo === "acento" && sg.lista[0]) { vistos.add(k); out.push({ mal: w, bien: capi(w, pm[1] + sg.lista[0].toLowerCase()), tipo: "acento" }); }
    }
    // Sustantivo tras artículo o «de» que sin acento es un verbo: «la nomina» → «la nómina», «equipos de computo» → «de cómputo», «el calculo» → «el cálculo»
    for (const m of t.matchAll(/(^|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ])(el|la|los|las|un|una|del|al|de|su|sus|mi|mis|cada|este|esta|primer|primera)\s+([A-Za-zñÑ]{5,})(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ])/gi)) {
      const w = m[3], k = w.toLowerCase(); if (vistos.has(k) || /^[A-ZÁÉÍÓÚÑ]/.test(w) || /^(esta|este|estas|estos|solo|como|donde|cuando|cuanto|cuanta)$/.test(k)) continue;
      const alt = esdrujula(k);
      // Solo si hay una sola forma esdrújula («cómputo», no «computó») y la palabra sin acento es un verbo conjugado (yo calculo, él nomina)
      if (alt && O.existe(k) && !SIN_ACENTO_TRAS_ARTICULO.includes(k)) { vistos.add(k); out.push({ mal: w, bien: capi(w, alt), tipo: "acento" }); }
    }
    // Al inicio de un renglón seguido de «de»: «Calculo de impuestos» → «Cálculo de impuestos» (sustantivo, no «yo calculo»)
    t.split(/\n/).forEach(l => {
      const m = l.trim().match(/^([A-Za-zñÑ]{5,})\s+de\s/); if (!m || opciones.soloAcentos) return;
      const k = m[1].toLowerCase(), alt = esdrujula(k); if (vistos.has(k) || !alt || !O.existe(k) || SIN_ACENTO_TRAS_ARTICULO.includes(k)) return;
      vistos.add(k); out.push({ mal: m[1], bien: capi(m[1], alt), tipo: "acento" });
    });
    // Primer verbo de cada renglón sin acento: «Encargue», «Me encargue», «Organize» → pasado con acento si existe
    t.split(/\n/).forEach(l => {
      const m = l.trim().match(/^((?:yo|me|nos|se|le|les)\s+)?([A-Za-zñÑ]{4,})(?:\s+(\S+))?/i); if (!m || opciones.soloAcentos) return;
      const w = m[2], k = w.toLowerCase(); if (vistos.has(k) || !/e$/.test(k) || /[áéíóú]/.test(k)) return;
      // «Corte de caja», «Reporte de ventas», «Base de datos» son sustantivos: sin pronombre, si sigue «de» no se toca
      if (!m[1] && (/^(del?|y|e|o|u|,)$/i.test(m[3] || "") || !m[3] || (/^\d/.test(m[3]) && /\b(of|the|to|and)\b/i.test(l)))) return;   // «Page 1 of 2»: es inglés, no un verbo
      if ((/^[A-ZÁÉÍÓÚÑ]/.test(m[3] || "") && !/(z|qu|gu)e$/.test(k) && !VERBOS_CV[k] && !ORTO_VERBOS[k]) || NOMBRES_ACENTO[k]) return;   // «Jose Ramon…», «Ruta Maya»: nombres, no verbos
      if (/^(este|ese|aquel|mientras|siempre|entre|desde|sobre|ante|antes|donde|cuando|porque|base|parte|clase|cliente|gente|nombre|noche|tarde|suerte|fuente|calle|detalle|paquete|equipe|ambiente|corte|reporte|soporte|ajuste|cierre|envase|mise|chile|pase|enlace|clave|frase|viaje|traje|garaje|mensaje|lenguaje|personaje|aprendizaje|hospedaje|montaje|kilometraje|porcentaje|puntaje|oleaje|equipaje|guie|fie|crie|lie|frie|rie)$/.test(k)) return;   // solo -e → -é («Encargue» → «Encargué»); «Busco» es presente y no se toca
      let con = k.slice(0, -1) + "é";
      if (!O.existe(con) && /[zg]e$/.test(k)) con = k.slice(0, -2) + (k.endsWith("ze") ? "cé" : "gué");   // «Organize» → «Organicé», «Entrege» → «Entregué»
      if (O.existe(con) && !PRESENTE[k]) { vistos.add(k); out.push({ mal: w, bien: capi(w, con), tipo: "acento" }); }
    });
  }
  return out;
}
/* Texto para avisos: «Revisa los acentos…» o «Revisa la ortografía…» según lo encontrado */
const ortoTitulo = ac => ac.some(a => a.tipo === "dedo") ? "Revisa la ortografía" : "Revisa los acentos";
const ortoLista = ac => ac.slice(0, 3).map(a => `«${a.mal}» → «${a.bien}»`).join(", ");
function corregirAcentos(texto, opciones = {}) {
  let t = String(texto || "").normalize("NFC");
  acentos(t, opciones).forEach(({ mal, bien }) => { t = t.replace(new RegExp("(^|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ])" + escRe(mal) + "(?![A-Za-zÁÉÍÓÚÜÑáéíóúüñ])", "g"), (m, p) => p + bien); });
  return t;
}
/* ¿La frase quedó cortada? (termina en preposición, artículo, conjunción o verbo en infinitivo) */
const CORTE = ["de", "del", "la", "el", "los", "las", "un", "una", "unos", "unas", "y", "e", "o", "a", "al", "en", "con", "para", "por", "que", "mi", "mis", "su", "sus", "tu", "como", "entre", "sobre", "hacia", "muy", "mas", "pero", "lo", "le", "les", "se"];
/* Infinitivos que cierran bien una frase sin decir «qué» («regresaron a comprar», «aprendí a programar», «dejaron de faltar») */
const INF_COMPLETO = ["comprar", "reservar", "regresar", "volver", "programar", "cocinar", "trabajar", "participar", "vender", "faltar", "mejorar", "crecer", "nadar", "leer",
  "escribir", "hablar", "viajar", "estudiar", "colaborar", "cooperar", "asistir", "convivir", "emprender", "ahorrar", "invertir", "manejar", "conducir", "competir", "opinar",
  "votar", "sonreir", "caminar", "correr", "llegar", "salir", "entrar", "aprender", "ayudar", "consumir", "dialogar", "negociar", "decidir", "innovar", "ganar", "funcionar",
  "operar", "egresar", "titularse", "graduarse", "integrarse", "adaptarse", "mejorarse", "repetir", "recomendar", "regresar", "renovar", "cotizar", "invertir", "descansar",
  "convivir", "cantar", "bailar", "dibujar", "investigar", "exponer", "liderar", "atender", "servir", "facturar", "cobrar", "respirar", "votar", "pagar", "donar", "volar", "hospedarse", "quedarse"];
function incompleta(texto) {
  const t = String(texto || "").trim().replace(/[,;:\-–]+$/, "");
  if (!t || /[.!?)»"]$/.test(String(texto).trim()) && !/[,;:]$/.test(String(texto).trim())) return /[,;:\-–]$/.test(String(texto).trim());
  const ult = norm(t.split(/\s+/).pop());
  // «más» al final cierra bien la frase («vendimos más»)
  if (/m[aá]s$/i.test(t) && /\b\w+(amos|imos|aron|ieron|[eéií])\s+m[aá]s$/i.test(t)) return /[,;:\-–]$/.test(String(texto).trim());
  const prev = norm(t.split(/\s+/).slice(-2, -1)[0] || "");
  if (/^un[ao]s?$/.test(ult) && /^(cada|alguna?|ninguna?|otra?|uno|una)$/.test(prev)) return /[,;:\-–]$/.test(String(texto).trim());   // «cada una», «una por una»
  // Cláusula de tiempo con infinitivo: el objeto se sobrentiende («…y revisé que cuadraran antes de entregar», «…al terminar»)
  if (/(ar|er|ir)$/.test(ult) && /\b(antes de|despues de|luego de|al|hasta|sin parar de)$/.test(norm(t.split(/\s+/).slice(0, -1).join(" ")))) return /[,;:\-–]$/.test(String(texto).trim());
  if (INF_COMPLETO.includes(ult) && (/^(a|de|para|por|sin)$/.test(prev) || (/^(y|o|e|u)$/.test(prev) && /\b(para|a|de)\s+\w+(ar|er|ir)\b/i.test(norm(t))))) return /[,;:\-–]$/.test(String(texto).trim());
  return /[,;:\-–]$/.test(String(texto).trim()) || CORTE.includes(ult) || (!!conjugar(ult) && words(t).length >= 3 && !/^(ser|estar|ir)$/.test(ult) && !NO_INF.includes(ult));
}

/* Partes del método STAR en una frase */
/* Frases hechas que parecen situación, acción o resultado pero no cuentan un hecho:
   «trabajo bien bajo presión», «trabajo en equipo», «bajo las órdenes de…» */
const FRASE_HECHA_RX = /\b(bajo (presion|estres|tension|supervision|las? ordenes?|mi cargo)|(yo )?(trabajo|me desempeno|rindo|funciono|me adapto|me organizo|cumplo|me comunico|me llevo) (muy |bastante |siempre )?(bien|mejor|excelente|duro|rapido|facilmente|perfectamente|con todos|en equipo|sin problema)|trabajo en equipo|trabajar en equipo)\b/g;
function analizarSTAR(texto) {
  const t0 = String(texto || "").trim(), autodesc = AUTODESC_RX.test(norm(t0));
  // Se analizan sin las frases hechas: no dicen qué pasó, solo cómo se describe la persona
  const t = norm(t0).match(FRASE_HECHA_RX) ? t0.replace(/\b(bajo|trabajo|trabajar|me desempeño|me desempeno|rindo|funciono|me adapto|me organizo|cumplo|me comunico|me llevo)(?:\s+(?:muy|bastante|siempre|las?|mi|en|con|sin))*\s+(presi[oó]n|estr[eé]s|tensi[oó]n|supervisi[oó]n|[oó]rdenes|cargo|bien|mejor|excelente|duro|r[aá]pido|f[aá]cilmente|perfectamente|todos|equipo|problema)\b/gi, " ") : t0;
  const n = norm(t), toks = t.toLowerCase().split(/[^a-záéíóúüñ]+/).filter(Boolean);
  // Situación también con nombre propio de empresa o lugar («En Grupo Hotelero Caribe…», «Para Coca-Cola…») o con año
  const lugarPropio = /(^|[^\wáéíóúñ])([Ee]n|[Pp]ara|[Cc]on|[Dd]urante|[Aa]nte)\s+(el\s+|la\s+|los\s+|las\s+)?[A-ZÁÉÍÓÚÑ][\wáéíóúñÁÉÍÓÚÑ&.-]+/.test(t) || /\ben (19|20)\d{2}\b/.test(t);
  const pasado = toks.filter(w => { const k = norm(w); if (NO_VERBO.includes(k)) return false; return (/[éí]$/.test(w) && w.length >= 3) || IRREG_PASADO.includes(k) || ORTO_VERBOS[k]; });
  // El presente cuenta como acción (trabajo actual), salvo en una autodescripción («Soy…, siempre cumplo…»)
  const accion = pasado.some(w => !SOLO_RESULTADO.includes(norm(w))) || (!autodesc && toks.some(w => PRESENTE[norm(w)]));
  const plural = !accion && toks.some(w => /(amos|imos)$/.test(norm(w)) && w.length > 5);
  const resultado = RESULTADO_RX.test(n) || /\b(la siguio|lo siguieron|la siguieron|nos recomend\w*|me recomend\w*|lo usan|la usan|los usan|se usa (en|desde|hoy)|repitieron|volvieron|me felicit\w*|nos felicit\w*|reconocieron|eligieron|adoptaron|(la|lo|las|los) sigue(n)? usando|quedo funcionando|quedaron funcionando|quedo estable|sin devoluciones|no se atraso ningun\w*|no hubo (citas|juntas) empalmad\w*|cumplimos)\b/.test(n);
  // Si la acción y el resultado ya están y el ejemplo es largo, el contexto está implícito («Negocié con el proveedor de pescado y bajamos 15 %»)
  const implicita = accion && resultado && words(t).length >= 11 && (tieneDato(t) || /\b(proveedor|client|huesped|pacient|quejas|del mes|equipo|jefe|gerente|compañer)/.test(n));
  return { situacion: CONTEXTO_RX.test(n) || lugarPropio || implicita, accion, resultado, dato: tieneDato(t), plural };
}

/* Consejos para el ejemplo de una habilidad blanda.
   Devuelve { star:{situacion,accion,resultado,dato}, nivel:0-3, tips:[{clave,msg,verbos?}] } */
/* ---------- Lenguaje informal: lo que un reclutador no espera leer en un CV ----------
   Devuelve [{ tipo, texto, sug }] con lo encontrado. tipo: risa | emoji | abrev | coloquial | groseria | desinteres | grito */
const INF_ABREV = { q: "que", xq: "porque", pq: "porque", porq: "porque", xk: "porque", pk: "porque", tmb: "también", tb: "también", tmbn: "también", tambn: "también",
  pa: "para", pal: "para el", d: "de", bn: "bien", dnd: "donde", xfa: "por favor", porfa: "por favor", plis: "por favor", pls: "por favor", nd: "nada", ntp: "no te preocupes", tqm: "",
  nose: "no sé", nomas: "solo", nomás: "solo", ps: "", pss: "", ora: "ahora", toy: "estoy", tons: "entonces", ntons: "entonces", vdd: "verdad", info: "información", admin: "Administración", uni: "universidad", prepa: "preparatoria", depa: "departamento", cel: "celular", compu: "computadora", profe: "profesor(a)" };
const INF_COLOQ = ["un buen de", "un chorro de", "un montón de cosas", "bien padre", "wey", "wei", "guey", "güey", "neta", "chido", "chida", "chidos", "chidas", "bro", "compa", "compas", "chamba", "chambear", "chambeando", "padrísimo", "padrisimo", "chale", "ahuevo", "osea", "o sea", "equis", "chafa", "chavo", "chava", "chavos", "morra", "morro", "morros", "talacha", "a todo dar", "machin", "bien perro", "perrón", "perron", "chingon", "chingón", "y pues", "bueno pues", "pues nada", "nmms", "alv", "ntc", "ptm", "tqm", "chévere", "bacán", "nel", "va que va", "sale y vale"];
const INF_GROS = ["pedo", "verga", "vergas", "chingar", "chingada", "chingadera", "cabron", "cabrón", "pinche", "puto", "puta", "mames", "mamada", "mamadas", "culero", "pendejo", "pendeja", "pendejada", "joder", "mierda", "carajo", "cagar", "cagada", "hueva", "weva", "flojera", "valer madre", "vale madre", "me vale"];
const INF_DESINTERES = [/\by ya\s*([,.;]|$)/, /\blo (que|q|k) sea\b/, /\b(que|q|k) paguen bien\b/, /\bpor hacer\b/, /\bpa(ra)? pasar (la|el) (materia|clase|parcial|cuatri)\b/, /\bnomas? pa\b/, /\bpor (pura )?obligacion\b/, /\bme obligaron\b/, /\bpor el dinero\b/, /\bsolo por (la )?(calificacion|calif|materia)\b/, /\blo que caiga\b/, /\bdonde sea\b/, /\bmientras (encuentro|consigo) algo\b/, /\bno me importa\b/, /\bme da igual\b/, /\bni modo\b/];
const INF_RISA = /\b(ja(ja)+j?|je(je)+j?|ji(ji)+j?|jsjs\w*|xd+|lol|lmao|haha\w*|jaj\w*)\b/i;
const EMOJI_RX = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]|:\)|:\(|:v|:p|;\)|<3|:3|:D\b/u;
function informal(t) {
  // «Q. Roo», «Q.R.» y similares son el estado, no la abreviatura de «que»
  const o = String(t || "").replace(/\bq\.?\s*r(oo|\.)?(?=$|[\s,.;)])/gi, "Quintana Roo"), n = norm(o), out = [], ya = new Set();
  const push = (tipo, texto, sug = "") => { const k = tipo + norm(texto); if (!ya.has(k)) { ya.add(k); out.push({ tipo, texto, sug }); } };
  if (!o.trim() || /@|https?:|www\./.test(o)) return out;
  let m;
  if ((m = o.match(INF_RISA))) push("risa", m[0]);
  if ((m = o.match(EMOJI_RX))) push("emoji", m[0]);
  for (const w of o.split(/[^\wáéíóúüñÁÉÍÓÚÜÑ]+/).filter(Boolean)) {
    const k = w.toLowerCase();
    // Abreviaturas de chat: solo si están en minúsculas (para no confundir siglas como «PA» o «D»)
    const capital = w.length >= 4 && w === w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() && !["Mate", "Info", "Toy", "Pos"].includes(w);
    if (INF_ABREV[k] !== undefined && (w === k || capital) && !(k === "info" || k === "ok")) push("abrev", w, INF_ABREV[k]);
  }
  INF_COLOQ.forEach(x => { if (new RegExp("(^|[^a-z])" + norm(x) + "($|[^a-z])").test(n)) push("coloquial", x); });
  INF_GROS.forEach(x => { if (new RegExp("(^|[^a-z])" + norm(x) + "($|[^a-z])").test(n)) push("groseria", x); });
  INF_DESINTERES.forEach(rx => { const mm = n.match(rx); if (mm) push("desinteres", o.substr(mm.index, mm[0].length)); });
  if (/([!?¡¿])\1{1,}/.test(o)) push("grito", (o.match(/([!?¡¿])\1{1,}/) || [""])[0]);
  if ((m = o.match(/\b\w*([a-záéíóúñ])\1{3,}\w*\b/i))) push("grito", m[0]);
  // Todo en mayúsculas cuenta como «gritar» solo en un renglón con oraciones largas; los títulos de sección
  // («CONOCIMIENTOS Y HABILIDADES TÉCNICAS», «EXPERIENCIA LABORAL:») y los nombres en mayúsculas son normales en un CV
  o.split("\n").forEach(l => { const L = l.trim(); if (L.length > 12 && L === L.toUpperCase() && /[A-ZÁÉÍÓÚÑ]{4,}/.test(L) && words(L).length > 8 && !/:$/.test(L)) push("grito", recorta(L, 30)); });
  return out;
}
/* Versión corregida: cambia abreviaturas por la palabra completa y quita risas y emojis (lo demás lo debe reescribir la persona) */
function formalizar(t) {
  let o = String(t || "").replace(new RegExp(INF_RISA.source, "gi"), "").replace(new RegExp(EMOJI_RX.source, "gu"), "").replace(/([!?¡¿])\1+/g, "$1");
  o = o.replace(/[\wáéíóúüñ]+/g, w => INF_ABREV[w] !== undefined && w === w.toLowerCase() && !["info", "ok"].includes(w) ? INF_ABREV[w] : w);
  // Renglón por renglón: cada actividad se queda en su línea
  return o.split("\n").map(l => l.replace(/\s+([,.;:])/g, "$1").replace(/[ \t]{2,}/g, " ").replace(/^[ \t,]+|[ \t,]+$/g, "")).join("\n").replace(/^\n+|\n+$/g, "");
}
const INF_MSG = { risa: "risas (jaja, xD)", emoji: "emojis", abrev: "abreviaturas de chat", coloquial: "palabras coloquiales", groseria: "groserías", desinteres: "frases que suenan a desinterés", grito: "signos o letras repetidas" };
function informalMsg(lst) {
  const tipos = [...new Set(lst.map(x => x.tipo))];
  const ej = lst.slice(0, 3).map(x => x.sug ? `«${x.texto}» → «${x.sug}»` : `«${x.texto}»`).join(", ");
  return `${ej}. Un CV se escribe en tono profesional: sin ${tipos.map(t => INF_MSG[t]).join(", ")}.`;
}
/* Nombre oficial de marcas y herramientas («tiktok» → «TikTok»): primero el catálogo de herramientas, luego una lista de marcas comunes */
const MARCAS_EXTRA = ["Microsoft Office", "TikTok", "ChatGPT", "WhatsApp", "WhatsApp Business", "LinkedIn", "YouTube", "Instagram", "Facebook", "CapCut", "HubSpot", "WordPress", "AutoCAD", "SolidWorks", "CONTPAQi", "QuickBooks", "Power BI", "PowerPoint", "OneDrive", "SharePoint", "Google Drive", "Google Ads", "Google Analytics", "Meta Business Suite", "Mailchimp", "Shopify", "Photoshop", "Illustrator", "Premiere Pro", "After Effects", "InDesign", "Lightroom", "Figma", "Canva", "Notion", "Trello", "Asana", "Slack", "Zoom", "Microsoft Teams", "Opera PMS", "Micros", "SAP", "Salesforce", "Excel", "Word", "Outlook", "Gemini", "Copilot", "Claude", "Midjourney", "Perplexity", "Python", "JavaScript", "HTML", "CSS", "SQL", "MySQL", "Java", "C#", "C++", "PHP", "GitHub", "Git", "Arduino", "Raspberry Pi", "Linux", "Windows", "macOS", "Android", "iOS", "X (Twitter)", "Pinterest", "Snapchat", "Twitch", "Spotify", "Waze", "Uber", "DiDi", "Amazon", "Mercado Libre", "Booking", "Expedia", "Airbnb", "TripAdvisor", "Sabre", "Amadeus", "Fidelio", "Aspel", "Aspel COI", "Aspel NOI", "Aspel SAE", "Bind ERP", "Odoo", "Tableau", "Looker Studio", "Google Sheets", "Google Docs", "Google Forms", "Google Workspace", "Microsoft 365", "Office"];
function marca(v) {
  const t = String(v || "").trim(), k = norm(t).replace(/[\s.-]+/g, "");
  if (!t) return t;
  const cat = [...Object.values(CV_CONFIG.herramientas || {}).flat(), ...MARCAS_EXTRA];
  const hit = cat.find(x => norm(x).replace(/[\s.-]+/g, "") === k);
  return hit || t;
}
/* Ciudad con su estado: «Cancún» → «Cancún, Q. Roo». Devuelve { texto, falta } (falta = no se pudo saber el estado) */
const ESTADO_DE = { "Cancún": "Q. Roo", "Playa del Carmen": "Q. Roo", "Tulum": "Q. Roo", "Cozumel": "Q. Roo", "Chetumal": "Q. Roo", "Isla Mujeres": "Q. Roo", "Puerto Morelos": "Q. Roo", "Bacalar": "Q. Roo", "Holbox": "Q. Roo", "Puerto Aventuras": "Q. Roo", "Akumal": "Q. Roo", "Leona Vicario": "Q. Roo", "Felipe Carrillo Puerto": "Q. Roo", "José María Morelos": "Q. Roo", "Kantunilkín": "Q. Roo", "Mérida": "Yucatán", "Valladolid": "Yucatán", "Progreso": "Yucatán", "Tizimín": "Yucatán", "Campeche": "Campeche", "Ciudad del Carmen": "Campeche", "Villahermosa": "Tabasco", "Monterrey": "Nuevo León", "Guadalajara": "Jalisco", "Puebla": "Puebla", "Querétaro": "Querétaro", "Oaxaca": "Oaxaca", "Veracruz": "Veracruz", "Xalapa": "Veracruz", "Tuxtla Gutiérrez": "Chiapas", "San Cristóbal de las Casas": "Chiapas", "Toluca": "Estado de México", "León": "Guanajuato", "Morelia": "Michoacán", "Acapulco": "Guerrero", "Tijuana": "Baja California", "Hermosillo": "Sonora", "Chihuahua": "Chihuahua" };
function ciudadEstado(v) {
  let t = titulo(String(v || "").trim(), { lugares: true }).replace(/,\s*Quintana Roo$/, ", Q. Roo");
  if (!t) return { texto: "", falta: false };
  if (/^(CDMX|Ciudad de México)$/.test(t)) return { texto: "Ciudad de México", falta: false };
  if (t.includes(",")) return { texto: t, falta: false };
  const k = Object.keys(ESTADO_DE).find(c => norm(c) === norm(t));
  return k ? { texto: `${k}, ${ESTADO_DE[k]}`, falta: false } : { texto: t, falta: true };
}
/* Herramientas del catálogo que aparecen en un texto («Manejo de Excel intermedio» → ["Excel"]) */
function herramientasEn(t) {
  // Faltas comunes al escribir marcas («Meta bussines suit», «Power Bi», «Exel», «Autocad»)
  const n = " " + norm(t).replace(/\b(paqueteria( de)?|ms|microsoft)? ?office( 365)?\b|\bmicrosoft 365\b/g, " microsoft office ").replace(/\b(tablas dinamicas|buscarv|xlookup|vba|power query)\b/g, " $1 excel ").replace(/\bbus+ine+s+\b/g, "business").replace(/\bbusiness suit\b/g, "business suite").replace(/\bexc?ell?\b/g, "excel").replace(/[^a-z0-9+#]+/g, " ") + " ";
  const cat = [...new Set([...Object.values(CV_CONFIG.herramientas || {}).flat(), ...MARCAS_EXTRA])];
  return cat.filter(x => { const k = norm(x).replace(/[^a-z0-9+#]+/g, " ").trim(); return k.length >= 2 && n.includes(" " + k + " "); })
    .filter((x, i, a) => !a.some(y => y !== x && norm(y).includes(norm(x)) && norm(y).length > norm(x).length));   // «Power BI» gana a «BI»
}
/* Teléfonos de relleno: 1234567, 0000000, 9999999 */
const telRelleno = t => { const d = String(t || "").replace(/\D/g, "").slice(-7); return /^(\d)\1{6}$/.test(d) || "0123456789".includes(d) || "9876543210".includes(d); };

/* Detecta ejemplos que no tienen sentido como logro: un resultado negativo («aumenté las quejas»)
   o un incidente personal («me caí») contado como si fuera un mérito. */
const NEG_RX = "da[nñ]os?|perdidas?|errores|quejas|reclamos|reclamaciones|accidentes?|lesion(es)?|retrasos?|faltas|ausencias|multas?|deudas?|mermas?|rotacion|conflictos?|problemas|fallas|desperdicios?|devoluciones|cancelaciones|costos|gastos|riesgos";
const POS_RX = "ventas|clientes|satisfaccion|ingresos|calidad|productividad|asistencia|seguidores|alcance|calificaci[oa]n(es)?|ganancias|utilidades|reservaciones|eficiencia|resultados|confianza";
function incoherencia(t) {
  const o = String(t || "").normalize("NFC"), n = norm(o), cita = m => `«${o.substr(m.index, m[0].length).trim()}»`;
  let m = n.match(new RegExp("\\b(aument|increment|elev|subi\\b|duplique|tripl|multiplic|multipliq|provoq|caus|ocasion)\\S*\\s+(?:\\S+\\s+){0,3}?(" + NEG_RX + ")\\b"));
  if (m) return `${cita(m)} es un resultado negativo: un reclutador lo leería como un problema, no como un logro.`;
  m = n.match(new RegExp("\\b(reduj|disminu|baje\\b|perdi\\b|bajo\\b)\\S*\\s+(?:\\S+\\s+){0,3}?(" + POS_RX + ")\\b(?!\\s+(perdid|cancelad|negativ|devuelt))"));
  if (m) return `${cita(m)} suena a que algo empeoró: un logro debe mostrar una mejora.`;
  m = n.match(/\bme (cai|tropece|lastime|lesione|golpee|dormi|enferme|desmaye|despidieron|corrieron|regan\w*|suspendieron|accidente|quede dormid[oa])\b/);
  if (m) return `${cita(m)} es un incidente personal, no una acción que demuestre una habilidad.`;
  if (/\b(borrach|cruda|peda\b|videojueg|mi personaje|subi de nivel)/.test(n)) return "Este ejemplo no parece de un contexto profesional o escolar.";
  return "";
}
function coachBlanda(texto, habilidad, ctx = {}) {
  const t = String(texto || "").replace(/\s+/g, " ").trim(), n = norm(t), g = BLANDAS_GUIA[habilidad] || {};
  const star = analizarSTAR(t), tips = [];
  // «Me llevo bien con todos» describe cómo eres; no cuenta como acción si no hay un resultado concreto
  if (AUTODESC_RX.test(norm(t)) && !star.resultado) star.accion = false;
  const inc = t ? incoherencia(t) : "";
  if (inc) { star.resultado = false; star.dato = false; tips.push({ clave: "incoherente", msg: "🤔 " + inc }); }
  const nivel = Math.min(inc ? 1 : 3, (star.situacion ? 1 : 0) + (star.accion ? 1 : 0) + (star.resultado ? 1 : 0));
  if (!t) return { star, nivel: 0, tips };
  const nw = words(t).length;
  if (incompleta(t)) tips.push({ clave: "incompleta", msg: `Tu frase parece incompleta: termina en «${t.split(/\s+/).pop()}». ¿${conjugar(norm(t.split(/\s+/).pop())) ? "Qué" : "Qué sigue"}? Termina la idea y di cómo acabó.` });
  const ac = acentos(t);
  if (ac.length) tips.push({ clave: "ortografia", msg: `${ortoTitulo(ac)}: ${ortoLista(ac)}.`, fixAcentos: corregirAcentos(t) });
  const repite = habilidad && n.includes(norm(habilidad)) && nw < 9;
  if (AUTODESC_RX.test(n) || repite) tips.push({ clave: "autodescripcion", msg: `Eso describe cómo eres, pero el reclutador necesita una prueba. ${g.pregunta || "Cuéntame una situación real."}` });
  else if (nw < 5) tips.push({ clave: "star", msg: `Cuéntamelo con un poco más de detalle. ${g.pregunta || ""}` });
  const abs = n.match(ABSOLUTOS_RX);
  if (abs) tips.push({ clave: "absolutos", msg: `«${abs[1]}» suena a exageración y no se puede comprobar. Elige UNA situación real; un solo caso concreto vale más.` });
  if (!star.situacion && nw >= 3) tips.push({ clave: "star", msg: ctx.exp ? "📍 ¿Dónde o cuándo pasó? Por ejemplo: «En mi puesto de…», «En el cierre de mes…», «Con el cliente más importante del área…»." : "📍 ¿Dónde o cuándo pasó? Por ejemplo: «En mi estadía en…», «En el proyecto integrador…», «Durante la temporada alta…»." });
  if (star.plural) tips.push({ clave: "plural", msg: "Cuentas lo que lograron en equipo. ¿Qué hiciste tú, exactamente?", verbos: g.verbos });
  else if (!star.accion && nw >= 3) tips.push({ clave: "star", msg: `🛠️ ¿Qué hiciste tú? Empieza con un verbo, por ejemplo: ${(g.verbos || ["Coordiné", "Resolví"]).slice(0, 3).map(v => "«" + v + "…»").join(", ")}.`, verbos: g.verbos });
  if (!star.resultado && nw >= 3) tips.push({ clave: "star", msg: `🏆 ¿Cómo terminó? ${g.resultado || "¿Qué se logró gracias a ti?"}` });
  if (nivel >= 2 && g.pistas && !g.pistas.some(p => n.includes(p))) tips.push({ clave: "blandas", msg: `¿Este ejemplo muestra ${habilidad.toLowerCase()}? Haz visible ${g.foco}.` });
  if (nw > 35) tips.push({ clave: "larga", msg: "Resúmelo en una sola línea: situación, acción y resultado." });
  if (nivel === 3 && !star.dato) tips.push({ clave: "sinNumeros", opcional: true, msg: "Si sabes una cifra (personas, minutos, %), agrégala y será aún más fuerte. Si no la sabes, así está perfecto: no inventes datos." });
  return { star, nivel: incompleta(t) ? Math.min(nivel, 1) : nivel, tips };
}

/* Preguntas para pedir números según el verbo de la actividad */
const PIDE_DATO = [
  [/^(atend|asesor|orient|recib)/, "¿A cuántas personas, y cada cuánto? Ej.: «Atendí a 30 huéspedes al día»."],
  [/^(vend|cobr)/, "¿Cuánto o cuántas unidades, y en qué tiempo? Ej.: «Vendí 120 productos en 2 días»."],
  [/^(capacit|ensen|imparti)/, "¿A cuántas personas capacitaste? Ej.: «Capacité a 12 personas de nuevo ingreso»."],
  [/^(gestion|administr|manej)/, "¿Cuántas cuentas, proyectos o qué presupuesto? Ej.: «Gestioné 2 cuentas de Instagram»."],
  [/^(elabor|disen|cre|redact|produj|edit|public)/, "¿Cuántos documentos, piezas o publicaciones? Ej.: «Diseñé 15 piezas al mes»."],
  [/^(organic|coordin|plane|dirig)/, "¿Cuántas personas, asistentes o eventos? Ej.: «Organicé 3 eventos de 150 asistentes»."],
  [/^(reduj|aument|mejor|ahorr|optimic)/, "¿En cuánto: porcentaje, minutos o pesos? Ej.: «Reduje 20 % el tiempo de espera»."],
  [/^(registr|captur|archiv|actualic|digitalic|revis|verific|control)/, "¿Cuántos registros o documentos? Ej.: «Registré 200 facturas al mes»."]
];

/* Consejos para una línea de actividad (experiencia o proyecto).
   ctx: { actual:bool } → [{clave, msg, verbos?, fix?:{label,nuevo}, opcional?}] por prioridad */
function coachLinea(linea, ctx = {}) {
  const t = sinVineta(String(linea || "").trim()).trim(), out = [];
  if (!t) return out;
  if (/…|\.\.\./.test(t)) { out.push({ clave: "incompleta", msg: "Cambia «…» por lo que hiciste exactamente: qué preparabas, a quién atendías o cuántos eran." }); return out; }
  const p = primera(t), np = norm(p), n = norm(t), nw = words(t).length;
  const resto = t.slice(p.length).replace(/^\s+/, "");
  const conResto = (verbo, prep) => {
    let r = resto;
    if (prep === undefined) r = r.replace(/^(de la|de los|de las)\s+/i, m => m.slice(3)).replace(/^del\s+/i, "el ").replace(/^de\s+/i, "");
    else if (prep === "a") r = r.replace(/^(de|a)\s+(la|los|las)\s+/i, "a $2 ").replace(/^(del|al)\s+/i, "al ").replace(/^(de|a)\s+/i, "a ");
    else if (prep === "de") r = r.replace(/^(del|de)\s+/i, m => m.toLowerCase());
    return (verbo + " " + r).trim();
  };
  const p1 = primeraPersona(p);
  if (p1 && !/^yo$/i.test(p)) { const v = ctx.actual ? aPresente(p1) : (ctx.actual === false && PRESENTE[norm(p1)] ? PRESENTE[norm(p1)] : p1); out.push({ clave: "tercera", msg: `«${p}» suena a que lo hizo otra persona. En tu CV habla de ti, en primera persona: «${v}».`, fix: { label: `Cambiar a «${v}…»`, nuevo: v + t.slice(p.length) } }); }
  else if (/^yo$/i.test(p)) out.push({ clave: "debiles", msg: "No hace falta «Yo»: empieza directo con el verbo.", fix: { label: "Quitar «Yo»", nuevo: (k => ORTO_VERBOS[k] ? ORTO_VERBOS[k] + resto.slice(primera(resto).length) : cap(resto))(norm(primera(resto))) } });
  else if (DEBILES.some(d => n.startsWith(norm(d)))) out.push({ clave: "debiles", msg: "«Responsable de» o «Apoyo en» describen el puesto, no lo que lograste. Empieza con una acción:", verbos: true });
  // En un trabajo actual «Diseño 20 publicaciones» es el verbo «diseño» (no el sustantivo): solo es sustantivo si sigue «de» («Diseño de…»)
  else if (NOMINAL[np] && !(ctx.actual && norm(aPresente(NOMINAL[np][0])) === np && !/^(de|del)\b/i.test(resto))) { const [v0, prep] = NOMINAL[np], v = ctx.actual ? aPresente(v0) : v0; const nuevo = conResto(v, prep); out.push({ clave: "nominal", msg: "Empieza con un verbo en primera persona: dice lo que hiciste tú.", fix: { label: `Cambiar a «${nuevo.split(" ").slice(0, 4).join(" ")}…»`, nuevo } }); }
  else if (conjugar(p) && words(t).length > 1) { const v = ctx.actual ? aPresente(conjugar(p)) : conjugar(p); const nuevo = (v + " " + resto).trim(); out.push({ clave: "infinitivo", msg: `«${p}» suena a lista de funciones. Mejor en primera persona: «${v}».`, fix: { label: `Cambiar a «${v}…»`, nuevo } }); }
  else if (PRESENTE[np] && ctx.actual === false) { const v = PRESENTE[np]; out.push({ clave: "tiempo", msg: `Esta experiencia ya terminó: usa pasado, «${v}» en lugar de «${p}».`, fix: { label: `Cambiar a «${v}…»`, nuevo: (v + " " + resto).trim() } }); }
  else if (ORTO_VERBOS[np] && p !== ORTO_VERBOS[np]) out.push({ clave: "ortografia", msg: `Falta el acento: «${ORTO_VERBOS[np]}».`, fix: { label: `Corregir a «${ORTO_VERBOS[np]}»`, nuevo: ORTO_VERBOS[np] + t.slice(p.length) } });
  if (incompleta(t)) out.push({ clave: "incompleta", msg: `La línea parece cortada (termina en «${t.split(/\s+/).pop()}»). Termina la idea.` });
  const ac = acentos(t).filter(a => !out.some(o => o.clave === "ortografia"));
  if (ac.length) out.push({ clave: "ortografia", msg: `${ortoTitulo(ac)}: ${ortoLista(ac)}.`, fix: { label: ac.some(a => a.tipo === "dedo") ? "Corregir ortografía" : "Corregir acentos", nuevo: corregirAcentos(t) } });
  const abs = n.match(ABSOLUTOS_RX);
  if (abs) out.push({ clave: "absolutos", msg: `«${abs[1]}» suena a exageración. Describe lo que hacías normalmente, con un dato si lo tienes.` });
  const g = GENERICAS.find(x => n.includes(norm(x)));
  if (g) out.push({ clave: "genericas", msg: `«${g}» aparece en casi todos los CV. ¿Qué hiciste que lo demuestre?` });
  if (nw > 30) out.push({ clave: "larga", msg: `Llevas ${nw} palabras. Intenta dejarlo en una línea (unas 20).` });
  else if (nw <= 2) out.push({ clave: "corta", msg: "Muy breve. Agrega qué o para quién: «Atendí clientes» → «Atendí a huéspedes en la recepción del hotel»." });
  if (!tieneDato(t)) {
    const pide = (PIDE_DATO.find(([rx]) => rx.test(norm(out.find(o => o.fix) ? out.find(o => o.fix).fix.nuevo : t))) || [, "¿Cuántos, cada cuánto o para cuántas personas? Ej.: «Atendí a 30 clientes al día»."])[1];
    out.push({ clave: "sinNumeros", opcional: true, msg: `${pide} Si no lo sabes, déjalo así: no inventes datos.` });
  }
  return out;
}
/* Compatibilidad: alertas simples por línea */
const alertasLinea = (linea, ctx) => coachLinea(linea, ctx);

/* Repetición de verbos entre líneas */
function verbosRepetidos(lineas) {
  const c = {};
  lineas.map(primera).filter(Boolean).forEach(v => { const k = norm(v); c[k] = c[k] || { v, n: 0 }; c[k].n++; });
  return Object.values(c).filter(x => x.n >= 3 || (x.n >= 2 && lineas.length <= 3)).map(x => x.v);
}

/* Reemplaza el inicio débil de una línea por un verbo */
function cambiarInicio(linea, verbo) {
  const t = sinVineta(String(linea || "").trim()).trim(), n = norm(t);
  const d = DEBILES.slice().sort((a, b) => b.length - a.length).find(x => n.startsWith(norm(x)));
  let resto = t;
  if (d) resto = t.slice(d.length).replace(/^[\s:,\-]+/, "");
  else { const p = primera(t), np = norm(p); if (NOMINAL[np] || conjugar(p) || PRESENTE[np] || ORTO_VERBOS[np] || /^yo$/i.test(p) || (/[éí]$/.test(p) && words(t).length > 1)) resto = t.slice(p.length).replace(/^\s+/, ""); }
  if (resto) resto = resto.charAt(0).toLowerCase() + resto.slice(1);
  // «Apoyo en cocina fría» + «Elaboré» → «Elaboré … en cocina fría»: se conserva el área y el «…» pide decir qué hizo exactamente
  if (d && resto && !/^(el|la|los|las|lo|un|una|unos|unas|a|al|del|de|que|con|\d)\b/i.test(resto)) return corregirAcentos(`${verbo} … en ${resto}`);
  return corregirAcentos((verbo + " " + resto).trim());
}

/* ---------- Normalización de escritura ---------- */
const MINUS = ["de", "del", "la", "las", "los", "y", "e", "en", "el", "a", "al", "por", "para", "con", "mi", "mis", "su", "sus", "tu"];
/* Nombres propios comunes con acento (solo si se escribieron sin él) e idiomas */
const NOMBRES_ACENTO = { maria: "María", jose: "José", jesus: "Jesús", andres: "Andrés", ramon: "Ramón", ruben: "Rubén", adrian: "Adrián", julian: "Julián", sebastian: "Sebastián", martin: "Martín",
  ivan: "Iván", hector: "Héctor", oscar: "Óscar", cesar: "César", victor: "Víctor", raul: "Raúl", ines: "Inés", monica: "Mónica", veronica: "Verónica", sofia: "Sofía", lucia: "Lucía",
  angeles: "Ángeles", efrain: "Efraín", joaquin: "Joaquín", agustin: "Agustín", fermin: "Fermín", nicolas: "Nicolás", tomas: "Tomás", matias: "Matías", simon: "Simón", ramirez: "Ramírez",
  gonzalez: "González", rodriguez: "Rodríguez", hernandez: "Hernández", martinez: "Martínez", lopez: "López", perez: "Pérez", sanchez: "Sánchez", gomez: "Gómez", diaz: "Díaz", fernandez: "Fernández",
  garcia: "García", jimenez: "Jiménez", vazquez: "Vázquez", alvarez: "Álvarez", gutierrez: "Gutiérrez", chavez: "Chávez", dominguez: "Domínguez", suarez: "Suárez", ruiz: "Ruiz", munoz: "Muñoz", nunez: "Núñez", ibanez: "Ibáñez", peña: "Peña", pena: "Peña" };
/* Nombres y apellidos: solo se ajustan mayúsculas, nunca acentos (deben quedar como en el acta de nacimiento) */
/* Nombre de persona: cada palabra con mayúscula inicial («maria de los angeles PEREZ» → «Maria de los Angeles Perez»);
   las partículas (de, del, la, los, las, y) van en minúscula. No se agregan ni quitan acentos. */
function nombrePropio(s) {
  return String(s || "").replace(/\s+/g, " ").trim().split(" ").map((w, i) => {
    const l = w.toLocaleLowerCase("es");
    if (i && ["de", "del", "la", "las", "los", "y", "e", "da", "van", "von"].includes(l)) return l;
    // Respeta mayúsculas intermedias escritas a propósito («McDonald», «DeLeón»); corrige todo-minúsculas y todo-mayúsculas
    if (w !== l && w !== w.toLocaleUpperCase("es") && w.charAt(0) === w.charAt(0).toLocaleUpperCase("es")) return w;
    // Partes unidas por guion o apóstrofo también llevan mayúscula («O'Connor», «Pérez-Canul»)
    return l.replace(/(^|['’-])(\p{L})/gu, (m, a, b) => a + b.toLocaleUpperCase("es"));
  }).join(" ");
}
const IDIOMAS_ACENTO = { ingles: "Inglés", frances: "Francés", aleman: "Alemán", portugues: "Portugués", japones: "Japonés", italiano: "Italiano", chino: "Chino", mandarin: "Mandarín", coreano: "Coreano", maya: "Maya", ruso: "Ruso", arabe: "Árabe", espanol: "Español", "lengua de senas mexicana": "Lengua de Señas Mexicana", lsm: "Lengua de Señas Mexicana" };
const idiomaPropio = s => IDIOMAS_ACENTO[norm(s).trim()] || titulo(s);
/* Objetivo vago («lo que sea», «de todo»…) */
const OBJ_VAGO = /\b(lo que sea|lo que haya|cualquier( cosa| puesto| trabajo| area)?|de todo|no se|no lo se|algo de|ninguno|nada|lo que salga|donde sea|el que sea)\b/;
const objetivoVago = s => /^\s*x\s*$/i.test(s) || OBJ_VAGO.test(norm(formalizar(s))) || INF_DESINTERES.some(rx => rx.test(norm(s))) || words(s).length < 1;
const LUGARES = { "q.roo": "Q. Roo", "q.r.": "Q. Roo", "q. r.": "Q. Roo", cancun: "Cancún", merida: "Mérida", mexico: "México", "playa del carmen": "Playa del Carmen", "q. roo": "Q. Roo", "q roo": "Q. Roo", qroo: "Q. Roo", "quintana roo": "Quintana Roo", yucatan: "Yucatán", "ciudad de mexico": "Ciudad de México", cdmx: "CDMX", tulum: "Tulum", "isla mujeres": "Isla Mujeres", cozumel: "Cozumel", chetumal: "Chetumal", "puerto morelos": "Puerto Morelos" };
const SIGLAS = ["sectur", "sedetus", "sedetur", "semarnat", "conagua", "sedena", "semar", "capa", "implan", "fiscalia", "upqroo", "uvm", "unid", "itcancun", "conanp", "profepa", "cofepris", "sct", "sict", "inm", "sre", "stps", "oxxo", "imss", "issste", "sat", "cfe", "pemex", "inegi", "ado", "dhl", "ups", "kfc", "bbva", "hsbc", "ihg", "rh", "ti", "ut", "uqroo", "unam", "ipn", "sep", "seq", "conalep", "cecyte", "cbtis", "cetis", "dif", "fonatur", "profeco", "infonavit", "fovissste", "coparmex", "canaco", "canirac", "asur", "cdmx", "tsu", "pyme", "pymes", "ong", "iva", "isr", "erp", "crm", "seo", "sem", "kpi", "kpis", "nom"];
function titulo(s, { lugares = false } = {}) {
  let t = String(s || "").replace(/\s+/g, " ").trim();
  if (!t) return t;
  const todoMin = t === t.toLowerCase(), todoMay = t === t.toUpperCase() && /[A-ZÁÉÍÓÚÑ]{4,}/.test(t);
  if (todoMin || todoMay) t = t.toLowerCase().split(" ").map((w, i) => i && MINUS.includes(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  if (lugares) {
    Object.entries(LUGARES).sort((a, b) => b[0].length - a[0].length).forEach(([k, v]) => { t = t.replace(new RegExp("(^|[\\s,])" + escRe(k) + "(?=$|[\\s,.])", "gi"), (m, pre) => pre + v); });
    // «Cancún Q. Roo» → «Cancún, Q. Roo»: ciudad y estado siempre separados por coma
    t = t.replace(/([^\s,])\s+(Q\. Roo|Quintana Roo|Yucatán|Campeche|Chiapas|Tabasco|CDMX)$/, "$1, $2");
  }
  // Siglas conocidas siempre en mayúsculas (OXXO, IMSS, SAT…); lo que la persona escribió en mayúsculas se respeta
  t = t.replace(/[A-Za-zÁÉÍÓÚÑáéíóúñ]+/g, w => SIGLAS.includes(norm(w)) && !(w.length <= 2 && MINUS.includes(w.toLowerCase())) ? w.toUpperCase() : w);
  return t;
}
/* Viñetas pegadas desde Word o Canva («• », «- », «1. », «a) ») se quitan: el CV pone las suyas */
const VINETA_RX = /^(?:[\s•·●▪■□◦‣○◆◇*\-–—>»✓✔✅➢➤►▶→]+|\(?(?:\d{1,2}|[a-hA-H])[.)]\s+)+/;
const sinVineta = s => String(s || "").replace(VINETA_RX, "");
const oracion = s => { const t = sinVineta(String(s || "").replace(/\s+/g, " ").trim()).trim().replace(/[.;]+$/, ""); return t ? cap(t) : t; };
/* Separa un texto en renglones: saltos de línea y viñetas pegadas en una misma línea («Atendí… • Cobré…») */
const lineas = s => String(s || "").split(/\n|\s[•●▪■◦‣➢➤►]\s/).map(oracion).filter(Boolean);
const DOMINIOS = { gmial: "gmail", gmal: "gmail", gmai: "gmail", gamil: "gmail", gnail: "gmail", gmaill: "gmail", hotmial: "hotmail", hotmal: "hotmail", hotmai: "hotmail", hormail: "hotmail", outlok: "outlook", outloo: "outlook", yaho: "yahoo", yahho: "yahoo", utcancun: "utcancun" };
function correoSugerido(c) {
  const m = String(c || "").trim().toLowerCase().match(/^([^@\s]+)@([^@\s]+)$/); if (!m) return "";
  let [, u, d] = m; const partes = d.split(".");
  partes[0] = DOMINIOS[partes[0]] || partes[0];
  let tld = partes.slice(1).join(".");
  tld = tld.replace(/^(con|cm|comm|co|cpm|vom|om)$/, "com").replace(/^com\.(mz|xm)$/, "com.mx");
  if (!tld && /^(gmail|hotmail|outlook|yahoo)$/.test(partes[0])) tld = "com";
  const s = `${u}@${partes[0]}${tld ? "." + tld : ""}`;
  return s !== String(c).trim().toLowerCase() ? s : "";
}
function normalizarLink(v) {
  let t = String(v || "").trim(); if (!t) return t;
  if (/^(www\.|linkedin\.com|[a-z0-9-]+\.[a-z]{2,})/i.test(t)) t = "https://" + t;
  return t.replace(/^http:\/\//i, "https://");
}
/* Categoría de una herramienta (para agruparlas en el CV) */
const IA_RX = /\b(ia|ai|gpt|chatgpt|copilot|gemini|claude|midjourney|perplexity|dall.?e|meta ai|inteligencia artificial|notebooklm|deepseek)\b/i;
function categoriaDe(h) {
  const n = norm(h);
  for (const [c, lst] of Object.entries(CV_CONFIG.herramientas)) if (lst.some(x => norm(x) === n)) return c;
  if (IA_RX.test(h)) return "Inteligencia artificial";
  return "Otras";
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
// Títulos con letras espaciadas de Canva («S O B R E M Í», «E X P E R I E N C I A L A B O R A L»): se comparan sin espacios
const espaciado = n => /^(\S\s){3,}\S$/.test(n);
const esTitulo = l => { const n = norm(l).replace(/[:•|]/g, "").trim();
  if (espaciado(n)) { const j = n.replace(/\s/g, ""); return TODOS_TITULOS.some(t => { const k = t.replace(/\s/g, ""); return j === k || j.startsWith(k) || j.endsWith(k); }); }
  return n.length <= 40 && TODOS_TITULOS.some(t => n === t || n.startsWith(t + " ") || n.endsWith(" " + t)); };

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

/* =========================================================
   MOTOR ÚNICO DE EVALUACIÓN (rúbrica de reclutador)
   Lo usan la revisión del CV armado en el asistente y la del PDF,
   para que el mismo CV obtenga la misma calificación por ambos caminos.
   Peso: Contenido 55 · Forma 27 · Coherencia 8 · Vacante 14 (si aplica).
   ========================================================= */
const BLANDAS_SINONIMOS = { "Servicio al cliente": ["servicio al cliente", "actitud de servicio", "atencion al cliente", "atencion personalizada", "trato amable", "resolucion de quejas", "atencion de quejas", "atencion a huespedes"], "Comunicación": ["comunicacion", "comunicacion efectiva", "comunicacion asertiva", "escucha activa", "empatia", "relaciones interpersonales"], "Trabajo en equipo": ["trabajo en equipo", "colaboracion", "cooperacion"], "Liderazgo": ["liderazgo"], "Resolución de problemas": ["resolucion de problemas", "solucion de problemas", "resolucion de conflictos", "manejo de conflictos", "resolucion agil"], "Organización y manejo del tiempo": ["organizacion", "manejo del tiempo", "gestion del tiempo", "puntualidad", "planificacion", "planeacion"], "Adaptabilidad": ["adaptabilidad", "adaptacion al cambio", "flexibilidad", "facilidad de aprendizaje", "aprendizaje rapido", "aprendo rapido", "ganas de aprender", "disposicion para aprender"], "Negociación": ["negociacion"], "Pensamiento crítico": ["pensamiento critico", "analitico", "analisis", "toma de decisiones"], "Creatividad": ["creatividad", "creativo", "creativa"], "Iniciativa": ["iniciativa", "proactividad", "proactivo", "proactiva", "autonomia", "autonomo", "autonoma"], "Tolerancia a la presión": ["tolerancia a la presion", "trabajo bajo presion"] };
const BANDAS_CV = [[90, "¡Excelente! Tu CV está listo para competir 🏆"], [80, "¡Muy bien! Con unos detalles quedará excelente 💪"], [70, "Ya cumple lo básico para postularte; estos ajustes lo harán destacar 🚀"],
  [50, "Tiene una base, pero todavía no está listo para enviarse. ¡Vamos a reforzarlo! 🌱"], [0, "Es un primer borrador: lo bueno es que la estructura ya está. ¡Vamos a llenarlo! 🌱"]];
const bandaCV = n => BANDAS_CV.find(([m]) => n >= m)[1];
const blandaDe = t => { const n = norm(t); return Object.keys(BLANDAS_SINONIMOS).find(h => BLANDAS_SINONIMOS[h].some(w => n.includes(w))) || ""; };

function evaluarCV(m) {
  const its = [];
  const add = (grupo, zona, max, pts, mal, bien, extra = {}) => { pts = Math.max(0, Math.min(max, pts)); its.push({ grupo, zona, max, pts, ok: pts >= max - .01, msg: pts >= max - .01 ? bien : mal, ...extra }); };
  const joven = /estudiante|estad/i.test(m.situacion || "");
  const exps = m.exps || [], pros = m.pros || [], bl = (m.blandas || []);
  const lineas = [...exps.flatMap((x, i) => (x.acts || []).map(l => ({ l, actual: x.actual, zona: `acts:${x.idx ?? i}` }))), ...pros.flatMap(p => (p.lineas || []).map(l => ({ l, actual: false, zona: "proyectos" })))];

  /* ---- CONTENIDO (55): lo que un reclutador lee primero ---- */
  const nExp = exps.filter(x => (x.acts || []).length).length, nExpSola = exps.length - nExp, nPro = pros.length;
  // Cada experiencia o proyecto vale según qué tan bien está contado: actividades bien redactadas, con datos y en tono profesional
  const buena = l => !coachLinea(l, {}).some(t => ["debiles", "nominal", "infinitivo", "incompleta", "corta", "tercera"].includes(t.clave));
  const calidadDe = (ls, extra = "") => { ls = (ls || []).filter(Boolean); if (!ls.length) return .35;
    let q = .3 + .45 * ls.filter(buena).length / ls.length + .25 * (ls.some(tieneDato) ? 1 : 0);
    if ([...ls, extra].some(l => informal(l).length)) q *= .5; return Math.min(1, q); };
  const qExp = exps.filter(x => (x.acts || []).length).reduce((a, x) => a + calidadDe(x.acts, x.titulo), 0);
  const qPro = pros.reduce((a, p) => a + calidadDe(p.lineas, [p.nombre, p.desc].join(" ")) * (words(p.desc || "").length >= 5 || (p.lineas || []).length >= 2 ? 1 : .8), 0);
  const sustancia = (joven ? qExp * 13 + qPro * 9 : Math.min(22, qExp * 11 / .9) + qPro * 5) + nExpSola * 4;
  const faltaRedaccion = nExp >= (joven ? 1 : 2) && qExp < nExp * .9;
  add("Contenido", "experiencia", 22, sustancia,
    !exps.length && !nPro ? (joven ? "Aún no tienes experiencia ni proyectos. Tu estadía, un proyecto integrador, un trabajo de temporada o el negocio familiar le darían muchísima fuerza a tu CV." : "Tu CV no muestra experiencia ni proyectos, y es lo primero que revisa un reclutador. Agrega tu estadía, trabajos (aunque sean de temporada) o proyectos.")
      : nExpSola && !nExp ? "Tu experiencia aparece sin actividades. Escribe qué hiciste en cada lugar: es lo que el reclutador quiere leer."
      : faltaRedaccion ? "Tu experiencia ya es suficiente; lo que la haría brillar es mejorar la redacción de algunas actividades y agregar datos donde los sepas."
      : "Agrega otra experiencia o un proyecto: así muestras más de lo que sabes hacer.",
    exps.length && nPro ? "Tu experiencia y tus proyectos le dan sustancia a tu CV." : nPro ? "Tus proyectos le dan sustancia a tu CV." : "Tu experiencia le da sustancia a tu CV.", { parcial: exps.length || nPro ? `Ya incluyes ${[exps.length ? `${exps.length} ${exps.length === 1 ? "experiencia" : "experiencias"}` : "", nPro ? `${nPro} ${nPro === 1 ? "proyecto" : "proyectos"}` : ""].filter(Boolean).join(" y ")}.` : "" });
  if (lineas.length) {
    const malas = lineas.filter(x => coachLinea(x.l, { actual: x.actual }).some(t => ["debiles", "nominal", "infinitivo", "tiempo", "incompleta", "corta", "tercera"].includes(t.clave)));
    const conDato = lineas.filter(x => tieneDato(x.l)).length;
    const ej = malas[0] && coachLinea(malas[0].l, { actual: malas[0].actual }).find(t => t.fix && !t.opcional);
    const ejTxt = malas[0] ? ` Por ejemplo: «${recorta(malas[0].l, 60)}»${ej ? ` → «${recorta(ej.fix.nuevo, 60)}»` : ""}.` : "";
    add("Contenido", (malas[0] || lineas[0]).zona, 6, 6 * (1 - malas.length / lineas.length), `${malas.length === 1 ? "1 actividad se puede" : `${malas.length} de ${lineas.length} actividades se pueden`} redactar mejor (verbo de acción en primera persona, idea completa).${ejTxt}`, "Tus actividades empiezan con un verbo de acción y están completas.", { cita: malas[0] && malas[0].l, clave: "debiles" });
    add("Contenido", lineas[0].zona, 5, 5 * Math.min(1, conDato / lineas.length / .6), `Solo ${conDato} de ${lineas.length} actividades tienen datos (cuántos, cada cuánto, %). Agrégalos donde los sepas; no inventes.`, `${conDato} de ${lineas.length} actividades tienen datos concretos.`, { clave: "logros" });
  } else add("Contenido", "", 11, 0, "", "", { oculto: true });
  const fuerzas = bl.map((b, i) => { const k = b.ej ? coachBlanda(b.ej, b.h) : { nivel: -1 }; return { b, i, nivel: k.nivel, pts: k.nivel >= 3 ? 4 : k.nivel === 2 ? 2.5 : k.nivel >= 0 ? 1 : .5 }; });
  const debil = fuerzas.find(x => x.nivel < 2);
  add("Contenido", debil ? `blanda:${debil.i}` : "blandas", 10, fuerzas.reduce((a, x) => a + x.pts, 0),
    !bl.length ? "No encontré habilidades blandas (comunicación, trabajo en equipo, servicio al cliente…). Las empresas las buscan: agrega 2 o 3, cada una con un ejemplo."
      : debil ? (debil.nivel < 0 ? `Mencionas «${debil.b.h}», pero sin un ejemplo que lo demuestre. Cuenta qué pasó, qué hiciste y cómo terminó.` : `Tu ejemplo de «${debil.b.h}» ${incompleta(debil.b.ej) ? "está incompleto" : "aún es general"}: cuenta qué pasó, qué hiciste y cómo terminó.`)
      : bl.length === 1 ? "Tienes 1 habilidad blanda; con 2 o 3, cada una con un buen ejemplo, tu CV se ve más completo."
      : bl.length === 2 && fuerzas.every(x => x.nivel >= 3) ? "Tus 2 habilidades blandas están bien demostradas; una tercera con su ejemplo completaría esta parte." : "Agrega una habilidad blanda más o un resultado más claro en tus ejemplos.",
    "Tus habilidades blandas están demostradas con ejemplos concretos.", { clave: "blandas", parcial: bl.length ? `Mencionas ${bl.length === 1 ? "una habilidad blanda" : bl.length + " habilidades blandas"}.` : "" });
  const nSk = (m.skills || []).length, ia = (m.skills || []).some(h => categoriaDe(h) === "Inteligencia artificial");
  add("Contenido", "skills", 7, nSk * 1.75, nSk ? `Tienes ${nSk} ${nSk === 1 ? "herramienta" : "herramientas"}. Agrega las que domines de verdad (lo ideal son 4 o más).` : "No encontré herramientas ni programas. Incluso Excel, Word o una IA cuentan.", "Muestras varias herramientas que dominas.",
    { parcial: nSk >= 2 ? `Ya muestras ${nSk} herramientas${ia ? ", incluida una de inteligencia artificial" : ""}.` : "" });
  const v = m.vacante, pideIngles = v && /ingl/.test(norm([...(v.obligatorios || []), ...(v.deseables || []), ...(v.requisitos || [])].join(" ")));
  const idi = (m.idiomas || []).filter(i => !/^espa/i.test(i.idioma || i));
  add("Contenido", "idiomas", 3, idi.length ? 3 : pideIngles ? 0 : 2, pideIngles ? "La vacante pide inglés y no aparece en tu CV. Si lo hablas, aunque sea básico, agrégalo con su nivel." : "Si hablas otro idioma, aunque sea nivel básico, agrégalo.", "Incluyes otro idioma con su nivel.", { opcional: !pideIngles });
  add("Contenido", "certs", 2, m.certs ? 2 : 1, "Un curso o certificación (también los gratuitos en línea) suma puntos.", "Tienes cursos o certificaciones.", { opcional: true });

  /* ---- FORMA (27) ---- */
  const falt = m.faltanSecciones || [];
  add("Forma", "", 4, 4 - falt.length * 1.5, `No encontré ${falt.length === 1 ? "la sección" : "las secciones"} de ${falt.join(", ")}. Usa títulos claros para que te entiendan rápido.`, "Tu CV tiene títulos de sección claros.", { clave: "secciones" });
  const nwP = words(m.perfil || "").length;
  // Una frase «común» no cuenta si es una habilidad blanda que el CV demuestra con un ejemplo
  const demostradas = bl.filter(b => b.ej).map(b => norm(b.h));
  const generica = GENERICAS.find(g => norm(m.perfil).includes(norm(g)) && !demostradas.some(h => h.includes(norm(g)) || norm(g).includes(h)));
  const perfilInf = informal(m.perfil || "");
  add("Forma", "perfil", 4, !nwP ? 0 : perfilInf.length ? 1 : nwP > 70 ? 2 : nwP < 18 ? 2.5 : generica ? 3 : 4,
    perfilInf.length ? `Tu perfil tiene frases informales o vagas (${perfilInf.slice(0, 2).map(x => "«" + x.texto + "»").join(", ")}). Cuenta en 2 o 3 líneas quién eres, qué sabes hacer y qué puesto buscas.` : !nwP ? "No encontré un perfil profesional. Dos o tres líneas que digan quién eres y qué ofreces ayudan mucho." : nwP > 70 ? `Tu perfil tiene ${nwP} palabras; déjalo en 2 o 3 líneas.` : nwP < 18 ? "Tu perfil es muy breve; cuenta en 2 o 3 líneas quién eres, qué sabes hacer y qué buscas." : `Tu perfil u objetivo usa una frase de plantilla («${generica}»), que aparece en casi todos los CV. Cámbiala por el puesto que buscas y lo que sabes hacer, por ejemplo: «Busco el puesto de Recepcionista, donde aporte mi experiencia en atención a huéspedes».`, "Tu perfil es claro y de buen tamaño.", { clave: "perfil" });
  const ac = acentos((m.alumno || []).join("\n"));
  const dedo = ac.some(a => a.tipo === "dedo");
  add("Forma", "ortografia", 6, 6 - ac.length * 1.5, `Hay ${ac.length} ${ac.length === 1 ? "palabra" : "palabras"} ${dedo ? "con errores de ortografía" : "sin acento"}: ${ortoLista(ac)}.`, "No encontré faltas de ortografía.", { acentos: ac.length > 0, clave: "ortografia" });
  const inc = [...lineas.map(x => ({ t: x.l, zona: x.zona })), ...bl.map((b, i) => ({ t: b.ej, zona: `blanda:${i}` })), ...pros.map(p => ({ t: p.desc, zona: "proyectos" }))].find(x => x.t && incompleta(x.t));
  add("Forma", inc ? inc.zona : "", 3, inc ? 0 : 3, `Hay una frase que parece cortada: «${inc ? inc.t : ""}».`, "Todas tus frases están completas.", { clave: "incompleta" });
  const sens = datosSensibles(m.texto || "");
  add("Forma", "sensibles", 4, sens.length ? 0 : 4, sens.length === 1 ? `Encontré «${sens[0].texto}». Ese dato personal no va en el CV.` : `Encontré ${sens.length} datos personales que no van en el CV: ${sens.map(x => x.tipo === "dirección" ? "tu dirección" : `«${x.texto}»`).join(", ")}.`, "No incluiste datos personales sensibles.", { danger: sens.length > 0, clave: "sensibles" });
  const c = m.contacto || {};
  const typo = c.correo && correoSugerido(c.correo);
  add("Forma", "contacto", 3, typo ? 0 : (c.correo ? 1 : 0) + (c.tel ? 1 : 0) + (c.correo && !correoPocoProfesional(c.correo) ? 1 : 0),
    typo ? `Tu correo parece tener un error: «${c.correo}». ¿Es «${typo}»? Si está mal, las empresas no podrán responderte.` : !c.correo || !c.tel ? `No encontré tu ${!c.correo && !c.tel ? "correo ni tu teléfono" : !c.correo ? "correo" : "teléfono de 10 dígitos"}. ¡Sin eso no pueden contactarte!` : `Tu correo «${c.correo}» se ve poco profesional. Crea uno gratis con tu nombre (por ejemplo, nombre.apellido@gmail.com): es lo primero que ve la empresa.`, "Tus datos de contacto están completos y se ven profesionales.", { danger: !c.correo || !c.tel || !!typo || (correoPocoProfesional(c.correo) && !nombreConNumeros(c.correo)), clave: !c.correo || !c.tel ? "contacto" : "correo" });
  // Correo con nombre y muchos números («nombre20251234@…»): no es grave, pero cuesta dictarlo
  { const it = its[its.length - 1]; if (it && it.clave === "correo" && c.correo && !typo && c.tel && nombreConNumeros(c.correo)) it.msg = `Tu correo «${c.correo}» lleva tu nombre, bien; los números largos lo hacen difícil de dictar y recordar. Si puedes, crea uno como nombre.apellido@gmail.com.`; }
  if (!joven && !c.link) add("Forma", "link", 1, .5, "Opcional: un enlace a LinkedIn o portafolio ayuda a que conozcan más de ti.", "", { opcional: true });
  // Portafolio (Canva, Behance, Drive, GitHub, sitio propio): en mercadotecnia, diseño y TI es lo que más convence; se reconoce siempre
  if (c.portafolio) its.push({ grupo: "Forma", zona: "", max: 0, pts: 0, ok: true, clave: "portafolio", msg: "Incluyes tu portafolio: la empresa puede ver tu trabajo, no solo leerlo. En mercadotecnia, diseño y TI es de lo que más convence." });
  else if (/mercadotec|marketing|diseñ|disen|publicidad|comunicaci|redes sociales|community|contenido|software|programa|desarroll|web|fotograf|video/.test(norm(m.texto || "")))
    its.push({ grupo: "Forma", zona: "", max: 0, pts: 0, ok: false, opcional: true, clave: "portafolio", msg: "En tu área, un portafolio con tus mejores trabajos (en Canva, Behance, Google Drive o GitHub) puede pesar más que el propio CV. Pon el enlace junto a tus datos de contacto." });
  // Periodo largo sin actividad: solo un consejo (no resta puntos)
  const hu = huecos(m.texto || "");
  if (hu.length) its.push({ grupo: "Coherencia", zona: "", max: 0, pts: 0, ok: false, opcional: true, clave: "huecos", msg: `Entre ${hu[0].desde} y ${hu[0].hasta} no aparece actividad. No es un problema: si te lo preguntan, cuéntalo con naturalidad (estudios, familia, un emprendimiento) o agrega un curso o proyecto de ese periodo.` });
  const pag = m.paginas || 1, d = m.diseno || {};
  add("Forma", "", 3, (d.imagenes || d.columnas ? 1.5 : 3) - (pag > 2 ? 1.5 : pag > 1 && joven ? .75 : 0),
    d.imagenes || d.columnas ? "Tu CV parece tener columnas, tablas o imágenes. Los sistemas de las empresas leen mejor un diseño de una sola columna." : pag > 2 ? "Tu CV pasa de 2 páginas; recórtalo." : "Intenta dejarlo en 1 página: deja lo más fuerte.", "Diseño de una sola columna y buena extensión.", { clave: d.imagenes || d.columnas ? "diseno" : "extension" });

  // Tono profesional: risas, abreviaturas de chat, groserías o frases de desinterés en cualquier parte del CV
  const inf = []; String(m.texto || "").split("\n").forEach(l => informal(l).forEach(x => { if (!inf.some(y => y.tipo === x.tipo && norm(y.texto) === norm(x.texto))) inf.push(x); }));
  const gros = inf.some(x => x.tipo === "groseria");
  add("Forma", "lenguaje", 8, gros ? 0 : 8 - inf.length * 3, inf.length ? `Encontré lenguaje informal: ${informalMsg(inf)}` : "", "Tu CV usa un tono profesional.", { danger: inf.length > 0, clave: "informal", informal: inf });

  /* ---- COHERENCIA (8) ---- */
  const prob = m.coherencia || [];
  add("Coherencia", prob.length ? prob[0][1] : "", 8, 8 - prob.length * 4, prob.length ? prob[0][0] : "", "Tus fechas y tu situación son coherentes entre sí.");

  /* ---- VACANTE (14) ---- */
  if (v && ((v.obligatorios || []).length || (v.deseables || []).length)) {
    const rs = [...(v.obligatorios || []).map(r => ({ r, peso: 2 })), ...(v.deseables || []).map(r => ({ r, peso: 1 }))], tot = rs.reduce((a, x) => a + x.peso, 0);
    // Con respuestas del asistente se usan; con un PDF se busca en el texto
    // El reclutador solo ve lo que está escrito: se mide en el texto del CV (igual en el asistente y en el PDF)
    // Cada requisito se mide según su tipo: carrera, años de experiencia o habilidad. Las condiciones (horario, residencia, licencia…) no se leen en un CV: se confirman en la entrevista
    const val = x => cubreReq(m.texto || "", x.r, m);
    const medibles = rs.filter(x => val(x) !== null);
    const totM = medibles.reduce((a, x) => a + x.peso, 0) || 1;
    const cub = medibles.reduce((a, x) => a + x.peso * val(x), 0) * tot / totM;
    const faltaVer = medibles.filter(x => val(x) < 1).map(x => `«${recorta(limpiaReq(x.r), 55)}»${val(x) > 0 ? " (a medias)" : ""}`);
    add("Vacante", "", 7, 7 * cub / tot, `Cubres alrededor de ${Math.round(cub / tot * 100)}% de los requisitos. En tu CV no se ve${faltaVer.length > 1 ? "n" : ""}: ${faltaVer.slice(0, 3).join(", ")}. Si los tienes, menciónalos en tus actividades; si no, no se inventan: prepáralos para la entrevista.`, "Cubres los requisitos de la vacante.");
    const mv = matchVacante(v, { texto: m.texto || "" });
    if (mv.pct !== null) add("Vacante", "experiencia", 4, 4 * mv.pct / 100, `Tu CV usa ${mv.pct}% de las palabras clave de la vacante. Úsalas donde sea verdad.`, "Tu CV usa las palabras clave de la vacante.", { clave: "palabrasClave" });
    if (m.req) {
      const deBlanda = r => bl.some(b => (BLANDAS_SINONIMOS[b.h] || [norm(b.h)]).some(w => norm(r).includes(w)));
      const faltan = rs.filter(x => (m.req[x.r] === "si" || m.req[x.r] === "poco") && !["condicion", "formacion"].includes(tipoReq(x.r)) && !deBlanda(x.r) && !cubreReq(m.texto || "", x.r, m));
      add("Vacante", "", 3, faltan.length ? 0 : 3, faltan.length ? `Dijiste que tienes «${recorta(limpiaReq(faltan[0].r))}», pero no aparece en tu CV.` : "", "Lo que dijiste que cumples aparece en tu CV.", { agregar: faltan.length && words(limpiaReq(faltan[0].r)).length <= 5 ? limpiaReq(faltan[0].r) : "", porque: "coherencia" });
    }
  }

  // Avisos que no restan puntos: referencias con teléfonos de terceros y foto
  const txtR = String(m.texto || ""), iRef = txtR.search(/(^|\n)\s*referencias?\b[^\n]{0,30}(\n|$)/i);
  if (iRef >= 0 && /(\d[\s.-]?){10}/.test(txtR.slice(iRef, iRef + 600)))
    its.push({ grupo: "Forma", zona: "", max: 0, pts: 0, ok: false, opcional: true, clave: "referencias", msg: "Quita los nombres y teléfonos de tus referencias: son datos de otras personas y el reclutador no los usa en el primer filtro. Si te las piden, las das en la entrevista; basta con escribir «Referencias disponibles a solicitud» o quitar la sección." });
  if ((m.diseno || {}).imagenes) its.push({ grupo: "Forma", zona: "", max: 0, pts: 0, ok: false, opcional: true, clave: "foto", msg: "Si la imagen de tu CV es tu foto: en México es opcional. Si la pones, que sea profesional (de frente, fondo liso y ropa formal); si no tienes una así, mejor quítala." });
  const max = its.reduce((a, x) => a + x.max, 0), pts = its.reduce((a, x) => a + x.pts, 0);
  // Un dato sensible o la falta de contacto hacen que el CV no esté listo para enviarse, sin importar lo demás
  const grave = its.some(x => x.danger && !x.ok);
  // Varios datos sensibles a la vez son un descuido serio para un reclutador
  // Topes: lo que haría que un reclutador descarte el CV aunque lo demás esté bien
  const tope = Math.min(sens.length >= 3 ? 49 : 100, gros || inf.length >= 3 ? 45 : inf.length ? 59 : 100, grave ? 69 : 100);
  const base = Math.round(pts / max * 100), score = Math.min(tope, base);
  // Si un detalle grave recorta la calificación, se dice cuánto vale el CV sin ese detalle
  const motivos = [...(sens.length ? [sens.length === 1 ? "quitar el dato personal sensible" : "quitar los datos personales sensibles"] : []), ...(inf.length ? ["cambiar el lenguaje informal"] : []),
    ...(!sens.length && !inf.length ? [(its.find(x => x.danger && x.pts < x.max) || {}).clave === "correo" ? "cambiar tu correo" : "corregir lo marcado con ⚠️"] : [])];
  const motivo = motivos.join(" y ");
  // Mensaje cálido pero honesto según cuántas cosas hay que arreglar
  const nAj = sens.length + inf.length + its.filter(x => x.danger && !x.ok).length;
  const animo = nAj <= 1 ? "Es un solo ajuste: al corregirlo, tu calificación sube."
    : nAj <= 3 ? `Son ${nAj} ajustes que se corrigen rápido; al hacerlos, tu calificación sube.`
    : "Hay que ajustar varios detalles, pero con los botones de «Corregir» lo resuelves en unos minutos. ¡Vale la pena!";
  const recorte = base > score ? `Tu CV vale ${base} puntos, pero queda en ${score} hasta ${motivo}. ${animo}` : "";
  const mejoras = its.filter(x => !x.ok && !x.oculto).sort((a, b) => (b.danger - a.danger) || ((b.max - b.pts) - (a.max - a.pts)));
  mejoras.forEach(x => { x.gana = Math.max(1, Math.round((x.max - x.pts) / max * 100)); });
  const top = mejoras.filter(x => !x.opcional).slice(0, 3);
  const potencial = Math.min(100, score + top.reduce((a, x) => a + x.gana, 0));
  // El portafolio va primero: es de lo que más pesa para conseguir empleo en mercadotecnia, diseño y TI (casos de egresados contratados)
  const bien = [...its.filter(x => x.ok && !x.oculto && x.msg).sort((a, b) => (b.clave === "portafolio") - (a.clave === "portafolio")).map(x => x.msg), ...its.filter(x => !x.ok && x.parcial && x.pts >= x.max * .3).map(x => x.parcial)];
  return { items: its, score, base, recorte, potencial: Math.max(potencial, score, base > score ? base : 0), top: top.length, bien, mejoras, faltas: ac, sensibles: sens, grave, informal: inf, banda: inf.length ? "Tu CV tiene lenguaje informal: corrígelo antes de enviarlo, es lo primero que nota un reclutador. ¡Con unos cambios queda mucho mejor! 💪" : grave ? "Antes de enviarlo, corrige lo marcado con ⚠️: es lo primero que nota un reclutador." : bandaCV(score) };
}

const recorta = (t, n = 60) => { t = String(t || ""); return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + "…" : t; };
/* ---------- Del PDF al mismo modelo que usa el asistente ---------- */
const SECCION_DE = [
  ["blandas", ["habilidades blandas", "competencias blandas", "soft skills", "habilidades interpersonales", "competencias personales"]],
  ["habilidades", ["habilidades duras", "habilidades tecnicas", "competencias tecnicas", "hard skills", "competencias clave", "conocimientos tecnicos"]],
  ["idiomas", ["idiomas", "idioma", "lenguas"]],
  ["certs", ["certificaciones", "certificados", "cursos", "cursos y certificaciones", "certificaciones y cursos", "diplomados", "capacitacion", "logros y certificaciones"]],
  ["proyectos", ["proyectos", "proyectos destacados", "logros", "voluntariado"]],
  ["experiencia", SECCIONES["Experiencia"]], ["educacion", SECCIONES["Educación"]], ["habilidades", SECCIONES["Habilidades"]], ["perfil", SECCIONES["Perfil"]],
  ["otra", ["contacto", "datos de contacto", "referencias", "informacion adicional"]]
];
const TITULOS_PDF = SECCION_DE.flatMap(x => x[1]);
const tituloPdf = l => { let n = norm(l).replace(/[:•|]/g, "").trim();
  if (espaciado(n)) { const j = n.replace(/\s/g, ""); const k = SECCION_DE.find(([, al]) => al.some(t => { const q = t.replace(/\s/g, ""); return j === q || j.startsWith(q) || j.endsWith(q); })); return k ? k[0] : ""; }
  if (n.length > 40 || words(n).length > 5) return ""; const k = SECCION_DE.find(([, al]) => al.some(t => n === t || n.startsWith(t + " ") || n.endsWith(" " + t) || n.startsWith(t + " y "))); return k ? k[0] : ""; };
/* ---------- Del PDF a renglones en orden de lectura ----------
   paginas: [{ ancho, items: [{ x, y, w, s }] }] (coordenadas de pdf.js: y crece hacia arriba).
   Diseños de Canva y similares:
   - Dos columnas de texto (educación a la izquierda, habilidades a la derecha): cada columna se lee completa, primero la izquierda.
   - Columna angosta solo con títulos («EXPERIENCIA», «SOBRE MÍ»): cada título se pone antes del bloque de texto que le toca.
   - Un renglón con huecos grandes se parte en pedazos, salvo una fecha alineada a la derecha («… 2023 - 2025»), que se queda en su renglón.
   Devuelve { lineas, columnas } (columnas: el diseño tiene columnas o tablas). */
const ES_FECHA_SEG = t => /^((ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)\w*\.?\s*(de\s*)?)?((19|20)\d{2}|actual|presente|actualidad|hoy)\b/i.test(norm(t).trim()) && words(t).length <= 7;
function lineasPdf(paginas) {
  const lineas = []; let conHueco = 0, total = 0, bandas = 0;
  for (const pg of paginas || []) {
    const W = pg.ancho || 600, filas = [];
    for (const it of pg.items || []) {
      if (!it.s || !it.s.trim()) continue;
      let f = filas.find(r => Math.abs(r.y - it.y) < 3);
      if (!f) { f = { y: it.y, items: [] }; filas.push(f); }
      f.items.push(it);
    }
    filas.sort((a, b) => b.y - a.y);
    filas.forEach(f => f.items.sort((a, b) => a.x - b.x));
    // Pedazos de un renglón separados por huecos grandes
    const segs = f => { const out = [[]]; let fin = null;
      for (const it of f.items) { if (fin !== null && it.x - fin > W * .06) out.push([]); out[out.length - 1].push(it); fin = Math.max(fin ?? -1, it.x + (it.w || 0)); }
      return out.map(sg => ({ x: sg[0].x, fin: Math.max(...sg.map(i => i.x + (i.w || 0))), t: sg.reduce((a, i, k) => a + (k && i.x - (sg[k - 1].x + (sg[k - 1].w || 0)) > 1.5 ? " " : "") + i.s, "").replace(/\s+/g, " ").trim() })).filter(s => s.t); };
    const txt = f => segs(f).map(s => s.t).join(" ");
    // ¿Hay una canaleta vertical (x = g) que ningún texto cruza en un tramo largo de renglones, con texto a ambos lados?
    const cruza = (f, g) => f.items.some(i => i.x < g - 1 && i.x + (i.w || 0) > g + 1);
    let usados = new Set(), salida = [];
    const candidatos = [];
    filas.forEach((f, k) => { const sg = segs(f); for (let j = 1; j < sg.length; j++) if (!ES_FECHA_SEG(sg[j].t)) candidatos.push({ k, g: (sg[j - 1].fin + sg[j].x) / 2 }); });
    // Columnas que nunca comparten renglón (alturas distintas): la canaleta queda justo antes de donde empieza un renglón a media hoja
    filas.forEach((f, k) => { const x0 = f.items[0].x; if (x0 > W * .25 && x0 < W * .8 && !ES_FECHA_SEG(txt(f))) candidatos.push({ k, g: x0 - 2 }); });
    const tramos = [];
    for (const c of candidatos) {
      if (c.g < W * .2 || c.g > W * .8) continue;
      let a = c.k, b = c.k;
      while (a > 0 && !cruza(filas[a - 1], c.g)) a--;
      while (b < filas.length - 1 && !cruza(filas[b + 1], c.g)) b++;
      const izq = [], der = [];
      // Cuentan los renglones con texto de verdad (no fechas sueltas ni viñetas)
      const conTexto = its => { const t = its.map(i => i.s).join(" "), q = espaciado(norm(t).trim()) ? t.replace(/\s/g, "") : t; return /[a-záéíóúñ]{3}/i.test(q) && !ES_FECHA_SEG(t); };
      for (let k = a; k <= b; k++) { const l = filas[k].items.filter(i => i.x + (i.w || 0) <= c.g), r = filas[k].items.filter(i => i.x >= c.g); if (conTexto(l)) izq.push(k); if (conTexto(r)) der.push(k); }
      // El tramo va de donde ya hay texto en las dos columnas a donde una de ellas se acaba
      let ta = Math.max(izq[0], der[0]); const tb = Math.min(izq[izq.length - 1], der[der.length - 1]);
      // El primer renglón de la columna derecha puede ir un poco arriba del primero de la izquierda (párrafo que empieza antes que su título)
      const gs = filas.slice(a, b + 1).map((f, j, xs) => j ? xs[j - 1].y - f.y : 0).filter(g => g > 3).sort((x, y) => x - y), paso = gs[Math.floor(gs.length / 4)] || 12;
      while (ta > a && der.includes(ta - 1) && !izq.includes(ta - 1) && filas[ta - 1].y - filas[ta].y <= paso * 1.6) ta--;
      if (izq.length >= 2 && der.length >= 2 && tb > ta) tramos.push({ a: ta, b: tb, g: c.g });
    }
    // Si varias canaletas se enciman, gana la que abarca más renglones
    const elegidos = [];
    tramos.sort((x, y) => (y.b - y.a) - (x.b - x.a)).forEach(t => { if (!elegidos.some(u => t.a <= u.b && t.b >= u.a)) elegidos.push(t); });
    tramos.length = 0; tramos.push(...elegidos.sort((x, y) => x.a - y.a));
    const lado = (f, g, izq) => ({ y: f.y, items: f.items.filter(i => izq ? i.x + (i.w || 0) <= g : i.x >= g) });
    let k = 0;
    while (k < filas.length) {
      const t = tramos.find(t => t.a === k);
      if (!t) { salida.push(...segsFila(filas[k])); k++; continue; }
      bandas++;
      const L = [], D = [];
      for (let j = t.a; j <= t.b; j++) { const l = lado(filas[j], t.g, true), r = lado(filas[j], t.g, false); if (l.items.length) L.push(l); if (r.items.length) D.push(r); }
      const lt = L.map(txt), dt = D.map(txt);
      // Columna de títulos: casi todo lo de un lado son títulos → cada título va antes de su bloque del otro lado
      const titulosL = lt.filter(x => esTitulo(x) || tituloPdf(x)).length;
      if (lt.length && titulosL / lt.length >= .7 && D.length > L.length) {
        const gaps = D.slice(1).map((r, j) => D[j].y - r.y).filter(g => g > 3).sort((a, b) => a - b), med = gaps[Math.floor(gaps.length / 4)] || 12;   // interlineado normal: el cuartil bajo
        // Inicio de cada bloque: renglón separado del anterior por más de 1.4 veces el interlineado normal
        const inicios = D.map((r, j) => j === 0 || D[j - 1].y - r.y > med * 1.4);
        const antes = new Map();
        L.forEach(h => { let j = D.findIndex(r => r.y <= h.y + 2); if (j < 0) j = D.length - 1; while (j > 0 && !inicios[j]) j--; if (D[j].y < h.y - med * 3) j = D.findIndex(r => r.y <= h.y + 2); antes.set(j, [...(antes.get(j) || []), h]); });
        D.forEach((r, j) => { (antes.get(j) || []).forEach(h => salida.push(...segsFila(h))); salida.push(...segsFila(r)); });
      } else { L.forEach(r => salida.push(...segsFila(r))); D.forEach(r => salida.push(...segsFila(r))); }
      k = Math.max(k + 1, t.b + 1);
    }
    function segsFila(f) {
      const sg = segs(f); if (!sg.length) return [];
      total++;
      // Una fecha alineada a la derecha se queda en el mismo renglón; un título pegado al texto se separa
      const out = []; let cur = sg[0].t;
      for (let j = 1; j < sg.length; j++) { if (ES_FECHA_SEG(sg[j].t)) cur += " " + sg[j].t; else { out.push(cur); cur = sg[j].t; } }
      out.push(cur);
      if (out.length > 1) conHueco++;
      return out;
    }
    // Un párrafo partido en varios renglones («…mantenimiento de los» / «equipos del hotel…») se vuelve a unir:
    // el siguiente empieza con minúscula y el actual no cierra con punto ni es título. «o Word» (viñeta «o») no se une.
    const unidas = [];
    for (const l0 of salida) { const l = l0.replace(/\s+/g, " ").trim(); if (!l) continue;
      const prev = unidas[unidas.length - 1];
      if (prev && /^[a-záéíóúñü]/.test(l) && !/^o\s+[A-ZÁÉÍÓÚÑ]/.test(l) && !/[.:;!?]$/.test(prev) && !esTitulo(prev) && !tituloPdf(prev) && !EMAIL_RX.test(prev) && !/https?:|www\./i.test(prev)) unidas[unidas.length - 1] = prev + " " + l;
      else unidas.push(l); }
    lineas.push(...unidas);
  }
  return { lineas, columnas: bandas > 0 || (total >= 8 && conHueco / total > .2 && conHueco >= 4) };
}
const VINETA = /^[•\-*▪●◦·–]\s*/;
// Enlace o mención de portafolio: «Portafolio: https://…», Behance, sitio de Canva, GitHub, Drive, Wix…
const portafolioEn = t => { const n = norm(t || ""); const m = String(t || "").match(/https?:\/\/\S+|\b[\w-]+\.(my\.canva\.site|canva\.site|behance\.net|github\.io|wixsite\.com|carrd\.co)\S*/i);
  return (m && /canva\.site|behance|github|wixsite|carrd|drive\.google|portfolio|portafolio|dribbble|notion\.site|youtube\.com\/@/i.test(m[0])) || (m && /\b(portafolio|portfolio)\b/.test(n)) ? m[0] : ""; };
function modeloDesdePDF(e) {
  const texto = e.texto || "", crudas = (e.lineas || texto.split("\n")).map(l => l.trim()).filter(Boolean);
  // Une los renglones que el PDF partió por el ancho de la hoja (la continuación empieza en minúscula o la línea anterior quedó abierta)
  const lineas = [];
  for (const l of crudas) {
    const prev = lineas[lineas.length - 1];
    // Solo en PDF (en Word cada párrafo ya viene completo) y si el renglón anterior llegó casi al margen
    // Nunca se pega un correo, enlace o teléfono, ni algo después de un punto final
    if (!e.word && prev && prev.length >= 55 && !tituloPdf(l) && !VINETA.test(l) && !tituloPdf(prev) && !/@|https?:|www\./i.test(l) && !/[.!?]$/.test(prev) && (/^[a-záéíóúüñ(]/.test(l) || /[,;:]$|\b(de|del|la|el|los|las|un|una|y|e|o|a|al|en|con|para|por|que)$/i.test(prev))) lineas[lineas.length - 1] = prev + " " + l;
    else lineas.push(l);
  }
  const sec = {}; let cur = "cabecera";
  // Se guarda si el renglón era viñeta: en experiencia, una viñeta siempre es una actividad
  const vinetas = new Set();
  for (const l of lineas) { const t = tituloPdf(l); if (t) { cur = t; sec[cur] ||= []; continue; } const limpio = l.replace(VINETA, ""); if (VINETA.test(l)) vinetas.add(limpio); (sec[cur] ||= []).push(limpio); }
  const conFecha = l => { DATE_RX.lastIndex = 0; return DATE_RX.test(l) || /actualidad|presente/i.test(l); };
  // Experiencia: cada renglón con fecha abre un puesto; los renglones largos sin fecha son actividades
  const empiezaVerbo = l => { const w = primera(l), k = norm(w); return /[éí]$/.test(w) || !!ORTO_VERBOS[k] || !!PRESENTE[k] || IRREG_PASADO.includes(k); };
  const exps = []; let x = null;
  const lsExp = sec.experiencia || [];
  // Renglones que no son puestos ni actividades: referencias, teléfonos, enlaces, idiomas
  const NO_PUESTO = l => { const n = norm(l); return /^(jefe inmediato|referencia|referencias|contacto|tel(efono)?\b|cel(ular)?\b|num\.?\b|numero\b|portafolio|portfolio|linkedin)\b/.test(n) || /@|https?:|www\./.test(n)
    || (/^[\d\s()+.-]{8,}$/.test(n.replace(/^(tel|cel|num)\.?:?\s*/, ""))) || (/\b(ingles|frances|aleman|italiano|portugues)\b/.test(n) && /\b(basico|intermedio|avanzado|nativo|[abc][12])\b/.test(n) && words(l).length <= 5); };
  // El nombre de la persona que el diseño dejó dentro de Experiencia («Nombre Apellido»): coincide con su correo o con el primer renglón
  const local = norm(((texto.match(EMAIL_RX) || [])[0] || "").split("@")[0]), primero = norm((sec.cabecera || [])[0] || "");
  const esNombre = l => { const ws = l.trim().split(/\s+/); return ws.length <= 3 && ws.every(w => /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+$/.test(w)) && (local.includes(norm(ws[0])) || primero.includes(norm(ws[0]))) && norm(ws[0]).length >= 4; };
  for (const [ix, l] of lsExp.entries()) {
    if (NO_PUESTO(l) || esNombre(l)) continue;
    const actual = /actualidad|presente/i.test(l);
    // Encabezado de puesto sin fecha en el mismo renglón: «Puesto · Empresa» o renglón seguido de uno que solo trae fechas
    const sig = lsExp[ix + 1] || "", soloFecha = t => conFecha(t) && words(sinFechas(t)).length <= 3;
    if (!vinetas.has(l) && !conFecha(l) && !empiezaVerbo(l) && (soloFecha(sig) || /\s[·|–—]\s/.test(l) && words(l).length <= 12)) {
      x = { titulo: l, acts: [], actual: false, sinFecha: true }; exps.push(x); continue;
    }
    if (conFecha(l) && words(sinFechas(l)).length <= 22) {
      if (x && !x.acts.length && x.sinFecha) { x.sinFecha = false; x.actual = x.actual || actual; }
      else { x = { titulo: l, acts: [], actual }; exps.push(x); }
      continue;
    }
    // Actividad: viñeta, 4+ palabras, empieza con verbo, con sustantivo de acción («Atención a…») o en minúscula
    const pw = primera(l);
    if (vinetas.has(l) || words(l).length >= 4 || empiezaVerbo(l) || NOMINAL[norm(pw)] || (conjugar(pw) && words(l).length > 1) || /^[a-zñáéíóú]/.test(l)) { if (!x) { x = { titulo: "", acts: [], actual: false }; exps.push(x); } x.acts.push(l); }
    else if (!x || x.acts.length) { x = { titulo: l, acts: [], actual: false, sinFecha: true }; exps.push(x); }
  }
  // Proyectos: renglón corto = nombre; el primer renglón largo sin verbo = de qué trataba; lo demás = lo que se hizo
  const pros = []; let pr = null;
  for (const l of sec.proyectos || []) {
    if (vinetas.has(l)) { if (!pr) { pr = { nombre: "", lineas: [], desc: "" }; pros.push(pr); } pr.lineas.push(l); continue; }
    if (!pr || ((pr.desc || pr.lineas.length) && words(l).length <= 12 && !empiezaVerbo(l))) { pr = { nombre: l, lineas: [], desc: "" }; pros.push(pr); continue; }
    if (!pr.desc && !pr.lineas.length && !empiezaVerbo(l)) pr.desc = l; else pr.lineas.push(l);
  }
  // Habilidades blandas: en su sección (con o sin ejemplo) o mencionadas en cualquier parte
  const blandas = [];
  for (const l of sec.blandas || []) { const h = blandaDe(l.split(/[:\-–]/)[0]) || blandaDe(l); if (!h || blandas.some(b => b.h === h)) continue; const ej = l.includes(":") ? l.split(":").slice(1).join(":").trim() : (words(l).length > 6 ? l : ""); blandas.push({ h, ej }); }
  if (!blandas.length) for (const l of [...(sec.habilidades || []), ...(sec.perfil || [])]) l.split(/[,·|•;]/).forEach(t => { const h = blandaDe(t); if (h && !blandas.some(b => b.h === h)) blandas.push({ h, ej: "" }); });
  // Habilidades técnicas e idiomas
  const IDI = /\b(ingles|frances|aleman|portugues|italiano|chino|mandarin|japones|coreano|maya|ruso|arabe)\b/;
  const skills = [], idiomas = [];
  const trozos = l => l.replace(/^[^:]{2,30}:\s*/, "").split(/\s*[,·|•;]\s*|\s+y\s+/).map(t => t.trim()).filter(t => t && words(t).length <= 5);
  // Valores («Responsabilidad», «Compromiso») y niveles sueltos («B1», «Intermedio») no son herramientas: no cuentan como tales
  const VALOR = /^(responsab|compromis|respet|honest|honrad|perseveran|discrec|etica|leal|empat|inteligencia emocional|humild|tolerancia$|disciplin|confiab|dedicaci|pasion|entusias|actitud positiva|buena actitud|ganas de|motivaci|paciencia|amabilidad|cortesia|puntual|integridad|valores?$)/;
  const NIVEL_SUELTO = /^((a|b|c)[12]\+?|(a|b|c)[12]( (a|b|c)[12])+|basico|intermedio|avanzado|nativo|fluido)\.?$/;
  for (const l of sec.habilidades || []) for (const t of trozos(l)) { const nt = norm(t).replace(/[.:]+$/, "").trim(); if (IDI.test(norm(t))) idiomas.push({ idioma: t }); else if (VALOR.test(nt) || NIVEL_SUELTO.test(nt)) continue; else if (blandaDe(t)) { const h = blandaDe(t); if (!blandas.some(b => b.h === h)) blandas.push({ h, ej: "" }); } else skills.push(t); }
  for (const l of sec.idiomas || []) for (const t of trozos(l)) if (IDI.test(norm(t))) idiomas.push({ idioma: t });
  if (!idiomas.length) lineas.forEach(l => { const mm = norm(l).match(IDI); if (mm && /(nivel|a1|a2|b1|b2|c1|c2|basico|intermedio|avanzado|toefl|cambridge)/.test(norm(l))) idiomas.push({ idioma: mm[1] }); });
  // Perfil sin título: un párrafo largo arriba, antes de la primera sección (lo común en Canva)
  // Debe sonar a perfil y no traer datos personales ni ser una actividad con «Lugar: …»
  const PARECE_PERFIL = /\b(soy|estudiante|egresad[oa]|profesional|busco|me (considero|caracterizo|interesa|motiva|gusta|apasiona)|con experiencia|responsable|proactiv[oa]|comprometid[oa]|interesad[oa]|tecnico|ingenier[oa]|licenciad[oa]|joven|enfocad[oa]|especialista|experiencia en|conocimientos en|habilidades (en|para)|mercadolog[oa]|contador[a]?|administrador[a]?|chef|cocinero|disenador[a]?|desarrollador[a]?)\b/;
  const DATOS = /\bcurp\b|\brfc\b|\bnss\b|\b(sm|mz|lt|c\.?p)\.?\s*\d|\bcalle\b|\bcol(onia)?\.?\s|\d{5,}/i;
  if (!sec.perfil) { const p = (sec.cabecera || []).find(l => words(l).length >= 18 && !/@|https?:|www\./i.test(l) && !DATOS.test(l) && !/^[^:]{3,40}:/.test(l) && PARECE_PERFIL.test(norm(l))); if (p) { sec.perfil = [p]; sec.cabecera = sec.cabecera.filter(l => l !== p); } }
  const perfil = (sec.perfil || []).join(" ");
  // Herramientas que aparecen en cursos, idiomas, competencias o actividades («* Excel 70%», «en CONTPAQi») también cuentan
  const vistasSk = new Set(skills.map(x => norm(x)));
  herramientasEn(lineas.filter(l => !tituloPdf(l)).join("\n")).forEach(h => { if (![...vistasSk].some(v => v.includes(norm(h)))) { skills.push(h); vistasSk.add(norm(h)); } });
  // Certificaciones fuera de su sección («Inglés: TOEFL ITP 540», «Certificado CCNA»)
  const certsFuera = (sec.certs || []).length ? 0 : lineas.filter(l => !tituloPdf(l) && /\b(certificad[oa]|certificacion|diplomado|toefl|toeic|ielts|cambridge|ccna|cisco|first certificate)\b/.test(norm(l))).length;
  // Secciones que espera un reclutador
  const faltanSecciones = [["experiencia", "Experiencia"], ["educacion", "Educación"], ["habilidades", "Habilidades"], ["perfil", "Perfil"]]
    .filter(([k]) => !sec[k] && !(k === "experiencia" && sec.proyectos) && !(k === "habilidades" && sec.blandas)).map(x => x[1]);
  // Coherencia visible en el PDF: un solo formato de fechas
  const fmts = new Set();
  if (/\b\d{1,2}\s*[\/\-.]\s*(19|20)\d{2}\b/.test(texto)) fmts.add(1);
  if (/\b\d{1,2}\s*[\/\-.]\s*\d{1,2}\s*[\/\-.]\s*(19|20)\d{2}\b/.test(texto)) fmts.add(2);
  if (/\b(ene(ro)?|feb(rero)?|mar(zo)?|abr(il)?|mayo|jun(io)?|jul(io)?|ago(sto)?|sep(t(iembre)?)?|oct(ubre)?|nov(iembre)?|dic(iembre)?)\.?\s*(de\s*)?(19|20)\d{2}\b/i.test(texto)) fmts.add(3);
  const coherencia = fmts.size > 1 ? [["Usa el mismo formato en todas las fechas, por ejemplo 03/2025.", ""]] : [];
  const alumno = Object.entries(sec).filter(([k]) => k !== "cabecera").flatMap(([, ls]) => ls);
  return { fuente: "pdf", situacion: e.situacion, vacante: e.vacante, req: null, texto, alumno, perfil,
    contacto: { correo: (texto.match(EMAIL_RX) || [])[0] || "", tel: telefono10(texto) || "", link: (texto.match(/(linkedin\.com\/\S+|https?:\/\/\S+)/i) || [])[0] || "", portafolio: portafolioEn(texto) },
    exps, pros, blandas, skills, idiomas, certs: (sec.certs || []).length || certsFuera, faltanSecciones, paginas: e.paginas, diseno: { imagenes: e.imagenes, columnas: e.columnas }, coherencia };
}

/* ---------- Marca de agua de Carlos ----------
   Los CV que arma Carlos llevan al final una marca en texto blanco de 1 punto: no se ve al imprimir ni en pantalla,
   pero sobrevive al pasar el Word a PDF y Carlos la reconoce al revisar el archivo. */
const MARCA_CARLOS = "cvutc·carlosveraza";
const esDeCarlos = t => norm(String(t || "")).replace(/[^a-z]/g, "").includes("cvutccarlosveraza");
const sinMarca = t => String(t || "").replace(/cvutc\s*[·.]?\s*carlos\s*veraza/gi, "").replace(/\n{3,}/g, "\n\n").trim();

/* ---------- Rescatar lo esencial de un CV subido para editarlo con Carlos ----------
   Solo toma lo que el archivo dice (nunca inventa): nombre, contacto, perfil, experiencias, proyectos, habilidades e idiomas. */
const MES_TXT = { ene: 1, feb: 2, mar: 3, abr: 4, may: 5, jun: 6, jul: 7, ago: 8, sep: 9, oct: 10, nov: 11, dic: 12 };
function fechasDe(t) {
  const out = [], n = norm(t);
  for (const m of n.matchAll(/\b(?:(\d{1,2})\s*[\/\-.]\s*)?((?:19|20)\d{2})\b|\b(ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)[a-z]*\.?\s*(?:de\s*)?((?:19|20)\d{2})\b/g)) {
    if (m[2]) out.push({ m: m[1] && +m[1] <= 12 ? +m[1] : null, y: +m[2] }); else out.push({ m: MES_TXT[m[3]], y: +m[4] });
  }
  return out;
}
function importarCV(m, carreras = []) {
  const texto = sinMarca(m.texto || ""), ls = texto.split("\n").map(l => l.trim()).filter(Boolean);
  const cv = { experiencias: [], proyectos: [], blandas: [], skills: [], idiomas: [], estudios: [], certs: [] };
  // Nombre: el primer renglón corto, sin números, correo ni palabras de sección
  const nom = ls.slice(0, 4).find(l => !/[\d@:/|]/.test(l) && words(l).length >= 2 && words(l).length <= 6 && !tituloPdf(l) && !/curr[ií]cul|^cv\b/i.test(l));
  if (nom) cv.nombreCompleto = nombrePropio(nom.toLowerCase());
  const c = m.contacto || {};
  if (c.correo) cv.correo = c.correo.toLowerCase();
  if (c.tel) cv.tel = c.tel;
  if (c.link) cv.link = c.link;
  if (m.perfil && words(m.perfil).length >= 6) { cv.perfil = oracion(m.perfil) + "."; cv.perfilEditado = true; }
  // Carrera de la UT, solo si su nombre aparece tal cual
  const car = carreras.find(x => norm(texto).includes(norm(x.nombre).replace(/^(licenciatura|ingenieria|tecnico superior universitario) en /, "")) && norm(texto).includes(norm(x.nombre).split(" en ")[0]));
  if (car) { cv.carrera = car.nombre; cv.nivel = car.nivel; }
  for (const x of m.exps || []) {
    const t = sinFechas(x.titulo || "").replace(/\b(actualidad|presente|a la fecha)\b/gi, "").replace(/[()]/g, " ");
    const partes = t.split(/\s*[·|•–—,]\s*|\s+-\s+|\s+en\s+(?=[A-ZÁÉÍÓÚ])/).map(z => z.trim()).filter(z => z && /[a-z]/i.test(z));
    if (!partes.length && !(x.acts || []).length) continue;
    const f = fechasDe(x.titulo || ""), acts = (x.acts || []).map(oracion).filter(Boolean).slice(0, 6);
    cv.experiencias.push({ tipo: /estad[ií]a|pr[aá]ctica|residencia profesional/i.test(x.titulo || "") ? "estadia" : "laboral",
      puesto: oracion(partes[0] || ""), empresa: partes[1] || "", ciudad: partes[2] && !/\d/.test(partes[2]) ? partes[2] : "",
      ini: f[0] || null, fin: x.actual ? null : (f[1] || null), actual: !!x.actual, acts, tools: [] });
  }
  for (const p of m.pros || []) if (p.nombre) cv.proyectos.push({ nombre: oracion(p.nombre), desc: oracion(p.desc || ""), logro: (p.lineas || []).map(oracion).join("\n") });
  cv.blandas = (m.blandas || []).slice(0, 4).map(b => ({ h: b.h, ej: b.ej || "" }));
  cv.skills = [...new Set((m.skills || []).map(marca).filter(x => x && x.length <= 40))].slice(0, 15);
  const vistos = new Set();
  for (const i of m.idiomas || []) {
    const id = idiomaPropio(String(i.idioma).replace(/\s*[(:\-–].*$/, "").replace(/\s+(nivel|[abc][12]\b|b[aá]sico|intermedio|avanzado|nativo|fluido|conversacional).*$/i, "").trim()), k = norm(id); if (!id || vistos.has(k) || /^espa/.test(k)) continue; vistos.add(k);
    const lin = ls.find(l => norm(l).includes(k)) || "", nv = (lin.match(/\b([ABC][12])\b/) || [])[1] || (/nativ/i.test(lin) ? "Nativo" : "");
    cv.idiomas.push({ idioma: id, nivel: nv });
  }
  return cv;
}

/* ---------- Match con la vacante ----------
   modo crear: respuestas { req: "si"|"poco"|"no" }; modo PDF: busca en el texto */
/* Tipo de requisito: formación (carrera), experiencia (años o puesto previo), condición (disponibilidad, residencia, licencia…) o habilidad */
/* Características personales que no son requisitos de un CV (y no deben preguntarse): sexo, edad, estado civil, apariencia */
const PERSONAL_RX = /^(sexo|genero|edad|estado civil)\b|\b(sexo (masculino|femenino|indistinto|indiferente)|\d{2} (a|-) \d{2} anos( de edad)?|anos de edad|edad (de|entre|minima|maxima)|soltero|casad[oa]|sin hijos|complexion|estatura|buena presentacion|excelente presentacion|apariencia|presentacion impecable|reclutamiento (femenino|masculino)|solo (hombres|mujeres))\b/;
/* Líneas del anuncio que no son requisitos (lema, prestaciones, contacto, instrucciones): no se preguntan ni cuentan */
const RUIDO_RX = /^(\$|\d+ ?% (de )?(fondo|vales)|propinas?\b|permiso con goce|\d+ dias de (anticipo|aguinaldo|vacaciones)|te esperamos|postulate|eres el talento|telefono\b|se ofrece|ingreso (bruto|neto)|buscamos|se busca|solicitamos|estamos contratando|unete|whatsapp|(envia|enviar|manda|mandar|envianos) (tu |el |su )?(cv|curriculum|solicitud)|aguinaldo|prima vacacional|vacaciones|pago por hora|fondo de ahorro|vales de despensa|(servicio de )?comedor\b|te estamos buscando|prestaciones|ofrecemos|beneficios|sueldo|salario|bonos?|vacante|requisitos|calendario|envio de|recepcion de documentos|informes|contacto|interesados)\b|@|https?:|www\.|\d{3}[\s.-]?\d{3}[\s.-]?\d{4}|\(\d{2,3}\)\s*\d{4}/;
const noEsReq = r => ["personal", "ignorar"].includes(tipoReq(r));
function tipoReq(r) {
  // «¡Únete…», «°Sueldo…»: los signos del inicio no cuentan; «Escolaridad: Ingeniero Mecánico» → formación
  const n0 = norm(limpiaReq(r)).replace(/^[^a-z0-9]+/, ""), esc = /^(escolaridad|nivel de estudios|nivel academico|grado academico)( minim[oa])?\s*:?\s*/.test(n0) && !/^(escolaridad|nivel de estudios)( y formacion)?\s*$/.test(n0);
  const n = esc ? n0.replace(/^(escolaridad|nivel de estudios|nivel academico|grado academico)( minim[oa])?\s*:?\s*/, "") : n0;
  if (esc && /[a-z]{3}/.test(n) && !PERSONAL_RX.test(n)) return "formacion";
  // Sueldos y listas de prestaciones («$12,000 mensuales», «Fondo de ahorro / Vales / Utilidades»): no son requisitos
  const crudo = norm(String(r || "")).trim();
  if (/^\$|\(\d{3}\)\s*\d{3}\s*\d{4}|(detalles del|atractivo|excelente) (sueldo|salario)|apoyo economico|informacion por whatsapp|\d+ dias de utilidades/.test(crudo)
    || (crudo.match(/fondo de ahorro|vales|prestaciones|utilidades|propinas|uniformes|transporte|seguro de vida|gastos medicos/g) || []).length >= 2) return "ignorar";
  // limpiaReq quita «Lic.» e «Ing.» del inicio; se revisan en el texto original
  if (/^(lic|ing)\.?\s+(en\s+)?[a-z]{4}/.test(norm(String(r || "")).replace(/^[^a-z0-9]+/, "")) && !RUIDO_RX.test(n)) return "formacion";
  if (PERSONAL_RX.test(n)) return "personal";
  if (RUIDO_RX.test(n) || RUIDO_RX.test(crudo) || !/[a-z]{3}/.test(n) || /^(indispensable|deseable|obligatorio)$/.test(n)) return "ignorar";
  if (/^ser (estudiante|egresad)/.test(n)) return "formacion";
  if (/^(minimo|al menos) (\d+|un|una|dos|tres|seis) (anos?|meses)\b/.test(n)) return "experiencia";
  if (/(transporte|auto|automovil|vehiculo|coche|moto|motocicleta) propi[oa]/.test(n)) return "condicion";
  if (/^(licenciatura|ingenieria|carrera|tsu\b|tecnico (en|superior)|bachillerato|preparatoria|secundaria|maestria|titulo|estudiante|egresad|recien egresad)/.test(n) || /^(\w+ )?(concluid[ao]|trunc[ao]) en /.test(n)
    // «Lic. en Turismo», «Ing. Mecatrónica», «Ingeniero(a) en Mecatrónica», «Grado de Maestría», «Estudios mínimo preparatoria», «Formación en cosmetología», «Bachelor's degree»
    || /^(lic\b|licenciad[oa]s? en|ing\b|ingenier[oa]s?( ?\(a\)| ?\/ ?a)? en|grado de (licenciatura|maestria|ingenieria|tecnico)|maestria|posgrado|estudios (minimos?|de|en|profesionales|universitarios|tecnicos)|pasante|profesionista|bachelor|degree|formacion (academica|profesional|en (?!el |la |los |las |servicio))|nivel (licenciatura|tecnico|superior|medio superior))/.test(n)) return "formacion";
  if (/experiencia (minima|minimo|comprobable|previa|de \d|en el puesto)|\d+ (a \d+ )?(anos?|meses) de experiencia|experiencia (laboral )?(de |minima de )?\d+ (a \d+ )?(anos?|meses)/.test(n) || /^\d+ (a \d+ )?(anos?|meses)\b/.test(n)
    // «Experiencia: 1 año como…», «Experiencia laboral: mínima de dos años…», «Experiencia deseable de 1 año en…»
    || /^experiencia( laboral| profesional| previa| deseable)?\s*:?\s*(minima|minimo|comprobable)?\s*(de )?(\d+|un|una|dos|tres|cuatro|cinco|seis) (a (\d+|dos|tres|cuatro|cinco) )?(anos?|meses)\b/.test(n)) return "experiencia";
  if (/disponib|\brolar|turnos?\b|horario|radicar|residir|vivir en|viajar|licencia|vehiculo|camioneta|motocicleta|automovil|manejo de auto|mayor de edad|transmision estandar|pasaporte|visa\b|tarjeta de salud|cartilla|documentacion|documentos|papeleria|constancias?|cv (o solicitud )?impres|solicitud (elaborada|impresa)|presentarse con|residencia|jornada|lunes a (viernes|sabado|domingo)|fines de semana/.test(n)) return "condicion";
  return "habilidad";
}
/* ¿El requisito es un idioma? Devuelve el idioma («Inglés intermedio-avanzado» → «Inglés») o "" */
const IDIOMAS_REQ = { ingles: "Inglés", frances: "Francés", aleman: "Alemán", italiano: "Italiano", portugues: "Portugués", japones: "Japonés", chino: "Chino mandarín", mandarin: "Chino mandarín", coreano: "Coreano", ruso: "Ruso", maya: "Maya", arabe: "Árabe", "lengua de senas": "Lengua de Señas Mexicana", lsm: "Lengua de Señas Mexicana" };
function idiomaReq(r) {
  const n = norm(limpiaReq(r)); if (/\bespanol\b/.test(n) && !Object.keys(IDIOMAS_REQ).some(k => n.includes(k))) return "";
  const k = Object.keys(IDIOMAS_REQ).find(k => new RegExp("\\b" + k + "\\b").test(n));
  if (k) return IDIOMAS_REQ[k];
  return /\bbiling[uü]e\b/.test(n) ? "Inglés" : "";
}
/* ¿Esta experiencia es una estadía? Usa la casilla del asistente; con datos viejos, solo si el puesto empieza con «Estadía» o «Prácticas» */
const esEstadia = x => !!x && (x.tipo ? x.tipo === "estadia" : /^(estad[ií]as?|pr[aá]cticas?)\b/i.test(String(x.puesto || "").trim()));
/* Rangos de fechas de un CV en cualquier formato común: «03/2021 – 02/2023», «Enero 2021 – Febrero 2023», «ene. 2021 - feb. 2023»,
   «Marzo de 2021 a febrero de 2023», «01/03/2021 - 15/02/2023», «2021 - 2023», «2022 – presente». Devuelve [{ a, b, i, seccion }] en meses (año*12 + mes-1).
   Con solo el año se toma la mitad del año (julio a junio) para no inflar ni quitar meses. Las fechas de Educación, Cursos o Proyectos se marcan con su sección. */
const MES_RX = "(ene(?:ro)?|feb(?:rero)?|mar(?:zo)?|abr(?:il)?|may(?:o)?|jun(?:io)?|jul(?:io)?|ago(?:sto)?|sep(?:t(?:iembre)?)?|oct(?:ubre)?|nov(?:iembre)?|dic(?:iembre)?)\\.?";
const PUNTO_RX = `(?:(?:\\d{1,2}\\s*[\\/\\-.]\\s*)?(\\d{1,2})\\s*[\\/\\-.]\\s*((?:19|20)\\d{2})|\\b${MES_RX}\\s*(?:de |del |, ?)?((?:19|20)\\d{2})|\\b((?:19|20)\\d{2}))`;
const RANGO_RX = new RegExp(`${PUNTO_RX}\\s*(?:[–—-]+|\\ba\\b|\\bal\\b|\\bhasta\\b)\\s*(?:${PUNTO_RX.replace(/\((?!\?)/g, "(?:")}|(actual(?:idad|mente)?|presente|a la fecha|la fecha|hoy)\\b)`, "gi");
const PUNTO1 = new RegExp(PUNTO_RX, "i");
const ESCOLAR_RX = /licenciatura|ingenieria|tsu\b|tecnico superior|universidad|preparatoria|bachillerato|secundaria|escuela|colegio|instituto|maestria|diplomado|curso\b|conalep|cecyte|cbtis|uqroo/;
function puntoFecha(t, fin) {
  const m = String(t).match(PUNTO1); if (!m) return null;
  if (m[2]) return +m[2] * 12 + Math.min(11, Math.max(0, +m[1] - 1));
  if (m[4]) return +m[4] * 12 + (MES_TXT[norm(m[3]).slice(0, 3)] || 1) - 1;
  return +m[5] * 12 + (fin ? 5 : 6);   // solo el año: de julio a junio
}
/* Lleva al formato completo las fechas abreviadas de un renglón: «08/22 - 07/24», «Ago. 22 – Jul. 24», «Marzo – Agosto 2024», «Desde 2022» */
const MES_SOLO = MES_RX.replace(/\\\.\?$/, "");
function fechasCompletas(l) {
  let t = String(l);
  // Formatos vistos en CV reales de egresados (22-12-2026):
  // «05-09-2021 a 07-08-2025», «12/06/2023 - 06/10/2025» (día-mes-año) → «09/2021 – 08/2025»
  t = t.replace(/\b(\d{1,2})[-\/.](\d{1,2})[-\/.]((?:19|20)\d{2}|\d{2})\b/g, (m, d, mm, a) => +mm >= 1 && +mm <= 12 && +d <= 31 ? `${mm}/${a.length === 2 ? "20" + a : a}` : m);
  // «Abril/2024» → «Abril 2024»
  t = t.replace(new RegExp(`\\b${MES_RX}\\s*\\/\\s*((?:19|20)\\d{2})`, "gi"), (m, mes, a) => `${mes} ${a}`);
  // «7 de enero del 2025 al 26 de noviembre de 2026» → «enero 2025 al noviembre 2026»
  t = t.replace(new RegExp(`\\b\\d{1,2}\\s+de\\s+${MES_RX}\\s+(?:de|del)\\s+((?:19|20)\\d{2})`, "gi"), (m, mes, a) => `${mes} ${a}`);
  // «Abril 2025, Actualidad» → «Abril 2025 – Actualidad»
  t = t.replace(/((?:19|20)\d{2})\s*,\s*(actual\w*|presente|a la fecha|hoy)\b/gi, "$1 – $2");
  // «(2026) (ENERO - JUNIO)» → «ENERO 2026 – JUNIO 2026»
  t = t.replace(new RegExp(`\\(\\s*((?:19|20)\\d{2})\\s*\\)\\s*\\(\\s*${MES_RX}\\s*[–—-]+\\s*${MES_RX}\\s*\\)`, "gi"), (m, a, m1, m2) => `${m1} ${a} – ${m2} ${a}`);
  // «Mayo 2026 - Noviembre» (sin año al final): el segundo mes toma el mismo año
  t = t.replace(new RegExp(`\\b${MES_RX}\\s*(?:de |del )?((?:19|20)\\d{2})\\s*([–—-]+|\\ba\\b|\\bal\\b)\\s*${MES_RX}(?![\\s\\w.,]*(?:19|20)\\d{2})`, "gi"), (m, m1, a, sep, m2) => `${m1} ${a} – ${m2} ${a}`);
  // «2025- 2026», «2024-2024»: espacios disparejos alrededor del guion
  t = t.replace(/\b((?:19|20)\d{2})\s*-\s*((?:19|20)\d{2}|actual\w*|presente)\b/gi, "$1 – $2");
  // mm/aa – mm/aa (año de dos dígitos solo dentro de un rango)
  t = t.replace(/\b(\d{1,2})\s*\/\s*(\d{2})\s*([–—-]+|\ba\b|\bal\b)\s*(\d{1,2})\s*\/\s*(\d{2})(?![\d\/])/g, (m, a, b, sep, c, d) => `${a}/20${b} – ${c}/20${d}`);
  t = t.replace(/\b(\d{1,2})\s*\/\s*(\d{2})\s*([–—-]+|\ba\b|\bal\b)\s*(actual\w*|presente|a la fecha|la fecha|hoy)/gi, (m, a, b, sep, f) => `${a}/20${b} – ${f}`);
  // «Ago. 22» → «Ago. 2022»
  t = t.replace(new RegExp(`\\b${MES_RX}\\s+(\\d{2})(?![\\d/])`, "gi"), (m, mes, a) => `${mes} 20${a}`);
  // «Marzo – Agosto 2024»: el primer mes toma el año del segundo
  t = t.replace(new RegExp(`\\b${MES_RX}\\s*([–—-]+|\\ba\\b|\\bal\\b)\\s*${MES_RX}\\s*(?:de |del )?((?:19|20)\\d{2})`, "gi"), (m, m1, sep, m2, a) => `${m1} ${a} – ${m2} ${a}`);
  // «Desde 2022», «Desde marzo de 2022» → hasta hoy
  t = t.replace(new RegExp(`\\bdesde\\s+((?:${MES_RX}\\s*(?:de |del )?)?(?:19|20)\\d{2})`, "gi"), (m, f) => `${f} – actualidad`);
  return t;
}
function rangosFechas(texto) {
  const ls = String(texto || "").split("\n").map(fechasCompletas), hoy = new Date(), ahora = hoy.getFullYear() * 12 + hoy.getMonth(), out = [];
  let seccion = "";
  ls.forEach((l, i) => {
    const tt = tituloPdf(l); if (tt) { seccion = tt; return; }
    for (const m of l.matchAll(RANGO_RX)) {
      const txt = m[0], partes = txt.split(/\s*(?:[–—]+|\s-+\s|(?<=\d)-(?=\d)|(?<=[a-z.])\s*-\s*(?=\d|[a-z])|\ba\b|\bal\b|\bhasta\b)\s*/i).filter(Boolean);
      const a = puntoFecha(partes[0], false), esAct = /actual|presente|la fecha|hoy/i.test(partes[partes.length - 1]);
      let b = esAct ? ahora : puntoFecha(partes.slice(1).join(" ") || "", true);
      // «2024-2024»: mismo año sin meses; cuenta como poco tiempo (igual que un año suelto), sin inflar
      if (a !== null && b !== null && b < a && Math.floor(a / 12) === Math.floor(b / 12)) b = a;
      if (a === null || b === null || b < a || b - a > 600) continue;
      out.push({ a, b: Math.min(b, ahora), i, seccion });
    }
  });
  return out;
}
/* ¿El rango es de estudios y no de trabajo? Por su sección o, sin secciones, porque el renglón o el anterior hablan de una escuela */
// Fuera de Experiencia, un renglón que habla de una escuela es de estudios aunque el diseño lo haya dejado en otra sección (títulos en columna lateral)
const esDeEstudios = (r, ls) => ["educacion", "certs", "proyectos", "idiomas"].includes(r.seccion) || (r.seccion !== "experiencia" && ESCOLAR_RX.test(norm([ls[r.i - 1], ls[r.i]].join(" "))));
/* Meses trabajados según los rangos de fechas del CV, sin contar estadías, prácticas ni estudios, y sin duplicar traslapes */
function mesesExperiencia(texto) {
  const ls = String(texto || "").split("\n"), meses = new Set();
  for (const r of rangosFechas(texto)) {
    if (esDeEstudios(r, ls)) continue;
    const ctx = [ls[r.i - 1], ls[r.i], ls[r.i + 1]].join(" ");
    if (/estad[ií]a|pr[aá]cticas? profesional/i.test(ctx)) continue;
    for (let k = r.a; k <= r.b; k++) meses.add(k);
  }
  // Renglones de trabajo sin rango: duración escrita («Mesero (6 meses)», «Cajero · 2 años») o un año suelto («Mesero · 2024», cuenta como poco tiempo)
  let extra = 0, seccion = "";
  const conRango = new Set(rangosFechas(texto).map(r => r.i));
  ls.forEach((l, i) => {
    const tt = tituloPdf(l); if (tt) { seccion = tt; return; }
    if (conRango.has(i) || ["educacion", "certs", "proyectos", "idiomas"].includes(seccion) || ESCOLAR_RX.test(norm(l)) || /estad[ií]a|pr[aá]cticas? profesional|de experiencia/i.test(l)) return;
    const d = norm(l).match(/(?:\(|[·|,–—-]\s*)(\d{1,2})\s*(meses|mes|anos|ano)\)?\s*$/);
    if (d) extra += +d[1] * (/^ano/.test(d[2]) ? 12 : 1);
    else if (/(^|[·|,–—-]\s*|\s)(19|20)\d{2}\s*$/.test(l.trim()) && !/(19|20)\d{2}\D+(19|20)\d{2}/.test(l)) extra += 1;
  });
  return meses.size + extra;
}
/* Periodos de más de un año sin actividad entre experiencias (incluye estadías). Devuelve [{ desde, hasta }] en «mm/aaaa» */
function huecos(texto) {
  const ls = String(texto || "").split("\n");
  const rs = rangosFechas(texto).filter(r => !esDeEstudios(r, ls)).map(r => [r.a, r.b]).sort((x, y) => x[0] - y[0]);
  const out = [], f = k => `${String(k % 12 + 1).padStart(2, "0")}/${Math.floor(k / 12)}`;
  let fin = rs.length ? rs[0][1] : 0;
  for (const [a, b] of rs.slice(1)) { if (a - fin > 12) out.push({ desde: f(fin), hasta: f(a) }); fin = Math.max(fin, b); }
  return out;
}
/* ---------- Equivalencias: lo que pide la vacante y cómo se ve en un CV ----------
   req: cómo lo escribe la empresa (texto sin acentos); cv: evidencias que lo demuestran.
   Si «todas» está, el requisito trae dos partes («preventivo y correctivo») y cada una necesita su evidencia: con una sola cuenta a medias. */
const EQUIVALENCIAS = [
  { req: /(atencion|servicio|trato)( amable)? (al|a|con)( el)? (cliente|huesped|usuario|public|pacient|comensal|turista|visitante|socio)|servicio al cliente|atencion personalizada|customer (service|experience)|guest (service|relations)/,
    cv: /\b(atend\w*|atiend\w*|asesor\w*|orient\w*|recib\w*)\b[^.\n]{0,40}\b(client|huesped|usuario|public|pacient|comensal|turista|visitante|mesas|llamadas|socio|pasajer)|servicio al cliente|atencion (al|a|personalizada)|recepcion(?! de (mercancia|material|documento|pedido|producto|paquete))|mostrador|front desk|concierge|mesero|meser[ao]|cajer[ao]|hostess|guest|call center|customer/ },
  { req: /(?<!punto de )\bventas?\b|comercial|vendedor|ejecutiv\w* de cuenta|prospecci|cierre de (ventas|tratos)/,
    cv: /\bvend[ií]\w*|\bvendimos\b|\bventas\b|asesor\w* comercial|ejecutiv\w* (de )?(ventas|cuenta)|vendedor|prospect\w*|cerr[eé] \d+|cuota|meta de venta|cliente(s)? nuevos/ },
  { req: /redes sociales|social media|community manager|marketing digital|contenido digital/,
    cv: /instagram|facebook|tiktok|meta business|redes sociales|community manager|social media|linkedin|publicaciones|contenido digital|google ads|meta ads|marketing digital/ },
  { req: /despacho contable|despacho de contadores|firma contable|despacho fiscal/, cv: /despacho|firma (contable|de contadores)|contadores publicos|asociados\b/ },
  { req: /sistemas? contables?|software contable|paqueteria contable|programas? contables?/, cv: /contpaq|aspel|\bsap\b|\bcoi\b|\bnoi\b|quickbooks|odoo|microsip|sistemas? contables?|software contable/ },
  { req: /contab|contadur/, cv: /contab|contadur|contador|contpaq|aspel|conciliacion|declaracion|polizas?\b|cuentas por (cobrar|pagar)|estados financieros|impuestos/ },
  { req: /factura|cfdi|timbrado/, cv: /facturacion|factur(e|o|aba|amos)\b|(emit|elabor|gener|realic|hic)\w* (\d+ )?(las )?facturas|cfdi|contpaq|aspel|timbr/ },
  { req: /reclut|seleccion de personal|atraccion de talento|headhunt/, cv: /reclut|candidat|seleccion de personal|vacantes|atraccion de talento|entrevist/ },
  { req: /mantenimiento preventivo y correctivo|mantenimiento correctivo y preventivo/, todas: [/preventiv/, /correctiv|repar|fallas?\b|averias?|arregl/] },
  { req: /mantenimiento preventivo/, cv: /preventiv/ },
  { req: /mantenimiento correctivo/, cv: /correctiv|repar\w*|fallas?\b|averias?|arregl/ },
  { req: /electric|instalaciones electricas/, cv: /electric|tableros?\b|cableado|baja tension|media tension|luminarias|voltaje|multimetro|contactos electricos|subestacion/ },
  { req: /refrigeracion y (aire acondicionado|\baa\b)|(aire acondicionado|\baa\b) y refrigeracion/, todas: [/refrigera|camara fria|chiller/, /aire acondicionado|minisplit|mini split|hvac|climas?\b|fan ?coil|chiller/] },
  { req: /refrigeracion/, cv: /refrigera|camara fria|chiller|cuarto frio/ },
  { req: /aire acondicionado|hvac|\baa\b/, cv: /aire acondicionado|minisplit|mini split|hvac|climas?\b|fan ?coil|chiller|\baa\b/ },
  // De los flyers de 2026 (Bolsa de Trabajo UT Cancún)
  { req: /conciliacion/, cv: /concili\w*|estados de cuenta/ },
  { req: /cuentas por (pagar|cobrar)/, cv: /cuentas por (pagar|cobrar)|pagos? a proveedores|cobranza|program\w* (los )?pagos/ },
  { req: /banca (en linea|electronica)|dispersion/, cv: /banca|transferencias|dispersion|pagos electronicos|portal bancario/ },
  { req: /planos/, cv: /planos|autocad|revit|sketch ?up|dibujo tecnico/ },
  { req: /analisis de (datos|informacion)|analista de datos|\bkpis?\b|indicadores/, cv: /analic\w* (los |las )?(datos|indicadores|metricas|ventas|resultados|informacion)|\bkpis?\b|indicadores|power bi|tableau|dashboard|estadistic/ },
  { req: /redaccion|ortografia/, cv: /redact\w*|redaccion|textos|articulos|blog|copywriting|boletin/ },
  { req: /caja chica|manejo de caja|cuadre de caja|corte de caja/, cv: /\bcaja\b|arqueo/ },
  { req: /cosmetolog|terapias corporales|faciales|masaj/, cv: /cosmetolog|facial|masaj|terapias? (corporal|de spa)|\bspa\b|tratamientos (corporales|faciales)/ },
  { req: /docencia|manejo de grupos|impartir (clases|la materia|cursos)/, cv: /impart\w*|docen\w*|clases|instructor|manejo de grupos|capacit\w* a (\d+|grupos)/ },
  { req: /plomeria|hidraulic|fontaner/, cv: /plomer|hidraulic|tuberia|fontaner|bombas? de agua|fugas/ },
  { req: /inventario|existencias|kardex/, cv: /inventari|conteos?\b|almacen|stock|existencias|kardex|entradas y salidas/ },
  { req: /almacen|bodega|logistica de almacen|surtido|picking/, cv: /almacen|bodega|inventari|mercancia|montacargas|surt\w*|picking|recepcion de mercancia|embarques?/ },
  { req: /bajo presion|tolerancia a la presion|presion laboral/, cv: /presion|temporada alta|alta demanda|urgenc|cierre de mes|alta afluencia|ocupacion (al|del) \d+/ },
  { req: /diseno grafico|diseno digital|paqueteria adobe|suite de adobe|adobe/, cv: /photoshop|illustrator|indesign|canva|figma|corel|diseno grafico|disene (logos?|piezas|banners|publicaciones|carteles|flyers|volantes|la imagen)|premiere|after effects/ },
  { req: /reposter|pasteler|panader/, cv: /reposter|pastel|postre|panader|pan dulce|bolleria|chocolat|galletas/ },
  { req: /terminal|punto de venta|\btpv\b|\bpos\b/, cv: /terminal|punto de venta|\btpv\b|\bpos\b|micros|caja registradora|cobr[eéo]/ },
  { req: /telefon|llamadas|conmutador|call center|centro de contacto/, cv: /telefon|llamadas|conmutador|call center|centro de contacto/ },
  { req: /\breportes?\b|\binformes?\b/, cv: /report|informe|indicadores|dashboard|tableros? de/ },
  { req: /liderazgo|manejo de personal|personal a (su )?cargo|coordinacion de (personal|equipos)|supervision de personal|manejo de equipos?/,
    cv: /\bdirig\w*|coordin\w* (a )?(un )?(equipo|grupo|\d+)|equipo de \d+|a (mi )?cargo de \d+|tuve a mi cargo|supervis\w* (a )?(\d+|un equipo|al personal)|\blidere\b|\blideraba\b|lider de (equipo|proyecto|grupo|area|turno)|\bjef[ae]\b|supervisor|gerente|encargad\w* de turno/ },
  { req: /nomina/, cv: /nomina|\bnoi\b|finiquito|imss|isr\b/ },
  { req: /experiencia en (hoteleria|hoteles?|resorts?|hospitalidad|el ramo hotelero|turismo)|ramo hotelero|sector hotelero/,
    cv: /\bhotel(es)?\b|resort|hostal|hospedaje|posada|all inclusive|tiempo compartido|club vacacional|front desk|ama de llaves|housekeeping/ },
  { req: /experiencia en (restaurantes?|alimentos y bebidas|a ?& ?b|cocina|bares?)|ramo restaurantero/, cv: /restaurant|meser|cocin|\bbar\b|comensal|alimentos y bebidas|cafeteria|banquete|chef|steward/ },
  { req: /logistica de eventos|organizacion de eventos|eventos sociales|eventos corporativos/, cv: /evento|congreso|banquete|boda|feria|expo|convencion/ },
  { req: /programacion|desarrollo de software|desarrollo web|programador|desarrollador/, cv: /programacion|programador|program(e|aba) (en|aplicaci|sistemas?|la pagina|el sitio|una app|un sistema|scripts?|el backend|el frontend|videojuegos)|desarroll\w* (de )?(software|aplicaci|la pagina|sitios?|web|sistema|una app|un sistema)|javascript|python|java\b|php|html|react|node|c#|sql/ },
  // De los CV reales de egresados (22-12-2026): cómo escriben los estudiantes lo que piden las vacantes
  { req: /paqueteria office|microsoft office|\boffice\b|ofimatic|paqueteria basica/, cv: /\boffice\b|microsoft 365|ofimatic|paqueteria|\bword\b|\bexcel\b|powerpoint|google workspace|google (docs|sheets)/ },
  { req: /front desk|recepcion(ista)? de hotel|recepcion hotelera/, cv: /front desk|recepci|check[- ]?in|registro de huespedes|opera pms/ },
  { req: /montacargas/, cv: /montacargas|patin hidraulico|apilador/ },
  { req: /motores? (marinos?|fuera de borda|nauticos?)|embarcaciones|nautic|naval/, cv: /mercury|yamaha|suzuki|fuera de borda|motores? marinos?|embarcacion|lancha|catamaran|nautic|yate|ferry|varada|astillero/ },
  { req: /mantenimiento predictivo|predictivo/, cv: /predictiv|termografi|vibraciones|analisis de aceite/ },
  { req: /auditoria|auditor/, cv: /auditor|\bnia\b|normas internacionales de auditoria|papeles de trabajo|muestreo|procedimientos sustantivos/ },
  { req: /\bniif\b|\bifrs\b|normas de informacion financiera|\bnif\b/, cv: /\bniif\b|\bifrs\b|\bnif\b|normas de informacion financiera/ },
  { req: /creacion de contenido|generacion de contenido|contenido (para|en) redes|copywriting/, cv: /contenido|publicaciones|\bcopys?\b|reels|videos? (para|en) (redes|tiktok|instagram)|capcut|copywriting/ },
  { req: /higiene|manejo higienico|distintivo h|inocuidad|seguridad alimentaria|manejo de alimentos/, cv: /higien|inocuidad|distintivo h|seguridad alimentaria|manejo (higienico )?de alimentos|servsafe|bpm\b|buenas practicas de manufactura/ },
  { req: /instrumentos de medicion|herramientas de medicion|metrologia|multimetro|vernier/, cv: /multimetro|vernier|calibrador|micrometro|herramientas de medicion|instrumentos de medicion|metrolog|amperimetro|megger/ },
  { req: /interpretacion de (planos|diagramas|manuales)|diagramas electricos|lectura de (planos|diagramas)/, cv: /diagramas?|planos|manuales tecnicos|interpretacion de manuales/ },
];
/* Carreras que una empresa escribe de un modo y la UT de otro («Contabilidad» = «Contaduría») */
const CARRERA_EQ = [[/contab|contadur|contador/, /contadur|contab/], [/turism|turistic/, /turism|turistic|hoteleria/], [/hoteler|hospitalidad/, /hoteleria|turism|turistic/],
  [/sistemas|informatic|computacion|tecnologias? de la informacion|\bti\b|software/, /tecnologia de la informacion|sistemas|informatic|software|redes digitales|computacion/],
  [/recursos humanos|capital humano|talento humano|gestion del talento/, /capital humano|talento humano|recursos humanos/], [/mercadotecnia|marketing/, /mercadotecnia|marketing/],
  [/gastronom|artes culinarias|cocina/, /gastronom|artes culinarias/], [/administracion|administrador/, /administracion/],
  [/mantenimiento|electromecanic|mecatronic/, /mantenimiento/], [/negocios|comercio/, /negocios/]];
/* Nivel de idioma en una escala de 1 (A1) a 6 (C2); 7 = nativo */
const NIVEL_TXT = [[/nativ|lengua materna/, 7], [/intermedio[- ]avanzado|intermedio alto|upper/, 4], [/intermedio[- ]bajo|pre[- ]?intermedi/, 2],
  [/conversational|buen nivel|buen manejo|buen dominio/, 3], [/proficien/, 5], [/\bde servicio\b|para (atender|atencion a) (huespedes|clientes)/, 2], [/\bc2\b|bilingue|dominio total/, 6], [/\bc1\b|avanzad|fluid|fluent|advanced/, 5], [/\bb2\b|intermedio[- ]avanzado|intermedio alto|upper/, 4],
  [/\bb1\b|intermedi|conversacional|intermediate/, 3], [/\ba2\b|basico[- ]intermedio/, 2], [/\ba1\b|basic|elemental|principiante/, 1]];
const nivelDe = t => {
  // «Inglés intermedio* / Inglés avanzado**»: cada nivel es para una plaza distinta; cuenta el más bajo
  const partes = String(t || "").split(/\s*[\/;]\s*|\s+-\s+(?=ingl|nivel)/).filter(x => /[a-z]{3}/i.test(x));
  if (partes.length > 1 && /\*/.test(t)) { const vs = partes.map(nivelDe).filter(Boolean); if (vs.length > 1) return Math.min(...vs); }
  const n = norm(t); for (const [rx, v] of NIVEL_TXT) if (rx.test(n)) return v;
  const toefl = (n.match(/toefl\D{0,10}(\d{3})/) || [])[1]; if (toefl) return +toefl >= 627 ? 6 : +toefl >= 543 ? 5 : +toefl >= 460 ? 3 : 2;
  const toeic = (n.match(/toeic\D{0,10}(\d{3})/) || [])[1]; if (toeic) return +toeic >= 945 ? 6 : +toeic >= 785 ? 5 : +toeic >= 550 ? 4 : +toeic >= 400 ? 3 : 2;
  const pct = (n.match(/(\d{2,3})\s*%/) || [])[1]; if (pct) return +pct >= 80 ? 5 : +pct >= 70 ? 4 : +pct >= 50 ? 3 : +pct >= 30 ? 2 : 1;   // «Inglés 80 %»
  if (/\b(nivel )?medio\b|\btecnico\b/.test(n)) return 3;
  return 0;
};
function cubreIdioma(texto, r) {
  const id = idiomaReq(r); if (!id) return null;
  // Las certificaciones de inglés cuentan como renglón de inglés aunque no digan «inglés» («TOEIC 750», «Cambridge B2 First»)
  const k = norm(id).split(" ")[0], ls = String(texto || "").split("\n").filter(l => norm(l).includes(k) || (k === "ingles" && /\b(toeic|toefl|ielts|cambridge|first certificate|fce|cae)\b/.test(norm(l))));
  if (!ls.length) return 0;
  const pide = nivelDe(limpiaReq(r).replace(/ingles|frances|aleman|italiano|portugues/gi, "")) || 1;
  // El nivel puede venir en el mismo renglón («Inglés B1») o junto al nombre del idioma en una lista («Idiomas: Inglés (B2), Francés (A2)»)
  const tiene = Math.max(...ls.map(l => { const n = norm(l), i = Math.max(0, n.indexOf(k));
    if (/bilingue/.test(n) && k !== "espanol") return 6;                     // «Bilingüe español-inglés»
    return nivelDe(n.slice(i, i + 40)) || (n.indexOf(k) < 0 ? nivelDe(n) : 0); }));
  return !tiene ? .5 : tiene >= pide ? 1 : .5;
}
function cubreConcepto(n, r) {
  const q = norm(limpiaReq(r));
  for (const c of EQUIVALENCIAS) {
    if (!c.req.test(q)) continue;
    if (c.todas) { const k = c.todas.filter(x => x.test(n)).length; return k === c.todas.length ? 1 : k ? .5 : 0; }
    return c.cv.test(n) ? 1 : 0;
  }
  return null;
}
/* «Manejo de paquetería Office»: Excel, Word, PowerPoint u Outlook cuentan; con 2 o más (o «Office/Microsoft 365») está completo */
function cubreOffice(n, r) {
  if (!/\b(paqueteria )?(microsoft )?office\b|ofimatica|paqueteria basica/.test(norm(limpiaReq(r))) || /excel|word|powerpoint/.test(norm(limpiaReq(r)))) return null;
  if (/\boffice\b|microsoft 365|office 365|ofimatica/.test(n)) return 1;
  const k = ["excel", "word", "powerpoint", "outlook", "google workspace", "google sheets", "google docs"].filter(x => new RegExp("\\b" + x + "\\b").test(n)).length;
  return k >= 2 ? 1 : k ? .5 : 0;
}
/* ¿Qué tanto cubre el CV un requisito? 1, .5, 0, o null si no se puede saber leyendo un CV */
/* ¿La licenciatura, ingeniería o maestría del CV sigue en curso? («Egreso esperado: 08/2027», «2024 – actual», «cursando»)
   Solo si TODOS sus renglones de grado superior están en curso; se mira el renglón y los 2 siguientes (sin pasar a otro grado). */
const EN_CURSO_RX = /egreso esperado|en curso|cursando|actualmente|\bactual(idad)?\b|\bpresente\b|\bhoy\b/;
function supEnCurso(texto) {
  const ls = norm(texto).split("\n"), anio = new Date().getFullYear(), GRADO = /\b(licenciatur|ingenieri|maestri)/;
  const idx = ls.map((l, i) => GRADO.test(l) && !/^(tecnico superior|tsu)\b/.test(l.trim()) ? i : -1).filter(i => i >= 0);
  if (!idx.length) return false;
  return idx.every(i => {
    let bloque = ls[i];
    for (let k = i + 1; k <= i + 2 && k < ls.length; k++) { if (GRADO.test(ls[k]) || /^(tecnico superior|tsu)\b/.test(ls[k].trim())) break; bloque += " " + ls[k]; }
    return EN_CURSO_RX.test(bloque) || (bloque.match(/\b20\d\d\b/g) || []).some(y => +y > anio);
  });
}
function cubreReq(texto, r, m = {}) {
  const tipo = tipoReq(r), n = norm(texto);
  if (["condicion", "personal", "ignorar"].includes(tipo)) return null;
  if (tipo === "formacion") {
    // Quita introducciones («Recién egresado de», «Estudiante de últimos semestres o recién egresado(a) de:») para encontrar el grado
    const q = norm(limpiaReq(r)).replace(/\b(concluid[ao]|trunc[ao]|titulad[ao]|indispensable|deseable)\b/g, " ")
      .replace(/^(estudiante( de (los )?ultimos (semestres|cuatrimestres))?( o)?\s*)?(recien )?(egresad[oa](\(a\))?|estudiante)?\s*(de|en)?\s*:?\s*/, "").replace(/\s+/g, " ").trim();
    const grado = (q.match(/^(licenciatura|ingenieria|tsu|tecnico superior universitario|tecnico|carrera tecnica|bachillerato|preparatoria|maestria)/) || [])[1] || "";
    const alts = q.replace(/^(licenciatura|ingenieria|tsu|tecnico superior universitario|carrera tecnica|tecnico|bachillerato|preparatoria|maestria)\s*(en\s+)?/, "")
      .split(/,|\s+y\/o\s+|\s+o\s+|\/|\s+u\s+/).map(a => a.replace(/^(licenciatura|ingenieria|lic\.?|ing\.?)\s+(en\s+)?/, "").replace(/\b(a ?fin|afines)\b/g, "").trim()).filter(a => a.length > 2);
    // Si pide licenciatura, ingeniería o maestría y el CV solo tiene TSU de esa carrera, cuenta a medias (modelo UT: TSU primero)
    const superior = /^(licenciatura|ingenieria|maestria)$/.test(grado), tieneSup = /\b(licenciatur|licenciad|ingenieri|ingenier[oa]\b|maestri|lic\.|ing\.)/.test(n);
    // Si la pide y la del CV sigue en curso, también cuenta a medias, salvo que la vacante acepte estudiantes o pasantes
    const aceptaCurso = /estudiante|cursando|pasante|trunc|ultimos (semestres|cuatrimestres)|en curso/.test(norm(r));
    const nivel = v => superior && (!tieneSup || (!aceptaCurso && supEnCurso(texto))) ? Math.min(v, .5) : v;
    // Cada carrera se compara por sus palabras distintivas («talento», «administracion»), nunca por las genéricas
    // («gestion», «desarrollo», «licenciatura», «egresado»): todas deben aparecer en el CV
    const GENERICAS = /^(licenciatura|ingenieria|tecnico|tecnica|superior|universitario|carrera|carreras|egresado|egresada|estudiante|semestres|cuatrimestres|ultimos|terminada|concluida|recien|gestion|desarrollo|ciencias|estudios|area|areas|relacionadas?|similar|similares|afin|afines|otras?|cualquier|profesional|nivel)$/;
    const distintivas = a => a.split(/\s+/).filter(w => w.length >= 5 && !GENERICAS.test(w));
    const coincide = a => { const ws = distintivas(a); return ws.length > 0 && ws.every(w => n.includes(w.slice(0, Math.max(5, w.length - 2)))); };
    if (alts.some(a => n.includes(a) && distintivas(a).length) || alts.some(a => CARRERA_EQ.some(([pide, cv]) => pide.test(a) && cv.test(n))) || alts.some(coincide)) return nivel(1);
    if (/a ?fin|afines/.test(q) && (!grado || n.includes(grado.split(" ")[0]))) return .5;
    return grado === "bachillerato" || grado === "preparatoria" ? (/(licenciatura|ingenieria|tsu|tecnico superior)/.test(n) ? 1 : 0) : 0;
  }
  if (tipo === "experiencia") {
    // Lo que pide: «2 años», «1 a 2 años» (se toma el mínimo) o «6 meses»
    const q = norm(r), mPide = q.match(/(\d+)\s*(?:a \d+\s*)?(anos?|meses|mes)\b/);
    const pide = mPide ? +mPide[1] * (/^mes/.test(mPide[2]) ? 1 : 12) : 12;
    const dice = +((n.match(/(\d+)\s*anos? de experiencia/) || [])[1] || 0) * 12;
    const tiene = Math.max(mesesExperiencia(texto), dice);
    // Con algo de experiencia, aunque sea poca o sin fechas claras, cuenta a medias
    return tiene >= pide ? 1 : tiene > 0 ? .5 : 0;
  }
  // Idioma con nivel («Inglés intermedio» ↔ «Inglés B1»)
  const ci = cubreIdioma(texto, r); if (ci !== null) return ci;
  // Habilidad blanda («Actitud de servicio y trato amable»): cuenta completa si el CV la demuestra con un ejemplo en Habilidades blandas
  const hb = blandaDe(limpiaReq(r));
  if (hb) { const b = (m.blandas || []).find(x => x.h === hb); if (b) return b.ej && words(b.ej).length >= 8 ? 1 : .5; }
  // Paquetería Office y equivalencias conocidas («Atención a huéspedes» ↔ «Atendí a 40 huéspedes»); si no hay evidencia, se sigue midiendo como antes
  const co = cubreOffice(n, r); if (co !== null) return co;
  // Un concepto conocido sin evidencia no cuenta a medias por palabras sueltas («Redes Cisco» no es «redes sociales»)
  const porConcepto = (rq, solo) => { const ce = cubreConcepto(n, rq); if (ce === null) return null;
    // Sin evidencia del concepto solo cuenta si la frase completa aparece tal cual («manejo de grupos»), no por palabras sueltas («grupos de turistas»)
    const v = ce ? Math.max(ce, cobertura(texto, rq)) : (!/^experiencia/.test(norm(limpiaReq(rq))) && n.includes(norm(limpiaReq(rq)).replace(/[.;:]+$/, "")) ? 1 : 0);
    // Una actitud («actitud de servicio», «trato amable») sin ejemplo propio cuenta a medias aunque el puesto la muestre; una función («atención al cliente») cuenta completa
    return hb && solo && /actitud|trato amable|amabilidad|vocacion|disposicion|calidez|empatia|cortes/.test(norm(rq)) ? Math.min(v, .5) : v; };
  // Requisito con dos partes («logística de eventos y seguimiento de programas»): cada parte necesita su evidencia
  const partes = limpiaReq(r).replace(/^(conocimientos?|experiencia|manejo|dominio)\s+(en|de)\s+/i, "").split(/\s*,\s*|\s+y\s+/).map(x => x.trim()).filter(Boolean);
  const todas = EQUIVALENCIAS.some(c => c.todas && c.req.test(norm(limpiaReq(r))));
  if (!todas && partes.length >= 2 && partes.every(x => words(x).length >= 2) && partes.some(x => cubreConcepto(n, x) !== null)) {
    const vs = partes.map(x => { const c = porConcepto(x, true); return c !== null ? c : cobertura(texto, x); });
    return vs.every(v => v >= 1) ? 1 : vs.some(v => v > 0) ? .5 : 0;
  }
  const pc = porConcepto(r, true); if (pc !== null) return pc;
  // Herramientas: cuenta que aparezcan en el CV (el nivel «intermedio» casi nunca se escribe)
  const hs = herramientasEn(r);
  if (hs.length) { const k = hs.filter(h => n.includes(norm(h))).length / hs.length; return k >= .99 ? 1 : k > 0 ? .5 : 0; }
  // Listas («Experiencia en NOM-035, clima laboral, planes de sucesión…»): cuenta cuántos elementos se ven
  const items = limpiaReq(r).replace(/^(experiencia|conocimientos?|manejo|dominio)\s+(en|de)\s+/i, "").split(/\s*,\s*|\s+y\s+(?=[^,]+$)/).map(x => x.trim()).filter(x => x.length > 2);
  if (items.length >= 3) { const k = items.filter(x => cobertura(texto, x) >= .5).length / items.length; return k >= .6 ? 1 : k >= .25 ? .5 : 0; }
  // Si el requisito trae una sigla o herramienta entre paréntesis («… (INEGI)») y el CV la menciona, cuenta al menos a medias
  const par = (limpiaReq(r).match(/\(([^)]+)\)/) || [])[1], c = cobertura(texto, r);
  return par && n.includes(norm(par)) ? Math.max(.5, c) : c;
}
/* Quita etiquetas HTML y signos < > pegados por error, sin tocar el resto del texto */
const sinEtiquetas = t => String(t == null ? "" : t).replace(/<(script|style)\b[^]*?(<\/\1\s*>|$)/gi, " ").replace(/<\/?[a-z!][^<>]{0,300}>/gi, " ").replace(/[<>]/g, "").replace(/[ \t]{2,}/g, " ").replace(/ *\n */g, "\n").replace(/^ +| +$/g, "");
const limpiaReq = r => String(r || "").replace(/^[\s✓✔►▶•·*\-–—>]+/, "").replace(/^[a-zA-Z0-9]{1,3}[.)]\s+/, "").replace(/\*+/g, "")
  .replace(/\s*\((indispensable|deseable|obligatorio|obligatoria)\)\s*/gi, " ").replace(/\s+/g, " ").trim();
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
/* ---------- Palabras clave para los filtros (ATS e IA) ----------
   Muchos reclutadores filtran CV con apps que buscan las palabras tal como las escribe la vacante. Si la vacante no trae palabras clave
   capturadas, se sacan de sus requisitos: «Manejo de paquetería Office» → «paquetería Office»; «Excel intermedio» → «Excel»;
   «Inglés intermedio» → «inglés intermedio». No se sacan de condiciones (horario, licencia…), años de experiencia ni carrera. */
const PREFIJO_CLAVE = /^(buen|excelente|amplio|solido)?\s*(manejo|uso|dominio|conocimientos?|nociones|habilidad(es)?|experiencia|capacidad|gusto)( (basicos?|solidos?|avanzados?|intermedios?|comprobables?))?( (en|de|del|para|por|con))?( (el|la|los|las))?\s+/i;
const NIVEL_CLAVE = /\s+(basico|intermedio|avanzado|intermedio[- ]avanzado|indispensable|deseable|comprobable)$/i;
const NIVEL_PALABRA = { A1: "básico", A2: "básico", B1: "intermedio", B2: "intermedio-avanzado", C1: "avanzado", C2: "avanzado" };
function claveDe(r) {
  const t = tipoReq(r); if (["condicion", "experiencia", "formacion", "personal", "ignorar"].includes(t)) return [];
  let q = limpiaReq(r).replace(/[.;]+$/, "").trim(), prev;
  q = q.replace(/^[^:]{2,40}:\s*/, m => words(m).length <= 5 ? "" : m);          // «Habilidades:», «Conocimientos básicos en:»
  q = q.replace(/^(deseable|indispensable|preferente(mente)?|obligatorio)\s*:?\s+/i, "").replace(/\s+(deseable|indispensable|preferente)$/i, "");
  // El prefijo se busca sin acentos («Conocimientos básicos de…») y se corta del texto original
  do { prev = q; const mm = norm(q).match(PREFIJO_CLAVE) || norm(q).match(/^((excelente|buen[ao]?|alt[oa]|gran|solid[oa]|ampli[oa])\s+(sentido de\s+)?|(contar con|tener|ser|saber)\s+|(y|e)\s+)/);
    if (mm) q = q.slice(mm[0].length).trim(); } while (q !== prev);
  // Lo que va entre paréntesis se lee aparte: «otras paqueterías de Office (Word, PowerPoint)» → Word, PowerPoint
  const dentro = [...q.matchAll(/\(([^)]*)\)/g)].map(m => m[1]).join(", ");
  q = q.replace(/\([^)]*\)?/g, " ").replace(/\s+/g, " ").trim();
  const id = idiomaReq(r), out = [];
  const nuevo = x => { x = x.replace(/[.;:]+$/, "").replace(/^(o|u|y|e|de|del|en|con|para|la|el|los|las)\s+/i, "").trim();
    // Una sola palabra genérica que quedó al partir («en orden» → «orden») no es palabra clave
    if (words(x).length === 1 && /^(orden|dia|dias|tiempo|forma|control|lectura|manejo|gestion|revision|analisis|uso|apoyo|elaboracion|seguimiento|atencion)$/.test(norm(x))) return;
    if (x && !out.some(y => norm(y) === norm(x) || norm(y).includes(norm(x)))) out.push(x); };
  if (id) { const nv = (norm(q).match(/(basico|intermedio[- ]avanzado|intermedio|avanzado)/) || [])[1]; nuevo(id.toLowerCase() + (nv ? " " + nv.replace("basico", "básico") : "")); }
  const GENERICA = /^(control|lectura|manejo|gestion|revision|analisis|uso|apoyo|elaboracion|seguimiento|atencion|preventivo|correctivo|basico|tecnico|general|otros?|etc|afines?)$/;
  const trozos = q.split(/\s*,\s*|\s+[-–—•·|]\s+|\s+y\s+/).map(x => x.replace(NIVEL_CLAVE, "").trim()).filter(Boolean);
  // Si al partir queda una palabra suelta sin sentido («Control», «correctivo»), la frase va completa
  const partir = trozos.length > 1 && !trozos.some(x => (words(x).length === 1 && GENERICA.test(norm(x)) && !herramientasEn(x).length) || /^(preventivos?|correctivos?|basicos?|avanzados?|tecnicos?)\b/.test(norm(x)));
  (partir ? trozos : [q.replace(NIVEL_CLAVE, "")]).map(x => x.replace(/^(excelente|buen[ao]?|alt[oa]|gran|solid[oa]|ampli[oa])\s+(sentido de\s+)?/i, "").replace(/^(deseable|indispensable)\s+(como|en|de)\s+/i, "")).forEach(x => {
    if (id && norm(x).includes(norm(id))) return;
    if (/^\d|\b(anos?|meses)$/.test(norm(x)) || /^(otros?|etc|afines?)$/i.test(x)) return;
    if (!partir && words(x).length > 6) x = x.split(/\s+(?:en|para|de los|de las|con)\s+/)[0];   // «mantenimiento preventivo y correctivo en unidades acuáticas»
    if (words(x).length <= (partir ? 4 : 6)) nuevo(x);
  });
  if (dentro && !/^(indispensable|deseable|obligatori[oa]|no indispensable)$/i.test(dentro.trim())) dentro.split(/\s*,\s*|\s+y\s+|\s+o\s+/).map(x => x.replace(/^(etc\.?|entre otros)$/i, "").trim()).filter(x => x && words(x) <= 4 && !/^\d/.test(x)).forEach(nuevo);
  herramientasEn(q + " " + dentro).forEach(h => { if (h === "Microsoft Office" && out.some(y => /office/i.test(y))) return; if (!id || norm(h) !== norm(id)) nuevo(h); });
  // «Experiencia administrativa» → «administrativa» sola no dice nada: va la frase completa
  if (out.length === 1 && words(out[0]).length === 1 && /(iv[oa]|al|ic[oa]|ari[oa])$/.test(norm(out[0])) && /^experiencia\b/.test(norm(limpiaReq(r)))) out[0] = limpiaReq(r).replace(/[.;]+$/, "");
  return out.filter(x => !/^(buscamos|se busca|unete|prestaciones)\b/i.test(norm(x)));
}
function clavesVacante(v) {
  if ((v.palabrasClave || []).length) return v.palabrasClave;
  const vistos = new Set(), out = [];
  [...(v.obligatorios || []), ...(v.deseables || [])].forEach(r => claveDe(r).forEach(k => { const n = norm(k); if (!vistos.has(n)) { vistos.add(n); out.push(k); } }));
  return out;
}
function matchVacante(v, { texto = "", respuestas = null, modelo = null } = {}) {
  const reqs = [...(v.obligatorios || []).map(r => ({ r, tipo: "obligatorio" })), ...(v.deseables || []).map(r => ({ r, tipo: "deseable" }))].filter(x => !noEsReq(x.r));
  const items = reqs.map(({ r, tipo }) => {
    let estado;
    // Con respuestas del estudiante manda su respuesta; un requisito sin responder se mide por lo que dice el CV
    if (respuestas && respuestas[r] !== undefined) { const a = respuestas[r]; estado = a === "si" ? "si" : a === "poco" ? "poco" : "no"; }
    // En un archivo se mide igual que en la calificación (según el tipo de requisito); las condiciones (horario, residencia…) se confirman en la entrevista
    else { const c = cubreReq(texto, r, modelo || {}); estado = c === null ? "entrevista" : c >= 1 ? "si" : c > 0 ? "poco" : "no"; }
    return { req: limpiaReq(r), tipo, estado };
  });
  const kws = clavesVacante(v);
  const enc = kws.filter(k => contiene(texto, k));
  // «cumple»: el CV ya lo demuestra (por equivalencia o porque el estudiante dijo que sí) aunque no use la palabra exacta de la vacante
  const reqDe = k => reqs.findIndex(({ r }) => norm(limpiaReq(r)).includes(norm(k)) || claveDe(r).some(x => norm(x) === norm(k)));
  const cumple = k => { const i = reqDe(k); if (i >= 0 && ["si", "poco"].includes(items[i].estado)) return true; const c = cubreReq(texto, k, modelo || {}); return c !== null && c >= .5; };
  return { items, palabras: kws.map(k => { const ok = enc.includes(k); return { k, ok, cumple: ok || cumple(k) }; }), pct: kws.length ? Math.round(enc.length / kws.length * 100) : null };
}

window.CV_REGLAS = { recorta, nombrePropio, idiomaPropio, objetivoVago, evaluarCV, modeloDesdePDF, bandaCV, BLANDAS_SINONIMOS, acentos, corregirAcentos, incompleta, BLANDAS_GUIA, coachBlanda, coachLinea, analizarSTAR, verbosRepetidos, titulo, oracion, correoSugerido, normalizarLink, categoriaDe, IA_RX, tieneDato, cobertura, ORTO_VERBOS, CV_CONFIG, PESOS, POR_QUE, LECCION, DEBILES, GENERICAS, ORTOGRAFIA, APODOS,
  norm, words, supEnCurso, datosSensibles, pareceDireccion, correoPocoProfesional, alertasLinea, cambiarInicio,
  revisarTexto, matchVacante, limpiaReq, contiene, EMAIL_RX, tipoReq, esEstadia, incoherencia, aPresente, cubreReq, mesesExperiencia, SIGLAS, informal, formalizar, informalMsg, telRelleno, marca, herramientasEn, primeraPersona, ciudadEstado, ortoTitulo, ortoLista, sinVineta, lineas, idiomaReq, huecos, MARCA_CARLOS, esDeCarlos, sinMarca, importarCV, lineasPdf, portafolioEn, tituloPdf, herramientasEn: herramientasEn, sinEtiquetas, nivelDe, EQUIVALENCIAS, rangosFechas, claveDe, clavesVacante, NIVEL_PALABRA };
})();
