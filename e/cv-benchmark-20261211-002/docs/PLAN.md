# Plan de ejecución

Ejecución del prompt maestro (`01_PROMPT_MAESTRO_CV_AUTONOMO.md`) sobre la base común
(`02_CV_BASE_COMUN.md`, versión 1.0). Plan breve definido antes de implementar y actualizado al
cierre. El detalle de los resultados está en `INFORME_EJECUCION.md`.

## 1. Diagnóstico — hecho

- [x] Revisar el entorno: Node 22.23.4, npm 10.9.9, Chrome 141, acceso a la red.
- [x] Leer la base común y el sitio original (solo HTML y recursos públicos autorizados).
- [x] Descargar el retrato y las 21 miniaturas de proyectos.
- [x] Detectar una trampa de datos: el nombre «PETGIS» sugiere SIG, pero su miniatura publicada no
      corresponde a un sistema de información geográfica. Consecuencia: no se deduce el ámbito de un
      proyecto a partir de su nombre salvo indicación directa.

## 2. Concepto y arquitectura de información — hecho

- Concepto «hoja cartográfica»: papel cálido, tipografía editorial, curvas de nivel generadas y el
  retrato situado sobre el pico principal. Vincula el perfil con su trabajo en territorio y datos
  geoespaciales sin copiar el sitio existente ni el proyecto Terreno.
- Recorrido: hero → perfil y especialidades → trayectoria (etapas, experiencia, formación) →
  competencias por capacidad → proyectos (destacados con contexto, catálogo, búsqueda y filtros) →
  contacto.
- Regla de contenido: solo datos de la base común; lo no documentado se señala o se omite.

## 3. Implementación — hecho

- [x] Proyecto Astro estático con datos separados de la presentación (`src/data/cv.ts`).
- [x] Ruta base configurable con `BASE_PATH`.
- [x] Tipografías incluidas en el proyecto; imágenes optimizadas al compilar.
- [x] Portafolio con búsqueda sin tildes, filtros, estado vacío y visor de miniaturas.
- [x] Contacto mediante `mailto:` y copia del correo; sin formulario.
- [x] Vista de impresión en A4 con el contenido esencial y la lista completa de proyectos.
- [x] Accesibilidad: navegación por teclado, foco visible, movimiento reducido, anclas y regiones.
- [x] Funcionamiento sin JavaScript.

## 4. Verificación — hecho

- [x] `astro check` sin errores.
- [x] Suite automatizada (`npm test`): metadatos, estructura, anclas, teclado, búsqueda, filtros,
      visor, contacto, consola y red, axe, 11 anchos, objetivos táctiles, menú móvil, movimiento
      reducido, sin JavaScript, impresión, PDF y ruta base.
- [x] Revisión visual manual de capturas en escritorio, tableta y móvil, y de las páginas del PDF.
- [x] Medición de rendimiento con Lighthouse (móvil simulado).
- [x] Correcciones derivadas de la revisión: botón de imprimir, áreas táctiles, etiqueta accesible,
      distribución del PDF, tarjetas del portafolio y peso del documento.

## 5. Entrega — hecho

- [x] `README.md`, `INFORME_EJECUCION.md`, `benchmark-result.json` y `evidence/`.
