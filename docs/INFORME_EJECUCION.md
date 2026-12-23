# Informe de ejecución — CV de Jaime Santana

## Propuesta UX
Editorial y sobria, pensada para clientes y empleadores técnicos: quién es Jaime y qué aporta se lee en la primera pantalla, sin plantilla de dashboard. Héroe asimétrico con ficha lateral, serif del sistema para titulares y sans del sistema para el cuerpo, verde bosque como acento y ocre solo para datos puntuales. El sitio funciona sin conexión y sin descargar fuentes.

## Decisiones técnicas
- Sitio estático sin framework ni build: HTML, CSS y JavaScript estándar. Menos superficie de fallo y despliegue en cualquier subruta.
- [server.js](../server.js) sin dependencias (Node ≥ 18) como único runner declarado en `package.json`; rutas relativas en todo el documento para montar en `/e/<run-id>/`.
- Datos del portafolio separados en [assets/data.js](../assets/data.js): cambiar el catálogo no exige tocar la presentación.
- Detalle de proyecto con `<dialog>` nativo: foco y cierre con teclado vienen del navegador.
- Impresión con una vista CV dedicada siempre en el DOM y visible solo en `@media print`, para que trayectoria y datos esenciales no dependan de interacciones.

## Datos: qué se usó y qué se omitió
Fuente única: [02_CV_BASE_COMUN.md](02_CV_BASE_COMUN.md) v1.0.
- Omitidos por falta de sustento en la base: porcentajes de habilidad del sitio anterior, contadores de clientes/proyectos/horas, testimonios, edad, teléfono y dirección exacta.
- Sin cargos posteriores a 2019 documentados: la página lo dice así, sin asumir continuidad ni desempleo.
- Estudios de ecoturismo presentados como estudios, no como título concluido.
- Los 21 proyectos conservan su nombre de catálogo. No se les asignó año, tecnología, rol ni resultado: cada ficha lo declara. La agrupación (Turismo y territorio 7, Gestión y emergencias 6, Web/medios/comunidad 5, Producto y bienestar 3) es temática, por el dominio evidente del nombre, y la página lo advierte.
- Fireman v1, Fireman V2 y Sistema de Gestión Bomberos se listan por separado, como pide la base.
- Dudas pendientes para el titular: experiencia posterior a 2019, enlaces y capturas por proyecto, y fotografía. Nada de eso se completó con búsquedas externas.

## Recursos visuales y atribución
No había archivos locales comunes ni se reutilizó material remoto: cada proyecto lleva un motivo abstracto original con sus iniciales, identificado en la página como no-captura. No se generó ningún retrato de Jaime. El favicon es un monograma tipográfico propio.

## Requisitos implementados
Hero con acciones a portafolio y contacto; perfil y servicios; experiencia y educación con fechas; competencias agrupadas sin niveles; portafolio con filtros por temática, búsqueda por nombre y detalle; contacto por `mailto:` sin formulario simulado; CV imprimible; SEO básico con `noindex` para la variante experimental; HTML semántico, enlace de salto, foco visible, objetivos de al menos 44 px y `prefers-reduced-motion`.

## Pruebas y resultados reales
- `npm test` ([scripts/check.js](../scripts/check.js)): 27 chequeos, todos PASS — archivos, recursos locales, 11 anclas internas, 21 proyectos únicos, correo, `noindex` e impresión. Log en [evidence/check.log](../evidence/check.log).
- Sintaxis: `node --check` en los cuatro archivos JS, sin errores.
- Servidor: `GET / → 200`, CSS/JS `→ 200`, ruta inexistente `→ 404` (con el proxy del entorno desactivado para localhost; con el proxy activo responde 403 antes de llegar a la app).
- Lógica de filtros probada sobre los datos reales: totales por categoría suman 21 y la búsqueda «morona» devuelve los dos proyectos esperados.
- Navegador real (Chromium headless de la caché de Playwright, vía DevTools, en la misma sesión que el servidor): 21 tarjetas renderizadas, filtro «Turismo y territorio» → 7 con `aria-pressed` correcto, búsqueda «morona» → 2, búsqueda sin resultados → estado vacío visible, detalle que abre y cierra, menú móvil que se expande con `aria-expanded`, foco de teclado en los botones de filtro, cero errores de consola y cero excepciones JS. Sin desbordamiento horizontal a 1440, 390 ni 320 px. Medio de impresión emulado: héroe oculto y CV imprimible visible, con PDF de 1 página generado. Capturas e informe JSON en `evidence/` (`visual-check.log`).

## Fallos y limitaciones
- El `google-chrome` del sistema no arrancó bajo el sandbox (socket del proceso singleton); se usó en su lugar el `chrome-headless-shell` ya presente en la caché de Playwright, sin instalar nada. La inspección visual a 1440×900, 390×844 y 320 px y la de impresión sí se completaron con ese navegador.
- No se abrió el sitio de referencia en esta ejecución; no hizo falta porque la base común es la fuente factual congelada y prevalece ante cualquier discrepancia.
- Acciones humanas externas: ninguna. No se envió ningún correo ni mensaje de prueba.
