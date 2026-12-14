# Informe de ejecución

**Proyecto:** nueva versión del CV y portafolio web de Jaime Santana
**Fecha del informe:** 13 de diciembre de 2026
**Insumos:** `01_PROMPT_MAESTRO_CV_AUTONOMO.md` y `02_CV_BASE_COMUN.md` (versión 1.0)
**Estado:** completo. Los requisitos mínimos están implementados y verificados; las limitaciones conocidas están enumeradas al final.

## 1. Resultado en breve

- Sitio estático de una página, construido con Astro 7.5.0, con portafolio explorable y versión imprimible en A4 de dos páginas.
- Verificación automatizada: **28 pruebas aprobadas de 28**, sin errores de tipos ni de compilación.
- Accesibilidad: 0 infracciones detectadas por axe-core (WCAG 2.x nivel A y AA, más buenas prácticas) en escritorio, móvil y con el visor abierto.
- Lighthouse (móvil con limitación simulada): rendimiento 98, accesibilidad 100, buenas prácticas 100.
- La compilación funciona en la raíz y en una subruta (`/e/<run-id>/`).

## 2. Propuesta de experiencia

### Concepto: hoja cartográfica

El recorrido de Jaime une turismo, sistemas e información geoespacial. La identidad gráfica parte de ahí: papel cálido, tipografía editorial, verde pino y arcilla, y un motivo de curvas de nivel generado para el proyecto. En la portada, el retrato aparece situado sobre el pico principal del motivo, con una leyenda de «punto de origen». El motivo es decorativo y sintético: no representa un mapa real.

No se reutiliza el diseño del sitio existente ni el del proyecto Terreno. Tampoco hay barras de habilidad, contadores de clientes ni testimonios.

### Recorrido de la página

| Sección | Contenido | Interacción |
|---|---|---|
| Portada | Nombre, posición, síntesis de valor, acciones «Ver proyectos» y «Contactar» | Animación breve del motivo; se omite con movimiento reducido |
| 01 Perfil | Trayectoria narrada en primera persona y cinco especialidades | Sin interacción |
| 02 Trayectoria | Cuatro etapas de un vistazo; experiencia y formación con periodos y responsabilidades | Sin interacción |
| 03 Competencias | Tecnologías agrupadas en cinco capacidades, sin niveles | Sin interacción |
| 04 Proyectos | 21 proyectos con su miniatura original; 5 con contexto documentado | Búsqueda sin tildes, filtros, visor de miniaturas |
| 05 Contacto | Correo profesional, copia del correo y acceso a la versión imprimible | Copiar, imprimir |

### Decisiones de diseño relevantes

- **Móvil con intención.** Menú plegable con objetivos de al menos 44 px, texto sin desbordes desde 320 px de ancho y tarjetas que ocupan toda la fila en tableta.
- **Sin JavaScript también funciona.** El contenido y la navegación son accesibles sin scripts; la búsqueda, los filtros, el visor, la copia del correo y el menú plegable solo se muestran cuando hay JavaScript.
- **Transparencia en los datos.** Cada proyecto indica qué información está documentada y cuál no. No hay controles decorativos: los proyectos sin ficha no ofrecen un botón que no lleve a nada.
- **Impresión pensada como CV.** A4, dos páginas, sin interfaz: cabecera con retrato y contacto, perfil, trayectoria, competencias y la lista completa de proyectos.

## 3. Decisiones técnicas

| Decisión | Motivación |
|---|---|
| Sitio estático con Astro | Una sola página sin backend. El contenido está separado de la presentación en `src/data/cv.ts`. |
| Estilos dentro del documento HTML | Al ser una única página se evita una solicitud que bloquea el renderizado. |
| Ruta base con la variable `BASE_PATH` | Permite publicar en `/e/<run-id>/` o en la raíz sin cambiar código. La navegación usa anclas, válidas en ambos casos. |
| Tipografías incluidas en el proyecto (Fontsource, licencia OFL) | Sin servicios externos en tiempo de ejecución; aspecto idéntico en cualquier equipo. |
| Imágenes optimizadas al compilar | Las 22 imágenes originales (8,3 MB) se convierten a WebP en varios tamaños; se cargan al hacer scroll. |
| Motivo de curvas de nivel generado al compilar | Es original y ligero (23 KB el de portada, 13 KB el del pie). El documento inicial bajó de 211 KB a 121 KB al optimizarlo. |
| Pruebas con Playwright, axe-core y Chrome | Se ejecutan contra el artefacto compilado, no contra el servidor de desarrollo. |

