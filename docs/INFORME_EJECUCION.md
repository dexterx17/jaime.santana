# Informe de ejecución · CV y portafolio de Jaime Santana

**Versión entregada:** 1.0.0  
**Fecha de ejecución:** 22 de diciembre de 2026 (UTC)  
**Insumos:** `docs/01_PROMPT_MAESTRO_CV_AUTONOMO.md` y `docs/02_CV_BASE_COMUN.md` (corte 10/12/2026)  
**Estado:** completo (`complete`) — todos los requisitos mínimos implementados y verificados localmente.

---

## 1. Resumen

Se construyó una nueva versión funcional del CV y portafolio de Jaime Santana con concepto propio, sin reutilizar el diseño ni las librerías del sitio anterior. El resultado es un sitio estático de dos páginas:

- **`index.html`**: portada, perfil, trayectoria y educación, capacidades agrupadas, catálogo interactivo de 21 proyectos y contacto.
- **`cv.html`** + **`assets/cv-jaime-santana.pdf`**: vista imprimible limpia y PDF A4 de una página generado desde la propia vista.

El artefacto compilado en `dist/` es portable a cualquier subruta (`/e/<run-id>/`) gracias a rutas relativas, y fue verificado sirviéndolo bajo `/e/demo-run/`.

---

## 2. Propuesta UX y dirección de arte

### Concepto: «atlas editorial / cuaderno de campo digital»

La identidad busca conectar dos dimensiones reales del perfil: la precisión del desarrollo de software y su vínculo con el territorio, el turismo y la naturaleza (formación previa en ecoturismo, SIG, red hidrometeorológica). En lugar de una plantilla genérica de CV, se propuso una pieza editorial:

- **Paleta cálida y sobria:** papel marfil (`#f4efe5`), papel profundo (`#eae3d4`), tinta bosque (`#14231c`), verde profundo (`#1d3a2f`), terracota (`#a63c18`) y ocre (`#d9aa54`).
- **Tipografía:** Fraunces (serif variable) para títulos y cifras editoriales; Manrope para lectura; IBM Plex Mono para etiquetas, períodos y metadatos. Todas autoalojadas en woff2 (SIL OFL 1.1).
- **Gráfica original:** trazos topográficos abstractos en SVG (no representan datos geográficos reales) como textura de fondo en hero, retrato y contacto.
- **Fotografía auténtica:** retrato del titular en un marco tipo arco, con pie explícito «Fotografía del CV original · Ambato, Ecuador».
- **Jerarquía:** secciones numeradas `01 Perfil`, `02 Trayectoria`, `03 Capacidades`, `04 Proyectos`, `05 Contacto`, con columna lateral de título y cuerpo de lectura amplio en escritorio; una sola columna en móvil.

### Arquitectura de información

1. **Hero:** nombre, posicionamiento («Software con contexto para problemas reales»), síntesis de valor, acciones (explorar proyectos, contacto, descargar CV PDF) y tres datos de contexto.
2. **Pilares:** sistemas web a medida, información geoespacial, turismo y experiencias.
3. **Perfil:** narrativa en español natural sobre formación, trayectoria, enfoque; tarjeta «Trayectoria en breve», «Cómo trabajo» y seis ámbitos de especialidad.
4. **Trayectoria:** línea de tiempo con los tres roles documentados y sus responsabilidades; tarjetas de educación (incluida la etapa de ecoturismo sin fechas verificadas y sin título concluido).
5. **Capacidades:** cuatro grupos por capacidad (desarrollo web y software, datos y persistencia, información geoespacial, colaboración y dominio), sin porcentajes ni barras de nivel.
6. **Proyectos:** catálogo completo de 21 proyectos con imágenes auténticas; buscador insensible a acentos; filtros temáticos (Turismo 3, Geoespacial 2, Bomberos 3); contador accesible; estado vacío; ficha modal con navegación anterior/siguiente y teclado.
7. **Contacto:** correo profesional visible, `mailto:` real, botón de copiar al portapapeles con confirmación y nota explícita de que no hay formulario que simule envíos.
8. **CV imprimible:** vista dedicada con barra de acciones (volver, descargar PDF, imprimir), estilos A4 y PDF de una página.

### Decisiones de contenido y transparencia

