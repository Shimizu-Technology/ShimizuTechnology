import type { ReactNode } from 'react';
import type { ContactTopicSlug } from '../../lib/contactTopic';
import Footer from '../Footer';
import Navbar from '../Navbar';

export default function SiteFrame({
  children, topic, pathname,
}: {
  children: ReactNode;
  topic?: ContactTopicSlug;
  /** The page's own address, with its slashes. */
  pathname: string;
}) {
  return (
    <div className="marketing-site min-h-screen">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar topic={topic} pathname={pathname} />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
    </div>
  );
}
