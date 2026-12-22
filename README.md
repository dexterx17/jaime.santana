# CV y portafolio web · Jaime Santana

Nueva versión funcional del CV profesional y portafolio de **Jaime Santana**, ingeniero en Sistemas Computacionales e Informáticos de Ambato, Ecuador. El proyecto es un sitio estático de dos páginas (portafolio interactivo y CV imprimible) con un PDF A4 generado desde la propia vista imprimible.

## Stack y versiones

| Componente | Versión | Uso |
|---|---:|---|
| Node.js | 22.23.4 (requisito `^20.19.0 \|\| >=22.12.0`) | Entorno de desarrollo y build |
| npm | 10.9.9 | Gestor de paquetes con `package-lock.json` |
| Vite | 8.4.5 | Servidor de desarrollo, build estático y preview |
| JavaScript (ES modules) | nativo del navegador | Interacciones sin framework de ejecución |
| HTML5 + CSS3 | estándar | Contenido semántico y estilos propios |
| Playwright | 1.66.1 | Pruebas E2E, PDF y capturas de evidencia |
| @axe-core/playwright | 4.14.1 | Auditoría automatizada de accesibilidad A/AA |

No hay backend, base de datos, servicios externos obligatorios ni secretos. El sitio no realiza peticiones a dominios de terceros en tiempo de ejecución: fuentes e imágenes están autoalojadas.

## Prerrequisitos

- Node.js `^20.19.0` o `>=22.12.0` y npm.
- Para `npm test` y `npm run evidence`: navegador Chrome/Chromium y Playwright. La configuración usa `/usr/bin/google-chrome` (ruta de este entorno); si tu ruta es distinta, edita `playwright.config.js`, `scripts/capture-evidence.mjs` y `scripts/generate-pdf.mjs`, o instala el navegador con `npx playwright install chromium` y elimina `executablePath`.
- Para `pdfinfo` / `pdftoppm` (solo evidencia y comprobación del PDF): paquete `poppler-utils`. El proyecto funciona sin ellos; `npm run evidence` registra la limitación si faltan.

## Instalación y comandos

```bash
npm ci                 # instalación reproducible desde package-lock.json
npm run dev            # servidor de desarrollo en http://127.0.0.1:5173/
npm run build          # compila el artefacto estático en dist/
npm run preview        # sirve dist/ en http://127.0.0.1:4173/
npm test               # 21 pruebas Playwright (compila y sirve dist/ automáticamente)
npm run test:pdf       # recompila y regenera public/assets/cv-jaime-santana.pdf
npm run evidence       # recompila y captura capturas, PDF, logs y métricas en evidence/
```

Notas:

- `npm test` define su propio `webServer` (`npm run build && npm run preview`). Si el puerto 4173 está ocupado, detén el proceso previo o cambia el puerto en `playwright.config.js`.
- `npm run test:pdf` sobrescribe `public/assets/cv-jaime-santana.pdf` y copia el PDF a `dist/assets/`. Ejecútalo después de editar `cv.html` o `src/styles/cv.css`.
- `npm run evidence` requiere que exista el PDF (o ejecutar antes `npm run test:pdf`).

## Rutas, puertos y despliegue

- **Desarrollo:** `http://127.0.0.1:5173/` (puerto 5173).
- **Preview del artefacto:** `http://127.0.0.1:4173/` (puerto 4173).
- **Artefacto estático:** carpeta `dist/` (≈2,1 MB). Puede servirse con cualquier servidor estático (Nginx, Apache, `python3 -m http.server`, CDN, etc.).
- **Ruta base:** `vite.config.js` usa `base: './'`. Todos los recursos, enlaces internos y el PDF se resuelven de forma relativa, por lo que `dist/` funciona tanto en la raíz `/` como montado en una subruta, por ejemplo `/e/<run-id>/`. La prueba `tests/deploy.spec.js` sirve el artefacto bajo `/e/demo-run/` y verifica recursos, ficha de proyecto, CV y PDF.
- Para desplegar en una subruta basta copiar el contenido de `dist/` en ese directorio; no se requiere recompilar. Si prefieres rutas absolutas, cambia `base: './'` por `base: '/e/<run-id>/'` y reconstruye.
- Páginas: `index.html` (portafolio) y `cv.html` (CV imprimible). Enlaces relativos: `./`, `./cv.html`, `./assets/cv-jaime-santana.pdf`.

