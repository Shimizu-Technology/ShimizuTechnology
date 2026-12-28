import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Key } from './Key';

export default class HomeSiteErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('The Shimizu Technology site failed to load.', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="site lead lead-tall" data-ground="hot">
        <div role="alert" className="wrap">
          <h1>We couldn’t load the site.</h1>
          <p>Check your connection and try again. Your request was not submitted.</p>
          <p className="actions">
            <Key onClick={() => window.location.reload()}>Try again</Key>
            <a href="/" className="lk">Return home</a>
          </p>
        </div>
      </main>
    );
  }
}
