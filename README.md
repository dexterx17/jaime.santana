# Jaime Santana — CV y portafolio (rediseño autónomo)

Nueva versión funcional del CV y portafolio web de **Jaime Santana**, ingeniero en Sistemas Computacionales e Informáticos de Ambato, Ecuador. Construida a partir de la base común congelada `docs/02_CV_BASE_COMUN.md` y de las capturas públicas del sitio original (https://jaime.santana.ec/), según el prompt maestro `docs/01_PROMPT_MAESTRO_CV_AUTONOMO.md`.

## Qué incluye

- **Hero** con posicionamiento, síntesis de valor y accesos a portafolio y correo.
- **Perfil** redactado en español natural desde la evidencia disponible.
- **Trayectoria** en línea de tiempo: Cámara de Turismo de Pastaza (2009), Gobierno Provincial de Tungurahua (2013–2017) y ESPE–CEDIA (2018–2019), más formación. Sin fechas posteriores a 2019 (no documentadas).
- **Competencias** agrupadas por capacidad (web, datos/back-end, geoespacial, colaboración), sin barras de porcentaje.
- **Portafolio filtrable**: los 21 proyectos de la base común con captura auténtica, buscador por nombre (insensible a acentos), filtro por tema y por año, y detalle en ventana modal accesible.
- **Contacto** funcional: `mailto:sistemas@santana.ec` y botón para copiar el correo. Sin formulario ficticio.
- **CV imprimible**: botón «Imprimir CV» con hoja CSS de impresión que conserva trayectoria, competencias, lista completa de proyectos y contacto.
- **Accesibilidad**: HTML semántico, enlace de salto, foco visible, navegación por teclado, textos alternativos y respeto de `prefers-reduced-motion`. Meta `robots: noindex` (variante experimental).

## Stack

HTML5 + CSS3 + JavaScript vainilla. Sin framework, sin build y sin dependencias externas: fuentes del sistema, funciona sin red. Las imágenes se optimizaron a JPEG (máx. 1200 px, ~1,7 MB en total).

## Ejecutar

Prerrequisito: Python 3 (solo para servir) o cualquier servidor estático.

```bash
# Desarrollo / QA local (desde la raíz del proyecto)
python3 -m http.server 8137 --bind 127.0.0.1
# Abrir: http://127.0.0.1:8137/
```

No hay instalación ni compilación. Alternativa sin servidor: abrir `index.html` directamente en el navegador (los recursos usan rutas relativas).

## Ruta base (montaje en /e/<run-id>/)

Todos los recursos y enlaces internos son relativos (`assets/...`, `#anclas`), por lo que el sitio funciona montado en cualquier subruta, p. ej. `/e/<run-id>/`, sin cambios. No hay rutas absolutas al dominio.

## QA realizado

Sonda automatizada con Chrome headless (CDP): 20/20 controles en verde —render de 21 tarjetas, imágenes cargadas, búsqueda, filtros por tema/año, limpieza, diálogo con Escape, copia de correo, Tab hasta el buscador, sin desbordamiento horizontal a 1440/390/320 px, impresión y cero errores de consola/red—. Ver `evidence/qa-run.log` y `evidence/qa-results.json`. Capturas en `evidence/` (`desktop-1440x900.png`, `mobile-390x844.png`, `desktop-full.png`, `cv-print.pdf`).

## Estructura

```
index.html            # Página única (hero, perfil, trayectoria, competencias, portafolio, contacto)
assets/css/style.css  # Diseño editorial + responsive + hoja de impresión
assets/js/main.js     # Datos del portafolio (separados) + filtros, diálogo, copia, impresión
assets/img/           # Foto del titular y capturas del portafolio (optimizadas)
docs/PLAN.md          # Plan y diagnóstico
docs/INFORME_EJECUCION.md
benchmark-result.json # Manifiesto normalizado de la ejecución
evidence/             # Capturas y logs de QA de la versión final
```

## Restricciones y procedencia

- Datos: únicamente la base común v1.0. No se inventaron cargos, años por proyecto, clientes, tecnologías ni métricas.
- Imágenes: capturas y fotografía publicadas en el CV original del titular, reutilizadas para este rediseño según el prompt maestro (§5). Se re-encodificaron a JPEG optimizado sin alterar su contenido.
- Los años del portafolio proceden de las categorías 2015–2022 publicadas en el sitio original; la base común no asigna año individual (se indica en la propia interfaz).
- Enlaces externos: solo cuando el dominio coincide de forma evidente con el proyecto y respondía al verificarse (2026-12-22). Cinco dominios caídos se documentan sin enlace.
