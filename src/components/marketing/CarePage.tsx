import { Activity, Archive, ArrowRight, Check, Server, ShieldCheck } from 'lucide-react';
import { contactLink } from '../../lib/contactTopic';
import SiteFrame from './SiteFrame';
import PageIntro from './PageIntro';
import InquiryBand from './InquiryBand';

const essentials = [
  { title: 'Hosting', icon: Server },
  { title: 'Backups', icon: Archive },
  { title: 'Security updates', icon: ShieldCheck },
  { title: 'Monitoring', icon: Activity },
];

const plans = [
  { name: 'Care', price: '$250', audience: 'For a website with occasional changes.', hours: '1 hour of changes each month', support: 'Reply within 2 business days' },
  { name: 'Care+', price: '$450', audience: 'For a site or app with updates throughout the month.', hours: '3 hours of changes each month', support: 'Reply within 1 business day' },
  { name: 'Partner', price: '$850', audience: 'For a site or app your team relies on every day.', hours: '6 hours of changes each month', support: 'Priority for outages during agreed support hours' },
];

export default function CarePage() {
  return (
    <SiteFrame pathname="/services/care/" topic="care">
      <PageIntro label="Services / Monthly care" title="Keep your website or app running." actions={
        <a href={contactLink('care')} className="button-primary">Ask about monthly care <ArrowRight size={17} aria-hidden="true" /></a>
      }>
        Get the technical upkeep covered and have someone to call when your hours, events, or day-to-day work changes.
      </PageIntro>
      <section className="site-section care-plans" aria-labelledby="care-plans-title">
        <div className="site-container">
          <h2 id="care-plans-title" className="marketing-heading">Compare care plans</h2>
          <p className="marketing-lede">Every plan includes hosting and upkeep. Plans start with a 3-month term, then go month to month.</p>
          <ul className="care-essentials" role="list">
            {essentials.map(({ title, icon: Icon }) => <li key={title}><Icon size={22} strokeWidth={1.7} aria-hidden="true" />{title}</li>)}
          </ul>
          <div className="care-plan-grid">
            {plans.map((plan) => (
              <article className="care-plan" key={plan.name}>
                <h3>{plan.name}</h3>
                <p className="care-plan-price">{plan.price}<span>/month</span></p>
                <p>{plan.audience}</p>
                <ul className="marketing-checklist" role="list">
                  <li><Check size={17} aria-hidden="true" />{plan.hours}</li>
                  <li><Check size={17} aria-hidden="true" />{plan.support}</li>
                </ul>
              </article>
            ))}
          </div>
          <div className="care-terms">
            <p>Reply times are for getting back to you. We agree on extra work in writing before it starts.</p>
            <p>Larger operations platforms and government systems are quoted separately.</p>
          </div>
        </div>
      </section>
      <section className="site-section care-examples" aria-label="Care questions">
        <div className="site-container care-examples-grid">
          <div>
            <h2>What can an hour cover?</h2>
            <p>Update your holiday hours, replace a few photos, or post a flyer and update the event date. Send us the details and we’ll tell you what fits.</p>
          </div>
          <div>
            <h2>Did someone else build your site?</h2>
            <p>We start with a paid technical review to see whether we can take it on. For Wix, Squarespace, Drupal, and older or heavily customized WordPress sites, we only offer rebuilds.</p>
          </div>
        </div>
      </section>
      <InquiryBand title="Let’s talk about what needs upkeep." topic="care" label="Ask about monthly care" />
    </SiteFrame>
  );
}
