/* ==========================================================================
   Main Entry Point
   ========================================================================== */

import { initHero } from './sections/Hero';
import { initProfile } from './sections/Profile';
import { initExperience } from './sections/Experience';
import { initSkills } from './sections/Skills';
import { initPortfolio } from './sections/Portfolio';
import { initContact } from './sections/Contact';
import { initPrintCV } from './sections/PrintCV';
import { setupFocusVisible } from './utils/accessibility';
import { createLucideIcons } from './utils/icons';

/* -------------------------------------------------------------------------
   Inicialización Global
   ------------------------------------------------------------------------- */

interface InitFunction {
  name: string;
  init: () => void;
  destroy: () => void;
}

const modules: InitFunction[] = [
  { name: 'Hero', init: initHero, destroy: () => {} },
  { name: 'Profile', init: initProfile, destroy: () => {} },
  { name: 'Experience', init: initExperience, destroy: () => {} },
  { name: 'Skills', init: initSkills, destroy: () => {} },
  { name: 'Portfolio', init: initPortfolio, destroy: () => {} },
  { name: 'Contact', init: initContact, destroy: () => {} },
  { name: 'PrintCV', init: initPrintCV, destroy: () => {} },
];

let initialized = false;

/**
 * Inicializa toda la aplicación
 */
export function initApp(): void {
  if (initialized) return;

  // Configurar focus-visible para navegación por teclado
  setupFocusVisible();

  // Inicializar iconos Lucide globales
  createLucideIcons();

  // Inicializar navegación móvil
  initMobileNav();

  // Inicializar scroll spy para navegación activa
  initScrollSpy();

  // Inicializar smooth scroll para anclas
  initSmoothScroll();

  // Inicializar módulos de secciones
  modules.forEach(({ name, init }) => {
    try {
      init();
      // eslint-disable-next-line no-console -- debug logging for development
      console.debug(`[CV] ${name} initialized`);
    } catch (error) {
      console.error(`[CV] Failed to initialize ${name}:`, error);
    }
  });

  initialized = true;
  // eslint-disable-next-line no-console -- info logging for initialization confirmation
  console.info('[CV] Application initialized');
}

/**
 * Limpia toda la aplicación (para tests o hot reload)
 */
export function destroyApp(): void {
  modules.forEach(({ name, destroy }) => {
    try {
      destroy();
    } catch (error) {
      console.error(`[CV] Failed to destroy ${name}:`, error);
    }
  });
  initialized = false;
}

/* -------------------------------------------------------------------------
   Navegación Móvil
   ------------------------------------------------------------------------- */

function initMobileNav(): void {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isExpanded));
    menu.classList.toggle('is-open');
  });

  // Cerrar menú al hacer click en un enlace
  menu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      menu.classList.remove('is-open');
    });
  });

  // Cerrar menú al hacer click fuera
  document.addEventListener('click', (e) => {
    const target = e.target as Node;
    if (!menu.contains(target) && !toggle.contains(target) && menu.classList.contains('is-open')) {
      toggle.setAttribute('aria-expanded', 'false');
      menu.classList.remove('is-open');
    }
  });
}

/* -------------------------------------------------------------------------
   Scroll Spy - Navegación activa
   ------------------------------------------------------------------------- */

function initScrollSpy(): void {
  const navLinks = document.querySelectorAll<HTMLAnchorElement>('.nav-link[href^="#"]');
  const sections = Array.from(navLinks).map(link => {
    const id = link.getAttribute('href')?.slice(1);
    return id ? document.getElementById(id) : null;
  }).filter(Boolean) as HTMLElement[];

  if (sections.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          const isActive = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('is-active', isActive);
          link.setAttribute('aria-current', isActive ? 'page' : 'false');
        });
      }
    });
  }, {
    rootMargin: '-50% 0px -50% 0px',
    threshold: 0,
  });

  sections.forEach(section => observer.observe(section));
}

/* -------------------------------------------------------------------------
   Smooth Scroll para anclas
   ------------------------------------------------------------------------- */

function initSmoothScroll(): void {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;

      e.preventDefault();

      const headerHeight = document.querySelector('.site-header')?.clientHeight || 72;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });

      // Actualizar foco para accesibilidad
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.removeAttribute('tabindex');
    });
  });
}

/* -------------------------------------------------------------------------
   Header Scroll Effect
   ------------------------------------------------------------------------- */

function initHeaderScroll(): void {
  const header = document.querySelector('.site-header') as HTMLElement | null;
  if (!header) return;

  let ticking = false;

  const headerEl = header; // TypeScript narrows this to HTMLElement

  function updateHeader(): void {
    const scrollY = window.scrollY;
    headerEl.classList.toggle('scrolled', scrollY > 10);
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });
}

/* -------------------------------------------------------------------------
   Auto-inicialización cuando el DOM está listo
   ------------------------------------------------------------------------- */

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initApp();
    initHeaderScroll();
  });
} else {
  initApp();
  initHeaderScroll();
}

/* -------------------------------------------------------------------------
   Hot Module Replacement (Vite)
   ------------------------------------------------------------------------- */

declare const importMetaHot: {
  accept: () => void;
  dispose: (fn: () => void) => void;
} | undefined;

if (importMetaHot) {
  importMetaHot.accept();
  importMetaHot.dispose(() => {
    destroyApp();
  });
}

// Exportar para tests
export { modules };