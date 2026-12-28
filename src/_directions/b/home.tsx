import { useEffect, useRef, useState } from 'react';
import mount from '../shared/mount';
import Header, { goToForm } from '../shared/Header';
import { clients, DEMO } from '../shared/facts';
import { ContactB, FooterB, Key } from './Bits';
import Ticket from './Ticket';
import copa from '../img/copa.webp';
import musubi from '../img/musubi.webp';
import './b.css';

type Scan = 'ready' | 'scanning' | 'in' | 'twice';

function Hero() {
  const [scan, setScan] = useState<Scan>('ready');
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function press() {
    if (scan === 'ready') {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setScan('scanning');
      timer.current = window.setTimeout(() => setScan('in'), calm ? 0 : 620);
    } else if (scan === 'in') setScan('twice');
    else if (scan === 'twice') setScan('ready');
  }

  return (
    <section className="hero" data-scan={scan}>
      <Header home="/_directions/b" />
      <div className="wrap hero-in">
        <h1><span>Try it.</span> <span>Then call us.</span></h1>
        <p className="hero-say">Websites and software for Guam businesses, made here. Websites from $5,000. This ticket scanner is one of ours, so go ahead.</p>
        <Ticket scanning={scan === 'scanning'} />
        <div className="hero-act">
          <Key onClick={press} aria-describedby="scan-says">
            {scan === 'in' ? 'Scan it again' : scan === 'twice' ? 'Start over' : 'Scan the ticket'}
          </Key>
          <a className="lk" href="#contact" onClick={goToForm}>Tell us about your project</a>
        </div>
        <div className="flood flood-in" aria-hidden="true" />
        <div className="flood flood-no" aria-hidden="true" />
        <div className="verdict" id="scan-says" role="status">
          {scan === 'in' && <>
            <strong>Admitted</strong><b>General Admission</b><span>Rowan Fairgrove</span>
            <p>That’s HåfaPass, our ticketing. Now try the same ticket again.</p>
          </>}
          {scan === 'twice' && <>
            <strong>Already admitted</strong>
            <p>One ticket, one person. Your door crew doesn’t have to argue about it.</p>
          </>}
        </div>
      </div>
    </section>
  );
}

const jobs = ['Dispatch / Operations', 'Aircraft Maintenance'];

