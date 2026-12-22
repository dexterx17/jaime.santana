/* ============================================================
   QA en navegador real (Chromium vía playwright-core)
   Requiere: npm i playwright-core  (dependencia solo de QA, no del sitio)
   Uso: node tests/browser-qa.mjs
   Variables opcionales: CV_ROOT (raíz del experimento), CHROME_BIN
   Genera evidencias en evidence/ y evidence/qa-report.json.
   ============================================================ */
import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, cpSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = process.env.CV_ROOT || join(dirname(fileURLToPath(import.meta.url)), '..');
const EV = join(ROOT, 'evidence');
const PORT = 4173;
const BASE = `http://localhost:${PORT}/`;
const CHROME = process.env.CHROME_BIN || `${process.env.HOME}/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`;
const RUN_ID = ROOT.split('/').filter(Boolean).pop();
const BASETEST = '/tmp/opencode/basetest';

mkdirSync(EV, { recursive: true });
rmSync(BASETEST, { recursive: true, force: true });
mkdirSync(join(BASETEST, 'e', RUN_ID), { recursive: true });
for (const item of ['index.html', 'assets']) {
  cpSync(join(ROOT, item), join(BASETEST, 'e', RUN_ID, item), { recursive: true });
}

const server = spawn('python3', ['-m', 'http.server', String(PORT), '--directory', ROOT, '--bind', '127.0.0.1'], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 900));

const resultados = { fecha: new Date().toISOString(), base: BASE, consola: [], red: [], checks: [] };
const check = (n, cond, detalle) => { resultados.checks.push({ n, ok: !!cond, detalle: detalle ?? null }); console.log((cond ? '  ✓ ' : '  ✗ ') + n + (detalle ? ' — ' + detalle : '')); };

const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox', '--force-color-profile=srgb'] });

async function nuevaPag(ops = {}) {
  const ctx = await browser.newContext(ops);
  const page = await ctx.newPage();
  page.on('console', m => { if (m.type() === 'error') resultados.consola.push(m.text()); });
  page.on('pageerror', e => resultados.consola.push('pageerror: ' + e.message));
  page.on('requestfailed', r => resultados.red.push(r.url() + ' :: ' + (r.failure()?.errorText || '')));
  page.on('response', r => { if (r.status() >= 400) resultados.red.push(r.url() + ' :: HTTP ' + r.status()); });
  return { ctx, page };
}

/* ---------- Escritorio 1440×900 ---------- */
{
  const { ctx, page } = await nuevaPag({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  check('título correcto', (await page.title()).includes('Jaime Santana'));
  check('sin errores de consola', resultados.consola.length === 0, resultados.consola.join(' | '));
  check('sin recursos rotos', resultados.red.length === 0, resultados.red.join(' | '));
  check('conteo inicial 21 de 21', (await page.textContent('#conteo-proyectos')).trim() === '21 de 21 proyectos');

  await page.screenshot({ path: join(EV, 'desktop-1440x900.png') });

  await page.click('.chip[data-filtro="sig"]');
  check('filtro SIG → 2 de 21', (await page.textContent('#conteo-proyectos')).includes('2 de 21'));
  await page.click('.chip[data-filtro="todos"]');
  await page.fill('#buscar-proyecto', 'morona');
  check('búsqueda “morona” → 2 de 21', (await page.textContent('#conteo-proyectos')).includes('2 de 21'));
  await page.fill('#buscar-proyecto', 'zzzz');
  check('búsqueda vacía → estado vacío visible', await page.isVisible('#sin-resultados'));
  await page.fill('#buscar-proyecto', '');

  await page.click('.proj[data-documentado] .proj-card');
  await page.waitForSelector('#dialogo-proyecto[open]');
  const dt = await page.textContent('#dialogo-titulo');
  check('diálogo abre con título', dt.trim().length > 3, dt.trim());
  await page.screenshot({ path: join(EV, 'desktop-dialogo.png') });
  await page.keyboard.press('Escape');
  check('Escape cierra diálogo', !(await page.$eval('#dialogo-proyecto', d => d.open)));

  await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab');
  const foco = await page.evaluate(() => (document.activeElement?.textContent || document.activeElement?.tagName || '').trim().slice(0, 60));
  check('navegación por Tab funciona', !!foco, String(foco));

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(900);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(EV, 'desktop-full.png'), fullPage: true });

  await page.emulateMedia({ media: 'print' });
  const imgOculta = await page.$eval('.proj-media', el => getComputedStyle(el).display === 'none');
  check('impresión: miniaturas ocultas (vista CV)', imgOculta);
  await page.screenshot({ path: join(EV, 'print-desktop.png'), fullPage: true });
  await page.emulateMedia({ media: 'screen' });
  await ctx.close();
}

