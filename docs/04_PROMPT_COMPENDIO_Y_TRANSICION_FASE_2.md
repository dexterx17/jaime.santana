# Prompt para implementar el compendio del benchmark de CV

Actúa como agente autónomo de ingeniería y evaluación. Construye un portal navegable que explique el experimento de CV de Jaime Santana, permita revisar las variantes y documente sus resultados y próximos pasos. Ejecuta el trabajo hasta dejar una versión reproducible en GitHub.

## Repositorio y ramas

- Trabaja en `dexterx17/jaime.santana`, rama `fase-1/compendio`. La rama parte de `master` en `ea62eeaee23a96d59cbd86d83182b8cb4427c182`. Conserva `master` como inicio de futuras variantes de fase 1.
- Lee `docs/01_PROMPT_MAESTRO_CV_AUTONOMO.md`, `docs/02_CV_BASE_COMUN.md` y `docs/03_PROMPT_AGENTE_EVALUADOR_CV.md` en ese commit. Aplica la rúbrica de este último.
- Descubre las ramas `experimentos/*` disponibles al inicio de cada evaluación y registra sus SHA. Consulta también las ejecuciones remitidas por Jaime que tengan un commit reproducible. Usa worktrees o copias de trabajo aisladas por variante. Lee sus manifiestos y guías antes de arrancarlas.
- Haz tus commits en `fase-1/compendio`. Conserva las ramas originales y sus evidencias. Guarda la adaptación de rutas o puertos exclusivamente en la integración. El portal se entrega para ejecución local y revisión en rama.

## Inventario inicial

Estas son las ramas detectadas el 23 de diciembre de 2026. Usa los caminos como ayuda de descubrimiento y valida cada rama en su SHA evaluado.

| Rama (prefijo `experimentos/`) | Directorio donde se encontró el manifiesto |
| --- | --- |
| `deepseek-v4.1-flash` | Raíz |
| `glm-5.3-flash` | `e/cv-benchmark-20261211-003/` |
| `glm-5.4-base` | `e/cv-benchmark-20261211-002/` |
| `muse-ember-1.1` | Raíz |
| `muse-spark` | Raíz |
| `muse-wonder-1.0` | Raíz |
| `nemotron-3-ultra-base` | `e/cv-benchmark-20261211-001/` |

Cada variante conserva su `benchmark-result.json` original. Lee también `README.md`, `docs/INFORME_EJECUCION.md` y las evidencias de su directorio cuando existan. Considera el nombre de rama una etiqueta de inventario y usa la evidencia del operador o del manifiesto para identificar proveedor, modelo y herramienta. Si un run no trae identificador, asigna un alias estable para el compendio y conserva el dato original como ausente. Distingue el estado declarado por el agente del resultado de tu verificación.

La fase 1 sigue abierta. Muestra las variantes recibidas, verificadas, parciales y bloqueadas. Si Jaime proporciona los nombres de ejecuciones pendientes, represéntalas como pendientes de recepción. Si solo sabes que faltan modelos, indica que el inventario está abierto y deja el listado pendiente de confirmar. Permite incorporar un nuevo manifiesto sin reescribir el portal. Evalúa las nuevas variantes con el mismo prompt y base históricos y actualiza el corte con sus SHA.

## Implementación del compendio

Crea un portal en español con estas secciones y una navegación clara entre ellas:

1. **Introducción.** Presenta el CV de partida, la pregunta del experimento y el encargo común. Explica que los agentes tuvieron libertad de diseño y stack. Vincula el CV original y el prompt histórico. Indica la fecha de corte, cuántos experimentos se recibieron y cuántos se verificaron.
2. **Experimentos.** Muestra una ficha por ejecución con modelo, proveedor, herramienta y stack si constan, SHA, estado, miniatura auténtica, detalles y acceso a la demo comprobada. Conserva una ficha con explicación si una variante carece de demo disponible.
3. **Comparación.** Implementa un comparador para seleccionar dos variantes y cotejar capturas de escritorio y móvil con el mismo viewport. Incluye tabla de cobertura funcional, diseño, accesibilidad, fidelidad, mantenibilidad y rendimiento. Presenta tiempo, costo, tokens e intervenciones por separado según su fuente y disponibilidad.
4. **Resultados.** Publica hallazgos, puntuaciones por criterio con evidencia, fortalezas, limitaciones y recomendaciones por objetivo. Etiqueta la clasificación como provisional hasta incorporar o cerrar el inventario pendiente. Cuando haya resultados no comparables, indica su cobertura y rango de puntuación posible.
5. **Próximos pasos.** Explica cómo integrar los modelos pendientes y qué condiciones usar para cerrar la fase 1. Propón una preselección de dos o tres variantes que combinen fidelidad, UX, reproducibilidad y ausencia de fallos graves. Justifica cada candidatura con evidencia. Si los datos son insuficientes, deja la preselección provisional. Presenta el encargo de fase 2 y sus insumos.

