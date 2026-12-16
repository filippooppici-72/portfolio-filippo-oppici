// Build per Vercel: assembla dist/ con il sito e gli asset come file veri.
// Gli asset (foto, loghi, CV PDF) sono conservati in assets-src/*.b64 perche'
// lo strumento usato per il primo caricamento su GitHub accetta solo testo;
// qui vengono decodificati in dist/assets/ a ogni deploy.
import { mkdirSync, readdirSync, readFileSync, writeFileSync, copyFileSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/assets', { recursive: true });
mkdirSync('dist/admin', { recursive: true });

for (const f of ['index.html', 'content.json', 'content-loader.js']) {
  copyFileSync(f, 'dist/' + f);
}
copyFileSync('admin/index.html', 'dist/admin/index.html');

let n = 0;
for (const f of readdirSync('assets-src')) {
  if (!f.endsWith('.b64')) continue;
  const name = f.slice(0, -4);
  writeFileSync('dist/assets/' + name, Buffer.from(readFileSync('assets-src/' + f, 'utf8').trim(), 'base64'));
  n++;
}
console.log('Build completata: dist/ con', n, 'asset decodificati.');