## Estructura

```text
.
├── index.html                  Portada, perfil, trayectoria, capacidades, portafolio y contacto
├── cv.html                     Vista imprimible/PDF del CV
├── src/
│   ├── js/main.js              Menú móvil, enlace activo, filtros, búsqueda, ficha y copia de correo
│   ├── js/cv.js                Botón «Imprimir / Guardar PDF»
│   ├── styles/main.css         Sistema visual, responsive, movimiento reducido e impresión
│   ├── styles/cv.css           Estilos de pantalla y A4 del CV imprimible
│   └── assets/                 Fuentes woff2 autoalojadas + imágenes WebP optimizadas
├── public/
│   ├── favicon.svg
│   └── assets/cv-jaime-santana.pdf
├── scripts/
│   ├── generate-pdf.mjs        Genera el PDF A4 desde cv.html
│   └── capture-evidence.mjs    Capturas reales, PDF y métricas de laboratorio
├── tests/                      Pruebas Playwright + axe-core
├── docs/
│   ├── 01_PROMPT_MAESTRO_CV_AUTONOMO.md (insumo)
│   ├── 02_CV_BASE_COMUN.md (insumo)
│   ├── PLAN.md
│   └── INFORME_EJECUCION.md
├── evidence/                   Capturas, logs, PDF renderizado y métricas reales
├── benchmark-result.json       Manifiesto normalizado de la ejecución
├── playwright.config.js
├── vite.config.js
├── package.json / package-lock.json
└── README.md
```

## Contenido y criterios de integridad

- Fuente factual: `docs/02_CV_BASE_COMUN.md` (corte 10/12/2026). No se publican teléfono, edad, fecha de nacimiento, dirección exacta, contadores, testimonios, porcentajes de habilidad ni afirmaciones de disponibilidad laboral actual.
- Los **21 proyectos** se listan como catálogo; solo se asigna temática a los que el nombre o el contexto documentado permiten asociar (Turismo, Geoespacial, Bomberos). Las fichas indican explícitamente cuándo la información pública se limita a nombre e imagen.
- `Fireman v1`, `Fireman V2` y `Sistema de Gestión Bomberos` se conservan como proyectos independientes.
- El contacto es únicamente `mailto:sistemas@santana.ec` y un botón real de copiar correo; no hay formulario que simule envíos.
- Ambas páginas llevan `meta robots noindex, nofollow` por tratarse de una variante experimental.

## Recursos visuales y licencias

- **Fotografía de Jaime Santana y 21 miniaturas de proyectos:** descargadas del sitio público del titular `https://jaime.santana.ec/` (insumos autorizados según la base común), optimizadas a WebP. No son capturas generadas ni imágenes de terceros. Ver detalle en `docs/INFORME_EJECUCION.md`.
- **Líneas topográficas decorativas:** SVG originales creados para este proyecto; no representan datos geográficos reales.
- **Tipografías:** Fraunces, Manrope e IBM Plex Mono, distribuidas bajo SIL Open Font License 1.1; archivos woff2 autoalojados en `src/assets/fonts/`.

## Limitaciones conocidas

- La base común no documenta año, tecnologías, rol, cliente ni resultados por proyecto; las fichas no los inventan.
- No se incluyeron enlaces externos a sitios de proyectos ni redes sociales porque no forman parte de la base factual congelada.
- Las métricas de rendimiento de `evidence/capture-log.json` son mediciones de laboratorio en un servidor local con Chrome headless; no equivalen a datos de campo ni a una auditoría Lighthouse.
- Las pruebas axe-core cubren reglas automatizadas WCAG 2.0/2.1 A y AA; no sustituyen una auditoría manual integral.

Documentación ampliada: [`docs/INFORME_EJECUCION.md`](docs/INFORME_EJECUCION.md).
