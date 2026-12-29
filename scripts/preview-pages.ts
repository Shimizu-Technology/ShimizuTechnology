import type { Plugin } from 'vite';

/** On the dev server only: the twelve project pages of the design preview share one empty page. */
export default function previewPages(): Plugin {
  return {
    name: 'preview-pages',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const slug = /^\/_directions\/(?:d\/([a-z-]+)|d-project\?p=([a-z-]+))$/.exec(request.url ?? '');
        if (slug?.[2]) { response.writeHead(302, { Location: `/_directions/d/${slug[2]}` }).end(); return; }
        if (slug) request.url = '/_directions/d-project.html';
        next();
      });
    },
  };
}
