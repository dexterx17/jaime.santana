# CV y portafolio de Jaime Santana

Nueva versión web del CV de Jaime Santana, ingeniero en sistemas computacionales e informáticos de Ambato, Ecuador. Contenido basado únicamente en la base profesional común congelada.

## Stack

| Pieza | Versión |
|---|---|
| HTML, CSS y JavaScript | Estándar web, sin framework ni build |
| Servidor local | [server.js](server.js) en Node.js ≥ 18, cero dependencias |
| Datos del portafolio | [assets/data.js](assets/data.js), separados de la presentación |

No hay dependencias que instalar ni paso de compilación: `package.json` solo declara el arranque y la prueba.

## Cómo ejecutar

Prerrequisito: Node.js 18 o superior.

```bash
node server.js
# o bien:
npm start
```

Abre http://localhost:5173/ en tu navegador. Para otro puerto: `node server.js 8080` o `PORT=8080 npm start`.

Alternativa sin Node, solo para ver el sitio: `python3 -m http.server 5173` desde esta carpeta.

## Probar

```bash
npm test
```

Ejecuta [scripts/check.js](scripts/check.js): comprueba que existan los archivos, que los recursos y anclas internas resuelvan, que el catálogo tenga 21 proyectos únicos y que estén el correo, el `noindex` y los estilos de impresión.

## Ruta base

Todos los recursos usan rutas relativas (`assets/…`, `#seccion`), así que el sitio funciona en la raíz o montado bajo una subruta como `/e/<run-id>/` sin cambiar código. Si un servidor lo expone bajo subruta, basta servir esta carpeta en esa ruta; no hay rutas absolutas que reescribir.

## Estructura

- [index.html](index.html) — hero, perfil, trayectoria, competencias, portafolio, contacto y vista de impresión.
- [assets/styles.css](assets/styles.css) — diseño responsivo (incluye 320 px) e impresión (`@media print`).
- [assets/app.js](assets/app.js) — búsqueda, filtros por temática, detalle de proyecto y navegación móvil.
- [docs/PLAN.md](docs/PLAN.md) — concepto y decisiones.
- [docs/INFORME_EJECUCION.md](docs/INFORME_EJECUCION.md) — resultados, límites y atribución de recursos.
- [benchmark-result.json](benchmark-result.json) — manifiesto de la ejecución.

## Restricciones de contenido

Solo se afirma lo documentado en [docs/02_CV_BASE_COMUN.md](docs/02_CV_BASE_COMUN.md): sin porcentajes de habilidad, sin cifras de clientes u horas, sin testimonios, sin edad, teléfono ni dirección exacta. El correo profesional publicado es sistemas@santana.ec. La página lleva `noindex` por ser una variante experimental.
