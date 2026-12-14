// @ts-check
import { defineConfig } from 'astro/config';

/**
 * Ruta base donde se montará el sitio.
 *
 * - Sin la variable (o vacía, o "/"): el sitio se publica en la raíz del dominio.
 * - Con BASE_PATH=/e/<run-id>: el sitio se publica en esa subruta.
 *
 * Ejemplo:
 *   BASE_PATH=/e/demo-01 npm run build
 *
 * Los enlaces de navegación son anclas (#seccion), por lo que funcionan igual
 * en la raíz que en cualquier subruta.
 */
const rawBase = process.env.BASE_PATH?.trim() ?? '';
const normalized = rawBase.replace(/^\/+|\/+$/g, '');
const base = normalized === '' ? '/' : `/${normalized}/`;

/**
 * Directorio de salida. Se puede cambiar con OUT_DIR (lo usan las pruebas para
 * compilar una variante con ruta base sin sobrescribir `dist/`).
 */
const outDir = process.env.OUT_DIR?.trim() || './dist';

export default defineConfig({
  output: 'static',
  base,
  // BASE_URL termina siempre en "/" para poder concatenar recursos públicos.
  trailingSlash: 'always',
  outDir,
  // Sitio de una sola página: los estilos viajan dentro del documento y se evita
  // una solicitud que bloquea el renderizado.
  build: {
    inlineStylesheets: 'always',
  },
});
