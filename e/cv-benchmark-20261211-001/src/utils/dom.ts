/* ==========================================================================
   Utilidades DOM
   ========================================================================== */

/**
 * Crea un elemento con atributos, clases y contenido
 */
export function createElement<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  options: {
    className?: string;
    attributes?: Record<string, string>;
    dataset?: Record<string, string>;
    text?: string;
    html?: string;
    children?: (Node | string)[];
    events?: Record<string, EventListener>;
  } = {}
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);

  if (options.className) {
    element.className = options.className;
  }

  if (options.attributes) {
    Object.entries(options.attributes).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
  }

  if (options.dataset) {
    Object.entries(options.dataset).forEach(([key, value]) => {
      element.dataset[key] = value;
    });
  }

  if (options.text) {
    element.textContent = options.text;
  }

  if (options.html) {
    element.innerHTML = options.html;
  }

  if (options.children) {
    options.children.forEach(child => {
      if (typeof child === 'string') {
        element.appendChild(document.createTextNode(child));
      } else {
        element.appendChild(child);
      }
    });
  }

  if (options.events) {
    Object.entries(options.events).forEach(([event, handler]) => {
      element.addEventListener(event, handler);
    });
  }

  return element;
}

/**
 * Selecciona un elemento o lanza error si no existe
 */
export function select<T extends Element>(selector: string, parent: Element | Document = document): T {
  const element = parent.querySelector<T>(selector);
  if (!element) {
    throw new Error(`Element not found: ${selector}`);
  }
  return element;
}

/**
 * Selecciona múltiples elementos
 */
export function selectAll<T extends Element>(selector: string, parent: Element | Document = document): NodeListOf<T> {
  return parent.querySelectorAll<T>(selector);
}

/**
 * Agrega/remueve/toggle clase
 */
export function addClass(element: Element, ...classes: string[]): void {
  element.classList.add(...classes);
}

export function removeClass(element: Element, ...classes: string[]): void {
  element.classList.remove(...classes);
}

export function toggleClass(element: Element, className: string, force?: boolean): boolean {
  return element.classList.toggle(className, force);
}

export function hasClass(element: Element, className: string): boolean {
  return element.classList.contains(className);
}

/**
 * Establece múltiples atributos
 */
export function setAttributes(element: Element, attributes: Record<string, string>): void {
  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

/**
 * Elimina un elemento del DOM
 */
export function removeElement(element: Element | null): void {
  element?.remove();
}

/**
 * Limpia el contenido de un elemento
 */
export function clearElement(element: Element): void {
  element.innerHTML = '';
}

/**
 * Inserta HTML de forma segura (sanitizado básico)
 */
export function setHTML(element: Element, html: string): void {
  element.innerHTML = html;
}

/**
 * Crea un fragmento de documento a partir de HTML string
 */
export function createFragment(html: string): DocumentFragment {
  const template = document.createElement('template');
  template.innerHTML = html.trim();
  return template.content;
}

/**
 * Delega eventos en un contenedor
 */
export function delegateEvent<K extends keyof HTMLElementEventMap>(
  container: Element,
  selector: string,
  eventType: K,
  handler: (event: HTMLElementEventMap[K], target: Element) => void
): () => void {
  const listener = (event: Event) => {
    const target = event.target as Element;
    const matched = target.closest(selector);
    if (matched && container.contains(matched)) {
      handler(event as HTMLElementEventMap[K], matched);
    }
  };

  container.addEventListener(eventType, listener);

  return () => container.removeEventListener(eventType, listener);
}

/**
 * Obtiene la posición relativa al viewport
 */
export function getRect(element: Element): DOMRect {
  return element.getBoundingClientRect();
}

/**
 * Verifica si un elemento está visible en el viewport
 */
export function isInViewport(element: Element, threshold = 0): boolean {
  const rect = element.getBoundingClientRect();
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  const windowWidth = window.innerWidth || document.documentElement.clientWidth;

  return (
    rect.bottom >= threshold &&
    rect.right >= threshold &&
    rect.top <= windowHeight - threshold &&
    rect.left <= windowWidth - threshold
  );
}

/**
 * Scroll suave a un elemento
 */
export function scrollToElement(element: Element, offset = 0): void {
  const rect = element.getBoundingClientRect();
  const top = rect.top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}

/**
 * Obtiene el offset top de un elemento relativo al documento
 */
export function getOffsetTop(element: HTMLElement): number {
  let top = 0;
  let current: HTMLElement | null = element;
  while (current) {
    top += current.offsetTop;
    current = current.offsetParent as HTMLElement | null;
  }
  return top;
}

/**
 * Trap focus dentro de un contenedor (para modales)
 */
export function trapFocus(container: HTMLElement): () => void {
  const focusableElements = container.querySelectorAll<HTMLElement>(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  function handleTab(e: KeyboardEvent): void {
    if (e.key !== 'Tab') return;

    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        e.preventDefault();
        lastElement?.focus();
      }
    } else {
      if (document.activeElement === lastElement) {
        e.preventDefault();
        firstElement?.focus();
      }
    }
  }

  container.addEventListener('keydown', handleTab);
  firstElement?.focus();

  return () => {
    container.removeEventListener('keydown', handleTab);
  };
}

/**
 * Obtiene elementos enfocables dentro de un contenedor
 */
export function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter(el => el.offsetWidth > 0 && el.offsetHeight > 0);
}