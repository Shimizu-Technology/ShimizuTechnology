import type { ReactNode } from 'react';
import type { ContactTopicSlug } from '../../lib/contactTopic';
import Footer from '../Footer';
import Navbar from '../Navbar';

export default function SiteFrame({
  children, topic, showCompanyOverview,
}: {
  children: ReactNode;
  topic?: ContactTopicSlug;
  showCompanyOverview?: boolean;
}) {
  return (
    <div className="marketing-site min-h-screen">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar topic={topic} />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer showCompanyOverview={showCompanyOverview} />
    </div>
  );
}
