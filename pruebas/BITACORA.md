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

## Pendientes (segunda vuelta, menores 19-27)
- 19 Saludos repetidos · 20 Progreso que no cuadra · 21 «¿qué hacías?» en trabajo actual (revisar en pasos sueltos) · 22 Siglas con el listado de 890 empresas
- 23 Mensajes contradictorios · 25 Orden de mensajes al borrar datos · 26 Consejo de trabajo en equipo vs. ejemplo · 27 Límite de experiencias y periodos sin trabajo
