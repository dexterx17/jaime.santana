# CV y portafolio web de Jaime Santana

Nueva versión del CV y portafolio de Jaime Santana, ingeniero de sistemas y desarrollador de
software (Ambato, Ecuador). Es un **sitio estático de una página** con portafolio explorable y una
vista imprimible de dos páginas.

El contenido sale de una sola fuente factual: [`docs/02_CV_BASE_COMUN.md`](docs/02_CV_BASE_COMUN.md).
Los criterios de la ejecución, las decisiones tomadas y las pruebas realizadas están en
[`docs/INFORME_EJECUCION.md`](docs/INFORME_EJECUCION.md).

## Ubicación del experimento

| Elemento | Valor |
|---|---|
| Rama | `experimentos/glm-5.4-base` |
| Carpeta | `e/cv-benchmark-20261211-002/` |
| Identificador de ejecución | `cv-benchmark-20261211-002` |
| Agente y modelo | OpenCode · proveedor `opencode-go` · modelo `glm-5.4` |

Todos los comandos de este README se ejecutan desde dentro de la carpeta del experimento.

El artefacto `dist/` está versionado y compilado para servirse en `/e/cv-benchmark-20261211-002/`.
Para publicarlo, copie el **contenido** de `dist/` a ese directorio del servidor web.

## Stack