- Los proyectos sin información pública adicional muestran la etiqueta «Proyecto de catálogo» y una nota de alcance: solo nombre e imagen.
- Los proyectos con contexto documentado (Turismo, Geoespacial, Bomberos) indican exactamente de dónde proviene ese contexto y qué no se afirma.
- Se añadió una nota de fuente en Trayectoria y en el pie del CV.
- La agrupación temática es orientativa y se explica en la interfaz; no fusiona proyectos ni asigna fechas, tecnologías, clientes ni resultados.

---

## 3. Decisiones técnicas

| Decisión | Motivo |
|---|---|
| **Vite 8.4.5 con HTML semántico pre-renderizado** | El contenido y los 21 proyectos existen en el HTML inicial (sin depender de JS para SEO/lectura); JS solo añade interacción. Build rápido y reproducible. |
| **JavaScript vanilla (ES modules)** | No se justifica un framework para menú móvil, filtros, diálogo nativo y portapapeles; menor peso y superficie de mantenimiento. |
| **CSS propio con variables** | Control total de la identidad visual; sin Bootstrap ni librerías de iconos; SVG inline para los pocos iconos. |
| **`base: './'` en Vite** | Permite montar `dist/` en `/` o en `/e/<run-id>/` sin recompilar; comprobado con un servidor de prueba bajo `/e/demo-run/`. |
| **Fuentes autoalojadas + preload** | Cero peticiones a Google Fonts en ejecución; `rel="preload"` de Fraunces y Manrope reduce el intercambio de fuente y dejó CLS en 0 en la medición local. |
| **Imágenes WebP optimizadas** | Retrato 640 px (36 KB) y miniaturas de 640 px de ancho (4–36 KB c/u); versiones completas de hasta 1280 px solo se cargan al abrir una ficha. Se eliminó `loading="lazy"` para que las capturas de página completa y la impresión no muestren huecos. |
| **`<dialog>` nativo** | Foco atrapado por el navegador, cierre con Escape, fondo modal y retorno de foco al botón que abrió la ficha. |
| **PDF generado con Playwright/Chrome** | El PDF se produce desde `cv.html` con `@media print`, garantizando consistencia con la vista web; `npm run test:pdf` lo regenera. |
| **Sin servicio externo ni backend** | No hay formulario falso ni secretos; el canal de contacto es `mailto:` y copia al portapapeles. |
| **Meta `robots noindex, nofollow`** | Evita indexar la variante experimental, según el enunciado. |

### Estructura de código

- `index.html` y `cv.html`: contenido semántico completo.
- `src/styles/main.css` y `src/styles/cv.css`: presentación, responsive, `prefers-reduced-motion` e impresión.
- `src/js/main.js`: navegación móvil, enlace activo por `IntersectionObserver`, filtros/búsqueda, ficha de proyecto y copia de correo.
- `src/js/cv.js`: dispara `window.print()`.
- `scripts/generate-pdf.mjs`, `scripts/capture-evidence.mjs`: reproducibilidad de PDF y evidencias.
- `tests/`: 21 pruebas Playwright + axe-core.

---

## 4. Fidelidad de datos, omisiones y discrepancias

### Fuente y contraste con el sitio original

Se usó `02_CV_BASE_COMUN.md` como fuente factual congelada. El sitio original `https://jaime.santana.ec/` se consultó solo para obtener la fotografía y las miniaturas autorizadas del titular. Discrepancias y decisiones:

