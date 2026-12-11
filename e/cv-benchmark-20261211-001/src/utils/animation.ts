/* ==========================================================================
   Utilidades de Animación - Respeto prefers-reduced-motion
   ========================================================================== */

import { prefersReducedMotion } from './accessibility';

/**
 * Configuración de animación
 */
export interface AnimationConfig {
  duration?: number;
  easing?: string;
  delay?: number;
  fill?: 'none' | 'forwards' | 'backwards' | 'both' | 'auto';
}

/**
 * Verifica si las animaciones están habilitadas
 */
export function animationsEnabled(): boolean {
  return !prefersReducedMotion();
}

/**
 * Crea una animación usando Web Animations API
 */
export function animate(
  element: HTMLElement,
  keyframes: Keyframe[] | PropertyIndexedKeyframes,
  options: KeyframeAnimationOptions = {}
): Animation | null {
  if (!animationsEnabled()) {
    // Aplicar estado final inmediatamente
    if (Array.isArray(keyframes)) {
      const final = keyframes[keyframes.length - 1];
      Object.assign(element.style, final);
    } else {
      Object.assign(element.style, keyframes);
    }
    return null;
  }

  return element.animate(keyframes, {
    duration: 300,
    easing: 'ease-out',
    fill: 'forwards',
    ...options,
  });
}

/**
 * Animación de entrada (fade in + slide up)
 */
export function animateIn(
  element: HTMLElement,
  options: AnimationConfig & { direction?: 'up' | 'down' | 'left' | 'right' } = {}
): Animation | null {
  const { direction = 'up', duration = 400, easing = 'cubic-bezier(0.16, 1, 0.3, 1)', delay = 0 } = options;

  const transforms: Record<string, string> = {
    up: 'translateY(20px)',
    down: 'translateY(-20px)',
    left: 'translateX(20px)',
    right: 'translateX(-20px)',
  };

  return animate(element, [
    { opacity: 0, transform: transforms[direction] },
    { opacity: 1, transform: 'translate(0)' },
  ], { duration, easing, delay, fill: 'forwards' });
}

/**
 * Animación de salida
 */
export function animateOut(
  element: HTMLElement,
  options: AnimationConfig & { direction?: 'up' | 'down' | 'left' | 'right' } = {}
): Animation | null {
  const { direction = 'up', duration = 300, easing = 'cubic-bezier(0.16, 1, 0.3, 1)', delay = 0 } = options;

  const transforms: Record<string, string> = {
    up: 'translateY(-20px)',
    down: 'translateY(20px)',
    left: 'translateX(-20px)',
    right: 'translateX(20px)',
  };

  return animate(element, [
    { opacity: 1, transform: 'translate(0)' },
    { opacity: 0, transform: transforms[direction] },
  ], { duration, easing, delay, fill: 'forwards' });
}

/**
 * Animación de scale (para hover/tap)
 */
export function animateScale(
  element: HTMLElement,
  scale: number = 1.02,
  options: AnimationConfig = {}
): Animation | null {
  const { duration = 150, easing = 'ease-out' } = options;

  return animate(element, [
    { transform: 'scale(1)' },
    { transform: `scale(${scale})` },
  ], { duration, easing, fill: 'forwards' });
}

/**
 * Animación de pulso (para indicadores de carga)
 */
export function animatePulse(
  element: HTMLElement,
  options: AnimationConfig = {}
): Animation | null {
  const { duration = 1500, easing = 'ease-in-out' } = options;

  return animate(element, [
    { opacity: 1 },
    { opacity: 0.5 },
    { opacity: 1 },
  ], { duration, easing, iterations: Infinity, fill: 'forwards' });
}

/**
 * Intersection Observer para animaciones on-scroll
 */
export function createScrollObserver(
  callback: (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => void,
  options: IntersectionObserverInit = {}
): IntersectionObserver {
  const defaultOptions: IntersectionObserverInit = {
    root: null,
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1,
    ...options,
  };

  if (prefersReducedMotion()) {
    // Observer que dispara inmediatamente sin animación
    return new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, defaultOptions);
  }

  return new IntersectionObserver(callback, defaultOptions);
}

/**
 * Observa elementos para animación de entrada
 */
export function observeForAnimation(
  selector: string,
  root: Element | Document = document,
  animationOptions: AnimationConfig & { direction?: 'up' | 'down' | 'left' | 'right' } = {}
): IntersectionObserver {
  const elements = root.querySelectorAll<HTMLElement>(selector);

  if (prefersReducedMotion()) {
    elements.forEach(el => el.classList.add('is-visible'));
    return new IntersectionObserver(() => {});
  }

  const observer = createScrollObserver((entries, obs) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        const delay = animationOptions.delay ?? index * 100;
        animateIn(entry.target as HTMLElement, { ...animationOptions, delay });
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  });

  elements.forEach(el => observer.observe(el));

  return observer;
}

/**
 * Staggered animation para listas
 */
export function staggerAnimation(
  elements: HTMLElement[],
  animationFn: (el: HTMLElement, index: number) => Animation | null,
  _staggerDelay = 100
): Animation[] {
  return elements.map((el, index) => {
    return animationFn(el, index);
  }).filter((a): a is Animation => a !== null);
}

/**
 * Espera a que terminen todas las animaciones
 */
export function waitForAnimations(animations: Animation[]): Promise<void> {
  if (animations.length === 0) return Promise.resolve();

  return Promise.all(
    animations.map(anim => {
      if (!anim) return Promise.resolve();
      return anim.finished.catch(() => {}); // Ignorar errores de animación cancelada
    })
  ).then(() => {});
}

/**
 * CSS-based animation trigger (para casos simples)
 */
export function triggerCssAnimation(
  element: HTMLElement,
  animationClass: string,
  removeAfter = true
): Promise<void> {
  return new Promise(resolve => {
    if (!animationsEnabled()) {
      if (removeAfter) element.classList.remove(animationClass);
      resolve();
      return;
    }

    const handleEnd = () => {
      element.removeEventListener('animationend', handleEnd);
      if (removeAfter) element.classList.remove(animationClass);
      resolve();
    };

    element.addEventListener('animationend', handleEnd);
    element.classList.add(animationClass);
  });
}