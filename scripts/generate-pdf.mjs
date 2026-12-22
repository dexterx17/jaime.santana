/**
 * Genera public/assets/cv-jaime-santana.pdf a partir de la vista imprimible cv.html.
 * Requiere haber ejecutado `npm run build` (este script lo hace por ti).
 * Sirve dist/ en un puerto efímero para respetar rutas relativas y la base configurable.
 */
import { chromium } from '@playwright/test';
import { createServer } from 'node:http';
import { readFile, mkdir, copyFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, resolve, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';

const root = resolve(process.cwd());
const dist = join(root, 'dist');

console.log('1/3 Compilando el sitio…');
execFileSync('npm', ['run', 'build'], { stdio: 'inherit', cwd: root });

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
};

const server = createServer(async (req, res) => {
  try {
    const urlPath = decodeURIComponent((req.url ?? '/').split('?')[0]);
    const relative = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
    const filePath = normalize(join(dist, relative));
    if (!filePath.startsWith(dist)) {
      res.writeHead(403).end('Forbidden');
      return;
    }
    const data = await readFile(filePath);
    res.writeHead(200, { 'Content-Type': mime[extname(filePath)] ?? 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found');
  }
});

await new Promise((resolveListen) => server.listen(0, '127.0.0.1', resolveListen));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}`;
console.log(`2/3 Sirviendo dist/ en ${baseUrl}`);

const executablePath = ['/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => existsSync(p));
const browser = await chromium.launch({
  ...(executablePath ? { executablePath } : {}),
  args: ['--no-sandbox'],
});
const page = await browser.newPage({ viewport: { width: 1200, height: 1400 } });
const errors = [];
page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
});

await page.goto(`${baseUrl}/cv.html`, { waitUntil: 'networkidle' });
await page.emulateMedia({ media: 'print' });
await page.evaluate(() => document.fonts.ready);

const publicPdf = join(root, 'public', 'assets', 'cv-jaime-santana.pdf');
const distPdf = join(dist, 'assets', 'cv-jaime-santana.pdf');
await mkdir(join(root, 'public', 'assets'), { recursive: true });
await mkdir(join(dist, 'assets'), { recursive: true });

await page.pdf({
  path: publicPdf,
  format: 'A4',
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: '0mm', bottom: '0mm', left: '0mm', right: '0mm' },
});

await copyFile(publicPdf, distPdf);
await browser.close();
server.close();

const { size } = await stat(publicPdf);
console.log(`3/3 PDF generado: ${publicPdf} (${(size / 1024).toFixed(1)} KB)`);
if (errors.length) {
  console.error('Errores detectados durante la generación:', errors);
  process.exitCode = 1;
}
