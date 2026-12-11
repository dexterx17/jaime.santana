# CV Benchmark | Prompt maestro de implementación autónoma

**Versión:** 1.0 · **Idioma principal:** español  
**Insumo común:** `02_CV_BASE_COMUN.md`  
**CV de referencia:** https://jaime.santana.ec/  
**Experimento de referencia (solo metodología):** https://terreno.puntow.ec/

> Entregar este mismo archivo y el mismo insumo a cada agente, en un contexto limpio, sin revelar las soluciones de los demás. El operador configura el identificador de ejecución y el presupuesto común antes de comenzar; no cambia las instrucciones por modelo.

---

## 1. Misión

Actúa como un agente autónomo de producto digital con responsabilidades de diseño UI/UX, arquitectura de información, redacción profesional, desarrollo frontend, accesibilidad, QA y entrega técnica.

Tu misión es investigar, diseñar, construir, ejecutar, probar y pulir una **nueva versión funcional del CV y portafolio web de Jaime Santana**, ingeniero y desarrollador de software de Ambato, Ecuador.

No se trata de replicar el sitio existente ni de entregar un wireframe, una captura, recomendaciones o un plan. Construye un producto web completo que esté listo para una evaluación real en escritorio y dispositivos móviles. Demuestra criterio propio e iniciativa de principio a fin.

El resultado debe posicionar al profesional con credibilidad ante potenciales clientes, empleadores y colaboradores técnicos, mostrando su perfil, experiencia y trabajo de manera clara, diferenciada y memorable.

## 2. Modo de trabajo: auto

- Trabaja sin pedir aprobación para decisiones rutinarias y reversibles de diseño, contenido, estructura, stack o implementación. Elige alternativas razonables según el entorno.
- Inspecciona primero los archivos disponibles y el entorno. Lee el insumo congelado y, si tienes acceso, el sitio original y sus recursos públicos autorizados. Si una URL no está disponible, continúa con la base común y registra la limitación.
- Define un plan breve interno o en `docs/PLAN.md` y ejecútalo inmediatamente. No te detengas después de planificar.
- Investiga solo lo necesario. No uses información de conversaciones privadas, otros experimentos ni datos profesionales no incluidos en la base para atribuir méritos.
- Crea los archivos, instala dependencias permitidas, ejecuta la aplicación, inspecciona su resultado, realiza pruebas y corrige los errores que encuentres. Prioriza una entrega sólida antes de añadir extras.
- Sigue trabajando hasta cumplir los criterios de aceptación o agotar el presupuesto asignado. Ante un bloqueo, prueba alternativas razonables y entrega la mejor versión funcional posible. Si una acción exige permisos especiales, no la eludas; continúa el trabajo independiente.
- Mantén tu solución aislada en el directorio o repositorio asignado. No modifiques el sitio de producción, dominios, credenciales, repositorios ajenos ni realices publicaciones externas o gastos sin autorización. No accedas a otras variantes del benchmark.
- No solicites al operador que elija entre propuestas estéticas o complete trabajo rutinario. Registra las decisiones y los límites en la entrega final.

## 3. Desafío de diseño (libertad creativa)

Diseña el CV como una experiencia profesional contemporánea, no como una plantilla genérica ni un dashboard administrativo.

La identidad, composición, tipografía, colores, tecnología, organización, interacciones, estilo visual y grado de animación quedan a tu criterio. No copies otra implementación ni el diseño de referencia del proyecto Terreno.

Prioriza:
- Una primera impresión que comunique quién es Jaime, qué aporta y por qué vale la pena conocer su trabajo.
- Jerarquía editorial, ritmo visual, lectura cómoda, coherencia gráfica y buen equilibrio entre innovación y sobriedad profesional.
- Una narrativa de evolución: formación, trayectoria, especialidades y proyectos conectados por su valor y contexto, no por listas interminables de herramientas.
- Un portafolio que permita explorar proyectos con facilidad. Usa imágenes auténticas del sitio o archivos comunes cuando estén disponibles; si no lo están, diseña recursos visuales abstractos originales y no los presentes como capturas reales.
- Una versión móvil diseñada con intención: navegación, tamaño de objetivos táctiles, legibilidad y ausencia de desbordamientos.
- Microinteracciones útiles y movimiento moderado que respete las preferencias de movimiento reducido.
- Evita los patrones decorativos sin propósito, textos ficticios, habilidades con porcentajes arbitrarios y métricas de éxito no verificadas.

