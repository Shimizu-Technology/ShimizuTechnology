import { useEffect, type ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';

const appName = 'Little Island: Family Games';
const shortName = 'Little Island';
const base = '/little-island';
const icon = '/little-island-icon.png';
const email = 'support@shimizu-technology.com';

function Contact({ subject = `${shortName} support` }: { subject?: string }) {
  return <a href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}>{email}</a>;
}

function Support() {
  return <>
    <nav className="hafa-document-links" aria-label="Support topics">
      <a href="#getting-started">Getting started</a>
      <a href="#grown-ups">Grown-up controls</a>
      <a href="#nearby">Nearby family rooms</a>
      <a href="#backups">Local saves &amp; backups</a>
      <a href="#contact">Contact</a>
    </nav>

    <h2 id="getting-started" tabIndex={-1}>Getting started</h2>
    <p>{appName} is an offline-first island world for iPhone and iPad with 18 classic and word games, Puzzle Cove for kids and grown-ups, an illustrated Island Library with bundled audio narration and hands-on discovery labs, Island Arcade, and a customizable Island Home &amp; Guam beaches.</p>
    <ol>
      <li>Open {shortName} on iPhone or iPad. No account, sign-in, or internet connection is required.</li>
      <li>Choose a place on the Guam island map — Game Hall, Island Home, Tumon Beach, Island Library, Puzzle Cove, or Island Arcade.</li>
      <li>Play solo against built-in local opponents or pass one device around the table with family.</li>
    </ol>

    <h2 id="grown-ups" tabIndex={-1}>Grown-up controls &amp; learners</h2>
    <p>Open <strong>Settings</strong> from the island map to adjust sound, voice style, reduced motion, and learner profiles. Practice notes, local backups, and external links are placed behind a multiplication check in the <strong>For grown-ups</strong> section.</p>
    <p>Each learner on a shared iPhone or iPad keeps their own paused games, favorites, outfits, and progress locally on that device.</p>

    <h2 id="nearby" tabIndex={-1}>Nearby family rooms (Picnic Mystery)</h2>
    <p>Picnic Mystery includes solo practice and optional nearby family rooms for 3 to 8 players on the same local Wi-Fi or peer-to-peer network. A grown-up creates a room and approves each joining family device. There is no internet matchmaking or cloud server.</p>
    <p>If iOS asks for <strong>Local Network</strong> permission and you decline, every offline game, puzzle, story, and discovery lab continues to work normally. You can change Local Network access anytime in iOS Settings → {shortName}.</p>

    <h2 id="backups" tabIndex={-1}>Local saves, backups &amp; deletion</h2>
    <p>All progress, learner names, favorites, and custom family words stay in local storage on your device. Saves do not sync automatically to a cloud server, and uninstalling the app removes local saves unless you export a backup first.</p>
    <p>Inside <strong>Settings → For grown-ups</strong>, you can export a JSON backup through the iOS Share Sheet or restore a previous backup file. Restoring preserves a local recovery copy of the previous save.</p>
    <p>To erase all app data from a device, delete {shortName} from your iPhone or iPad Home Screen.</p>

    <h2 id="contact" tabIndex={-1}>Contact support</h2>
    <p>Questions, bug reports, or accessibility feedback? Email <Contact /> and include your iPhone or iPad model, iOS version, and what happened. See the <a href={`${base}/privacy`}>privacy policy</a> for how support emails are handled.</p>
  </>;
}

