import { contactLink, type ContactTopicSlug } from '../../lib/contactTopic';
import { EMAIL, PHONE, TEL } from './facts';
import { goToForm } from './form';
import Inquiry from './Inquiry';

const Mark = ({ d }: { d: string }) => <i aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"><path d={d} /></svg></i>;

interface ContactProps {
  title?: string;
  /** What a note from this page is about. */
  topic?: ContactTopicSlug;
  /** Leaves the topic out of view. The page already says what it's about. */
  short?: boolean;
  /** A first line for the note, there however they reach the form. */
  start?: string;
  /** Where the prices are, on a page that doesn't show them. */
  prices?: string;
  /** The contact page itself. */
  alone?: boolean;
}

export default function Contact({ title, topic, short = false, start, prices, alone = false }: ContactProps) {
  const Title = alone ? 'h1' : 'h2';
  return (
    <section id="contact" className="ct dark" data-alone={alone || undefined} aria-labelledby="ct-title">
      <div className="wrap ct-in">
        <div>
          <Title id="ct-title" tabIndex={-1}>{title ?? 'Tell us what slows you down.'}</Title>
          <p className="soft">{!title && !prices && 'Or the website you need. '}The first 20-minute call is free, and we reply within 2 Guam business days.</p>
          {prices && <p className="ct-prices"><a href={prices}>Websites from $5,000. Software is quoted after a free call.</a></p>}
          <p className="ct-ways">
            <a href={TEL}><Mark d="M6.6 3.5h3l1.5 4-2 1.6a12 12 0 005.8 5.8l1.6-2 4 1.5v3a2 2 0 01-2.2 2A16.6 16.6 0 014.6 5.7a2 2 0 012-2.2z" />{PHONE}</a>
            <a href={`mailto:${EMAIL}`}><Mark d="M3.5 6.5h17v11h-17zM4 7l8 6 8-6" />{EMAIL}</a>
          </p>
        </div>
        <Inquiry topic={topic} short={short} start={start} />
      </div>
    </section>
  );
}

/** A link to the form, on this page or the contact page, that already knows its topic. */
export const Ask = ({ topic = 'general', className = 'btn', children }: { topic?: ContactTopicSlug; className?: string; children: string }) => (
  <a className={className} href={contactLink(topic)} onClick={goToForm}>{children}</a>
);