## 4. Integridad de los datos

### Regla aplicada

Todo el contenido procede de la base común. El sitio original se usó solo para obtener recursos visuales autorizados. Una prueba automatizada (`contenido-fiel-a-la-base`) comprueba que aparecen 43 datos documentados y que no hay porcentajes, datos personales excluidos, enlaces externos, ni años o tecnologías asignados a proyectos sin respaldo.

### Hallazgo que cambió una decisión

El nombre «PETGIS» sugiere un sistema de información geográfica, pero su miniatura publicada no muestra un proyecto de ese tipo. Por ese motivo el ámbito de un proyecto solo se asigna cuando su nombre lo indica de forma directa, y «PETGIS» queda sin ficha documentada.

### Ámbitos asignados

| Proyecto | Ámbito mostrado | Base |
|---|---|---|
| Sistema Web Turístico Morona Santiago | Turismo | Nombre |
| Proyecto DIDE de Turismo para Tungurahua | Turismo | Nombre |
| App Morona Santiago | Turismo | Nombre y mención de plataformas turísticas de Morona Santiago en la trayectoria; se indica que es una deducción |
| Red Hidrometeorológica de Tungurahua | Geoespacial y monitoreo | Nombre; se cita el sistema asociado al monitoreo hidrometeorológico de la trayectoria aclarando que la fuente no confirma que sean el mismo |
| Sistema de Gestión Bomberos | Sistemas de gestión | Nombre |

Los otros 16 proyectos se muestran como «Sin ficha documentada». «Fireman v1», «Fireman V2» y «Sistema de Gestión Bomberos» se mantienen como proyectos separados.

### Discrepancias con el sitio original

El sitio original contiene información que la base común no incluye. No se usó ninguna:

- Carpetas de proyectos por año (2015–2022): no se asignan años.
- Porcentajes de dominio, contadores de clientes, proyectos y horas, y testimonios con fotografías de terceros.
- Un enlace a un perfil de GitLab y un formulario de contacto.
- La afirmación de graduación en 2017. El sitio solo indica el periodo de estudios (2009–2017).
- Una miniatura adicional sin nombre ni texto alternativo (`guaytambos.png`), que no aparece en la lista de proyectos de la base.

## 5. Datos omitidos y pendientes de confirmar

**Omitidos por decisión:** edad y fecha de nacimiento, dirección, teléfono, porcentajes de habilidad, contadores, testimonios, enlaces sociales y cualquier indicio de disponibilidad para contratación.

**Pendientes de confirmar por el titular** (no se muestran o se muestran como no documentados):

1. Cargos posteriores a 2019. La sección de experiencia lo indica expresamente.
2. Rol, fechas, tecnologías y resultados de cada proyecto.
3. Ámbito de los 16 proyectos sin ficha.
4. Si los estudios de ecoturismo corresponden a un título.
5. Si existe un título de ingeniería y su fecha. El sitio dice «ingeniero», que es la denominación del prompt, y limita el resto al periodo de estudios.
6. Relación entre «Red Hidrometeorológica de Tungurahua» y el sistema de la etapa en el Gobierno Provincial de Tungurahua.
7. Si «Fireman v1», «Fireman V2» y «Sistema de Gestión Bomberos» están relacionados.
8. Si conviene añadir un enlace a un perfil de código (el sitio original enlaza uno que no está en la base).

## 6. Atribución de recursos

| Recurso | Procedencia | Permiso o licencia |
|---|---|---|
| Retrato (`jaime.jpg`, 640×640) | `https://jaime.santana.ec/assets/img/jaime.jpg`, descargado el 11 de diciembre de 2026 sin modificar | Recurso del titular, autorizado por la base común (apartado «Recursos visuales») |
| 21 miniaturas de proyectos | `https://jaime.santana.ec/assets/img/portfolio/…`, misma fecha y condiciones. La correspondencia con cada proyecto se tomó del atributo `alt` del sitio original | Igual que el anterior |
| Fraunces Variable | Paquete npm `@fontsource-variable/fraunces` | SIL Open Font License 1.1 |
| IBM Plex Sans y IBM Plex Mono | Paquetes npm `@fontsource/ibm-plex-sans` y `@fontsource/ibm-plex-mono` | SIL Open Font License 1.1 |
| Curvas de nivel, iconos y favicon | Creados para este proyecto | Sin restricción |

