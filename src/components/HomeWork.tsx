import { ArrowRight } from 'lucide-react';

const stories = [
  {
    title: 'Marianas Open',
    category: 'Sports & events',
    image: '/images/case-studies/marianas-open-calendar-900.webp',
    width: 900,
    height: 563,
    alt: 'Public Marianas Open website showing the event calendar',
    problem: 'Competitors and fans needed one place to find tournaments, registration, and results.',
    built: 'A multilingual website with an event calendar, athlete rankings, and a staff publishing dashboard.',
    result: 'The team can post updates in one place for audiences across Guam, Korea, and Japan.',
    href: '/work/marianas-open/',
    link: 'Read the Marianas Open case study',
  },
  {
    title: 'AIRE Services',
    category: 'Workforce operations',
    image: '/images/aire-logo.png',
    width: 312,
    height: 156,
    alt: 'AIRE Services Guam logo',
    problem: 'Staff needed an easy way to record their time, and managers needed to review it before payroll.',
    built: 'Phone and kiosk clock-ins, manager approvals, and a connection to payroll.',
    result: 'Staff clock in daily, and managers approve hours that are sent to payroll.',
    href: '/work/#aire-services',
    link: 'Find AIRE Services in our work',
  },
  {
    title: 'Hafaloha Orders',
    category: 'Event ordering',
    image: '/images/motion/hafaloha-orders-hero-800.webp',
    width: 800,
    height: 452,
    alt: 'Hafaloha’s public storefront with food and menu links',
    problem: 'VIP guests needed a way to order during the concert and staff needed to keep those orders straight.',
    built: 'An online ordering site for VIP guests and a fulfillment dashboard for the crew.',
    result: '850+ VIP orders and 100% fulfillment at the June 2026 event.',
    href: '/work/hafaloha-orders/',
    link: 'Read the Hafaloha case study',
  },
] as const;

const clientLogos = [
  ['Marianas Open', '/images/clients/marianas-open-white.webp'],
  ['AIRE Services', '/images/clients/aire-white.webp'],
  ['Cornerstone Accounting', '/images/clients/cornerstone-white.webp'],
  ['Make-A-Wish Guam and CNMI', '/images/clients/make-a-wish-white.webp'],
] as const;

export function ClientProof() {
  return (
    <section className="client-proof" aria-label="Guam client proof">
      <div className="site-container">
        <div>
          <p className="marketing-label">Built with Guam teams</p>
          <ul className="client-proof-logos" role="list">
            {clientLogos.map(([name, src]) => <li key={name}><img src={src} alt={name} width="120" height="44" loading="lazy" /></li>)}
          </ul>
        </div>
        <figure>
          <blockquote>“The online ordering option is a valuable perk and adds to the VIP experience.”</blockquote>
          <figcaption>Hafaloha · June 2026 concert</figcaption>
        </figure>
      </div>
    </section>
  );
}

export default function HomeWork() {
  return (
    <section id="projects" className="site-section marketing-work" aria-labelledby="selected-work-title">
      <div className="site-container">
        <div className="marketing-section-top">
          <h2 id="selected-work-title" className="marketing-heading">Selected work</h2>
          <a className="marketing-link" href="/work/">Explore all work <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        <div className="story-grid">
          {stories.map((story) => (
            <article key={story.title} className="story-card">
              <div className={story.title === 'AIRE Services' ? 'story-media story-media-logo' : 'story-media'}>
                <img src={story.image} alt={story.alt} loading="lazy" decoding="async" width={story.width} height={story.height} />
              </div>
              <div className="story-copy">
                <p className="marketing-label">{story.category}</p>
                <h3>{story.title}</h3>
                <dl>
                  <div><dt>Problem</dt><dd>{story.problem}</dd></div>
                  <div><dt>What we built</dt><dd>{story.built}</dd></div>
                  <div><dt>Result</dt><dd>{story.result}</dd></div>
                </dl>
                <a className="marketing-link" href={story.href}>{story.link} <ArrowRight size={16} aria-hidden="true" /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
