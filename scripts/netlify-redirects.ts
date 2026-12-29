import { existsSync, readFileSync, statSync } from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { join } from 'node:path';
import type { Plugin } from 'vite';

type Next = () => void;

const rules = readFileSync('public/_redirects', 'utf8').split('\n')
  .map((line) => line.trim().split(/\s+/))
  .filter(([from]) => from && !from.startsWith('#'));

const isFile = (path: string) => existsSync(path) && statSync(path).isFile();

/** Netlify's order: a real file first, then the first rule that matches. */
function follow(roots: string[]) {
  return (request: IncomingMessage, response: ServerResponse, next: Next) => {
    const [address, query] = (request.url ?? '/').split('?');
    let path: string;
    try {
      path = decodeURIComponent(address);
    } catch {
      path = address;
    }
    if (roots.some((root) => isFile(join(root, path)))) return next();
    // Netlify answers /page with page.html.
    if (roots.some((root) => isFile(join(root, `${path}.html`)))) {
      request.url = `${address}.html${query ? `?${query}` : ''}`;
      return next();
    }
    if (roots.some((root) => isFile(join(root, path, 'index.html')))) {
      // Netlify also answers a folder's address without its last slash.
      if (!path.endsWith('/')) request.url = `${address}/${query ? `?${query}` : ''}`;
      return next();
    }

    const rule = rules.find(([from]) => (from.endsWith('/*') ? path.startsWith(from.slice(0, -1)) : path === from));
    if (!rule) return next();
    const [, to, status] = rule;
    if (status === '301') {
      response.writeHead(301, { Location: to + (query ? `?${query}` : '') }).end();
      return;
    }
    if (status === '404') {
      const file = roots.map((root) => join(root, to)).find(isFile);
      if (file) {
        response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }).end(readFileSync(file));
        return;
      }
    }
    request.url = to + (query ? `?${query}` : '');
    next();
  };
}

/** Lets `npm run dev` and `npm run preview` answer the same addresses as Netlify, including real 404s. */
export default function netlifyRedirects(): Plugin {
  return {
    name: 'netlify-redirects',
    configurePreviewServer(server) {
      server.middlewares.use(follow([server.config.build.outDir]));
    },
    configureServer(server) {
      const handle = follow(['public', '.']);
      server.middlewares.use((request, response, next) => {
        if (request.headers.accept?.includes('text/html')) handle(request, response, next);
        else next();
      });
    },
  };
}
