# Informe de ejecución — `cv-benchmark-20261211-003`

> **Estado: parcial (no completado).** La ejecución se interrumpió repetidamente por la
> intermitencia del proveedor NVIDIA. Ver `NOTA_EXPERIMENTO_INCOMPLETO.md` en la raíz del
> experimento. Este informe se completó de forma mínima al archivar la variante.

## 1. Propuesta UX y concepto

**Concepto: "Cartografía profesional".** El perfil documentado de Jaime une tres capas
—turismo/territorio, información geoespacial y desarrollo de software—, así que el CV se
organiza como un mapa de trayectoria:

- **Identidad:** relieve topográfico SVG original en el hero, coordenadas de Ambato
  (`01°14′ S · 78°37′ O`), numeración de secciones como capas/coordenadas (`01`–`05`).
- **Tipografía editorial:** Fraunces (display serif), Inter (texto/UI), JetBrains Mono
  (etiquetas, periodos, coordenadas). Autohospedadas (subset latin, 142 KB).
- **Paleta sobria de papel/terreno:** papel `#f4f1ea`, tinta `#1f2a24`, ocre `#b05a1f` /
  `#8c4715`, verde `#2e6b4e`; contrastes verificados AA/AAA (13.2:1 texto principal,
  6.4:1 secundario, 6.2:1 enlaces, 5.7:1 foco).
- **Arquitectura de información (página única, anclas):**
  1. Hero con posicionamiento, síntesis de valor, CTAs y retrato.
  2. Perfil + especialidades (5 servicios de la base).
  3. Trayectoria en dos líneas (experiencia / formación) con nota de alcance hasta 2019.
  4. Capacidades agrupadas por 5 capas, sin porcentajes.
  5. Portafolio: catálogo de 21 proyectos con búsqueda, 7 filtros y diálogo de detalle.
  6. Contacto: correo `mailto` + copiar dirección; sin formulario falso.
- **Narrativa de evolución:** de turismo (bachillerato técnico, ecoturismo) a ingeniería
  en sistemas, GeoPortal provincial, plataformas turísticas y gamificación.
- **Movimiento moderado:** aparición por IntersectionObserver, hover de tarjetas; todo
  desactivado con `prefers-reduced-motion`.

## 2. Decisiones técnicas

- **Estático puro sin dependencias ni build:** máxima portabilidad, rendimiento y
  reproducibilidad; HTML semántico con todo el contenido visible sin JS (mejora
  progresiva). JS solo añade menú móvil, filtros/búsqueda, diálogo y copiar correo.
- **Datos en el HTML:** cada tarjeta de proyecto es HTML estático (SEO/print/JS-off) con
  atributos `data-*` para filtrado y detalle. Se descartó duplicar datos en un `data.js`.
- **Compatibilidad con subruta `/e/<run-id>/`:** todas las rutas son relativas; verificado
  sirviendo bajo `/e/cv-benchmark-20261211-003/`.
- **Imágenes:** retrato y 21 miniaturas descargados del sitio original y optimizados a
  WebP (900 px de ancho, q78; total ~679 KB); `loading="lazy"` y dimensiones explícitas.
- **Impresión:** `@media print` propio que reorganiza a un CV limpio A4 (oculta nav,
  controles y miniaturas; portafolio en dos columnas; evita cortes por ítem).
- **Sin backend ni servicios externos:** no hay peticiones a terceros, analítica ni
  secretos.

## 3. Integridad de datos: omisiones y discrepancias con el sitio original

Se aplicó `docs/02_CV_BASE_COMUN.md` como fuente congelada. Omitidos respecto del sitio
original (por exclusión de la base o falta de soporte):

- Teléfono, fecha de nacimiento/edad, dirección exacta (calle), estado "Freelance
  Available", contadores (200 clientes, 120 proyectos, 12.463 horas, 15 personas),
  porcentajes de habilidades, testimonios, enlaces sociales (Facebook, LinkedIn, GitHub,
  GitLab, Bitbucket), mapa embebido y formulario PHP.
- Años por proyecto (2014–2022), tecnologías por proyecto, URLs externas de proyectos,
  roles y resultados por proyecto.
- Proyecto **"Guaytambos"** aparece en el sitio original pero **no** en la base común:
  excluido del catálogo.
