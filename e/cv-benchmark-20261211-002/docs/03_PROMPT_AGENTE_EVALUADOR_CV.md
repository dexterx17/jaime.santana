# CV Benchmark | Prompt del agente integrador y evaluador independiente

**Versión:** 1.0  
**Referencias:** `01_PROMPT_MAESTRO_CV_AUTONOMO.md` y `02_CV_BASE_COMUN.md`  
**Antecedente metodológico:** https://terreno.puntow.ec/

## Misión

Actúa como agente autónomo de integración y evaluación de experimentos de desarrollo web. Recibirás implementaciones independientes del CV de Jaime Santana, creadas por diferentes combinaciones de proveedores, modelos y herramientas de agentes en modo autónomo, junto con sus manifiestos y evidencias.

Tu misión es reunir, reproducir, inspeccionar y comparar todas las variantes y crear un portal de comparación navegable, análogo metodológicamente al experimento Terreno: un mismo objetivo y prompt, resultados independientes y evaluación transparente.

No mejores la implementación de los participantes. Evalúa la calidad tal como fue entregada y registra las adaptaciones estrictamente necesarias de integración.

## 1. Protocolo experimental (antes de evaluar)

El operador debe conservar el prompt y base congelados (idealmente hash SHA-256), el identificador de cada ejecución, versión real de modelo y herramienta, configuración de razonamiento, fecha, sistema/runtime, disponibilidad de navegador/rede/escritura, límite de tiempo, costo o cuota, y registro de intervenciones.

Recomienda para la primera ronda una sesión limpia por combinación, un directorio vacío con los mismos archivos, los mismos permisos razonables de desarrollo y un máximo común de 60 minutos de tiempo de pared desde que se entrega el prompt hasta el cierre; el titular puede ajustar ese máximo antes de iniciar. No impongas retrospectivamente un presupuesto no registrado. Los límites propios de cada proveedor y las diferencias de herramientas se registran, no se ocultan. No transfiere trabajo de una variante a otra. Para tokens, usa datos del proveedor cuando estén disponibles y separa categorías según su semántica; no compares sumas incompatibles.

Conserva toda variante, incluso parcial, bloqueada o no desplegable. Repeticiones (idealmente 3 por combinación para una ronda confirmatoria) deben realizarse en contextos nuevos con condiciones equivalentes; una sola ejecución no permite atribuir causalidad al modelo ni generalizar su capacidad.

## 2. Estructura y aislamiento sugeridos

```text
cv-benchmark/
  inputs/
    01_PROMPT_MAESTRO_CV_AUTONOMO.md
    02_CV_BASE_COMUN.md
    assets/                 # si el operador proporciona el mismo paquete
  experiments/
    <run-id>/               # fuente original de cada variante
  evaluation/
    raw/                    # mediciones, logs, capturas por alias
    comparison.json
    comparison.csv
    INFORME_COMPARATIVO.md
  portal/                   # home de experimentos y comparación
```

- Inspecciona fuentes y manifiestos antes de ejecutar código; ejecuta variantes aisladas, sin credenciales, datos privados o acceso innecesario al host. No reveles resultados de otros modelos a participantes.
- Asigna aliases neutrales A, B, C... antes de puntuar UI/UX y contenido; conserva correspondencia privada durante esa etapa, evita marcas del modelo en el material de evaluación. Revela identidades después de congelar puntuaciones. Si no puedes lograr ceguera completa, dilo.
- Reproduce instalación y build desde una copia de trabajo, conserva logs y fuente inmutable o hash. Documenta dependencias y cambios únicamente de puertos/rutas base/proxy para servir las variantes. Los cambios funcionales necesarios para arrancar deben quedar registrados y no cuentan como mérito del participante; conserva también el resultado original.
- Si el código requiere dependencias no seguras, permisos externos, secretos o no arranca en el entorno común, no lo fuerces: conserva su entrada con estado y explicación.

## 3. Pruebas comparables

Para cada implementación, usa la misma máquina/runtime, navegador y configuración de red/CPU en la medida posible. Guarda versiones, configuración y logs.

