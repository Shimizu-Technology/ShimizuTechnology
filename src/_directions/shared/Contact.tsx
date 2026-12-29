import { EMAIL, PHONE, TEL } from './facts';
import Inquiry from './Inquiry';

export default function Contact({ title = 'Tell us what slows you down.', dark = false, short = false }: { title?: string; dark?: boolean; short?: boolean }) {
  return (
    <section id="contact" className={dark ? 'ct dark' : 'ct'} aria-labelledby="ct-title">
      <div className="wrap ct-in">
        <div>
          <h2 id="ct-title" tabIndex={-1}>{title}</h2>
          <p className="soft">Or the website you need. The first 20-minute call is free, and we reply within 2 Guam business days.</p>
          <p className="ct-ways"><a href={TEL}>{PHONE}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </div>
        <Inquiry button="Send your note" short={short} />
      </div>
    </section>
  );
}
