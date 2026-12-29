import { StrictMode, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './base.css';

/** Takes over the finished HTML of a built page. On the dev server the page is empty, so it's drawn here before it shows. */
export default function mount(page: ReactNode) {
  const root = document.getElementById('root')!;
  const app = <StrictMode>{page}</StrictMode>;
  if (root.firstElementChild) hydrateRoot(root, app);
  else flushSync(() => createRoot(root).render(app));
}
