import { StrictMode, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import './base.css';

/** Draws the page before the browser shows it, as the real build's finished HTML will. */
export default function mount(page: ReactNode) {
  const root = createRoot(document.getElementById('root')!);
  flushSync(() => root.render(<StrictMode>{page}</StrictMode>));
}
