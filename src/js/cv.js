/* Interacción mínima de la vista imprimible del CV. */

const printButton = document.querySelector('[data-print-cv]');
printButton?.addEventListener('click', () => {
  window.print();
});
