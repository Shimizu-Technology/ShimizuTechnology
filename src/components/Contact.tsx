import { EMAIL, PHONE, TEL } from '../data/contact';
import InquiryForm from './InquiryForm';

export default function Contact({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <div className="contact-say">
          <Heading>Which form or spreadsheet slows you down?</Heading>
          <p>Or tell us about the website you need. The first 20-minute call is free. We reply within 2 Guam business days.</p>
          <p className="ways">
            <a href={TEL}><span className="sr-only">Call us </span>{PHONE}</a>
            <a href={`mailto:${EMAIL}?subject=Business%20conversation`}><span className="sr-only">Email us </span>{EMAIL}</a>
          </p>
        </div>
        <InquiryForm askTopic={standalone} headingLevel={standalone ? 'h2' : 'h3'} />
      </div>
    </section>
  );
}
