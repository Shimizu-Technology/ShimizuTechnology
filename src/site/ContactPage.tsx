import Contact from './shared/Contact';
import Header, { Footer } from './shared/Header';
import './site.css';
import './inner.css';

const next = [
  ['We write back', 'Within 2 Guam business days.'],
  ['We talk', 'The first 20 minutes are free.'],
  ['You try it', 'If there’s a clear starting point, we build a free working demo of the main part.'],
  ['You decide', 'You approve a line-by-line proposal before anything is built.'],
] as const;

export default function ContactPage() {
  return (
    <>
      <Header at="/contact/" start="" />
      <main id="main" tabIndex={-1}>
        <Contact alone />
        <section className="after dark" data-ground="teal" aria-labelledby="next-title">
          <div className="wrap">
            <h2 id="next-title">What happens next</h2>
            <ol className="line">{next.map(([name, text]) => <li key={name}><b>{name}</b><p>{text}</p></li>)}</ol>
          </div>
        </section>
      </main>
      <Footer short />
    </>
  );
}
