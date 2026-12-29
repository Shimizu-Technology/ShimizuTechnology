// Builds the design preview, Home and the twelve project pages, as finished HTML in dist-preview/. It never touches dist/.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import react from '@vitejs/plugin-react';
import { build } from 'vite';

const out = 'dist-preview';
const shared = { configFile: false, plugins: [react()], logLevel: 'warn' };

await build({ ...shared, build: { outDir: out, rollupOptions: { input: ['_directions/d.html', '_directions/d-project.html'] } } });
await build({ ...shared, publicDir: false, build: { outDir: 'dist-ssr', ssr: 'src/_directions/d/static.tsx' } });

const { pages } = await import('../dist-ssr/static.js');
const empty = '<div id="root"></div>';
const shells = Object.fromEntries(await Promise.all(['d.html', 'd-project.html'].map(async (name) => [name, await readFile(`${out}/_directions/${name}`, 'utf8')])));
await mkdir(`${out}/_directions/d`, { recursive: true });

for (const { file, from, title, style, content } of pages()) {
  let html = shells[from].replaceAll(' blocking="render"', '');
  if (!html.includes(empty)) throw new Error(`No empty root in ${from}`);
  if (title) html = html.replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`);
  if (style) html = html.replace('<html lang="en">', () => `<html lang="en" class="px-page" style="${style}">`);
  await writeFile(`${out}/_directions/${file}`, html.replace(empty, () => `<div id="root">${content}</div>`));
}
await rm(`${out}/_directions/d-project.html`);

// Files come before these rules. The rest of the site is the live one.
await writeFile(`${out}/_redirects`, `/ /_directions/d 302
/_directions/d-project p=:slug /_directions/d/:slug 302
/_directions/* /_directions/d 302
/* https://shimizu-technology.com/:splat 302
`);
