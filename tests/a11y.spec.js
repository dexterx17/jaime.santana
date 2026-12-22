import { test, expect } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

async function analyze(page, include) {
  let builder = new AxeBuilder({ page }).withTags(TAGS);
  if (include) builder = builder.include(include);
  const result = await builder.analyze();
  return result.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    help: v.help,
    nodes: v.nodes.slice(0, 4).map((n) => ({ target: n.target, summary: n.failureSummary })),
  }));
}

test.describe('Accesibilidad automatizada (axe-core)', () => {
  test('portada sin violaciones WCAG A/AA', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const violations = await analyze(page);
    console.log(JSON.stringify(violations, null, 2));
    expect(violations).toEqual([]);
  });

  test('ficha de proyecto abierta sin violaciones', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.locator('[data-project-open="petgis"]').click();
    await expect(page.locator('#project-dialog')).toBeVisible();
    const violations = await analyze(page, '#project-dialog');
    console.log(JSON.stringify(violations, null, 2));
    expect(violations).toEqual([]);
  });

  test('menú móvil abierto sin violaciones', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.locator('[data-nav-toggle]').click();
    const violations = await analyze(page, '.site-header');
    console.log(JSON.stringify(violations, null, 2));
    expect(violations).toEqual([]);
  });

  test('CV imprimible sin violaciones', async ({ page }) => {
    await page.goto('/cv.html', { waitUntil: 'networkidle' });
    const violations = await analyze(page);
    console.log(JSON.stringify(violations, null, 2));
    expect(violations).toEqual([]);
  });
});