| Punto | Sitio original | Decisión aplicada |
|---|---|---|
| Teléfono, edad, fecha de nacimiento, dirección exacta | Publicados en el sitio anterior | **Omitidos** por privacidad y por la base común. |
| Disponibilidad / «Freelance: Available» | Declarada en el sitio anterior | **No afirmada**; se indica que no se declara disponibilidad actual. |
| Contadores de clientes/proyectos/horas, testimonios | Presentes en el sitio anterior | **Omitidos** por falta de respaldo en la base común. |
| Porcentajes de habilidades | Presentes en el sitio anterior | **Eliminados**; capacidades agrupadas y con nota de que no acreditan nivel ni certificación. |
| Año/categoría por proyecto (2014–2022) | Filtros por año en el sitio anterior | **No asignados** a proyectos; solo agrupación temática evidente y documentada. |
| Proyecto «Guaytambos Tours» (imagen del sitio) | Visible en el portafolio anterior | **No listado**: no forma parte de los 21 proyectos de la base común. |
| Imagen `tungurahua.jpg` | Ruta con error tipográfico `/22017/` (404) | Se descargó desde la ruta correcta `/2017/tungurahua.jpg` del mismo dominio para el proyecto DIDE de Turismo para Tungurahua. |
| «Fireman v1», «Fireman V2», «Sistema de Gestión Bomberos» | Enlazados a sitios de bomberos | **Listados como tres proyectos independientes**; no se fusionan. |
| Estudios de ecoturismo | Mencionados sin fechas ni título | Se muestran como estudios de dos años, sin fechas verificadas y **sin presentarlos como título concluido**. |
| Sitio de referencia | `jaime.santana.ec` | No se enlaza desde la nueva versión para evitar navegación circular. |
| Redes sociales del sitio original | GitHub, GitLab, Bitbucket, LinkedIn, Facebook | **Omitidas** porque no están en la base common; solo se usa el correo profesional publicado. |

### Datos pendientes / no documentados (no inventados)

- Cargos, proyectos o formación posteriores a 2019; situación contractual actual.
- Fechas de los estudios de ecoturismo en la Universidad Ecológica Amazónica.
- Año, tecnologías, rol, cliente, funciones y resultados de cada uno de los 21 proyectos del catálogo.
- Descripciones funcionales de la mayoría de proyectos (solo se infiere temática evidente por nombre o contexto documentado).
- Enlaces externos verificados de proyectos, repositorios o perfiles sociales.
- Testimonios, certificaciones y métricas cuantitativas de impacto.

---

## 5. Atribución de recursos y licencias

| Recurso | Origen | Autorización / licencia | Transformación |
|---|---|---|---|
| Retrato de Jaime Santana (`jaime-santana.webp`, `-320.webp`) | `https://jaime.santana.ec/assets/img/jaime.jpg` | Insumo visual del titular autorizado explícitamente por la base común para este rediseño | Recorte/redimensión y conversión a WebP (36 KB / 8 KB). No se generó ni alteró la identidad de la persona. |
| 21 miniaturas de proyectos (`src/assets/img/projects/*.webp`) | `https://jaime.santana.ec/assets/img/portfolio/...` | Insumos visuales del CV del titular autorizados por la base común | Conversión a WebP, versión tarjeta 640 px y versión ficha hasta 1280 px. Sin retoque de contenido. |
| Líneas topográficas decorativas | Creación original en SVG inline | Original del proyecto | — |
| Favicon `JS` | Creación original en SVG | Original del proyecto | — |
| Fuentes Fraunces, Manrope, IBM Plex Mono | Google Fonts (woff2 subset latin) | SIL Open Font License 1.1 | Autoalojadas en `src/assets/fonts/`; subset latin. |

No se utilizaron imágenes de terceros, capturas ficticias, retratos generados por IA ni gráficos que simulen resultados.

---

## 6. Requisitos implementados

| Requisito | Estado | Evidencia / ubicación |
|---|---|---|
| Presentación / hero | **Pass** | `index.html` sección `.hero`; nombre, posicionamiento, síntesis, acciones y retrato. |
| Perfil | **Pass** | `#perfil`: tres párrafos, trayectoria breve, enfoque y seis especialidades. |
| Trayectoria y educación | **Pass** | `#trayectoria`: 3 experiencias con períodos y responsabilidades; 3 formaciones, incluida la no concluida. |
| Competencias | **Pass** | `#capacidades`: 4 grupos, 27 herramientas/competencias listadas, sin porcentajes; nota de alcance. |
| Portafolio con exploración | **Pass** | `#proyectos`: 21 tarjetas reales, búsqueda, 4 filtros, contador, estado vacío y ficha modal con imagen, contexto y navegación. |
| Contacto real | **Pass** | `#contacto`: `mailto:sistemas@santana.ec`, copia al portapapeles verificada, sin formulario simulado. |
| CV imprimible | **Pass** | `cv.html` + `assets/cv-jaime-santana.pdf`: 1 página A4, trayectoria, educación, capacidades, 21 proyectos y contacto. |
| SEO básico y accesibilidad | **Pass** | Título/descripción/OG/JSON-LD, `lang="es"`, un `h1`, jerarquía, `noindex`, alt en imágenes, foco visible, teclado, axe-core 0 violaciones A/AA, movimiento reducido. |
| Ejecutabilidad y portabilidad | **Pass** | `npm run build`, `npm run preview`, sin errores de consola/red, rutas relativas, prueba bajo `/e/demo-run/`. |

