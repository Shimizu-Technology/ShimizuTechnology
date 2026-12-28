import { DEMO_DATA_LABEL } from '../../data/projectPages';
import { contactLink } from '../../lib/contactTopic';
import InquiryBand from '../InquiryBand';
import { KeyLink } from '../Key';
import SiteFrame from '../SiteFrame';

export default function PayrollPage() {
  return (
    <SiteFrame topic="payroll" pathname="/payroll/" ground="slate">
      <section className="lead lead-split">
        <div className="wrap">
          <div>
            <h1>Guam payroll with Cornerstone Accounting</h1>
            <p>We built the software. Cornerstone Accounting runs the payroll, and already does for Guam businesses.</p>
            <p className="actions">
              <KeyLink href={contactLink('payroll')}>Request a payroll demo</KeyLink>
              <a className="lk" href="https://payroll.shimizu-technology.com/login">Existing client sign-in</a>
            </p>
          </div>
          <div className="forms">
            <h2>What it prepares</h2>
            <ul><li>W-2GU</li><li>Form 500</li><li>941</li><li>1099-NEC</li></ul>
            <p>Hours and payroll review sit in one place.</p>
          </div>
        </div>
      </section>
      <section className="stills" aria-labelledby="stills-title">
        <div className="wrap">
          <h2 id="stills-title">What you and your staff see</h2>
          <figure>
            <img src="/images/payroll/employer-review-phone.webp" width="390" height="402" loading="lazy" alt={`Employer payroll review showing masked totals. ${DEMO_DATA_LABEL}`} />
            <figcaption>
              <h3>Employer portal</h3>
              <p className="soon">Rolling out</p>
              <ol><li>Send hours for the pay period.</li><li>Review the totals before payday.</li><li>Approve, and keep the record with the pay run.</li></ol>
            </figcaption>
          </figure>
          <figure>
            <img src="/images/payroll/employee-home.webp" width="390" height="827" loading="lazy" alt={`Employee home screen showing masked earnings. ${DEMO_DATA_LABEL}`} />
            <figcaption>
              <h3>Employee web app</h3>
              <p className="soon">Rolling out</p>
              <p>Employees can view pay stubs and posted year-end forms as access rolls out.</p>
              <p><b>Looking for a pay stub?</b> Use the employee link from your employer. Ask your manager for help getting access.</p>
            </figcaption>
          </figure>
          <p className="demo-note">{DEMO_DATA_LABEL} <a className="lk" href="/work/cornerstone-payroll/">See the project<span className="sr-only"> for Cornerstone Payroll</span></a></p>
        </div>
      </section>
      <InquiryBand title="See how the payroll review works." topic="payroll" label="Request a payroll demo">A live demo is available on request. We reply within 2 Guam business days.</InquiryBand>
    </SiteFrame>
  );
}
