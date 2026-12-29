import Contact from '../shared/Contact';
import Header, { Footer, goToForm } from '../shared/Header';
import { DEMO, planningNote, steps } from '../shared/facts';
import { img } from '../shared/images';
import mount from '../shared/mount';
import Picture from '../shared/Picture';
import { alsoBuilt, bySlug, projects } from '../shared/projects';
import Wall from './Wall';
import { listenForFlight } from './fly';
import { page } from './links';
import './e.css';

listenForFlight();

const shown = ['marianas-open', 'aire-services', 'hafaloha-orders', 'hafagolf', 'giaa-golf-tournament', 'cornerstone-payroll', 'hafapass'];
const others = projects.filter(({ slug }) => !shown.includes(slug));

const Phone = ({ src, alt, className }: { src: string; alt: string; className?: string }) => (
  <img className={`phone ${className ?? ''}`} src={img(`tile/${src}`)} width="780" height="1520" alt={alt} loading="lazy" />
);
const More = ({ slug }: { slug: string }) => <a className="more-link" href={page(slug)}>See the project<span className="sr"> for {bySlug(slug).name}</span></a>;

mount(
  <>
    <Header home="/_directions/e" />
    <main>
      <Wall>
        <h1>Made on Guam.</h1>
        <p className="lede">Websites and software for Guam businesses, by Shimizu Technology. Websites start at $5,000.</p>
        <p className="row"><a className="btn" href="#contact" onClick={goToForm}>Talk to our team</a><a className="more-link" href="#prices">See prices</a></p>
      </Wall>

      <section className="f f-mo" aria-labelledby="f-mo">
        <div className="wrap">
          <Picture shot={{ src: 'mo-wide', width: 2000, height: 1139, alt: 'Marianas Open’s homepage' }} />
          <div className="f-say f-row">
            <h2 id="f-mo">Marianas Open</h2>
            <div>
              <p>A jiu-jitsu tournament that people across Guam and the Asia-Pacific can follow in <b>seven languages</b>. Staff update events, results and translations themselves.</p>
              <More slug="marianas-open" />
            </div>
          </div>
        </div>
      </section>

      <section className="f f-aire" aria-labelledby="f-aire">
        <div className="wrap f-aire-in">
          <div className="f-say">
            <h2 id="f-aire">AIRE Services</h2>
            <p>A flight school’s website, and the time clock its staff use. Managers settle the odd shifts before payroll.</p>
            <More slug="aire-services" />
            <p className="note">On the clock screen: demo data, made-up hours.</p>
          </div>
          <Phone src="aire-services" alt="Fly Guam with AIRE, the flight school’s website on a phone" />
          <Phone className="low" src="aire-clock" alt="AIRE’s time clock on a phone, on the clock for Dispatch / Operations" />
        </div>
      </section>

      <section className="f f-hafa" aria-labelledby="f-hafa">
        <div className="wrap f-hafa-in">
          <img src={img('musubi')} width="1180" height="560" alt="Three kinds of Hafaloha musubi" loading="lazy" />
          <div className="f-say">
            <h2 id="f-hafa">850+ concert orders. Every one fulfilled.</h2>
            <p>Hafaloha’s VIP guests ordered from their phones at Ypao Beach Park on March 29, 2025. The crew worked from one queue, with zero downtime.</p>
            <More slug="hafaloha-orders" />
          </div>
        </div>
      </section>

      <section className="f f-pair" aria-labelledby="f-golf">
        <div className="wrap f-pair-in">
          <div className="f-say">
            <h2 id="f-golf">Sign-ups, waivers and foursomes</h2>
            <p>HafaGolf is our own product for golf committees. The airport authority’s tournament had tools of its own, and <b>nearly 140 golfers</b> played on January 9, 2026.</p>
          </div>
          <figure><Phone src="hafagolf" alt={bySlug('hafagolf').tileAlt} /><figcaption>HafaGolf <More slug="hafagolf" /></figcaption></figure>
          <figure><Phone src="giaa-golf-tournament" alt={`${bySlug('giaa-golf-tournament').tileAlt}. ${DEMO}`} /><figcaption>Airport tournament <More slug="giaa-golf-tournament" /></figcaption></figure>
        </div>
      </section>

      <section className="f f-pay" aria-labelledby="f-pay">
        <div className="wrap">
          <Picture shot={bySlug('cornerstone-payroll').shots[0]} />
          <div className="f-say f-row">
            <h2 id="f-pay">Cornerstone Payroll</h2>
            <div>
              <p>Cornerstone Accounting runs payroll for Guam businesses on software we built. It prepares W-2GU, Form 500, 941 and 1099 forms.</p>
              <More slug="cornerstone-payroll" />
            </div>
          </div>
        </div>
      </section>

      <section className="f f-pass" aria-labelledby="f-pass">
        <div className="wrap f-pass-in">
          <Phone src="hafapass" alt={bySlug('hafapass').tileAlt} />
          <Phone className="low" src="hafapass-admitted" alt={`The green screen a door crew sees: Admitted, General Admission. ${DEMO}`} />
          <div className="f-say">
            <h2 id="f-pass">HåfaPass</h2>
            <p>Our own ticketing for Guam events. Guests buy online. At the door, the crew scans with a phone and the screen turns green.</p>
            <More slug="hafapass" />
          </div>
        </div>
      </section>

      <section id="work" className="index" aria-labelledby="index-title">
        <div className="wrap">
          <h2 id="index-title">And ten more</h2>
          <ul>
            {others.map(({ slug, name, line }) => <li key={slug}><a href={page(slug)}><b>{name}</b><span>{line}</span></a></li>)}
            {alsoBuilt.map(([name, line, href]) => <li key={name}>{href ? <a href={href}><b>{name}</b><span>{line}</span></a> : <p><b>{name}</b><span>{line}</span></p>}</li>)}
          </ul>
          <a className="more-link" href="/work/">All 17 projects</a>
        </div>
      </section>

      <section id="prices" className="prices" aria-labelledby="prices-title">
        <div className="wrap">
          <h2 id="prices-title">Prices</h2>
          <ul>
            <li><div><h3>Websites</h3><p>Up to five pages that work on a phone, and that your staff can update.</p></div><p className="price">From $5,000</p></li>
            <li><div><h3>Software</h3><p>Orders, schedules, time clocks, payroll and check-in, built for the way you work.</p></div><p className="price">Quoted after a free call</p></li>
            <li><div><h3>Monthly care</h3><p>Hosting, backups, security updates, monitoring, and time for changes.</p></div><p className="price">From $250 a month</p></li>
          </ul>
          <p className="row"><a className="more-link" href="/services/">What’s included</a><a className="more-link" href="/services/care/">Compare care plans</a></p>
        </div>
      </section>

      <section className="how" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title">How it goes</h2>
          <ol>{steps.map(([name, text]) => <li key={name}><b>{name}</b><p>{text}</p></li>)}</ol>
          <p className="soft">{planningNote}</p>
        </div>
      </section>

      <section id="about" className="about" aria-labelledby="about-title">
        <div className="wrap about-in">
          <img src="/images/leon-shimizu.webp" width="640" height="640" loading="lazy" alt="Leon Shimizu in a Guam basketball jersey with two medals, holding a basketball" />
          <div>
            <h2 id="about-title">Leon Shimizu started this on Guam.</h2>
            <p>He also founded <a href="https://codeschoolofguam.com">Code School of Guam</a>, where he teaches people here to build and use software.</p>
          </div>
        </div>
      </section>

      <Contact />
    </main>
    <Footer />
  </>,
);
