import { ArrowRight } from 'lucide-react';
import { contactLink, type ContactTopicSlug } from '../../lib/contactTopic';

export default function InquiryBand({
  title, topic, label,
}: { title: string; topic: ContactTopicSlug; label: string }) {
  return (
    <section className="inquiry-band">
      <div className="site-container">
        <div>
          <h2>{title}</h2>
          <p>We reply within 2 Guam business days.</p>
        </div>
        <a className="button-primary" href={contactLink(topic)}>
          {label} <ArrowRight size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
