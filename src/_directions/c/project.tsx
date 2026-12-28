import { useState } from 'react';
import mount from '../shared/mount';
import Header from '../shared/Header';
import { AIRE_URL, DEMO } from '../shared/facts';
import { ContactC, FooterC } from './Bits';
import on from '../img/aire-on.webp';
import flag from '../img/aire-flag.webp';
import flagWide from '../img/aire-flag-wide.webp';
import week from '../img/aire-week.webp';
import './c.css';

const guam = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { timeZone: 'Pacific/Guam', ...options }).format(new Date());

function Punch() {
  const [stamps, setStamps] = useState<string[]>([]);
  const today = guam({ weekday: 'short' });
  const full = stamps.length === 2;
  return (
    <div className="punch">
      <div className="paper card card-big">
        <p className="form-title">Time card</p>
        <p className="card-name"><span>Name</span><b>You</b></p>
        <div className="card-head" aria-hidden="true"><span>Day</span><span>In</span><span>Out</span></div>
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
          <div className="card-row" key={day} data-today={day === today || undefined}><span>{day}</span>
            {[0, 1].map((slot) => <b key={slot} className="stamp">{day === today ? stamps[slot] : ''}</b>)}</div>
        ))}
      </div>
      <button type="button" className="btn" onClick={() => setStamps(full ? [] : [...stamps, guam({ hour: 'numeric', minute: '2-digit' })])}>
        {full ? 'Fresh card' : stamps.length ? 'Punch out' : 'Punch in'}
      </button>
      <p className="sr" role="status">{stamps.length ? `Stamped ${stamps[stamps.length - 1]}, Guam time` : ''}</p>
    </div>
  );
}

mount(
  <>
    <a className="skip" href="#main">Skip to content</a>
    <main id="main">
      <section className="hero hero-aire">
        <Header home="/_directions/c" />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1>AIRE Services</h1>
            <p>You know this card. Staff at this Guam flight school clock in on a phone or a shared kiosk, on software we built.</p>
            <a className="lk" href={AIRE_URL}>Visit AIRE’s website</a>
          </div>
          <Punch />
        </div>
      </section>
      <section className="copies" aria-labelledby="copies-title">
        <div className="wrap">
          <h2 id="copies-title">One shift, three copies. No carbon paper.</h2>
          <ol>
            <li className="copy-w"><div><h3>Staff copy</h3><p>Pick the job, tap Clock in. The phone keeps count.</p></div>
              <img src={on} width="900" height="1023" alt="Clock screen: On the clock, Dispatch / Operations, worked time and break buttons" loading="lazy" /></li>
            <li className="copy-y"><div><h3>Manager copy</h3><p>The odd shifts come first: one never clocked out, one was typed in by hand.</p></div>
              <picture><source media="(min-width: 900px)" srcSet={flagWide} width="1600" height="402" /><img src={flag} width="624" height="446" alt="Approvals: Juno, shift not finished. Orrin, added by hand." loading="lazy" /></picture></li>
            <li className="copy-p"><div><h3>Payroll copy</h3><p>Once a manager approves the hours, they’re ready to export for payroll.</p></div>
              <img src={week} width="612" height="670" alt="Timecards for Thursday and Friday, with each person’s hours, times and work" loading="lazy" /></li>
          </ol>
          <p className="note">Real screens. {DEMO}</p>
        </div>
      </section>
      <ContactC topic="Business Software" title="Still adding up time cards?" />
    </main>
    <FooterC />
  </>,
);
