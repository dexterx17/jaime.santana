"use strict";
/* Datos separados de la presentación. Fuente: base común v1.0 (nombres) +
   sitio original (año de categoría, captura, enlace cuando el dominio coincide). */
const PROJECTS = [
  { name: "Fireman V2", year: 2022, theme: "Bomberos y emergencias", img: "assets/img/portfolio/firemanv2.jpg", url: "https://servicios.bomberosguaranda.gob.ec", featured: true,
    desc: "Plataforma web de servicios bomberiles publicada en el portafolio original. Se muestra como proyecto independiente, sin fusionarlo con Fireman v1 ni con el Sistema de Gestión Bomberos." },
  { name: "RankTT", year: 2022, theme: "Web y medios", img: "assets/img/portfolio/pingpong.santana.ec.jpg", url: "https://pingpong.santana.ec/",
    desc: "Sitio web publicado bajo el nombre RankTT en la base común; la captura original corresponde al subdominio pingpong.santana.ec." },
  { name: "EXBI", year: 2022, theme: "Web y medios", img: "assets/img/portfolio/exbi.com.ec.jpg", url: "https://exbi.com.ec",
    desc: "Sitio web publicado en el portafolio original, con enlace al dominio del proyecto." },
  { name: "Haku Fit", year: 2022, theme: "Web y medios", img: "assets/img/portfolio/hakufit.santana.ec.jpg", url: null,
    desc: "Sitio web publicado en el portafolio original. Su dominio ya no respondía al verificarlo, por lo que no se enlaza." },
  { name: "Nova Network", year: 2022, theme: "Web y medios", img: "assets/img/portfolio/novanetworkec.com.jpg", url: null,
    desc: "Sitio web publicado en el portafolio original. Su dominio ya no respondía al verificarlo, por lo que no se enlaza." },
  { name: "Fireman v1", year: 2022, theme: "Bomberos y emergencias", img: "assets/img/portfolio/firemanv1.jpg", url: "https://servicios.bomberospelileo.gob.ec",
    desc: "Primera versión publicada de la plataforma de servicios bomberiles. Se conserva como proyecto independiente de Fireman V2." },
  { name: "El Informativo", year: 2021, theme: "Web y medios", img: "assets/img/portfolio/elinformativo.jpg", url: null,
    desc: "Medio digital publicado en el portafolio original. Su dominio ya no respondía al verificarlo, por lo que no se enlaza." },
  { name: "PACAT", year: 2021, theme: "Web y medios", img: "assets/img/portfolio/pacat.jpg", url: null,
    desc: "Tienda en línea publicada en el portafolio original. Su dominio ya no respondía al verificarlo, por lo que no se enlaza." },
  { name: "RUSACCENTS", year: 2021, theme: "Web y medios", img: "assets/img/portfolio/rusaccents.jpg", url: null,
    desc: "Proyecto web publicado en el portafolio original. Su enlace original apuntaba a un dominio ajeno (petgis.com), por lo que aquí no se enlaza." },
  { name: "PETGIS", year: 2021, theme: "Geoespacial y datos", img: "assets/img/portfolio/petgis.jpg", url: null,
    desc: "Proyecto de temática geoespacial por su denominación, publicado en el portafolio original. Sin enlace verificado en esta versión." },
  { name: "SOMEC", year: 2020, theme: "Web y medios", img: "assets/img/portfolio/somec.jpg", url: "https://somec-orellana.com",
    desc: "Sitio web publicado en el portafolio original, con enlace al dominio del proyecto." },
  { name: "Píllaro Ciudad Leyenda", year: 2020, theme: "Turismo", img: "assets/img/portfolio/pillaro.jpg", url: null, featured: true,
    desc: "Plataforma turística del cantón Píllaro publicada en el portafolio original. Su dominio ya no respondía al verificarlo, por lo que no se enlaza." },
  { name: "RIONET", year: 2020, theme: "Web y medios", img: "assets/img/portfolio/rionet.jpg", url: "https://rionet.ec",
    desc: "Sitio web publicado en el portafolio original, con enlace al dominio del proyecto." },
  { name: "EPMC", year: 2020, theme: "Web y medios", img: "assets/img/portfolio/epmc.jpg", url: null,
    desc: "Proyecto publicado en el portafolio original. Su enlace original coincidía con el dominio de otro proyecto bomberil, por lo que no se reproduce." },
  { name: "Sistema de Gestión Bomberos", year: 2020, theme: "Bomberos y emergencias", img: "assets/img/portfolio/fireman.jpg", url: null,
    desc: "Sistema de gestión para bomberos publicado en el portafolio original. Se conserva como proyecto independiente; sin enlace verificado en esta versión." },
  { name: "BEAVR", year: 2019, theme: "Web y medios", img: "assets/img/portfolio/beavr.jpg", url: null,
    desc: "Proyecto publicado en el portafolio original. Su enlace original apuntaba a un dominio turístico distinto, por lo que aquí no se enlaza." },
  { name: "Sistema Web Turístico Morona Santiago", year: 2017, theme: "Turismo", img: "assets/img/portfolio/morona.jpg", url: "https://santana.ec",
    desc: "Sistema web turístico para Morona Santiago. El CV general menciona colaboración en plataformas turísticas de Morona Santiago; sin detalle adicional en la base común.",
    context: true },
  { name: "App Morona Santiago", year: 2017, theme: "Turismo", img: "assets/img/portfolio/app_morona.jpg", url: null,
    desc: "Aplicación móvil turística de Morona Santiago publicada en el portafolio original. El CV general menciona colaboración en plataformas turísticas de esa provincia.",
    context: true },
  { name: "Proyecto DIDE de Turismo para Tungurahua", year: 2017, theme: "Turismo", img: "assets/img/portfolio/tungurahua.jpg", url: null,
    desc: "Proyecto de turismo para Tungurahua publicado en el portafolio original, en la misma época del GeoPortal provincial (2013–2017).",
    context: true },
  { name: "WEKAIN", year: 2016, theme: "Web y medios", img: "assets/img/portfolio/wekain.jpg", url: null,
    desc: "Proyecto web publicado en el portafolio original. Sin descripción adicional en la base común." },
  { name: "Red Hidrometeorológica de Tungurahua", year: 2015, theme: "Geoespacial y datos", img: "assets/img/portfolio/rrnn.jpg", url: null, featured: true,
    desc: "Red de monitoreo hidrometeorológico de Tungurahua. Su área conecta con el sistema asociado al monitoreo hidrometeorológico documentado en la trayectoria del GeoPortal provincial (2013–2017).",
    context: true },
];
const SOURCE_NOTE = "Captura publicada en el CV original. La base común v1.0 no documenta cliente, tecnología ni resultados de este proyecto.";

