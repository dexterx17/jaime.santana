import { test, expect } from '@playwright/test';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';

const dist = resolve(process.cwd(), 'dist');
const PREFIX = '/e/demo-run';
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
};

test.describe('Montaje en subruta /e/<run-id>/', () => {
  let server;
  let base;

  test.beforeAll(async () => {
    server = createServer(async (req, res) => {
      try {
        const url = decodeURIComponent((req.url ?? '/').split('?')[0]);
        if (!url.startsWith(PREFIX)) {
          res.writeHead(404).end('outside prefix');
          return;
        }
        let relative = url.slice(PREFIX.length) || '/';
        if (relative === '/') relative = '/index.html';
        const file = normalize(join(dist, relative));
        if (!file.startsWith(dist)) {
          res.writeHead(403).end('forbidden');
          return;
        }
        const data = await readFile(file);
        res.writeHead(200, { 'Content-Type': mime[extname(file)] ?? 'application/octet-stream' });
        res.end(data);
      } catch {
        res.writeHead(404).end('not found');
      }
    });
    await new Promise((resolveListen) => server.listen(0, '127.0.0.1', resolveListen));
    base = `http://127.0.0.1:${server.address().port}${PREFIX}/`;
  });

  test.afterAll(async () => {
    await new Promise((resolveClose) => server.close(resolveClose));
  });

  test('HTML y CSS compilados no usan rutas absolutas de raíz', async () => {
    const index = await readFile(join(dist, 'index.html'), 'utf8');
    const cv = await readFile(join(dist, 'cv.html'), 'utf8');
    const rootRelative = /(?:src|href)="\/(?!\/)/;
    expect(rootRelative.test(index)).toBe(false);
    expect(rootRelative.test(cv)).toBe(false);
    expect(existsSync(join(dist, 'assets', 'cv-jaime-santana.pdf'))).toBe(true);
  });

  test('la aplicación funciona bajo subruta: recursos, ficha, PDF y CV', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(`http ${r.status()}: ${r.url()}`);
    });
    page.on('requestfailed', (r) => errors.push(`failed: ${r.url()}`));

    await page.goto(base, { waitUntil: 'networkidle' });
    await expect(page).toHaveTitle(/Jaime Santana/);
    await expect(page.locator('[data-project-card]')).toHaveCount(21);

    await page.waitForFunction(() => Array.from(document.images).filter((i) => i.getAttribute('src')).every((i) => i.complete && i.naturalWidth > 0));

    await page.locator('[data-project-open="petgis"]').click();
    await expect(page.locator('#project-dialog')).toBeVisible();
    await page.waitForFunction(() => {
      const img = document.querySelector('[data-dialog-image]');
      return img && img.complete && img.naturalWidth > 0;
    });
    await page.keyboard.press('Escape');

    const cvResponse = await page.request.get(new URL('cv.html', base).href);
    expect(cvResponse.status()).toBe(200);
    const pdfResponse = await page.request.get(new URL('assets/cv-jaime-santana.pdf', base).href);
    expect(pdfResponse.status()).toBe(200);

    await page.goto(new URL('cv.html', base).href, { waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toHaveText('Jaime Santana');
    await expect(page.locator('.cv-toolbar__back')).toHaveAttribute('href', './');
    expect(errors).toEqual([]);
  });
});
