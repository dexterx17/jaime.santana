/* ============================================================
   Verificaciones del CV (Node sin dependencias)
   Uso: node tests/checks.mjs
   Comprueba: integridad de datos con la base común, SEO/a11y
   estático, enlaces y recursos internos, impresión y estructura.
   ============================================================ */
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
const css = readFileSync(join(ROOT, 'assets/css/styles.css'), 'utf8');
const js = readFileSync(join(ROOT, 'assets/js/main.js'), 'utf8');

let fallos = 0, ok = 0;
function check(nombre, cond, detalle) {
  if (cond) { ok += 1; console.log(`  ✓ ${nombre}`); }
  else { fallos += 1; console.error(`  ✗ ${nombre}${detalle ? ' — ' + detalle : ''}`); }
}

console.log('— SEO y estructura —');
check('html lang="es"', /<html lang="es">/.test(html));
check('meta robots noindex,nofollow', /<meta name="robots" content="noindex, nofollow">/.test(html));
check('title con nombre y ubicación', /<title>[^<]*Jaime Santana[^<]*<\/title>/.test(html) && /Ambato/.test(html.match(/<title>([^<]*)<\/title>/)?.[1] || ''));
check('meta description', /<meta name="description" content="[^"]{60,}">/.test(html));
check('un solo h1', (html.match(/<h1[\s>]/g) || []).length === 1);
check('h2 por sección (5)', (html.match(/<h2[\s>]/g) || []).length === 5);
check('JSON-LD válido', (() => { try { JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]); return true; } catch { return false; } })());
check('landmarks: header/main/footer', html.includes('<header') && html.includes('<main') && html.includes('<footer'));
check('skip-link', html.includes('class="skip-link"'));

console.log('— Accesibilidad estática —');
const imgs = html.match(/<img\b[^>]*>/g) || [];
check(`todas las imágenes con alt (${imgs.length})`, imgs.length > 0 && imgs.every(t => /\balt="[^"]*"/.test(t)));
check('botones de filtro con aria-pressed', (html.match(/aria-pressed="/g) || []).length >= 7);
check('contenedor de conteo aria-live', html.includes('aria-live="polite"'));
check('diálogo con aria-labelledby', /<dialog[^>]*aria-labelledby="dialogo-titulo"/.test(html));
check('menú móvil aria-expanded/controls', html.includes('aria-expanded="false"') && html.includes('aria-controls="menu-movil"'));
check('CSS: foco visible', css.includes(':focus-visible'));
check('CSS: prefers-reduced-motion', css.includes('prefers-reduced-motion'));
check('CSS: impresión @media print', css.includes('@media print') && css.includes('@page'));

console.log('— Integridad de datos (base común v1.0) —');
const nombresBase = ['RankTT','Fireman V2','EXBI','Haku Fit','Nova Network','Fireman v1','El Informativo','PACAT','RUSACCENTS','PETGIS','SOMEC','Píllaro Ciudad Leyenda','RIONET','EPMC','Sistema de Gestión Bomberos','BEAVR','Sistema Web Turístico Morona Santiago','App Morona Santiago','Proyecto DIDE de Turismo para Tungurahua','WEKAIN','Red Hidrometeorológica de Tungurahua'];
const faltan = nombresBase.filter(n => !html.includes(`>${n}</span>`));
check('21 proyectos del catálogo presentes', faltan.length === 0, faltan.join(', '));
check('sin “Guaytambos” (no está en la base)', !/guaytambos/i.test(html));
const prohibidos = [
  ['teléfono +593 983706086', '+593 983706086'],
  ['teléfono alternativo', '0983706086'],
  ['fecha de nacimiento', '8 Feb 1990'],
  ['edad', '>Age<'],
  ['dirección exacta', 'Bolivar y Cevallos'],
  ['contadores sin soporte', '12,463'],
  ['Happy Clients', 'Happy Clients'],
  ['porcentaje de habilidad (100%)', 'aria-valuenow'],
  ['handle de GitHub', 'dexterx17'],
  ['marca “Freelance: Available”', 'Available'],
  ['testimonios', 'testimonios'],
];
prohibidos.forEach(([n, s]) => check(`sin ${n}`, !html.includes(s) && !css.includes(s)));
check('correo correcto y único canal', html.includes('sistemas@santana.ec'));
check('nota de trayectoria hasta 2019', html.includes('registra actividad publicada hasta 2019'));
check('ecoturismo marcado sin título', html.includes('sin título concluido') && html.includes('no constituyen un título'));

console.log('— Recursos internos —');
const refs = [...html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)].map(m => m[1]);
const faltantes = [...new Set(refs)].filter(r => !existsSync(join(ROOT, r)));
check(`${new Set(refs).size} recursos locales existen`, faltantes.length === 0, faltantes.join(', '));
const anclas = [...html.matchAll(/href="#([a-z-]+)"/g)].map(m => m[1]);
const sinAncla = [...new Set(anclas)].filter(a => !html.includes(`id="${a}"`));
check(`anclas internas resuelven (${new Set(anclas).size})`, sinAncla.length === 0, sinAncla.join(', '));
check('sin recursos externos http(s) en HTML', !/(?:src|href)="https?:/.test(html));
check('JS referenciado existe', existsSync(join(ROOT, 'assets/js/main.js')));
check('JS: sin errores de sintaxis básicos (llaves balanceadas)', (() => { let n = 0; for (const c of js) { if (c === '{') n++; if (c === '}') n--; } return n === 0; })());
check('img del diálogo presente', html.includes('id="dialogo-img"'));

console.log('— Entregables —');
check('README.md', existsSync(join(ROOT, 'README.md')));
check('docs/INFORME_EJECUCION.md', existsSync(join(ROOT, 'docs/INFORME_EJECUCION.md')));
const mruta = join(ROOT, 'benchmark-result.json');
if (existsSync(mruta)) {
  try {
    const m = JSON.parse(readFileSync(mruta, 'utf8'));
    const claves = ['schema_version','run_id','provider','model','agent_tool','reasoning_mode','input_version','status','stack','install_command','dev_command','build_command','test_command','artifact_path','port','base_path_supported','started_at','ended_at','elapsed_seconds','input_tokens','output_tokens','cached_tokens','reasoning_tokens','cost_usd','cost_source','human_interventions','requirements','tests','evidence','known_issues'];
    const sin = claves.filter(k => !(k in m));
    check('benchmark-result.json con claves requeridas', sin.length === 0, sin.join(', '));
    check('status válido', ['complete','partial','blocked'].includes(m.status));
    const reqOK = ['hero','profile','experience_education','skills','portfolio','contact','printable_cv','seo_accessibility','runnable'].every(k => ['pass','partial','fail','not_tested'].includes(m.requirements?.[k]));
    check('requirements con valores válidos', reqOK);
  } catch (e) { check('benchmark-result.json parsea', false, e.message); }
} else {
  console.log('  … benchmark-result.json aún no existe (se valida al final)');
}

console.log(`\nResultado: ${ok} comprobaciones OK, ${fallos} fallos`);
process.exit(fallos === 0 ? 0 : 1);
