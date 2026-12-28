import type { ButtonHTMLAttributes } from 'react';
import { EMAIL, PHONE, TEL } from '../shared/facts';
import Inquiry from '../shared/Inquiry';
import type { ContactTopic } from '../../lib/contactTopic';

/** The one yellow key. Anything that looks like this can be pressed, and does something. */
export function Key({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={`key ${className}`} {...props} />;
}

export function ContactB({ topic, title = 'Now tell us yours.' }: { topic?: ContactTopic; title?: string }) {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap contact-in">
        <div>
          <h2 id="contact-title">{title}</h2>
          <p>What’s the job that slows your team down? The first 20-minute call is free, and we reply within 2 Guam business days.</p>
          <p className="ways"><a href={TEL}>{PHONE}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </div>
        <Inquiry topic={topic} />
      </div>
    </section>
  );
}

export function FooterB() {
  return (
    <footer className="ft">
      <div className="wrap">
        <p>Shimizu Technology, Guam</p>
        <p><a href="/services/care/">Care plans</a><a href="/shimizu-technology-overview.pdf">Company overview (PDF)</a><a href="https://codeschoolofguam.com">Code School of Guam</a></p>
      </div>
    </footer>
  );
}
