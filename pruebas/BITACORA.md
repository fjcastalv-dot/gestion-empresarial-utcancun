# Bitácora de errores · Carlos Veraza

Regla: **no se agregan funciones nuevas**. Cada error corregido deja su prueba en `unitarias.js`, `recorridos.js` o `capturas-movil.js`.
Antes de publicar: `node pruebas/probar-todo.js` debe terminar en ✅.

Gravedad: 🔴 se pierde información, no se puede avanzar o la calificación sale mal · 🟡 mensaje o corrección equivocada, algo confuso · 🟢 detalle visual o de redacción.

## Fase 1 (16-12-2026) · encontrados al armar la red de pruebas — corregidos
- 🔴 La revisión de ortografía de todo el CV proponía acentos en apellidos («Gomez» → «Gómez», «Alvarez» → «Álvarez»). Ahora no toca nombres propios.
- 🟡 «maria de los angeles PEREZ» no se acomodaba a «Maria de los Angeles Perez».
- 🟡 «Religión» no se detectaba como dato sensible.
- 🟡 «un buen de cosas» no se marcaba como coloquial.
- 🟢 En celulares de 360 px la página de Bolsa se salía 4 px por el botón del correo (franja «cta-band»), y Carlos quedaba 4 px más ancho que la pantalla.

## Fase 2 · áreas 1 a 3 (16-12-2026) — corregidos
- Recorridos críticos: 21 de 21 pasaron (volver otro día, Anterior, editar las 8 secciones, CV guardado + vacante, crear nuevo, borrar datos, cambiar de vacante, archivos con y sin marca, archivo inválido, PDF escaneado).
- 🟡 Corrector: marcaba correos («daniela.perez@…» → «pérez»), niveles «A2» → «A 2», «Maria» → «María», «hotelería» → «hostelería» y «Jose Ramon» como verbo.
- 🟡 Corrector: no recuperaba «Clasifique», «archive», «Recibi», «Guie», «auditorias», «ordenes», «trifasicos», «Cancun», «Merida», «Yucatan», «Chichen Itza». Ahora recupera 47 de 47 renglones de prueba sin acentos, sin tocar presentes válidos («Publico contenido», «Termino mis estudios») ni subjuntivos («que revise»).
- 🟢 (18) Encabezado y pie de Carlos más compactos en celular (aviso beta y aviso de datos en versión corta).
- 🟢 (24) En celular, al agregar una herramienta, la lista de seleccionadas se acomoda a la vista.

## Fase 2 · área 4: mensajes y menores (16-12-2026) — corregidos
- 🟡 (23) El «Match con la vacante» de un archivo subido no medía igual que la calificación: marcaba 🟡 una licenciatura que sí aparecía. Ahora usa el mismo criterio por tipo de requisito; disponibilidad, residencia o licencia aparecen como 💬 «se confirma en la entrevista» y no cuentan en el porcentaje.
- 🟢 (19) Mensajes repetidos: «¡Empecemos!» dos veces seguidas, «Ahora cuéntame qué hacías…» justo antes de la misma pregunta, y «Anotado ✅ Si te lo preguntan…» en cada condición.
- 🟢 (20) El progreso decía «2 de 9 · 13%». Ahora «1 de 8 listas · 13%»: ambos cuentan lo mismo.
- 🟢 (22) Siglas: SECTUR, SEDETUS, SEMARNAT, CONAGUA y otras dependencias, y las empresas vinculadas con nombre de 2 o 3 letras (ABC, PCA…), se escriben en mayúsculas.
- 🟢 (25) Al borrar los datos, primero aparece «Listo, borré todo» y luego la bienvenida, en orden.
- 🟢 (26) La guía de trabajo en equipo sugería «Colaboré» y «Apoyé», que Carlos mismo marca como débiles. Ahora sugiere «Coordiné», «Organicé», «Repartí», «Acordé».
- 🟢 (27) Máximo 5 experiencias (con aviso amable) y consejo, sin restar puntos, cuando hay más de un año sin actividad entre trabajos.
- (21) «¿qué hacías?» en el trabajo actual ya estaba corregido en las fichas.