| Pieza | Versión | Uso |
|---|---|---|
| Node.js | 22.23.4 (mínimo 22.23.4) | Entorno de ejecución |
| npm | 10.9.9 | Gestor de paquetes |
| [Astro](https://astro.build) | 7.5.0 | Generador del sitio estático |
| sharp | 0.35.6 | Optimización de imágenes en la compilación (dependencia de Astro) |
| Fraunces Variable, IBM Plex Sans, IBM Plex Mono | 5.3.1 / 5.3.1 / 5.3.2 (paquetes Fontsource) | Tipografías incluidas en el proyecto (licencia OFL-1.1) |
| TypeScript | 5.9.3 | Tipos (`astro check`) |
| @astrojs/check | 0.9.12 | Diagnósticos de tipos y plantillas |
| Playwright | 1.66.0 | Pruebas automatizadas en navegador |
| axe-core | 4.14.1 | Revisión automática de accesibilidad |
| Google Chrome | 141 (el instalado en el sistema) | Navegador usado por las pruebas |

No hay framework de interfaz, backend, base de datos ni servicios externos en tiempo de ejecución.
La página no carga recursos de terceros.

## Estructura

```
src/
  data/cv.ts            Datos del CV (único lugar para editar contenido)
  pages/index.astro     Página única y mejoras progresivas (menú, búsqueda, filtros, visor)
  layouts/Base.astro    Documento HTML, metadatos y tipografías
  components/           Cabecera, hero, perfil, trayectoria, competencias, portafolio, contacto…
  styles/global.css     Estilos, incluida la maqueta de impresión
  assets/img/           Retrato y miniaturas originales
public/favicon.svg
tests/
  run.mjs               Suite de verificación (npm test)
  serve.mjs             Servidor estático de pruebas, con soporte de ruta base
  shots.mjs             Capturas rápidas para revisión visual
docs/                   Base común, prompt maestro, plan e informe de ejecución
evidence/               Capturas, PDF y registros generados por las pruebas
dist/                   Artefacto compilado y versionado (ruta base /e/cv-benchmark-20261211-002/)
benchmark-result.json   Manifiesto normalizado de la ejecución
```

## Prerrequisitos

- Node.js 22.23.4 o posterior y npm 10.9 o posterior.
- Google Chrome instalado para ejecutar las pruebas. Si no está, instale el Chromium de Playwright
  con `npx playwright install chromium` y use `BROWSER_CHANNEL=bundled npm test`.
- Opcional: `poppler-utils` (`pdfinfo`, `pdftotext`, `pdftoppm`) para revisar el PDF generado. Sin
  estas herramientas esa revisión queda marcada como no realizada.

## Comandos

```bash
# 1. Instalar dependencias (reproducible con package-lock.json)
npm ci

# 2. Desarrollar con recarga automática en http://localhost:4321/
npm run dev

# 3. Revisar tipos y plantillas
npm run check

# 4. Compilar el sitio estático en dist/
npm run build

# 5. Servir el artefacto compilado en http://localhost:4321/e/cv-benchmark-20261211-002/
#    (se indica la misma ruta base con la que se compiló)
BASE_PATH=/e/cv-benchmark-20261211-002 npm run preview

# 6. Ejecutar la verificación completa (compila, prueba y actualiza evidence/)
npm test

# 7. Recompilar el artefacto versionado para su ruta base
#    (npm test recompila dist/ para la raíz; este comando lo deja como se versionó)
BASE_PATH=/e/cv-benchmark-20261211-002 npm run build
```

> `dist/` está versionado. Si ejecuta `npm test` o `npm run build` a secas, `dist/` cambiará
> (quedará compilado para la raíz) y git lo mostrará como modificado. Use el comando 7 para
> restaurarlo.

`npm run dev` y `npm run preview` usan el puerto **4321**. Las pruebas usan puertos aleatorios
locales y no requieren abrir ninguno.

> **Atención:** en Astro 7, `npm run dev` y `npm run preview` arrancan el servidor **en segundo
> plano** y el comando termina en cuanto está listo; el servidor sigue activo. Para detenerlo use
> `npx astro dev stop` o `npx astro preview stop`. Para ver su estado o su registro:
> `npx astro dev status`, `npx astro dev logs` (o los equivalentes con `preview`).

## Servir el artefacto estático

`dist/` es HTML (con los estilos incluidos en el documento), JavaScript, imágenes y fuentes: cualquier
servidor de archivos estáticos lo sirve. No hace falta Node.js en el servidor.

> **Compresión:** habilite gzip o Brotli en el servidor. El documento inicial pesa unos 120 KB sin
> comprimir y cerca de 24 KB comprimido; las imágenes y las fuentes ya vienen optimizadas.

El `dist/` versionado está compilado para servirse en **`/e/cv-benchmark-20261211-002/`**: sus
recursos llevan ese prefijo, así que no funciona si se sirve desde la raíz.

```bash
# Opción A: previsualización de Astro (se queda en segundo plano; se detiene con «npx astro preview stop»)
BASE_PATH=/e/cv-benchmark-20261211-002 npm run preview
#    → http://localhost:4321/e/cv-benchmark-20261211-002/

# Opción B: el servidor mínimo incluido en las pruebas (directorio, ruta base y puerto)
node tests/serve.mjs dist /e/cv-benchmark-20261211-002 8080
#    → http://localhost:8080/e/cv-benchmark-20261211-002/

# Opción C: si necesita servirlo desde la raíz, recompílelo sin ruta base
npm run build && npx serve dist
```

En Apache o Nginx, copie el **contenido** de `dist/` al directorio del servidor que corresponda a
la ruta base, en este caso `/e/cv-benchmark-20261211-002/`.

## Ruta base (subruta)

Por defecto el sitio se publica en la raíz del dominio. Para montarlo en una subruta, defina
`BASE_PATH` al compilar:

```bash
BASE_PATH=/e/demo-01 npm run build
```

- El valor debe empezar por `/`. Se admiten `/e/demo-01` y `/e/demo-01/`.
- **Ruta base:** todos los recursos (JavaScript, imágenes, fuentes y favicon) quedan con ese
  prefijo. Los estilos viajan dentro del propio documento HTML.
- La navegación interna usa anclas (`#perfil`, `#proyectos`…), por lo que funciona igual en la raíz
  o en cualquier subruta.
- **Fallback:** sin la variable, o con un valor vacío o `/`, el sitio se compila para la raíz.
- Para previsualizar un artefacto compilado con ruta base, ejecute `npm run preview` con el mismo
  valor de `BASE_PATH`.

Para comprobarlo en local sin tocar `dist/`:

```bash
BASE_PATH=/e/demo OUT_DIR=/tmp/cv-subruta npm run build
node tests/serve.mjs /tmp/cv-subruta /e/demo 8080
# Abrir http://localhost:8080/e/demo/
```

`npm test` hace esta comprobación de forma automática y guarda el resultado en
`evidence/base-path-build.log` y `evidence/base-path-desktop.png`.

## Editar el contenido

- **Texto, periodos, competencias y proyectos:** edite `src/data/cv.ts`. Los cambios se reflejan en
  la pantalla y en la versión imprimida.
- **Retrato y miniaturas:** sustituya los archivos de `src/assets/img/`. El nombre de cada miniatura
  se indica en la propiedad `image` de cada proyecto.
- **Colores, tipografía y maqueta:** variables al inicio de `src/styles/global.css`.

## Restricciones y decisiones importantes

- **No indexación:** la página incluye `<meta name="robots" content="noindex, nofollow">` porque es
  una variante experimental. Quítelo solo cuando se publique como sitio definitivo.
- **Sin formulario de contacto:** el contacto es el correo `sistemas@santana.ec` (enlace `mailto:`
  y botón para copiar). No se envían datos a ningún servicio.
- **Información no documentada:** los proyectos que solo tienen nombre en la fuente se muestran como
  «Sin ficha documentada». No se asignan años, tecnologías, roles ni resultados sin respaldo.
- **Sin JavaScript:** el contenido completo y la navegación siguen siendo accesibles; solo dejan de
  estar disponibles la búsqueda, los filtros, el visor de miniaturas, el copiado del correo y el
  menú plegable.
- **Impresión:** use el botón «Imprimir / PDF» o «Imprimir o guardar en PDF» del navegador
  (A4, dos páginas).

## Atribución de recursos

| Recurso | Procedencia | Permiso o licencia |
|---|---|---|
| Retrato y 21 miniaturas de proyectos | Sitio CV original `https://jaime.santana.ec/assets/img/…`, descargados el 11 de diciembre de 2026 sin modificar | Recursos del titular, autorizados para este rediseño por la base común (apartado «Recursos visuales») |
| Fraunces | Paquete `@fontsource-variable/fraunces` | SIL Open Font License 1.1 |
| IBM Plex Sans y IBM Plex Mono | Paquetes `@fontsource/ibm-plex-sans` y `@fontsource/ibm-plex-mono` | SIL Open Font License 1.1 |
| Curvas de nivel, iconos y favicon | Generados o dibujados para este proyecto | Sin restricción |

El motivo de curvas de nivel es decorativo y generado a partir de un terreno sintético: no
representa un mapa ni una ubicación real.
