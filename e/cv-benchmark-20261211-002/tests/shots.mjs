// Utilidad de desarrollo: capturas rápidas de `dist/` para revisión visual.
// Uso: node tests/shots.mjs [directorio-de-salida]
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium } from 'playwright';
import { serveStatic } from './serve.mjs';

const out = resolve(process.argv[2] ?? '/tmp/opencode/cv-shots');
await mkdir(out, { recursive: true });

const site = await serveStatic({ root: 'dist' });
const browser = await chromium.launch({ channel: 'chrome' });
const DESKTOP = { width: 1440, height: 900 };
const MOBILE = { width: 390, height: 844 };

async function open(viewport) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(String(error)));
  await page.goto(site.url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(4200); // deja terminar la animación de las curvas de nivel
  return { context, page, errors };
}

/** Recorre la página para disparar las animaciones de aparición. */
async function settle(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((done) => setTimeout(done, 160));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await page.waitForTimeout(1200);
}

// Escritorio
{
  const { context, page, errors } = await open(DESKTOP);
  await page.screenshot({ path: `${out}/desktop-1440x900.png` });
  await settle(page);
  await page.screenshot({ path: `${out}/desktop-full.png`, fullPage: true });
  for (const id of ['perfil', 'trayectoria', 'competencias', 'proyectos', 'contacto']) {
    await page.locator(`#${id}`).screenshot({ path: `${out}/desktop-${id}.png` });
  }
  console.log(`escritorio${errors.length ? ` — errores de consola: ${errors.join(' | ')}` : ''}`);
  await context.close();
}

// Móvil
{
  const { context, page, errors } = await open(MOBILE);
  await page.screenshot({ path: `${out}/mobile-390x844.png` });
  await settle(page);
  await page.screenshot({ path: `${out}/mobile-390-full.png`, fullPage: true });
  await page.locator('[data-menu-toggle]').click();
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${out}/mobile-menu-open.png` });
  console.log(`móvil${errors.length ? ` — errores de consola: ${errors.join(' | ')}` : ''}`);
  await context.close();
}

// Ancho mínimo
{
  const { context, page } = await open({ width: 320, height: 700 });
  await page.screenshot({ path: `${out}/mobile-320.png` });
  await context.close();
}

await browser.close();
site.server.close();
console.log(`Capturas en ${out}`);
