import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { DEMO_DATA_LABEL } from '../../data/projectPages';
import { contactLink } from '../../lib/contactTopic';
import SiteFrame from './SiteFrame';
import PageIntro from './PageIntro';
import InquiryBand from './InquiryBand';

export default function PayrollPage() {
  return (
    <SiteFrame pathname="/payroll/" topic="payroll">
      <PageIntro label="Payroll" title="Guam payroll with Cornerstone Accounting" actions={
        <>
          <a className="button-primary" href={contactLink('payroll')}>Request a payroll demo <ArrowRight size={17} aria-hidden="true" /></a>
          <a className="button-secondary" href="https://payroll.shimizu-technology.com/login">Existing client sign-in <ArrowUpRight size={17} aria-hidden="true" /></a>
        </>
      }>
        Guam payroll software built by Shimizu Technology, run by Cornerstone Accounting.
      </PageIntro>
      <section className="site-section payroll-details" aria-labelledby="payroll-details-title">
        <div className="site-container">
          <div className="payroll-details-grid">
            <h2 className="marketing-heading" id="payroll-details-title">Payroll for Guam employers</h2>
            <div>
              <p>Cornerstone Accounting already runs payroll for Guam businesses on the software. It brings hours and payroll review together and prepares W-2GU, Form 500, 941, and 1099-NEC forms.</p>
              <p>Looking for a pay stub? Use the employee link from your employer. Ask your manager for help getting access.</p>
            </div>
          </div>
          <div className="payroll-demo">
            <div className="marketing-section-top">
              <h2 className="marketing-heading">Employer portal and employee app</h2>
            </div>
            <div className="payroll-demo-grid">
              <figure>
                <div className="payroll-image payroll-image-employer">
                  <picture>
                    <source media="(max-width: 580px)" width="390" height="402" srcSet="/images/payroll/employer-review-phone.webp" />
                    <img src="/images/payroll/employer-review.webp" alt={`Employer payroll review showing masked totals. ${DEMO_DATA_LABEL}`} width="1440" height="341" loading="lazy" />
                  </picture>
                </div>
                <figcaption>
                  <strong>Employer portal · Rolling out</strong>
                  <p>Send hours and review payroll totals before payday.</p>
                  <p className="payroll-demo-label">{DEMO_DATA_LABEL}</p>
                </figcaption>
                <ul className="marketing-checklist payroll-employer-points" role="list">
                  <li><Check size={17} aria-hidden="true" /> Submit hours for the pay period.</li>
                  <li><Check size={17} aria-hidden="true" /> Review the payroll summary before approval.</li>
                  <li><Check size={17} aria-hidden="true" /> Keep the approval record with the pay run.</li>
                </ul>
              </figure>
              <figure>
                <div className="payroll-image payroll-image-employee">
                  <img src="/images/payroll/employee-home.webp" alt={`Employee home screen showing masked earnings. ${DEMO_DATA_LABEL}`} width="390" height="827" loading="lazy" />
                </div>
                <figcaption>
                  <strong>Employee web app · Rolling out</strong>
                  <p>Employees can view pay stubs and posted year-end forms as access rolls out.</p>
                  <p className="payroll-demo-label">{DEMO_DATA_LABEL}</p>
                </figcaption>
              </figure>
            </div>
          </div>
          <a className="marketing-link" href="/work/cornerstone-payroll/">See the project<span className="sr-only"> for Cornerstone Payroll</span> <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </section>
      <InquiryBand title="See how the payroll review works." topic="payroll" label="Request a payroll demo" />
    </SiteFrame>
  );
}
