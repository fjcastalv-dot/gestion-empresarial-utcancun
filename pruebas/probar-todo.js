/* Corre TODAS las pruebas antes de publicar.  Uso: node pruebas/probar-todo.js
   1) Reglas (unitarias.js)  2) Recorridos completos con estudiantes ficticios y su calificación esperada  3) Capturas de celular sin desbordes.
   Requiere Playwright y LibreOffice (para convertir el Word descargado a PDF). */
const { execSync, spawn, spawnSync } = require("child_process"), path = require("path"), http = require("http");
const AQUI = __dirname, RAIZ = path.join(AQUI, "..");
// Calificación esperada en la vista previa (crear / vacante) o en la revisión del archivo (revisar).
// Si un cambio la mueve, hay que entender por qué antes de actualizar el número.
const ESPERADO = [
  ["p1", "crear", 53], ["p2", "crear", 100], ["p3", "crear", 86], ["p5", "vacante", 91], ["p6", "vacante", 68], ["p7", "vacante", 95],
  ["p2", "revisar", 100], ["p1", "revisar", 41], ["p3", "revisar", 75], ["p5", "revisar", 94], ["p8", "crear", null], ["p9", "vacante", 79], ["p10", "vacante", 73]
];
const vivo = () => new Promise(r => http.get("http://localhost:8810/", res => { res.resume(); r(true); }).on("error", () => r(false)));
(async () => {
  let fallas = 0;
  console.log("1) Reglas de Carlos");
  const u = spawnSync("node", [path.join(AQUI, "unitarias.js")], { encoding: "utf8" });
  console.log(u.stdout.trim().split("\n").map(l => "   " + l).join("\n")); if (u.status) fallas++;

  if (!(await vivo())) { spawn("python3", ["-m", "http.server", "8810"], { cwd: RAIZ, detached: true, stdio: "ignore" }).unref(); await new Promise(r => setTimeout(r, 1500)); }
  console.log("\n2) Recorridos completos");
  const corre = ([p, m]) => new Promise(res => { let out = ""; const c = spawn("node", [path.join(AQUI, "recorridos.js"), p, m], { cwd: AQUI }); c.stdout.on("data", d => out += d); c.stderr.on("data", d => out += d); const t = setTimeout(() => c.kill(), 480000); c.on("close", () => { clearTimeout(t); res(out); }); });
  for (let i = 0; i < ESPERADO.length; i += 3) {
    const lote = ESPERADO.slice(i, i + 3), outs = await Promise.all(lote.map(corre));
    lote.forEach(([p, m, esp], k) => {
      const o = outs[k], n = +((o.match(/\[PREVIEW\] (\d+)/) || o.match(/\[RESULTADO\][^|]*\|[^|]*\| (\d+) \|/) || [])[1] || NaN);
      const errs = (o.match(/JS errors: (.*)/) || [])[1] || "?", atasco = /ATASCO|EXCEPCI/.test(o), pasos = (o.match(/pasos (\d+)/) || [])[1];
      const bien = !atasco && errs === "[]" && (esp === null ? !isNaN(n) : n === esp);
      if (!bien) fallas++;
      console.log(`   ${bien ? "✓" : "✗"} ${p} ${m}: ${isNaN(n) ? "sin calificación" : n + " puntos"}${esp !== null && n !== esp ? ` (esperaba ${esp})` : ""} · ${pasos || "?"} pasos${atasco ? " · SE ATORÓ" : ""}${errs !== "[]" ? " · errores JS: " + errs : ""}`);
      if (!bien) console.log((o.match(/· (ATASCO|EXCEPCIÓN)[^\n]*/g) || []).map(l => "       " + l).join("\n"));
    });
  }

  console.log("\n3) Recorridos críticos (volver otro día, editar, borrar, vacantes, archivos)");
  const cr = spawnSync("node", [path.join(AQUI, "criticos.js")], { encoding: "utf8", timeout: 540000 });
  const lc = cr.stdout.trim().split("\n"); console.log(lc.filter(l => /^✗|^\s+(EXCEP|errores)|^[✅❌]/.test(l) || false).map(l => "   " + l).join("\n") || "   (sin salida)"); if (cr.status) fallas++;

  console.log("\n4) Celular: pantallas sin desbordes");
  const cap = spawnSync("node", [path.join(AQUI, "capturas-movil.js")], { encoding: "utf8", timeout: 240000 });
  console.log(cap.stdout.trim().split("\n").map(l => "   " + l).join("\n")); if (cap.status) fallas++;

  console.log(`\n${fallas ? "❌ Hay " + fallas + " grupo(s) con fallas: no publicar todavía." : "✅ Todo pasó: se puede publicar."}`);
  process.exitCode = fallas ? 1 : 0;
})();
