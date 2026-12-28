import useInitialHashScroll from '../../hooks/useInitialHashScroll';
import { contactLink } from '../../lib/contactTopic';
import StoreHours from '../demos/StoreHours';
import InquiryBand from '../InquiryBand';
import { KeyLink } from '../Key';
import SiteFrame from '../SiteFrame';

export default function ServicesPage() {
  useInitialHashScroll();

  return (
    <SiteFrame pathname="/services/" ground="mist">
      <section className="lead">
        <div className="wrap">
          <h1>What we build and what it costs.</h1>
          <p>A website your staff can update, a tool that replaces a daily workaround, or steady help keeping either one running.</p>
          <p className="actions"><KeyLink href={contactLink()}>Tell our team about your project</KeyLink></p>
        </div>
      </section>

      <div className="offers">
        <section id="websites" className="offer" aria-labelledby="website-title">
          <div className="wrap">
            <div className="offer-head">
              <h2 id="website-title">Websites your team can update</h2>
              <p className="price"><small>From </small>$5,000</p>
            </div>
            <StoreHours />
            <div className="offer-text">
              <ul className="list">
                <li>Up to five pages that work on a phone, with a contact or quote form</li>
                <li>A staff page for everyday changes like hours, news and listings</li>
                <li>Your web address set up or moved, a secure connection, and basic local search setup</li>
                <li>A preview site to review, staff training, and 30 days of bug fixes after launch</li>
              </ul>
              <div>
                <h3>What raises the quote?</h3>
                <p>Different access for different staff, form submissions saved for your team to work through, online payments, or moving a lot of old records.</p>
                <a className="lk" href={contactLink('website')}>Talk about a website</a>
              </div>
            </div>
          </div>
        </section>

        <section id="software" className="offer" aria-labelledby="software-title">
          <div className="wrap">
            <div className="offer-head">
              <h2 id="software-title">Software for the way you work</h2>
              <p className="price"><small>Custom web apps from </small>$12,000</p>
            </div>
            <div className="offer-text">
              <div>
                <p>Bring orders, schedules, time approvals or repeated typing into one tool your team can use on a phone or computer. We can also connect the software you already use.</p>
                <p>AIRE’s staff <a href="/work/aire-services/">clock in and get their hours approved</a>. Hafaloha <a href="/work/hafaloha-orders/">took 850+ VIP orders at one concert</a>.</p>
              </div>
              <div>
                <h3>What does the price cover?</h3>
                <p>Your proposal lists which tasks the first phase covers, with staff training and 30 days of bug fixes after launch. We quote it after a free 20-minute call. iPhone apps and larger platforms are quoted after planning.</p>
                <a className="lk" href={contactLink('software')}>Talk about custom software</a>
              </div>
            </div>
          </div>
        </section>

        <section className="offer" aria-labelledby="care-title">
          <div className="wrap">
            <div className="offer-head">
              <h2 id="care-title">Monthly care</h2>
              <p className="price"><small>Care plans from </small>$250<small>/month</small></p>
            </div>
            <div className="offer-text">
              <p>We look after hosting, backups, security updates and monitoring, and set aside time for changes like a new flyer or holiday hours.</p>
              <p><a className="lk" href="/services/care/">Compare care plans</a></p>
            </div>
          </div>
        </section>

        <section className="offer" aria-labelledby="events-title">
          <div className="wrap">
            <div className="offer-head"><h2 id="events-title">Event tools</h2></div>
            <div className="offer-text">
              <p>HåfaPass sells tickets and scans them at the door. HafaGolf handles golf tournament sign-ups and check-in.</p>
              <p><a className="lk" href="/events/">Try the event tools</a></p>
            </div>
          </div>
        </section>
      </div>

      <section className="plain" aria-labelledby="ask-first">
        <div className="wrap">
          <h2 id="ask-first">Before you pay</h2>
          <div>
            <h3>Can I try it first?</h3>
            <p>Yes. After the free call, if there’s a clear starting point, we build a free working demo of the main part. Your team can try it before deciding on the full build. Larger or unclear projects start with paid planning, and you keep the written scope.</p>
          </div>
          <div>
            <h3>Who owns it?</h3>
            <p>Your domain, content and data are yours.</p>
          </div>
        </div>
      </section>
      <InquiryBand title="What would you like to improve?" topic="general" label="Start with a free call">We reply within 2 Guam business days.</InquiryBand>
    </SiteFrame>
  );
}
