import { test, expect } from '@playwright/test';

const PROJECT_TITLES = [
  'App Morona Santiago',
  'BEAVR',
  'El Informativo',
  'EPMC',
  'EXBI',
  'Fireman v1',
  'Fireman V2',
  'Haku Fit',
  'Nova Network',
  'PACAT',
  'PETGIS',
  'Píllaro Ciudad Leyenda',
  'Proyecto DIDE de Turismo para Tungurahua',
  'RankTT',
  'Red Hidrometeorológica de Tungurahua',
  'RIONET',
  'RUSACCENTS',
  'Sistema de Gestión Bomberos',
  'Sistema Web Turístico Morona Santiago',
  'SOMEC',
  'WEKAIN',
];

function trackErrors(page) {
  const errors = [];
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
  });
  page.on('requestfailed', (req) => errors.push(`requestfailed: ${req.url()} (${req.failure()?.errorText})`));
  page.on('response', (res) => {
    if (res.status() >= 400) errors.push(`http ${res.status()}: ${res.url()}`);
  });
  return errors;
}

test.describe('Portada y navegación', () => {
  test('carga limpia, metadatos, sin errores y recursos completos', async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page).toHaveTitle(/Jaime Santana/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText('Jaime Santana');

    const cards = page.locator('[data-project-card]');
    await expect(cards).toHaveCount(21);
    expect(await cards.evaluateAll((els) => els.map((el) => el.dataset.title))).toEqual(PROJECT_TITLES);

    await page.waitForFunction(() =>
      Array.from(document.images)
        .filter((img) => img.getAttribute('src'))
        .every((img) => img.complete && img.naturalWidth > 0)
    );

    const allImagesOk = await page.evaluate(() =>
      Array.from(document.images)
        .filter((img) => img.getAttribute('src'))
        .map((img) => ({ alt: img.alt, ok: img.naturalWidth > 0 }))
    );
    expect(allImagesOk.every((img) => img.ok && img.alt.trim().length > 0)).toBe(true);

    // Anclas internas y enlaces relativos existentes
    const anchors = await page.locator('a[href^="#"]').evaluateAll((els) =>
      els.map((a) => a.getAttribute('href'))
    );
    for (const href of anchors) {
      expect(await page.locator(href).count(), `ancla ${href}`).toBeGreaterThan(0);
    }
    for (const path of ['/cv.html', '/assets/cv-jaime-santana.pdf', '/favicon.svg']) {
      const response = await page.request.get(path);
      expect(response.status(), path).toBe(200);
    }
    expect(errors).toEqual([]);
  });

  test('navegación por secciones y enlace activo', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-nav-link][href="#proyectos"]').click();
    await expect(page.locator('#proyectos')).toBeInViewport();
    await expect(page.locator('[data-nav-link][href="#proyectos"]')).toHaveAttribute('aria-current', 'true');
  });

  test('menú móvil accesible con teclado y cierre con Escape', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const toggle = page.locator('[data-nav-toggle]');
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#site-nav')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();
    await toggle.click();
    await page.locator('#site-nav a[href="#contacto"]').click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('#contacto')).toBeInViewport();
  });
});

