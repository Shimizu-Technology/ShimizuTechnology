import { ArrowRight, PanelsTopLeft, Settings2, ShieldCheck } from 'lucide-react';

const offers = [
  {
    title: 'Websites your team can update',
    description: 'Give customers a clear place to find you. Update your hours, announcements, or listings from a staff dashboard.',
    price: 'Websites from $5,000',
    href: '/services/#websites',
    link: 'Explore websites',
    icon: PanelsTopLeft,
  },
  {
    title: 'Software for the way you work',
    description: 'Bring orders, schedules, or time approvals into one place. Give staff fewer spreadsheets and less double entry.',
    price: 'Quoted after a free call',
    href: '/services/#software',
    link: 'Explore custom software',
    icon: Settings2,
  },
  {
    title: 'Monthly care',
    description: 'Get hosting, backups, security updates, and monitoring, with time for changes like posting a flyer.',
    price: 'Care plans from $250/month',
    href: '/services/care/',
    link: 'Compare care plans',
    icon: ShieldCheck,
  },
];

export default function Services() {
  return (
    <section id="services" className="site-section marketing-offers" aria-labelledby="offers-title">
      <div className="site-container">
        <h2 id="offers-title" className="marketing-heading">Three ways we help.</h2>
        <div className="offer-grid">
          {offers.map(({ title, description, price, href, link, icon: Icon }) => (
            <article key={title}>
              <Icon size={26} strokeWidth={1.7} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
              <strong>{price}</strong>
              <a className="marketing-link" href={href}>{link} <ArrowRight size={17} aria-hidden="true" /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