No se generó ninguna imagen que represente a Jaime ni se usaron capturas ficticias. El operador no proporcionó archivos locales comunes, así que se usaron los recursos públicos remotos.

## 7. Requisitos implementados

| Requisito | Estado | Cómo se verificó |
|---|---|---|
| Presentación | Cumple | Capturas en escritorio y móvil; enlaces a proyectos y contacto comprobados |
| Perfil | Cumple | Prueba de fidelidad del contenido |
| Trayectoria | Cumple | Prueba de fidelidad; periodos, cargos, organizaciones y actividades |
| Competencias | Cumple | 26 herramientas agrupadas en 5 capacidades; sin niveles |
| Portafolio | Cumple | 21 proyectos, búsqueda, filtros, visor y estado vacío |
| Contacto | Cumple | Enlace `mailto:` correcto y copia del correo; sin formulario |
| CV imprimible | Cumple | Vista de impresión y PDF de A4 con 2 páginas, revisado página a página |
| SEO básico y accesibilidad | Cumple | Título, descripción, `noindex`, un `h1`, anclas, teclado, foco visible, movimiento reducido, 0 infracciones de axe |
| Ejecutabilidad | Cumple | Compilación, sin errores de consola ni de red, sin enlaces internos rotos |

## 8. Pruebas y resultados

### Suite automatizada (`npm test`)

28 pruebas, 28 aprobadas y 0 no realizadas. El registro completo está en `evidence/tests.log` y `evidence/tests.json`.

| Área | Pruebas | Resultado |
|---|---|---|
| Compilación y tipos | `build`, `astro-check` | Sin errores |
| Contenido | `contenido-fiel-a-la-base` | 43 datos presentes; nada excluido |
| Metadatos y estructura | `seo-meta-basica`, `a11y-estructura-encabezados` | Correcto |
| Navegación | `navegacion-anclas-internas`, `navegacion-seccion-activa`, `menu-movil` | Correcto |
| Teclado | `teclado-saltar-contenido-y-foco` | Correcto |
| Portafolio | `portafolio-busqueda`, `portafolio-filtros`, `portafolio-visor-miniaturas` | Correcto |
| Contacto | `contacto-enlace-y-copia` | Correcto |
| Consola y red | `consola-y-red-limpia`, `fuentes-autolocalizadas` | Sin errores ni advertencias |
| Accesibilidad automática | `axe-escritorio-1440`, `axe-movil-390`, `axe-visor-abierto` | 0 infracciones |
| Adaptabilidad | `layout-sin-desbordes` (11 anchos, de 320 a 1920 px), `layout-objetivos-tactiles` (320 y 390 px) | Sin desbordes; objetivos de 44 px o más |
| Movimiento | `movimiento-reducido` | Correcto |
| Sin JavaScript | `sin-javascript` | Contenido y navegación completos |
| Impresión | `vista-de-impresion`, `pdf-generado`, `pdf-contenido` | PDF válido de 2 páginas |
| Ruta base | `ruta-base-subruta` | 11 recursos servidos bajo `/e/prueba-ruta/` |

**Correcciones hechas a partir de las pruebas y de la revisión manual:**

1. El botón de imprimir anunciaba un nombre distinto del texto visible (detectado por axe).
2. Dos enlaces tenían un área de toque menor de 44 px a 320 px.
3. El PDF ocupaba tres páginas con grandes vacíos y una nota quedaba junto a otra sección; ahora ocupa dos.
4. La cuadrícula de proyectos dejaba una fila con una sola tarjeta en escritorio y en tableta.
5. La cabecera ocupaba dos filas a 320 px y el fondo de curvas pasaba por detrás del texto en móvil.
6. El documento inicial pesaba 211 KB, en su mayoría por tres copias del motivo cartográfico.

Tres fallos de las primeras pasadas eran defectos de las pruebas y no del sitio: comparación sensible a mayúsculas en el texto del PDF, comparación de una URL absoluta como si fuera una ruta, y una suposición incorrecta sobre el recorrido del foco por teclado. Se corrigieron las pruebas.

### Medición de rendimiento (Lighthouse 13.8.0)

Medición en modo móvil con limitación de red y CPU simulada, sobre el artefacto compilado servido por el servidor mínimo de las pruebas:

| Categoría | Resultado |
|---|---|
| Rendimiento | 98 |
| Accesibilidad | 100 |
| Buenas prácticas | 100 |

| Métrica | Valor |
|---|---|
| Primer pintado de contenido | 2,0 s |
| Pintado del elemento principal | 2,0 s |
| Bloqueo total del hilo principal | 0 ms |
| Cambio de diseño acumulado | 0 |
| Peso total | 296 KiB en 11 solicitudes |

