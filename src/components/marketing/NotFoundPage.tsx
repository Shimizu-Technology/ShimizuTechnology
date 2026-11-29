import SiteFrame from './SiteFrame';
import PageIntro from './PageIntro';

export default function NotFoundPage() {
  return (
    <SiteFrame pathname="/404.html">
      <PageIntro label="404 · Page not found" title="We couldn’t find that page." actions={
        <>
          <a className="button-primary" href="/">Go to the home page</a>
          <a className="button-secondary" href="/work/">Browse our work</a>
          <a className="button-secondary" href="/contact/">Contact us</a>
        </>
      }>
        The link may be out of date, or the page may have moved.
      </PageIntro>
    </SiteFrame>
  );
}
