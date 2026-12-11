/* ==========================================================================
   Generador de Sitemap XML
   ========================================================================== */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = process.env.SITE_URL || 'https://jaime.santana.ec';
const OUTPUT_DIR = path.resolve(__dirname, '../dist');

const routes = [
  { url: '', changefreq: 'monthly', priority: 1.0 },
  // Las secciones son anclas en la misma página, no URLs separadas
];

function generateSitemap() {
  const today = new Date().toISOString().split('T')[0];

  const urls = routes.map(route => `  <url>
    <loc>${BASE_URL}${route.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
}

function generateRobots() {
  return `User-agent: *
Disallow: /

# Variantes experimentales - no indexar
User-agent: *
Disallow: /e/

Sitemap: ${BASE_URL}/sitemap.xml
`;
}

function main() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const sitemap = generateSitemap();
  const robots = generateRobots();

  fs.writeFileSync(path.join(OUTPUT_DIR, 'sitemap.xml'), sitemap);
  fs.writeFileSync(path.join(OUTPUT_DIR, 'robots.txt'), robots);

  console.log('✅ sitemap.xml y robots.txt generados en dist/');
}

main();