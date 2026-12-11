/* ==========================================================================
   Hero Section Component
   ========================================================================== */

import { animateIn, animationsEnabled } from '../utils/animation';
import { createLucideIcons } from '../utils/icons';

let heroObserver: IntersectionObserver | null = null;

export function initHero(): void {
  // Los datos ya están en el HTML estático
  // Solo inicializamos animaciones e iconos
  initHeroAnimations();
  const heroSection = document.getElementById('hero');
  if (heroSection) createLucideIcons(heroSection);
}

function initHeroAnimations(): void {
  const heroContent = document.querySelector<HTMLElement>('.hero-content');
  const heroVisual = document.querySelector<HTMLElement>('.hero-visual');
  const heroScroll = document.querySelector<HTMLElement>('.hero-scroll');

  if (!animationsEnabled()) {
    heroContent?.classList.add('is-visible');
    heroVisual?.classList.add('is-visible');
    heroScroll?.classList.add('is-visible');
    return;
  }

  // Animar contenido
  const contentElements = heroContent?.querySelectorAll<HTMLElement>('.hero-badge, .hero-title, .hero-subtitle, .hero-description, .hero-actions, .hero-meta');
  contentElements?.forEach((el, index) => {
    animateIn(el, { direction: 'up', delay: index * 100 });
  });

  // Animar visual
  if (heroVisual) {
    animateIn(heroVisual, { direction: 'right', delay: 300 });
  }

  // Scroll indicator aparece después
  if (heroScroll) {
    setTimeout(() => {
      heroScroll.classList.add('is-visible');
    }, 1500);
  }
}

export function destroyHero(): void {
  heroObserver?.disconnect();
  heroObserver = null;
}