La categoría de posicionamiento no se midió: la página pide no ser indexada por ser una variante experimental, así que esa categoría fallaría por diseño. El servidor de pruebas no comprime respuestas; con gzip el documento inicial pasa de 121 KB a 24 KB. Dos avisos menores son esperados: 12 KB de CSS sin uso en pantalla (la hoja de impresión) y la cadena de carga del documento.

Informe completo: `evidence/lighthouse.json`.

### Comprobaciones manuales realizadas

- `npm run dev` y `npm run preview` responden 200 en el puerto 4321.
- El servidor de pruebas con ruta base sirve la subruta y rechaza las rutas fuera de su directorio.
- Revisión visual de capturas en 320, 390, 768, 1024 y 1440 px, del menú móvil abierto, del visor y de las dos páginas del PDF.

### No comprobado

- Dispositivos físicos y navegadores distintos de Chrome 141 (Safari, Firefox).
- Lectores de pantalla reales. La revisión de accesibilidad es automática y de teclado.
- Impresión desde el diálogo de otros navegadores; el PDF se generó con Chrome.
- Publicación en un servidor real con compresión.
- Indexación en buscadores, bloqueada a propósito.

## 9. Limitaciones conocidas

1. El filtro por ámbito solo ofrece «Turismo». Es el único ámbito con más de un proyecto respaldado por su nombre.
2. No hay tema oscuro. Es opcional y no se implementó.
3. Las pruebas del PDF necesitan `poppler-utils`; sin él, esa revisión queda como no realizada.
4. En Astro 7, `npm run dev` y `npm run preview` dejan el servidor en segundo plano. Se detiene con `npx astro dev stop` o `npx astro preview stop`.
5. Para copiar el correo sin HTTPS se usa un método obsoleto del navegador como respaldo; el verificador de tipos lo señala como sugerencia.
6. `benchmark-result.json` deja vacíos los datos que el agente no puede medir: tokens, costo y modo de razonamiento.

## 10. Acciones humanas externas y tiempo

- El operador inició la ejecución y la reanudó dos veces después de dos pausas. No hubo correcciones, decisiones ni aportaciones de contenido por parte del operador.
- No se proporcionaron el identificador de ejecución ni el presupuesto antes de empezar. Al terminar, el operador aceptó la propuesta `cv-benchmark-20261211-002`, que es la que figura en `benchmark-result.json`.
- El agente no leyó `03_PROMPT_AGENTE_EVALUADOR_CV.md`, que es la consigna del evaluador, para no alterar el benchmark.
- Durante la ejecución no se hicieron commits ni publicaciones, y no se modificó el sitio de producción. Después de la entrega, a petición del operador, el experimento se trasladó a la rama `experimentos/glm-5.4-base`, dentro de la carpeta `e/cv-benchmark-20261211-002/`, y se versionó allí.

**Tiempo.** La ejecución empezó el 11 de diciembre de 2026 a las 16:11:58 UTC. El tiempo total de reloj de pared incluye dos pausas de espera de unas 8 h 40 min y unas 43 h 30 min; el tiempo de trabajo efectivo se estima en 4 horas y media. Las pausas son aproximadas porque se deducen de las marcas de tiempo de los comandos.

## 11. Identificación y ubicación del experimento

| Elemento | Valor |
|---|---|
| Rama | `experimentos/glm-5.4-base`, creada desde `master` |
| Carpeta | `e/cv-benchmark-20261211-002/` |
| Identificador de ejecución | `cv-benchmark-20261211-002` |
| Agente | OpenCode |
| Proveedor y modelo | `opencode-go` y `glm-5.4`, según la configuración del propio agente |

- El modo de razonamiento no es conocido por el agente, así que queda vacío en el manifiesto.
- `dist/` está versionado y compilado para servirse en `/e/cv-benchmark-20261211-002/`.
- Tras el traslado se reinstalaron las dependencias con `npm ci` y se repitió la suite desde la carpeta nueva: 28 pruebas aprobadas de 28.
- El formato del manifiesto se ajustó al del experimento de referencia: `stack` con nombres y versiones, y `evidence` como texto con rutas relativas a la carpeta del experimento.
- El experimento de referencia se consultó solo para conocer su estructura de carpetas, el nombre de su rama y el formato de su manifiesto. No se abrió su código, su informe ni su README, para no alterar el benchmark.
