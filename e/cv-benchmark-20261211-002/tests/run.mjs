#!/usr/bin/env node
/**
 * Suite de verificación del CV.
 *
 * 1. Compila el sitio (raíz y con ruta base) y ejecuta `astro check`.
 * 2. Sirve el artefacto con un servidor estático local.
 * 3. Ejecuta pruebas con Playwright y axe-core en Chrome.
 * 4. Guarda capturas, PDF y registros en `evidence/`.
 *
 * Uso: npm test
 */
import { spawnSync } from 'node:child_process';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { serveStatic } from './serve.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const DIST = join(ROOT, 'dist');
const EVIDENCE = join(ROOT, 'evidence');
const BASE_TEST = '/e/prueba-ruta';
const BASE_DIST = '/tmp/opencode/cv-basepath-dist';
const EMAIL = 'sistemas@santana.ec';
const EXPECTED_PROJECTS = 21; // proyectos listados en docs/02_CV_BASE_COMUN.md
const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

// ---------- Utilidades ----------
const strip = (text) => (text ?? '').replace(/\u001b\[[0-9;]*m/g, '');

function run(command, args, env = {}) {
  const result = spawnSync(command, args, {
    cwd: ROOT,
    encoding: 'utf8',
    env: { ...process.env, ...env },
  });
  return { code: result.status ?? 1, output: strip(`${result.stdout ?? ''}${result.stderr ?? ''}`) };
}

const results = [];
const logLines = [];

function record(name, status, detail, evidence = [], command = null) {
  results.push({ name, status, detail, evidence, command });
  const line = `[${status.toUpperCase()}] ${name} — ${detail}`;
  logLines.push(line);
  console.log(line);
}

function expect(condition, message) {
  if (!condition) throw new Error(message);
}

async function test(name, runTest, command = null) {
  try {
    const outcome = (await runTest()) ?? {};
    const status = outcome.status === 'not_tested' ? 'not_tested' : 'pass';
    record(name, status, outcome.detail ?? 'sin observaciones', outcome.evidence ?? [], command);
  } catch (error) {
    record(name, 'fail', error instanceof Error ? error.message : String(error), [], command);
  }
}

const collapse = (text) => text.replace(/\s+/g, ' ').trim();

/** Recorre la página para disparar la aparición progresiva y vuelve arriba. */
async function settle(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((done) => setTimeout(done, 150));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await page.waitForTimeout(1100);
}

const visibleCards = (page) =>
  page.$$eval('[data-project]', (cards) =>
    cards.filter((card) => !card.hidden).map((card) => card.dataset.name),
  );

// ---------- 0. Preparación ----------
await mkdir(EVIDENCE, { recursive: true });
if (existsSync(BASE_DIST)) await rm(BASE_DIST, { recursive: true, force: true });

const baseBuild = run('npm', ['run', 'build'], { BASE_PATH: BASE_TEST, OUT_DIR: BASE_DIST });
await writeFile(join(EVIDENCE, 'base-path-build.log'), `$ BASE_PATH=${BASE_TEST} OUT_DIR=${BASE_DIST} npm run build\n${baseBuild.output}`);
const baseBuilt = baseBuild.code === 0 && existsSync(join(BASE_DIST, 'index.html'));

const build = run('npm', ['run', 'build']);
await writeFile(join(EVIDENCE, 'build.log'), `$ npm run build\n${build.output}`);

await test('build', async () => {
  expect(build.code === 0, `npm run build terminó con código ${build.code}`);
  expect(existsSync(join(DIST, 'index.html')), 'No se generó dist/index.html');
  return { detail: 'Compilación estática sin errores; se generó dist/index.html', evidence: ['evidence/build.log'] };
}, 'npm run build');

if (build.code !== 0) {
  await writeFile(join(EVIDENCE, 'tests.log'), logLines.join('\n') + '\n');
  await writeFile(join(EVIDENCE, 'tests.json'), JSON.stringify({ results }, null, 2));
  process.exit(1);
}

await test('astro-check', async () => {
  const check = run('npm', ['run', 'check']);
  await writeFile(join(EVIDENCE, 'astro-check.log'), `$ npm run check\n${check.output}`);
  expect(check.code === 0, `astro check terminó con código ${check.code}`);
  return { detail: 'Diagnósticos de tipos de Astro sin errores', evidence: ['evidence/astro-check.log'] };
}, 'npm run check');

const rootSite = await serveStatic({ root: DIST });
const baseSite = baseBuilt ? await serveStatic({ root: BASE_DIST, basePath: BASE_TEST }) : null;
const channel = process.env.BROWSER_CHANNEL ?? 'chrome';
const browser = channel === 'bundled' ? await chromium.launch() : await chromium.launch({ channel });
const browserVersion = browser.version();

/** Abre una página nueva y registra errores de consola y de red. */
async function open(url, options = {}) {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  const state = { consoleErrors: [], consoleWarnings: [], pageErrors: [], failedRequests: [] };
  page.on('console', (message) => {
    if (message.type() === 'error') state.consoleErrors.push(message.text());
    if (message.type() === 'warning') state.consoleWarnings.push(message.text());
  });
  page.on('pageerror', (error) => state.pageErrors.push(String(error)));
  page.on('requestfailed', (request) =>
    state.failedRequests.push(`FALLÓ ${request.method()} ${request.url()} (${request.failure()?.errorText})`),
  );
  page.on('response', (response) => {
    if (response.status() >= 400) state.failedRequests.push(`HTTP ${response.status()} ${response.url()}`);
  });
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  return { context, page, state };
}

const DESKTOP = { viewport: { width: 1440, height: 900 } };
const MOBILE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };

