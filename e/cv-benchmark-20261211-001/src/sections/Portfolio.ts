/* ==========================================================================
   Portfolio Section Component
   ========================================================================== */

import { projects, filterProjects, getProjectById, categoryMetadata, type Project, type ProjectCategory } from '../data/cv-data';
import { createElement, delegateEvent, select, selectAll, trapFocus, clearElement } from '../utils/dom';
import { createLucideIcons } from '../utils/icons';
import { animationsEnabled, observeForAnimation } from '../utils/animation';
import { announce } from '../utils/accessibility';

interface PortfolioState {
  search: string;
  category: ProjectCategory | 'all';
  filteredProjects: Project[];
}

const state: PortfolioState = {
  search: '',
  category: 'all',
  filteredProjects: projects,
};

let portfolioObserver: IntersectionObserver | null = null;
let modalCleanup: (() => void) | null = null;

export function initPortfolio(): void {
  const section = document.getElementById('portafolio');
  if (!section) return;

  renderProjects();
  initFilters();
  initSearch();
  initModal();
  initPortfolioAnimations();
}

function renderProjects(): void {
  const grid = select('#portfolio-grid', document.getElementById('portafolio')!);
  const emptyState = select('#portfolio-empty', document.getElementById('portafolio')!);

  clearElement(grid);

  if (state.filteredProjects.length === 0) {
    grid.classList.add('is-empty');
    emptyState.classList.remove('visually-hidden');
    return;
  }

  grid.classList.remove('is-empty');
  emptyState.classList.add('visually-hidden');

  // Renderizar tarjetas
  state.filteredProjects.forEach(project => {
    const card = createProjectCard(project);
    grid.appendChild(card);
  });

  // Reinicializar iconos
  createLucideIcons(grid);
}

function createProjectCard(project: Project): HTMLElement {
  const meta = categoryMetadata[project.category as ProjectCategory];

  return createElement('article', {
    className: 'card portfolio-card',
    dataset: {
      projectId: project.id,
      category: project.category,
    },
    children: [
      // Media placeholder
      createElement('div', {
        className: 'portfolio-card__media',
        children: [
          createElement('div', {
            className: 'portfolio-card__media-placeholder',
            children: [
              createElement('span', {
                className: 'lucide-icon-placeholder',
                dataset: { lucide: meta.icon },
              }),
            ],
          }),
        ],
      }),
      // Content
      createElement('div', {
        className: 'portfolio-card__content',
        children: [
          createElement('span', {
            className: 'portfolio-card__category',
            dataset: { category: project.category },
            text: meta.label,
          }),
          createElement('h3', {
            className: 'portfolio-card__title',
            text: project.name,
          }),
          project.description ? createElement('p', {
            className: 'portfolio-card__description',
            text: project.description,
          }) : null,
          project.tags && project.tags.length > 0 ? createElement('div', {
            className: 'portfolio-card__tags',
            children: project.tags.map((tag: string) =>
              createElement('span', {
                className: 'portfolio-card__tag',
                text: tag,
              })
            ),
          }) : null,
          createElement('div', {
            className: 'portfolio-card__footer',
            children: [
              createElement('button', {
                className: 'btn btn--ghost btn--sm portfolio-card__link',
                attributes: {
                  type: 'button',
                  'aria-label': `Ver detalle de ${project.name}`,
                  'data-project-id': project.id,
                },
                children: [
                  'Ver detalle',
                  createElement('span', {
                    className: 'lucide-icon-placeholder',
                    dataset: { lucide: 'arrow-right' },
                  }),
                ],
              }),
            ],
          }),
        ].filter(Boolean) as (Node | string)[],
      }),
    ],
  });
}

function initFilters(): void {
  const filterContainer = select('.portfolio-filters', document.getElementById('portafolio')!);

  delegateEvent(filterContainer, '.filter-btn', 'click', (_, button) => {
    const category = (button as HTMLElement).dataset.filter as ProjectCategory | 'all';
    if (!category) return;

    // Actualizar UI
    selectAll('.filter-btn', filterContainer).forEach(btn => {
      btn.classList.toggle('filter-btn--active', btn === button);
      btn.setAttribute('aria-pressed', btn === button ? 'true' : 'false');
    });

    // Actualizar estado
    state.category = category;
    applyFilters();
    announce(`Filtro aplicado: ${category === 'all' ? 'Todos los proyectos' : categoryMetadata[category as ProjectCategory]?.label || category}`);
  });
}

