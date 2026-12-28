import { ArrowRight, Check, PanelsTopLeft, Settings2, ShieldCheck, CalendarDays } from 'lucide-react';
import { contactLink } from '../../lib/contactTopic';
import useInitialHashScroll from '../../hooks/useInitialHashScroll';
import SiteFrame from './SiteFrame';
import PageIntro from './PageIntro';
import InquiryBand from './InquiryBand';

const websiteScope = [
  'Up to five mobile-friendly pages and a contact or quote form',
  'A staff dashboard for common changes like hours, announcements, and listings',
  'Domain setup or transfer, a secure connection, and basic local search setup',
  'A preview site for review, staff training, and 30 days of bug fixes after launch',
];

export default function ServicesPage() {
  useInitialHashScroll();

  return (
    <SiteFrame pathname="/services/">
      <PageIntro label="Services" title="Build what makes the work easier." actions={
        <a href={contactLink()} className="button-primary">Tell our team about your project <ArrowRight size={17} aria-hidden="true" /></a>
      }>
        Get a website your staff can update, replace a daily workaround with a custom tool, or get steady help keeping what you built running.
      </PageIntro>
      <div className="site-container service-details">
        <section id="websites" className="service-row" aria-labelledby="website-title">
          <div>
            <PanelsTopLeft size={32} strokeWidth={1.6} aria-hidden="true" />
            <h2 id="website-title">Websites your team can update</h2>
            <p className="service-price">Websites from $5,000</p>
          </div>
          <div>
            <p>Give customers a place to find you, and give your staff a simple way to keep the site current.</p>
            <ul className="marketing-checklist" role="list">
              {websiteScope.map((item) => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}
            </ul>
            <p><strong>What raises the quote?</strong> More staff roles, form submissions saved in a dashboard, online payments, or large data imports add work.</p>
            <a className="marketing-link" href={contactLink('website')}>Talk about a website <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </section>
        <section id="software" className="service-row" aria-labelledby="software-title">
          <div>
            <Settings2 size={32} strokeWidth={1.6} aria-hidden="true" />
            <h2 id="software-title">Software for the way you work</h2>
            <p className="service-price">Scoped after a free 20-minute call</p>
          </div>
          <div>
            <p>Bring orders, scheduling, time approvals, or repeated data entry into one tool your team can use on a phone or computer. We can also connect the software you already use.</p>
            <p>iPhone apps and multi-team platforms are quoted after planning. For larger or unclear projects, we start with paid planning and you keep the written scope.</p>
            <a className="marketing-link" href={contactLink('software')}>Talk about custom software <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </section>
        <section className="service-row" aria-labelledby="care-service-title">
          <div>
            <ShieldCheck size={32} strokeWidth={1.6} aria-hidden="true" />
            <h2 id="care-service-title">Monthly care</h2>
            <p className="service-price">Care plans from $250/month</p>
          </div>
          <div>
            <p>Keep hosting, backups, security updates, and monitoring in one place. Set aside time for changes like posting a new flyer or updating your hours.</p>
            <a className="marketing-link" href="/services/care/">Compare care plans <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </section>
        <section className="service-row" aria-labelledby="event-service-title">
          <div>
            <CalendarDays size={32} strokeWidth={1.6} aria-hidden="true" />
            <h2 id="event-service-title">Event tools</h2>
          </div>
          <div>
            <p>Use HåfaPass for tickets and check-in or HafaGolf for tournament registration.</p>
            <a className="marketing-link" href="/events/">Explore event tools <ArrowRight size={17} aria-hidden="true" /></a>
            <a className="marketing-link" href={contactLink('events')}>Ask about your event <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </section>
        <p className="service-ownership">Your domain, content and data are yours.</p>
      </div>
      <section className="site-section marketing-faq" aria-labelledby="services-faq">
        <div className="site-container">
          <h2 id="services-faq" className="marketing-heading">Frequently asked questions</h2>
          <details>
            <summary>Can I try a working demo before paying for a build?</summary>
            <p>Yes. After a free intro call, if there’s a clear starting point, we build a free working demo around the main idea. Your team can try it before deciding on the full build. Larger or unclear projects start with paid planning, and you keep the written scope.</p>
          </details>
          <details>
            <summary>How much does a custom web app cost?</summary>
            <p>Custom web apps start at $12,000 for a focused first phase. That includes staff training and 30 days of bug fixes after launch. Your proposal lists which tasks the first phase covers, and we quote it after a free 20-minute call.</p>
          </details>
        </div>
      </section>
      <InquiryBand title="What would you like to improve?" topic="general" label="Start with a free call" />
    </SiteFrame>
  );
}