const desktop = await open(rootSite.url, DESKTOP);
const page = desktop.page;

// ---------- 1. Metadatos y estructura ----------
await test('contenido-fiel-a-la-base', async () => {
  const text = collapse(await page.evaluate(() => document.body.innerText)).toLowerCase();
  const documented = [
    'Jaime Santana',
    'Ambato, Ecuador',
    EMAIL,
    'Ingeniería en Sistemas Computacionales e Informáticos',
    'FISEI, Universidad Técnica de Ambato',
    'Bachillerato técnico en turismo con especialización comercial turística',
    'Colegio Técnico Provincia de Pastaza',
    'Estudios de ecoturismo (dos años)',
    'Universidad Ecológica Amazónica, Puyo',
    '2018 – 2019',
    'Ayudante de investigación',
    'ESPE – CEDIA',
    '2013 – 2017',
    'Desarrollador GeoPortal',
    'Honorable Gobierno Provincial de Tungurahua',
    'Técnico de sistemas',
    'Cámara de Turismo de Pastaza',
    // Capacidades documentadas en la base común.
    'PHP/Laravel', 'JavaScript', 'HTML', 'CSS', 'Vue', 'jQuery', 'D3', 'Node.js', 'Python', 'WordPress/CMS',
    'Java', '.NET/C#', 'Dart',
    'PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB',
    'WMS', 'WFS', 'MapServer', 'QGIS', 'Mapbender', 'Leaflet', 'CesiumJS', 'Google Maps',
    'Git',
  ];
  const missing = documented.filter((item) => !text.includes(item.toLowerCase()));
  expect(missing.length === 0, `Falta información documentada: ${missing.join(', ')}`);

  // Datos que la base común excluye o que no deben asignarse sin respaldo.
  const skillsText = collapse(await page.locator('#competencias').innerText());
  expect(!/\d+\s?%/.test(skillsText), 'Hay porcentajes de dominio en competencias');
  expect(!/nacimient|\bedad\b|tel[eé]fono|celular|whatsapp|disponib/i.test(text), 'Aparecen datos personales o de disponibilidad excluidos');

  const links = await page.$$eval('a[href]', (anchors) => anchors.map((anchor) => anchor.getAttribute('href')));
  const external = links.filter((href) => /^https?:/i.test(href ?? ''));
  expect(external.length === 0, `Enlaces externos no documentados: ${external.join(', ')}`);
  const mailtos = [...new Set(links.filter((href) => href?.startsWith('mailto:')))];
  expect(mailtos.length === 1 && mailtos[0] === `mailto:${EMAIL}`, `Correos enlazados: ${mailtos.join(', ')}`);

  const tools = ['PHP', 'Laravel', 'JavaScript', 'Vue', 'jQuery', 'Node.js', 'Python', 'WordPress', 'Java', '.NET', 'Dart', 'PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'MapServer', 'QGIS', 'Mapbender', 'Leaflet', 'CesiumJS', 'Google Maps'];
  const cards = await page.$$eval('[data-project]', (elements) =>
    elements.map((element) => ({ name: element.dataset.name, context: element.dataset.context === 'true', text: element.innerText.replace(/\s+/g, ' ') })),
  );
  expect(cards.length === EXPECTED_PROJECTS, `Hay ${cards.length} proyectos`);
  for (const card of cards) {
    const assignedTool = tools.find((tool) => card.text.includes(tool));
    expect(!assignedTool, `"${card.name}" asigna la tecnología "${assignedTool}" sin respaldo`);
    // Los años solo pueden aparecer como periodo de la trayectoria, nunca como año del proyecto.
    const years = card.text.match(/\b(19|20)\d{2}\b/g) ?? [];
    const jobPeriod = /periodo 20\d{2}[–-]20\d{2}/.test(card.text);
    const allowedYears = card.context && jobPeriod ? 2 : 0;
    expect(years.length <= allowedYears, `"${card.name}" muestra años sin respaldo: ${years.join(', ')}`);
  }
  return {
    detail: `${documented.length} datos documentados presentes; sin porcentajes, sin datos personales excluidos, sin enlaces externos y sin años o tecnologías asignados a proyectos`,
  };
});

await test('seo-meta-basica', async () => {
  const meta = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
    robots: document.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '',
    favicon: document.querySelector('link[rel="icon"]')?.getAttribute('href') ?? '',
  }));
  expect(meta.lang === 'es', `lang="${meta.lang}"`);
  expect(meta.title.length >= 10 && meta.title.length <= 70, `título de ${meta.title.length} caracteres`);
  expect(meta.description.length >= 70 && meta.description.length <= 180, `descripción de ${meta.description.length} caracteres`);
  expect(/\bnoindex\b/.test(meta.robots), `robots="${meta.robots}"`);
  const response = await page.request.get(new URL(meta.favicon, page.url()).href);
  expect(response.ok(), 'El favicon no se puede cargar');
  return { detail: `lang=es, título de ${meta.title.length} caracteres, descripción de ${meta.description.length} caracteres, robots="${meta.robots}"` };
});