function initSearch(): void {
  const searchInput = select('#portfolio-search', document.getElementById('portafolio')!) as HTMLInputElement;

  let debounceTimer: ReturnType<typeof setTimeout>;

  searchInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      state.search = searchInput.value;
      applyFilters();
    }, 150);
  });

  // Limpiar búsqueda con Escape
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      searchInput.value = '';
      state.search = '';
      applyFilters();
      searchInput.blur();
    }
  });
}

function applyFilters(): void {
  state.filteredProjects = filterProjects(state.search, state.category);
  renderProjects();
  initPortfolioAnimations();
}

function initModal(): void {
  const modal = select('#project-modal', document.body) as HTMLDialogElement;
  const modalTitle = select('#modal-title', modal);
  const modalCategory = select('#modal-category', modal) as HTMLElement;
  const modalContent = select('#modal-content', modal);
  const modalTags = select('#modal-tags', modal);
  const closeBtn = select('.modal-close', modal);
  const backdrop = select('.modal-backdrop', modal);

  function openModal(project: Project): void {
    const meta = categoryMetadata[project.category as ProjectCategory];

    modalTitle.textContent = project.name;
    modalCategory.textContent = meta.label;
    modalCategory.dataset.category = project.category;
    modalContent.textContent = project.description || 'No hay descripción detallada disponible para este proyecto. Los proyectos listados provienen del catálogo documentado en la base común.';

    // Tags
    clearElement(modalTags);
    if (project.tags && project.tags.length > 0) {
      project.tags.forEach((tag: string) => {
        const tagEl = createElement('span', {
          className: 'modal-tag',
          text: tag,
        });
        modalTags.appendChild(tagEl);
      });
    }

    // Abrir modal
    modal.showModal();
    modalCleanup = trapFocus(modal);

    // Animar entrada
    if (animationsEnabled()) {
      const content = modal.querySelector('.modal-content') as HTMLElement;
      content.style.opacity = '0';
      content.style.transform = 'scale(0.95) translateY(1rem)';
      requestAnimationFrame(() => {
        content.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
        content.style.opacity = '1';
        content.style.transform = 'scale(1) translateY(0)';
      });
    }

    announce(`Abierto detalle de ${project.name}`);
  }

  function closeModal(): void {
    if (animationsEnabled()) {
      const content = modal.querySelector('.modal-content') as HTMLElement;
      content.style.transition = 'opacity 0.15s ease, transform 0.15s ease';
      content.style.opacity = '0';
      content.style.transform = 'scale(0.95) translateY(1rem)';
      setTimeout(() => {
        modal.close();
        modalCleanup?.();
        modalCleanup = null;
      }, 150);
    } else {
      modal.close();
      modalCleanup?.();
      modalCleanup = null;
    }
  }

  // Delegación para botones "Ver detalle"
  const grid = select('#portfolio-grid', document.getElementById('portafolio')!);
  delegateEvent(grid, '.portfolio-card__link', 'click', (_, button) => {
    const projectId = (button as HTMLElement).dataset.projectId;
    if (!projectId) return;
    const project = getProjectById(projectId);
    if (project) openModal(project);
  });

  // Cerrar con botón
  closeBtn.addEventListener('click', closeModal);

  // Cerrar con backdrop
  backdrop.addEventListener('click', closeModal);

  // Cerrar con Escape
  modal.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

function initPortfolioAnimations(): void {
  const cards = document.querySelectorAll<HTMLElement>('#portafolio .portfolio-card:not(.is-hidden)');

  if (!animationsEnabled()) {
    cards.forEach(card => card.classList.add('is-visible'));
    return;
  }

  portfolioObserver?.disconnect();

  portfolioObserver = observeForAnimation('.portfolio-card:not(.is-hidden)', document.getElementById('portafolio')!, {
    direction: 'up',
    delay: 100,
  });
}

export function destroyPortfolio(): void {
  portfolioObserver?.disconnect();
  portfolioObserver = null;
  modalCleanup?.();
  modalCleanup = null;
}