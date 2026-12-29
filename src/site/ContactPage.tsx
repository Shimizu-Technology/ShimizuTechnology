import type { CSSProperties } from 'react';
import { colors } from './colors';
import Contact, { Prices, Ways } from './shared/Contact';
import { planningNote } from './shared/facts';
import { goToForm } from './shared/form';
import Header, { Footer } from './shared/Header';
import { img } from './shared/images';
import { pagePath } from './shared/projects';
import './site.css';
import './inner.css';

const next = [
  ['We write back', 'Within 2 Guam business days.'],
  ['We talk', 'The first 20 minutes are free.'],
  ['You try it', 'If there’s a clear starting point, we build a free working demo of the main part.'],
  ['You decide', 'You approve a line-by-line proposal before paid development starts.'],
] as const;

const { top, topInk } = colors['hafaloha-orders'];

export default function ContactPage() {
  return (
    <>
      <Header at="/contact/" start="" />
      <main id="main" tabIndex={-1}>
        <section className="open dark" aria-labelledby="top-title">
          <div className="wrap talk-in">
            <div>
              <h1 id="top-title">Tell us what slows you down.</h1>
              <p className="lede">The first 20-minute call is free. Or write, and we reply within 2 Guam business days.</p>
              <Ways />
              <p className="row"><a className="btn" href="#contact" onClick={goToForm}>Write us a note</a></p>
              <Prices href="/services/#prices" />
            </div>
            <figure className="talk-work" style={{ '--tile': top, '--tile-ink': topInk } as CSSProperties}>
              <div role="img" aria-label="Hafaloha’s ordering page: Musubi Spam for $5.00, with an Add to Cart button">
                <img src={img('musubi-spam')} width="865" height="590" alt="" />
                <p><b>Musubi Spam <span>$5.00</span></b><i>Add to Cart</i></p>
              </div>
              <figcaption><b>Hafaloha took 850+ VIP orders at one concert on March 29, 2025.</b> We built the ordering. <a className="more-link" href={pagePath('hafaloha-orders')}>See the project</a></figcaption>
            </figure>
          </div>
        </section>
        <section className="after dark" data-ground="teal" aria-labelledby="next-title">
          <div className="wrap">
            <h2 id="next-title">What happens next</h2>
            <ol className="line">{next.map(([name, text]) => <li key={name}><b>{name}</b><p>{text}</p></li>)}</ol>
            <p className="after-more">{planningNote}</p>
          </div>
        </section>
        <Contact title="Write us a note." say="Tell us what takes too long now, or what you’d like to build." />
      </main>
      <Footer />
    </>
  );
}
