import { Download } from 'lucide-react';

const links = [
  ['/services/', 'Services'],
  ['/work/', 'Work'],
  ['/payroll/', 'Payroll'],
  ['/events/', 'Events'],
  ['/services/care/', 'Care'],
  ['/#about', 'About'],
  ['/contact/', 'Contact'],
] as const;

export default function Footer({ showCompanyOverview }: { showCompanyOverview?: boolean }) {
  return (
    <footer className="marketing-footer">
      <div className="site-container">
        <div className="marketing-footer-main">
          <div>
            <a href="/" className="marketing-footer-brand">
              <img src="/images/shimizu-logo.png" width="36" height="36" alt="" className="company-logo" />
              Shimizu Technology
            </a>
            <p>Built and supported in Guam.</p>
            <a className="marketing-footer-email" href="mailto:hello@shimizu-technology.com">hello@shimizu-technology.com</a>
            {showCompanyOverview && (
              <div>
                <a className="marketing-footer-overview" href="/shimizu-technology-overview.pdf" download>
                  <Download size={17} aria-hidden="true" /> Download the company overview (PDF)
                </a>
              </div>
            )}
          </div>
          <nav aria-label="Footer navigation">
            {links.map(([href, label]) => <a href={href} key={href}>{label}</a>)}
          </nav>
        </div>
        <div className="marketing-footer-bottom">
          <small>© {new Date().getFullYear()} Shimizu Technology</small>
          <a href="https://codeschoolofguam.com">Code School of Guam ↗</a>
        </div>
      </div>
    </footer>
  );
}