Adapta las tecnologías a lo que encuentres. Prefiere un portal con datos estructurados compartidos por tarjetas, comparación y resultados. Procura rutas relativas y acceso bajo subruta. Cuando una variante necesite un servidor, documenta cómo iniciarlo y enlazarlo con el portal. Si una ejecución requiere permisos, servicios o recursos que no están disponibles, registra el bloqueo y sigue con las demás.

## Evaluación reproducible

- Para cada rama registra SHA, directorio fuente, comandos, runtime y disponibilidad de demo. Evita ejecutar variantes desconocidas con secretos, credenciales o permisos innecesarios.
- Reproduce arranque y build según el README. Si debes adaptar una base URL para integrarla, consérvala como adaptación del portal y documenta el resultado de la ejecución original.
- Verifica navegación, experiencia móvil, exploración de proyectos, contacto sin enviar mensajes, vista imprimible y exactitud del contenido. Captura escritorio a 1440 × 900 y móvil a 390 × 844 bajo las mismas condiciones. Revisa 320 px, teclado, consola y recursos rotos. Ejecuta las mediciones de rendimiento bajo un protocolo uniforme si el entorno lo permite.
- Aplica la rúbrica original de 100 puntos: UI y creatividad 25, UX y accesibilidad 20, contenido y fidelidad 20, funcionalidad 15, mantenibilidad 10 y rendimiento 10. Usa alias neutrales para la revisión inicial siempre que sea viable. Registra puntaje, motivo y evidencia por criterio. Conserva la condición observada como fallo confirmado, no evaluada o aprobada según corresponda.
- Usa N/D cuando falte evidencia. Publica cobertura y rango si una dimensión quedó sin evaluar. Contrasta los valores declarados por cada agente con tu verificación. Identifica las diferencias de herramientas y entorno que puedan influir en la comparación. Mantén costo y autonomía fuera de la nota de producto.
- Evita tomar como definitivo un resultado de una sola ejecución. Explica el alcance del corte y cualquier adaptación que afecte una comparación.
 
## Transición a fase 2

Usa el contenido actualizado de `dexterx17/cv`, rama `fase-2/cv-actualizado`, fijado al commit `684ee126d6b43884e3dcc6fbe04b7c6f0ccb74ff`. La base común está en `docs/CV_BASE_FASE_2.md`. El mismo commit contiene el HTML y los recursos históricos. El CV actualizado se incorpora al cierre como insumo de la siguiente fase. Toda evaluación original de fase 1 conserva la base histórica.

Para cada candidata prepara un encargo de continuación que registre su commit exacto de fase 1 y el commit común del CV actualizado. Cada ejecución nueva parte en una rama independiente `fase-2/<run-id>` desde el commit de la variante seleccionada. Entrega a todas exactamente los mismos insumos nuevos, reglas de evaluación y requisitos de contenido. Los agentes incorporarán los proyectos y competencias recientes a su propia propuesta, completarán las secciones relevantes y verificarán nuevamente navegación, móvil, fidelidad e impresión. Conserva la opción de medir cuánto mejoró cada variante frente a su versión de fase 1, con un control explícito de los cambios de contenido. Describe la transición en el portal y en el informe. El lanzamiento de las ejecuciones de fase 2 corresponde a un encargo posterior.

## Entrega verificable

- Portal funcional y comandos de arranque desde un checkout limpio de la rama de compendio.
- Inventario de ejecuciones con estado y SHA, `evaluation/comparison.json`, `evaluation/comparison.csv` y `evaluation/INFORME_COMPARATIVO.md`. Los tres deben reflejar el mismo corte, evidencias y resultados.
- Capturas y registros de verificación, junto con una guía breve para añadir una variante pendiente y recalcular el corte.
- Prueba final del portal y sus enlaces, con capturas de escritorio y móvil cuando puedas obtenerlas. Comprueba que el documento de fase 2 enlaza al commit actualizado y que `master` se conserva como base.
- Commits en `fase-1/compendio` y resumen final con URL de la rama, comandos ejecutados, resultados, cobertura, limitaciones, pendientes y propuesta de preselección.

Comienza por levantar el inventario y reproducir las variantes. Implementa y prueba el portal en esta misma ejecución.
