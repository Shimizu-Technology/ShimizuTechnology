import Contact from '../shared/Contact';
import Header, { Footer, goToForm } from '../shared/Header';
import { planningNote, steps } from '../shared/facts';
import { img } from '../shared/images';
import mount from '../shared/mount';
import Picture from '../shared/Picture';
import { altFor, bySlug, projects } from '../shared/projects';
import Scene, { type Stop } from './Scene';
import './d.css';

const page = (slug: string) => `/_directions/d-project?p=${slug}`;

const stops: Stop[] = [
  {
    id: 'marianas-open', name: 'Marianas Open', size: 'wide', link: page('marianas-open'),
    title: 'One tournament, seven languages.',
    text: 'Competitors across the Asia-Pacific find jiu-jitsu events, follow the registration links and check rankings on the site we built.',
    hint: 'Pick a language. Every screen is from the live site.',
  },
  {
    id: 'aire-services', name: 'AIRE Services', size: 'phone', link: page('aire-services'),
    title: 'A time clock for a flight school.',
    text: 'AIRE’s staff clock in on a phone or a shared kiosk. Managers settle the odd shifts before payroll.',
    hint: 'Clock Maria in, and see what her manager sees.',
  },
  {
    id: 'hafagolf', name: 'HafaGolf', size: 'wide', link: page('hafagolf'),
    title: 'Everyone in before the carts roll.',
    text: <>Our own product for golf committees. We also built the airport authority’s tournament sign-up, where <b>nearly 140 golfers</b> played on January 9, 2026.</>,
    hint: 'Get the last three golfers signed and checked in.',
  },
  {
    id: 'hafapass', name: 'HåfaPass', size: 'phone', link: page('hafapass'),
    title: 'One ticket, one person.',
    text: 'Our own ticketing for Guam events. Guests buy online, and the crew scans them in with a phone.',
    hint: 'Scan the ticket. Then try it a second time.',
  },
  {
    id: 'hafaloha-orders', name: 'Hafaloha', size: 'wide', link: page('hafaloha-orders'),
    title: 'Concert orders, without the line.',
    text: <>Hafaloha’s VIP guests ordered from their phones at Ypao Beach Park on March 29, 2025. <b>850+ orders, 100% fulfilled</b>, zero downtime.</>,
    hint: 'Place an order, then be the crew.',
  },
];

const inScene = stops.map(({ id }) => id);
const rest = projects.filter(({ slug }) => !inScene.includes(slug) && slug !== 'cornerstone-payroll');
const payroll = bySlug('cornerstone-payroll');

mount(
  <>
    <Header home="/_directions/d" />
    <main>
      <Scene stops={stops}>
        <h1>Websites and software, built on Guam.</h1>
        <p className="lede">We design them, build them and keep them running. Websites start at $5,000, and the first call is free.</p>
        <p className="row"><a className="btn" href="#contact" onClick={goToForm}>Talk to our team</a><a className="more-link" href="#prices">See prices</a></p>
      </Scene>

      <section className="payroll" aria-labelledby="payroll-title">
        <div className="wrap">
          <div className="payroll-say">
            <div>
              <p className="step-name">{payroll.name}</p>
              <h2 id="payroll-title">Guam payroll runs on it.</h2>
            </div>
            <div>
              <p>Cornerstone Accounting runs payroll for Guam businesses on software we built. It prepares W-2GU, Form 500, 941 and 1099-NEC forms.</p>
              <a className="more-link" href={page(payroll.slug)}>See the project<span className="sr"> for {payroll.name}</span></a>
            </div>
          </div>
          <Picture shot={payroll.shots[0]} />
        </div>
      </section>

      <section className="shelf" aria-labelledby="shelf-title">
        <div className="wrap shelf-head">
          <h2 id="shelf-title">More of our work</h2>
          <a className="more-link" href="/work/">All 17 projects</a>
        </div>
        <ul className="shelf-row">
          {rest.map((project) => (
            <li key={project.slug}>
              <a href={page(project.slug)}>
                <img src={img(`tile/${project.slug}`)} width="780" height="1520" loading="lazy" alt={altFor({ alt: project.tileAlt, demo: project.demo })} />
                <b>{project.name}</b>
                <span>{project.line}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="prices" className="prices" aria-labelledby="prices-title">
        <div className="wrap">
          <h2 id="prices-title">What it costs</h2>
          <ul>
            <li><h3>Websites</h3><p className="price">From $5,000</p><p>Up to five pages that work on a phone, and that your staff can update.</p><a className="more-link" href="/services/#websites">What’s included<span className="sr"> in a website</span></a></li>
            <li><h3>Software</h3><p className="price">Quoted after a free call</p><p>Orders, schedules, time clocks, payroll and check-in, built for the way you work.</p><a className="more-link" href="/services/#software">What we build</a></li>
            <li><h3>Monthly care</h3><p className="price">From $250 a month</p><p>Hosting, backups, security updates, monitoring, and time for changes.</p><a className="more-link" href="/services/care/">Compare plans</a></li>
          </ul>
        </div>
      </section>

      <section className="how" aria-labelledby="how-title">
        <div className="wrap how-in">
          <div>
            <h2 id="how-title">Try a free demo of yours before you decide.</h2>
            <p className="soft">{planningNote}</p>
          </div>
          <ol>{steps.map(([name, text]) => <li key={name}><b>{name}</b><p>{text}</p></li>)}</ol>
        </div>
      </section>

      <section id="about" className="about" aria-labelledby="about-title">
        <div className="wrap about-in">
          <img src="/images/leon-shimizu.webp" width="640" height="640" loading="lazy" alt="Leon Shimizu in a Guam basketball jersey with two medals, holding a basketball" />
          <div>
            <h2 id="about-title">Leon Shimizu started this on Guam.</h2>
            <p>He also founded <a href="https://codeschoolofguam.com">Code School of Guam</a>, where he teaches people here to build and use software.</p>
            <p className="about-with soft">We’ve built with Marianas Open, AIRE Services, Cornerstone Accounting, Hafaloha, Make-A-Wish Guam &amp; CNMI and the Guam International Airport Authority.</p>
          </div>
        </div>
      </section>

      <Contact />
    </main>
    <Footer />
  </>,
);
