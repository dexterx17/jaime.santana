/* ============================================================
   CV de Jaime Santana — interacciones (sin dependencias)
   Mejora progresiva: el contenido vive en el HTML; este archivo
   solo añade navegación, filtrado, detalle y utilidades.
   ============================================================ */
(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Año del pie ---------- */
  var anio = $('#anio');
  if (anio) { anio.textContent = String(new Date().getFullYear()); }

  /* ---------- Estado del encabezado al hacer scroll ---------- */
  var header = $('.site-header');
  var onScroll = function () {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menú móvil ---------- */
  var btnMenu = $('#btn-menu');
  var menuMovil = $('#menu-movil');
  function setMenu(abierto) {
    btnMenu.setAttribute('aria-expanded', String(abierto));
    menuMovil.hidden = !abierto;
    menuMovil.classList.toggle('is-open', abierto);
    $('.site-header').classList.toggle('menu-abierto', abierto);
    if (abierto) {
      var primer = menuMovil.querySelector('a, button');
      if (primer) { primer.focus(); }
    }
  }
  btnMenu.addEventListener('click', function () {
    setMenu(btnMenu.getAttribute('aria-expanded') !== 'true');
  });
  menuMovil.addEventListener('click', function (e) {
    if (e.target.closest('a, button')) { setMenu(false); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && btnMenu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      btnMenu.focus();
    }
  });

  /* ---------- Impresión ---------- */
  ['#btn-imprimir', '#btn-imprimir-movil'].forEach(function (sel) {
    var b = $(sel);
    if (b) {
      b.addEventListener('click', function () { window.print(); });
    }
  });

  /* ---------- Sección activa en la navegación ---------- */
  var enlacesNav = $$('.site-nav a');
  var mapaSecciones = {};
  enlacesNav.forEach(function (a) {
    var id = a.getAttribute('href').slice(1);
    mapaSecciones[id] = a;
  });
  if ('IntersectionObserver' in window) {
    var obsNav = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        var link = mapaSecciones[en.target.id];
        if (link && en.isIntersecting) {
          enlacesNav.forEach(function (a) { a.classList.remove('is-activa'); });
          link.classList.add('is-activa');
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    Object.keys(mapaSecciones).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) { obsNav.observe(s); }
    });
  }

  /* ---------- Aparición al hacer scroll ---------- */
  if ('IntersectionObserver' in window && !reducedMotion) {
    var selectores = '.section-head, .perfil-texto > p, .perfil-especialidades, .timeline li, .layer, .proj';
    var aRevelar = $$(selectores);
    aRevelar.forEach(function (el) { el.classList.add('reveal'); });
    var obsReveal = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          obsReveal.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    aRevelar.forEach(function (el) { obsReveal.observe(el); });
  }

  /* ---------- Portafolio: filtros y búsqueda ---------- */
  var proyectos = $$('#portafolio .proj');
  var chips = $$('.chip', $('.chips-filtro'));
  var inputBusqueda = $('#buscar-proyecto');
  var conteo = $('#conteo-proyectos');
  var vacio = $('#sin-resultados');
  var filtroActivo = 'todos';
  var total = proyectos.length;
  var normaliza = function (s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  };

  function aplicaFiltros() {
    var q = normaliza((inputBusqueda.value || '').trim());
    var visibles = 0;
    proyectos.forEach(function (li) {
      var okFiltro = filtroActivo === 'todos' ||
        (filtroActivo === 'documentado' ? li.hasAttribute('data-documentado') : li.getAttribute('data-tag') === filtroActivo);
      var nombre = normaliza($('.proj-name', li).textContent);
      var okTexto = q === '' || nombre.indexOf(q) !== -1;
      var mostrar = okFiltro && okTexto;
      li.hidden = !mostrar;
      if (mostrar) { visibles += 1; }
    });
    conteo.textContent = visibles + ' de ' + total + ' proyectos';
    vacio.hidden = visibles !== 0;
  }
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      filtroActivo = chip.getAttribute('data-filtro');
      chips.forEach(function (c) {
        var activa = c === chip;
        c.classList.toggle('is-activa', activa);
        c.setAttribute('aria-pressed', String(activa));
      });
      aplicaFiltros();
    });
  });
  inputBusqueda.addEventListener('input', aplicaFiltros);
  aplicaFiltros();

  /* ---------- Detalle de proyecto (diálogo) ---------- */
  var dialogo = $('#dialogo-proyecto');
  var ultimoDisparador = null;
  var sinDetalle = 'La base documental no registra año, tecnologías, cliente ni resultados de este proyecto.';

  proyectos.forEach(function (li) {
    var btn = $('.proj-card', li);
    btn.addEventListener('click', function () {
      ultimoDisparador = btn;
      $('#dialogo-titulo').textContent = btn.getAttribute('data-name');
      $('#dialogo-tag').textContent = btn.getAttribute('data-tagtext');
      $('#dialogo-contexto').textContent = btn.getAttribute('data-contexto') || sinDetalle;
      var mini = $('img', btn);
      var img = $('#dialogo-img');
      if (mini && img) {
        img.src = mini.getAttribute('src');
        img.alt = 'Miniatura del proyecto ' + btn.getAttribute('data-name');
      }
      if (typeof dialogo.showModal === 'function') {
        dialogo.showModal();
      } else {
        dialogo.setAttribute('open', '');
      }
    });
  });
  $('#btn-dialogo-cerrar').addEventListener('click', function () { dialogo.close(); });
  dialogo.addEventListener('click', function (e) {
    if (e.target === dialogo) { dialogo.close(); }
  });
  dialogo.addEventListener('close', function () {
    if (ultimoDisparador) { ultimoDisparador.focus(); }
  });

  /* ---------- Copiar correo ---------- */
  var btnCopiar = $('#btn-copiar');
  var aviso = $('#copiado-aviso');
  var avisoTimer = null;
  btnCopiar.addEventListener('click', function () {
    var email = btnCopiar.getAttribute('data-email');
    function confirmar(ok) {
      aviso.textContent = ok ? 'Copiada ✓' : 'No se pudo copiar: ' + email;
      if (avisoTimer) { window.clearTimeout(avisoTimer); }
      avisoTimer = window.setTimeout(function () { aviso.textContent = ''; }, 2600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(function () { confirmar(true); }, function () { confirmar(false); });
    } else {
      confirmar(false);
    }
  });
})();
