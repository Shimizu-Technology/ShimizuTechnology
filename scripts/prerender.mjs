import { readFile, rm, writeFile } from 'node:fs/promises';
import react from '@vitejs/plugin-react';
import { build } from 'vite';

// Built, not run from source, so pictures get the same hashed addresses as in the browser bundle.
const out = 'dist-ssr';
await build({
  configFile: false, publicDir: false, logLevel: 'warn', plugins: [react()],
  build: { outDir: out, emptyOutDir: true, ssr: 'src/site/static.tsx' },
});

const contentPlaceholder = '<!-- Static page content -->';
const breadcrumbPlaceholder = '<!-- Restore Work filter -->';

try {
  const { renderStaticPage, pagePaths, pageStyle, previousWorkUrl, workFilterIds } = await import(`../${out}/static.js`);

  // Run before the main bundle. The serialized resolver takes all its inputs as arguments.
  const restoreBreadcrumb = `<script>
      (() => {
        const link = document.getElementById('project-back');
        if (link) link.href = (${previousWorkUrl.toString()})(document.referrer, location.origin, ${JSON.stringify(workFilterIds)});
      })();
    </script>`;

  const flight = `<script>\n${await readFile('src/site/flight.js', 'utf8')}</script>\n  </head>`;

  for (const page of pagePaths) {
    const path = `dist${page.endsWith('/') ? `${page}index.html` : page}`;
    const isProject = /^\/work\/./.test(page);
    const html = await readFile(path, 'utf8');
    if (!html.includes(`data-page="${page}"`)) throw new Error(`Wrong or missing data-page in ${path}`);
    if (!html.includes(contentPlaceholder)) throw new Error(`Missing static page placeholder in ${path}`);
    if (isProject && !html.includes(breadcrumbPlaceholder)) throw new Error(`Missing breadcrumb placeholder in ${path}`);
    const content = renderStaticPage(page);
    if (content.includes('/src/')) throw new Error(`Unbuilt picture address in ${path}`);
    const style = pageStyle(page);
    await writeFile(path, html
      .replace('<html ', () => (style ? `<html style="${style}" ` : '<html '))
      .replace('</head>', () => (page === '/' || page === '/work/' ? flight : '</head>'))
      .replace(contentPlaceholder, () => content)
      .replace(breadcrumbPlaceholder, () => restoreBreadcrumb));
  }
} finally {
  await rm(out, { recursive: true, force: true });
}
