import http from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf',
};

/**
 * Servidor estático mínimo para las pruebas (sin dependencias).
 *
 * Si `basePath` no es "/", simula que el sitio está montado en una subruta:
 * por ejemplo `/e/demo/` sirve el contenido de `root`.
 *
 * @param {{ root: string, basePath?: string, port?: number, host?: string }} options
 */
export function serveStatic({ root, basePath = '/', port = 0, host = '127.0.0.1' }) {
  const base = basePath === '/' ? '/' : `/${basePath.replace(/^\/+|\/+$/g, '')}/`;
  const rootAbs = resolve(root);
  const notFound = (res) => {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('404');
  };

  const server = http.createServer((req, res) => {
    const url = new URL(req.url ?? '/', `http://${req.headers.host ?? host}`);
    let pathname;
    try {
      pathname = decodeURIComponent(url.pathname);
    } catch {
      notFound(res);
      return;
    }
    if (!pathname.startsWith(base)) {
      notFound(res);
      return;
    }
    let relative = pathname.slice(base.length);
    if (relative === '' || relative.endsWith('/')) relative += 'index.html';
    const file = normalize(join(rootAbs, relative));
    if (!file.startsWith(rootAbs) || !existsSync(file) || !statSync(file).isFile()) {
      notFound(res);
      return;
    }
    res.writeHead(200, {
      'content-type': MIME[extname(file).toLowerCase()] ?? 'application/octet-stream',
      // "no-cache" permite volver a usar la página desde la caché de navegación
      // (a diferencia de "no-store", que invalida esa comprobación de rendimiento).
      'cache-control': 'no-cache',
    });
    createReadStream(file).pipe(res);
  });

  return new Promise((resolvePromise, reject) => {
    server.once('error', reject);
    server.listen(port, host, () => {
      const address = server.address();
      resolvePromise({
        server,
        port: address.port,
        url: `http://${host}:${address.port}${base}`,
      });
    });
  });
}

// Modo de línea de comandos:
//   node tests/serve.mjs [directorio] [ruta-base] [puerto]
// Ejemplo (simula el sitio montado en /e/demo/):
//   node tests/serve.mjs dist /e/demo 8080
if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) {
  const [directory = 'dist', basePath = '/', portArg = '4321'] = process.argv.slice(2);
  const site = await serveStatic({ root: directory, basePath, port: Number(portArg) });
  console.log(`Sirviendo ${directory} en ${site.url} (Ctrl+C para detener)`);
}
