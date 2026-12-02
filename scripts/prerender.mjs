// Pre-renderiza la home: escribe el HTML completo dentro de <div id="root"> para que
// Google y las IA lean el contenido sin ejecutar JavaScript.
// Uso: node scripts/prerender.mjs <carpeta-de-salida> <base>
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const outDir = path.resolve(process.argv[2] || 'dist');
const base = process.argv[3] || '/';
const ssrDir = path.resolve('.ssr-build');

execSync(`npx vite build --ssr src/entry-server.tsx --outDir ${ssrDir} --base=${base} --emptyOutDir`, {
  stdio: 'inherit',
});
const entry = fs.readdirSync(ssrDir).find((f) => f.startsWith('entry-server'));
const { render } = await import(pathToFileURL(path.join(ssrDir, entry)).href);
const appHtml = render();

const indexPath = path.join(outDir, 'index.html');
const html = fs.readFileSync(indexPath, 'utf8');
if (!html.includes('<div id="root"></div>')) throw new Error('No se encontró <div id="root"></div>');
fs.writeFileSync(indexPath, html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`));
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`Pre-render OK → ${indexPath} (${Math.round(appHtml.length / 1024)} KB de HTML)`);
