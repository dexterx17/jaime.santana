# Plan de ejecución — CV de Jaime Santana

## Diagnóstico breve
La base común (v1.0, corte 10-dic-2026) documenta trayectoria 2009–2019, formación, capacidades y un catálogo de 21 proyectos (2014–2022) sin año, tecnología ni resultado por proyecto. El diseño anterior usaba porcentajes de habilidad y contadores sin sustento: ambos se eliminan.

## Concepto UX
Editorial y sobrio: tinta verde-negra sobre blanco, un acento verde y un toque ocre puntual. Cabecera tipográfica en serif del sistema y cuerpo en sans del sistema, así el sitio funciona sin conexión y sin descargar fuentes. El héroe es asimétrico (texto + ficha de datos), no una plantilla centrada.

## Arquitectura
- `index.html` — documento único semántico, rutas relativas (montable en `/e/<run-id>/`).
- [data.js](../assets/data.js) — datos del portafolio separados de la presentación.
- [styles.css](../assets/styles.css) — diseño, responsivo (1440 / 390 / 320 px) e impresión.
- [app.js](../assets/app.js) — búsqueda, filtros, detalle de proyecto, navegación móvil e impresión.
- [server.js](../server.js) — servidor estático sin dependencias (Node ≥ 18).

## Orden de trabajo
1. Contenido fiel a la base → 2. Portafolio explorable → 3. Impresión y accesibilidad → 4. QA (arranque, filtros, teclado, enlaces) → 5. Informe, manifiesto y evidencias.

## Límites
Sin fotografía ni capturas locales disponibles: no se fabrica un retrato ni capturas falsas; cada proyecto usa un motivo gráfico abstracto original identificado como tal.
