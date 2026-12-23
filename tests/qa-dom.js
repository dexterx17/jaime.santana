/* Pruebas DOM del CV con jsdom: ejecuta el app.js real sobre el index.html real
   y simula interacciones (filtros, búsqueda, diálogo, formulario, nav). */
const fs = require("fs");
const { JSDOM, VirtualConsole } = require("jsdom");

const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const js = fs.readFileSync(ROOT + "/assets/js/app.js", "utf8");

let fails = 0;
function check(name, cond, extra) {
  console.log((cond ? "PASS " : "FAIL ") + name + (extra ? " | " + extra : ""));
  if (!cond) fails++;
}

const errors = [];
const vc = new VirtualConsole();
vc.on("jsdomError", (e) => errors.push("jsdomError: " + e.message));
vc.on("error", (...a) => errors.push("console.error: " + a.join(" ")));

const dom = new JSDOM(html, {
  url: "file://" + ROOT + "/index.html",
  runScripts: "outside-only",
  pretendToBeVisual: true,
  virtualConsole: vc,
});
const { window } = dom;
const { document } = window;

// Stubs mínimos de entorno (comportamiento nativo del navegador).
window.matchMedia = window.matchMedia || (() => ({
  matches: false, addEventListener() {}, removeEventListener() {},
}));
let modalOpened = false;
const dialog = document.getElementById("project-dialog");
dialog.showModal = function () { modalOpened = true; this.setAttribute("open", ""); };
dialog.close = function () { modalOpened = false; this.removeAttribute("open"); };

// Ejecutar la app real, redirigiendo solo el sumidero final de navegación
// (jsdom no permite navegar ni redefinir location): la composición del
// mailto sigue siendo el código real.
const NAV_SINK = "window.location.href =";
if (js.split(NAV_SINK).length !== 2) throw new Error("sumidero de navegación ambiguo");
window.eval(js.replace(NAV_SINK, "window.__mailto =")); // única ocurrencia

// 1. Arranque limpio.
check("arranque sin errores", errors.length === 0, errors.slice(0, 3).join("; "));

// 2. Contadores temáticos calculados del DOM.
const counts = {};
document.querySelectorAll("[data-count]").forEach((el) => {
  counts[el.getAttribute("data-count")] = el.textContent;
});
check("contadores", JSON.stringify(counts) === JSON.stringify({
  all: "(21)", turismo: "(4)", geo: "(1)", emergencias: "(3)", catalogo: "(13)",
}), JSON.stringify(counts));

// 3. Línea de resultados inicial.
check("linea inicial 21", document.getElementById("results-line").textContent.includes("21"));

// 4. Filtros.
function visible() {
  return [...document.querySelectorAll(".card")].filter((c) => !c.hidden).length;
}
const expected = { all: 21, turismo: 4, geo: 1, emergencias: 3, catalogo: 13 };
for (const [f, n] of Object.entries(expected)) {
  document.querySelector(`[data-filter='${f}']`).click();
  const v = visible();
  const pressed = document.querySelector(`[data-filter='${f}']`).getAttribute("aria-pressed");
  check(`filtro ${f} -> ${n}`, v === n && pressed === "true", `visibles=${v}`);
}
document.querySelector("[data-filter='all']").click();

// 5. Búsqueda (insensible a tildes: 'hidrometeorologica' sin tilde debe hallar).
const search = document.getElementById("portfolio-search");
function type(q) {
  search.value = q;
  search.dispatchEvent(new window.Event("input", { bubbles: true }));
}
type("morona");
check("busqueda morona -> 2", visible() === 2, `visibles=${visible()}`);
type("hidrometeorologica");
check("busqueda sin tilde halla", visible() === 1, `visibles=${visible()}`);
type("zzz-sin-resultados");
check("aviso sin resultados",
  !document.getElementById("empty-results").hidden &&
  document.getElementById("results-line").textContent.includes("0 de 21"));
type("");

