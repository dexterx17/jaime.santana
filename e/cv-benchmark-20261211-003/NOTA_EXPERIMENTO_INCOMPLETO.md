# Nota de interrupción — Experimento `cv-benchmark-20261211-003`

> **Estado: PARCIAL / NO COMPLETADO.**
> Este experimento **no se pudo completar debido a la intermitencia del proveedor NVIDIA**.

- **Modelo:** GLM-5.3 Flash · **Rama:** `experimentos/glm-5.3-flash`
- **Proveedor:** NVIDIA (servicio intermitente)
- **Inicio de ejecución:** 2026-12-14T06:12:21Z
- **Archivo y cierre documental mínimo:** 2026-12-22T20:19:43Z

## Motivo

La sesión del agente se interrumpió y reinició repetidamente por la intermitencia del
proveedor NVIDIA durante toda la ejecución (incluida la pérdida de directorios temporales
de trabajo). Eso impidió cerrar el ciclo completo de pulido visual, auditoría y entrega
en una ejecución continua. El 2026-12-22 el operador indicó archivar el experimento como
parcial, moverlo a la ubicación estándar (`e/<run-id>/`) y dejar esta nota.

## Qué sí quedó implementado y verificado

- Sitio estático completo y ejecutable: hero, perfil, trayectoria (experiencia y
  educación), capacidades agrupadas sin porcentajes, portafolio con los 21 proyectos de la
  base común (búsqueda + filtros + diálogo de detalle), contacto por correo (mailto y
  copiar dirección), vista imprimible, SEO básico con `noindex`, accesibilidad y
  movimiento reducido.
- Comprobaciones estáticas: `node tests/checks.mjs` → **44 OK, 0 fallos**
  (`evidence/static-checks.log`).
- QA en navegador real (Chromium vía playwright-core): **18/18 checks OK**, 0 errores de
  consola, 0 recursos rotos (`evidence/qa-browser.log`, `evidence/qa-report.json`).
- Evidencias en `evidence/`: capturas 1440×900, 390×844, 320 px, página completa,
  diálogo, menú móvil, portafolio móvil, emulación de impresión y subruta `/e/<run-id>/`.

## Qué quedó pendiente o limitado

- `README.md`, `docs/INFORME_EJECUCION.md` y `benchmark-result.json` se completaron de
  forma **mínima** al archivar el experimento para que la variante sea evaluable
  (`status: "partial"`); no hubo una pasada final de pulido ni auditoría Lighthouse/axe.
- No se generó un PDF descargable (opcional); la impresión se verificó con emulación de
  medios `print` del navegador.
- Años, tecnologías, clientes y resultados por proyecto se omitieron deliberadamente
  porque la base común v1.0 no los registra.

## Cómo revisarlo

Desde `e/cv-benchmark-20261211-003/`:

```bash
python3 -m http.server 4173
# abrir http://localhost:4173/
node tests/checks.mjs
```
