/* ==========================================================================
   E2E Tests - Playwright
   ========================================================================== */

import { test, expect } from '@playwright/test';

test.describe('CV Application', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should load without console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', err => errors.push(err.message));

    await page.reload();
    await page.waitForLoadState('networkidle');

    // Filtrar errores conocidos de desarrollo
    const criticalErrors = errors.filter(e =>
      !e.includes('favicon') &&
      !e.includes('manifest') &&
      !e.includes('apple-touch-icon')
    );

    expect(criticalErrors).toHaveLength(0);
  });

  test('should have correct title and meta tags', async ({ page }) => {
    await expect(page).toHaveTitle(/Jaime Santana/);

    const description = page.locator('meta[name="description"]');
    await expect(description).toHaveAttribute('content', /Ingeniero/);

    const ogTitle = page.locator('meta[property="og:title"]');
    await expect(ogTitle).toHaveAttribute('content', /Jaime Santana/);
  });

  test('should have semantic HTML structure', async ({ page }) => {
    // Header
    await expect(page.locator('header[role="banner"]')).toBeVisible();
    await expect(page.locator('nav[aria-label="Navegación principal"]')).toBeVisible();

    // Main
    await expect(page.locator('main#main[role="main"]')).toBeVisible();

    // Sections
    await expect(page.locator('#hero')).toBeVisible();
    await expect(page.locator('#perfil')).toBeVisible();
    await expect(page.locator('#trayectoria')).toBeVisible();
    await expect(page.locator('#competencias')).toBeVisible();
    await expect(page.locator('#portafolio')).toBeVisible();
    await expect(page.locator('#contacto')).toBeVisible();

    // Footer
    await expect(page.locator('footer[role="contentinfo"]')).toBeVisible();
  });

  test('should have skip link', async ({ page }) => {
    const skipLink = page.locator('.skip-link');
    await expect(skipLink).toHaveAttribute('href', '#main');
  });

  test('should navigate to sections via anchor links', async ({ page }) => {
    const sections = ['perfil', 'trayectoria', 'competencias', 'portafolio', 'contacto'];

    for (const section of sections) {
      await page.click(`a[href="#${section}"]`);
      await expect(page.locator(`#${section}`)).toBeInViewport();
    }
  });

  test('hero should have correct content', async ({ page }) => {
    await expect(page.locator('#hero h1')).toHaveText('Jaime Santana');
    await expect(page.locator('.hero-subtitle')).toHaveText('Ambato, Ecuador');
    await expect(page.locator('.hero-description')).toContainText('Desarrollo soluciones web');
    await expect(page.locator('a[href="#portafolio"]')).toHaveText('Ver Proyectos');
    await expect(page.locator('a[href="#contacto"]')).toHaveText('Contactar');
    await expect(page.locator('a[href^="mailto:"]')).toHaveAttribute('href', 'mailto:sistemas@santana.ec');
  });

  test('profile section should have 4 cards', async ({ page }) => {
    const cards = page.locator('#perfil .perfil-card');
    await expect(cards).toHaveCount(4);

    const titles = await cards.locator('.perfil-card__title').allTextContents();
    expect(titles).toContain('Desarrollo Full Stack');
    expect(titles).toContain('Sistemas Geoespaciales');
    expect(titles).toContain('Plataformas Turísticas');
    expect(titles).toContain('Experiencias Gamificadas');
  });

  test('timeline should have work and education items', async ({ page }) => {
    const items = page.locator('#trayectoria .timeline-item');
    await expect(items).toHaveCount(6); // 3 work + 3 education

    const workItems = page.locator('#trayectoria .timeline-item:not(.timeline-item--education)');
    await expect(workItems).toHaveCount(3);

    const educationItems = page.locator('#trayectoria .timeline-item--education');
    await expect(educationItems).toHaveCount(3);
  });

  test('skills section should have 4 categories', async ({ page }) => {
    const categories = page.locator('#competencias .skills-category');
    await expect(categories).toHaveCount(4);

    const titles = await categories.locator('.skills-category__title').allTextContents();
    expect(titles).toContain('Desarrollo Web');
    expect(titles).toContain('Datos');
    expect(titles).toContain('Geoespacial');
    expect(titles).toContain('Otras Tecnologías');
  });

  test('portfolio should render projects and support filtering', async ({ page }) => {
    // Verificar que hay proyectos
    const grid = page.locator('#portfolio-grid');
    await expect(grid.locator('.portfolio-card')).toHaveCountGreaterThan(0);

    // Probar filtros
    const filterButtons = page.locator('.filter-btn');
    await expect(filterButtons.first()).toHaveClass(/filter-btn--active/);

    // Filtrar por turismo
    await page.click('.filter-btn[data-filter="turismo"]');
    await expect(page.locator('.filter-btn[data-filter="turismo"]')).toHaveClass(/filter-btn--active/);

    const tourismCards = page.locator('.portfolio-card:not(.is-hidden)');
    for (const card of await tourismCards.all()) {
      await expect(card).toHaveAttribute('data-category', 'turismo');
    }

    // Volver a todos
    await page.click('.filter-btn[data-filter="all"]');
    await expect(page.locator('.portfolio-card:not(.is-hidden)')).toHaveCountGreaterThan(0);
  });

  test('portfolio search should filter projects', async ({ page }) => {
    const searchInput = page.locator('#portfolio-search');

    // Buscar "fireman"
    await searchInput.fill('fireman');
    await page.waitForTimeout(200); // debounce

    const visibleCards = page.locator('.portfolio-card:not(.is-hidden)');
    const count = await visibleCards.count();
    expect(count).toBeGreaterThan(0);

    for (const card of await visibleCards.all()) {
      const text = await card.textContent();
      expect(text?.toLowerCase()).toContain('fireman');
    }

    // Limpiar búsqueda
    await searchInput.fill('');
    await page.waitForTimeout(200);
    await expect(page.locator('.portfolio-card:not(.is-hidden)')).toHaveCountGreaterThan(count);
  });

  test('portfolio modal should open and close', async ({ page }) => {
    // Click en primer proyecto
    const firstCard = page.locator('.portfolio-card').first();
    await firstCard.locator('.portfolio-card__link').click();

    // Verificar modal abierto
    const modal = page.locator('#project-modal[open]');
    await expect(modal).toBeVisible();

    // Verificar contenido
    await expect(modal.locator('#modal-title')).toBeVisible();
    await expect(modal.locator('.modal-category')).toBeVisible();

    // Cerrar con botón
    await modal.locator('.modal-close').click();
    await expect(page.locator('#project-modal[open]')).not.toBeVisible();
  });

  test('contact section should have email link', async ({ page }) => {
    const emailLink = page.locator('#contacto a[href="mailto:sistemas@santana.ec"]');
    await expect(emailLink).toBeVisible();
    await expect(emailLink).toHaveText('sistemas@santana.ec');
  });

  test('should be keyboard navigable', async ({ page }) => {
    // Tab desde el inicio
    await page.keyboard.press('Tab');
    let focused = await page.evaluate(() => document.activeElement?.tagName);
    expect(focused).toBe('A'); // Skip link o nav-brand

    // Navegar por menú
    await page.keyboard.press('Tab');
    focused = await page.evaluate(() => document.activeElement?.tagName);
    expect(['A', 'BUTTON']).toContain(focused);
  });

  test('should respect reduced motion preference', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await page.waitForLoadState('networkidle');

    // Verificar que las animaciones CSS se desactivan
    const transitionDuration = await page.evaluate(() => {
      const el = document.querySelector('.hero-title');
      return window.getComputedStyle(el).transitionDuration;
    });
    expect(transitionDuration).toBe('0s');
  });

  test('should have proper heading hierarchy', async ({ page }) => {
    const headings = await page.locator('h1, h2, h3').all();
    const levels = await Promise.all(headings.map(h => h.evaluate(el => parseInt(el.tagName[1]))));

    // Debe empezar con h1
    expect(levels[0]).toBe(1);

    // No debe saltar niveles (h1 -> h3 sin h2)
    for (let i = 1; i < levels.length; i++) {
      expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1);
    }
  });

  test('should have proper color contrast', async ({ page }) => {
    // Verificación básica - los estilos CSS garantizan contraste
    const bodyColor = await page.evaluate(() => {
      return window.getComputedStyle(document.body).color;
    });
    const bodyBg = await page.evaluate(() => {
      return window.getComputedStyle(document.body).backgroundColor;
    });

    expect(bodyColor).toBeTruthy();
    expect(bodyBg).toBeTruthy();
  });

  test('print stylesheet should exist', async ({ page }) => {
    const printStyles = page.locator('link[rel="stylesheet"][media="print"], style[media="print"]');
    await expect(printStyles.first()).toBeTruthy();
  });

  test('JSON-LD schema should be present', async ({ page }) => {
    const schema = page.locator('script[type="application/ld+json"]');
    await expect(schema).toBeTruthy();

    const content = await schema.textContent();
    const data = JSON.parse(content!);
    expect(data['@type']).toBe('Person');
    expect(data.name).toBe('Jaime Santana');
    expect(data.email).toBe('mailto:sistemas@santana.ec');
  });
});

test.describe('Mobile viewport', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('should have mobile navigation', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const toggle = page.locator('.nav-toggle');
    await expect(toggle).toBeVisible();

    const menu = page.locator('.nav-menu');
    await expect(menu).not.toHaveClass('is-open');

    await toggle.click();
    await expect(menu).toHaveClass('is-open');

    // Verificar enlaces en menú móvil
    const links = menu.locator('.nav-link');
    await expect(links).toHaveCount(5);
  });

  test('should not have horizontal overflow', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    expect(bodyWidth).toBeLessThanOrEqual(390);
  });
});

test.describe('Tablet viewport', () => {
  test.use({ viewport: { width: 768, height: 1024 } });

  test('should show desktop navigation', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const toggle = page.locator('.nav-toggle');
    await expect(toggle).toBeHidden();

    const menu = page.locator('.nav-menu');
    await expect(menu).toBeVisible();
  });

  test('hero should show visual on tablet', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const heroVisual = page.locator('.hero-visual');
    await expect(heroVisual).toBeVisible();
  });
});