// 6. Filtro + búsqueda combinados.
document.querySelector("[data-filter='turismo']").click();
type("morona");
check("turismo+morona -> 2", visible() === 2);
type("fireman");
check("turismo+fireman -> 0", visible() === 0);
type("");
document.querySelector("[data-filter='all']").click();

// 7. Diálogo: contenido honesto por proyecto.
function openDlg(id) {
  modalOpened = false;
  document.querySelector(`[data-open='${id}']`).click();
  return {
    opened: modalOpened,
    title: document.getElementById("dialog-title").textContent,
    desc: document.getElementById("dialog-desc").textContent,
    img: document.getElementById("dialog-img").getAttribute("src"),
  };
}
let d = openDlg("red-hidromet");
check("dialogo abre", d.opened);
check("dialogo titulo hidromet", d.title.includes("Red Hidrometeorológica"), d.title);
check("dialogo cita GeoPortal", d.desc.includes("GeoPortal"));
check("dialogo marca no-documentado", d.desc.includes("no documentados"));
check("dialogo img autentica", d.img.includes("rrnn.jpg"), d.img);
d = openDlg("fireman-v1");
check("dialogo fireman separado", d.desc.includes("por separado"));
d = openDlg("ranktt");
check("dialogo generico catalogo", d.desc.includes("catálogo del sitio original"));
d = openDlg("petgis");
check("dialogo petgis generico (sin sobreatribucion)",
  d.desc.includes("catálogo del sitio original") && !d.desc.includes("geográfica"));

// 8. Todos los data-open resuelven y ningún data-id queda huérfano.
const ids = new Set([...document.querySelectorAll(".card")].map((c) => c.dataset.id));
const opens = [...document.querySelectorAll("[data-open]")].map((b) => b.dataset.open);
check("21 tarjetas id unico", ids.size === 21, `n=${ids.size}`);
check("open<->id biyectivo", opens.length === 21 && opens.every((o) => ids.has(o)));

// 9. Formulario compone mailto (sumidero redirigido, ver arriba).
document.getElementById("cf-name").value = "Ana Prueba";
document.getElementById("cf-subject").value = "Propuesta";
document.getElementById("cf-body").value = "Hola Jaime";
document.getElementById("contact-form").dispatchEvent(
  new window.Event("submit", { bubbles: true, cancelable: true }));
const navigated = window.__mailto;
check("mailto compuesto",
  typeof navigated === "string" &&
  navigated.startsWith("mailto:sistemas@santana.ec?") &&
  navigated.includes("subject=Propuesta") &&
  navigated.includes(encodeURIComponent("Nombre: Ana Prueba")),
  navigated);

// 10. Copiar correo: usa clipboard o fallback sin lanzar.
let execCalled = false;
document.execCommand = () => { execCalled = true; return true; };
document.getElementById("copy-mail").click();
setTimeout(() => {
  const fb = document.getElementById("copy-feedback").textContent;
  check("copiar correo informa", fb.length > 5, fb);
  // 11. Anclas internas del nav existen.
  const missing = [...document.querySelectorAll("nav a[href^='#']")]
    .map((a) => a.getAttribute("href").slice(1))
    .filter((id) => !document.getElementById(id));
  check("anclas nav existen", missing.length === 0, missing.join(","));
  // 12. SEO/privacidad: noindex + sin trackers.
  const robots = document.querySelector("meta[name='robots']").getAttribute("content");
  const ext = [...document.querySelectorAll("script[src],link[rel='stylesheet']")]
    .map((e) => e.src || e.href).filter((u) => /^https?:/.test(u));
  check("meta noindex", robots.includes("noindex"), robots);
  check("cero dependencias externas", ext.length === 0, ext.join(","));
  console.log("---");
  console.log(fails === 0 ? "TODAS LAS PRUEBAS PASAN" : `FALLOS: ${fails}`);
  process.exit(fails ? 1 : 0);
}, 50);