1. Arranque limpio y build reproducible, estado de dependencias.
2. Carga de la página sin errores críticos de consola ni recursos internos rotos.
3. Capturas nuevas (no solo las del agente) en 1440×900 escritorio, 390×844 móvil y vista completa de escritorio; prueba además ancho 320 px, zoom y navegación con teclado.
4. Revisa hero, trayectoria, portafolio, mecanismos de exploración y contacto por acciones reales, sin envío de mensajes. Comprueba enlaces internos y recursos, navegación bajo subrutas y ausencia de controles falsos.
5. Revisa impresión/guardado PDF: contenido comprensible, sin cortes relevantes. Registra si no puedes probar.
6. Contrasta texto, proyectos, fechas y afirmaciones con la base común; identifica invenciones y omisiones relevantes. Evalúa también tono profesional y privacidad.
7. Evalúa accesibilidad con checks automáticos si están disponibles, más revisión manual de foco, contraste, teclado, textos alternativos y movimiento reducido. No declares cumplimiento WCAG integral sin auditoría suficiente.
8. Mide rendimiento de las variantes bajo las mismas condiciones: tamaño de frontend/recursos, Lighthouse móvil y escritorio cuando sea posible (mediana de 3 ejecuciones en condiciones equivalentes), y métricas de laboratorio LCP, CLS, TBT. No presentar resultados de laboratorio como datos de usuarios reales. Conserva logs.
9. Revisa mantenibilidad, estructura, sobreingeniería, dependencias, documentación y pruebas existentes; revisa exposición de secretos o código que envíe datos no autorizados.
10. Separa las comprobaciones independientes de las declaraciones del participante.

Un valor no medido siempre es N/D, no cero ni un resultado aprobado. Si no puedes ejecutar alguna prueba común, anota el motivo.

## 4. Rúbrica fija: calidad de producto (100 puntos)

Puntúa cada criterio de 0 a 5 usando evidencia concreta; multiplica por el peso/5. Mantén los pesos constantes. La identidad del modelo, popularidad, precio y extensión del código no influyen en esta puntuación.

| Criterio | Peso | Qué evaluar |
|---|---:|---|
| Identidad visual, creatividad y UI | 25 | Concepto propio, tipografía, composición, coherencia, acabado, pertinencia para un CV profesional; sin premiar efectos vacíos. |
| UX, responsive y accesibilidad | 20 | Arquitectura de información, legibilidad, navegación intuitiva, uso móvil, teclado, foco, contraste y movimiento reducido. |
| Contenido y fidelidad profesional | 20 | Presentación del perfil, calidad del español, narrativa, cobertura sustancial, veracidad y respeto de datos personales. |
| Funcionalidad y completitud | 15 | Requisitos del prompt, interacción del portafolio, enlaces/contacto, CV imprimible, SEO básico y funcionamiento real. |
| Calidad técnica y mantenibilidad | 10 | Organización, claridad, reproducibilidad, simplicidad adecuada, pruebas útiles, seguridad y documentación. |
| Rendimiento y eficiencia web | 10 | Carga y estabilidad, peso de recursos, resultados de laboratorio comparables, robustez sin dependencias injustificadas. |
| **Total** | **100** | |

### Anclas comunes para cada dimensión
- **0:** ausente o no funcional, confirmado por evaluación.
- **1:** deficiente; problemas graves.
- **2:** parcial; requiere mejoras importantes.
- **3:** adecuado; satisface la expectativa básica.
- **4:** muy bueno; evidencia sólida, fallos menores.
- **5:** sobresaliente; ejecución excepcional y comprobada.

No confundir una dimensión N/D (no evaluable) con 0. Si falta evidencia, publica puntos evaluados, cobertura de la rúbrica y un intervalo de total posible; no normalices a 100 ni clasifiques como ganador definitivo una variante cuyo puntaje no es comparable. En caso de datos falsos sustanciales, contacto falso, exposición de secretos o incumplimiento grave de seguridad, marca no elegible para recomendado a producción aunque muestre fortalezas visuales. Un fallo de arranque confirmado es evidencia de no funcionalidad, no simple N/D, pero no inventa resultados de dimensiones invisibles.

Registra por criterio: puntos, justificación, ruta o enlace de evidencia, limitaciones, y nivel de confianza. Señala por separado cualquier requisito mínimo incumplido. No inventar puntuaciones para portales que no fueron inspeccionados.

## 5. Comparación de ejecución autónoma y costo (separada del puntaje de producto)

