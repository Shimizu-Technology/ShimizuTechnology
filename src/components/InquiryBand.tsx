import { contactLink, type ContactTopicSlug } from '../lib/contactTopic';
import { PHONE, TEL } from '../data/contact';
import { KeyLink } from './Key';

export default function InquiryBand({ title, topic, label, children = 'The first 20-minute call is free, and we reply within 2 Guam business days.' }: {
  title: string; topic: ContactTopicSlug; label: string; children?: string;
}) {
  return (
    <section className="ask" aria-labelledby="ask-title">
      <div className="wrap">
        <div>
          <h2 id="ask-title">{title}</h2>
          <p>{children}</p>
        </div>
        <p className="actions">
          <KeyLink href={contactLink(topic)}>{label}</KeyLink>
          <a className="lk" href={TEL}>{PHONE}</a>
        </p>
      </div>
    </section>
  );
}
