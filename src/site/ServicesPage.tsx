import { useEffect, useState, type CSSProperties } from 'react';
import { colors } from './colors';
import Contact, { Ask } from './shared/Contact';
import { planningNote, quoted, steps } from './shared/facts';
import Header, { Footer } from './shared/Header';
import { img } from './shared/images';
import { bySlug, pagePath } from './shared/projects';
import './site.css';
import './inner.css';

/** What people ask for, and one of each that we've already built. */
interface Job { id: string; name: string; slug: string; pic: string; alt: string; says: string; price: string; /** The height of a shorter screen, 780 wide. The others are 1400 and run off the bottom. */ tall?: number; /** Its picture has made-up people in it. */ sample?: boolean }
const jobs: Job[] = [
  { id: 'website', name: 'A website', slug: 'marianas-open', pic: 'tile/marianas-open', alt: 'Marianas Open’s website on a phone: Brazilian Jiu-Jitsu Championship', says: 'A jiu-jitsu tournament’s site, in seven languages.', price: 'Websites start at $5,000.', tall: 924 },
  { id: 'orders', name: 'Orders', slug: 'hafaloha-orders', pic: 'p/hafaloha-tile', alt: 'Hafaloha’s ordering page on a phone, with an Order Now button', says: 'It took 850+ VIP orders at one concert on March 29, 2025.', price: '' },
  { id: 'hours', name: 'Staff hours', slug: 'aire-services', pic: 'tile/aire-clock', alt: 'AIRE’s time clock on a phone: 3 hours and 23 minutes worked since 8:15 AM', says: 'Staff clock in on a phone or a shared kiosk, and managers check the hours before payroll.', price: '', sample: true },
  { id: 'payroll', name: 'Payroll', slug: 'cornerstone-payroll', pic: 'tile/cornerstone-payroll-wall', alt: 'Cornerstone Payroll’s homepage on a phone', says: 'Cornerstone Accounting runs Guam payroll on it.', price: 'Cornerstone quotes it after a demo.' },
  { id: 'tickets', name: 'Tickets', slug: 'hafapass', pic: 'tile/hafapass-admitted', alt: 'HåfaPass’s door scanner with a big check mark: Admitted, General Admission, Rowan Fairgrove. The organizer sees 5 checked in.', says: 'Tickets online, and a phone that scans them at the door.', price: '', tall: 1173, sample: true },
  { id: 'app', name: 'An iPhone app', slug: 'hafa-recipes', pic: 'tile/hafa-recipes-wall', alt: 'The recipe library in the Håfa Recipes app', says: 'Our own recipe app. It plans the week and shares one grocery list.', price: '' },
];

function Jobs() {
  const [on, setOn] = useState(0);
  // The others are fetched right after the page, so they're there before the first pick.
  const [all, setAll] = useState(false);
  useEffect(() => {
    // The pick is in the address, so it's still there on the way back from a project.
    const picked = jobs.findIndex(({ id }) => id === new URLSearchParams(window.location.search).get('job'));
    if (picked > 0) setOn(picked);
    const load = () => setAll(true);
    if (picked > 0 || document.readyState === 'complete') { load(); return; }
    window.addEventListener('load', load);
    return () => window.removeEventListener('load', load);
  }, []);
  const pick = (index: number) => {
    setOn(index);
    setAll(true);
    const url = new URL(window.location.href);
    if (index) url.searchParams.set('job', jobs[index].id);
    else url.searchParams.delete('job');
    window.history.replaceState(window.history.state, '', url);
  };
  return (
    <div className="jobs">
      <div className="jobs-names" role="group" aria-label="What do you need built?" onPointerEnter={() => setAll(true)} onFocus={() => setAll(true)}>
        {jobs.map(({ id, name }, index) => <button key={id} type="button" aria-pressed={on === index} onClick={() => pick(index)}>{name}</button>)}
      </div>
      {/* All six lie in one place, as tall as the tallest, so a new pick moves nothing. */}
      <div className="jobs-shown">
        {jobs.map(({ id, slug, pic, alt, says, price, sample, tall }, index) => (
          <article key={id} data-off={on !== index || undefined} style={{ '--tile': colors[slug].top, '--tile-ink': colors[slug].topInk } as CSSProperties}>
            <div>
              <h2>{bySlug(slug).name}</h2>
              <p>{says}</p>
              <p className="jobs-price">{price || `The first call is free. ${quoted}.`}</p>
              <a className="more-link" href={pagePath(slug)}>See the project<span className="sr"> for {bySlug(slug).name}, {id}</span></a>
            </div>
            <span className="jobs-pic" data-whole={tall ? true : undefined}>{sample && <small>Sample data</small>}{(index === 0 || all) && <img src={img(pic)} width="780" height={tall ?? 1400} alt={alt} decoding="async" />}</span>
          </article>
        ))}
      </div>
    </div>
  );
}

