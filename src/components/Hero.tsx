import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { contactLink } from '../lib/contactTopic';

export default function Hero() {
  return (
    <section className="marketing-hero" aria-labelledby="home-title">
      <div className="site-container marketing-hero-grid">
        <div>
          <p className="marketing-label hero-location"><MapPin size={16} aria-hidden="true" /> Guam</p>
          <h1 id="home-title">Tell us what’s slowing your business down. <em>We’ll build what fixes it.</em></h1>
          <p className="marketing-lede">Websites, apps, automation, payroll, and event tools, built and supported in Guam.</p>
          <div className="marketing-actions">
            <a href={contactLink()} className="button-primary">Tell Leon about your project <ArrowRight size={18} aria-hidden="true" /></a>
            <a href="#projects" className="hero-text-link">See our work <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
          <p className="hero-concept">
            <strong>Start with a free working concept.</strong> Try a clickable version of the main idea before you commit to a build.{' '}
            <a href="#free-concept">See how it works <ArrowDown size={14} aria-hidden="true" /></a>
          </p>
        </div>
        <figure className="hero-project">
          <div className="hero-project-frame">
            <div className="hero-project-bar" aria-hidden="true"><i /><i /><i /></div>
            <img
              src="/images/motion/marianasopen-rankings-800.webp"
              srcSet="/images/motion/marianasopen-rankings-800.webp 800w, /images/motion/marianasopen-rankings-1600.webp 1600w"
              sizes="(min-width: 1024px) 540px, (min-width: 650px) 620px, 90vw"
              width="800" height="500" alt="The Marianas Open website showing athlete rankings"
              fetchPriority="high"
            />
          </div>
          <figcaption><a href="/work/marianas-open/">Marianas Open <ArrowRight size={15} aria-hidden="true" /></a><span>Event website &amp; rankings</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
