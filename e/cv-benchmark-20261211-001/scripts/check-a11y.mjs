/* ==========================================================================
   Accessibility Check Script
   Usa axe-core para validar accesibilidad
   ========================================================================== */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DIST_DIR = path.resolve(__dirname, '../dist');
const REPORT_DIR = path.resolve(__dirname, '../a11y-report');

async function checkAccessibility(): Promise<void> {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('❌ Directorio dist/ no encontrado. Ejecuta "npm run build" primero.');
    process.exit(1);
  }

  if (!fs.existsSync(REPORT_DIR)) {
    fs.mkdirSync(REPORT_DIR, { recursive: true });
  }

  // Servir el sitio temporalmente para testing
  console.log('🔍 Iniciando servidor temporal para testing de accesibilidad...');

  const server = execSync('npx serve -s dist -l 4173', {
    cwd: __dirname,
    stdio: 'pipe',
    timeout: 5000,
  });

  // Usar playwright + axe-core para testing
  const script = `
    const { chromium } = require('playwright');
    const AxeBuilder = require('@axe-core/playwright').default;

    async function run() {
      const browser = await chromium.launch();
      const page = await browser.newPage();
      await page.goto('http://localhost:4173');

      const results = await new AxeBuilder({ page }).analyze();

      console.log('=== Accessibility Report ===');
      console.log('Violations:', results.violations.length);
      console.log('Passes:', results.passes.length);
      console.log('Incomplete:', results.incomplete.length);
      console.log('Inapplicable:', results.inapplicable.length);

      if (results.violations.length > 0) {
        console.log('\\n=== VIOLATIONS ===');
        results.violations.forEach(v => {
          console.log('\\n- ' + v.id + ' (' + v.impact + ')');
          console.log('  ' + v.description);
          console.log('  Nodos afectados:', v.nodes.length);
          v.nodes.slice(0, 3).forEach(n => {
            console.log('    - ' + n.target.join(' '));
          });
        });
      }

      // Guardar reporte JSON
      const fs = require('fs');
      fs.writeFileSync('a11y-report/axe-results.json', JSON.stringify(results, null, 2));

      await browser.close();

      if (results.violations.some(v => v.impact === 'critical' || v.impact === 'serious')) {
        process.exit(1);
      }
    }

    run().catch(err => {
      console.error(err);
      process.exit(1);
    });
  `;

  const scriptPath = path.join(REPORT_DIR, 'run-a11y.mjs');
  fs.writeFileSync(scriptPath, script);

  try {
    execSync('node run-a11y.mjs', {
      cwd: REPORT_DIR,
      stdio: 'inherit',
      timeout: 60000,
    });
    console.log('✅ Verificación de accesibilidad completada');
  } catch (error) {
    console.error('❌ Errores de accesibilidad encontrados');
    process.exit(1);
  }
}

checkAccessibility().catch(console.error);