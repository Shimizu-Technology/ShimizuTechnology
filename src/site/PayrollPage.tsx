import { contactLink } from '../lib/contactTopic';
import Payday from './Payday';
import Contact from './shared/Contact';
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

const forms = [
  ['W-2GU', 'Yearly pay and tax for staff'],
  ['Form 500', 'Deposits of Guam tax withheld'],
  ['Form 941', 'Social Security and Medicare'],
  ['1099-NEC', 'Yearly pay for contractors'],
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
              <p className="lede">Cornerstone runs payroll for Guam businesses on software we built. Cornerstone quotes your payroll after the demo.</p>
              <p className="row"><a className="btn" href={contactLink('payroll')}>Request a payroll demo</a><a className="more-link" href="https://payroll.shimizu-technology.com/login">Existing client sign-in</a></p>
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
            <dl>{forms.map(([name, what]) => <div key={name}><dt>{name}</dt><dd>{what}</dd></div>)}</dl>
            <a className="more-link" href={pagePath('cornerstone-payroll')}>See how we built it<span className="sr">: Cornerstone Payroll</span></a>
          </div>
        </section>

        <section className="stub" aria-labelledby="stub-title">
          <div className="wrap">
            <h2 id="stub-title">Looking for a pay stub?</h2>
            <p>Use the employee link from your employer. Ask your manager for help getting access.</p>
          </div>
        </section>
        <Contact title="See how the payroll review works." topic="payroll" button="Request a payroll demo" />
      </main>
      <Footer short />
    </>
  );
}