## Fase 3 · más conocimiento y cacería de errores (20-12-2026) — corregidos
Sin funciones nuevas: más conocimiento medido con bancos de casos y errores encontrados con entradas extremas. Red de pruebas: de 311 a 792 reglas, 11 recorridos, 23 críticos y 38 pantallas de celular.

**Bancos nuevos (pruebas/archivos)**
- `errores-estudiantes.txt`: 135 renglones con errores típicos (acentos, s/c/z, b/v, h, verbos en pasado, errores de dedo, MAYÚSCULAS). Antes corregía 72 de 89; ahora 135 de 135.
- `no-tocar.txt`: 134 renglones correctos (apellidos mayas, empresas de Cancún, presentes, inglés de oficio). Ninguno se marca.
- `equivalencias.txt`: 66 pares requisito ↔ CV, con trampas. Antes acertaba 21 de 51; ahora 66 de 66.
- `ejemplos-blandas.txt` y `ejemplos-flojos.txt`: 29 ejemplos buenos de todas las carreras (antes solo 15 se reconocían completos; ahora 29) y 15 flojos que nunca llegan a «ejemplo de reclutador».
- `actividades-buenas.txt`: 35 actividades de las 9 carreras, sin peros.

**Errores corregidos**
- 🔴 El corrector ignoraba toda palabra con mayúscula inicial (casi todos los renglones de un CV): «Conosimiento», «Mantenimeinto», «Sertificado» pasaban sin aviso. Ahora se revisa la primera palabra de cada renglón, sin tocar nombres ni empresas («Aguakan», «Palace Resorts»).
- 🔴 Corregía «el informe» como si fuera el verbo «informé» (y cualquier sustantivo tras artículo que coincide con un verbo).
- 🔴 En renglones en MAYÚSCULAS dejaba «Atención AL CLIENTE». Ahora respeta las mayúsculas.
- 🔴 El match solo buscaba las mismas palabras: «Excel, Word» no cumplía «paquetería Office», «Atendí a 40 huéspedes» no cumplía «atención a huéspedes», Contaduría no equivalía a Contabilidad, «Inglés B1» no cumplía «inglés intermedio». Ahora conoce 28 equivalencias, carreras equivalentes y niveles de idioma (A1–C2, básico/intermedio/avanzado, TOEFL). Una actitud («trato amable») sin ejemplo cuenta a medias, y un requisito de dos partes necesita las dos.
- 🟡 El ejemplo de Adaptabilidad que Carlos mismo sugiere se marcaba como «frase incompleta» («…de cada una»). Los 24 ejemplos sugeridos ahora pasan su propia revisión.
- 🟡 «Regresaron a comprar», «aprendí a programar», «dejaron de faltar», «costeo estándar», «rolar turnos y viajar» se marcaban como frases cortadas.
- 🔴 En los CV subidos, fechas como «Enero 2021 – Febrero 2023», «ene. 2021 – feb. 2023», «2021 - 2023» o «Enero 2024 – Actualidad» contaban 0 meses de experiencia: un CV con 2 años reales no cumplía «Experiencia mínima de 1 año». Ahora lee todos esos formatos, sin contar como experiencia las fechas de Educación ni las estadías.
- 🟡 «guie» se corregía a «guié»; la RAE lo escribe sin tilde desde 2010.
- 🟡 Código pegado por error («<b>», «<img…>», «<script>») entraba al CV y al perfil. Nunca se ejecutó (el sitio ya estaba protegido), pero ahora se quita al continuar.
- 🟡 En celular, un correo, enlace o nombre de empresa larguísimo se salía de la pantalla en la vista previa y en el CV en tiempo real (solo celular; escritorio sin cambios).
- 🟢 «O'connor» → «O'Connor»; «Pérez-canul» → «Pérez-Canul». Archivo «CV-Ana-O.docx» → «CV-Ana-Oconnor.docx»; con dos nombres y un apellido usa el apellido.
- 🟢 Una herramienta que quedaba solo en signos («"») ya no se agrega.
- 🟢 La prueba del PDF escaneado dependía de un archivo que ya no existía y pasaba sin probar; ahora usa uno propio, más pruebas de Word dañado y Word casi vacío.

## Fase 4 · palabras clave para los filtros (21-12-2026) — aprobada por Javier y publicada
Javier levantó el congelamiento solo para esto: muchas empresas filtran los CV con apps o IA que buscan las palabras exactas de la vacante.
- Análisis de 150 flyers de 2026 en `pruebas/analisis-flyers-2026.md` (sin datos de contacto).
- El match separa «Cumples el requisito» (equivalencias) de «Palabras clave para los filtros» (texto exacto).
- «Ya lo tienes, pero escríbelo así»: si el CV cumple por equivalencia pero no usa la palabra de la vacante, Carlos lo dice y ofrece «Sí lo tengo: agregar «…»» (se suma a Habilidades). En CV subidos, lo indica para que lo escriban tal cual.
- Si la vacante no trae palabras clave en el panel, se sacan de sus requisitos (sin condiciones, años ni carrera).
- El CV escribe el nivel de idioma con palabra: «Inglés intermedio (B1)».
- Equivalencias nuevas de los flyers: conciliación bancaria, cuentas por pagar, banca en línea, planos, análisis de datos, redacción, caja chica, cosmetología, manejo de grupos, «AA». Una frase que no tiene evidencia del concepto ya no cuenta por una palabra suelta («grupos de turistas» no es «manejo de grupos»).
- Puestos de hotelería (steward, garrotero, camarista, sommelier, subgerente…) ya no se marcan como faltas.
- Pruebas: 856 reglas, 24 críticos (nuevo: botón de palabra clave) y pantalla de celular de palabras clave.

## Panel · llenado rápido con Gemini (21-12-2026)
- Botón «Copiar contenido con Gemini» en Nueva/Editar vacante: abre la habilidad «lector-de-vacantes-utcancun» (enlace en `panel/config.js`, `geminiVacantes`).
- Se pega el bloque ===VACANTE=== … ===FIN=== y «Llenar campos» acomoda puesto, empresa, ubicación, dirigida a, funciones, obligatorios (con las condiciones al final), deseables, requisitos públicos y palabras clave.
- Notas para revisar y carreras que menciona el flyer se muestran en amarillo y no se publican. Cartel, divisiones, fecha, sueldo y ofrecemos siguen a mano.
- Si el flyer trae varias vacantes, se elige cuál cargar. El lector (`panel/lector-vacantes.js`) acepta el bloque aunque llegue con viñetas o sin las marcas ===. 11 pruebas nuevas (867 en total).

## Prueba con vacante real · Grupo Sergran, Auxiliar contable (21-12-2026)
Cargada desde el panel con Gemini y llevada al repositorio de prueba. Se probó con 3 CV subidos y 2 recorridos completos (p9 licenciada con despacho, p10 TSU con estadía).
- 🔴 Al revisar un CV subido, Carlos nunca comprobaba el grado: un TSU en Contaduría cumplía «Licenciatura en Contabilidad». Ahora la carrera correcta solo con TSU cuenta a medias (modelo UT).
- 🔴 «Experiencia en despacho contable» y «Manejo en sistemas contables» se daban por cumplidos con cualquier mención de contabilidad. Ahora piden despacho o firma, y CONTPAQi, Aspel, SAP u otro sistema contable.
- 🟡 «Apoyé en el archivo de facturas» contaba como conocimiento de facturación; ahora se necesita emitir, elaborar o facturar.
- Los recorridos eligen la vacante por su id (antes por posición, y una vacante nueva al inicio cambiaba la prueba).
- Resultado: licenciada con despacho 100 % de requisitos; TSU con estadía 13 % (licenciatura a medias); Gastronomía 0 %.

## Panel · sueldo y ofrecemos en requisitos (21-12-2026)
- 🔴 Con una pestaña del panel abierta antes de la actualización, «SUELDO:», «OFRECEMOS:» y las prestaciones se guardaron como requisitos obligatorios de la vacante de Grupo Sergran. Se corrigieron los datos (sueldo y ofrecemos en su campo, 4 requisitos reales).
- El lector ya no mete en requisitos ningún título en MAYÚSCULAS que no conozca («HORARIO:», «SALARIO:»…): lo avisa en amarillo para acomodarlo a mano.

## Revisión exhaustiva (21-12-2026) — 11 errores corregidos
Con 710 requisitos reales de los flyers y ~200 casos nunca vistos. Funciones nuevas en pausa: solo pruebas y correcciones.
- 🔴 Sexo, edad, estado civil y apariencia se trataban como habilidad y Carlos los preguntaría. Ahora son «personales»: no se preguntan, no se muestran ni cuentan. Tarjeta de salud, cartilla, documentos, jornada y residencia van como condición de entrevista.
- 🔴 Acentos equivocados tras «de/los/las»: «animales» → «anímales», «generales» → «genérales», «videos» → «vídeos». Ya no se proponen.
- 🔴 Fechas de CV subidos que contaban 0 meses: «08/22 - 07/24», «Ago. 22 – Jul. 24», «Desde 2022», «(6 meses)», «Marzo – Agosto 2024». «Experiencia mínima de 6 meses» y «1 a 2 años» se leen bien; algo de experiencia sin fechas claras cuenta a medias.
- 🟡 Niveles de inglés: «Inglés 80 %», «nivel medio», «técnico», «Bilingüe», TOEIC.
- 🟡 Palabras clave limpias: sin asteriscos ni viñetas, sin «Deseable», «Excelente», «Contar con», paréntesis bien leídos; lemas, prestaciones y teléfonos ya no son requisitos.
- 🟡 «precion» → «presión»; «Supervice», «Desarolle», «Particip» salen ya en pasado con acento; «coctelería» y «Cobá» ya no se marcan.
- 🟢 «Hise», «Tube» y otros pretéritos irregulares mal escritos; resultados como «nos recomendaron» o «la mayoría la siguió»; contexto implícito en ejemplos completos.
- Efecto en calificaciones: p5 y p7 suben 1 punto (un ejemplo de habilidad blanda completo ya no pide «¿dónde pasó?»).
- Pruebas: de 877 a 1020 reglas.

## Flujo ágil (21-12-2026) — propuestas 1, 2 y 3 aprobadas por Javier
- Requisitos al final: después de experiencia, habilidades y extras, Carlos revisa el CV contra la vacante y marca solo (✅) lo que ya demuestra, con las mismas equivalencias del match. Solo pregunta lo que falta; las condiciones siempre se preguntan.
- Al escribir la experiencia, Carlos muestra lo que busca la vacante para que lo mencionen y no se los pregunte después.
- Una sola ficha de «Extras» (idiomas, cursos y otros estudios), todo opcional y plegable.
- Sin la pantalla «¿Tienes otra experiencia?»: el botón «＋ Agregar otra experiencia» está en la pantalla de proyectos.
- Pasos por recorrido (antes → ahora): p1 20→17, p2 29→26, p3 23→20, p5 36→29, p6 22→20, p7 32→29, p8 22→19, p9 27→18, p10 24→22. Calificaciones sin cambios.
- Pruebas: recorrido crítico nuevo (requisitos automáticos) y pantallas de celular «extras» y «requisitos-auto».

## Revisión exhaustiva del flujo ágil (21-12-2026) — 11 hallazgos corregidos
- 🔴 Carreras mal emparejadas («Turismo» contaba para «Psicología, Gestión del Talento»; «Administración o afín» aceptaba cualquier carrera): ahora se comparan solo las palabras distintivas de cada carrera.
- 🔴 Requisitos marcados solos se quedaban aunque después se borrara la experiencia: se recalculan cada vez, también en la vista previa.
- 🔴 Sesiones guardadas antes del cambio podían saltarse Experiencia: al terminar requisitos regresan a Experiencia si nunca pasaron por ella.
- 🟡 TSU con vacante de licenciatura: cuenta a medias (🟡) con explicación, sin «¡Perfecto!».
- 🟡 Un nivel («Excel intermedio») solo se da por cumplido si el CV lo dice junto a la herramienta; si no, se pregunta.
- 🟡 Numeración «Pregunta 1 de N» solo sobre lo que falta; textos de la vacante actualizados al flujo nuevo.
- 🟢 Mensaje de «indispensable» completo solo la primera vez; Extras no pierde lo escrito al quitar algo y el error dice la sección; aviso del botón «＋ Agregar otra experiencia»; «exel» → «Excel»; «con manejo de Manejo de caja» en el perfil.
- Efecto en calificaciones: p6 (TSU en Administración con vacante de mantenimiento) baja de 68 a 61: antes su carrera contaba por error como «carrera técnica en mantenimiento».
- Pruebas: 6 casos de carreras y nivel, 7 recorridos críticos nuevos.

## Vacantes «de entrada» (21-12-2026) — aprobado por Javier
- Casilla «Vacante de entrada» en el panel (campo `deEntrada`); no se muestra en la página. La habilidad de Gemini agrega «DE ENTRADA: Sí/No» y el panel marca la casilla sola. Respaldo de la habilidad en `panel/habilidad-gemini.md`.
- Carlos, con estas vacantes: explica que casi no piden requisitos, valora la experiencia informal (negocio familiar, ventas, eventos), deja los proyectos como opcionales y sugiere servicio al cliente, trabajo en equipo, tolerancia a la presión y adaptabilidad.
- Disponibilidad de horario (mañanas, tardes, noches, fines de semana, turnos rotativos, tiempo completo en vacaciones o tiempo completo): una sola línea al final del perfil, sin horas exactas. Se puede omitir y editar desde «✍️ Perfil».
- Vista previa: bloque «Lo que valoran en estos puestos» sin porcentaje, aclarando que no son requisitos de la empresa.
- Comprobado: un estudiante sin empleo formal con experiencia en el negocio familiar llega a 84 puntos; sin experiencia ni proyectos queda en 42 y Carlos le pide agregar lo informal.
- Boston's Pizza (Cocinero) quedó marcada como de entrada.

## Vocabulario y ortografía con CV reales y flyers (21-12-2026) — paso 5
Se pasó el corrector de Carlos por 32 CV reales de egresados (autorizados por Javier; no se guardan en el repositorio) y por los 150 flyers de 2026.
- 🔴 «Presente» en fechas («2024 – Presente») se marcaba como falta («Presenté»): restaba puntos a casi todo CV con trabajo actual. Ya no.
- 🔴 Palabras bien acentuadas («Asesoría») se marcaban como error contra sí mismas; texto de PDF con acentos separados ahora se normaliza.
- 🟡 «periodo» es correcto (la RAE acepta periodo y período); «A1.» y «A2.» al final de la frase son niveles de idioma, no palabras pegadas.
- 🟡 «cancun» en minúsculas sugería «cancuc»; ahora sugiere «Cancún».
- 🟢 Vocabulario nuevo: plomería, frigorista, pasillero, contáctanos, leads, prospectos, copys, variadores, timers, izaje, egresos, tarifarias, carátulas, vehicular, juguetería, sushero, tepanyakero, diligenciero, telefonista, tramoyista, postventa, ósmosis, metrología y otros.
- Bancos: 20 renglones nuevos en «no-tocar» y 10 errores reales de estudiantes en «errores-estudiantes».
- De 152 avisos del corrector sobre ese material se pasó a 120; los restantes son faltas reales, nombres propios o inglés de flyers.

## Conocimiento de Carlos con los 150 flyers de 2026 (22-12-2026) — pasos 4, 2, 3 y 6
- Paso 4 · Se pasaron las 3,357 líneas de los 150 flyers por el clasificador de requisitos y el extractor de palabras clave.
  - Ahora reconoce como formación: «Lic. en…», «Ing. …», «Escolaridad: …», «Grado de Maestría…», «Estudios mínimo preparatoria», «Formación en…», «Bachelor's degree», «Ser estudiante de…».
  - Como experiencia: «Experiencia: 1 año como…», «mínima de dos años», «Mínimo 1 año en el mismo puesto».
  - Como condición: «transporte propio». Como dato personal (no se pregunta ni se pone): «Presentación impecable», «Reclutamiento femenino».
  - Se ignoran sueldos, listas de prestaciones, WhatsApp, «Únete…», «Aguinaldo», teléfonos con lada entre paréntesis. «Calcular sueldo, percepciones…» sigue siendo habilidad.
  - Palabras clave: sin «o»/«y» al inicio, sin palabras sueltas como «orden», y «Experiencia administrativa» conserva la frase.
- Paso 2 · Ejemplos de actividades por área del puesto (12 áreas, 72 actividades): hotel, cocina, contabilidad, RH, naval, mantenimiento, TI, marketing, ventas, docencia, almacén y spa. Carlos elige el área por el puesto (o la carrera) y los muestra en pasado o en presente si es el trabajo actual. Todas pasan su propia revisión.
- Paso 3 · Los ejemplos de habilidades blandas por carrera ya cubrían 8 carreras; se agregó Mantenimiento Naval (12 ejemplos). Se eligen por carrera, no por giro de la vacante, para no agregar lógica nueva.
- Paso 6 · Niveles de inglés como los escriben las empresas: «de servicio», «buen nivel», «conversational», «proficiency», «intermedio bajo», «pre-intermediate». Si un renglón trae niveles por plaza («Intermedio* / Avanzado**») cuenta el más bajo.
- Corrección: «Diseño 20 publicaciones» en un trabajo actual es verbo, no sustantivo.
- Pruebas: 1326 reglas (antes 1157).

## Puestos afines a cada carrera (22-12-2026) — paso 1, aprobado por Javier
- Tabla nueva `js/puestos-afines.js`: puesto del flyer → carreras de la UT y división (recepción y concierge → Turismo; cocina → Gastronomía; mesero y bar → Gastronomía y Turismo; spa → Terapia Física / Gestión del Bienestar, división Turismo; mantenimiento, naval y TI → Ingeniería; RH, contabilidad y mercadotecnia → Económico-Administrativa). Carreras según la página de la UT (modalidad escolarizada).
- La carrera del estudiante se reconoce por familia («turis», «gastronom», «manten»…), porque los nombres de los TSU han cambiado con los años y nunca se corrigen.
- Panel: en «Te falta completar a mano», si el flyer no nombra carrera, sugiere las divisiones por el puesto. Se siguen marcando a mano.
- Carlos: si la vacante no pide carrera y el puesto es afín a la del estudiante, se lo dice una vez. Si no es afín, no dice nada.
- La tabla se agregó a `panel/archivos.json` para que vaya en el ZIP del panel.
- Pruebas: 29 casos de la tabla y 1 recorrido crítico.

## CV de diseño (Canva) y casos de éxito (22-12-2026) — aprobado por Javier
Se pasaron por «Revisar mi CV» 3 CV de egresados que sí consiguieron empleo y los 32 CV reales de la carpeta (no se guardan en el repositorio).
- 🔴 Carlos leía mal los CV a dos columnas: mezclaba renglones de ambas columnas y separaba los títulos de su contenido. Ahora:
  - Detecta tramos a dos columnas (aunque los renglones de cada columna estén a alturas distintas) y lee cada columna completa.
  - Si una columna angosta solo tiene títulos («EXPERIENCIA», «SOBRE MÍ»), pone cada título antes de su bloque.
  - Une los párrafos partidos en varios renglones; nunca les pega un correo o un enlace.
  - Reconoce títulos con letras espaciadas («S O B R E M Í»), «Habilidades duras», «Competencias clave», «Certificados».
  - La lógica pasó a `reglas-revision.js` (`lineasPdf`) para probarla sin navegador.
- 🟡 Perfil sin título (párrafo largo arriba), herramientas mencionadas en Cursos o en actividades, certificaciones fuera de su sección (TOEFL, CCNA) y faltas como «Inovación», «Mannager», «bussines».
- 🟢 Portafolio (Canva, Behance, GitHub, Drive…): se reconoce y va primero en «Lo que ya suma»; en mercadotecnia, diseño y TI, si falta, Carlos lo sugiere.
- 🟢 Correo con nombre y números («nombre20251234@…»): sigue perdiendo el punto, pero ya no es alerta ⚠️. Los apodos siguen siendo alerta.
- 🟢 PDF guardado como imagen: Carlos explica cómo descargarlo bien desde Canva («PDF estándar», sin «Aplanar PDF»).
- Efecto de la nueva lectura en los 32 CV reales: 11 suben, 11 quedan igual y 10 bajan entre 1 y 12 puntos. Los que bajan ahora se leen completos y Carlos ve lo que antes no veía: actividades sin verbo o sin datos, dirección en el CV, diseño a columnas. No se bajó la exigencia.
- Casos de éxito: el de TI pasa de 45 a 59 y el de mercadotecnia de 56 a 65. Lo que les falta ya es real (actividades sin datos, habilidades blandas sin ejemplo, ortografía) y Carlos ya no dice cosas falsas («no tienes experiencia», «no hay herramientas»).
- p5 (revisar) sube de 94 a 96: una herramienta que usa en sus actividades ahora cuenta como herramienta.
- Pruebas: 21 casos nuevos con datos inventados que imitan esos diseños.

## Conocimiento de CV reales (22-12-2026) — puntos 3, 4 y 5
- 3 · Equivalencias de cómo escriben los estudiantes:
  - «Paquetería Office», «Office 365», «MS Office» = Microsoft Office; tablas dinámicas, BUSCARV o VBA demuestran Excel.
  - Front desk = recepción; motores Mercury o fuera de borda = embarcaciones; papeles de trabajo y muestreo = auditoría; NIIF/NIF; reels y copys = creación de contenido; multímetro y vernier = herramientas de medición; Distintivo H = higiene de alimentos; montacargas; mantenimiento predictivo; interpretación de diagramas.
  - Habilidades blandas escritas de otra forma: escucha activa y empatía (Comunicación), facilidad de aprendizaje (Adaptabilidad), resolución de conflictos y de quejas, toma de decisiones, planificación, cooperación, autonomía.
  - Valores («Responsabilidad», «Compromiso») y niveles sueltos («B1») ya no cuentan como herramientas: antes inflaban ese puntaje.
- 4 · Ejemplos de perfil profesional y de proyecto escolar para 9 carreras (Turismo, Gastronomía, Naval, Mantenimiento, TI, Contaduría, Capital Humano, Mercadotecnia y Terapia Física). Son inventados, no copian a nadie, y pasan la revisión del propio Carlos. Aparecen en el paso del perfil y en los de proyecto (nombre, de qué trataba y logro).
- 5 · Ortografía: de 124 avisos sobre los CV y flyers quedan 90, casi todos faltas reales. Ya no marca:
  - nombres de negocios o lugares junto a otra palabra con mayúscula que no es español («Golden House», «Le Jardin», «Cafe Marbel») ni con k o w («Xel Kán»), pero sí corrige «Tecnologica Cancun»;
  - renglones en inglés («Be curious. Be you.», «Page 1 of 2»);
  - «Autoestudio», «Enlace con…», «postural», «vitae», «min» y marcas de flyers.
  - Nuevo: «Integrate» → «Intégrate».

## Buzón de quejas, sugerencias y fallas (22-12-2026) — pedido de Javier
- Botón «!» en el encabezado de Carlos: abre el correo a bolsadetrabajo@utcancun.edu.mx con el asunto fijo «Sugerencia o falla que reportar de Carlos Veraza».
- El cuerpo invita a describir la falla, decir qué esperaba y adjuntar capturas; agrega solo el paso en que estaba y si es celular o computadora (sin datos del CV).
- Celular: botones del encabezado más compactos y sin la etiqueta BETA (el aviso de abajo ya dice «Versión beta»); la computadora no cambia.
- Prueba: 1 recorrido crítico nuevo. (p7 vacante falló una vez porque LibreOffice no convirtió el Word en el entorno de pruebas; repetido, pasa con 95.)

## Simulación en vivo: Kevin, estudiante de Contaduría → Auxiliar contable (22-12-2026)
Recorrido completo en Chrome con datos inventados (93 puntos). Correcciones aprobadas por Javier:
- 🔴 La licenciatura **en curso** ya no cuenta como cumplida cuando la vacante la pide terminada: cuenta a medias, Carlos lo explica y, si el flyer es solo para egresados, lo avisa. Si la vacante acepta estudiantes o pasantes, cuenta completa.
- 🔴 «Lo pide la vacante» en Habilidades ya no ofrece experiencia («Experiencia en despacho contable») ni repite lo que ya agregó; el título ya no dice «dijiste que lo tienes».
- 🔴 Bug: `words(...)` se comparaba como número en 3 lugares (aviso «¿Y qué se logró?» con un logro que sí tenía resultado, calidad de proyectos y lectura de proyectos en PDF). Efecto: un CV real subió 5 puntos; los demás, igual.
- 🟡 «…antes de entregar», «…al terminar» ya no se marcan como frase incompleta.
- 🟡 Cada herramienta está en una sola categoría (CONTPAQi en Contabilidad; Power BI en Gestión y datos).
- 🟢 TSU en Contaduría agregado a la lista (confirmado por Javier). Falta el de TI.
- Se dejaron los ejemplos generales de actividades y proyectos (decisión de Javier: si un estudiante no tiene más, no debe frustrarse).
- Pruebas: 14 unitarias y 3 recorridos críticos nuevos. Calificaciones esperadas que cambiaron, ambas por causas legítimas: p3 86→87 y p6 61→63 (sus proyectos ya reciben el puntaje completo por el bug de `words`), p9 79→80 (CONTPAQi ahora aparece bajo «Contabilidad y finanzas» y el CV contiene la palabra clave «Contabilidad»). p5 vacante falló una vez porque LibreOffice no convirtió el Word en el entorno de pruebas; repetido, pasa.

## Candado de postulación: ortografía y datos sensibles (22-12-2026) — decisión de Javier
Dos casos de éxito contratados por la Bolsa de Trabajo (59 y 61 puntos) no habrían podido postularse con el candado de 70. Nuevo criterio:
- 🔒 **Solo las faltas de ortografía bloquean «Postularme»**, y Carlos dice cuáles son («recepcion» → «recepción»), hasta 20.
- ✅ Botón «Ya revisé mi CV y no tiene faltas de ortografía» por si Carlos se equivoca. Vale solo para esas faltas: si sube otro CV con faltas distintas, se vuelve a pedir.
- 🔒 **Los datos personales sensibles (CURP, RFC, NSS, dirección completa) también bloquean**, sin botón de confirmación: Carlos dice cuál quitar.
- 💡 Los 70 puntos, el lenguaje informal y el contacto pasan a **recomendación** antes del botón.
- Pruebas: 3 recorridos críticos nuevos (cv_faltas.docx, cv_flojo.docx y cv_sensibles.docx, datos inventados).

## Revisión CV por CV (22-12-2026) — punto 1, aprobado por Javier
Se revisó, en los 32 CV reales, cada sección, fecha, experiencia e idioma que lee Carlos.
- 🔴 Fechas que no leía (contaba 0 o pocos meses de experiencia): «05-09-2021 a 07-08-2025», «Abril/2024 – Octubre/2025», «7 de enero del 2025 al 26 de noviembre de 2026», «Abril 2025, Actualidad», «(2026) (ENERO - JUNIO)», «Mayo 2026 - Noviembre» (sin año final), «2025- 2026». «2024-2024» cuenta como poco tiempo, sin inflar.
- 🔴 Estudios contados como experiencia cuando el diseño dejaba la escuela bajo otro título: fuera de Experiencia, un renglón de escuela es de estudios.
- 🟡 Ya no se vuelven «puestos»: referencias («Jefe inmediato»), teléfonos, enlaces, renglones de idioma y el nombre de la persona.
- 🟡 El perfil sin título debe sonar a perfil: no toma renglones con CURP, dirección o «Lugar: actividad».
- Idiomas: sin fallas (ningún CV se quedó sin el idioma que sí escribió).
- Pruebas: 16 casos con datos inventados. (p7 vacante falló una vez porque LibreOffice no convirtió el Word en el entorno de pruebas; repetido, pasa con 95.)

## Pendientes
- Faltan los nombres oficiales de algunos TSU (Contaduría y TI) en `CV_CONFIG.tsu`: no se inventan; hay que tomarlos de la UT.
- Carteles de vacantes (Outlook): cuando estén, sumar sus requisitos al banco de equivalencias.
