import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { contactLink } from '../../lib/contactTopic';
import { GIAA_TOURNAMENT_RECAP_URL } from '../../data/roundFourProjects';
import SiteFrame from './SiteFrame';
import PageIntro from './PageIntro';
import ResponsiveScreenshot from '../ResponsiveScreenshot';
import InquiryBand from './InquiryBand';

export default function EventsPage() {
  return (
    <SiteFrame pathname="/events/" topic="events">
      <PageIntro label="Events" title="Get people registered and through the door." actions={
        <a className="button-primary" href={contactLink('events')}>Ask about your event <ArrowRight size={17} aria-hidden="true" /></a>
      }>
        Event tools for Guam organizers. Tell us your event date, how guests sign up, and what your crew needs on the day.
      </PageIntro>
      <section className="site-section" aria-label="Event products">
        <div className="site-container events-grid">
          <article className="event-offer">
            <div className="event-offer-media">
              <ResponsiveScreenshot base="/images/work/hafapass" sizes="(min-width: 850px) 520px, 90vw"
                image={{ id: 'hafapass', width: 1120, height: 700, alt: 'HåfaPass ticket and event discovery interface' }} />
            </div>
            <h2>HåfaPass</h2>
            <p className="event-subtitle">Tickets and check-in</p>
            <p>For concerts, sports, fundraisers, and community events. Ask about online ticket sales, QR tickets, and mobile check-in for your door team.</p>
            <a className="marketing-link" href="https://hafapass.shimizu-technology.com/">Visit HåfaPass <ArrowUpRight size={17} aria-hidden="true" /></a>
          </article>
          <article className="event-offer">
            <div className="event-offer-media">
              <ResponsiveScreenshot base="/images/work/hafagolf" sizes="(min-width: 850px) 520px, 90vw"
                image={{ id: 'hafagolf', width: 1120, height: 700, alt: 'HafaGolf registration page for a sample tournament' }} />
            </div>
            <h2>HafaGolf</h2>
            <p className="event-subtitle">Golf tournament registration</p>
            <p>Put player and team registration in one place. Keep track of sponsors, payments, and check-in as your tournament approaches.</p>
            <a className="marketing-link" href="https://golf.shimizu-technology.com/">Explore HafaGolf <ArrowUpRight size={17} aria-hidden="true" /></a>
          </article>
        </div>
      </section>
      <section className="site-section events-proof" aria-labelledby="events-proof-title">
        <div className="site-container">
          <h2 className="marketing-heading" id="events-proof-title">On the ground in Guam</h2>
          <p className="marketing-lede">We’ve built golf registration for Golf for Wishes and the Guam International Airport Authority’s Edward A.P. Muna II Memorial Golf Tournament, and VIP event ordering for Hafaloha.</p>
          <div className="marketing-actions">
            <a className="marketing-link" href={GIAA_TOURNAMENT_RECAP_URL}>Read the GIAA tournament recap <ArrowUpRight size={17} aria-hidden="true" /></a>
            <a className="marketing-link" href="/work/hafaloha-orders/">See the project<span className="sr-only"> for Hafaloha Orders</span> <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </section>
      <InquiryBand title="What are you planning?" topic="events" label="Ask about your event" />
    </SiteFrame>
  );
}
