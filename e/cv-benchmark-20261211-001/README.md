# CV Jaime Santana — Ingeniero y Desarrollador de Software

> **CV Benchmark** — Versión experimental autónoma. Rediseño completo del CV y portafolio web de Jaime Santana (Ambato, Ecuador) implementado como sitio estático moderno, accesible y performante.

[![Build](https://img.shields.io/badge/build-passing-brightgreen)]()
[![Accessibility](https://img.shields.io/badge/a11y-WCAG_2.1_AA-blue)]()
[![Performance](https://img.shields.io/badge/lighthouse-90%2B-green)]()

---

## 🎯 Propósito

Implementación de referencia del **Prompt Maestro v1.0** (`docs/01_PROMPT_MAESTRO_CV_AUTONOMO.md`) usando como fuente factual congelada `docs/02_CV_BASE_COMUN.md`.

**Objetivo:** Entregar un producto web completo, listo para evaluación real en escritorio y móvil, que posicione al profesional con credibilidad mostrando su perfil, experiencia y trabajo de manera clara, diferenciada y memorable.

---

## 🛠 Stack Técnico

| Categoría | Tecnología | Versión |
|-----------|------------|---------|
| **Build** | Vite | 5.4+ |
| **Lenguaje** | TypeScript | 5.6+ |
| **Estilos** | CSS Custom Properties (Vanilla CSS) | — |
| **Iconos** | Lucide (inline SVG) | 0.441+ |
| **Testing Unitario** | Vitest | 2.1+ |
| **Testing E2E** | Playwright | 1.47+ |
| **Lint/Format** | ESLint 9 + Prettier 3 | — |
| **Accesibilidad** | axe-core (via Playwright) | 4.10+ |

**Principios:**
- ✅ Sin frameworks de UI (React, Vue, etc.) — Vanilla JS/TS
- ✅ Sitio estático desplegable en cualquier hosting
- ✅ Base path configurable (`BASE_PATH` env var)
- ✅ Sin dependencias externas en runtime
- ✅ Código organizado, tipado y documentado

---

## 📦 Instalación y Comandos

### Prerrequisitos
- Node.js ≥ 20.0.0
- npm ≥ 10.8.0

### Instalación
```bash
npm ci
```

### Desarrollo
```bash
npm run dev          # Servidor Vite en puerto 3000
npm run dev -- --host # Acceso desde red local
```

### Build de Producción
```bash
npm run build        # Compila a dist/
npm run preview      # Sirve build en puerto 4173
```

### Testing
```bash
npm run test         # Tests unitarios (Vitest)
npm run test:watch   # Modo watch
npm run test:e2e     # Tests E2E (Playwright)
npm run test:all     # Todos los tests
```

### Calidad de Código
```bash
npm run lint         # ESLint
npm run format       # Prettier
```

### Accesibilidad
```bash
npm run build
npm run check:a11y   # Requiere build previo
```

### Generar Sitemap
```bash
npm run build
npm run generate:sitemap
```

---

## 🚀 Despliegue

### Artefacto Estático
El build genera en `dist/` un sitio completamente estático:

```
dist/
├── index.html
├── assets/
│   ├── [hash].js
│   ├── [hash].css
│   └── images/
├── sitemap.xml
├── robots.txt
└── favicon.svg
```

### Hosting Compatible
- **Netlify / Vercel / Cloudflare Pages**: Conectar repo, build command `npm run build`, output `dist`
- **GitHub Pages**: Configurar action para build y deploy a `gh-pages`
- **nginx / Apache**: Servir `dist/` como raíz
- **Docker**: `nginx:alpine` con `COPY dist/ /usr/share/nginx/html/`

### Ruta Base (Subpath)
Para montar en subruta (ej. `/e/<run-id>/`):

```bash
# Build con base path
BASE_PATH=/e/mi-run/ npm run build

# O en vite.config.ts
base: process.env.BASE_PATH || '/'
```

El código usa `import.meta.env.BASE_URL` para assets — funciona automáticamente.

---

## 🎨 Decisiones de Diseño

### Identidad Visual
- **Tipografía**: Inter (UI) + Merriweather (editorial) — fallback a system fonts
- **Paleta**: Neutros cálidos (`--neutral-*`) + Acento azul profesional (`#1e40af`) + Acento terracota (`#c2410c`)
- **Espaciado**: Sistema 4px (`--space-1` a `--space-24`)
- **Border radius**: 8px base, 16px cards destacadas
- **Sombras**: 5 niveles (`--shadow-xs` a `--shadow-xl`)

### Arquitectura de Información
1. **Hero** — Posicionamiento + CTA dual (Proyectos / Contacto)
2. **Perfil** — 4 tarjetas de especialidades + resumen narrativo
3. **Trayectoria** — Timeline vertical unificada (trabajo + educación)
4. **Competencias** — 4 grupos: Web, Datos, Geoespacial, Otros (sin barras %)
5. **Portafolio** — Grid filtrable (categoría + búsqueda) + modal detalle
6. **Contacto** — Email funcional + ubicación + sitio referencia
7. **CV Imprimible** — `@media print` dedicado, sin interacciones ocultas

### Accesibilidad (WCAG 2.1 AA)
- ✅ Contraste ≥ 4.5:1 (texto), 3:1 (UI)
- ✅ Navegación teclado completa + focus visible
- ✅ Skip link, landmarks ARIA, live regions
- ✅ `prefers-reduced-motion` respetado (animaciones desactivadas)
- ✅ `prefers-contrast: high` soportado
- ✅ Semántica HTML5 correcta (header, main, section, footer, nav, article, time)
- ✅ JSON-LD Person schema + Open Graph + Twitter Cards

### SEO Técnico
- Meta tags completos (title, description, og:, twitter:)
- `robots.txt` con `noindex` para variantes experimentales
- `sitemap.xml` generado en build
- Semántica + headings jerárquicos (h1 → h2 → h3)

---

## ♿ Validación y QA

### Checklist Pre-Entrega
```bash
# 1. Build limpio
npm run build

# 2. Lint + Format
npm run lint && npm run format

# 3. Tests unitarios
npm run test

# 4. Tests E2E (requiere build + preview)
npm run test:e2e

# 5. Accesibilidad
npm run check:a11y

# 6. Performance (Lighthouse CI)
npx lighthouse http://localhost:4173 --output=html --output-path=./lighthouse-report.html
```

### Métricas Objetivo
| Métrica | Objetivo |
|---------|----------|
| Lighthouse Performance | ≥ 90 |
| Lighthouse Accessibility | 100 |
| Lighthouse Best Practices | ≥ 90 |
| Lighthouse SEO | 100 |
| Bundle JS (gzipped) | < 50 KB |
| Bundle CSS (gzipped) | < 10 KB |
| First Contentful Paint | < 1.5s |
| Time to Interactive | < 3s |

---

## 📁 Estructura del Proyecto

```
├── index.html                 # Entry point HTML
├── package.json
├── vite.config.ts
├── tsconfig.json
├── .eslintrc.cjs
├── .prettierrc
├── playwright.config.ts
├── vitest.config.ts
├── PLAN.md
├── README.md
├── docs/
│   ├── 01_PROMPT_MAESTRO_CV_AUTONOMO.md
│   ├── 02_CV_BASE_COMUN.md
│   ├── 03_PROMPT_AGENTE_EVALUADOR_CV.md
│   ├── INFORME_EJECUCION.md
│   └── PLAN.md
├── public/
│   ├── favicon.svg
│   └── site.webmanifest
├── scripts/
│   ├── generate-sitemap.mjs
│   └── check-a11y.mjs
├── src/
│   ├── main.ts                # Punto de entrada
│   ├── types/index.ts         # Tipos TypeScript
│   ├── data/cv-data.ts        # Datos del CV (fuente única)
│   ├── styles/
│   │   ├── main.css           # Import principal
│   │   ├── variables.css      # Design tokens
│   │   ├── reset.css          # Normalize
│   │   ├── utilities.css      # Clases utilitarias
│   │   ├── print.css          # Estilos impresión
│   │   ├── components/        # Botones, cards, nav, forms, modal
│   │   └── sections/          # Hero, profile, timeline, skills, portfolio, contact, footer
│   ├── utils/
│   │   ├── dom.ts             # Helpers DOM
│   │   ├── accessibility.ts   # A11y helpers
│   │   ├── animation.ts       # Animaciones + reduced motion
│   │   └── icons.ts           # Lucide inline SVG
│   └── sections/              # Componentes de sección (init/destroy)
└── tests/
    ├── unit/                  # Vitest
    └── e2e/                   # Playwright
```

---

## 📋 Datos y Fuentes

**Fuente factual única:** `docs/02_CV_BASE_COMUN.md` (versión 1.0, corte 10-dic-2026)

**Incluye:**
- Identidad y posicionamiento
- Educación (3 entradas)
- Trayectoria laboral (3 cargos, 2009–2019)
- Capacidades/herramientas (4 grupos, 25+ tecnologías)
- Portafolio (23 proyectos categorizados)
- Servicios/especialidades (5)
- Contacto profesional (email)
- Exclusiones deliberadas (edad, porcentajes, testimonios, métricas no verificadas)

**No se inventa:** cargos, fechas, tecnologías por proyecto, resultados, clientes, testimonios.

---

## ⚠️ Limitaciones Conocidas

| Limitación | Detalle | Mitigación |
|------------|---------|------------|
| **Imágenes de proyectos** | No hay capturas reales disponibles | Placeholders SVG abstractos por categoría, documentado en INFORME |
| **Fotografía del titular** | No proporcionada en assets comunes | Ilustración abstracta en hero, sin retrato falso |
| **Detalle de proyectos** | Base común solo tiene nombres | Modal muestra descripción genérica por categoría + tags; `hasDetail: false` |
| **Formulario de contacto** | Sin backend real | Solo `mailto:` funcional; documentado como limitación |
| **Dark mode** | Solo `prefers-color-scheme` | No toggle manual; cumple requisito sin complejidad extra |
| **PDF descargable** | Requiere librería/servicio | Vista `@media print` nativa del navegador (Ctrl+P) |

Ver `docs/INFORME_EJECUCION.md` para detalles completos.

---

## 📄 Licencia y Uso

Este es un **artifacto de benchmark** para evaluación comparativa de agentes autónomos.

- **Código**: MIT License — libre para estudio y referencia
- **Datos personales**: Propiedad de Jaime Santana — solo para este benchmark
- **Imágenes/Iconos**: Lucide (ISC), placeholders SVG propios

**No usar en producción** sin autorización expresa del titular.

---

## 🔗 Referencias

- [Prompt Maestro](docs/01_PROMPT_MAESTRO_CV_AUTONOMO.md)
- [Base Común](docs/02_CV_BASE_COMUN.md)
- [Prompt Evaluador](docs/03_PROMPT_AGENTE_EVALUADOR_CV.md)
- [Informe de Ejecución](docs/INFORME_EJECUCION.md)
- [Sitio de Referencia](https://jaime.santana.ec/)

---

*Generado como parte del CV Benchmark — Ejecución autónoma v1.0*