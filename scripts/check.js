// Chequeos sin dependencias: enlaces internos, datos y estructura mínima.
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
let failures = 0;
const ok = (cond, msg) => { console.log((cond ? "PASS" : "FAIL") + " " + msg); if (!cond) failures++; };

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
for (const f of ["index.html", "assets/styles.css", "assets/app.js", "assets/data.js", "server.js", "README.md"]) {
  ok(fs.existsSync(path.join(root, f)), "existe " + f);
}
// Enlaces a archivos locales
for (const m of html.matchAll(/(?:href|src)="(?!https?:|mailto:|data:|#)([^"]+)"/g)) {
  ok(fs.existsSync(path.join(root, m[1])), "recurso local " + m[1]);
}
// Anclas internas
const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
for (const m of html.matchAll(/href="#([^"]+)"/g)) ok(ids.has(m[1]), "ancla #" + m[1]);
// Datos
const dataSrc = fs.readFileSync(path.join(root, "assets/data.js"), "utf8");
const sandbox = {};
new Function("window", dataSrc)(sandbox);
const projects = sandbox.CV_PROJECTS || [];
ok(projects.length === 21, "portafolio con 21 proyectos (hay " + projects.length + ")");
ok(new Set(projects.map((p) => p.name)).size === 21, "nombres de proyecto únicos");
ok(projects.every((p) => p.name && p.category), "cada proyecto tiene nombre y categoría");
// Integridad: sin porcentajes de habilidad ni teléfono en la UI
ok(!/% de dominio|años de experiencia garantizados/i.test(html), "sin afirmaciones sin sustento en el HTML");
ok(/noindex/.test(html), "meta robots noindex presente");
ok(/sistemas@santana\.ec/.test(html), "correo profesional presente");
ok(/@media print/.test(fs.readFileSync(path.join(root, "assets/styles.css"), "utf8")), "estilos de impresión presentes");

console.log(failures ? `\n${failures} chequeo(s) fallaron` : "\nTodos los chequeos pasaron");
process.exit(failures ? 1 : 0);
