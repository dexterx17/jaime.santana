# Informe de ejecución — CV autónomo de Jaime Santana

## Propuesta UX

**Concepto: «cartografía de una trayectoria».** La carrera se presenta como una ruta con hitos —Pastaza 2009 → Tungurahua 2013–2017 → ESPE–CEDIA 2018–2019→ portafolio 2015–2022— coherente con la especialidad geoespacial documentada, sin recurrir a un mapa decorativo. Dirección editorial sobria: verde profundo andino/amazónico, papel cálido, ámbar como único acento; titulares serif (Georgia) y texto sans del sistema; hero asimétrico con la fotografía real y marco desplazado; línea de ruta con puntos ámbar en trayectoria; catálogo con buscador, chips de tema y selector de año. Movimiento mínimo (revelado suave al desplazar) y desactivado con `prefers-reduced-motion`.

Diagnóstico del original (observado): plantilla genérica, barras de porcentaje sin sustento, testimonios excluidos por la base, portafolio sin nombres visibles en tarjeta ni búsqueda, `alt` vacío en capturas y enlaces externos ambiguos o caídos.

## Decisiones técnicas

- **HTML/CSS/JS vainilla, sin build ni dependencias.** Artefacto estático portable a cualquier subruta (`/e/<run-id>/`): todas las rutas son relativas. Fuentes del sistema: cero servicios externos obligatorios.
- Datos del portafolio **separados de la presentación** en `assets/js/main.js` (`PROJECTS`), con construcción segura del DOM (`textContent`, sin HTML generado desde entrada de usuario) y búsqueda insensible a acentos.
- Detalle de proyecto en `<dialog>` nativo (Esc, clic fuera, retorno de foco al invocador).
- Imágenes re-encodificadas a JPEG ≤1200 px con PIL (8,4 MB → 1,7 MB), mismas capturas publicadas.
- Servidor local de QA/entrega: `python3 -m http.server 8137 --bind 127.0.0.1`.

## Datos omitidos, corregidos o pendientes

| Ítem | Tratamiento |
|---|---|
| Testimonios, contadores, porcentajes, edad, dirección, teléfono | Excluidos (base común § exclusiones) |
| Ítem 2018 `guaytambos.png` (alt vacío, fuera de la base) | Excluido del catálogo |
| Enlace original RUSACCENTS → petgis.com; BEAVR → guaytambostours.com; EPMC → dominio de Fireman v1 | No reproducidos (ambigüedad de dominio); el proyecto se muestra sin enlace y se explica en su detalle |
| Dominios que ya no responden (verificado 2026-12-22): Haku Fit, Nova Network, El Informativo, PACAT, Píllaro Ciudad Leyenda | Enlace retirado; se conserva la captura y se indica en el texto. Respondieron 200: Fireman V2, RankTT, EXBI, Fireman v1, SOMEC, RIONET y santana.ec (Morona Santiago, tal como lo enlazaba el original) |
| `pingpong.santana.ec.png` bajo el nombre RankTT | Documentado en la tarjeta/diálogo: nombre de base común + procedencia de la captura |
| Años por proyecto | La base no los asigna; se muestran los de la categoría publicada en el sitio original (2015–2022; el filtro 2014 del original no tenía ítems en la base) y se declara en la interfaz y el diálogo |
| Temas por proyecto | Solo agrupación evidente por nombre (Turismo / Bomberos / Geoespacial y datos / Web y medios); Fireman v1, V2 y Sistema de Gestión Bomberos no se fusionan |
| Trayectoria posterior a 2019, disponibilidad contractual, LinkedIn/GitHub | No documentados en la base: se omiten sin asumir (Git aparece solo como herramienta de colaboración, como en la base) |
| Descripciones de proyecto | Redactadas sin atribuir cliente, rol, tecnología ni resultados; conectan con trayectoria solo donde la base lo sustenta (Red Hidrometeorológica, Morona Santiago, DIDE Tungurahua) y el diálogo lo declara |