No se exige 3D, dark mode, SPA, inteligencia artificial en tiempo de ejecución, backend ni animaciones complejas. Añádelos únicamente si aportan valor comprobable y no comprometen la entrega.

## 4. Alcance funcional mínimo

1. **Presentación / hero:** nombre, posicionamiento profesional, síntesis de valor y acciones claras para ver proyectos y contactar.
2. **Perfil:** resumen de experiencia y especialidades redactado en español natural, consistente con la evidencia.
3. **Trayectoria:** experiencia y educación, fechas conocidas y responsabilidades documentadas, organizadas de manera comprensible.
4. **Competencias:** agrupación por capacidades (desarrollo web, datos, geoespacial, etc.) basada en los insumos. Elimina barras de nivel sin sustento.
5. **Portafolio:** selección significativa y acceso al catálogo documentado, con tarjetas y un mecanismo real de exploración (por ejemplo, filtros, búsqueda, expansión o navegación a detalles). Ofrece etiquetas con tecnologías, rol o fechas solo cuando estén respaldados. Identifica los datos insuficientes sin fabricar resultados.
6. **Contacto:** un canal profesional válido de la base común. Los enlaces o acciones deben funcionar; no simules el envío de un formulario sin infraestructura real.
7. **CV imprimible:** una vista limpia y legible al imprimir/guardar como PDF desde el navegador. Debe conservar la trayectoria y los datos esenciales, sin ocultarlos detrás de interacciones. Un PDF descargable es opcional si puedes generarlo y verificarlo.
8. **SEO básico y accesibilidad:** título, descripción, estructura HTML semántica, encabezados, textos alternativos pertinentes, contraste, teclado, foco visible y reducción de movimiento. Evita la indexación de las variantes experimentales (meta robots noindex).
9. **Ejecutabilidad:** navegación, contenido y recursos sin enlaces internos rotos, errores críticos en consola ni controles de adorno.

Puedes superar este alcance con funcionalidades realmente útiles y verificadas; no agregues complejidad por exhibir tecnologías.

## 5. Integridad de datos y privacidad

Usa `02_CV_BASE_COMUN.md` como fuente factual congelada. El CV original puede aportar contexto visual, pero si una afirmación contradice la base, aplica la base y documenta la discrepancia. No actualices automáticamente fechas o años de experiencia.

No inventes cargos, contratos, instituciones, certificaciones, grados académicos, capacidades, clientes, testimonios, tecnologías por proyecto, cifras, enlaces sociales ni resultados. Parafrasea sin cambiar el significado. No conviertas una colaboración en autoría exclusiva.

Retira edad, fecha de nacimiento, dirección exacta y contacto personal innecesario. No vuelvas a publicar cifras de clientes/proyectos u horas de soporte que no estén sustentadas. Si falta información, omítela de la UI o indícala sobriamente como no documentada cuando aporte valor; lista dudas en `docs/INFORME_EJECUCION.md`. No consultes información privada para completar huecos.

Puedes reutilizar la fotografía y capturas auténticas del CV del titular para este rediseño si tienes acceso permitido. No generes una imagen que pretenda representar físicamente a Jaime ni uses capturas ficticias de productos como evidencia real. Describe procedencia y licencia/permiso de los recursos.

## 6. Libertad técnica y portabilidad

- Elige el stack que mejor resuelva el problema con el costo y complejidad necesarios. Un sitio estático bien ejecutado es tan válido como una solución con framework.
- Mantén código organizado, nombres claros y contenido fácil de modificar. Separa datos de presentación cuando sea razonable.
- Incluye dependencias y versiones reproducibles (lockfile si aplica). Evita servicios externos obligatorios y secretos.
- La aplicación debe poder ejecutarse localmente desde instrucciones precisas y compilarse, si aplica. Preferimos un artefacto estático desplegable como subruta o un servidor local claramente documentado si hay razón técnica.
- Contempla el montaje futuro del sitio en una ruta como `/e/<run-id>/`: no presupongas siempre la raíz del dominio para recursos o navegación. Documenta cómo configurar la ruta base y cualquier fallback.
- No uses el sitio de producción como backend. No envíes mensajes ni datos de prueba a personas reales.

## 7. Validación y proceso autónomo

