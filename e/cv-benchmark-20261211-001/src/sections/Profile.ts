/* ==========================================================================
   Profile Section Component
   ========================================================================== */

import { observeForAnimation, animationsEnabled } from '../utils/animation';
import { createLucideIcons } from '../utils/icons';

let profileObserver: IntersectionObserver | null = null;

export function initProfile(): void {
  const section = document.getElementById('perfil');
  if (!section) return;

  // Inicializar iconos Lucide en las tarjetas
  createLucideIcons(section);

  // Animaciones on-scroll
  initProfileAnimations();
}

function initProfileAnimations(): void {
  const cards = document.querySelectorAll('#perfil .perfil-card');

  if (!animationsEnabled()) {
    cards.forEach(card => card.classList.add('is-visible'));
    return;
  }

  profileObserver = observeForAnimation('.perfil-card', document.getElementById('perfil')!, {
    direction: 'up',
    delay: 100,
  });
}

export function destroyProfile(): void {
  profileObserver?.disconnect();
  profileObserver = null;
}