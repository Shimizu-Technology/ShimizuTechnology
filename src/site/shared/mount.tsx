import { Component, StrictMode, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { EMAIL, PHONE, TEL } from './facts';
import './base.css';

/** If a page breaks, there's still a way to reach us. */
class Safety extends Component<{ children: ReactNode }, { broken: boolean }> {
  state = { broken: false };
  static getDerivedStateFromError() { return { broken: true }; }
  render() {
    if (!this.state.broken) return this.props.children;
    return (
      <main className="wrap oops" role="alert">
        <h1>This page didn’t load.</h1>
        <p>Your note wasn’t sent. Call <a href={TEL}>{PHONE}</a> or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
        <p><button className="btn" type="button" onClick={() => window.location.reload()}>Try again</button></p>
      </main>
    );
  }
}

/** The build and the browser both draw this, so the browser can take over the finished HTML. */
export const framed = (page: ReactNode) => <StrictMode><Safety>{page}</Safety></StrictMode>;

/** Takes over the finished HTML of a built page. On the dev server the page is empty, so it's drawn here. */
export default function mount(page: ReactNode) {
  const root = document.getElementById('root')!;
  if (root.firstElementChild) hydrateRoot(root, framed(page));
  else flushSync(() => createRoot(root).render(framed(page)));
}
