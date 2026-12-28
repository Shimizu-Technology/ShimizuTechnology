import { EMAIL, PHONE, TEL } from '../shared/facts';
import Inquiry from '../shared/Inquiry';
import type { ContactTopic } from '../../lib/contactTopic';

/** A ballpoint tick, drawn as you press. */
export const PenTick = () => <svg className="pen-tick" viewBox="0 0 40 34" aria-hidden="true"><path d="M4 18c4 3 7 7 9 12C18 18 26 8 37 3" pathLength="1" /></svg>;
/** A ballpoint loop round something that needs asking about. */
export const PenLoop = () => <svg className="pen-loop" viewBox="0 0 120 50" preserveAspectRatio="none" aria-hidden="true"><path d="M92 8C60-2 10 4 5 24s52 24 84 18 32-32 2-36-60 0-74 8" /></svg>;

export function ContactC({ topic, title = 'What’s on yours?' }: { topic?: ContactTopic; title?: string }) {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap contact-in">
        <div>
          <h2 id="contact-title">{title}</h2>
          <p>Tell us which piece of paper, spreadsheet or old website slows your team down. The first 20-minute call is free. We reply within 2 Guam business days.</p>
          <p className="ways"><a href={TEL}>{PHONE}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </div>
        <div className="triplicate"><Inquiry topic={topic} /></div>
      </div>
    </section>
  );
}

export function FooterC() {
  return (
    <footer className="ft wrap">
      <p>Shimizu Technology. Built and supported in Guam.</p>
      <p><a href="/services/care/">Care plans</a><a href="/shimizu-technology-overview.pdf">Company overview (PDF)</a><a href="https://codeschoolofguam.com">Code School of Guam</a></p>
    </footer>
  );
}
