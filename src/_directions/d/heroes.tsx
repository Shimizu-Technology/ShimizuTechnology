import { useEffect, useState, type ReactNode } from 'react';
import { goToForm } from '../shared/Header';
import { img } from '../shared/images';
import { piece } from './pieces';

export const Ask = () => <p className="row"><a className="btn" href="#contact" onClick={goToForm}>Talk to our team</a><a className="more-link" href="#prices">See prices</a></p>;

/** B. HåfaPass's door scanner, working in the first view. */
export function Ticket({ children, link }: { children: ReactNode; link: string }) {
  return (
    <section className="door">
      <div className="wrap door-in">
        <div className="door-say"><h1>Websites and software, built on Guam.</h1><Ask /></div>
        <div className="door-show"><div className="try-demo">{piece('hafapass')}</div></div>
        <div className="door-tell">{children}<p className="note">This is HåfaPass, our own ticketing for Guam events. The ticket and name are made up. <a href={link}>See the project</a></p></div>
      </div>
    </section>
  );
}

type Leg = 'sending' | 'there' | 'ready';

/** C. One order on two phones. It crosses from the guest to the crew once on arrival; "Mark it ready" is the visitor's to press. */
export function BothSides({ link }: { link: string }) {
  const [leg, setLeg] = useState<Leg>('sending');
  const [trip, setTrip] = useState(0);
  useEffect(() => {
    if (leg !== 'sending') return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const land = window.setTimeout(() => setLeg('there'), still ? 0 : 1650);
    return () => window.clearTimeout(land);
  }, [leg]);
  const press = () => {
    if (leg === 'there') setLeg('ready');
    if (leg === 'ready') { setTrip(trip + 1); setLeg('sending'); }
  };
  return (
    <section className="both">
      <div className="wrap both-in">
        <div className="both-say"><h1>Websites and software, built on Guam.</h1><Ask /></div>
        <div className="both-show">
          <div className="both-phones" data-leg={leg}>
            <div className="both-phone">
              <p className="both-bar both-brand"><img src="/images/clients/hafaloha-white.webp" width="320" height="102" alt="Hafaloha" /></p>
              <div className="both-pic"><img src={img('musubi')} width="1180" height="560" alt="Hafaloha musubi" /></div>
              <p className="both-item"><b>Musubi Spam</b><span>$5.00</span></p>
              <p className="both-state" role="status">{leg === 'ready' ? 'Ready for pickup' : 'Order sent'}</p>
            </div>
            <div className="both-phone both-crew">
              <p className="both-bar"><b>Pickup list</b></p>
              <div className="both-list">
                <p className="both-none">Waiting for orders</p>
                <p className="both-order"><b>Rowan</b><span>1 Musubi Spam</span></p>
              </div>
              <button type="button" disabled={leg === 'sending'} onClick={press}>{leg === 'ready' ? 'Send another' : 'Mark it ready'}</button>
            </div>
            {leg === 'sending' && <p className="both-fly" key={trip} aria-hidden="true"><b>Rowan</b><span>1 Musubi Spam</span></p>}
          </div>
          <p className="result"><b>850+</b> <span>orders like this one on March 29, 2025, at Ypao Beach Park.</span></p>
        </div>
        <div className="both-tell">
          <p className="lede">Your customers use one side and your staff use the other. We build both. Websites start at $5,000, and the first call is free.</p>
          <p className="note">A demo of Hafaloha’s concert ordering. The name is made up and the price is from the 2025 menu. <a href={link}>See the project</a></p>
        </div>
      </div>
    </section>
  );
}
