/* ==========================================================================
   Contact Section Component
   ========================================================================== */

import { createLucideIcons } from '../utils/icons';
import { observeForAnimation, animationsEnabled } from '../utils/animation';

let contactObserver: IntersectionObserver | null = null;

export function initContact(): void {
  const section = document.getElementById('contacto');
  if (!section) return;

  createLucideIcons(section);
  initContactAnimations();
}

function initContactAnimations(): void {
  const cards = document.querySelectorAll('#contacto .contact-card');

  if (!animationsEnabled()) {
    cards.forEach(card => card.classList.add('is-visible'));
    return;
  }

  contactObserver = observeForAnimation('.contact-card', document.getElementById('contacto')!, {
    direction: 'up',
    delay: 100,
  });
}

export function destroyContact(): void {
  contactObserver?.disconnect();
  contactObserver = null;
}