# Plan de implementación — CV Jaime Santana (rediseño)

**Fecha:** 2026-12-22 · **Insumo:** `docs/02_CV_BASE_COMUN.md` v1.0

## 1. Diagnóstico breve

- El sitio original es una plantilla Bootstrap genérica (hero + secciones apiladas),
  con contadores sin sustento, porcentajes de habilidad arbitrarios y texto de
  plantilla. Fortaleza: contenido real abundante (trayectoria, 21 proyectos con
  capturas auténticas, foto del titular).
- Oportunidad: narrativa editorial que conecte formación → trayectoria →
  especialidades → proyectos, con portafolio explorable y CV imprimible.

## 2. Concepto UX: «Cuaderno de ingeniería»

- Estética editorial sobria: fondo papel cálido, tinta oscura, un acento
  (verde petróleo) + un segundo acento reservado (terracota) solo para marcas.
- Tipografía del sistema (sin descargas externas): serif para titulares,
  sans para cuerpo, monoespaciada para etiquetas/datos.
- Una sola página con navegación por anclas, línea de tiempo para trayectoria,
  tarjetas de proyecto con captura auténtica, búsqueda + filtro temático y
  diálogo de detalle. Movimiento moderado con `prefers-reduced-motion`.
- Móvil primero en intención: nav colapsable, objetivos ≥44px, sin desbordes.

## 3. Arquitectura de información

1. Hero (quién / qué aporta / CTAs) — 2. Perfil — 3. Trayectoria
   (experiencia + educación en línea de tiempo) — 4. Competencias (grupos por
   capacidad, sin niveles) — 5. Portafolio (buscador, filtros, 21 tarjetas,
   detalle) — 6. Servicios — 7. Contacto (mailto real + copiar correo) —
   8. Pie. Vista de impresión: CV limpio de una lectura con datos esenciales.

## 4. Stack y decisiones técnicas

- Sitio 100% estático, sin dependencias ni build: `index.html` +
  `assets/css/styles.css` + `assets/js/app.js` + `assets/img/*`.
- Cero red obligatoria: funciona con `python3 -m http.server`; rutas relativas
  (`./assets/...`) para montaje en subruta `/e/<run-id>/`.
- Imágenes auténticas descargadas del sitio del titular (foto + 21 capturas);
  sin años individuales por proyecto (la base común lo prohíbe); testimonios
  excluidos según la base; `meta robots: noindex`.
- Formulario de contacto honesto: compone `mailto:` en el cliente del
  visitante (no simula envío a servidor).

## 5. QA previsto

- Servidor local + Chrome headless: capturas 1440×900, 390×844, 320px,
  pantalla completa e impresión PDF; consola sin errores; navegación por
  teclado; filtros/búsqueda/diálogo; enlaces internos; `prefers-reduced-motion`.
