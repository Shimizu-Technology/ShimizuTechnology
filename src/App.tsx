import { ArrowRight, CalendarDays, Download, ReceiptText, ShieldCheck } from 'lucide-react';
import About from './components/About';
import Contact from './components/Contact';
import Hero from './components/Hero';
import HomeWork, { ClientProof } from './components/HomeWork';
import Process from './components/Process';
import Services from './components/Services';
import SiteFrame from './components/marketing/SiteFrame';
import useInitialHashScroll from './hooks/useInitialHashScroll';

export default function App() {
  useInitialHashScroll();

  return (
    <SiteFrame>
      <Hero />
      <ClientProof />
      <Process />
      <Services />
      <HomeWork />
      <section className="site-section marketing-products" aria-label="Payroll and event tools">
        <div className="site-container marketing-products-grid">
          <article>
            <ReceiptText size={26} strokeWidth={1.7} aria-hidden="true" />
            <h2>Guam payroll with Cornerstone Accounting</h2>
            <p>Cornerstone runs Guam payroll using software built by Shimizu Technology.</p>
            <a className="marketing-link" href="/payroll/">Explore Guam payroll <ArrowRight size={17} aria-hidden="true" /></a>
          </article>
          <article>
            <CalendarDays size={26} strokeWidth={1.7} aria-hidden="true" />
            <h2>Tickets, check-in, and golf registration</h2>
            <p>Ask about HafaPass for ticketed events or HafaGolf for your next golf tournament.</p>
            <a className="marketing-link" href="/events/">Explore event tools <ArrowRight size={17} aria-hidden="true" /></a>
          </article>
        </div>
      </section>
      <section className="site-section home-care" aria-labelledby="home-care-title">
        <div className="site-container home-care-grid">
          <ShieldCheck size={42} strokeWidth={1.5} aria-hidden="true" />
          <div>
            <h2 id="home-care-title" className="marketing-heading">Someone to call after launch.</h2>
            <p>Every care plan covers hosting, backups, security updates, and monitoring. Choose the change time and reply window you need, whether that means updating holiday hours or posting a new event.</p>
          </div>
          <a className="button-secondary" href="/services/care/">See what’s included <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </section>
      <About />
      <Contact />
      <div className="overview-link">
        <div className="site-container">
          <a className="marketing-link" href="/shimizu-technology-overview.pdf" download>
            <Download size={17} aria-hidden="true" /> Download the company overview (PDF)
          </a>
        </div>
      </div>
    </SiteFrame>
  );
}
