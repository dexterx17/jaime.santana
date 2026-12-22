/**
 * Captura evidencias reales del artefacto compilado (dist/) servido localmente.
 * Salidas en evidence/: capturas requeridas, estados interactivos, PDF y métricas.
 * Uso: npm run evidence
 */
import { chromium } from '@playwright/test';
import { createServer } from 'node:http';
import { readFile, mkdir, copyFile, writeFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, resolve, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';

const root = resolve(process.cwd());
const dist = join(root, 'dist');
const evidenceDir = join(root, 'evidence');
await mkdir(evidenceDir, { recursive: true });

console.log('1/5 Compilando el artefacto…');
const buildOutput = execFileSync('npm', ['run', 'build'], { cwd: root, encoding: 'utf8' });
await writeFile(join(evidenceDir, 'build.log'), buildOutput, 'utf8');

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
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
const base = `http://127.0.0.1:${server.address().port}`;
console.log(`2/5 Sirviendo dist/ en ${base}`);

const executablePath = ['/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => existsSync(p));
const browser = await chromium.launch({
  ...(executablePath ? { executablePath } : {}),
  args: ['--no-sandbox'],
});

const log = { base, capturedAt: new Date().toISOString(), pages: {}, errors: [] };

async function openPage(context, path, options = {}) {
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
  });
  page.on('requestfailed', (req) => errors.push(`requestfailed: ${req.url()}`));
  page.on('response', (res) => {
    if (res.status() >= 400) errors.push(`http ${res.status()}: ${res.url()}`);
  });
  await page.addInitScript(() => {
    window.__perf = { lcp: null, cls: 0 };
    try {
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) window.__perf.lcp = last.startTime;
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) window.__perf.cls += entry.value;
        }
      }).observe({ type: 'layout-shift', buffered: true });
    } catch {
      /* APIs opcionales */
    }
  });
  await page.goto(`${base}${path}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(options.wait ?? 700);
  return { page, errors };
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.max(300, window.innerHeight * 0.7);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 250));
  });
}

async function collectPerf(page) {
  return page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    const resources = performance.getEntriesByType('resource');
    const paint = performance.getEntriesByType('paint');
    const sum = (arr, key) => arr.reduce((acc, item) => acc + (item[key] || 0), 0);
    return {
      domContentLoadedMs: nav ? Math.round(nav.domContentLoadedEventEnd) : null,
      loadEventMs: nav ? Math.round(nav.loadEventEnd) : null,
      fcpMs: paint.find((p) => p.name === 'first-contentful-paint')?.startTime ?? null,
      lcpMs: window.__perf?.lcp ? Math.round(window.__perf.lcp) : null,
      cls: window.__perf?.cls != null ? Number(window.__perf.cls.toFixed(4)) : null,
      resourceCount: resources.length,
      transferBytes: Math.round((nav?.transferSize ?? 0) + sum(resources, 'transferSize')),
      decodedBytes: Math.round((nav?.decodedBodySize ?? 0) + sum(resources, 'decodedBodySize')),
      htmlBytes: nav?.decodedBodySize ?? null,
      resources: resources.map((r) => ({
        name: r.name.split('/').pop(),
        type: r.initiatorType,
        transferBytes: Math.round(r.transferSize || 0),
        durationMs: Math.round(r.duration || 0),
      })),
    };
  });
}

/* ---------- Escritorio ---------- */
console.log('3/5 Capturando escritorio, estados y CV…');
const desktopContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const desktop = await openPage(desktopContext, '/', { wait: 1000 });
await desktop.page.waitForFunction(() =>
  Array.from(document.images).filter((i) => i.getAttribute('src')).every((i) => i.complete && i.naturalWidth > 0)
);
await desktop.page.screenshot({ path: join(evidenceDir, 'desktop-1440x900.png') });
await scrollThrough(desktop.page);
await desktop.page.screenshot({ path: join(evidenceDir, 'desktop-full.png'), fullPage: true });
log.pages.homeDesktop = await collectPerf(desktop.page);

// Estado de filtro
await desktop.page.locator('#proyectos').scrollIntoViewIfNeeded();
await desktop.page.locator('[data-filter="turismo"]').click();
await desktop.page.waitForTimeout(350);
await desktop.page.locator('#proyectos').screenshot({ path: join(evidenceDir, 'portfolio-filtro-turismo.png') });

// Ficha de proyecto abierta (volviendo al catálogo completo)
await desktop.page.locator('[data-filter="todos"]').click();
await desktop.page.locator('[data-project-open="red-hidrometeorologica"]').click();
await desktop.page.waitForTimeout(350);
await desktop.page.screenshot({ path: join(evidenceDir, 'proyecto-dialogo.png') });
await desktop.page.keyboard.press('Escape');

// Captura de impresión de la portada
await desktop.page.emulateMedia({ media: 'print' });
await desktop.page.screenshot({ path: join(evidenceDir, 'portada-impresion.png'), fullPage: true });
await desktop.page.emulateMedia({ media: 'screen' });

// CV imprimible (pantalla y medio impreso)
const cv = await openPage(desktopContext, '/cv.html', { wait: 600 });
await cv.page.screenshot({ path: join(evidenceDir, 'cv-imprimible.png'), fullPage: true });
log.pages.cvDesktop = await collectPerf(cv.page);
await cv.page.emulateMedia({ media: 'print' });
await cv.page.screenshot({ path: join(evidenceDir, 'cv-impresion.png'), fullPage: true });
log.errors.push(...desktop.errors, ...cv.errors);
await cv.page.close();
await desktop.page.close();
await desktopContext.close();

/* ---------- Móvil 390×844 ---------- */
const mobileContext = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
const mobile = await openPage(mobileContext, '/', { wait: 1000 });
await mobile.page.screenshot({ path: join(evidenceDir, 'mobile-390x844.png') });
await scrollThrough(mobile.page);
await mobile.page.screenshot({ path: join(evidenceDir, 'mobile-full.png'), fullPage: true });
log.pages.homeMobile = await collectPerf(mobile.page);

await mobile.page.locator('[data-nav-toggle]').click();
await mobile.page.waitForTimeout(250);
await mobile.page.screenshot({ path: join(evidenceDir, 'mobile-menu.png') });
await mobile.page.keyboard.press('Escape');
await mobile.page.close();
await mobileContext.close();

/* ---------- Móvil mínimo 320 ---------- */
const narrowContext = await browser.newContext({
  viewport: { width: 320, height: 640 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
const narrow = await openPage(narrowContext, '/', { wait: 800 });
await narrow.page.screenshot({ path: join(evidenceDir, 'mobile-320x640.png') });
const narrowMetrics = await narrow.page.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
}));
log.pages.home320 = narrowMetrics;
log.errors.push(...mobile.errors, ...narrow.errors);
await narrow.page.close();
await narrowContext.close();

/* ---------- PDF y evidencias de impresión ---------- */
console.log('4/5 Copiando PDF y renderizando evidencia de impresión…');
const pdfPath = join(root, 'public', 'assets', 'cv-jaime-santana.pdf');
if (!existsSync(pdfPath)) {
  throw new Error('Falta public/assets/cv-jaime-santana.pdf: ejecuta npm run test:pdf antes de npm run evidence');
}
await copyFile(pdfPath, join(evidenceDir, 'cv-jaime-santana.pdf'));
const pdfInfo = execFileSync('pdfinfo', [join(evidenceDir, 'cv-jaime-santana.pdf')], { encoding: 'utf8' });
log.pdf = {
  bytes: (await stat(join(evidenceDir, 'cv-jaime-santana.pdf'))).size,
  pages: Number((pdfInfo.match(/^Pages:\s+(\d+)/m) ?? [])[1] ?? NaN),
  pageSize: (pdfInfo.match(/^Page size:\s+(.+)$/m) ?? [])[1] ?? null,
};
try {
  execFileSync('pdftoppm', ['-png', '-r', '110', '-singlefile', join(evidenceDir, 'cv-jaime-santana.pdf'), join(evidenceDir, 'cv-pdf-pagina')]);
  log.pdf.renderedPage = 'cv-pdf-pagina.png';
} catch {
  log.pdf.renderedPage = null;
}

log.performanceDesktop = log.pages.homeDesktop;
await writeFile(join(evidenceDir, 'capture-log.json'), JSON.stringify(log, null, 2), 'utf8');

await browser.close();
server.close();

console.log('5/5 Evidencias Guardadas en evidence/');
console.log(JSON.stringify({ errors: log.errors, perf: { desktop: log.pages.homeDesktop, mobile: log.pages.homeMobile }, pdf: log.pdf }, null, 2));
if (log.errors.length) process.exitCode = 1;
