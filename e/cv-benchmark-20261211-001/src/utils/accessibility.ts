/* ==========================================================================
   Utilidades de Accesibilidad
   ========================================================================== */

/**
 * Anuncia un mensaje a lectores de pantalla (live region)
 */
export function announce(message: string, politeness: 'polite' | 'assertive' = 'polite'): void {
  const region = document.createElement('div');
  region.setAttribute('role', 'status');
  region.setAttribute('aria-live', politeness);
  region.setAttribute('aria-atomic', 'true');
  region.className = 'visually-hidden';
  region.textContent = message;

  document.body.appendChild(region);

  setTimeout(() => {
    region.remove();
  }, 1000);
}

/**
 * Genera IDs únicos para asociar labels y controles
 */
let idCounter = 0;
export function generateId(prefix = 'a11y'): string {
  return `${prefix}-${++idCounter}-${Date.now().toString(36)}`;
}

/**
 * Asocia un label a un input usando aria-labelledby o for/id
 */
export function associateLabel(label: HTMLLabelElement, input: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement): void {
  if (!input.id) {
    input.id = generateId('input');
  }
  label.htmlFor = input.id;
}

/**
 * Maneja la navegación por teclado en listas/grids
 */
export function handleArrowNavigation(
  event: KeyboardEvent,
  items: HTMLElement[],
  currentIndex: number,
  options: {
    orientation?: 'horizontal' | 'vertical' | 'both';
    wrap?: boolean;
    onChange?: (index: number) => void;
  } = {}
): number {
  const { orientation = 'vertical', wrap = true, onChange } = options;
  let newIndex = currentIndex;

  const isHorizontal = orientation === 'horizontal' || orientation === 'both';
  const isVertical = orientation === 'vertical' || orientation === 'both';

  const maxIndex = items.length - 1;

  switch (event.key) {
    case 'ArrowDown':
      if (isVertical) {
        event.preventDefault();
        newIndex = currentIndex < maxIndex ? currentIndex + 1 : (wrap ? 0 : currentIndex);
      }
      break;
    case 'ArrowUp':
      if (isVertical) {
        event.preventDefault();
        newIndex = currentIndex > 0 ? currentIndex - 1 : (wrap ? maxIndex : currentIndex);
      }
      break;
    case 'ArrowRight':
      if (isHorizontal) {
        event.preventDefault();
        newIndex = currentIndex < maxIndex ? currentIndex + 1 : (wrap ? 0 : currentIndex);
      }
      break;
    case 'ArrowLeft':
      if (isHorizontal) {
        event.preventDefault();
        newIndex = currentIndex > 0 ? currentIndex - 1 : (wrap ? maxIndex : currentIndex);
      }
      break;
    case 'Home':
      event.preventDefault();
      newIndex = 0;
      break;
    case 'End':
      event.preventDefault();
      newIndex = maxIndex;
      break;
    default:
      return currentIndex;
  }

  if (newIndex !== currentIndex && onChange) {
    onChange(newIndex);
  }

  return newIndex;
}

/**
 * Maneja teclas de activación (Enter, Space)
 */
export function handleActivationKey(
  event: KeyboardEvent,
  callback: () => void
): boolean {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    callback();
    return true;
  }
  return false;
}

/**
 * Verifica si el usuario prefiere movimiento reducido
 */
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Verifica si el usuario prefiere alto contraste
 */
export function prefersHighContrast(): boolean {
  return window.matchMedia('(prefers-contrast: high)').matches;
}

/**
 * Verifica si el usuario prefiere modo oscuro
 */
export function prefersDarkMode(): boolean {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/**
 * Aplica foco visible solo para navegación por teclado
 */
export function setupFocusVisible(): void {
  let hadKeyboardEvent = false;
  const hadFocusVisibleRecently = false;
  const hadFocusVisibleRecentlyTimeout: ReturnType<typeof setTimeout> | null = null;

  function handleKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Tab' || (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey)) {
      hadKeyboardEvent = true;
    }
  }

  function handlePointerDown(): void {
    hadKeyboardEvent = false;
  }

  function handleFocus(e: FocusEvent): void {
    const target = e.target as HTMLElement;
    if (hadKeyboardEvent || hadFocusVisibleRecently) {
      target.classList.add('focus-visible');
    }
  }

  function handleBlur(e: FocusEvent): void {
    const target = e.target as HTMLElement;
    target.classList.remove('focus-visible');
  }

  // Cleanup function (para tests) - stored globally if needed
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (window as any).__focusVisibleCleanup = () => {
    document.removeEventListener('keydown', handleKeyDown, true);
    document.removeEventListener('mousedown', handlePointerDown, true);
    document.removeEventListener('touchstart', handlePointerDown, true);
    document.removeEventListener('focus', handleFocus, true);
    document.removeEventListener('blur', handleBlur, true);
    if (hadFocusVisibleRecentlyTimeout) clearTimeout(hadFocusVisibleRecentlyTimeout);
  };

  document.addEventListener('keydown', handleKeyDown, true);
  document.addEventListener('mousedown', handlePointerDown, true);
  document.addEventListener('touchstart', handlePointerDown, true);
  document.addEventListener('focus', handleFocus, true);
  document.addEventListener('blur', handleBlur, true);
}

/**
 * Escapa HTML para prevenir XSS
 */
export function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Sanitiza una cadena para uso seguro en atributos
 */
export function sanitizeAttribute(value: string): string {
  return value.replace(/["'&<>]/g, char => {
    const entities: Record<string, string> = {
      '"': '&quot;',
      "'": '&#39;',
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
    };
    return entities[char] || char;
  });
}

/**
 * Verifica contraste de color (aproximado)
 * Útil para validar colores dinámicos
 */
export function getLuminance(r: number, g: number, b: number): number {
  const srgb = [r, g, b].map(v => {
    const val = v / 255;
    return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
}

export function getContrastRatio(rgb1: [number, number, number], rgb2: [number, number, number]): number {
  const l1 = getLuminance(...rgb1);
  const l2 = getLuminance(...rgb2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}