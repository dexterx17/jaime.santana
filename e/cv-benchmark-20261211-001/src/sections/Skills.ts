/* ==========================================================================
   Skills Section Component
   ========================================================================== */

import { observeForAnimation, animationsEnabled } from '../utils/animation';
import { createLucideIcons } from '../utils/icons';

let skillsObserver: IntersectionObserver | null = null;

export function initSkills(): void {
  const section = document.getElementById('competencias');
  if (!section) return;

  // Inicializar iconos
  createLucideIcons(section);

  initSkillsAnimations();
}

function initSkillsAnimations(): void {
  const cards = document.querySelectorAll('#competencias .skills-category');

  if (!animationsEnabled()) {
    cards.forEach(card => card.classList.add('is-visible'));
    return;
  }

  skillsObserver = observeForAnimation('.skills-category', document.getElementById('competencias')!, {
    direction: 'up',
    delay: 100,
  });
}

export function destroySkills(): void {
  skillsObserver?.disconnect();
  skillsObserver = null;
}