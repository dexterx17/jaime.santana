# Plan de Implementación - CV Jaime Santana

## Stack Técnico
- **Vite** + Vanilla JS/TS para build rápido y moderno
- **HTML semántico** + **CSS Custom Properties** + **Vanilla JS** (sin frameworks pesados)
- **Vitest** para testing unitario
- **Playwright** para E2E/visual testing
- **ESLint + Prettier** para calidad de código

## Estructura del Proyecto
```
├── index.html                 # Entry point
├── package.json
├── vite.config.ts
├── tsconfig.json
├── .eslintrc.cjs
├── .prettierrc
├── src/
│   ├── main.ts               # Punto de entrada JS
│   ├── styles/
│   │   ├── main.css          # Estilos principales
│   │   ├── variables.css     # CSS Custom Properties
│   │   ├── components/       # Estilos por componente
│   │   ├── print.css         # Estilos de impresión
│   │   └── utilities.css     # Utilidades
│   ├── components/           # Componentes UI reutilizables
│   ├── data/
│   │   └── cv-data.ts        # Datos del CV (separados de presentación)
│   ├── utils/
│   │   ├── dom.ts            # Utilidades DOM
│   │   ├── accessibility.ts  # Helpers de accesibilidad
│   │   └── animation.ts      # Respeto prefers-reduced-motion
│   └── sections/             # Secciones de la página
│       ├── Hero.ts
│       ├── Profile.ts
│       ├── Experience.ts
│       ├── Skills.ts
│       ├── Portfolio.ts
│       ├── Contact.ts
│       └── PrintCV.ts
├── public/
│   ├── images/               # Imágenes optimizadas
│   └── favicon.ico
├── tests/
│   ├── unit/
│   └── e2e/
├── docs/
│   ├── INFORME_EJECUCION.md
│   └── PLAN.md
└── benchmark-result.json
```

## Fases de Implementación

### Fase 1: Setup y Configuración Base
- [ ] package.json con dependencias
- [ ] Vite config con base path configurable
- [ ] TypeScript config
- [ ] ESLint + Prettier config
- [ ] Estructura de carpetas

### Fase 2: Datos y Tipado
- [ ] Definir tipos TypeScript para el CV
- [ ] Crear cv-data.ts con datos de 02_CV_BASE_COMUN.md
- [ ] Separar datos de presentación

### Fase 3: Sistema de Diseño Base
- [ ] CSS Custom Properties (colores, tipografía, espaciado, breakpoints)
- [ ] Reset/Normalize moderno
- [ ] Tipografía fluida (clamp)
- [ ] Sistema de grid/flex utilitario
- [ ] Print stylesheet

### Fase 4: Componentes Base
- [ ] Button, Card, Link, Icon componentes
- [ ] Skip link para accesibilidad
- [ ] Focus visible styles
- [ ] Reduced motion support

### Fase 5: Secciones Principales
- [ ] Hero: nombre, posicionamiento, CTA
- [ ] Profile: resumen profesional
- [ ] Experience/Education: timeline semántica
- [ ] Skills: agrupadas por capacidades
- [ ] Portfolio: grid con filtros/búsqueda
- [ ] Contact: email funcional + enlaces

### Fase 6: Funcionalidades Avanzadas
- [ ] Filtros de portfolio (categorías, búsqueda)
- [ ] Vista detalle de proyecto (modal o página)
- [ ] Navegación suave + scroll spy
- [ ] Animaciones sutiles (intersection observer)

### Fase 7: QA y Validación
- [ ] Build y verificación
- [ ] Tests unitarios (utils, data)
- [ ] Tests E2E (navegación, filtros, impresión)
- [ ] Accesibilidad (axe-core)
- [ ] Performance (Lighthouse CI)
- [ ] Cross-browser testing

### Fase 8: Documentación y Entrega
- [ ] README.md completo
- [ ] INFORME_EJECUCION.md
- [ ] benchmark-result.json
- [ ] Evidencias (screenshots si posible)

## Decisiones de Diseño (Preliminares)

### Identidad Visual
- **Tipografía**: Inter (UI) + Merriweather (editorial) - fuentes del sistema como fallback
- **Paleta**: Neutros cálidos + acento azul profesional (#1e40af) + acento secundario terracota (#c2410c)
- **Espaciado**: Sistema basado en 4px (0.25rem)
- **Border radius**: 8px base, 16px para cards destacadas

### Arquitectura de Información
1. **Hero** - Posicionamiento inmediato + CTA dual (Proyectos / Contacto)
2. **Perfil** - Narrativa de valor (2-3 párrafos)
3. **Trayectoria** - Timeline vertical responsive (experiencia + educación)
4. **Competencias** - 4 grupos: Web, Datos, Geoespacial, Otros
5. **Portafolio** - Grid filtrable + modal detalle
6. **Contacto** - Email principal + GitHub/LinkedIn si documentados
7. **CV Imprimible** - Vista @media print dedicada

### Accesibilidad (WCAG 2.1 AA)
- Contraste ≥ 4.5:1 (texto), 3:1 (UI)
- Navegación por teclado completa
- ARIA labels donde necesario
- Reduced motion respetado
- Semántica HTML5 correcta
- Skip to main content

### SEO Técnico
- Meta tags completos
- JSON-LD Person schema
- Open Graph + Twitter Cards
- Sitemap.xml generado en build
- robots.txt con noindex para variantes experimentales

## Riesgos y Mitigación
| Riesgo | Mitigación |
|--------|------------|
| Imágenes no disponibles | Placeholders abstractos SVG generados, documentar en INFORME |
| Datos de portfolio limitados | Mostrar solo nombres como catálogo, agrupar por tema evidente |
| Sin backend para contacto | mailto: funcional + formspree/Netlify forms como opción futura |
| Base path variable | Vite base config + import.meta.env.BASE_URL en assets |