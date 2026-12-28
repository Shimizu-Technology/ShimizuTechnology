import type { ReactNode } from 'react';
import type { ContactTopicSlug } from '../lib/contactTopic';
import Footer from './Footer';
import Header from './Header';

export default function SiteFrame({ children, topic, pathname, ground }: {
  children: ReactNode;
  topic?: ContactTopicSlug;
  /** The page's own address, with its slashes. */
  pathname: string;
  /** A color name from site.css. The header and the page's first section share it. */
  ground?: string;
}) {
  return (
    <div className="site" data-ground={ground}>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Header topic={topic} pathname={pathname} />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
    </div>
  );
}
