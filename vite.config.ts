import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import netlifyRedirects from './scripts/netlify-redirects';
import previewPages from './scripts/preview-pages';
import { projectSlugs } from './src/data/projectPages';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), previewPages(), netlifyRedirects()],
  build: {
    rollupOptions: {
      input: {
        notFound: fileURLToPath(new URL('./404.html', import.meta.url)),
        home: fileURLToPath(new URL('./index.html', import.meta.url)),
        work: fileURLToPath(new URL('./work/index.html', import.meta.url)),
        services: fileURLToPath(new URL('./services/index.html', import.meta.url)),
        care: fileURLToPath(new URL('./services/care/index.html', import.meta.url)),
        payroll: fileURLToPath(new URL('./payroll/index.html', import.meta.url)),
        events: fileURLToPath(new URL('./events/index.html', import.meta.url)),
        contact: fileURLToPath(new URL('./contact/index.html', import.meta.url)),
        ...Object.fromEntries(projectSlugs.map((slug) => [
          `project-${slug}`, fileURLToPath(new URL(`./work/${slug}/index.html`, import.meta.url)),
        ])),
        hafaWorkouts: fileURLToPath(new URL('./hafa-workouts-app.html', import.meta.url)),
        hafaBaby: fileURLToPath(new URL('./hafa-baby-app.html', import.meta.url)),
        hafaRemote: fileURLToPath(new URL('./hafa-remote-app.html', import.meta.url)),
        littleIsland: fileURLToPath(new URL('./little-island-app.html', import.meta.url)),
      },
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