function Privacy() {
  return <>
    <p>Last updated: November 29, 2026.</p>

    <nav className="hafa-document-links" aria-label="Privacy topics">
      <a href="#no-collection">Data not collected</a>
      <a href="#on-device">On-device storage</a>
      <a href="#local-network">Optional Local Network</a>
      <a href="#families">Families &amp; children</a>
      <a href="#support">Support emails</a>
    </nav>

    <h2 id="no-collection" tabIndex={-1}>Data not collected</h2>
    <p>{appName} is built by Shimizu Technology to work completely offline. The app has <strong>no user accounts, no advertising, no third-party analytics or tracking SDKs, no in-app purchases, no public chat, and no application server</strong>.</p>
    <p>We do not collect, transmit, sell, or share personal information, gameplay history, search queries, learner names, or device identifiers from the app. Microphone recording and camera capture are not included.</p>

    <h2 id="on-device" tabIndex={-1}>On-device storage, audio &amp; backups</h2>
    <p>All games, puzzles, illustrations, stories, discovery labs, and bundled voice narration run locally on your device without contacting a server.</p>
    <p>Game progress, optional local learner names, favorites, settings, custom family words, and local recovery snapshots are stored only on your device. Because we do not operate a sync server, uninstalling the app removes this local data.</p>
    <p>Manual backup export and restore are placed behind a grown-up gate in Settings. Backups are only shared when a grown-up explicitly chooses a destination in the iOS Share Sheet. Because exported backups can include local learner names and saved game states, keep backup files private.</p>

    <h2 id="local-network" tabIndex={-1}>Optional Local Network access (Picnic Mystery)</h2>
    <p>When a grown-up starts or joins a nearby family room in Picnic Mystery, the app requests iOS <strong>Local Network</strong> access (Bonjour service <code>_li-mystery._tcp</code>) solely to discover and connect approved family devices nearby on the same local network.</p>
    <p>During a local room, participating devices exchange display names, room actions, and recipient-specific game state directly on the local network. Room PINs and session credentials stay in memory only and are excluded from saved backups. There is no internet server or cloud relay. Declining Local Network permission leaves all offline games, puzzles, and Library features available.</p>

    <h2 id="families" tabIndex={-1}>Families &amp; children</h2>
    <p>{shortName} is designed for children and families to enjoy together or independently without accounts, tracking, ads, or unrestricted web browsing. Reference citations in the Library are displayed as offline attribution text rather than opening an unrestricted browser. External links and backup exports are gated behind a grown-up check.</p>

    <h2 id="support" tabIndex={-1}>Support emails &amp; policy updates</h2>
    <p>If you choose to email <Contact subject={`${shortName} privacy`} />, Shimizu Technology receives your email address and message content solely to respond to your support request and does not use it for marketing or advertising.</p>
    <p>If app behavior ever changes in a way that affects privacy, this policy and the App Store privacy nutrition label will be updated before that release.</p>
  </>;
}

function useMetadata(title: string, description: string, path: string) {
  useEffect(() => {
    document.title = title;
    const values = [
      ['name', 'description', description],
      ['property', 'og:title', title],
      ['property', 'og:description', description],
      ['property', 'og:url', `https://shimizu-technology.com${path}`],
      ['property', 'og:image', `https://shimizu-technology.com${icon}`],
      ['name', 'twitter:title', title],
      ['name', 'twitter:description', description],
      ['name', 'twitter:image', `https://shimizu-technology.com${icon}`],
    ];
    for (const [attribute, key, value] of values) {
      let meta = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, key);
        document.head.appendChild(meta);
      }
      meta.content = value;
    }
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `https://shimizu-technology.com${path}`;
    document.querySelectorAll('meta[name="theme-color"]').forEach((element) => element.remove());
    for (const [scheme, color] of [['light', '#ffffff'], ['dark', '#1c292b']]) {
      const meta = document.createElement('meta');
      meta.name = 'theme-color';
      meta.media = `(prefers-color-scheme: ${scheme})`;
      meta.content = color;
      document.head.appendChild(meta);
    }
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) {
      target.scrollIntoView({ block: 'start', behavior: 'instant' });
      target.focus({ preventScroll: true });
    }
  }, [title, description, path]);
}