---

## 7. Pruebas y resultados reales

**Entorno de prueba:** Node 22.23.4, npm 10.9.9, Vite 8.4.5, Playwright 1.66.1, `@axe-core/playwright` 4.14.1, Chrome 141 headless (`/usr/bin/google-chrome`) en Linux. Pruebas ejecutadas sobre `dist/` recién compilado.

### Suite Playwright (`npm test`) — 21/21 aprobadas

Resultado: **21 passed (21.8 s)**, 0 fallidas, 0 omitidas. Evidencia: `evidence/tests.log`, `evidence/test-results.json`.

- **Accesibilidad axe-core (4):** 0 violaciones WCAG 2.0/2.1 A/AA en portada, diálogo de ficha abierto, menú móvil abierto y `cv.html`.
- **Subruta (2):** ausencia de URLs absolutas raíz en HTML compilado; funcionamiento completo bajo `/e/demo-run/` (imágenes, ficha, CV, PDF).
- **Portada (3):** carga sin errores de consola/red; metadatos; 21 tarjetas en orden esperado; todas las imágenes cargadas con `alt`; anclas internas válidas; navegación y `aria-current`; menú móvil con teclado/Escape.
- **Portafolio (3):** filtros Turismo (3), Geoespacial (2), Bomberos (3), Todos (21); búsqueda «pillaro» encuentra «Píllaro Ciudad Leyenda»; «pet» encuentra PETGIS; estado vacío y limpieza; combinación filtro+búsqueda; diálogo con imagen real, navegación cíclica, flechas, Escape y retorno de foco; `mailto:` y copia real al portapapeles (`sistemas@santana.ec`).
- **Responsive (5):** sin desbordamiento horizontal ni elementos visibles fuera de viewport a 1440, 1024, 768, 390 y 320 px, en portada y CV.
- **Teclado y movimiento (2):** skip link funcional, foco visible ≥ 2 px; con `prefers-reduced-motion: reduce` las transiciones duran < 0.001 s y el scroll es automático.
- **Impresión y PDF (2):** barra oculta y contenido esencial visible en impresión; PDF servido con `%PDF-`, tamaño > 100 KB; botón de impresión invoca `window.print()`; portada imprimible conserva nombre, trayectoria, contacto y 21 proyectos.

### PDF generado (`npm run test:pdf`)

- `public/assets/cv-jaime-santana.pdf`: **1 página**, A4 (594.96 × 841.92 pts), **309 087 bytes** (≈302 KB).
- Verificado con `pdfinfo` y renderizado con `pdftoppm` (`evidence/cv-pdf-pagina.png`). Incluye perfil, 3 experiencias, 3 formaciones, capacidades agrupadas, 21 proyectos, contacto y notas de fuente.
- `pdfinfo` reporta `Tagged: no` (etiquetado PDF/UA no implementado por el motor de impresión de Chrome); es una limitación documentada, no un fallo de la vista HTML.

### Métricas de laboratorio (captura local, Chrome headless)

Medidas con Performance Observer (LCP/CLS) y Navigation Timing en una carga local sin latencia de red simulada (`evidence/capture-log.json`). **No son datos de usuarios reales ni una auditoría Lighthouse.**

| Página / viewport | Transferencia | Recursos | FCP | LCP | CLS |
|---|---:|---:|---:|---:|---:|
| Portada 1440×900 | 647 597 B (≈632 KB) | 30 | 104 ms | 104 ms | 0 |
| Portada móvil 390×844 | 647 597 B (≈632 KB) | 30 | 64 ms | 64 ms | 0 |
| CV imprimible 1440×900 | 126 995 B (≈124 KB) | 7 | 44 ms | 44 ms | 0 |

- El mayor peso corresponde a 4 fuentes woff2 (≈123 KB) y 21 miniaturas WebP (≈420 KB). Las imágenes completas de ficha no se descargan hasta abrir una ficha.
- `width`/`height` en imágenes y preload de fuentes eliminaron el desplazamiento acumulado medido (CLS 0).

