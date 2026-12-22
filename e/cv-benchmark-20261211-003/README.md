# CV y portafolio de Jaime Santana — `cv-benchmark-20261211-003`

> **Estado: parcial (no completado).** Ejecución interrumpida por la intermitencia del
> proveedor NVIDIA. Ver [`NOTA_EXPERIMENTO_INCOMPLETO.md`](NOTA_EXPERIMENTO_INCOMPLETO.md).

Rediseño funcional del CV y portafolio web de Jaime Santana (Ambato, Ecuador), construido
con el insumo congelado `docs/02_CV_BASE_COMUN.md` (v1.0, corte 2026-12-10). Concepto:
**"Cartografía profesional"** — el CV como mapa de una trayectoria (relieve topográfico,
coordenadas, tipografía editorial).

## Stack y versiones

| Componente | Versión / detalle |
|---|---|
| HTML | HTML5 semántico, sin plantillas ni framework |
| CSS | CSS3 propio (custom properties, grid, `@media print`) |
| JavaScript | Vanilla, IIFE, sin dependencias (mejora progresiva) |
| Tipografías | WOFF2 self-hosted: Fraunces, Inter, JetBrains Mono (subset latin) |
| Imágenes | WebP optimizado (22 archivos, ~679 KB) |
| Node.js (tests) | v22.23.4 (solo para `tests/checks.mjs`, sin paquetes npm) |
| Playwright-core (QA) | 1.55.0 + Chromium (solo para `tests/browser-qa.mjs`, no requerido por el sitio) |
| Servidor local | Python 3.10 (`http.server`) o cualquier servidor estático |

Sin instalación de dependencias, sin build y sin servicios externos en runtime.

## Prerrequisitos

- Navegador moderno para ver el sitio.
- Para servir localmente: Python 3 (`python3 -m http.server`) o Node (`npx serve`).
- Para tests estáticos: Node.js 18+.
- Para QA en navegador (opcional): `playwright-core` y un Chromium instalado.

## Comandos

Ejecutar desde `e/cv-benchmark-20261211-003/`:

```bash
# Instalar dependencias del sitio: no aplica (sitio estático, cero dependencias)

# Desarrollo / servidor local (puerto 4173)
python3 -m http.server 4173
# alternativa Node: npx serve -l 4173 .

# Compilar: no aplica (no hay paso de build; el artefacto es index.html + assets/)

# Pruebas estáticas (SEO, a11y, integridad de datos, recursos, anclas)
node tests/checks.mjs

# QA en navegador (opcional; requiere playwright-core y Chromium)
npm i playwright-core
node tests/browser-qa.mjs
# si Chromium no está en la ruta por defecto: CHROME_BIN=/ruta/a/chrome node tests/browser-qa.mjs
```

- **Puerto:** `4173` (cualquiera sirve; el sitio no usa puertos internos).
- **Artefacto:** `index.html` + `assets/` en la raíz de esta carpeta.
- **Ruta base:** compatible con subrutas como `/e/cv-benchmark-20261211-003/` — todas las
  rutas son relativas (`assets/...`, `#anclas`). No requiere configuración.
- **Aviso:** al abrir con `file://` los módulos de fuente pueden variar según el
  navegador; se recomienda servir por HTTP.

## Estructura

```text
e/cv-benchmark-20261211-003/
├── index.html                 # Página única con todas las secciones
├── assets/
│   ├── css/fonts.css          # @font-face locales
│   ├── css/styles.css         # Sistema de diseño, responsive y @media print
│   ├── js/main.js             # Menú, filtros/búsqueda, diálogo, copiar correo
│   ├── fonts/                 # 3 WOFF2 (subset latin)
│   ├── img/                   # Retrato, relieve SVG, favicon
│   └── img/projects/          # 21 miniaturas WebP del catálogo
├── tests/checks.mjs           # Comprobaciones sin dependencias
├── tests/browser-qa.mjs       # QA con Playwright (opcional)
├── evidence/                  # Capturas, logs y qa-report.json
├── docs/PLAN.md               # Plan breve de ejecución
├── docs/INFORME_EJECUCION.md  # Informe de ejecución
├── NOTA_EXPERIMENTO_INCOMPLETO.md
└── benchmark-result.json      # Manifiesto (status: partial)
```

## Restricciones y decisiones de contenido

- Fuente factual única: `docs/02_CV_BASE_COMUN.md`. No se publican teléfono, edad,
  dirección exacta, redes sociales, contadores ni porcentajes de habilidades.
- Los 21 proyectos se muestran como catálogo; no se asignan año, tecnologías, cliente ni
  resultados no documentados. Se excluyó "Guaytambos" porque no está en la base común.
- Contacto: solo `sistemas@santana.ec` (mailto + copiar); sin formulario ni backend.
- Meta `robots: noindex, nofollow` (variante experimental).

## Recursos visuales

Retrato y miniaturas de proyecto provienen del CV público del titular
(https://jaime.santana.ec/, `assets/img/...`) y se reutilizan como insumos visuales
autorizados por tratarse del CV del usuario; se convirtieron a WebP. El relieve
topográfico y el favicon son SVG originales generados para este rediseño.
