/* =========================================================
   BANCO DE CV · Bolsa de trabajo
   Un cuestionario corto (nombre, situación, carrera y generación) arma un
   asunto fácil de ubicar y un mensaje predeterminado, y abre el correo del
   estudiante para que adjunte su CV. No se guarda nada en la página.
   ========================================================= */
(function () {
"use strict";
const R = window.CV_REGLAS; if (!R) return;
const CFG = R.CV_CONFIG, CORREO = CFG.contacto.correo;
const e = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// Nombre corto de la carrera para el asunto
const corta = c => String(c).replace(/^Licenciatura en /, "Lic. ").replace(/^Ingeniería en /, "Ing. ").replace(/^Técnico Superior Universitario en /, "TSU ").replace(/, Área (.+)$/, " ($1)");

document.body.insertAdjacentHTML("beforeend", `
<dialog class="banco-dlg" id="bancoDlg" aria-labelledby="bancoTit">
  <form method="dialog" class="banco-form" novalidate>
    <button class="banco-x" type="button" data-banco-cerrar aria-label="Cerrar">×</button>
    <h3 id="bancoTit">Envía tu CV a la Bolsa de Trabajo</h3>
    <p class="muted">Responde 4 datos y se abrirá tu correo con el mensaje listo. Solo adjunta tu CV en PDF y envíalo.</p>
    <label class="cv-field"><span>Nombre completo</span><input class="cv-in" name="nombre" autocomplete="name" placeholder="Nombre(s) y apellidos"></label>
    <fieldset class="banco-sit"><legend>Eres…</legend>
      <label><input type="radio" name="sit" value="Estudiante"> Estudiante</label>
      <label><input type="radio" name="sit" value="Egresado(a)"> Egresado(a)</label></fieldset>
    <label class="cv-field"><span>Carrera</span><select name="carrera"><option value="">Elige tu carrera</option>
      <optgroup label="Licenciaturas e ingenierías">${CFG.carreras.map(c => `<option>${e(c.nombre)}</option>`).join("")}</optgroup>
      <optgroup label="Técnico Superior Universitario">${(CFG.tsu || []).map(t => `<option>${e(t)}</option>`).join("")}</optgroup>
      <option value="__otra">Otra (no aparece en la lista)</option></select></label>
    <label class="cv-field" data-otra hidden><span>Escribe tu carrera</span><input class="cv-in" name="otra" placeholder="Como aparece en tu título o constancia"></label>
    <label class="cv-field"><span>Generación</span><input class="cv-in" name="gen" inputmode="numeric" placeholder="Ejemplo: 2023-2026"><small class="muted" style="font-size:.78rem">Año de ingreso y de egreso (o el que esperas).</small></label>
    <p class="cv-err" role="alert" data-err></p>
    <div class="banco-acc"><button class="btn btn-primary" type="submit">Abrir mi correo</button></div>
    <p class="banco-nota">¿Aún no tienes CV? <button type="button" class="cv-link" data-banco-carlos>Ármalo con Carlos Veraza</button></p>
  </form>
  <div class="banco-listo" hidden>
    <button class="banco-x" type="button" data-banco-cerrar aria-label="Cerrar">×</button>
    <h3>¡Ya casi! ✅</h3>
    <a class="btn btn-primary banco-mail" data-mail href="#">📧 Abrir mi correo con el mensaje listo</a>
    <ol><li>Revisa el mensaje en tu correo (puedes agregar qué buscas y tu disponibilidad).</li><li><b>Adjunta tu CV en PDF.</b></li><li>Envíalo. Cuando tengamos una oportunidad para ti, te avisaremos.</li></ol>
    <p class="muted" style="font-size:.84rem">¿No se abrió tu correo? Envíalo a <b>${e(CORREO)}</b> con este asunto:</p>
    <div class="banco-asunto"><code data-asunto></code><button type="button" class="cv-fix" data-copiar>Copiar asunto</button></div>
    <p style="margin-top:8px"><a class="cv-link" data-gmail target="_blank" rel="noopener">Abrir en Gmail</a></p>
  </div>
</dialog>`);

const dlg = document.getElementById("bancoDlg"), f = dlg.querySelector("form"), listo = dlg.querySelector(".banco-listo");
const err = m => { f.querySelector("[data-err]").textContent = m; };
function abrir() {
  f.hidden = false; listo.hidden = true; err("");
  if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
  setTimeout(() => f.elements.nombre.focus(), 50);
}
const cerrar = () => { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); };
f.elements.carrera.addEventListener("change", () => { f.querySelector("[data-otra]").hidden = f.elements.carrera.value !== "__otra"; });
f.addEventListener("input", () => err(""));
f.addEventListener("submit", ev => {
  ev.preventDefault();
  const nombre = R.nombrePropio(f.elements.nombre.value.trim());
  const sit = (f.querySelector("[name=sit]:checked") || {}).value || "";
  const carrera = f.elements.carrera.value === "__otra" ? R.titulo(f.elements.otra.value.trim()) : f.elements.carrera.value;
  const gen = f.elements.gen.value.trim().replace(/\s*[–—-]\s*/, "-");
  if (nombre.split(/\s+/).length < 2) return err("Escribe tu nombre completo, con apellidos, para que podamos ubicarte.");
  if (!sit) return err("Indica si eres estudiante o egresado(a).");
  if (!carrera) return err("Elige tu carrera o escríbela si no aparece.");
  const m = gen.match(/^((?:19|20)\d{2})(?:-((?:19|20)\d{2}))?$/);
  if (!m) return err("Escribe la generación con años de 4 dígitos, por ejemplo 2023-2026.");
  if (m[2] && +m[2] < +m[1]) return err("El año de egreso no puede ser anterior al de ingreso.");
  const asunto = `BANCO DE CV · ${corta(carrera)} · Gen. ${gen} · ${sit} · ${nombre}`;
  // Cuerpo predeterminado, con el mismo formato que el de las vacantes, dirigido al banco de CV
  const cuerpo = `Hola, equipo de Bolsa de Trabajo UT Cancún:\r\n\r\nMe interesa que guarden mi CV en el banco de CV para futuras oportunidades afines a mi carrera.\r\n\r\nCarrera: ${carrera}\r\nGeneración: ${gen}\r\nSituación: ${sit}\r\n\r\nAutorizo que se comparta mi CV con las empresas vinculadas cuando haya una vacante afín a mi perfil.\r\n\r\n>> IMPORTANTE: antes de enviar este correo, anexa tu CV en formato PDF.\r\n\r\nSaludos,\r\n${nombre}`;
  const href = `mailto:${CORREO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
  listo.querySelector("[data-asunto]").textContent = asunto;
  listo.querySelector("[data-gmail]").href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CORREO)}&su=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
  f.hidden = true; listo.hidden = false;
  // Igual que «Postularme»: un enlace mailto real. Se intenta abrir solo y, si el navegador no lo permite, queda el botón.
  const a = listo.querySelector("[data-mail]"); a.href = href;
  a.click();
});
dlg.addEventListener("click", ev => {
  if (ev.target.closest("[data-banco-cerrar]") || ev.target === dlg) cerrar();
  if (ev.target.closest("[data-banco-carlos]")) { cerrar(); if (window.CarlosVeraza) window.CarlosVeraza.abrir(); }
  const c = ev.target.closest("[data-copiar]");
  if (c) { const t = listo.querySelector("[data-asunto]").textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { c.textContent = "¡Copiado!"; setTimeout(() => (c.textContent = "Copiar asunto"), 1800); }).catch(() => { c.textContent = "Selecciónalo y cópialo"; }); }
});
document.addEventListener("click", ev => { if (ev.target.closest("[data-banco-open]")) abrir(); });
window.BancoCV = { abrir };
})();