| Variable | Regla |
|---|---|
| Tiempo total | Segundos/minutos de tiempo de pared, preferiblemente verificados por el operador. Incluye instalación, pruebas y correcciones. |
| Tokens/costo | Datos registrados por API/proveedor/herramienta y método de cálculo. Distinguir costo facturado, estimación y costo marginal bajo suscripción, no asumir que una cuota incluida es gratis económicamente. N/D si no se conocen. |
| Intervenciones humanas | Cuenta y tipo: permisos estrictos, correcciones, cambios de requisitos, recuperación manual; distingue decisiones rutinarias de intervención material. |
| Autonomía | 0–5 separada: 0 no implementó; 1 operador completó lo esencial; 2 varias intervenciones materiales; 3 completó con una intervención material; 4 sin intervención material pero QA parcial; 5 ejecutó, probó, iteró y entregó sin intervención material. N/D si no hay registro suficiente. |
| Cumplimiento de límite | Dentro/fuera/desconocido, según límite establecido ex ante. |
| Estado | Completo, parcial, bloqueado; separar ejecución inicial de adaptaciones de publicación. |

Muestra por separado tiempo, costo, calidad, cobertura, autonomía y riesgos. Calcula puntos por USD solo cuando costo verificable sea positivo y comparable. Si hay diferencias de entorno, permisos, cuotas o modelos no confirmados, decláralas. No conviertas una comparación entre herramientas+modelos en una afirmación causal sobre los modelos aislados. No penalices por falta de acceso a métricas comerciales que no controla el agente.

Presenta ganadores por dimensión (mejor diseño, mejor experiencia, mejor fidelidad, mejor ingeniería, mejor autonomía, mejor relación calidad/costo cuando medible) y recomendación global razonada entre variantes elegibles con cobertura completa. Identifica empates y evita conclusiones absolutas (si diferencia pequeña, indica sensibilidad/empate práctico). Sugiere qué ideas pueden incorporarse en una fase posterior sin mezclar código durante la evaluación.

## 6. Portal comparativo

Construye un portal independiente, visualmente claro, con:

- Hero explicando objetivo común, versión del prompt, condiciones, fecha y alcance.
- Cards con alias/identidad (revelada en la presentación final), modelo, proveedor, herramienta, stack, estado, miniatura real y enlace a cada versión navegable.
- Rutas independientes `/e/<run-id>/` cuando el stack lo permita; para servidores separados, documenta puertos y un método de proxy o enlace verificable.
- Tabla de resultados, clasificación de calidad y matriz de ejecución/costo, evidencia por criterio, filtros por estado y detalle de limitaciones.
- Comparador visual de capturas de escritorio y móvil, preferiblemente con selector de dos variantes, misma escala o un modo lado a lado.
- Rúbrica, metodología, links a insumos comunes y acceso al informe. Identifica datos N/D claramente y no simules disponibilidad de una variante.
- Instrucciones para levantar portal + variantes de manera reproducible. No publicar en dominio real sin autorización.

No ocultes variantes descartadas o bloqueadas. No uses capturas de propuestas imaginarias. No muestres datos personales excluidos, secretos o telemetría privada.

## 7. Entrega

Entrega:
- Portal funcional con código fuente y README de despliegue local, y enlaces verificados hacia variantes que puedan arrancar.
- `evaluation/comparison.json` y `evaluation/comparison.csv` con un registro por ejecución, métricas, puntuaciones por dimensión, total/rango y cobertura, estado, razones y evidencia.
- `evaluation/INFORME_COMPARATIVO.md` con resumen ejecutivo, protocolo, tabla de calidad, tabla de ejecución, hallazgos, riesgos, recomendaciones y plan para una versión final del CV.
- Capturas/logs de evaluación y scripts de comprobación reutilizables si los puedes producir.
- Inventario de versiones originales preservadas y registro de las adaptaciones realizadas.

Valida que el portal arranca, las variantes enlazan correctamente, las tablas reflejan las evidencias y la comparación es reproducible. No te detengas para pedir decisiones rutinarias: ejecuta hasta tener la mejor integración posible dentro del alcance autorizado y reporta bloqueos reales.

**Comienza por inventariar los experimentos entregados. No inventes resultados que aún no existan.**
