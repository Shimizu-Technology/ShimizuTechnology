import { useState } from 'react';
import Contact, { Ask } from './shared/Contact';
import Header, { Footer } from './shared/Header';
import './site.css';
import './inner.css';

const asks = [
  { id: 'hours', text: 'We’re closed Monday.', now: 'The sample site now says Closed Monday.', undone: 'The sample site says Monday to Saturday again.' },
  { id: 'photo', text: 'Here’s a new photo.', now: 'The sample site has the new photo.', undone: 'The sample site has its first photo again.' },
  { id: 'flyer', text: 'Can you post Friday’s flyer?', now: 'Friday’s flyer is on the sample site.', undone: 'The flyer is off the sample site.' },
] as const;

/** The sample site, and three everyday requests that change it. Every change has its place from the start, and on a phone both fit on one screen. */
function Upkeep() {
  const [done, setDone] = useState<string[]>([]);
  /** The last change, for a screen reader. */
  const [said, setSaid] = useState('');
  const has = (id: string) => done.includes(id) || undefined;
  const press = ({ id, now, undone }: (typeof asks)[number]) => {
    setDone(has(id) ? done.filter((one) => one !== id) : [...done, id]);
    setSaid(has(id) ? undone : now);
  };
  return (
    <div className="keep">
      <div className="keep-site" role="img" aria-label={`Sample site. ${has('hours') ? 'Closed Monday' : 'Open Monday to Saturday'}. ${has('photo') ? 'New front photo' : 'Front photo'}. ${has('flyer') ? 'Friday’s flyer is up' : 'No flyer yet'}.`}>
        <p className="keep-tag">Sample site</p>
        <p className="keep-bar"><b>Your business</b><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 8.5h16M4 15.5h16" /></svg></p>
        <div className="keep-photo">
          <svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice"><path fill="#a9d6e6" d="M0 0h320v130H0z" /><circle cx="246" cy="34" r="17" fill="#fff3c9" /><path fill="#2f8fa3" d="M0 76h320v54H0z" /><path fill="#1d6a4f" d="M0 80c40-26 82-30 124-12 18 7 36 9 54 10H0z" /><path fill="#f1dfb7" d="M0 112c70-16 190-14 320 4v14H0z" /></svg>
          <svg data-on={has('photo')} viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice"><path fill="#f4a26b" d="M0 0h320v130H0z" /><path fill="#f7c487" d="M0 40h320v40H0z" /><circle cx="160" cy="74" r="25" fill="#fff0c2" /><path fill="#7a3f63" d="M0 76h320v54H0z" /><path fill="#f3b98a" d="M136 86h48v3h-48zM144 95h32v3h-32zM150 104h20v3h-20z" /><path fill="#2c1d3b" d="M320 82c-34-22-70-26-104-10-14 6-26 6-36 6h140z" /><path fill="none" stroke="#2c1d3b" strokeWidth="5" strokeLinecap="round" d="M42 130c2-34 6-58 14-78" /><path fill="none" stroke="#2c1d3b" strokeWidth="5" strokeLinecap="round" d="M56 52c-10-8-22-8-32 0M56 52c-4-12-14-18-26-18M56 52c6-12 18-16 30-12M56 52c12-4 22 0 28 10" /></svg>
        </div>
        <div className="keep-rows">
          <p className="keep-hours" data-on={has('hours')}><b>This week</b><span><i>Monday to Saturday, 9 to 6</i><i>Closed Monday. Tuesday to Saturday, 9 to 6</i></span></p>
          <p className="keep-flyer" data-on={has('flyer')}><b>Coming up</b><span><i>Nothing posted yet</i><i>Friday night, 6 to 9. Food and live music.</i></span></p>
        </div>
      </div>
      <div className="keep-asks">
        <p id="keep-hint">Send one, and watch the site.</p>
        <div role="group" aria-labelledby="keep-hint">
          {asks.map((ask) => (
            <button key={ask.id} type="button" aria-pressed={!!has(ask.id)} onClick={() => press(ask)}>
              <span>{ask.text}</span>
              <i aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></i>
            </button>
          ))}
        </div>
        <p className="sr" role="status">{said}</p>
      </div>
    </div>
  );
}

const plans = [
  { name: 'Care', price: '$250', audience: 'For a website with occasional changes.', hours: '1 hour of changes each month', support: 'Reply within 2 business days' },
  { name: 'Care+', price: '$450', audience: 'For a site or app with updates throughout the month.', hours: '3 hours of changes each month', support: 'Reply within 1 business day' },
  { name: 'Partner', price: '$850', audience: 'For a site or app your team relies on every day.', hours: '6 hours of changes each month', support: 'Priority for outages during agreed support hours' },
];

export default function CarePage() {
  return (
    <>
      <Header at="/services/care/" start="teal" />
      <main id="main" tabIndex={-1}>
        <section className="open dark" data-ground="teal" aria-labelledby="top-title">
          <div className="wrap care-in">
            <div className="care-say">
              <h1 id="top-title">Someone to call after launch.</h1>
              <p className="lede">We keep your website or app running, and make the small changes when your day changes.</p>
            </div>
            <Upkeep />
            <p className="care-ask"><Ask topic="care">Ask about monthly care</Ask><a className="more-link" href="#plans">See prices</a></p>
          </div>
        </section>

        <section id="plans" className="plans" aria-labelledby="plans-title">
          <div className="wrap">
            <h2 id="plans-title">Compare care plans</h2>
            <p className="plans-all"><b>Every plan includes</b> hosting, backups, security updates and monitoring. Plans start with a 3-month term, then go month to month.</p>
            <div className="plans-in">
              {plans.map(({ name, price, audience, hours, support }) => (
                <article key={name}>
                  <h3>{name}</h3>
                  <p className="price"><b>{price}</b> a month</p>
                  <p>{audience}</p>
                  <ul className="ticks"><li>{hours}</li><li>{support}</li></ul>
                </article>
              ))}
            </div>
            <p className="soft plans-note">Reply times are for getting back to you. We agree on extra work in writing before it starts. Larger operations platforms and government systems are quoted separately.</p>
          </div>
        </section>

        <section className="two-up dark" data-ground="amber" aria-label="Care questions">
          <div className="wrap">
            <div>
              <h2>What can an hour cover?</h2>
              <p>New holiday hours, a few new photos, or a flyer with its event date. Send us the details and we’ll tell you what fits.</p>
            </div>
            <div>
              <h2>Did someone else build your site?</h2>
              <p>We start with a paid technical review to see whether we can take it on. For Wix, Squarespace, Drupal, and older or heavily customized WordPress sites, we only offer rebuilds.</p>
            </div>
          </div>
        </section>
        <Contact title="What needs looking after?" topic="care" short />
      </main>
      <Footer short />
    </>
  );
}
