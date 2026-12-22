# PLAN.md — Ejecución autónoma (CV Benchmark)

**Inicio:** 2026-12-14 (ver `/tmp/opencode/cv_start_time.txt`)

## Concepto UX
"Cartografía profesional": el CV como mapa de una trayectoria. Jaime documenta GIS web, turismo
y territorio → la identidad usa relieve topográfico (SVG de curvas de nivel), coordenadas de Ambato,
tipografía editorial serif (Fraunces) + sans (Inter) + mono (JetBrains Mono) para etiquetas.
Secciones = "coordenadas": 01 Perfil · 02 Trayectoria · 03 Capacidades · 04 Portafolio · 05 Contacto.

## Stack
Estático puro, sin dependencias ni build: HTML semántico + CSS + JS vanilla con datos separados
(`assets/js/data.js`). Fuentes self-hosted (WOFF2). Rutas 100% relativas → compatible con `/e/<run-id>/`.

## Tareas
1. [x] Leer insumos (`02_CV_BASE_COMUN.md` = fuente factual congelada) y sitio original (contexto + visuales autorizados).
2. [ ] Descargar y optimizar retrato + 21 miniaturas del catálogo (solo las del insumo; Guaytambos NO está en la base).
3. [ ] Self-host de fuentes (Fraunces, Inter, JetBrains Mono, subset latin).
4. [ ] Construir: hero, perfil, trayectoria (experiencia + educación), capacidades por grupos sin porcentajes,
       portafolio (búsqueda + filtros + detalle en `<dialog>`), contacto (mailto + copiar), CV imprimible,
       SEO básico + noindex, accesibilidad (teclado, foco, contraste, reduced-motion).
5. [ ] Tests automatizados sin dependencias (`node tests/checks.mjs`): enlaces, assets, alt, noindex,
       integridad de datos (21 nombres exactos, exclusiones: sin teléfono/edad/%/dirección).
6. [ ] QA en navegador real (Playwright/Chromium): consola, red, interacciones, capturas
       1440×900, 390×844, full page, impresión y 320 px → `evidence/`.
7. [ ] Verificar ruta base `/e/<run-id>/` con servidor en subruta.
8. [ ] `README.md`, `docs/INFORME_EJECUCION.md`, `benchmark-result.json`, commit.

## Integridad de datos (reglas duras)
- Solo `02_CV_BASE_COMUN.md` para afirmaciones. Sin teléfono, edad, dirección, redes sociales,
  contadores (200/120/12.463/15), porcentajes de skills, testimonios, años/tech por proyecto.
- Proyectos: nombres exactos del insumo; contexto solo si la trayectoria o el nombre lo señalan;
  lo no documentado se declara como tal.
