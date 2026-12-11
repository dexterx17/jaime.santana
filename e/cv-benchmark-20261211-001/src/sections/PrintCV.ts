/* ==========================================================================
   Print CV Component - Manejo de vista de impresión
   ========================================================================== */

/**
 * Inicializa funcionalidad de impresión
 * El CSS print.css maneja los estilos, esto solo agrega utilidades si se necesitan
 */
export function initPrintCV(): void {
  // Agregar atajo de teclado Ctrl/Cmd + P para imprimir (nativo del navegador)
  // Agregar botón de imprimir visible solo en pantalla si se desea
  // Por ahora el CSS @media print maneja todo
}

/**
 * Fuerza la vista de impresión programáticamente
 */
export function printCV(): void {
  window.print();
}

/**
 * Verifica si estamos en modo impresión
 */
export function isPrinting(): boolean {
  return window.matchMedia('print').matches;
}

export function destroyPrintCV(): void {
  // Nada que limpiar
}