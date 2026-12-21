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

## Pendientes
- Faltan los nombres oficiales de algunos TSU (Contaduría y TI) en `CV_CONFIG.tsu`: no se inventan; hay que tomarlos de la UT.
- Carteles de vacantes (Outlook): cuando estén, sumar sus requisitos al banco de equivalencias.
