import { createRoot, hydrateRoot } from 'react-dom/client';
import { previousWorkUrl, workFilterIds } from './lib/workFilter';
import { renderPage } from './pages';
import './index.css';
import './marketing.css';
import './project-pages.css';

const root = document.getElementById('root')!;
const page = renderPage(
  document.documentElement.dataset.page!,
  previousWorkUrl(document.referrer, window.location.origin, workFilterIds),
);

// The production build ships the finished page. `npm run dev` starts from an empty root.
if (root.firstElementChild) hydrateRoot(root, page);
else createRoot(root).render(page);
