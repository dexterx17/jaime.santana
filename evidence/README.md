# Evidencias

Capturas reales del sitio servido localmente, tomadas con el Chromium headless ya instalado en el entorno (caché de Playwright, HeadlessChrome 159) a través de DevTools, en la misma sesión que el servidor (`node server.js`, puerto 5173). Sin imágenes simuladas.

## Capturas
- [desktop-1440x900.png](desktop-1440x900.png) — 1440×900, héroe y ficha.
- [mobile-390x844.png](mobile-390x844.png) — 390×844, héroe móvil y menú plegado.
- [mobile-320.png](mobile-320.png) — 320×700, ancho mínimo.
- [desktop-full.png](desktop-full.png) — página completa, 1425×6138.
- [print.png](print.png) — vista con medio de impresión emulado: solo el CV imprimible.
- [print.pdf](print.pdf) — PDF generado por el navegador desde la vista de impresión, 1 página.

## Logs
- [check.log](check.log) — `npm test`, 27 chequeos, todos PASS.
- [visual-check.log](visual-check.log) — resultado JSON de la sesión de navegador: 21 tarjetas, filtro «Turismo y territorio» → 7, búsqueda «morona» → 2, sin resultados → estado vacío visible, detalle que abre y cierra, menú móvil que se expande, cero errores de consola y cero excepciones, sin desbordamiento horizontal a 390 ni a 320 px, y vista de impresión con el héroe oculto (`display: none`) y el CV visible (`display: block`).

## Nota de entorno
El `google-chrome` del sistema no arrancó bajo el sandbox (falla de socket del proceso singleton) y el proxy responde 403 a localhost si no se excluye. La vía que funcionó sin instalar nada: el binario `chrome-headless-shell` de la caché de Playwright, con `--no-sandbox` y `NO_PROXY=127.0.0.1,localhost`, lanzado en la misma sesión que el servidor.