export default function LittleIslandSite({ pathname }: { pathname: string }) {
  const path = pathname.replace(/\/+$/, '');
  const page = path === base
    ? 'home'
    : path === `${base}/support`
      ? 'support'
      : path === `${base}/privacy`
        ? 'privacy'
        : '404';

  const title = page === 'home'
    ? `${appName} — Offline Kids & Family Games | Shimizu Technology`
    : page === 'support'
      ? `${appName} Support | Shimizu Technology`
      : page === 'privacy'
        ? `${appName} Privacy Policy | Shimizu Technology`
        : `Page not found — ${appName}`;

  const summary = page === 'home'
    ? 'An offline Guam-inspired island of classic games, puzzles, illustrated stories, and discovery labs for iPhone and iPad. No accounts, no ads, no tracking.'
    : page === 'support'
      ? `Getting started, grown-up controls, nearby family rooms, local backups, and contact details for ${appName}.`
      : page === 'privacy'
        ? `How ${appName} keeps play offline, stores progress locally on your device, and handles optional Local Network family rooms.`
        : `The requested ${shortName} page could not be found.`;

  useMetadata(title, summary, page === '404' ? `${base}/not-found` : path);

  const heading = page === 'home'
    ? appName
    : page === 'support'
      ? `${shortName} support`
      : page === 'privacy'
        ? `${shortName} privacy policy`
        : 'Page not found';

  let content: ReactNode;
  if (page === 'support') content = <Support />;
  else if (page === 'privacy') content = <Privacy />;
  else if (page === '404') content = <a className="hafa-button" href={base}>Return to {shortName}</a>;
  else content = <>
    <h2>Offline games, stories, and discovery for the whole family.</h2>
    <p>Built in Guam by Shimizu Technology for iPhone and iPad. Explore an illustrated island map, play 18 classic and word games solo or together, tackle puzzles from kid-friendly grids to Grown-up Challenge, read and listen to 140+ illustrated wonders and storybooks, and decorate your cozy Island Home and Tumon Beach.</p>
    <ul>
      <li><strong>100% offline:</strong> games, puzzles, stories, and voice narration are bundled on your device.</li>
      <li><strong>Family-safe by design:</strong> no accounts, no ads, no tracking, no in-app purchases, and no streak penalties.</li>
      <li><strong>Made for every age:</strong> separate local learner profiles, large-text and Reduce Motion support, and a grown-up gate for backups and settings.</li>
    </ul>
    <div className="hafa-actions">
      <a className="hafa-button" href={`${base}/support`}>Setup and support</a>
      <a className="hafa-button hafa-button-secondary" href={`${base}/privacy`}>Read the privacy policy</a>
    </div>
  </>;

  return <div className="hafa-site">
    <header className="hafa-header">
      <a className="hafa-skip-link" href="#hafa-main">Skip to content</a>
      <nav className="hafa-header-inner" aria-label={appName}>
        <a href={base} className="hafa-brand" aria-label={`${shortName} home`}>
          <img src={icon} width="44" height="44" alt="" />
          <span><strong>{shortName}</strong><small>by Shimizu Technology</small></span>
        </a>
        <div className="hafa-nav-links">
          <a href={`${base}/support`} aria-current={page === 'support' ? 'page' : undefined}>Support</a>
          <a href={`${base}/privacy`} aria-current={page === 'privacy' ? 'page' : undefined}>Privacy</a>
        </div>
      </nav>
    </header>
    <main id="hafa-main" tabIndex={-1}>
      <section className="hafa-document-heading"><div className="hafa-document-width">
        {page !== 'home' && <a href={base} className="hafa-back-link"><ArrowLeft size={16} aria-hidden="true" /> {shortName}</a>}
        <p className="hafa-eyebrow">{page === 'home' ? 'By Shimizu Technology' : page === '404' ? '404' : page === 'privacy' ? 'Privacy policy' : 'Support'}</p>
        <h1>{heading}</h1>
        <p>{summary}</p>
      </div></section>
      <div className="hafa-document-width hafa-document-wrap"><article className="hafa-document">{content}</article></div>
    </main>
    <footer className="hafa-footer"><div className="hafa-footer-inner">
      <a href="/">Shimizu Technology</a>
      <nav aria-label="Product information">
        <a href={base}>{shortName}</a>
        <a href={`${base}/support`}>Support</a>
        <a href={`${base}/privacy`}>Privacy</a>
      </nav>
      <small>© {new Date().getFullYear()} Shimizu Technology</small>
    </div></footer>
  </div>;
}
