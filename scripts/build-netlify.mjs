import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const output = path.join(root, 'dist');
// Publish only web assets, never repository metadata or production-domain config.
const files = [
  'index.html', 'past.html', 'styles.css', 'redesign.css',
  'aurora.js', 'sparkle-trail.js', 'filter-past-shows.js',
  'favicon.png', 'glitter.jpg', 'tungsten.otf', 'eras.ttf',
  'assets/fonts/bodoni-moda-latin.woff2', 'assets/fonts/bodoni-moda-OFL.txt',
  'stage/index.html', 'stage/stage.css',
];
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const file of files) {
  const destination = path.join(output, file);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(path.join(root, file), destination);
}
// Run the existing show generator against the output, preserving source HTML.
fs.copyFileSync(path.join(root, 'shows.txt'), path.join(output, 'shows.txt'));
try {
  execFileSync(process.execPath, [path.join(root, 'scripts/build-shows.mjs')], {
    cwd: output,
    stdio: 'inherit',
  });
} finally {
  fs.rmSync(path.join(output, 'shows.txt'), { force: true });
}
console.log('Built Netlify review site in dist/');

