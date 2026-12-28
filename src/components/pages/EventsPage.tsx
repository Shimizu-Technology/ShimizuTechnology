import { contactLink } from '../../lib/contactTopic';
import { GIAA_TOURNAMENT_RECAP_URL } from '../../data/projectPages';
import CheckIn from '../demos/CheckIn';
import Scanner from '../demos/Scanner';
import InquiryBand from '../InquiryBand';
import { KeyLink } from '../Key';
import SiteFrame from '../SiteFrame';

export default function EventsPage() {
  return (
    <SiteFrame topic="events" pathname="/events/" ground="golf">
      <section className="lead lead-split">
        <div className="wrap">
          <div>
            <h1>Get people registered and through the door.</h1>
            <p>Event tools for Guam organizers. This is HafaGolf’s morning check-in. Get everyone in before the carts roll.</p>
            <p className="actions">
              <KeyLink href={contactLink('events')}>Ask about your event</KeyLink>
            </p>
          </div>
          <CheckIn />
        </div>
      </section>

      <section className="tool-notes" aria-labelledby="golf-title">
        <div className="wrap">
          <h2 id="golf-title">HafaGolf</h2>
          <div>
            <p>Player and team sign-ups in one place. Keep track of sponsors, payments and check-in as your tournament gets close.</p>
            <p><a className="lk" href="/work/hafagolf/">See the project<span className="sr-only"> for HafaGolf</span></a> <a className="lk" href="https://golf.shimizu-technology.com/">Visit HafaGolf</a></p>
          </div>
        </div>
      </section>

      <div className="scan-sky">
        <Scanner link={<a className="lk" href="/work/hafapass/">See the project<span className="sr-only"> for HåfaPass</span></a>}>
          <h2>HåfaPass</h2>
          <p>Tickets and check-in for concerts, sports, fundraisers and community events. Sell online, then scan at the door with a phone. Try it on this one.</p>
        </Scanner>
      </div>

      <section className="plain" aria-labelledby="events-proof-title">
        <div className="wrap">
          <h2 id="events-proof-title">On the ground in Guam</h2>
          <div>
            <h3>Airport golf tournament</h3>
            <p>Nearly 140 golfers played in the 5th Annual Edward A.P. Muna II Memorial Golf Tournament on January 9, 2026. We built the airport authority’s sign-up and staff tools.</p>
            <a className="lk" href={GIAA_TOURNAMENT_RECAP_URL}>Read the GIAA tournament recap</a>
          </div>
          <div>
            <h3>Hafaloha at Ypao Beach Park</h3>
            <p>850+ VIP orders at the March 29, 2025 concert, 100% fulfilled with zero downtime.</p>
            <a className="lk" href="/work/hafaloha-orders/">See the project<span className="sr-only"> for Hafaloha Orders</span></a>
          </div>
          <div>
            <h3>Golf for Wishes</h3>
            <p>We’ve also built golf registration for this Make-A-Wish Guam and CNMI event.</p>
          </div>
        </div>
      </section>
      <InquiryBand title="What are you planning?" topic="events" label="Ask about your event">Tell us the date, how guests sign up, and what your crew needs on the day. We reply within 2 Guam business days.</InquiryBand>
    </SiteFrame>
  );
}
