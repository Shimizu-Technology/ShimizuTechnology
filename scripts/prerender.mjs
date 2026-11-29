import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

const vite = await createServer({
  configFile: false,
  appType: 'custom',
  esbuild: { jsx: 'automatic' },
  server: { middlewareMode: true, watch: null, ws: false },
});

try {
  const { renderStaticPage, projectSlugs, previousWorkUrl, workFilterIds } = await vite.ssrLoadModule('/src/static-pages.tsx');
  for (const slug of [...projectSlugs, undefined]) {
    const path = slug ? `dist/work/${slug}/index.html` : 'dist/404.html';
    const html = await readFile(path, 'utf8');
    const placeholder = '<!-- Static page content -->';
    if (!html.includes(placeholder)) throw new Error(`Missing static page placeholder in ${path}`);

    // Resolve the breadcrumb as soon as the static markup is parsed, even if the main bundle is slow.
    const restoreBreadcrumb = slug ? `<script>document.getElementById('project-back').href = (${previousWorkUrl.toString()})(document.referrer, location.origin, ${JSON.stringify(workFilterIds)});</script>` : '';
    const rendered = html.replace(placeholder, () => renderStaticPage(slug));
    const breadcrumbPlaceholder = '<!-- Restore Work filter -->';
    if (slug && !rendered.includes(breadcrumbPlaceholder)) throw new Error(`Missing breadcrumb placeholder in ${path}`);
    await writeFile(path, rendered.replace(breadcrumbPlaceholder, () => restoreBreadcrumb));
  }
} finally {
  await vite.close();
}
