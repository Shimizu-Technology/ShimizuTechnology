import Contact from '../shared/Contact';
import Header, { Footer, goToForm } from '../shared/Header';
import mount from '../shared/mount';
import Try, { type Stop } from './Try';
import Wall from './Wall';
import { Ask, BothSides, Ticket } from './heroes';
import { listenForFlight } from './fly';
import './d.css';

const page = (slug: string) => `/_directions/d-project?p=${slug}`;

const madeUp = 'Names in this demo are made up.';
const stops: Stop[] = [
  {
    id: 'hafapass', name: 'HåfaPass', size: 'phone', link: page('hafapass'), note: madeUp,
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
    text: 'Our own product for golf committees: sign-ups, waivers and check-in on the morning of the tournament.',
    hint: 'Get the last three golfers signed and checked in.',
    result: ['Nearly 140', 'golfers played in the airport authority’s tournament on January 9, 2026. We built its tools too.'],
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
const without = (id: string) => stops.filter((stop) => stop.id !== id);

const steps = [
  ['Call', 'Twenty free minutes on what you need.'],
  ['Try', 'You use the demo, then decide.'],
  ['Build', 'You approve a line-by-line proposal and test each phase.'],
  ['Keep going', 'We train your staff and fix bugs for 30 days.'],
] as const;

const lede = <p className="lede">A flight school’s website, an accountant’s payroll, a concert’s food orders. Websites start at $5,000, and the first call is free.</p>;

const offer = (
  <div className="offer">
    <h3>You can try yours first, too.</h3>
    <div>
      <p>When there’s a clear starting point, we build you a free working demo of the main part. Bigger or unclear projects start with paid planning, and you keep the written scope.</p>
      <a className="more-link" href="#contact" onClick={goToForm}>Ask our team for a demo</a>
    </div>
  </div>
);

const later = (
  <Wall page={page} title="work-title">
    <h2 id="work-title">Websites, apps and payroll we’ve built.</h2>
    <p>The site we built for AIRE puts flight training, tours and prices in one place. Cornerstone Accounting runs Guam payroll on our software.</p>
  </Wall>
);

/** Three first screens to choose from, at ?hero=a, b or c. Each brings what follows it, so nothing shows twice in a row. */
const heroes = {
  a: (
    <>
      <Wall hero page={page} title="top-title"><h1 id="top-title">Websites and software, built on Guam.</h1>{lede}<Ask /></Wall>
      <Try stops={stops} after={offer}><h2 id="try-title">Five that work right here.</h2></Try>
    </>
  ),
  b: (
    <>
      <Ticket link={page('hafapass')}>{lede}</Ticket>
      {later}
      <Try stops={without('hafapass')} after={offer}><h2 id="try-title">Four more that work right here.</h2></Try>
    </>
  ),
  c: (
    <>
      <BothSides link={page('hafaloha-orders')} />
      {later}
      <Try stops={without('hafaloha-orders')} after={offer}><h2 id="try-title">Four more that work right here.</h2></Try>
    </>
  ),
};
const asked = new URLSearchParams(window.location.search).get('hero') as keyof typeof heroes;
const first = heroes[asked] ?? heroes.a;

listenForFlight();

mount(
  <>
    <Header home="/_directions/d" />
    <main id="main" tabIndex={-1}>
      {first}

      <section id="prices" className="prices" aria-labelledby="prices-title">
        <div className="wrap">
          <h2 id="prices-title">What it costs</h2>
          <ul>
            <li><h3>Websites</h3><p className="price">From $5,000</p><p>Up to five pages that work on a phone, and that your staff can update.</p><a className="more-link" href="/services/">What’s included</a></li>
            <li><h3>Software</h3><p className="price">Quoted after a free call</p><p>Orders, schedules, time clocks, payroll and check-in, built for the way you work.</p></li>
            <li><h3>Monthly care</h3><p className="price">From $250 a month</p><p>Hosting, backups, security updates, monitoring, and one hour of changes a month. It starts with a 3-month term.</p><a className="more-link" href="/services/care/">Compare care plans</a></li>
          </ul>
          <p className="ways"><a className="more-link" href="/payroll/">Payroll for Guam employers</a><a className="more-link" href="/events/">Running an event</a></p>
        </div>
      </section>

      <section className="how" aria-labelledby="how-title">
        <div className="wrap how-in">
          <div>
            <h2 id="how-title">How a project goes.</h2>
          </div>
          <div>
            <ol>{steps.map(([name, text]) => <li key={name}><b>{name}</b><p>{text}</p></li>)}</ol>
          </div>
        </div>
      </section>

      <section id="about" className="about dark" aria-labelledby="about-title">
        <div className="wrap about-in">
          <div className="about-pic"><img src="/images/leon-shimizu.webp" width="640" height="640" loading="lazy" alt="Leon Shimizu in a Guam basketball jersey with two medals, holding a basketball" /></div>
          <div>
            <h2 id="about-title">Leon Shimizu started this on Guam.</h2>
            <p>He also founded <a href="https://codeschoolofguam.com">Code School of Guam</a>, where he teaches people here to build and use software.</p>
          </div>
        </div>
      </section>

      <Contact dark short />
    </main>
    <Footer dark short />
  </>,
);
