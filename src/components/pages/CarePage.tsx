import { useState } from 'react';
import InquiryBand from '../InquiryBand';
import { Key } from '../Key';
import SiteFrame from '../SiteFrame';

const plans = [
  { name: 'Care', price: '$250', when: 'Now and then', audience: 'For a website with occasional changes.', hours: '1 hour of changes each month', support: 'Reply within 2 business days' },
  { name: 'Care+', price: '$450', when: 'Most weeks', audience: 'For a site or app with updates throughout the month.', hours: '3 hours of changes each month', support: 'Reply within 1 business day' },
  { name: 'Partner', price: '$850', when: 'We rely on it daily', audience: 'For a site or app your team relies on every day.', hours: '6 hours of changes each month', support: 'Priority for outages during agreed support hours' },
];

export default function CarePage() {
  const [pick, setPick] = useState<string | null>(null);
  const picked = plans.find(({ name }) => name === pick);

  return (
    <SiteFrame topic="care" pathname="/services/care/" ground="leaf">
      <section className="lead">
        <div className="wrap">
          <h1>Keep your website or app running.</h1>
          <p>We do the upkeep, and you have someone to call when your hours, events or daily work changes.</p>
        </div>
      </section>
      <section className="care" aria-labelledby="plans-title">
        <div className="wrap">
          <h2 id="plans-title">How often does something change?</h2>
          <div className="care-keys" role="group" aria-labelledby="plans-title">
            {plans.map(({ name, when }) => <Key key={name} aria-pressed={pick === name} onClick={() => setPick(pick === name ? null : name)}>{when}</Key>)}
          </div>
          <p className="care-says" role="status">{picked ? `${picked.name} fits. ${picked.price} a month covers ${picked.hours.replace(' each month', '')}.` : 'Pick one and we’ll point you to a plan.'}</p>
          <div className="plans">
            {plans.map(({ name, price, audience, hours, support }) => (
              <article key={name} data-picked={pick === name || undefined}>
                <h3>{name}</h3>
                <p className="price">{price}<small>/month</small></p>
                <p>{audience}</p>
                <ul><li>{hours}</li><li>{support}</li></ul>
              </article>
            ))}
          </div>
          <p className="every">Every plan covers <b>hosting</b>, <b>backups</b>, <b>security updates</b> and <b>monitoring</b>.</p>
        </div>
      </section>
      <section className="plain" aria-label="Care questions">
        <div className="wrap">
          <div><h2>What can an hour cover?</h2><p>Update your holiday hours, replace a few photos, or post a flyer and change the event date. Send us the details and we’ll tell you what fits.</p></div>
          <div><h2>How long do I sign up for?</h2><p>Three months to start, then month to month. Reply times are for getting back to you. We agree on extra work in writing before it starts.</p></div>
          <div><h2>Did someone else build your site?</h2><p>We start with a paid technical review to see whether we can take it on. For Wix, Squarespace, Drupal, and older or heavily customized WordPress sites, we only offer rebuilds.</p></div>
          <div><h2>Is it a bigger system?</h2><p>Larger operations platforms and government systems are quoted separately.</p></div>
        </div>
      </section>
      <InquiryBand title="Let’s talk about what needs upkeep." topic="care" label="Ask about monthly care">We reply within 2 Guam business days.</InquiryBand>
    </SiteFrame>
  );
}
