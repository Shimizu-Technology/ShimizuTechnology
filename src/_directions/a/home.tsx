import mount from '../shared/mount';
import Header, { goToForm } from '../shared/Header';
import { CheckIn, ContactA, FooterA, Wave } from './Bits';
import copa from '../img/posters.webp';
import musubi from '../img/musubi.webp';
import clock from '../img/aire-on.webp';
import './a.css';

const prices = [
  { price: '$5,000', from: 'from', name: 'A website your staff can update', text: 'Up to five pages. Your team changes hours, announcements and listings.', href: '/services/#websites', link: 'What’s included' },
  { price: '$250', from: 'from', per: 'a month', name: 'Monthly care', text: 'Hosting, backups, security updates, monitoring and time for changes.', href: '/services/care/', link: 'Compare care plans' },
  { price: 'Quoted', from: '', per: 'after a free call', name: 'Software for the way you work', text: 'Orders, schedules, time approvals or check-in, on any phone.', href: '/services/#software', link: 'What we can build' },
];

const steps = [
  ['We talk.', 'A free 20-minute call about what’s slowing you down.'],
  ['You try it.', 'If there’s a clear starting point, we build a free working demo of the main part. Bigger or less defined projects start with paid planning, and you keep the written scope.'],
  ['We build it in phases.', 'You approve a line-by-line proposal and test each phase first.'],
  ['We launch it and stay.', 'Staff training and 30 days of fixes, then monthly care if you want it.'],
];

const logos = [
  ['marianas-open', 'Marianas Open', 386, 536], ['aire', 'AIRE Services', 312, 142], ['cornerstone', 'Cornerstone Accounting', 213, 81],
  ['make-a-wish', 'Make-A-Wish Guam and CNMI', 208, 58], ['giaa', 'Guam International Airport Authority', 244, 182],
  ['hafaloha', 'Hafaloha', 320, 102], ['csg', 'Code School of Guam', 359, 176],
] as const;

function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header home="/_directions/a" />
      <main id="main">
        <section className="hero">
          <Wave />
          <div className="wrap hero-in">
            <div className="hero-copy">
              <h1>Modern software. <em>Local hands.</em></h1>
              <p>Websites and software for Guam businesses. Websites start at $5,000, and you can try a free working demo before you decide.</p>
              <div className="acts">
                <a className="btn" href="#contact" onClick={goToForm}>Tell our team about your project</a>
                <a className="lk" href="#prices">See prices</a>
              </div>
            </div>
            <CheckIn />
          </div>
        </section>

        <section id="prices" className="prices wrap" aria-labelledby="prices-title">
          <h2 id="prices-title">What it costs</h2>
          <ul>
            {prices.map((item) => (
              <li key={item.name}>
                <p className="price"><small>{item.from}</small><strong>{item.price}</strong><small>{item.per}</small></p>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
                <a className="lk" href={item.href}>{item.link}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="logos" aria-label="Guam teams we’ve built with">
          <ul className="wrap">
            {logos.map(([id, name, w, h]) => <li key={id}><img src={`/images/clients/${id}-white.webp`} width={w} height={h} alt={name} loading="lazy" /></li>)}
          </ul>
        </section>

        <section className="work" aria-labelledby="work-title">
          <h2 id="work-title" className="wrap">What Guam teams do with our software</h2>

          <article className="st st-food">
            <img src={musubi} width="1180" height="560" alt="Three kinds of Hafaloha musubi from the ordering page" loading="lazy" />
            <div className="wrap st-in">
              <h3><strong>850+</strong> VIP orders at one concert, all of them fulfilled.</h3>
              <div>
                <p>Guests at Ypao Beach Park ordered Hafaloha on their phones and got pickup updates. March 29, 2025, zero downtime.</p>
                <blockquote>“The online ordering option is a valuable perk and adds to the VIP experience.”<cite>Hafaloha, March 2025 concert</cite></blockquote>
                <a className="lk" href="/work/hafaloha-orders/">See the project</a>
              </div>
            </div>
          </article>

          <article className="st st-aire">
            <div className="wrap st-in">
              <img src={clock} width="900" height="1023" alt="AIRE staff phone screen: On the clock, Dispatch / Operations, with buttons to start a break or switch work" loading="lazy" />
              <div>
                <h3>A flight school’s staff clock in on their phones.</h3>
                <p>Or at a shared kiosk. AIRE Services’ managers look over the week and fix the odd shift before the hours go to payroll.</p>
                <p className="tag">Demo data. All names fictional.</p>
                <a className="lk" href="/_directions/a-project">See the project</a>
              </div>
            </div>
          </article>

          <article className="st st-mo">
            <div className="wrap st-in">
              <div>
                <h3>A Guam jiu-jitsu tournament, in seven languages.</h3>
                <p>Competitors across Asia-Pacific use the Marianas Open site to find events, register and check the official rankings.</p>
                <a className="lk" href="/work/marianas-open/">See the project</a>
              </div>
              <img src={copa} width="1074" height="560" alt="Event posters on the Marianas Open calendar: Copa de Marianas and Marianas Pro Tokyo, 2027" loading="lazy" />
            </div>
          </article>
          <p className="wrap all">We also built <a href="/payroll/">the payroll software Cornerstone Accounting runs</a> for Guam employers, and <a href="/events/">HåfaPass, for event tickets and door check-in</a>. <a href="/work/">See all our work</a></p>
        </section>

        <section className="how" aria-labelledby="how-title">
          <div className="wrap">
            <h2 id="how-title">See it working before you pay for the build.</h2>
            <ol>
              {steps.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="who" id="about" aria-labelledby="about-title">
          <div className="wrap who-in">
            <img src="/images/leon-shimizu.webp" width="640" height="640" alt="Leon Shimizu in a Guam basketball jersey with two medals, holding a basketball" loading="lazy" />
            <div>
              <h2 id="about-title">Leon Shimizu started this company in Guam.</h2>
              <p>He also founded Code School of Guam, where he teaches people here to build and use software.</p>
              <a className="lk" href="https://codeschoolofguam.com">Visit Code School of Guam</a>
            </div>
          </div>
        </section>
        <ContactA />
      </main>
      <FooterA />
    </>
  );
}

mount(<Home />);
