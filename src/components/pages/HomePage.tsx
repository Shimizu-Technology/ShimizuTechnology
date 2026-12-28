import useInitialHashScroll from '../../hooks/useInitialHashScroll';
import { hafalohaQuote } from '../../data/projectPages';
import { contactLink } from '../../lib/contactTopic';
import Clients from '../Clients';
import Contact from '../Contact';
import Languages from '../demos/Languages';
import Scanner from '../demos/Scanner';
import TimeClock from '../demos/TimeClock';
import SiteFrame from '../SiteFrame';

export default function HomePage() {
  useInitialHashScroll();

  return (
    <SiteFrame pathname="/" ground="hot">
      <Scanner link={<a className="lk" href={contactLink()}>Tell our team about your project</a>}>
        <h1><span>Try it.</span> <span>Then call us.</span></h1>
        <p>We make websites and software for Guam businesses, here on Guam. This ticket scanner is one of ours, so go ahead.</p>
      </Scanner>

      <Clients />

      <section className="cost" id="prices" aria-label="What we build and what it costs">
        <div className="wrap">
          <p className="makes">
            We build <a href="/services/#websites">websites</a>, <a href="/work/hafaloha-orders/">online ordering</a>, <a href="/work/aire-services/">time clocks</a>, <a href="/payroll/">payroll</a>, <a href="/work/hafapass/">tickets</a> and <a href="/work/hafagolf/">golf check-in</a>.
          </p>
          <ul id="services">
            <li><a href="/services/#websites"><span className="price"><small>Websites from </small>$5,000</span><span>Up to five pages your staff can edit.</span></a></li>
            <li><a href="/services/care/"><span className="price"><small>Care plans from </small>$250<small>/month</small></span><span>Hosting, backups and time for changes.</span></a></li>
            <li><a href="/services/#software"><span className="price"><small>Quoted after a free call </small>Software</span><span>Built for the way you work.</span></a></li>
          </ul>
        </div>
      </section>

      <section className="clock" aria-labelledby="clock-title">
        <div className="wrap">
          <div className="say">
            <h2 id="clock-title">Clock in.</h2>
            <p>AIRE Services’ staff do, on a phone or a shared kiosk. Managers check the hours before payroll.</p>
            <a className="lk" href="/work/aire-services/">See the project<span className="sr-only"> for AIRE Services</span></a>
          </div>
          <TimeClock />
        </div>
      </section>

      <section className="mo" aria-labelledby="mo-title">
        <picture>
          <source media="(min-width: 900px)" srcSet="/images/work/marianas-tokyo-tall.webp" width="1080" height="990" />
          <img src="/images/work/marianas-tokyo.webp" width="1080" height="620" loading="lazy" alt="Poster for the Guam Marianas Pro Tokyo, with Tokyo Tower lit up at night" />
        </picture>
        <div className="mo-in">
          <Languages />
          <h2 id="mo-title">Marianas Open, in seven languages.</h2>
          <p>Competitors across Asia-Pacific find events, register and check rankings on the site we built.</p>
          <a className="lk" href="/work/marianas-open/">See the project<span className="sr-only"> for Marianas Open</span></a>
        </div>
      </section>

      <section className="food" aria-labelledby="food-title">
        <div className="wrap">
          <h2 id="food-title"><strong>850+</strong> VIP orders at one concert. Every one fulfilled.</h2>
          <div>
            <p>Guests ordered Hafaloha from their phones at Ypao Beach Park on March 29, 2025. Zero downtime.</p>
            <figure><blockquote>“{hafalohaQuote.words}”</blockquote><figcaption>{hafalohaQuote.attribution}</figcaption></figure>
            <a className="lk" href="/work/hafaloha-orders/">See the project<span className="sr-only"> for Hafaloha Orders</span></a>
          </div>
        </div>
        <img src="/images/work/musubi.webp" width="1180" height="560" alt="Three kinds of Hafaloha musubi from the ordering page" loading="lazy" />
      </section>

      <section className="how" id="process" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title">You’ll press yours before you pay for the build.</h2>
          <ol>
            <li><b>Call.</b> Twenty free minutes on what’s slowing you down.</li>
            <li id="free-concept"><b>Try.</b> If there’s a clear starting point, we make a free working demo of the main part. Bigger or unclear projects start with paid planning, and you keep the written scope.</li>
            <li><b>Build.</b> You approve a line-by-line proposal and test each phase.</li>
            <li><b>Stay.</b> We train your staff, fix bugs for 30 days, and offer monthly care.</li>
          </ol>
        </div>
      </section>

      <section className="who" id="about" aria-labelledby="about-title">
        <img src="/images/leon-shimizu.webp" width="640" height="640" alt="Leon Shimizu in a Guam basketball jersey with two medals, holding a basketball" loading="lazy" />
        <div>
          <h2 id="about-title" tabIndex={-1}>Leon Shimizu started this in Guam.</h2>
          <p>He also founded <a href="https://codeschoolofguam.com">Code School of Guam</a>, where he teaches people here to build and use software.</p>
          <a className="lk" href="/work/">See all our work</a>
        </div>
      </section>

      <Contact />
    </SiteFrame>
  );
}
