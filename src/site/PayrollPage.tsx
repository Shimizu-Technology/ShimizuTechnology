import Payday from './Payday';
import Contact, { Ask } from './shared/Contact';
import { DEMO } from './shared/facts';
import Header, { Footer } from './shared/Header';
import { pagePath } from './shared/projects';
import './site.css';
import './inner.css';

const sides = [
  ['You', ['Send your hours for the pay period.', 'Review the summary, and approve it.', 'The approval stays with the pay run.']],
  ['Cornerstone', ['Runs the payroll.', 'Reviews the checks, pay stubs and forms the software prepares.']],
  ['Your staff', ['See their pay stubs, as access rolls out.', 'Get posted year-end forms in the same place.']],
] as const;

export default function PayrollPage() {
  return (
    <>
      <Header at="/payroll/" start="navy" />
      <main id="main" tabIndex={-1}>
        <section className="open dark" data-ground="navy" aria-labelledby="top-title">
          <div className="wrap pay-in">
            <div className="pay-say">
              <h1 id="top-title">Guam payroll with Cornerstone Accounting</h1>
              <p className="lede">Cornerstone runs payroll for Guam businesses on software we built.</p>
              <p className="row"><Ask topic="payroll">Request a payroll demo</Ask><a className="more-link" href="https://payroll.shimizu-technology.com/login">Existing client sign-in</a></p>
            </div>
            <div className="pay-show">
              <div className="pay-screens"><Payday /></div>
              <p className="note">Rolling out: the employer portal and the employee app. {DEMO}</p>
            </div>
          </div>
        </section>

        <section className="sides" aria-labelledby="sides-title">
          <div className="wrap">
            <h2 id="sides-title">Who does what</h2>
            <div>
              {sides.map(([who, what]) => <article key={who}><h3>{who}</h3><ul className="ticks">{what.map((line) => <li key={line}>{line}</li>)}</ul></article>)}
            </div>
          </div>
        </section>

        <section className="forms dark" data-ground="amber" aria-labelledby="forms-title">
          <div className="wrap">
            <h2 id="forms-title">Forms it prepares</h2>
            <ul><li>W-2GU</li><li>Form 500</li><li>Form 941</li><li>1099-NEC</li></ul>
          </div>
        </section>

        <section className="stub" aria-labelledby="stub-title">
          <div className="wrap">
            <h2 id="stub-title">Looking for a pay stub?</h2>
            <div>
              <p>Use the employee link from your employer. Ask your manager for help getting access.</p>
              <a className="more-link" href={pagePath('cornerstone-payroll')}>How we built it<span className="sr">: Cornerstone Payroll</span></a>
            </div>
          </div>
        </section>
        <Contact title="See how the payroll review works." topic="payroll" short />
      </main>
      <Footer short />
    </>
  );
}