await test('a11y-estructura-encabezados', async () => {
  const outline = await page.$$eval('h1, h2, h3, h4, h5, h6', (headings) =>
    headings
      .filter((heading) => heading.getClientRects().length > 0)
      .map((heading) => Number(heading.tagName[1])),
  );
  expect(outline[0] === 1, 'El primer encabezado no es h1');
  expect(outline.filter((level) => level === 1).length === 1, 'Debe haber exactamente un h1');
  outline.forEach((level, index) => {
    if (index > 0) expect(level - outline[index - 1] <= 1, `Salto de nivel h${outline[index - 1]} a h${level}`);
  });
  const landmarks = await page.evaluate(() => ({
    header: document.querySelectorAll('header').length,
    nav: document.querySelectorAll('nav[aria-label]').length,
    main: document.querySelectorAll('main').length,
    footer: document.querySelectorAll('footer').length,
  }));
  expect(landmarks.main === 1 && landmarks.nav === 1 && landmarks.header === 1 && landmarks.footer === 1, 'Faltan regiones landmark');
  return { detail: `Un h1 y ${outline.length - 1} encabezados sin saltos de nivel; header, nav, main y footer presentes` };
});

await test('navegacion-anclas-internas', async () => {
  const anchors = await page.$$eval('a[href^="#"]', (links) =>
    links.map((link) => ({ href: link.getAttribute('href'), id: link.getAttribute('href').slice(1) })),
  );
  expect(anchors.length >= 7, `Solo hay ${anchors.length} anclas internas`);
  for (const anchor of anchors) {
    expect((await page.$(`[id="${anchor.id}"]`)) !== null, `Enlace interno roto: ${anchor.href}`);
  }
  for (const id of ['perfil', 'trayectoria', 'competencias', 'proyectos', 'contacto']) {
    await page.click(`.nav-list a[href="#${id}"]`);
    await page.waitForTimeout(1100);
    const position = await page.evaluate((target) => {
      const rect = document.getElementById(target).getBoundingClientRect();
      return { top: rect.top, hash: location.hash, innerHeight: window.innerHeight };
    }, id);
    expect(position.hash === `#${id}`, `El enlace #${id} no actualizó la URL`);
    expect(position.top >= 0 && position.top < position.innerHeight * 0.5, `#${id} quedó en ${Math.round(position.top)} px`);
  }
  return { detail: `${anchors.length} anclas internas resuelven su destino; los 5 enlaces del menú desplazan a su sección` };
});

