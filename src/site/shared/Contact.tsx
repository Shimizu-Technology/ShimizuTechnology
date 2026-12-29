import { contactLink, type ContactTopicSlug } from '../../lib/contactTopic';
import { EMAIL, PHONE, quoted, TEL } from './facts';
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
  /** What helps us answer, by the note. */
  hint?: string;
  /** In place of the usual lines, on the contact page: it has the phone number and the rest above the form. */
  say?: string;
  /** A button to the contact page, in place of the form. */
  button?: string;
}

/** The phone number and email address. */
export const Ways = () => (
  <p className="ct-ways">
    <a href={TEL}><Mark d="M6.6 3.5h3l1.5 4-2 1.6a12 12 0 005.8 5.8l1.6-2 4 1.5v3a2 2 0 01-2.2 2A16.6 16.6 0 014.6 5.7a2 2 0 012-2.2z" />{PHONE}</a>
    <a href={`mailto:${EMAIL}`}><Mark d="M3.5 6.5h17v11h-17zM4 7l8 6 8-6" />{EMAIL}</a>
  </p>
);
export const Prices = ({ href }: { href: string }) => <p className="ct-prices"><a href={href}>Websites from $5,000. Software is {quoted.toLowerCase()}.</a></p>;

export default function Contact({ title, topic, short = false, start, prices, hint, say, button }: ContactProps) {
  return (
    <section id="contact" className="ct dark" data-brief={!!button || undefined} aria-labelledby="ct-title">
      <div className="wrap ct-in">
        <div>
          <h2 id="ct-title" tabIndex={-1}>{title ?? 'Tell us what slows you down.'}</h2>
          <p className="soft">{say ?? <>{!title && !prices && 'Or the website you need. '}The first 20-minute call is free, and we reply within 2 Guam business days.</>}</p>
          {prices && <Prices href={prices} />}
          {!button && !say && <Ways />}
        </div>
        {button ? <div><Ways /><p className="row"><a className="btn" href={contactLink(topic)}>{button}</a></p></div> : <Inquiry topic={topic} short={short} start={start} hint={hint} />}
      </div>
    </section>
  );
}

/** A link to the form on this page, with its topic. */
export const Ask = ({ topic = 'general', className = 'btn', children }: { topic?: ContactTopicSlug; className?: string; children: string }) => (
  <a className={className} href="#contact" data-topic={topic} onClick={goToForm}>{children}</a>
);