const grid = document.getElementById("portfolio-grid");
const searchInput = document.getElementById("buscar-proyectos");
const yearSelect = document.getElementById("filtro-anio");
const chips = Array.from(document.querySelectorAll(".chip"));
const countEl = document.getElementById("results-count");
const emptyEl = document.getElementById("empty-state");
const dialog = document.getElementById("project-dialog");
let activeTheme = "";
let lastTrigger = null;

const normalize = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

function buildCard(p) {
  const card = el("article", "project-card");
  card.dataset.name = normalize(p.name);
  card.dataset.theme = p.theme;
  card.dataset.year = String(p.year);

  const thumb = el("button", "project-thumb");
  thumb.type = "button";
  thumb.setAttribute("aria-label", `Ver detalle de ${p.name}`);
  const img = el("img");
  img.src = p.img;
  img.alt = `Captura del sitio de ${p.name}, publicada en el CV original`;
  img.width = 1200; img.height = 750; img.loading = "lazy";
  thumb.appendChild(img);
  thumb.addEventListener("click", () => openDialog(p, thumb));

  const body = el("div", "card-body");
  const meta = el("div", "card-meta");
  meta.appendChild(el("span", "tag-year", String(p.year)));
  meta.appendChild(el("span", "tag-theme", p.theme));
  if (p.featured) meta.appendChild(el("span", "badge-featured", "Destacado"));
  body.appendChild(meta);
  body.appendChild(el("h3", null, p.name));
  body.appendChild(el("p", null, p.desc));

  const actions = el("div", "card-actions no-print");
  const detailBtn = el("button", "mini-btn mini-btn-detail", "Ver detalle");
  detailBtn.type = "button";
  detailBtn.addEventListener("click", () => openDialog(p, detailBtn));
  actions.appendChild(detailBtn);
  if (p.url) {
    const link = el("a", "mini-btn mini-btn-link", "Visitar sitio");
    link.href = p.url; link.target = "_blank"; link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `Visitar el sitio de ${p.name} (se abre en una pestaña nueva)`);
    actions.appendChild(link);
  }
  body.appendChild(actions);
  card.append(thumb, body);
  return card;
}

