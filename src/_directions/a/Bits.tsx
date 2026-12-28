import { useState } from 'react';
import { DEMO, EMAIL, PHONE, TEL, golfers } from '../shared/facts';
import Inquiry from '../shared/Inquiry';
import type { ContactTopic } from '../../lib/contactTopic';

/** The two lines of the studio's wave mark, drawn wide. */
export function Wave() {
  const line = (y: number) => {
    let d = `M-200 ${y}`;
    for (let i = 0; i < 9; i += 1) d += 'q100 -110 200 0t200 0';
    return d;
  };
  return (
    <svg className="wave" viewBox="0 0 1600 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none">
      <path d={line(140)} /><path d={line(290)} />
    </svg>
  );
}

const Tick = () => (
  <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>
);

/** A small working copy of the check-in on golf.shimizu-technology.com. Nothing leaves the page. */
export function CheckIn() {
  const [signed, setSigned] = useState<string[]>([]);
  const [here, setHere] = useState<string[]>([]);
  const count = 1 + here.length;

  return (
    <section className="ci" aria-labelledby="ci-title">
      <div className="ci-top">
        <h2 id="ci-title">Try one. Check in a golfer.</h2>
        <button type="button" className="ci-reset" onClick={() => { setSigned([]); setHere([]); }} disabled={!signed.length && !here.length}>Reset</button>
      </div>
      <p className="ci-count" aria-live="polite">
        <strong key={count} data-up={here.length > 0 || undefined}>{count}</strong> of 4 checked in
      </p>
      <div className="ci-bar" aria-hidden="true"><i style={{ transform: `scaleX(${count / 4})` }} /></div>
      <ul>
        {golfers.slice(1).map(({ id, name, spot, signed: already }) => {
          const isHere = here.includes(id);
          const ready = already || signed.includes(id);
          return (
            <li key={id} data-here={isHere || undefined}>
              <p><strong>{name}</strong>
                <span data-warn={!ready || undefined}>{isHere ? spot : ready ? 'Waiver signed' : 'Needs a waiver'}</span></p>
              <button type="button" aria-label={`${ready ? 'Check in' : 'Sign waiver for'} ${name}`} disabled={isHere}
                onClick={() => (ready ? setHere([...here, id]) : setSigned([...signed, id]))}>
                {isHere ? <><Tick /> In</> : ready ? 'Check in' : 'Sign waiver'}
              </button>
            </li>
          );
        })}
      </ul>
      <p className="ci-note">{DEMO} From HafaGolf, our tournament software.</p>
    </section>
  );
}

export function ContactA({ topic, title = 'Tell us what you want to improve.' }: { topic?: ContactTopic; title?: string }) {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap contact-in">
        <div>
          <h2 id="contact-title">{title}</h2>
          <p>The first 20-minute call is free. We reply within 2 Guam business days.</p>
          <p className="contact-ways"><a href={TEL}>{PHONE}</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </div>
        <Inquiry topic={topic} />
      </div>
    </section>
  );
}

export function FooterA() {
  return (
    <footer className="ft wrap">
      <p>Shimizu Technology. Built and supported in Guam.</p>
      <p><a href="/services/care/">Care plans</a><a href="/shimizu-technology-overview.pdf">Company overview (PDF)</a><a href="https://codeschoolofguam.com">Code School of Guam</a></p>
    </footer>
  );
}