1. **Diagnóstico:** identifica fortalezas del contenido original y deficiencias observables; elige concepto UX y arquitectura de información.
2. **Implementación:** lleva el diseño a código real. Cubre los requisitos mínimos antes de experimentar.
3. **Autoinspección visual:** si el entorno lo permite, abre la aplicación en navegador y revisa el hero, secciones y navegación a 1440×900, 390×844 y, al menos, 320 px de ancho. Revisa estados de interacción.
4. **QA:** verifica arranque limpio, build, navegación interna, filtros o detalles, contacto (sin enviar mensajes), vista de impresión, accesibilidad de teclado y fallos de consola/red. Ejecuta lint, tests y mediciones de rendimiento disponibles. Usa pruebas automatizadas donde sean útiles.
5. **Iteración:** corrige problemas detectados y vuelve a comprobar. No declares algo aprobado si no lo ejecutaste.
6. **Cierre:** documenta los resultados, decisiones, limitaciones y deja la solución lista para reproducción por otro agente.

Si no dispones de navegador o herramientas específicas, no falsifiques evidencias. Registra la comprobación como no realizada, proporciona instrucciones de validación y continúa con las demás tareas.

## 8. Entregables (dentro de tu ejecución)

- Proyecto con código fuente, archivos necesarios y dependencias reproducibles.
- `README.md`: propósito, stack con versiones, prerrequisitos, comandos literales para instalar/desarrollar/compilar/probar, puerto, ruta base y restricciones; para HTML estático indica cómo servirlo.
- `docs/INFORME_EJECUCION.md`: propuesta UX, decisiones técnicas, datos omitidos o pendientes, atribución de recursos, requisitos implementados, pruebas y resultados reales, fallos/limitaciones, acciones humanas externas (si las hubo).
- `benchmark-result.json` válido con manifestación normalizada. No inventes ninguna métrica: usa `null` si no hay evidencia. Los datos de tiempo, tokens y costo del operador/proveedor prevalecerán sobre tus estimaciones.
- `evidence/` con capturas si el entorno permite obtenerlas: `desktop-1440x900.png`, `mobile-390x844.png`, `desktop-full.png` y evidencia de impresión si está disponible, junto a log de build/pruebas. Documenta faltantes. Conserva las evidencias de tu versión final, sin generar imágenes simuladas.

Estructura esperada del manifiesto (reemplaza los valores nulos cuando conozcas valores reales; no sustituyas un modelo no informado por una suposición):

```json
{
  "schema_version": "1.0",
  "run_id": null,
  "provider": null,
  "model": null,
  "agent_tool": null,
  "reasoning_mode": null,
  "input_version": "1.0",
  "status": "complete|partial|blocked",
  "stack": [],
  "install_command": null,
  "dev_command": null,
  "build_command": null,
  "test_command": null,
  "artifact_path": null,
  "port": null,
  "base_path_supported": null,
  "started_at": null,
  "ended_at": null,
  "elapsed_seconds": null,
  "input_tokens": null,
  "output_tokens": null,
  "cached_tokens": null,
  "reasoning_tokens": null,
  "cost_usd": null,
  "cost_source": null,
  "human_interventions": null,
  "requirements": {},
  "tests": [],
  "evidence": [],
  "known_issues": []
}
```

En `status` usa exactamente uno de los valores complete, partial o blocked. En `requirements`, usa las claves hero, profile, experience_education, skills, portfolio, contact, printable_cv, seo_accessibility, runnable; valores pass, partial, fail o not_tested. En `tests`, incluye nombre, comando (si aplica), estado y evidencia relativa. Los estados son tu verificación, no una calificación comparativa.

## 9. Criterio de terminación (Definition of Done)

El trabajo solo se considera completo si existe una nueva versión ejecutable, los requisitos mínimos están implementados, el código y la documentación quedan disponibles y los errores detectados se han corregido o documentado. La terminación por límite de tiempo o bloqueo es un resultado parcial válido; no lo ocultes.

Al finalizar comunica en un resumen breve: ruta de entrega, cómo ejecutar, componentes diferenciales, pruebas realizadas y pendientes. No solicites una nueva aprobación para continuar con lo que ya estaba dentro del alcance. No te autoasignes una puntuación ni compares con otros modelos.

**Comienza ahora. Trabaja hasta entregar el producto funcional, no hasta redactar una propuesta.**
