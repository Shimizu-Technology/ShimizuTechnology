import Contact from './shared/Contact';
import { goToForm } from './shared/form';
import Header, { Footer } from './shared/Header';
import Try, { type Stop } from './Try';
import Wall from './Wall';
import Yours from './Yours';
import { quoted } from './shared/facts';
import { pagePath as page } from './shared/projects';
import './site.css';

const madeUp = 'Names in this demo are made up.';
const stops: Stop[] = [
  {
    id: 'hafapass', name: 'HåfaPass', size: 'phone', link: page('hafapass'), note: 'Names and numbers in this demo are made up.',
    text: 'Our own ticketing for Guam events, with the first ones on the way. Guests will buy online, and the crew will scan them in with a phone.',
    hint: 'Scan the ticket. Then scan it again.',
  },
  {
    id: 'aire-services', name: 'AIRE', size: 'phone', link: page('aire-services'), note: madeUp,
    text: 'A flight school’s staff clock in on a phone or a shared kiosk. Managers review their hours before payroll.',
    hint: 'Clock Maria in, and see what her manager sees.',
  },
  {
    id: 'hafagolf', name: 'HafaGolf', size: 'wide', link: page('hafagolf'), note: madeUp,
    text: 'Our own tool for golf committees: sign-ups, waivers and check-in on tournament morning.',
    hint: 'Get the last three golfers signed and checked in.',
    result: ['Nearly 140', 'golfers played in the airport authority’s tournament on January 9, 2026. We built its tools too.'], also: [page('giaa-golf-tournament'), 'See the airport’s tournament'],
  },
  {
    id: 'hafaloha-orders', name: 'Hafaloha', size: 'wide', link: page('hafaloha-orders'), note: 'Names in this demo are made up, and the price is from the 2025 menu.',
    text: 'VIP guests at a Guam concert ordered from their phones, and the crew worked from one list.',
    hint: 'Place an order, then be the crew.',
    result: ['850+', 'orders on March 29, 2025, at Ypao Beach Park. All fulfilled, with no downtime.'],
  },
  {
    id: 'marianas-open', name: 'Marianas Open', size: 'wide', link: page('marianas-open'),
    text: 'One jiu-jitsu tournament site in seven languages. Competitors find events, follow the registration links and check rankings.',
    hint: 'Pick a language. Every screen is from the live site.',
  },
];

const steps = [
  ['Call', 'Twenty free minutes on what you need.'],
  ['Try', 'If we’ve built you a demo, use it, then decide.'],
  ['Build', 'You approve a line-by-line proposal and test each phase.'],
  ['Keep going', 'We train your staff and fix bugs for 30 days.'],
] as const;

export default function HomePage() {
  return (
    <>
      <Header start="" />
      <main id="main" tabIndex={-1}>
        <Wall title="top-title">
          <h1 id="top-title">Websites and software, built on Guam.</h1>
          <p className="lede">Websites start at $5,000. The first call is free. If your project has a clear starting point, we’ll build a working demo free too.</p>
          <p className="row"><a className="btn" href="#contact" onClick={goToForm}>Talk to our team</a><a className="more-link" href="#prices">See prices</a></p>
        </Wall>

        <Try stops={stops}><h2 id="try-title">Try these five projects.</h2></Try>

        <Yours />

        <section id="prices" className="prices" aria-labelledby="prices-title">
          {/* Older links use these names. */}
          <div id="services" className="wrap">
            <h2 id="prices-title">What it costs</h2>
            <ul>
              <li><h3>Websites</h3><p className="price"><b>From $5,000</b></p><p>Up to five pages that work on a phone, and that your staff can update.</p><a className="more-link" href="/services/">What’s included</a></li>
              <li><h3>Software</h3><p className="price price-words"><b>{quoted}</b></p><p>Orders, schedules, time clocks, payroll and check-in, built for the way you work.</p></li>
              <li><h3>Monthly care</h3><p className="price"><b>From $250</b> a month</p><p>Hosting, backups, security updates, monitoring, and one hour of changes a month. It starts with a 3-month term.</p><a className="more-link" href="/services/care/">Compare care plans</a></li>
            </ul>
            <p className="ways"><a className="more-link" href="/payroll/">Payroll for Guam employers</a><a className="more-link" href="/events/">Running an event</a></p>
          </div>
        </section>

        <div className="dark">
          <div className="wrap who">
            <section id="process" aria-labelledby="how-title">
              <h2 id="how-title">How a project goes.</h2>
              <ol className="how">{steps.map(([name, text]) => <li key={name}><b>{name}</b><p>{text}</p></li>)}</ol>
            </section>
            <section id="about" className="about" aria-labelledby="about-title">
              <div className="about-pic"><img src="/images/leon-shimizu.webp" width="640" height="640" loading="lazy" alt="Leon Shimizu in a Guam basketball jersey with two medals, holding a basketball" /></div>
              <div>
                <h2 id="about-title">Leon Shimizu started this on Guam.</h2>
                <p>He also founded <a href="https://codeschoolofguam.com">Code School of Guam</a>, where he teaches people here to build and use software.</p>
              </div>
            </section>
          </div>
        </div>

        <Contact short topic="general" />
      </main>
      <Footer short />
    </>
  );
}
