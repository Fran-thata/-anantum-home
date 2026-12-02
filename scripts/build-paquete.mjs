// Genera el paquete para subir a anantumclinics.com/home-nueva/ (fase de prueba).
// Uso: npm run paquete  → paquete/home-nueva.zip
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const BASE = '/home-nueva/';
const out = path.resolve('paquete/home-nueva');
fs.rmSync('paquete', { recursive: true, force: true });
execSync(`npx vite build --base=${BASE} --outDir ${out} --emptyOutDir`, { stdio: 'inherit' });
// Pre-render: el texto de la home va dentro del HTML (Google y las IA lo leen sin JavaScript)
execSync(`node scripts/prerender.mjs ${out} ${BASE}`, { stdio: 'inherit' });

const indexPath = path.join(out, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');
const inject = [
  // Fase de prueba: que Google no indexe la URL temporal. QUITAR al pasarla a la portada.
  '<meta name="robots" content="noindex, nofollow" />',
  // Mismo consentimiento + GA4 + Google Ads + Meta Pixel que la web actual (sin modificar).
  '<link rel="stylesheet" href="/assets/anantum-consent.css?v=20261126-consent-v2" />',
  '<script src="/assets/anantum-consent-utm-20261130.js"></script>',
].join('\n    ');
html = html.replace('</head>', `    ${inject}\n  </head>`);
fs.writeFileSync(indexPath, html);

// Copiar solo las imágenes locales que usa la home (el plugin de vite.config copia a dist/, no aquí)
const bundle = fs.readdirSync(path.join(out, 'assets')).filter((f) => f.endsWith('.js'))
  .map((f) => fs.readFileSync(path.join(out, 'assets', f), 'utf8')).join('\n');
const srcImg = path.resolve('src/assets/images');
const dstImg = path.join(out, 'src/assets/images');
fs.mkdirSync(dstImg, { recursive: true });
for (const f of fs.readdirSync(srcImg)) {
  if (bundle.includes(f)) fs.copyFileSync(path.join(srcImg, f), path.join(dstImg, f));
}
// Comprimir las JPG (máx. 1600 px, calidad 80) para que la página cargue rápido
execSync(`python3 -c "import sys,glob;from PIL import Image\nfor f in glob.glob(sys.argv[1]+'/*.jpg'):\n im=Image.open(f).convert('RGB');im.thumbnail((1600,1600));im.save(f,quality=80,optimize=True,progressive=True)" ${dstImg}`);
// Quitar restos de la plantilla de AI Studio
fs.rmSync(path.join(out, 'assets/aistudio'), { recursive: true, force: true });

execSync('cd paquete && zip -rq home-nueva.zip home-nueva', { stdio: 'inherit' });
console.log('Paquete listo: paquete/home-nueva.zip');
