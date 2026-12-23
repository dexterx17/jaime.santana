(function () {
  "use strict";
  var projects = window.CV_PROJECTS || [];
  var categories = window.CV_CATEGORIES || [{ id: "all", label: "Todos" }];
  var state = { category: "all", query: "" };

  var grid = document.getElementById("projectGrid");
  var filterGroup = document.getElementById("filterGroup");
  var search = document.getElementById("projectSearch");
  var count = document.getElementById("resultCount");
  var empty = document.getElementById("emptyState");
  var dialog = document.getElementById("projectDialog");

  function catLabel(id) {
    var c = categories.filter(function (x) { return x.id === id; })[0];
    return c ? c.label : id;
  }
  function initials(name) {
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
  }
  function normalize(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }

  function renderFilters() {
    filterGroup.innerHTML = "";
    categories.forEach(function (cat) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "filter-btn";
      b.textContent = cat.label;
      b.setAttribute("aria-pressed", state.category === cat.id ? "true" : "false");
      b.addEventListener("click", function () { state.category = cat.id; renderFilters(); renderProjects(); });
      filterGroup.appendChild(b);
    });
  }

  function visibleProjects() {
    var q = normalize(state.query.trim());
    return projects.filter(function (p) {
      var okCat = state.category === "all" || p.category === state.category;
      var okQ = !q || normalize(p.name).indexOf(q) !== -1 || normalize(catLabel(p.category)).indexOf(q) !== -1;
      return okCat && okQ;
    });
  }

  function renderProjects() {
    var list = visibleProjects();
    grid.innerHTML = "";
    list.forEach(function (p) {
      var card = document.createElement("article");
      card.className = "project-card";
      var art = document.createElement("div");
      art.className = "project-art art-" + p.category;
      art.setAttribute("aria-hidden", "true");
      art.textContent = initials(p.name);
      var body = document.createElement("div");
      body.className = "project-body";
      var cat = document.createElement("p");
      cat.className = "project-cat";
      cat.textContent = catLabel(p.category);
      var title = document.createElement("h3");
      title.textContent = p.name;
      var desc = document.createElement("p");
      desc.textContent = p.note ? p.note : "Proyecto del catálogo publicado. La base común no documenta año, tecnología, rol ni resultados para esta ficha.";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "card-btn";
      btn.textContent = "Ver detalle";
      btn.setAttribute("aria-label", "Ver detalle de " + p.name);
      btn.addEventListener("click", function () { openDetail(p); });
      body.append(cat, title, desc, btn);
      card.append(art, body);
      grid.appendChild(card);
    });
    count.textContent = "Mostrando " + list.length + " de " + projects.length + " proyectos";
    empty.hidden = list.length !== 0;
    grid.hidden = list.length === 0;
  }

  function openDetail(p) {
    document.getElementById("dialogTitle").textContent = p.name;
    document.getElementById("dialogCat").textContent = catLabel(p.category);
    var art = document.getElementById("dialogArt");
    art.className = "dialog-art art-" + p.category;
    art.textContent = initials(p.name);
    document.getElementById("dialogNote").textContent = p.note || "La base común conserva este nombre como etiqueta de catálogo, sin descripción adicional documentada.";
    document.getElementById("dialogMeta").textContent = "Colección publicada 2014–2022. Año individual, tecnologías, rol y resultados: no documentados en la base común v1.0 — no se inventan.";
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  if (search) search.addEventListener("input", function () { state.query = search.value; renderProjects(); });

  document.querySelectorAll("[data-print]").forEach(function (el) {
    el.addEventListener("click", function () { window.print(); });
  });

  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav-principal");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); });
    });
  }

  renderFilters();
  renderProjects();
})();
