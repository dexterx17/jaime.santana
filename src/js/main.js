/* Interacciones del portafolio: navegación móvil, filtros, fichas y copia de correo. */

const fullProjectImages = import.meta.glob('../assets/img/projects/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

const imageByProject = new Map();
for (const [path, url] of Object.entries(fullProjectImages)) {
  const file = path.split('/').pop() ?? '';
  if (file.endsWith('-thumb.webp')) continue;
  imageByProject.set(file.replace('.webp', ''), url);
}

const PROJECT_DETAILS = {
  'app-morona-santiago': {
    tag: 'Turismo',
    context: true,
    description:
      'Aplicación asociada al turismo de Morona Santiago y a la línea de aplicaciones móviles híbridas del perfil. La información pública disponible no detalla plataformas, funciones ni fechas.',
  },
  'fireman-v1': {
    tag: 'Bomberos',
    context: true,
    description:
      'Proyecto del catálogo Fireman, listado de forma independiente de Fireman V2 y del Sistema de Gestión Bomberos. La base común no documenta año, tecnologías, funciones ni resultados.',
  },
  'fireman-v2': {
    tag: 'Bomberos',
    context: true,
    description:
      'Proyecto del catálogo Fireman, listado de forma independiente de Fireman v1 y del Sistema de Gestión Bomberos. La base común no documenta año, tecnologías, funciones ni resultados.',
  },
  petgis: {
    tag: 'Geoespacial',
    context: true,
    description:
      'El nombre remite a un sistema de información geográfica (GIS), línea de trabajo documentada en el perfil. No se detallan públicamente funciones, alcance ni tecnologías específicas de este proyecto.',
  },
  'proyecto-dide-turismo-tungurahua': {
    tag: 'Turismo',
    context: true,
    description:
      'Iniciativa de turismo para Tungurahua, provincia donde el titular desarrolló el GeoPortal provincial (2013–2017). La base común no documenta año, entidad contratante, alcance ni resultados específicos.',
  },
  'red-hidrometeorologica': {
    tag: 'Geoespacial',
    context: true,
    description:
      'Proyecto vinculado al monitoreo hidrometeorológico de Tungurahua. En la trayectoria 2013–2017 se describe la implementación de un sistema asociado al monitoreo de la Red Hidrometeorológica provincial y la configuración de servicios de mapas WMS/WFS.',
  },
  'sistema-gestion-bomberos': {
    tag: 'Bomberos',
    context: true,
    description:
      'Sistema de gestión orientado a bomberos. Se conserva como proyecto independiente de Fireman v1 y Fireman V2, sin fusionarlos. No se documentan públicamente año, tecnologías, alcance ni institución.',
  },
  'sistema-web-turistico-morona-santiago': {
    tag: 'Turismo',
    context: true,
    description:
      'Sistema web turístico de Morona Santiago. Se enmarca en la colaboración en plataformas turísticas de Tungurahua, Pastaza y Morona Santiago mencionada en el perfil profesional. La base común no precisa año, funciones ni resultados del proyecto.',
  },
};

const DEFAULT_DETAIL = {
  tag: 'Proyecto de catálogo',
  context: false,
  description:
    'La información pública disponible de este proyecto se limita a su nombre y a la imagen de catálogo.',
};

const SCOPE_CONTEXT =
  'Alcance de la información: nombre, imagen de catálogo y contexto documentado en la base común. No se asignan año, tecnologías, rol ni resultados no documentados.';

const SCOPE_GENERAL =
  'Alcance de la información: nombre e imagen de catálogo público. La base común no documenta año, tecnologías, rol ni resultados de este proyecto; no se completan por inferencia.';

const normalize = (value) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

/* ---------- Navegación móvil ---------- */
function initNavigation() {
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');
  if (!toggle || !nav) return;

  const label = toggle.querySelector('.sr-only');
  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    if (label) label.textContent = 'Abrir menú de navegación';
  };

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    if (label) label.textContent = isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación';
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      toggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!nav.classList.contains('is-open')) return;
    if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) closeMenu();
  });
}

/* ---------- Enlace activo en la navegación ---------- */
function initActiveNav() {
  const links = Array.from(document.querySelectorAll('[data-nav-link]'));
  if (!links.length || !('IntersectionObserver' in window)) return;

  const map = new Map();
  links.forEach((link) => {
    const id = link.getAttribute('href')?.replace('#', '');
    const section = id ? document.getElementById(id) : null;
    if (section) map.set(section, link);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.removeAttribute('aria-current'));
        map.get(entry.target)?.setAttribute('aria-current', 'true');
      });
    },
    { rootMargin: '-38% 0px -55% 0px', threshold: 0 }
  );

  map.forEach((_, section) => observer.observe(section));
}

