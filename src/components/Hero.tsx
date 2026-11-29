import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { contactLink } from '../lib/contactTopic';
import ResponsiveScreenshot from './ResponsiveScreenshot';

export default function Hero() {
  return (
    <section className="marketing-hero" aria-labelledby="home-title">
      <div className="site-container marketing-hero-grid">
        <div>
          <p className="marketing-label hero-location"><MapPin size={16} aria-hidden="true" /> Guam</p>
          <h1 id="home-title">Modern software. <em>Local hands.</em></h1>
          <p className="marketing-lede">Websites, custom apps, automation, payroll, and event tools, built in phases for Guam businesses and supported here.</p>
          <div className="marketing-actions">
            <a href={contactLink()} className="button-primary">Tell our team about your project <ArrowRight size={18} aria-hidden="true" /></a>
            <a href="#projects" className="hero-text-link">See our work <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
          <p className="hero-concept">
            <strong>Try a free working demo of your idea.</strong> If there’s a clear starting point, we’ll build the main workflow so your team can try it.{' '}
            <a href="#free-concept">How the free demo works <ArrowDown size={14} aria-hidden="true" /></a>
          </p>
        </div>
        <figure className="hero-project">
          <div className="hero-project-frame">
            <div className="hero-project-bar" aria-hidden="true"><i /><i /><i /></div>
            <ResponsiveScreenshot
              image={{ id: 'marianas-championship', width: 1120, height: 700, alt: 'Marianas Open website showing the Guam Marianas Open championship' }}
              base="/images/projects/marianas-championship"
              sizes="(min-width: 1024px) 540px, (min-width: 650px) 620px, 90vw"
              eager
            />
          </div>
          <figcaption><a href="/work/marianas-open/">Marianas Open <ArrowRight size={15} aria-hidden="true" /></a><span>Tournament website</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