- La base menciona 21 proyectos; todos están presentes con sus nombres exactos.
- Contexto por proyecto limitado a lo documentado: 4 proyectos vinculados a trayectoria
  (Red Hidrometeorológica, Sistema Web Turístico Morona Santiago, App Morona Santiago,
  Proyecto DIDE de Turismo para Tungurahua) y dominio señalado por el nombre para PETGIS,
  Fireman v1/V2, Sistema de Gestión Bomberos y El Informativo; el resto se declara como
  catálogo sin detalle.
- No se documentan cargos posteriores a 2019 y la UI lo advierte sin asumir nada.

## 4. Atribución de recursos

- **Retrato** (`assets/img/jaime.webp`, recortado 26 px para quitar el borde incrustado) y
  **21 miniaturas** (`assets/img/projects/*.webp`): imágenes públicas del CV del titular
  en https://jaime.santana.ec/assets/img/, reutilizadas como insumos visuales autorizados
  para este rediseño (base común, "Recursos visuales").
- **Relieve topográfico** (`assets/img/contours.svg`) y **favicon** (`assets/favicon.svg`):
  SVG originales generados para este proyecto.
- **Tipografías:** Fraunces, Inter y JetBrains Mono vía Google Fonts, autohospedadas como
  WOFF2 (subset latin); licencias SIL Open Font License.

## 5. Requisitos implementados

| Requisito | Estado | Evidencia |
|---|---|---|
| Hero (nombre, posicionamiento, síntesis, CTAs) | pass | `index.html` · `evidence/desktop-1440x900.png` |
| Perfil y especialidades | pass | `index.html` sección 01 |
| Trayectoria (experiencia y educación) | pass | `index.html` sección 02 |
| Capacidades agrupadas sin porcentajes | pass | `index.html` sección 03 |
| Portafolio (21 proyectos, búsqueda, filtros, detalle) | pass | `tests/browser-qa.mjs` · `evidence/desktop-dialogo.png` |
| Contacto (mailto + copiar, sin formulario) | pass | `index.html` sección 05 |
| CV imprimible | pass (emulación print) | `evidence/print-desktop.png` |
| SEO básico y accesibilidad | pass | `tests/checks.mjs` · `tests/browser-qa.mjs` |
| Ejecutable local y bajo subruta | pass | `evidence/baseroute-1440x900.png` |

## 6. Pruebas y resultados reales

- **`node tests/checks.mjs`:** 44 comprobaciones OK, 0 fallos (log en
  `evidence/static-checks.log`). Cubre SEO, landmarks, alt, aria, reduced-motion, print,
  21 nombres de la base, exclusiones de privacidad, recursos/anclas y manifiesto.
- **`node tests/browser-qa.mjs`:** 18/18 checks OK, 0 errores de consola, 0 recursos
  rotos (`evidence/qa-browser.log`, `evidence/qa-report.json`). Verifica: título, conteo
  21/21, filtro SIG (2/21), búsqueda "morona" (2/21), estado vacío, diálogo + Escape, Tab,
  impresión (miniaturas ocultas), menú móvil abre/cierra, ancla sin quedar tapada, sin
  desborde a 390 px y 320 px, reduced-motion, y carga bajo `/e/cv-benchmark-20261211-003/`.
- **Revisión visual manual** de: hero 1440×900, página completa, móvil 390×844, menú
  móvil, portafolio móvil, diálogo, impresión y 320 px.
- **Correcciones realizadas durante QA:** carga del script `main.js`, etiqueta SVG que se
  cortaba en el borde, borde incrustado del retrato, un `<ul>` por tarjeta que rompía la
  grilla del portafolio, `scroll-margin-top` para anclas, outline de foco en impresión.

## 7. Fallos y limitaciones

- **Interrupción por proveedor:** la sesión se cortó/reinició varias veces por
  intermitencia de NVIDIA; el experimento se archiva como **parcial** y la documentación
  de cierre es mínima.
- No se ejecutó auditoría Lighthouse ni axe-core; las métricas de rendimiento no se
  midieron (N/D).
- No hay PDF descargable; impresión verificada con emulación de medios del navegador.
- No se probó en Safari/Firefox reales (solo Chromium); el código usa APIs estándar con
  fallback para `dialog` y `clipboard`.
- El portafolio no tiene páginas de detalle ni URLs por proyecto (solo diálogo); no hay
  backend ni formulario.

## 8. Acciones humanas externas

- El operador solicitó archivar el experimento como parcial por la intermitencia del
  proveedor NVIDIA, moverlo a `e/cv-benchmark-20261211-003/` en su rama
  `experimentos/glm-5.3-flash` y dejar la nota correspondiente. No hubo otras
  intervenciones materiales en el código.
