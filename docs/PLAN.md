# Plan de trabajo · CV y portafolio de Jaime Santana

1. **Inspección**: leer `docs/01_PROMPT_MAESTRO_CV_AUTONOMO.md` y `docs/02_CV_BASE_COMUN.md`; verificar entorno (Node 22, Chrome, Playwright) y acceso al sitio original para obtener la fotografía y las miniaturas autorizadas del CV.
2. **Concepto UX**: portafolio editorial tipo «atlas / cuaderno de campo» con paleta de papel, tinta bosque y terracota; jerarquía tipográfica Fraunces + Manrope + IBM Plex Mono; navegación por secciones numeradas.
3. **Arquitectura**: hero con propuesta de valor y retrato auténtico → pilares → 01 Perfil → 02 Trayectoria y formación → 03 Capacidades agrupadas → 04 Catálogo de 21 proyectos con búsqueda, filtros y fichas ampliadas → 05 Contacto real por correo → CV imprimible (`cv.html`) y PDF A4.
4. **Implementación**: Vite 8 con `base: './'`, HTML semántico, CSS propio, JS sin dependencias de ejecución; fuentes autoalojadas; imágenes optimizadas a WebP; datos fieles a la base común y notas explícitas cuando falta información.
5. **Calidad**: pruebas Playwright de navegación, filtros, ficha, portapapeles, responsive (1440/1024/768/390/320), teclado, movimiento reducido, impresión, PDF y montaje en subruta; auditoría axe-core A/AA.
6. **Evidencias y cierre**: capturas reales con Chrome headless, PDF generado desde la vista imprimible, métricas de laboratorio y documentación de límites en `docs/INFORME_EJECUCION.md` y `benchmark-result.json`.
