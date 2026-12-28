import mount from '../shared/mount';
import Header from '../shared/Header';
import { AIRE_URL, DEMO } from '../shared/facts';
import { ContactA, FooterA, Wave } from './Bits';
import off from '../img/aire-off.webp';
import on from '../img/aire-on.webp';
import flag from '../img/aire-flag.webp';
import flagWide from '../img/aire-flag-wide.webp';
import week from '../img/aire-week.webp';
import weekWide from '../img/aire-week-wide.webp';
import './a.css';

function Project() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header home="/_directions/a" />
      <main id="main">
        <section className="ph">
          <Wave />
          <div className="wrap ph-in">
            <div>
              <a className="lk" href="/work/">All work</a>
              <h1>AIRE Services</h1>
              <p>A flight school’s website, and the time clock its staff use.</p>
              <dl>
                <div><dt>For</dt><dd>AIRE Services, Guam</dd></div>
                <div><dt>Now</dt><dd>Site live. Staff tools in use.</dd></div>
              </dl>
              <a className="btn" href={AIRE_URL}>Visit AIRE’s website</a>
            </div>
            <figure><img src={on} width="900" height="1023" alt="AIRE staff phone screen: On the clock, Dispatch / Operations, with buttons to start a break or switch work" />
              <figcaption>{DEMO}</figcaption></figure>
          </div>
        </section>

        <section className="shift" aria-labelledby="shift-title">
          <div className="wrap">
            <h2 id="shift-title">Follow one shift to payroll</h2>
            <ol>
              <li>
                <div><h3>Pick the job, tap Clock in.</h3><p>Maria picks what she’s working on and starts the clock. The same clock runs on a shared kiosk.</p></div>
                <img src={off} width="900" height="1023" alt="Clock screen: Off the clock, with Dispatch / Operations picked" loading="lazy" />
              </li>
              <li>
                <div><h3>Odd shifts raise a hand.</h3><p>Juno forgot to clock out. Orrin’s hours were typed in by hand. The manager sees those two first.</p></div>
                <picture><source media="(min-width: 900px)" srcSet={flagWide} width="1600" height="402" /><img src={flag} width="624" height="446" alt="Approvals: Juno, shift not finished. Orrin, added by hand." loading="lazy" /></picture>
              </li>
              <li>
                <div><h3>One look at the week.</h3><p>Everyone’s hours, day by day. What still needs a decision is marked. Approved time is ready to export for payroll.</p></div>
                <picture><source media="(min-width: 900px)" srcSet={weekWide} width="1600" height="1114" /><img src={week} width="612" height="670" alt="Timecards for Thursday and Friday, with each person’s hours, times and work" loading="lazy" /></picture>
              </li>
            </ol>
            <p className="tag">{DEMO}</p>
          </div>
        </section>
        <ContactA topic="Business Software" title="Still adding up hours by hand?" />
      </main>
      <FooterA />
    </>
  );
}

mount(<Project />);
