/* CV Jaime Santana — interactividad.
   Datos de proyectos: solo contextualización respaldada por la base común;
   lo no documentado se indica explícitamente. Sin dependencias. */
(function () {
  "use strict";

  var THEMES = {
    turismo: "Turismo y territorio",
    geo: "Geoespacial y ambiente",
    emergencias: "Gestión y emergencias",
    catalogo: "Catálogo general"
  };

  /* Descripciones honestas por proyecto.
     ctx: contexto respaldado (trayectoria o temática evidente del nombre).
     undoc: siempre verdadero salvo que el ctx cubra el proyecto. */
  var PROJECTS = {
    "morona-web": {
      ctx: "Sistema web de información turística de la provincia de Morona " +
        "Santiago. Forma parte de la colaboración documentada en plataformas " +
        "turísticas de Tungurahua, Pastaza y Morona Santiago."
    },
    "morona-app": {
      ctx: "Aplicación móvil del sistema turístico de Morona Santiago, " +
        "complemento en app de la plataforma web de la misma provincia."
    },
    "dide-tungurahua": {
      ctx: "Proyecto turístico para la provincia de Tungurahua (DIDE), dentro " +
        "de la línea documentada de plataformas turísticas provinciales."
    },
    "pillaro": {
      ctx: "Temática evidente: turismo y cultura del cantón Píllaro " +
        "(Tungurahua), presentado como «Ciudad Leyenda»."
    },
    "red-hidromet": {
      ctx: "Vinculado con el trabajo documentado como Desarrollador GeoPortal " +
        "(2013–2017) en el Gobierno Provincial de Tungurahua: portal " +
        "provincial de recursos naturales y sistema asociado al monitoreo " +
        "hidrometeorológico."
    },
    "fireman-v1": {
      ctx: "Temática evidente: gestión de cuerpos de bomberos. Se lista por " +
        "separado de Fireman V2 y del Sistema de Gestión Bomberos porque no " +
        "está validado que sean un único proyecto."
    },
    "fireman-v2": {
      ctx: "Temática evidente: gestión de cuerpos de bomberos, segunda " +
        "versión del catálogo. Se lista por separado porque no está validado " +
        "que comparta autoría o código con los otros proyectos Fireman."
    },
    "gestion-bomberos": {
      ctx: "Temática evidente: sistema de gestión para bomberos. Se lista por " +
        "separado de Fireman v1 y V2 porque no está validado que sean un " +
        "único proyecto."
    }
  };
  var GENERIC_CTX = "Proyecto publicado en el catálogo del sitio original del titular.";

  var UNDOC = "Rol, tecnologías, fechas, cliente y resultados: no documentados " +
    "en la base común de este rediseño.";

  /* ---------- Navegación móvil ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var mq = window.matchMedia("(max-width: 55.99rem)");

  function syncNav() {
    if (mq.matches) {
      nav.hidden = toggle.getAttribute("aria-expanded") !== "true";
    } else {
      nav.hidden = false;
      toggle.setAttribute("aria-expanded", "false");
    }
  }
  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    syncNav();
  });
  nav.addEventListener("click", function (ev) {
    if (mq.matches && ev.target.closest("a")) {
      toggle.setAttribute("aria-expanded", "false");
      syncNav();
    }
  });
  if (mq.addEventListener) mq.addEventListener("change", syncNav);
  syncNav();

  /* ---------- Sección activa en el nav ---------- */
  var navLinks = Array.prototype.slice.call(nav.querySelectorAll("a[href^='#']"));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          if (a.getAttribute("href") === "#" + en.target.id) {
            a.setAttribute("aria-current", "true");
          } else {
            a.removeAttribute("aria-current");
          }
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* ---------- Portafolio: búsqueda + filtros ---------- */
  var cards = Array.prototype.slice.call(document.querySelectorAll(".card"));
  var search = document.getElementById("portfolio-search");
  var form = document.getElementById("portfolio-tools");
  var resultsLine = document.getElementById("results-line");
  var emptyMsg = document.getElementById("empty-results");
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var activeFilter = "all";

  /* Contadores por temática, calculados del DOM real. */
  var counts = { all: cards.length };
  cards.forEach(function (c) {
    var t = c.getAttribute("data-theme");
    counts[t] = (counts[t] || 0) + 1;
  });
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var k = el.getAttribute("data-count");
    el.textContent = "(" + (counts[k] || 0) + ")";
  });

  function norm(s) {
    return (s || "").toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function applyFilters() {
    var q = norm(search.value.trim());
    var shown = 0;
    cards.forEach(function (c) {
      var okTheme = activeFilter === "all" || c.getAttribute("data-theme") === activeFilter;
      var okQuery = !q || norm(c.getAttribute("data-name")).indexOf(q) !== -1;
      var show = okTheme && okQuery;
      c.hidden = !show;
      if (show) shown++;
    });
    emptyMsg.hidden = shown !== 0;
    resultsLine.textContent = shown === cards.length
      ? "Mostrando los " + cards.length + " proyectos del catálogo."
      : "Mostrando " + shown + " de " + cards.length + " proyectos.";
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeFilter = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      applyFilters();
    });
  });
  search.addEventListener("input", applyFilters);
  form.addEventListener("submit", function (ev) { ev.preventDefault(); });
  applyFilters();

  /* ---------- Diálogo de detalle ---------- */
  var dialog = document.getElementById("project-dialog");
  var dTheme = document.getElementById("dialog-theme");
  var dTitle = document.getElementById("dialog-title");
  var dImg = document.getElementById("dialog-img");
  var dDesc = document.getElementById("dialog-desc");

  function openProject(id) {
    var card = document.querySelector('.card[data-id="' + id + '"]');
    if (!card) return;
    var data = PROJECTS[id] || {};
    var theme = card.getAttribute("data-theme");
    var title = card.querySelector("h3").textContent;
    var img = card.querySelector("img");
    dTheme.textContent = THEMES[theme] || theme;
    dTitle.textContent = title;
    dImg.src = img.getAttribute("src");
    dImg.alt = img.alt;
    dDesc.innerHTML = "";
    var p = document.createElement("p");
    p.textContent = data.ctx || GENERIC_CTX;
    dDesc.appendChild(p);
    var u = document.createElement("p");
    u.className = "undoc";
    u.textContent = UNDOC;
    dDesc.appendChild(u);
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    }
  }

  document.getElementById("cards").addEventListener("click", function (ev) {
    var btn = ev.target.closest("[data-open]");
    if (btn) openProject(btn.getAttribute("data-open"));
  });

  /* Cerrar al pulsar fuera del diálogo. */
  dialog.addEventListener("click", function (ev) {
    if (ev.target === dialog) dialog.close();
  });

  /* ---------- Copiar correo ---------- */
  var EMAIL = "sistemas@santana.ec";
  var copyBtn = document.getElementById("copy-mail");
  var copyFb = document.getElementById("copy-feedback");
  copyBtn.addEventListener("click", function () {
    function done(ok) {
      copyFb.textContent = ok
        ? "Correo copiado al portapapeles."
        : "No se pudo copiar; el correo es " + EMAIL + ".";
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).then(function () { done(true); }, function () { done(false); });
    } else {
      var ta = document.createElement("textarea");
      ta.value = EMAIL;
      document.body.appendChild(ta);
      ta.select();
      try { done(document.execCommand("copy")); }
      catch (e) { done(false); }
      document.body.removeChild(ta);
    }
  });

  /* ---------- Formulario honesto vía mailto ---------- */
  document.getElementById("contact-form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var name = document.getElementById("cf-name").value.trim();
    var subject = document.getElementById("cf-subject").value.trim();
    var body = document.getElementById("cf-body").value.trim();
    var fullBody = (name ? "Nombre: " + name + "\n\n" : "") + body;
    window.location.href = "mailto:" + EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(fullBody);
  });
})();