test.describe('Portafolio interactivo', () => {
  test('filtros temáticos, búsqueda sin acentos y estado vacío', async ({ page }) => {
    await page.goto('/');
    const cards = page.locator('[data-project-card]');
    const visible = page.locator('[data-project-card]:not([hidden])');
    const count = page.locator('[data-project-count]');

    await expect(visible).toHaveCount(21);
    await expect(count).toHaveText('21 proyectos');

    await page.locator('[data-filter="turismo"]').click();
    await expect(visible).toHaveCount(3);
    await expect(count).toHaveText('3 de 21 proyectos');
    await expect(page.locator('[data-filter="turismo"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-project-reset]')).toBeVisible();

    await page.locator('[data-filter="geoespacial"]').click();
    await expect(visible).toHaveCount(2);
    expect(await visible.evaluateAll((els) => els.map((e) => e.dataset.title))).toEqual([
      'PETGIS',
      'Red Hidrometeorológica de Tungurahua',
    ]);

    await page.locator('[data-filter="bomberos"]').click();
    await expect(visible).toHaveCount(3);
    expect(await visible.evaluateAll((els) => els.map((e) => e.dataset.title))).toEqual([
      'Fireman v1',
      'Fireman V2',
      'Sistema de Gestión Bomberos',
    ]);

    await page.locator('[data-filter="todos"]').click();
    await expect(visible).toHaveCount(21);

    await page.locator('#project-search').fill('pillaro');
    await expect(visible).toHaveCount(1);
    await expect(visible.locator('.project-card__title')).toHaveText('Píllaro Ciudad Leyenda');
    await expect(count).toHaveText('1 de 21 proyectos');

    await page.locator('#project-search').fill('pet');
    await expect(visible).toHaveCount(1);
    await expect(visible.locator('.project-card__title')).toHaveText('PETGIS');

    await page.locator('#project-search').fill('proyecto inexistente');
    await expect(visible).toHaveCount(0);
    await expect(page.locator('[data-empty-state]')).toBeVisible();
    await expect(count).toHaveText('0 de 21 proyectos');

    await page.locator('[data-empty-reset]').click();
    await expect(visible).toHaveCount(21);
    await expect(page.locator('#project-search')).toHaveValue('');
    await expect(page.locator('#project-search')).toBeFocused();

    // Combinación filtro + búsqueda
    await page.locator('[data-filter="turismo"]').click();
    await page.locator('#project-search').fill('morona');
    await expect(visible).toHaveCount(2);
    expect(await visible.evaluateAll((els) => els.map((e) => e.dataset.title))).toEqual([
      'App Morona Santiago',
      'Sistema Web Turístico Morona Santiago',
    ]);

    await page.locator('[data-project-reset]').click();
    await expect(visible).toHaveCount(21);
    await expect(page.locator('[data-project-reset]')).toBeHidden();
  });

  test('ficha ampliada: apertura, navegación, imagen, foco y Escape', async ({ page }) => {
    await page.goto('/');
    const dialog = page.locator('#project-dialog');
    const trigger = page.locator('[data-project-open="red-hidrometeorologica"]');
    await trigger.click();

    await expect(dialog).toBeVisible();
    await expect(page.locator('[data-dialog-title]')).toHaveText('Red Hidrometeorológica de Tungurahua');
    await expect(page.locator('[data-dialog-tag]')).toHaveText('Geoespacial');
    await expect(page.locator('[data-dialog-desc]')).toContainText('monitoreo hidrometeorológico');
    await expect(page.locator('[data-dialog-scope]')).toContainText('No se asignan año, tecnologías');
    await page.waitForFunction(() => {
      const img = document.querySelector('[data-dialog-image]');
      return img && img.complete && img.naturalWidth > 0;
    });
    const pos = await page.locator('[data-dialog-position]').textContent();
    expect(pos).toMatch(/^\d+ \/ 21$/);

    await page.locator('[data-dialog-next]').click();
    await expect(page.locator('[data-dialog-title]')).toHaveText('RIONET');
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('[data-dialog-title]')).toHaveText('RUSACCENTS');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await expect(page.locator('[data-dialog-title]')).toHaveText('Red Hidrometeorológica de Tungurahua');

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();

    // Ficha general: alcance explícito
    await page.locator('[data-project-open="beavr"]').click();
    await expect(page.locator('[data-dialog-title]')).toHaveText('BEAVR');
    await expect(page.locator('[data-dialog-tag]')).toHaveText('Proyecto de catálogo');
    await expect(page.locator('[data-dialog-scope]')).toContainText('no se completan por inferencia');
    await page.locator('[data-dialog-close]').click();
    await expect(dialog).toBeHidden();
    await expect(page.locator('[data-project-open="beavr"]')).toBeFocused();

    // Navegación dentro del conjunto filtrado
    await page.locator('[data-filter="turismo"]').click();
    await page.locator('[data-project-open="app-morona-santiago"]').click();
    await expect(page.locator('[data-dialog-position]')).toHaveText('1 / 3');
    await page.locator('[data-dialog-next]').click();
    await expect(page.locator('[data-dialog-position]')).toHaveText('2 / 3');
    await page.locator('[data-dialog-next]').click();
    await expect(page.locator('[data-dialog-position]')).toHaveText('3 / 3');
    await page.locator('[data-dialog-next]').click();
    await expect(page.locator('[data-dialog-position]')).toHaveText('1 / 3');
  });

  test('contacto: mailto real y copia al portapapeles', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: 'http://127.0.0.1:4173' });
    await page.goto('/');
    const mailtos = await page.locator('a[href^="mailto:"]').evaluateAll((els) =>
      els.map((a) => a.getAttribute('href'))
    );
    expect(mailtos.length).toBeGreaterThan(0);
    expect(mailtos.every((href) => href.includes('sistemas@santana.ec'))).toBe(true);
    await expect(page.locator('#contacto .contact-email a')).toHaveAttribute('href', 'mailto:sistemas@santana.ec');

    await page.locator('[data-copy-email]').click();
    await expect(page.locator('[data-copy-status]')).toContainText('Correo copiado: sistemas@santana.ec');
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    expect(clip).toBe('sistemas@santana.ec');
  });
});

