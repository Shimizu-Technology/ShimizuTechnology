import { EMAIL, PHONE, TEL } from './facts';
import Inquiry from './Inquiry';

const Mark = ({ d }: { d: string }) => <i aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"><path d={d} /></svg></i>;

export default function Contact({ title = 'Tell us what slows you down.', dark = false, short = false, prices }: { title?: string; dark?: boolean; short?: boolean; /** Where the prices are, on a page that doesn't show them. */ prices?: string }) {
  return (
    <section id="contact" className={dark ? 'ct dark' : 'ct'} aria-labelledby="ct-title">
      <div className="wrap ct-in">
        <div>
          <h2 id="ct-title" tabIndex={-1}>{title}</h2>
          <p className="soft">{!prices && 'Or the website you need. '}The first 20-minute call is free, and we reply within 2 Guam business days.</p>
          {prices && <p className="ct-prices"><a href={prices}>Websites from $5,000. Software is quoted after a free call.</a></p>}
          <p className="ct-ways">
            <a href={TEL}><Mark d="M6.6 3.5h3l1.5 4-2 1.6a12 12 0 005.8 5.8l1.6-2 4 1.5v3a2 2 0 01-2.2 2A16.6 16.6 0 014.6 5.7a2 2 0 012-2.2z" />{PHONE}</a>
            <a href={`mailto:${EMAIL}`}><Mark d="M3.5 6.5h17v11h-17zM4 7l8 6 8-6" />{EMAIL}</a>
          </p>
        </div>
        <Inquiry button="Send your note" short={short} />
      </div>
    </section>
  );
}
