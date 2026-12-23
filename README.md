# CV Jaime Santana — Rediseño web («Cuaderno de ingeniería»)

Nueva versión funcional del CV y portafolio web de **Jaime Santana**,
ingeniero en sistemas de Ambato, Ecuador. Implementación autónoma según
[`docs/01_PROMPT_MAESTRO_CV_AUTONOMO.md`](docs/01_PROMPT_MAESTRO_CV_AUTONOMO.md),
con contenido ceñido a [`docs/02_CV_BASE_COMUN.md`](docs/02_CV_BASE_COMUN.md) v1.0.

## Stack

- HTML5 + CSS3 + JavaScript vanilla, sin frameworks ni dependencias.
- Sin build, sin backend, sin servicios externos obligatorios.
- Versiones: solo se necesita un navegador moderno y Python 3 (o cualquier
  servidor estático) para servir el sitio.

## Estructura

```text
index.html              Página única: hero, perfil, trayectoria, competencias,
                        portafolio (21 proyectos), servicios, contacto
assets/css/styles.css   Estilos: responsive, movimiento reducido, impresión
assets/js/app.js        Datos de contexto + filtros, búsqueda, diálogo, mailto
assets/img/jaime.jpg    Fotografía auténtica del titular (sitio original)
assets/img/portfolio/   21 capturas auténticas del sitio original
docs/                   Prompt, base común, plan e informe de ejecución
evidence/               Capturas y logs de QA de la versión final
benchmark-result.json   Manifiesto normalizado de la ejecución
```

## Uso

Servir la carpeta con cualquier servidor estático y abrir en el navegador:

```sh
cd /var/www/html/jaime.santana
python3 -m http.server 8471
# abrir http://localhost:8471/
```

También funciona abriendo `index.html` directamente (`file://`) y montado
bajo una subruta como `/e/<run-id>/`: todas las referencias son relativas
(`./assets/...`), sin suposición de raíz de dominio.

| Aspecto        | Valor                                                       |
| -------------- | ----------------------------------------------------------- |
| Instalar       | Nada (sin dependencias)                                     |
| Desarrollar    | `python3 -m http.server 8471`                               |
| Compilar       | No aplica (artefacto = esta carpeta)                        |
| Probar         | `cd tests && npm install --no-save jsdom && node qa-dom.js` |
| Puerto doc.    | 8471                                                        |
| Ruta base      | Cualquiera; recursos relativos, sin fallback necesario      |

## Decisiones resumidas

- Portafolio con buscador (insensible a tildes), 5 filtros temáticos
  honestos y diálogo de detalle; lo no documentado se marca, no se inventa.
- Contacto real: `mailto:sistemas@santana.ec`, botón de copiar y formulario
  que compone el mensaje en el correo del visitante (no simula envíos).
- Vista de impresión limpia (CV en papel/PDF) con catálogo compacto.
- `meta robots: noindex` por ser variante experimental.

## Restricciones conocidas

- Chrome/Chromium no arranca en este entorno; la inspección visual se hizo
  con Firefox headless y la lógica con jsdom. Detalle en el informe.
- Sin acceso a geckodriver/Selenium: no hubo clics reales automatizados;
  filtros, diálogo y formulario se probaron en DOM real + revisión visual.
