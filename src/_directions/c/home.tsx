import mount from '../shared/mount';
import Header, { goToForm } from '../shared/Header';
import { clients } from '../shared/facts';
import { ContactC, FooterC } from './Bits';
import Clipboard from './Clipboard';
import { Flyer, OrderPad, TimeCard } from './Papers';
import copa from '../img/copa.webp';
import musubi from '../img/musubi.webp';
import clock from '../img/aire-on.webp';
import './c.css';

const estimate = [
  ['A website your staff can update', 'Up to five pages. Your team changes hours, announcements and listings.', 'from', '$5,000', '/services/#websites'],
  ['Monthly care', 'Hosting, backups, security updates, monitoring and time for changes.', 'from', '$250', '/services/care/', 'a month'],
  ['Software for the way you work', 'Orders, schedules, time approvals or check-in, on any phone.', '', 'ask us', '/services/#software'],
];

function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <main id="main">
        <section className="hero">
          <Header home="/_directions/c" />
          <div className="wrap hero-in">
            <div className="hero-copy">
              <h1>Bring us the clipboard.</h1>
              <p>We turn sign-in sheets, time cards and order pads into websites and software, here on Guam. Websites from $5,000, and you can try a free working demo first.</p>
              <a className="lk" href="#contact" onClick={goToForm}>Tell us what’s on yours</a>
            </div>
            <Clipboard />
          </div>
        </section>

        <section className="est" id="prices" aria-labelledby="est-title">
          <div className="wrap">
            <h2 id="est-title">Estimate</h2>
            <ul>
              {estimate.map(([name, text, from, price, href, per]) => (
                <li key={name}><a href={href}>
                  <span><b>{name}</b>{text}</span><strong>{from && <small>{from}</small>}{price}{per && <small className="per">{per}</small>}</strong>
                </a></li>
              ))}
            </ul>
            <p>Software is quoted after a free 20‑minute call.</p>
          </div>
        </section>

        <section className="swap" aria-label="Projects">
          <article className="wrap">
            <div className="pile pile-clock"><TimeCard /><img src={clock} width="900" height="1023" alt="AIRE staff phone screen: On the clock, Dispatch / Operations, with buttons to start a break or switch work" loading="lazy" /></div>
            <div><h2>The time card</h2><p>AIRE Services’ staff clock in on a phone or a shared kiosk. Managers settle the odd shift before the hours go to payroll.</p>
              <p className="note">Drawn card. The screen is real, with fictional names.</p><a className="lk" href="/_directions/c-project">See the project</a></div>
          </article>
          <article className="wrap">
            <div className="pile pile-food"><OrderPad /><img src={musubi} width="1180" height="560" alt="Three kinds of Hafaloha musubi from the ordering page" loading="lazy" /></div>
            <div><h2>The order pad</h2><p><strong className="big">850+ VIP orders</strong> at one Hafaloha concert, every one fulfilled. Guests ordered from their phones at Ypao Beach Park on March 29, 2025. Zero downtime.</p>
              <blockquote>“The online ordering option is a valuable perk and adds to the VIP experience.”<cite>Hafaloha, March 2025 concert</cite></blockquote>
              <a className="lk" href="/work/hafaloha-orders/">See the project</a></div>
          </article>
          <article className="wrap">
            <div className="pile pile-flyer"><Flyer src={copa} /><p className="speak"><span lang="en">Register Now</span><span lang="ja">今すぐ登録</span><span lang="ko">지금 등록하기</span><span lang="zh-Hans">立即报名</span><span lang="zh-Hant">立即報名</span><span lang="tl">Magparehistro Ngayon</span><span lang="pt">Registre-se agora</span></p></div>
            <div><h2>The flyer</h2><p>Marianas Open’s site reaches competitors across Asia-Pacific in seven languages, with events, registration and rankings in one place.</p>
              <a className="lk" href="/work/marianas-open/">See the project</a></div>
          </article>
        </section>

        <section className="how" aria-labelledby="how-title">
          <div className="wrap">
            <h2 id="how-title">See it run before you sign.</h2>
            <ol>
              <li><b>Show us the paper.</b> Twenty free minutes on what’s slowing you down.</li>
              <li><b>Try it on your phone.</b> If there’s a clear starting point, we make a free working demo of the main part. Bigger or less defined projects start with paid planning, and you keep the written scope.</li>
              <li><b>Sign, then we build.</b> You get a line-by-line proposal and test each phase.</li>
              <li><b>Keep our number.</b> We train your staff, fix bugs for 30 days, and offer monthly care.</li>
            </ol>
          </div>
        </section>

        <section className="who wrap" id="about" aria-labelledby="about-title">
          <figure><img src="/images/leon-shimizu.webp" width="640" height="640" alt="Leon Shimizu in a Guam basketball jersey with two medals, holding a basketball" loading="lazy" /></figure>
          <div>
            <h2 id="about-title">Leon Shimizu started this company in Guam.</h2>
            <p>He also founded <a href="https://codeschoolofguam.com">Code School of Guam</a>, where he teaches people here to build software.</p>
            <p>We’ve built with {clients.join(', ').replace(/, ([^,]*)$/, ' and $1')}.</p>
            <a className="lk" href="/work/">See all our work</a>
          </div>
        </section>
        <ContactC />
      </main>
      <FooterC />
    </>
  );
}

mount(<Home />);