test.describe('Responsive, accesibilidad y CV imprimible', () => {
  for (const width of [1440, 1024, 768, 390, 320]) {
    test(`sin desbordamiento horizontal a ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/', { waitUntil: 'networkidle' });
      const metrics = await page.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        cw: document.documentElement.clientWidth,
      }));
      expect(metrics.sw, `home ${width}px`).toBeLessThanOrEqual(metrics.cw);

      const offenders = await page.evaluate(() => {
        const cw = document.documentElement.clientWidth;
        return Array.from(document.querySelectorAll('body *'))
          .filter((el) => {
            const r = el.getBoundingClientRect();
            const style = getComputedStyle(el);
            if (style.position === 'fixed' || style.position === 'absolute' || style.display === 'none') return false;
            if (el.closest('svg, [aria-hidden="true"]')) return false;
            return r.width > 0 && (r.right > cw + 1 || r.left < -1);
          })
          .slice(0, 5)
          .map((el) => `${el.tagName}.${el.className}`);
      });
      expect(offenders, `elementos desbordados ${width}px`).toEqual([]);

      await page.goto('/cv.html', { waitUntil: 'networkidle' });
      const cv = await page.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        cw: document.documentElement.clientWidth,
      }));
      expect(cv.sw, `cv ${width}px`).toBeLessThanOrEqual(cv.cw);
    });
  }

  test('navegación por teclado: skip link y foco visible', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.locator('.skip-link');
    await expect(skip).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#contenido')).toBeInViewport();
    await page.keyboard.press('Tab');
    const active = await page.evaluate(() => document.activeElement?.tagName);
    expect(['A', 'BUTTON', 'INPUT']).toContain(active);
    const outline = await page.evaluate(() => {
      const el = document.activeElement;
      const s = getComputedStyle(el);
      return { width: s.outlineWidth, style: s.outlineStyle };
    });
    expect(parseFloat(outline.width)).toBeGreaterThanOrEqual(2);
    expect(outline.style).not.toBe('none');
  });

  test('movimiento reducido desactiva animaciones y transiciones', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const duration = await page.locator('.btn--primary').evaluate((el) => getComputedStyle(el).transitionDuration);
    expect(parseFloat(duration)).toBeLessThan(0.001);
    const behavior = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
    expect(behavior).toBe('auto');
  });

  test('vista imprimible y PDF válido', async ({ page, request }) => {
    await page.goto('/cv.html', { waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toHaveText('Jaime Santana');
    await expect(page.locator('section[aria-labelledby="cv-experiencia"]')).toBeVisible();
    await expect(page.locator('section[aria-labelledby="cv-proyectos"] li')).toHaveCount(21);
    await expect(page.locator('.cv-projects')).toContainText('Red Hidrometeorológica de Tungurahua');
    await expect(page.locator('.cv-toolbar')).toBeVisible();

    await page.emulateMedia({ media: 'print' });
    await expect(page.locator('.cv-toolbar')).toBeHidden();
    await expect(page.locator('.cv-sheet')).toBeVisible();
    const printText = await page.locator('.cv-sheet').innerText();
    for (const expected of [
      'Ayudante de investigación',
      'Desarrollador GeoPortal',
      'Técnico de sistemas',
      'Ingeniería en Sistemas Computacionales e Informáticos',
      'sistemas@santana.ec',
    ]) {
      expect(printText).toContain(expected);
    }

    const pdf = await request.get('/assets/cv-jaime-santana.pdf');
    expect(pdf.status()).toBe(200);
    expect(pdf.headers()['content-type']).toContain('application/pdf');
    const body = await pdf.body();
    expect(body.subarray(0, 5).toString()).toBe('%PDF-');
    expect(body.length).toBeGreaterThan(100_000);

    await page.emulateMedia({ media: 'screen' });
    await page.evaluate(() => {
      window.__printCalled = false;
      window.print = () => {
        window.__printCalled = true;
      };
    });
    await page.locator('[data-print-cv]').click();
    expect(await page.evaluate(() => window.__printCalled)).toBe(true);
  });

  test('impresión de la portada conserva contenido esencial', async ({ page }) => {
    await page.goto('/');
    await page.emulateMedia({ media: 'print' });
    await expect(page.locator('.site-header')).toBeHidden();
    await expect(page.locator('.portfolio-controls')).toBeHidden();
    await expect(page.locator('h1')).toBeVisible();
    const text = await page.locator('main').innerText();
    expect(text).toContain('Jaime Santana');
    expect(text).toContain('Honorable Gobierno Provincial de Tungurahua');
    expect(text).toContain('sistemas@santana.ec');
    const cards = page.locator('[data-project-card]');
    await expect(cards).toHaveCount(21);
    await expect(cards.first()).toBeVisible();
  });
});
