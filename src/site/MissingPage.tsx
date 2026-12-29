import Header, { Footer } from './shared/Header';
import Tiles from './Tiles';
import './site.css';
import './inner.css';

export default function MissingPage() {
  return (
    <>
      <Header start="" />
      <main id="main" tabIndex={-1}>
        <section className="open dark" aria-labelledby="top-title">
          <div className="wrap lost">
            <h1 id="top-title">We couldn’t find that page.</h1>
            <p className="lede">The link may be out of date, or the page may have moved.</p>
            <p className="row"><a className="btn" href="/">Go to the home page</a><a className="more-link" href="/work/">Browse our work</a><a className="more-link" href="/contact/">Contact us</a></p>
            <Tiles slugs={['cornerstone-payroll', 'hafaloha-orders', 'hafapass', 'tracebuddy']} eager={4} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
