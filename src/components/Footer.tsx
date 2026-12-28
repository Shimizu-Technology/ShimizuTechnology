import { EMAIL, PHONE, TEL } from '../data/contact';

const links = [
  ['/services/', 'Services'],
  ['/services/care/', 'Care'],
  ['/work/', 'Work'],
  ['/payroll/', 'Payroll'],
  ['/events/', 'Events'],
  ['/#about', 'About'],
  ['/contact/', 'Contact'],
] as const;

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-say">
          <p><strong>Shimizu Technology</strong> Built and supported in Guam.</p>
          <p><a href={TEL}>{PHONE}</a> <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </div>
        <nav aria-label="Footer navigation">
          {links.map(([href, label]) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <p className="footer-more">
          <a href="/shimizu-technology-overview.pdf" download>Company overview (PDF)</a>
          <a href="https://codeschoolofguam.com">Code School of Guam</a>
        </p>
      </div>
    </footer>
  );
}