### Evidencias visuales (`evidence/`)

- `desktop-1440x900.png` — hero en escritorio.
- `desktop-full.png` — página completa de escritorio con todas las imágenes cargadas.
- `mobile-390x844.png` — hero en móvil.
- `mobile-full.png` — página completa móvil.
- `mobile-320x640.png` — ancho mínimo 320 px.
- `mobile-menu.png` — menú móvil abierto.
- `portfolio-filtro-turismo.png` — estado de filtro temático.
- `proyecto-dialogo.png` — ficha modal abierta.
- `cv-imprimible.png`, `cv-impresion.png`, `cv-pdf-pagina.png`, `cv-jaime-santana.pdf` — CV y evidencia de impresión/PDF.
- `build.log`, `tests.log`, `test-results.json`, `capture-log.json` — logs y métricas reales.

### Problemas encontrados y corregidos durante la autoinspección

1. **Contenido oculto en capturas de página completa por animación de aparición:** se eliminó el estado inicial `opacity: 0` para que todo el contenido sea visible sin depender del scroll.
2. **Miniaturas vacías en captura full-page por `loading="lazy"`:** se retiró lazy loading de las 21 miniaturas (peso asumible) para evitar huecos en capturas e impresión.
3. **Contraste insuficiente de terracota sobre fondo papel profundo (4.28:1):** se oscureció el acento a `#a63c18` (≥ 5.0:1) y axe-core pasó a 0 violaciones.
4. **Nombre accesible de marca no coincidente con texto visible (`label-content-name-mismatch`):** se eliminó el `aria-label` redundante del enlace de marca.
5. **`<img src="">` en el diálogo** provocaba una comprobación de imagen sin origen: se eliminó el atributo vacío inicial.
6. **CLS inicial 0.0997 por intercambio de fuentes:** se añadieron `rel="preload"` para Fraunces y Manrope; CLS bajó a 0.
7. **PDF inicial de 2 páginas con página 2 casi vacía:** se compactó la impresión A4 y la lista de proyectos a 3 columnas; resultado final: 1 página completa y legible.
8. **Prueba de subruta y de diálogo:** se corrigieron expectativas de prueba (índice cíclico de flechas) y el filtrado previo a la captura de evidencia.

---

## 8. Limitaciones conocidas

- La base común no contiene información detallada por proyecto; las fichas muestran explícitamente el alcance disponible en lugar de inventar datos.
- No se dispone de enlaces externos por proyecto ni perfiles sociales dentro de la base; no se incluyeron.
- El PDF no es etiquetado PDF/UA (generado por Chrome); la versión HTML sí se auditó con axe-core y teclado. No se declara conformidad WCAG integral sin auditoría manual adicional.
- Las pruebas se realizaron con Chrome headless en Linux; no se probó en Safari, Firefox ni dispositivos móviles físicos.
- No se ejecutó Lighthouse ni una medición de red con throttling; las cifras de rendimiento son de laboratorio local y se presentan como tales.
- El botón «Copiar correo» depende de la API de portapapeles (contexto seguro) y usa un fallback con `execCommand`; en entornos que bloqueen ambos se informa el correo para copia manual.
- Los textos legales o de privacidad no aplican: no hay formularios, analítica ni cookies.

---

## 9. Acciones humanas externas

- **Intervenciones humanas durante la ejecución:** 0. El trabajo se realizó de forma autónoma a partir del prompt y la base común.
- **Publicaciones o cambios externos:** ninguno. No se modificó `https://jaime.santana.ec/`, no se enviaron correos ni mensajes, no se desplegó en dominios de producción y no se usaron credenciales ni secretos.
- **Acción pendiente para el operador:** configurar el identificador de ejecución (`run_id`) y las métricas de proveedor (tokens/costo) en `benchmark-result.json` si dispone de ellas; desplegar `dist/` en la ruta deseada (`/e/<run-id>/` o raíz) cuando corresponda.

## 10. Reproducción rápida

```bash
npm ci
npm run build
npm run preview        # http://127.0.0.1:4173/
npm test               # 21 pruebas
npm run test:pdf       # regenera el PDF A4
npm run evidence       # recaptura evidencias y métricas
```
