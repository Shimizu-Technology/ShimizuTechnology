import Contact, { Ask } from './shared/Contact';
import { DEMO } from './shared/facts';
import Header, { Footer } from './shared/Header';
import { img } from './shared/images';
import { pagePath } from './shared/projects';
import { GIAA_TOURNAMENT_RECAP_URL } from '../data/links';
import './site.css';
import './inner.css';

const phones = [
  { src: 'p/pass-event-m', width: 1080, height: 1933, says: 'They buy a ticket', alt: 'A made-up event page for Night Tide Live, with its date, venue and a $30.40 ticket' },
  { src: 'tile/hafapass-admitted', width: 780, height: 1520, says: 'You scan it', alt: 'The green screen a door crew sees: Admitted, General Admission, Rowan Fairgrove' },
  { src: 'p/golf-roster-m', width: 1080, height: 1630, says: 'You see who’s here', alt: 'A made-up golf tournament’s roster: nine paid or sponsored, two pending, three checked in' },
];

const numbers = [
  ['850+', 'VIP orders at Hafaloha’s concert on March 29, 2025. Every one fulfilled.', 'hafaloha-orders', 'Hafaloha Orders'],
  ['769', 'competitors at the Guam Marianas Open in October 2026, from 16 countries.', 'marianas-open', 'Marianas Open'],
  ['Nearly 140', 'golfers in the airport’s Edward A.P. Muna II Memorial tournament on January 9, 2026.', 'giaa-golf-tournament', 'GIAA Golf Tournament'],
] as const;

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
            <div className="ev-show"><ul className="ev-phones">
              {phones.map(({ src, width, height, says, alt }) => (
                <li key={src}><b>{says}</b><img src={img(src)} width={width} height={height} alt={alt} /></li>
              ))}
            </ul>
            <p className="note">{DEMO}</p></div>
          </div>
        </section>

        <section className="tool dark" data-ground="pass" aria-labelledby="pass-title">
          <div className="wrap">
            <div>
              <h2 id="pass-title">HåfaPass</h2>
              <p className="tool-what">Tickets and check-in for concerts, sports, fundraisers and community events.</p>
              <p>See what’s sold and who’s checked in, all in one place. It’s open to organizers, and its first events are still ahead.</p>
              <p className="row"><a className="btn" href="https://hafapass.shimizu-technology.com/">Visit HåfaPass</a><a className="more-link" href={pagePath('hafapass')}>Try the door scanner</a></p>
            </div>
            <figure><img src={img('p/pass-host-m')} width="1080" height="1512" loading="lazy" alt="An organizer’s page for the made-up event, with 22 of 250 tickets sold, $716 in and four of the 22 checked in" /></figure>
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
            <figure><img src={img('p/golf-raffle-m')} width="1080" height="1684" loading="lazy" alt="A raffle’s prize list, with Hold Winner on Projector switched on, and a prize with its Draw button" /></figure>
          </div>
        </section>

        <section className="nums" aria-labelledby="nums-title">
          <div className="wrap">
            <h2 id="nums-title">Events we’ve worked on</h2>
            <ul>
              {numbers.map(([number, text, slug, name]) => (
                <li key={slug}><b data-long={number.length > 4 || undefined}>{number}</b><p>{text}</p><a className="more-link" href={pagePath(slug)}>See the project<span className="sr"> for {name}</span></a></li>
              ))}
            </ul>
            <p className="nums-more">We also built golf registration for Golf for Wishes. <a href={GIAA_TOURNAMENT_RECAP_URL}>Read the GIAA tournament recap</a>.</p>
          </div>
        </section>
        <Contact title="What are you planning?" topic="events" short prices="/services/#prices" />
      </main>
      <Footer short />
    </>
  );
}