// ---------- 2. Teclado ----------
await test('teclado-saltar-contenido-y-foco', async () => {
  // Se parte de una carga limpia (sin ancla): el primer Tab debe llegar al enlace de salto.
  await page.goto(rootSite.url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.keyboard.press('Tab');
  const first = await page.evaluate(() => ({
    className: document.activeElement?.className ?? '',
    text: document.activeElement?.textContent?.trim() ?? '',
  }));
  expect(String(first.className).includes('skip-link'), `El primer foco fue "${first.text}"`);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(500);
  const afterSkip = await page.evaluate(() => ({ id: document.activeElement?.id, hash: location.hash }));
  expect(afterSkip.id === 'contenido', `Tras el enlace de salto el foco está en "${afterSkip.id}"`);
  // Tras saltar, el foco sigue dentro del contenido principal (no vuelve al menú).
  await page.keyboard.press('Tab');
  const afterMain = await page.evaluate(() => ({ text: document.activeElement?.textContent?.trim() ?? '' }));
  expect(afterMain.text === 'Ver proyectos', `Tras saltar, el siguiente foco es "${afterMain.text}"`);

  // Desde el inicio: Tab pasa por el enlace de salto, la marca y el primer enlace del menú.
  await page.goto(rootSite.url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const describeFocus = () =>
    page.evaluate(() => {
      const element = document.activeElement;
      if (!element) return null;
      const style = getComputedStyle(element);
      return { text: element.textContent.trim(), className: String(element.className), outline: style.outlineStyle, width: parseFloat(style.outlineWidth) };
    });

  await page.keyboard.press('Tab');
  const skip = await describeFocus();
  expect(skip.className.includes('skip-link'), `El primer foco fue "${skip.text}"`);
  expect(skip.outline !== 'none' && skip.width >= 2, 'El foco no es visible en el enlace de salto');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  const navLink = await describeFocus();
  expect(navLink.text === 'Perfil', `El tercer foco es "${navLink.text}"`);
  expect(navLink.outline !== 'none' && navLink.width >= 2, `El foco no es visible en "${navLink.text}"`);
  return {
    detail: `Tab enfoca primero "Saltar al contenido"; al activarlo el foco entra en el contenido principal y sigue en "Ver proyectos"; el foco visible mide ${navLink.width} px`,
  };
});

await test('navegacion-seccion-activa', async () => {
  await page.click('.nav-list a[href="#competencias"]');
  await page.waitForTimeout(1300);
  const current = await page.$$eval('.nav-list a[aria-current="location"]', (links) => links.map((link) => link.textContent.trim()));
  expect(current.length === 1 && current[0] === 'Competencias', `Sección activa marcada: ${JSON.stringify(current)}`);
  return { detail: 'El enlace de la sección visible recibe aria-current="location"' };
});

// ---------- 3. Portafolio ----------
await test('portafolio-busqueda', async () => {
  const total = (await visibleCards(page)).length;
  expect(total === EXPECTED_PROJECTS, `Se esperaban ${EXPECTED_PROJECTS} tarjetas y hay ${total}`);
  const search = page.locator('[data-search]');

  await search.fill('morona');
  expect((await visibleCards(page)).length === 2, 'La búsqueda "morona" debe dar 2 resultados');
  await search.fill('hidrometeorologica'); // sin tilde
  expect((await visibleCards(page)).length === 1, 'La búsqueda debe ignorar tildes');
  await search.fill('zzzz');
  expect((await visibleCards(page)).length === 0, 'Una búsqueda sin resultados debe vaciar la lista');
  expect(await page.locator('[data-empty]').isVisible(), 'No se muestra el estado vacío');
  const emptyText = collapse(await page.locator('[data-count]').innerText());
  await page.click('[data-clear]');
  expect((await visibleCards(page)).length === EXPECTED_PROJECTS, 'Limpiar debe restaurar las 21 tarjetas');
  return { detail: `"morona" → 2, "hidrometeorologica" → 1 (sin tilde), "zzzz" → 0 con estado vacío ("${emptyText}"), limpiar → ${EXPECTED_PROJECTS}` };
});

await test('portafolio-filtros', async () => {
  const press = async (label, expected) => {
    await page.click(`[data-filter] >> text=${JSON.stringify(label)}`);
    await page.waitForTimeout(150);
    const names = await visibleCards(page);
    expect(names.length === expected, `El filtro "${label}" muestra ${names.length} y se esperaban ${expected}`);
    const pressed = await page.getAttribute(`[data-filter] >> text=${JSON.stringify(label)}`, 'aria-pressed');
    expect(pressed === 'true', `aria-pressed="${pressed}" en "${label}"`);
    return names;
  };
  const withContext = await press('Con contexto documentado', 5);
  const turismo = await press('Turismo', 3);
  await page.fill('[data-search]', 'app');
  expect(JSON.stringify(await visibleCards(page)) === JSON.stringify(['App Morona Santiago']), 'Filtro + búsqueda deben combinarse');
  await page.fill('[data-search]', '');
  await press('Todos', EXPECTED_PROJECTS);
  return {
    detail: `"Con contexto documentado" → ${withContext.length}, "Turismo" → ${turismo.length} (${turismo.join(', ')}), "Todos" → ${EXPECTED_PROJECTS}; se combina con la búsqueda`,
  };
});

await test('portafolio-visor-miniaturas', async () => {
  const trigger = page.locator('[data-zoom]').first();
  const expectedTitle = await trigger.getAttribute('data-title');
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  await page.waitForTimeout(600);
  const dialog = page.locator('[data-visor]');
  expect(await dialog.evaluate((element) => element.open), 'El visor no se abrió');
  const state = await dialog.evaluate((element) => ({
    title: element.querySelector('[data-visor-title]').textContent,
    focusInside: element.contains(document.activeElement),
    loaded: (element.querySelector('[data-visor-media] img')?.naturalWidth ?? 0) > 0,
  }));
  expect(state.title === expectedTitle, `El título del visor es "${state.title}"`);
  expect(state.focusInside, 'El foco no entra en el visor');
  expect(state.loaded, 'La miniatura ampliada no se cargó');
  await page.screenshot({ path: join(EVIDENCE, 'visor-open.png') });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  expect(!(await dialog.evaluate((element) => element.open)), 'Escape no cierra el visor');
  const focusReturned = await page.evaluate(() => document.activeElement?.hasAttribute('data-zoom') ?? false);
  expect(focusReturned, 'El foco no vuelve al botón que abrió el visor');
  return { detail: `Abre "${expectedTitle}" con la imagen cargada, Escape cierra y el foco regresa al botón`, evidence: ['evidence/visor-open.png'] };
});

// ---------- 4. Contacto ----------
await test('contacto-enlace-y-copia', async () => {
  await page.click('.nav-list a[href="#contacto"]');
  await page.waitForTimeout(1100);
  expect((await page.$$('form')).length === 0, 'No debe haber formularios sin infraestructura de envío');
  const href = await page.getAttribute('.contact-email', 'href');
  expect(href === `mailto:${EMAIL}`, `El enlace de contacto es "${href}"`);
  await desktop.context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.click('[data-copy]');
  await page.waitForTimeout(300);
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied === EMAIL, `El portapapeles contiene "${copied}"`);
  const feedback = await page.locator('[data-copy-status]').innerText();
  expect(feedback.trim().length > 0, 'No se muestra confirmación al copiar');
  return { detail: `Enlace mailto:${EMAIL} correcto; "Copiar correo" copia la dirección y confirma ("${feedback.trim()}")` };
});

// ---------- 5. Consola y red ----------
await test('consola-y-red-limpia', async () => {
  const issues = [...desktop.state.consoleErrors, ...desktop.state.consoleWarnings, ...desktop.state.pageErrors, ...desktop.state.failedRequests];
  expect(issues.length === 0, issues.join(' | '));
  return { detail: 'Sin errores ni advertencias de consola, errores de script ni solicitudes fallidas durante la sesión de escritorio' };
});

await test('fuentes-autolocalizadas', async () => {
  const loaded = await page.evaluate(() => [...new Set([...document.fonts].filter((font) => font.status === 'loaded').map((font) => font.family))]);
  for (const family of ['Fraunces Variable', 'IBM Plex Sans', 'IBM Plex Mono']) {
    expect(loaded.includes(family), `No se cargó la fuente "${family}"`);
  }
  const external = await page.evaluate(() =>
    performance.getEntriesByType('resource').map((entry) => entry.name).filter((url) => new URL(url).origin !== location.origin),
  );
  expect(external.length === 0, `Se solicitaron recursos externos: ${external.join(', ')}`);
  // Las tipografías principales se precargan: deben coincidir con las que usa el CSS.
  const unusedPreload = desktop.state.consoleWarnings.filter((message) => /preload/i.test(message));
  expect(unusedPreload.length === 0, `Precarga sin uso: ${unusedPreload.join(' | ')}`);
  const fonts = await page.evaluate(() => {
    const links = [...document.querySelectorAll('link[rel="preload"][as="font"]')].map((link) => new URL(link.href).pathname);
    const css = [...document.styleSheets].flatMap((sheet) => {
      try {
        return [...sheet.cssRules].filter((rule) => rule instanceof CSSFontFaceRule).map((rule) => rule.style.getPropertyValue('src'));
      } catch {
        return [];
      }
    });
    return { links, matched: links.filter((path) => css.some((source) => source.includes(path.split('/').pop()))).length };
  });
  expect(fonts.links.length === 2 && fonts.matched === 2, `Precargas de fuente utilizadas: ${fonts.matched} de ${fonts.links.length}`);
  return { detail: `${loaded.length} familias cargadas desde el propio sitio; sin peticiones a terceros; 2 tipografías precargadas y en uso` };
});

// ---------- 6. axe (accesibilidad automática) ----------
async function axeScan(target, label) {
  const scan = await new AxeBuilder({ page: target }).withTags(AXE_TAGS).analyze();
  const violations = scan.violations.map((violation) => `${violation.id} (${violation.impact}): ${violation.nodes.length} nodo(s)`);
  await writeFile(join(EVIDENCE, `axe-${label}.json`), JSON.stringify(scan.violations, null, 2));
  expect(violations.length === 0, violations.join(' | '));
  return scan.passes.length;
}

await test('axe-escritorio-1440', async () => {
  await settle(page);
  const passed = await axeScan(page, 'desktop-1440');
  return { detail: `0 infracciones (WCAG 2.x A/AA y buenas prácticas); ${passed} reglas aprobadas`, evidence: ['evidence/axe-desktop-1440.json'] };
});

await test('axe-visor-abierto', async () => {
  const trigger = page.locator('[data-zoom]').nth(6);
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  await page.waitForTimeout(500);
  const passed = await axeScan(page, 'dialog');
  await page.keyboard.press('Escape');
  return { detail: `0 infracciones con el visor abierto; ${passed} reglas aprobadas`, evidence: ['evidence/axe-dialog.json'] };
});

// ---------- 7. Capturas de escritorio ----------
await test('capturas-escritorio', async () => {
  await page.goto(rootSite.url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.mouse.move(8, 620); // sin resaltado de "hover" en la captura
  await page.waitForTimeout(4200); // fin de la animación de las curvas de nivel
  await page.screenshot({ path: join(EVIDENCE, 'desktop-1440x900.png') });
  await settle(page);
  await page.screenshot({ path: join(EVIDENCE, 'desktop-full.png'), fullPage: true });
  return {
    detail: 'desktop-1440x900.png (viewport inicial) y desktop-full.png (página completa)',
    evidence: ['evidence/desktop-1440x900.png', 'evidence/desktop-full.png'],
  };
});
await desktop.context.close();

// ---------- 8. Diseño adaptable ----------
await test('layout-sin-desbordes', async () => {
  const widths = [320, 360, 390, 414, 600, 768, 900, 1024, 1280, 1440, 1920];
  const measured = [];
  for (const width of widths) {
    const mobile = width <= 414;
    const session = await open(rootSite.url, {
      viewport: { width, height: mobile ? 844 : 900 },
      isMobile: mobile,
      hasTouch: mobile,
    });
    await settle(session.page);
    const size = await session.page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(size.scrollWidth <= size.innerWidth, `Desborde horizontal a ${width} px: scrollWidth ${size.scrollWidth}`);
    measured.push(`${width}→${size.scrollWidth}`);
    await session.context.close();
  }
  return { detail: `Sin desborde horizontal en ${widths.length} anchos (${measured.join(', ')})` };
});

await test('layout-objetivos-tactiles', async () => {
  const report = [];
  for (const width of [320, 390]) {
    const session = await open(rootSite.url, { ...MOBILE, viewport: { width, height: 844 } });
    await settle(session.page);
    const small = await session.page.$$eval('a[href], button, input, summary, [tabindex]:not([tabindex="-1"])', (elements) =>
      elements
        .filter((element) => {
          const style = getComputedStyle(element);
          const rect = element.getBoundingClientRect();
          return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
        })
        .map((element) => {
          const rect = element.getBoundingClientRect();
          return {
            name: `${element.tagName.toLowerCase()}:${(element.getAttribute('aria-label') ?? element.textContent ?? '').trim().slice(0, 32)}`,
            width: Math.round(rect.width),
            height: Math.round(rect.height),
          };
        })
        .filter((target) => target.height < 44 || target.width < 44),
    );
    expect(small.length === 0, `Objetivos menores de 44 px a ${width} px: ${JSON.stringify(small)}`);
    report.push(`${width} px: todos ≥ 44 px`);
    await session.context.close();
  }
  return { detail: report.join('; ') };
});

// ---------- 9. Móvil ----------
const mobile = await open(rootSite.url, MOBILE);
await test('menu-movil', async () => {
  const toggle = mobile.page.locator('[data-menu-toggle]');
  await toggle.click();
  await mobile.page.waitForTimeout(250);
  const opened = await mobile.page.evaluate(() => ({
    expanded: document.querySelector('[data-menu-toggle]').getAttribute('aria-expanded'),
    visible: [...document.querySelectorAll('.nav-list a')].filter((link) => link.getClientRects().length > 0).length,
  }));
  expect(opened.expanded === 'true' && opened.visible === 5, `Menú abierto: ${JSON.stringify(opened)}`);
  await mobile.page.screenshot({ path: join(EVIDENCE, 'mobile-menu-open.png') });
  await mobile.page.keyboard.press('Escape');
  await mobile.page.waitForTimeout(250);
  const closed = await mobile.page.evaluate(() => ({
    expanded: document.querySelector('[data-menu-toggle]').getAttribute('aria-expanded'),
    focusOnToggle: document.activeElement?.hasAttribute('data-menu-toggle') ?? false,
  }));
  expect(closed.expanded === 'false' && closed.focusOnToggle, `Menú tras Escape: ${JSON.stringify(closed)}`);
  await toggle.click();
  await mobile.page.click('.nav-list a[href="#proyectos"]');
  await mobile.page.waitForTimeout(1100);
  const afterLink = await mobile.page.evaluate(() => ({
    expanded: document.querySelector('[data-menu-toggle]').getAttribute('aria-expanded'),
    hash: location.hash,
  }));
  expect(afterLink.expanded === 'false' && afterLink.hash === '#proyectos', `Menú tras elegir enlace: ${JSON.stringify(afterLink)}`);
  return { detail: 'Abre con aria-expanded, Escape lo cierra y devuelve el foco al botón, elegir un enlace lo cierra', evidence: ['evidence/mobile-menu-open.png'] };
});

await test('axe-movil-390', async () => {
  await settle(mobile.page);
  const passed = await axeScan(mobile.page, 'mobile-390');
  return { detail: `0 infracciones (WCAG 2.x A/AA y buenas prácticas); ${passed} reglas aprobadas`, evidence: ['evidence/axe-mobile-390.json'] };
});

await test('capturas-moviles', async () => {
  await mobile.page.goto(rootSite.url, { waitUntil: 'load' });
  await mobile.page.evaluate(() => document.fonts.ready);
  await mobile.page.waitForTimeout(4200);
  await mobile.page.screenshot({ path: join(EVIDENCE, 'mobile-390x844.png') });
  await mobile.context.close();
  // La página completa móvil se captura a escala 1 para limitar el tamaño del archivo.
  const mobileFull = await open(rootSite.url, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await settle(mobileFull.page);
  await mobileFull.page.screenshot({ path: join(EVIDENCE, 'mobile-390-full.png'), fullPage: true });
  await mobileFull.context.close();
  const narrow = await open(rootSite.url, { viewport: { width: 320, height: 700 } });
  await narrow.page.waitForTimeout(4200);
  await narrow.page.screenshot({ path: join(EVIDENCE, 'mobile-320-wide.png') });
  await narrow.context.close();
  return {
    detail: 'mobile-390x844.png, mobile-390-full.png y mobile-320-wide.png',
    evidence: ['evidence/mobile-390x844.png', 'evidence/mobile-390-full.png', 'evidence/mobile-320-wide.png'],
  };
});

// ---------- 10. Movimiento reducido ----------
await test('movimiento-reducido', async () => {
  const session = await open(rootSite.url, { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const state = await session.page.evaluate(() => {
    const path = document.querySelector('.hero-map .contours path:not(.contours-ticks)');
    const hidden = [...document.querySelectorAll('.reveal')].filter((element) => getComputedStyle(element).opacity !== '1').length;
    return {
      hidden,
      scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
      animationDuration: path ? getComputedStyle(path).animationDuration : null,
      matches: matchMedia('(prefers-reduced-motion: reduce)').matches,
    };
  });
  expect(state.matches, 'El navegador no aplicó prefers-reduced-motion');
  expect(state.hidden === 0, `${state.hidden} bloques permanecen ocultos sin animación`);
  expect(state.scrollBehavior === 'auto', `scroll-behavior="${state.scrollBehavior}"`);
  const seconds = (state.animationDuration ?? '0s').split(',').reduce((sum, value) => sum + parseFloat(value), 0);
  expect(seconds < 0.05, `La animación de curvas dura ${state.animationDuration}`);
  await session.context.close();
  return { detail: 'Todo el contenido es visible sin desplazar; sin desplazamiento suave ni animaciones' };
});

// ---------- 11. Sin JavaScript ----------
await test('sin-javascript', async () => {
  const session = await open(rootSite.url, { ...MOBILE, javaScriptEnabled: false });
  const state = await session.page.evaluate(() => ({
    jsClass: document.documentElement.classList.contains('js'),
    hiddenControls: [...document.querySelectorAll('[data-js-only]')].filter((element) => getComputedStyle(element).display !== 'none').length,
    cards: [...document.querySelectorAll('[data-project]')].filter((element) => getComputedStyle(element).display !== 'none').length,
    navLinks: [...document.querySelectorAll('.nav-list a')].filter((element) => element.getClientRects().length > 0).length,
    hiddenBlocks: [...document.querySelectorAll('.reveal')].filter((element) => getComputedStyle(element).opacity !== '1').length,
    title: document.querySelector('h1')?.textContent.trim(),
  }));
  expect(!state.jsClass && state.hiddenControls === 0, 'Hay controles que dependen de JavaScript visibles sin JavaScript');
  expect(state.cards === EXPECTED_PROJECTS, `Sin JavaScript se ven ${state.cards} proyectos`);
  expect(state.navLinks === 5, `Sin JavaScript el menú muestra ${state.navLinks} enlaces`);
  expect(state.hiddenBlocks === 0 && state.title === 'Jaime Santana', 'Contenido oculto sin JavaScript');
  await session.context.close();
  return { detail: 'Sin JavaScript: contenido y navegación completos; los controles que lo requieren permanecen ocultos' };
});

// ---------- 12. Impresión ----------
await test('vista-de-impresion', async () => {
  const session = await open(rootSite.url, { viewport: { width: 794, height: 1123 } });
  await settle(session.page);
  await session.page.emulateMedia({ media: 'print' });
  const state = await session.page.evaluate(() => ({
    noPrint: [...document.querySelectorAll('.no-print')].filter((element) => getComputedStyle(element).display !== 'none').length,
    printOnly: [...document.querySelectorAll('.print-only')].filter((element) => getComputedStyle(element).display === 'none').length,
    text: document.body.innerText,
  }));
  expect(state.noPrint === 0, `${state.noPrint} elementos de pantalla aparecen al imprimir`);
  expect(state.printOnly === 0, 'El contenido exclusivo de impresión no se muestra');
  const text = collapse(state.text);
  for (const required of [
    'Jaime Santana',
    EMAIL,
    'Ayudante de investigación',
    'Desarrollador GeoPortal',
    'Técnico de sistemas',
    'Ingeniería en Sistemas Computacionales e Informáticos',
    'Bachillerato técnico en turismo',
    'Estudios de ecoturismo',
    'PHP/Laravel',
    'CesiumJS',
    'MongoDB',
    'RankTT',
    'Fireman V2',
    'EXBI',
    'Haku Fit',
    'Nova Network',
    'Fireman v1',
    'El Informativo',
    'PACAT',
    'RUSACCENTS',
    'PETGIS',
    'SOMEC',
    'Píllaro Ciudad Leyenda',
    'RIONET',
    'EPMC',
    'Sistema de Gestión Bomberos',
    'BEAVR',
    'Sistema Web Turístico Morona Santiago',
    'App Morona Santiago',
    'Proyecto DIDE de Turismo para Tungurahua',
    'WEKAIN',
    'Red Hidrometeorológica de Tungurahua',
  ]) {
    expect(text.includes(required), `Falta en la impresión: "${required}"`);
  }
  await session.page.screenshot({ path: join(EVIDENCE, 'print-view-a4.png'), fullPage: true });
  await session.page.pdf({
    path: join(EVIDENCE, 'cv-print.pdf'),
    format: 'A4',
    printBackground: false,
    preferCSSPageSize: true,
  });
  await session.context.close();
  return {
    detail: 'La vista de impresión oculta la interfaz y conserva perfil, trayectoria, formación, competencias y los 21 proyectos',
    evidence: ['evidence/print-view-a4.png', 'evidence/cv-print.pdf'],
  };
});

await test('pdf-generado', async () => {
  const pdf = join(EVIDENCE, 'cv-print.pdf');
  expect(existsSync(pdf), 'No se generó evidence/cv-print.pdf');
  const bytes = await readFile(pdf);
  expect(bytes.subarray(0, 5).toString() === '%PDF-', 'El archivo no tiene la firma de PDF');
  expect(bytes.length > 20_000, `El PDF pesa solo ${bytes.length} bytes`);
  return { detail: `PDF válido (${Math.round(bytes.length / 1024)} KB) generado por el navegador`, evidence: ['evidence/cv-print.pdf'] };
});

await test('pdf-contenido', async () => {
  const pdf = join(EVIDENCE, 'cv-print.pdf');
  if (run('pdfinfo', ['-v']).code !== 0) {
    return {
      status: 'not_tested',
      detail: 'poppler-utils no está instalado; no se pudo revisar páginas ni texto del PDF',
      evidence: ['evidence/cv-print.pdf'],
    };
  }
  const info = run('pdfinfo', [pdf]);
  expect(info.code === 0, `pdfinfo no pudo leer el PDF: ${info.output.slice(0, 200)}`);
  const pages = Number(/Pages:\s+(\d+)/.exec(info.output)?.[1] ?? 0);
  expect(pages >= 1 && pages <= 3, `El PDF tiene ${pages} páginas`);
  const text = collapse(run('pdftotext', [pdf, '-']).output).toLowerCase(); // hay rótulos en mayúsculas
  for (const required of ['Jaime Santana', EMAIL, 'Trayectoria', 'Competencias', 'Proyectos publicados (21)', 'WEKAIN']) {
    expect(text.includes(required.toLowerCase()), `El PDF no contiene "${required}"`);
  }
  for (const stale of (await readdir(EVIDENCE)).filter((name) => /^print-page-\d+\.png$/.test(name))) {
    await rm(join(EVIDENCE, stale));
  }
  run('pdftoppm', ['-png', '-r', '70', pdf, join(EVIDENCE, 'print-page')]);
  return { detail: `PDF de A4 con ${pages} páginas; el texto extraído contiene los datos esenciales`, evidence: ['evidence/cv-print.pdf', 'evidence/print-page-1.png'] };
});

// ---------- 13. Ruta base ----------
await test('ruta-base-subruta', async () => {
  expect(baseBuilt, `La compilación con ruta base falló; ver evidence/base-path-build.log`);
  const html = (await readFile(join(BASE_DIST, 'index.html'))).toString();
  expect(html.includes(`${BASE_TEST}/_astro/`), 'Los recursos del HTML no llevan el prefijo de la ruta base');
  const session = await open(baseSite.url, DESKTOP);
  await session.page.waitForTimeout(1500);
  const state = await session.page.evaluate(() => ({
    resources: performance.getEntriesByType('resource').map((entry) => new URL(entry.name).pathname),
    portrait: new URL(document.querySelector('.hero-portrait img')?.currentSrc ?? 'http://invalido/').pathname,
    portraitWidth: document.querySelector('.hero-portrait img')?.naturalWidth ?? 0,
    fonts: [...new Set([...document.fonts].filter((font) => font.status === 'loaded').map((font) => font.family))],
  }));
  const issues = [...session.state.consoleErrors, ...session.state.pageErrors, ...session.state.failedRequests];
  expect(issues.length === 0, issues.join(' | '));
  expect(state.resources.length > 5, `Solo se cargaron ${state.resources.length} recursos`);
  const outside = state.resources.filter((path) => !path.startsWith(`${BASE_TEST}/`));
  expect(outside.length === 0, `Recursos fuera de la ruta base: ${outside.join(', ')}`);
  expect(state.portrait.startsWith(`${BASE_TEST}/`) && state.portraitWidth > 0, 'El retrato no se carga desde la ruta base');
  expect(state.fonts.includes('Fraunces Variable'), 'Las fuentes no se cargan desde la ruta base');
  await session.page.click('.nav-list a[href="#proyectos"]');
  await session.page.waitForTimeout(1100);
  const hash = await session.page.evaluate(() => location.hash);
  expect(hash === '#proyectos', `La navegación por anclas en subruta dio "${hash}"`);
  await session.page.goto(baseSite.url, { waitUntil: 'load' });
  await session.page.evaluate(() => document.fonts.ready);
  await session.page.waitForTimeout(4200);
  // Volver a la misma página sin ancla deja la vista arriba y sin sección activa.
  const reset = await session.page.evaluate(() => ({
    scrollY: Math.round(window.scrollY),
    active: [...document.querySelectorAll('.nav-list a[aria-current="location"]')].map((link) => link.textContent.trim()),
  }));
  expect(reset.scrollY === 0 && reset.active.length === 0, `Vista tras volver al inicio: ${JSON.stringify(reset)}`);
  // Se aparta el puntero (queda sobre el último enlace pulsado) para que la
  // captura no muestre el resaltado de "hover".
  await session.page.mouse.move(8, 620);
  await session.page.waitForTimeout(200);
  await session.page.screenshot({ path: join(EVIDENCE, 'base-path-desktop.png') });
  await session.context.close();
  return {
    detail: `Compilado con BASE_PATH=${BASE_TEST}: ${state.resources.length} recursos servidos bajo la subruta, sin errores; las anclas funcionan`,
    evidence: ['evidence/base-path-build.log', 'evidence/base-path-desktop.png'],
    command: `BASE_PATH=${BASE_TEST} npm run build`,
  };
});

// ---------- Cierre ----------
await browser.close();
rootSite.server.close();
baseSite?.server.close();
if (existsSync(BASE_DIST)) await rm(BASE_DIST, { recursive: true, force: true });

const packageVersion = (name) => JSON.parse(readFileSync(join(ROOT, 'node_modules', name, 'package.json'), 'utf8')).version;

const summary = {
  generated_at: new Date().toISOString(),
  node: process.version,
  browser: browserVersion,
  playwright: packageVersion('playwright'),
  axe_core: packageVersion('axe-core'),
  total: results.length,
  pass: results.filter((result) => result.status === 'pass').length,
  fail: results.filter((result) => result.status === 'fail').length,
  not_tested: results.filter((result) => result.status === 'not_tested').length,
};
await writeFile(
  join(EVIDENCE, 'tests.json'),
  JSON.stringify({ summary, results }, null, 2) + '\n',
);
await writeFile(
  join(EVIDENCE, 'tests.log'),
  `Fecha: ${summary.generated_at}\nNavegador: ${summary.browser}\n\n${logLines.join('\n')}\n\nResultado: ${summary.pass} aprobadas, ${summary.fail} fallidas de ${summary.total}\n`,
);
console.log(`\nResultado: ${summary.pass} aprobadas, ${summary.fail} fallidas y ${summary.not_tested} no realizadas de ${summary.total}`);
process.exit(summary.fail === 0 ? 0 : 1);
