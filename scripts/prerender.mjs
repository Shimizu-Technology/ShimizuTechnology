import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

const vite = await createServer({
  configFile: false,
  appType: 'custom',
  esbuild: { jsx: 'automatic' },
  server: { middlewareMode: true, watch: null, ws: false },
});

const contentPlaceholder = '<!-- Static page content -->';
const breadcrumbPlaceholder = '<!-- Restore Work filter -->';

try {
  const { renderStaticPage, pagePaths, previousWorkUrl, workFilterIds } = await vite.ssrLoadModule('/src/static-pages.tsx');

  // Run before the main bundle. The serialized resolver takes all its inputs as arguments.
  const restoreBreadcrumb = `<script>
      (() => {
        const link = document.getElementById('project-back');
        if (link) link.href = (${previousWorkUrl.toString()})(document.referrer, location.origin, ${JSON.stringify(workFilterIds)});
      })();
    </script>`;

  for (const page of pagePaths) {
    const path = `dist${page.endsWith('/') ? `${page}index.html` : page}`;
    const isProject = /^\/work\/./.test(page);
    const html = await readFile(path, 'utf8');
    if (!html.includes(`data-page="${page}"`)) throw new Error(`Wrong or missing data-page in ${path}`);
    if (!html.includes(contentPlaceholder)) throw new Error(`Missing static page placeholder in ${path}`);
    if (isProject && !html.includes(breadcrumbPlaceholder)) throw new Error(`Missing breadcrumb placeholder in ${path}`);
    await writeFile(path, html
      .replace(contentPlaceholder, () => renderStaticPage(page))
      .replace(breadcrumbPlaceholder, () => restoreBreadcrumb));
  }
} finally {
  await vite.close();
}
