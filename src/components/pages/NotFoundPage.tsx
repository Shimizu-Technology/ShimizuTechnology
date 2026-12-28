import { KeyLink } from '../Key';
import SiteFrame from '../SiteFrame';

export default function NotFoundPage() {
  return (
    <SiteFrame pathname="/404.html" ground="no">
      <section className="lead lead-tall">
        <div className="wrap">
          <h1>We couldn’t find that page.</h1>
          <p>The link may be out of date, or the page may have moved.</p>
          <p className="actions">
            <KeyLink href="/">Go to the home page</KeyLink>
            <a className="lk" href="/work/">Browse our work</a>
            <a className="lk" href="/contact/">Contact us</a>
          </p>
        </div>
      </section>
    </SiteFrame>
  );
}
