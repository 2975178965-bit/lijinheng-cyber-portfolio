import { access, cp, mkdir, rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });

await Promise.all([
  access('index.html'),
  access('src/styles.css'),
  access('src/main.js'),
]);

await cp('index.html', 'dist/index.html');
await cp('src', 'dist/src', { recursive: true });

console.log('Static site built in dist.');
