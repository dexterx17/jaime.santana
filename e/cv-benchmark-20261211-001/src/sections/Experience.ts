/* ==========================================================================
   Experience/Timeline Section Component
   ========================================================================== */

import { observeForAnimation, animationsEnabled } from '../utils/animation';

let experienceObserver: IntersectionObserver | null = null;

export function initExperience(): void {
  const section = document.getElementById('trayectoria');
  if (!section) return;

  initExperienceAnimations();
}

function initExperienceAnimations(): void {
  const items = document.querySelectorAll('#trayectoria .timeline-item');

  if (!animationsEnabled()) {
    items.forEach(item => item.classList.add('is-visible'));
    return;
  }

  experienceObserver = observeForAnimation('.timeline-item', document.getElementById('trayectoria')!, {
    direction: 'left',
    delay: 100,
  });
}

export function destroyExperience(): void {
  experienceObserver?.disconnect();
  experienceObserver = null;
}