/* ---------- Portafolio: búsqueda, filtros y fichas ---------- */
function initPortfolio() {
  const grid = document.querySelector('[data-project-grid]');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll('[data-project-card]'));
  const search = document.querySelector('[data-project-search]');
  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  const count = document.querySelector('[data-project-count]');
  const resetButton = document.querySelector('[data-project-reset]');
  const emptyState = document.querySelector('[data-empty-state]');
  const emptyReset = document.querySelector('[data-empty-reset]');
  const total = cards.length;

  const state = { filter: 'todos', query: '' };

  const isDefault = () => state.filter === 'todos' && state.query === '';

  const visibleCards = () => cards.filter((card) => !card.hidden);

  function applyFilters() {
    const query = normalize(state.query);
    let shown = 0;

    cards.forEach((card) => {
      const title = normalize(card.dataset.title ?? '');
      const groups = (card.dataset.groups ?? '').split(/\s+/);
      const matchesFilter = state.filter === 'todos' || groups.includes(state.filter);
      const matchesQuery = query === '' || title.includes(query);
      const visible = matchesFilter && matchesQuery;
      card.hidden = !visible;
      if (visible) shown += 1;
    });

    filterButtons.forEach((button) => {
      const active = button.dataset.filter === state.filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    if (count) {
      count.textContent = isDefault()
        ? `${total} proyectos`
        : `${shown} de ${total} ${total === 1 ? 'proyecto' : 'proyectos'}`;
    }
    if (resetButton) resetButton.hidden = isDefault();
    if (emptyState) emptyState.hidden = shown !== 0;
  }

  function resetAll({ focusSearch = false } = {}) {
    state.filter = 'todos';
    state.query = '';
    if (search) search.value = '';
    applyFilters();
    if (focusSearch) search?.focus();
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      state.filter = button.dataset.filter ?? 'todos';
      applyFilters();
    });
  });

  search?.addEventListener('input', () => {
    state.query = search.value ?? '';
    applyFilters();
  });

  resetButton?.addEventListener('click', () => resetAll({ focusSearch: true }));
  emptyReset?.addEventListener('click', () => resetAll({ focusSearch: true }));

  applyFilters();

  /* Ficha ampliada */
  const dialog = document.querySelector('[data-project-dialog]');
  if (!dialog) return;

  const dialogImage = dialog.querySelector('[data-dialog-image]');
  const dialogTag = dialog.querySelector('[data-dialog-tag]');
  const dialogTitle = dialog.querySelector('[data-dialog-title]');
  const dialogDesc = dialog.querySelector('[data-dialog-desc]');
  const dialogScope = dialog.querySelector('[data-dialog-scope]');
  const dialogPosition = dialog.querySelector('[data-dialog-position]');
  const dialogPrev = dialog.querySelector('[data-dialog-prev]');
  const dialogNext = dialog.querySelector('[data-dialog-next]');
  const closeButton = dialog.querySelector('[data-dialog-close]');
  const panel = dialog.querySelector('.project-dialog__panel');

  let currentList = [];
  let currentIndex = 0;
  let lastTrigger = null;

  function renderProject(index) {
    const list = visibleCards().length ? visibleCards() : cards;
    currentList = list;
    currentIndex = ((index % list.length) + list.length) % list.length;
    const card = list[currentIndex];
    const id = card.dataset.id ?? '';
    const title = card.dataset.title ?? id;
    const detail = { ...DEFAULT_DETAIL, ...(PROJECT_DETAILS[id] ?? {}) };
    const fullImage = imageByProject.get(id) ?? '';

    if (dialogImage) {
      dialogImage.src = fullImage;
      dialogImage.alt = `Imagen de catálogo del proyecto ${title}`;
    }
    if (dialogTag) {
      dialogTag.textContent = detail.tag;
      dialogTag.classList.toggle('tag--context', Boolean(detail.context));
    }
    if (dialogTitle) dialogTitle.textContent = title;
    if (dialogDesc) dialogDesc.textContent = detail.description;
    if (dialogScope) dialogScope.textContent = detail.context ? SCOPE_CONTEXT : SCOPE_GENERAL;
    if (dialogPosition) dialogPosition.textContent = `${currentIndex + 1} / ${list.length}`;
    if (dialogPrev) dialogPrev.disabled = list.length <= 1;
    if (dialogNext) dialogNext.disabled = list.length <= 1;
  }

  function openProject(id, trigger) {
    lastTrigger = trigger;
    const list = visibleCards().length ? visibleCards() : cards;
    const index = Math.max(0, list.findIndex((card) => card.dataset.id === id));
    renderProject(index);
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
      document.documentElement.classList.add('dialog-open');
    } else {
      dialog.setAttribute('open', '');
    }
  }

  function closeDialog() {
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else dialog.removeAttribute('open');
  }

  grid.addEventListener('click', (event) => {
    const button = event.target.closest('[data-project-open]');
    if (!button) return;
    openProject(button.dataset.projectOpen ?? '', button);
  });

  closeButton?.addEventListener('click', closeDialog);
  dialogPrev?.addEventListener('click', () => renderProject(currentIndex - 1));
  dialogNext?.addEventListener('click', () => renderProject(currentIndex + 1));

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });

  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('dialog-open');
    const visible = visibleCards();
    if (lastTrigger && document.contains(lastTrigger) && !lastTrigger.closest('[hidden]')) {
      lastTrigger.focus();
    } else {
      visible[0]?.querySelector('[data-project-open]')?.focus();
    }
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      renderProject(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      renderProject(currentIndex + 1);
    }
  });

  // Al filtrar con el diálogo abierto, no se deja una ficha fuera del conjunto visible.
  if (panel) {
    panel.addEventListener('click', (event) => event.stopPropagation());
  }
}

/* ---------- Copiar correo ---------- */
function initCopyEmail() {
  const button = document.querySelector('[data-copy-email]');
  const status = document.querySelector('[data-copy-status]');
  if (!button) return;

  const email = button.dataset.email ?? 'sistemas@santana.ec';
  let timer;

  const announce = (message) => {
    if (!status) return;
    status.textContent = message;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      status.textContent = '';
    }, 5000);
  };

  async function copyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        announce(`Correo copiado: ${email}`);
        return;
      }
      throw new Error('Clipboard API no disponible');
    } catch {
      try {
        const field = document.createElement('textarea');
        field.value = email;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        const ok = document.execCommand('copy');
        field.remove();
        if (!ok) throw new Error('Copia no permitida');
        announce(`Correo copiado: ${email}`);
      } catch {
        announce(`No se pudo copiar. El correo es ${email}`);
      }
    }
  }

  button.addEventListener('click', copyEmail);
}

initNavigation();
initActiveNav();
initPortfolio();
initCopyEmail();