/* ---------- Móvil 390×844 ---------- */
{
  const { ctx, page } = await nuevaPag({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.screenshot({ path: join(EV, 'mobile-390x844.png') });
  await page.click('#btn-menu');
  check('menú móvil abre (aria-expanded)', (await page.getAttribute('#btn-menu', 'aria-expanded')) === 'true');
  await page.screenshot({ path: join(EV, 'mobile-menu.png') });
  await page.click('#menu-movil a[href="#portafolio"]');
  await page.waitForTimeout(1400);
  check('menú móvil cierra tras navegar', (await page.getAttribute('#btn-menu', 'aria-expanded')) === 'false');
  const topTitulo = await page.$eval('#portafolio-titulo', el => el.getBoundingClientRect().top);
  check('ancla no queda tapada por el header fijo', topTitulo >= 64, 'top=' + Math.round(topTitulo));
  await page.waitForFunction(() => {
    const h = document.querySelector('#portafolio .section-head');
    return h && getComputedStyle(h).opacity === '1';
  });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check('sin desborde horizontal a 390px', overflow <= 1, String(overflow));
  await page.screenshot({ path: join(EV, 'mobile-portafolio.png') });
  await ctx.close();
}

/* ---------- 320px ---------- */
{
  const { ctx, page } = await nuevaPag({ viewport: { width: 320, height: 700 } });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check('sin desborde horizontal a 320px', overflow <= 1, String(overflow));
  await page.screenshot({ path: join(EV, 'desktop-320.png') });
  await ctx.close();
}

/* ---------- Movimiento reducido ---------- */
{
  const { ctx, page } = await nuevaPag({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await page.goto(BASE, { waitUntil: 'networkidle' });
  const op = await page.$eval('.proj', el => getComputedStyle(el).opacity);
  check('movimiento reducido: contenido visible sin animación', op === '1', 'opacity=' + op);
  await ctx.close();
}

/* ---------- Ruta base /e/<run-id>/ ---------- */
{
  const sub = spawn('python3', ['-m', 'http.server', '4174', '--directory', BASETEST, '--bind', '127.0.0.1'], { stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 700));
  const { ctx, page } = await nuevaPag({ viewport: { width: 1440, height: 900 } });
  const errores0 = resultados.consola.length;
  await page.goto(`http://localhost:4174/e/${RUN_ID}/`, { waitUntil: 'networkidle' });
  const okAssets = resultados.consola.length === errores0;
  check(`funciona bajo subruta /e/${RUN_ID}/`, okAssets && (await page.title()).includes('Jaime Santana'));
  await page.screenshot({ path: join(EV, 'baseroute-1440x900.png') });
  await ctx.close();
  sub.kill();
}

await browser.close();
server.kill();

resultados.resumen = {
  total: resultados.checks.length,
  ok: resultados.checks.filter(c => c.ok).length,
  fallos: resultados.checks.filter(c => !c.ok).length
};
writeFileSync(join(EV, 'qa-report.json'), JSON.stringify(resultados, null, 2));
console.log(`\nQA: ${resultados.resumen.ok}/${resultados.resumen.total} checks OK · consola: ${resultados.consola.length} errores · red: ${resultados.red.length}`);
process.exit(resultados.resumen.fallos === 0 && resultados.consola.length === 0 ? 0 : 1);
