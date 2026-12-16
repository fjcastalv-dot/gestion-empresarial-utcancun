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

## Pendientes
- Ninguno de la lista original. Siguiente: Fase 3 (prueba con estudiantes reales).
