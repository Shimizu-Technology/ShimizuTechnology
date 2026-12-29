import Contact, { Ask } from './shared/Contact';
import { DEMO } from './shared/facts';
import Header, { Footer } from './shared/Header';
import { img } from './shared/images';
import { pagePath } from './shared/projects';
import { GIAA_TOURNAMENT_RECAP_URL } from '../data/links';
import { piece } from './pieces';
import './site.css';
import './inner.css';

interface Result { number: string; text: string; slug: string; name: string; more?: [href: string, label: string] }
const numbers: Result[] = [
  { number: '850+', text: 'VIP orders at Hafaloha’s concert on March 29, 2025. Every one fulfilled.', slug: 'hafaloha-orders', name: 'Hafaloha Orders' },
  { number: '769', text: 'competitors at the Guam Marianas Open in October 2026, from 16 countries.', slug: 'marianas-open', name: 'Marianas Open' },
  { number: 'Nearly 140', text: 'golfers in the airport’s Edward A.P. Muna II Memorial tournament on January 9, 2026.', slug: 'giaa-golf-tournament', name: 'GIAA Golf Tournament', more: [GIAA_TOURNAMENT_RECAP_URL, 'Read the airport’s recap'] },
];

export default function EventsPage() {
  return (
    <>
      <Header at="/events/" start="" />
      <main id="main" tabIndex={-1}>
        <section className="open dark" aria-labelledby="top-title">
          <div className="wrap ev-in">
            <div className="ev-say">
              <h1 id="top-title">Get people registered and through the door.</h1>
              <p className="lede">Tell us your date, how guests sign up, and what your crew needs on the day.</p>
              <p className="row"><Ask topic="events">Ask about your event</Ask></p>
            </div>
            <div className="ev-show">
              <p className="ev-which"><b>HåfaPass</b>, our ticketing and check-in</p>
              <div className="ev-ticket">
                <p>They buy a ticket.</p>
                <figure>
                  <figcaption>Sample data</figcaption>
                <picture>
                  <source media="(max-width: 599px)" srcSet={img('p/pass-ticket-m')} width="1080" height="726" />
                  <img src={img('p/pass-event-m')} width="1080" height="1933" alt="A made-up event, Night Tide Live, with its date, a $30.40 ticket and a Get tickets button" />
                </picture>
                </figure>
              </div>
              <div className="ev-door">
                <p>You scan it. Try it twice.</p>
                <figure>
                  <figcaption>Sample data</figcaption>
                  {piece('hafapass')}
                </figure>
              </div>
              <p className="note">{DEMO}</p>
            </div>
          </div>
        </section>

        <section className="tool dark" data-ground="pass" aria-labelledby="pass-title">
          <div className="wrap">
            <div>
              <h2 id="pass-title">HåfaPass</h2>
              <p className="tool-what">Tickets and check-in for concerts, sports, fundraisers and community events.</p>
              <p>See tickets sold, money in and how many people have checked in, all in one place. It’s open to organizers, and its first events are still ahead.</p>
              <p className="row"><a className="btn" href="https://hafapass.shimizu-technology.com/">Visit HåfaPass</a><a className="more-link" href={pagePath('hafapass')}>See the project<span className="sr"> for HåfaPass</span></a></p>
            </div>
            <figure><figcaption>Sample data</figcaption><img src={img('p/pass-host-m')} width="1080" height="820" loading="lazy" alt="An organizer’s sales for the made-up event: 22 of 250 tickets sold, $716 in and four of the 22 checked in" /></figure>
          </div>
        </section>

        <section className="tool dark" data-ground="golf" data-flip aria-labelledby="golf-title">
          <div className="wrap">
            <div>
              <h2 id="golf-title">HafaGolf</h2>
              <p className="tool-what">Golf tournaments, from <span>sign-up</span> to the raffle.</p>
              <p>Players and teams, sponsors, payments and check-in stay in one place as your tournament gets closer.</p>
              <p className="row"><a className="btn" href="https://golf.shimizu-technology.com/">Explore HafaGolf</a><a className="more-link" href={pagePath('hafagolf')}>Try morning check-in</a></p>
            </div>
            <div className="tool-two">
              <div>
                <p>You see who’s here.</p>
                <figure><figcaption>Sample data</figcaption><img src={img('p/golf-roster-m')} width="1080" height="1806" loading="lazy" alt="Check-in for a made-up golf tournament: three teams checked in, nine paid and two not paid, with a badge by each team’s name" /></figure>
              </div>
              <div>
                <p>You draw the prizes.</p>
                <figure><figcaption>Sample data</figcaption>
                  <picture>
                    <source media="(max-width: 599px)" srcSet={img('p/golf-prize-m')} width="1080" height="414" />
                    <img src={img('p/golf-raffle-m')} width="1080" height="1684" loading="lazy" alt="A prize in a raffle’s list, Coastal resort weekend, with its Draw button" />
                  </picture>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="nums" aria-labelledby="nums-title">
          <div className="wrap">
            <h2 id="nums-title">Events we’ve worked on</h2>
            <ul>
              {numbers.map(({ number, text, slug, name, more }) => (
                <li key={slug}><b data-long={number.length > 4 || undefined}>{number}</b><p>{text}</p><p className="nums-links"><a className="more-link" href={pagePath(slug)}>See the project<span className="sr"> for {name}</span></a>{more && <a className="more-link" href={more[0]}>{more[1]}</a>}</p></li>
              ))}
            </ul>
            <p className="nums-more">We also built golf registration for Golf for Wishes.</p>
          </div>
        </section>
        <Contact title="What are you planning?" topic="events" short hint="For a quote, tell us your date, expected attendance and how you’ll take payment." />
      </main>
      <Footer short />
    </>
  );
}
