/* ==========================================================================
   Lucide Icons - Renderizado inline
   ========================================================================== */

// import { createElement } from '../utils/dom'; // unused

/**
 * Iconos Lucide más usados - Definiciones SVG inline
 * Para evitar dependencia de runtime de lucide
 */
const ICONS: Record<string, string> = {
  'mail': '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
  'map-pin': '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  'globe': '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  'code': '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  'database': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
  'cpu': '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v2"/><path d="M15 1v2"/><path d="M9 21v2"/><path d="M15 21v2"/><path d="M1 9h2"/><path d="M1 15h2"/><path d="M21 9h2"/><path d="M21 15h2"/>',
  'gamepad-2': '<line x1="6" y1="11" x2="10" y2="11"/><line x1="14" y1="11" x2="18" y2="11"/><path d="M10 4v7"/><path d="M14 4v7"/><path d="M6 15v-2"/><path d="M18 15v-2"/><rect x="2" y="6" width="4" height="12" rx="1"/><rect x="18" y="6" width="4" height="12" rx="1"/>',
  'server': '<rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
  'folder': '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/><path d="M2 10h20"/>',
  'chevron-down': '<polyline points="6 9 12 15 18 9"/>',
  'x': '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  'search': '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  'arrow-right': '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
};

/**
 * Crea un elemento SVG de Lucide
 */
function createLucideIcon(name: string, size = 24): SVGElement {
  const pathData = ICONS[name];
  if (!pathData) {
    console.warn(`Lucide icon "${name}" not found`);
    return createElementNS('svg', { 'aria-hidden': 'true' }) as SVGElement;
  }

  const svg = createElementNS('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: String(size),
    height: String(size),
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
  }) as SVGElement;

  svg.innerHTML = pathData;
  return svg;
}

function createElementNS<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attributes: Record<string, string>
): SVGElementTagNameMap[K] {
  const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
  return element;
}

/**
 * Inicializa todos los iconos [data-lucide] en un contenedor
 */
export function createLucideIcons(container: Element | Document = document): void {
  const icons = container.querySelectorAll<HTMLElement>('[data-lucide]');

  icons.forEach(el => {
    // Evitar doble renderizado
    if (el.dataset.lucideInitialized === 'true') return;

    const name = el.dataset.lucide ?? '';
    const size = parseInt(el.dataset.lucideSize || '24', 10);

    const svg = createLucideIcon(name, size);

    // Copiar atributos de estilo
    if (el.style.cssText) {
      svg.setAttribute('style', el.style.cssText);
    }

    // Reemplazar elemento
    el.replaceWith(svg);
  });
}

/**
 * Obtiene un icono SVG como string HTML
 */
export function getLucideIconHTML(name: string, size = 24, className = ''): string {
  const pathData = ICONS[name];
  if (!pathData) return '';

  const cls = className ? ` class="${className}"` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${cls}>${pathData}</svg>`;
}