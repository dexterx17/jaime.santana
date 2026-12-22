# Plan de implementación — CV autónomo de Jaime Santana

**Base factual:** `02_CV_BASE_COMUN.md` (v1.0) · **Insumo visual:** sitio público jaime.santana.ec (autorizado por el prompt maestro §2 y §5)

## Diagnóstico del sitio original (observado, dic 2026)

- Plantilla Bootstrap genérica (tema de pago), hero con máquina de escribir, contadores y barras de porcentaje de habilidades sin sustento.
- Portafolio por años 2014–2022 con miniaturas, pero sin nombres visibles en la tarjeta (solo al pasar el cursor), sin búsqueda y con enlaces ambiguos (p. ej. RUSACCENTS → petgis.com; BEAVR → guaytambostours.com; EPMC → dominio de Fireman v1).
- Incluye testimonios e ítem 2018 sin texto alternativo («guaytambos.png») que la base común excluye deliberadamente.
- Sin vista imprimible cuidada; `alt=""` en capturas.

## Concepto UX elegido: «cartografía de una trayectoria»

Narrativa editorial de ruta: la carrera se lee como un recorrido con hitos (formación → Pastaza 2009 → Tungurahua 2013–2017 → ESPE–CEDIA 2018–2019 → portafolio 2015–2022). Verde profundo amazónico/andino + papel cálido + ámbar sobrio. Titulares serif (Georgia), texto sans del sistema. Sin gradientes decorativos ni tarjetas idénticas en rejilla 3×N estilo plantilla: hero asimétrico con foto real, línea de ruta en trayectoria, catálogo filtrable con buscador.

## Stack (decisión técnica)

- HTML5 + CSS3 + JavaScript vainilla. Sin framework ni build: artefacto estático desplegable en cualquier subruta (`/e/<run-id>/`) porque todos los recursos usan rutas relativas.
- Sin dependencias ni servicios externos obligatorios; fuentes del sistema (funciona sin red).
- Servidor local de desarrollo/QA: `python3 -m http.server` (documentado en README). Puerto 8137.

## Alcance (prompt maestro §4)

1. Hero con nombre, posicionamiento, síntesis y CTA a portafolio/contacto.
2. Perfil redactado desde la base común, sin inventar disponibilidad contractual.
3. Trayectoria: 3 cargos documentados + educación en línea de tiempo; sin fechas posteriores a 2019.
4. Competencias agrupadas por capacidad, sin barras de porcentaje.
5. Portafolio: 21 proyectos de la base común con captura auténtica, año según categoría del sitio original, tema evidente, búsqueda + filtro por tema + detalle en `<dialog>`. Enlaces externos solo cuando el dominio coincide de forma evidente con el proyecto.
6. Contacto: `mailto:sistemas@santana.ec` + botón copiar correo. Sin formulario ficticio.
7. CV imprimible: hoja `@media print` que muestra trayectoria, competencias, lista completa de proyectos y contacto sin depender de interacciones.
8. SEO/accesibilidad: título, descripción, Open Graph, `robots: noindex`, HTML semántico, foco visible, teclado, `prefers-reduced-motion`.
9. Sin enlaces internos rotos ni errores de consola (verificado en QA).

## Datos excluidos deliberadamente

Testimonios, contadores, porcentajes, ítem 2018 sin denominación en la base, enlaces ambiguos del original, fecha de nacimiento/edad/dirección/teléfono.

## QA planificado

Arranque limpio, navegación por anclas, búsqueda/filtros/diálogo, copia de correo, impresión (PDF del navegador), teclado, consola/red, capturas a 1440×900, 390×844 y 320 px, y medición Lighthouse si está disponible.