## Recursos y atribución

Fotografía del titular (`assets/img/jaime.jpg`) y 21 capturas de portafolio tomadas del sitio público https://jaime.santana.ec/, reutilizadas para este rediseño conforme al prompt maestro (§5: «Puedes reutilizar la fotografía y capturas auténticas del CV del titular»). Re-encodificación técnica a JPEG optimizado, sin alteración del contenido. No se generó ninguna imagen de la persona ni capturas ficticias. Favicon: SVG inline con iniciales «JS».

## Requisitos implementados (prompt maestro §4)

1. Hero con nombre, posicionamiento, síntesis y CTA ✓ · 2. Perfil ✓ · 3. Trayectoria y educación con fechas publicadas ✓ · 4. Competencias por capacidad, sin porcentajes ✓ · 5. Portafolio con búsqueda, filtros y detalle; datos insuficientes declarados ✓ · 6. Contacto `mailto:` + copiar correo (sin formulario ficticio) ✓ · 7. Impresión: hoja CSS completa (PDF de 5 págs. A4 generado en QA) ✓ · 8. SEO básico + accesibilidad (semántica, foco visible, teclado, movimiento reducido, `noindex`) ✓ · 9. Sin enlaces internos rotos ni errores de consola (verificado) ✓

## Pruebas y resultados reales

Sonda CDP con Chrome 141 headless contra el servidor local — **20/20 controles PASS** (`evidence/qa-run.log`, `evidence/qa-results.json`):

- Render: 21 tarjetas; foto principal y 21 capturas cargadas (tras recorrido de scroll que dispara la carga diferida).
- Interacción: búsqueda «fireman»→2, «pillaro» sin acento→1, tema Turismo→4, tema+año sin resultados→estado vacío, limpiar→21.
- Diálogo: abre en el primer destacado (Fireman V2), cierra con Escape; foco vuelve al invocador.
- Copia de correo: en headless `clipboard.writeText` queda pendiente (sin permiso); el handler incluye **carrera con timeout de 1,5 s y respaldo** que muestra «Copia manual: sistemas@santana.ec» — verificado.
- Teclado: Tab alcanza el buscador desde el inicio.
- Responsive: sin desbordamiento horizontal a 1440, 390 y 320 px. Correcciones aplicadas tras inspección visual: `scroll-margin-top` (el encabezado fijo tapaba los títulos al saltar por ancla) y cabecera compacta en móvil.
- Impresión: emulación de medio print —ninguna tarjeta oculta por el filtro— y PDF A4 generado (`evidence/cv-print.pdf`, 5 páginas).
- Consola/red: cero errores; cero respuestas ≥400. Referencias locales: 24/24 existentes; anclas internas sin roturas.
- Capturas revisadas píxel a píxel: hero de escritorio/móvil, sección de portafolio y diálogo.

## Limitaciones y acciones humanas

- **No ejecutado:** Lighthouse ni lectores de pantalla; la validación de teclado fue por Tab programado vía CDP. Se recomienda revisión humana con lector de pantalla antes de publicar.
- Los enlaces externos son sitios de terceros: cinco dominios del original ya no responden (documentado arriba); el resto se verificó con HTTP 200 el 2026-12-22 y puede caducar sin que esta entrega lo controle.
- El botón de impresión depende del diálogo del navegador (no hay PDF descargable incluido como artefacto del sitio; el PDF de QA es evidencia).
- **Acciones humanas externas:** ninguna. Sin publicación, sin mensajería a personas reales, sin gasto. `run_id`, tokens y costo quedan `null`: los define el operador/proveedor.
- Duda abierta para el titular: confirmar nombres/enlaces de RUSACCENTS, PETGIS, BEAVR y EPMC, y si desea reponer los cinco dominios caídos o retirarlos también de su sitio original.
