# Informe de ejecución — CV Jaime Santana (rediseño)

**Fecha:** 2026-12-22 · **Insumo:** `docs/02_CV_BASE_COMUN.md` v1.0
**Entrega:** `/var/www/html/jaime.santana` (`index.html` + `assets/`)

## 1. Propuesta UX

Concepto **«Cuaderno de ingeniería»**: CV editorial sobrio con fondo papel,
tinta oscura, acento verde petróleo y marcas terracota; serif para titulares,
sans para cuerpo y monoespaciada para datos. Una sola página con navegación
por anclas: hero con síntesis de valor y CTAs → perfil → trayectoria en dos
líneas de tiempo (experiencia + educación) → competencias por capacidad →
portafolio explorable (21 tarjetas) → servicios → contacto → pie.

Diferenciales: buscador insensible a tildes + filtros temáticos con conteos
calculados del DOM, diálogo de detalle con contexto honesto por proyecto,
formulario que compone `mailto:` sin simular envío, y vista de impresión que
convierte la página en un CV limpio con catálogo compacto.

## 2. Decisiones técnicas

- Sitio 100% estático, cero dependencias, cero red obligatoria: funciona en
  `file://`, en cualquier servidor estático y bajo subruta `/e/<run-id>/`
  (todas las rutas son relativas `./assets/...`).
- Datos de contexto de proyectos separados en `assets/js/app.js`; tarjetas
  en HTML estático para robustez sin JS (filtros/diálogo requieren JS).
- `<dialog>` nativo, `aria-pressed`/`aria-live`, skip-link, foco visible,
  `prefers-reduced-motion`, objetivos táctiles ≥44px.
- `meta robots: noindex, nofollow` + JSON-LD `Person` sin datos sensibles.

## 3. Datos omitidos, pendientes y dudas

- **Omitidos por la base:** edad/nacimiento/dirección/teléfono, contadores
  históricos, porcentajes de habilidad, testimonios, disponibilidad laboral.
- **Sin años por proyecto:** la base lo prohíbe aunque el sitio original
  agrupe por año; no se muestra ninguna fecha por proyecto.
- **PETGIS:** se clasifica en «Catálogo general» (no en geoespacial) porque
  su captura auténtica sugiere temática de mascotas y el nombre es ambiguo;
  no se sobreatribuye dominio GIS.
- **Fireman v1 / V2 / Sistema de Gestión Bomberos:** listados por separado;
  no se fusionan por falta de validación.
- **Imagen `2018/guaytambos.png`** del sitio original: no corresponde a
  ningún nombre del catálogo de 21 y no se usa.
- **Duda:** la base no documenta cargos posteriores a 2019 ni rol/tecnología
  por proyecto; se indica sobriamente en la UI.

## 4. Atribución de recursos

- Fotografía `assets/img/jaime.jpg` y 21 capturas `assets/img/portfolio/*`:
  descargadas del sitio público del titular (https://jaime.santana.ec/,
  acceso 2026-12-22, uso autorizado por el experimento para este rediseño).
  Se aplanó la estructura de carpetas por año para no implicar fechas.
- `assets/img/favicon.svg`: original de esta entrega (iniciales JS).
- Sin imágenes generadas, sin retratos sintéticos, sin capturas ficticias.

## 5. Requisitos implementados

hero, profile, experience_education, skills, portfolio (búsqueda + filtros +
detalle), contact (mailto real + copiar + formulario honesto), printable_cv
(CSS `@media print` + lista compacta), seo_accessibility (título, descripción,
semántica, alt, contraste ≥4.5:1 verificado, teclado, foco, movimiento
reducido, noindex), runnable (sin errores JS, sin enlaces internos rotos).

## 6. Pruebas y resultados reales

| Prueba | Método | Resultado |
| ------ | ------ | --------- |
| Suite DOM (28 checks: arranque, conteos, filtros, búsqueda con/sin tilde, filtros combinados, diálogo ×5 proyectos, mailto, copiar, anclas, noindex, cero externos) | `tests/qa-dom.js` (jsdom sobre `index.html` + `app.js` reales; ver `evidence/dom-tests.log`) | 28/28 PASS |
| Contraste WCAG parejas del CSS | cálculo luminancia | 6/6 PASS (4.59–16.21:1) |
| `node --check` de `app.js` | sintaxis | OK |
| Recursos referenciados existen | grep + test -f (24/24) | OK |
| Visual 1440×900, 390×844, 320px, menú móvil, diálogo, impresión | Firefox headless + variantes temporales | OK, revisadas por el agente |
| Página completa 1440px | captura alta | OK (tarjetas con capturas auténticas) |

**No realizado:** clics reales automatizados en navegador (geckodriver no
disponible y Chrome no arranca en este sandbox: `socket() Operation not
permitted`); navegación por teclado manual; PDF impreso real (se verificó la
emulación fiel de `@media print` en pantalla). Instrucciones de validación:
servir con `python3 -m http.server 8471`, recorrer con Tab, probar filtros y
diálogo, e imprimir a PDF desde el navegador.

## 7. Fallos y limitaciones

- Ningún fallo funcional abierto. Limitación conocida: las imágenes suman
  ~8 MB (capturas originales sin recomprimir para preservar autenticidad);
  se usa `loading="lazy"` salvo la foto del hero.
- Las capturas `desktop-full.png` y `print-evidence.png` usan variantes
  temporales (carga eager / reglas print en pantalla) porque Firefox CLI no
  desplaza ni imprime; el contenido y los estilos son los reales.

## 8. Acciones humanas externas

Ninguna. Ejecución autónoma de principio a fin.