const sorted = [...PROJECTS].sort((a, b) =>
  ((b.featured ? 1 : 0) - (a.featured ? 1 : 0)) || (b.year - a.year) || a.name.localeCompare(b.name, "es"));
sorted.forEach((p) => grid.appendChild(buildCard(p)));

function applyFilters() {
  const q = normalize(searchInput.value.trim());
  const year = yearSelect.value;
  let visible = 0;
  grid.querySelectorAll(".project-card").forEach((card) => {
    const ok = (!q || card.dataset.name.includes(q))
      && (!year || card.dataset.year === year)
      && (!activeTheme || card.dataset.theme === activeTheme);
    card.hidden = !ok;
    if (ok) visible++;
  });
  countEl.textContent = visible === PROJECTS.length
    ? `Mostrando los ${visible} proyectos del catálogo.`
    : `Mostrando ${visible} de ${PROJECTS.length} proyectos.`;
  emptyEl.hidden = visible !== 0;
}

function setTheme(theme, chip) {
  activeTheme = theme;
  chips.forEach((c) => {
    const on = c === chip;
    c.classList.toggle("is-active", on);
    c.setAttribute("aria-pressed", String(on));
  });
  applyFilters();
}

chips.forEach((chip) => chip.addEventListener("click", () => setTheme(chip.dataset.theme, chip)));
searchInput.addEventListener("input", applyFilters);
yearSelect.addEventListener("change", applyFilters);
document.getElementById("limpiar-filtros").addEventListener("click", () => {
  searchInput.value = ""; yearSelect.value = "";
  setTheme("", chips[0]); searchInput.focus();
});

function openDialog(p, trigger) {
  lastTrigger = trigger;
  const img = document.getElementById("dialog-img");
  img.src = p.img;
  img.alt = `Captura ampliada del sitio de ${p.name}, publicada en el CV original`;
  const meta = document.getElementById("dialog-meta");
  meta.textContent = "";
  meta.appendChild(el("span", "tag-year", `Año ${p.year} (categoría del sitio original)`));
  meta.appendChild(el("span", "tag-theme", p.theme));
  if (p.featured) meta.appendChild(el("span", "badge-featured", "Destacado"));
  document.getElementById("dialog-title").textContent = p.name;
  document.getElementById("dialog-desc").textContent = p.desc;
  document.getElementById("dialog-source").textContent = p.context
    ? "Contexto según la trayectoria documentada en la base común v1.0. " + SOURCE_NOTE
    : SOURCE_NOTE;
  const row = document.getElementById("dialog-link-row");
  const link = document.getElementById("dialog-link");
  if (p.url) { link.href = p.url; row.hidden = false; } else { row.hidden = true; }
  dialog.showModal();
}
document.getElementById("dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => { if (lastTrigger) lastTrigger.focus(); });

/* Copiar correo */
const copyBtn = document.getElementById("copiar-correo");
const copyStatus = document.getElementById("copy-status");
copyBtn.addEventListener("click", async () => {
  const email = "sistemas@santana.ec";
  try {
    const write = navigator.clipboard && navigator.clipboard.writeText
      ? navigator.clipboard.writeText(email)
      : Promise.reject(new Error("Clipboard API no disponible"));
    const timeout = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Tiempo de espera agotado")), 1500));
    await Promise.race([write, timeout]);
    copyStatus.textContent = "Correo copiado: " + email;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = email; ta.setAttribute("readonly", "");
    ta.style.position = "absolute"; ta.style.left = "-9999px";
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    ta.remove();
    copyStatus.textContent = ok ? "Correo copiado: " + email : "Copia manual: " + email;
  }
});

/* Imprimir */
document.querySelectorAll("[data-print]").forEach((b) =>
  b.addEventListener("click", () => window.print()));

/* Reveal on scroll (solo si no hay movimiento reducido) */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".section, .skill-group, .hero-photo").forEach((n) => {
    n.classList.add("reveal"); io.observe(n);
  });
}

applyFilters();