function Clock() {
  const [job, setJob] = useState(jobs[0]);
  const [start, setStart] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  useEffect(() => {
    if (start === null) return;
    const tick = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(tick);
  }, [start]);
  const seconds = start === null ? 0 : Math.max(0, Math.floor((now - start) / 1000));
  const time = `${Math.floor(seconds / 3600)}:${String(Math.floor(seconds / 60) % 60).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

  return (
    <section className="clock" data-on={start !== null || undefined} aria-labelledby="clock-title">
      <div className="wrap clock-in">
        <div className="say">
          <h2 id="clock-title">Clock in.</h2>
          <p>AIRE Services’ staff do, on a phone or a shared kiosk. Managers check the hours before payroll.</p>
          <a className="lk" href="/_directions/b-project">See what we built for AIRE</a>
        </div>
        <div className="tool">
          <p className="digits" aria-label={start === null ? 'Not clocked in' : `Worked ${time}`}>{time}</p>
          <div className="keys" role="group" aria-label="What are you working on?">
            {jobs.map((name) => (
              <button key={name} type="button" className="pick" aria-pressed={job === name} disabled={start !== null} onClick={() => setJob(name)}>{name}</button>
            ))}
          </div>
          <Key onClick={() => { const at = Date.now(); setNow(at); setStart(start === null ? at : null); }}>
            {start === null ? 'Clock in' : 'Clock out'}
          </Key>
          <p className="boss" aria-live="polite">
            <small>What the manager sees</small>
            <span><i aria-hidden="true" /><b>Maria</b> {start === null ? 'is off the clock' : `is on the clock, ${job}`}</span>
          </p>
          <p className="demo">{DEMO}</p>
        </div>
      </div>
    </section>
  );
}

/** Taken word for word from marianasopen.com's own language files. */
const tongues = [
  ['en', 'English', 'Guam’s Premier Jiu-Jitsu Event', 'Register Now'],
  ['ja', '日本語', 'グアム最高峰の柔術大会', '今すぐ登録'],
  ['ko', '한국어', '괌을 대표하는 주짓수 대회', '지금 등록하기'],
  ['zh-Hans', '简体中文', '关岛顶尖柔术赛事', '立即报名'],
  ['zh-Hant', '繁體中文', '關島頂級巴西柔術賽事', '立即報名'],
  ['tl', 'Tagalog', 'Nangungunang Jiu-Jitsu Event sa Guam', 'Magparehistro Ngayon'],
  ['pt', 'Português', 'O principal evento de jiu-jítsu de Guam', 'Registre-se agora'],
] as const;

function Tongues() {
  const [at, setAt] = useState(1);
  const [lang, , title, action] = tongues[at];
  return (
    <section className="mo" aria-labelledby="mo-title">
      <img src={copa} width="528" height="470" alt="Copa de Marianas poster: jiu-jitsu competitors inside the outline of Guam" loading="lazy" />
      <div className="mo-in">
        <p className="mo-big" key={lang} lang={lang} aria-live="polite">{title}<small>{action}</small></p>
        <div className="keys" role="group" aria-label="Language">
          {tongues.map(([code, name], index) => (
            <Key key={code} lang={code} aria-pressed={index === at} onClick={() => setAt(index)}>{name}</Key>
          ))}
        </div>
        <h2 id="mo-title">Marianas Open, in seven languages.</h2>
        <p>Competitors across Asia-Pacific find events, register and check rankings on the site we built.</p>
        <a className="lk" href="/work/marianas-open/">See the project</a>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <main id="main">
        <Hero />
        <section className="cost wrap" id="prices" aria-label="What it costs">
          <a href="/services/#websites"><strong><small>from</small>$5,000</strong><span><b>A website your staff can update.</b> Up to five pages. Your team changes the hours, news and listings.</span></a>
          <a href="/services/care/"><strong><small>from</small>$250<small>a month</small></strong><span><b>Care, after it’s live.</b> Hosting, backups, security updates, monitoring and time for changes.</span></a>
          <a href="/services/#software"><strong>Software</strong><span><b>Quoted after a free call.</b> Orders, schedules, time approvals or check-in, built for the way you work.</span></a>
        </section>
        <Clock />
        <Tongues />
        <section className="food">
          <div className="wrap food-in">
            <h2><strong>850+</strong> VIP orders at one concert. Every one fulfilled.</h2>
            <div>
              <p>Guests ordered Hafaloha from their phones at Ypao Beach Park on March 29, 2025. Zero downtime.</p>
              <blockquote>“The online ordering option is a valuable perk and adds to the VIP experience.”<cite>Hafaloha, March 2025 concert</cite></blockquote>
              <a className="lk" href="/work/hafaloha-orders/">See the project</a>
            </div>
          </div>
          <img src={musubi} width="1180" height="560" alt="Three kinds of Hafaloha musubi from the ordering page" loading="lazy" />
        </section>
        <section className="how wrap" aria-labelledby="how-title">
          <h2 id="how-title">You’ll press yours before you pay for the build.</h2>
          <ol>
            <li><b>Call.</b> Twenty free minutes on what’s slowing you down.</li>
            <li><b>Try.</b> If there’s a clear starting point, we make a free working demo of the main part. Bigger or less defined projects start with paid planning, and you keep the written scope.</li>
            <li><b>Build.</b> You approve a line-by-line proposal and test each phase.</li>
            <li><b>Stay.</b> We train your staff, fix bugs for 30 days, and offer monthly care.</li>
          </ol>
        </section>
        <section className="who" id="about" aria-labelledby="about-title">
          <img src="/images/leon-shimizu.webp" width="640" height="640" alt="Leon Shimizu in a Guam basketball jersey with two medals, holding a basketball" loading="lazy" />
          <div>
            <h2 id="about-title">Leon Shimizu started this in Guam.</h2>
            <p>He also founded <a href="https://codeschoolofguam.com">Code School of Guam</a>, where he teaches people here to build software.</p>
            <p className="names"><small>We’ve built with</small> {clients.join(', ').replace(/, ([^,]*)$/, ' and $1')}.</p>
            <a className="lk" href="/work/">See all our work</a>
          </div>
        </section>
        <ContactB />
      </main>
      <FooterB />
    </>
  );
}

mount(<Home />);
