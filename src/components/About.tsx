import { ArrowUpRight } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="site-section marketing-about" aria-labelledby="about-title">
      <div className="site-container marketing-about-grid">
        <img src="/images/leon-shimizu.webp" alt="Leon Shimizu with a basketball and medals" width="640" height="640" loading="lazy" />
        <div>
          <p className="marketing-label">Meet the founder</p>
          <h2 id="about-title" className="marketing-heading" tabIndex={-1}>You work directly with Leon.</h2>
          <p className="marketing-lede">Leon Shimizu is based in Guam and works with you from the first call through launch. He also founded Code School of Guam, where he teaches people to build and use software.</p>
          <a href="https://codeschoolofguam.com" className="marketing-link">Visit Code School of Guam <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
