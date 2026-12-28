import { ArrowRight } from 'lucide-react';
import { EMAIL, PHONE, TEL } from '../data/contact';
import InquiryForm from './InquiryForm';

export default function Contact({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';

  return (
    <section id="contact" className="contact-band site-section">
      <div className="site-container">
        <div className="grid gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-14">
          <div>
            <Heading className="text-4xl font-extrabold leading-[1.03] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl">
              Which form or spreadsheet slows you down?
            </Heading>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#b8c4d4] sm:text-lg">
              Or tell us about the website you need. The first 20-minute call is free.
            </p>
            <p className="mt-5 font-bold text-white">We reply within 2 Guam business days.</p>
            {standalone && <a className="contact-form-jump" href="#inquiry-form">Jump to the contact form <ArrowRight size={16} aria-hidden="true" /></a>}
            <div className="mt-6 grid gap-3">
              <a href={`mailto:${EMAIL}?subject=Business%20conversation`} className="contact-direct-link">
                <small>Email us</small> <strong>{EMAIL}</strong>
              </a>
              <a href={TEL} className="contact-direct-link"><small>Call us</small> <strong>{PHONE}</strong></a>
            </div>
          </div>
          <div id="inquiry-form" tabIndex={-1} className="contact-form-card min-w-0 scroll-mt-24 rounded-2xl border p-5 sm:p-8">
            <InquiryForm headingLevel={standalone ? 'h2' : 'h3'} />
          </div>
        </div>
      </div>
    </section>
  );
}
