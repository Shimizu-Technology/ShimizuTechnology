import { useState } from 'react';
import Contact, { Ask } from './shared/Contact';
import Header, { Footer } from './shared/Header';
import { img } from './shared/images';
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
      <div className="keep-site" role="img" aria-label={`Sample site for a café. ${has('hours') ? 'Closed Monday' : 'Open Monday to Saturday'}. ${has('photo') ? 'A new photo, of red rice' : 'A photo of chicken kelaguen'}. ${has('flyer') ? 'Friday’s flyer is up' : 'No flyer yet'}.`}>
        <p className="keep-tag">Sample site</p>
        <p className="keep-bar"><b>Your café</b><span>Call</span></p>
        <div className="keep-photo">
          <img src={img('p/keep-kelaguen')} width="900" height="538" alt="" />
          <img src={img('p/keep-rice')} width="900" height="571" alt="" data-on={has('photo')} />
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

        <section className="two-up dark" data-ground="mist" aria-label="Care questions">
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