const included = [
  'Up to five mobile-friendly pages and a contact or quote form',
  'A staff dashboard for common changes like hours, announcements, and listings',
  'Domain setup or transfer, a secure connection, and basic local search setup',
  'A preview site for review, staff training, and 30 days of bug fixes after launch',
];

export default function ServicesPage() {
  return (
    <>
      <Header at="/services/" start="" />
      <main id="main" tabIndex={-1}>
        <section className="open dark" aria-labelledby="top-title">
          <div className="wrap jobs-in">
            <div className="jobs-say">
              <h1 id="top-title">What do you need built?</h1>
              <p className="lede">Pick one, and we’ll show you one we’ve done.</p>
            </div>
            <Jobs />
          </div>
        </section>

        <section id="prices" className="costs" aria-labelledby="prices-title">
          <div className="wrap">
            <h2 id="prices-title">What it costs</h2>
            <article id="websites" aria-labelledby="websites-title">
              <div>
                <h3 id="websites-title">Websites</h3>
                <p className="price"><b>From $5,000</b></p>
              </div>
              <div>
                <ul className="ticks">{included.map((item) => <li key={item}>{item}</li>)}</ul>
                <p><b>What raises the quote?</b> More staff roles, form submissions saved in a dashboard, online payments, or large data imports add work.</p>
                <Ask topic="website" className="more-link">Talk about a website</Ask>
              </div>
            </article>
            <article id="software" aria-labelledby="software-title">
              <div>
                <h3 id="software-title">Software</h3>
                <p className="price price-words"><b>{quoted}</b></p>
              </div>
              <div>
                <p className="costs-first">Custom web apps start at $12,000 for a focused first phase, with staff training and 30 days of bug fixes after launch. Your proposal lists which tasks that phase covers.</p>
                <p>We can also connect the software you already use.</p>
                <p>The first call is free.</p>
                <Ask topic="software" className="more-link">Talk about custom software</Ask>
              </div>
            </article>
            <article aria-labelledby="care-title">
              <div>
                <h3 id="care-title">Monthly care</h3>
                <p className="price"><b>From $250</b> a month</p>
              </div>
              <div>
                <p className="costs-first">Hosting, backups, security updates and monitoring, with time set aside each month for changes.</p>
                <a className="more-link" href="/services/care/">Compare care plans</a>
              </div>
            </article>
            <p className="costs-more"><b>Running an event?</b> Use HåfaPass for tickets and check-in, or HafaGolf for tournament registration. <a className="more-link" href="/events/">Explore event tools</a></p>
          </div>
        </section>

        <section className="after dark" data-ground="teal" aria-labelledby="after-title">
          <div className="wrap">
            <h2 id="after-title">What happens after you call</h2>
            <ol className="line">{steps.map(([name, text]) => <li key={name}><b>{name}</b><p>{text}</p></li>)}</ol>
            <p className="after-more">{planningNote} Your domain, content and data are yours.</p>
          </div>
        </section>
        <Contact />
      </main>
      <Footer short />
    </>
  );
}
