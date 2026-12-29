import './d.css';
import Contact from '../shared/Contact';
import Header, { Footer } from '../shared/Header';
import { DEMO } from '../shared/facts';
import mount from '../shared/mount';
import Picture from '../shared/Picture';
import { fromAddress, projects } from '../shared/projects';
import { piece } from './pieces';
import StoryPage, { paint } from './StoryPage';
import { stories } from './stories';

const notes: Record<string, string> = {
  'marianas-open': 'Pick a language. Every screen is from the live site.',
  'aire-services': `Clock Maria in, and see what her manager sees. ${DEMO}`,
  hafagolf: `Get the last three golfers signed and checked in. ${DEMO}`,
  hafapass: `Scan the ticket, then try it again. ${DEMO}`,
  'hafaloha-orders': 'Place an order, then be the crew. A made-up order.',
};

const project = fromAddress('aire-services');
const live = piece(project.slug);
const phone = ['aire-services', 'hafapass'].includes(project.slug) || !live;
const next = projects[(projects.indexOf(project) + 1) % projects.length];
const ours = project.who === 'Our own product';

document.title = `${project.name} | Shimizu Technology`;

const story = stories[project.slug];
if (story) paint(project.slug, next.slug);

// The nine without a story yet keep the first layout.
mount(story ? <StoryPage project={project} story={story} next={next} /> : (
  <>
    <Header home="/_directions/d" />
    <main className="pj">
      <div className="wrap">
        <p className="crumb"><a className="more-link" href="/_directions/d">Our work</a></p>
        <div className="pj-in">
          <div>
            <h1>{project.name}</h1>
            <p className="lede">{project.about}</p>
            {project.link && <p className="row"><a className="btn" href={project.link.href}>{project.link.label}</a></p>}
          </div>
          <div className="pj-side">
            <div className="pj-frame" data-live={live ? true : undefined} data-size={phone ? 'phone' : 'wide'}>
              {live ?? <Picture shot={{ src: `tile/${project.slug}`, width: 780, height: 1520, alt: project.tileAlt, demo: project.demo }} eager />}
            </div>
            {live && <p className="note pj-note">{notes[project.slug]}</p>}
          </div>
        </div>
      </div>

      <section className="facts" aria-label="Project facts">
        <dl className="wrap">
          {project.who !== project.name && <div><dt>For</dt><dd>{project.who}</dd></div>}
          <div><dt>What it is</dt><dd>{project.kind}</dd></div>
          <div><dt>Status</dt><dd>{project.status}</dd></div>
          <div><dt>Built by</dt><dd>Shimizu Technology, Guam</dd></div>
        </dl>
      </section>

      <section className="did" aria-labelledby="did-title">
        <div className="wrap">
          <h2 id="did-title">{ours ? 'What it does' : 'What changed for them'}</h2>
          <ul>{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </div>
      </section>

      {project.shots.length > 0 && (
        <section className="wrap shots" aria-label="Screens">
          {project.shots.map((shot) => (
            <figure key={shot.src} data-full={shot.width > 1500 || undefined} data-tall={shot.height > shot.width || undefined}>
              <Picture shot={shot} />
              <figcaption>{shot.caption}{shot.demo && ` ${DEMO}`}</figcaption>
            </figure>
          ))}
        </section>
      )}

      <nav className="next" aria-label="Next project">
        <a className="wrap" href={`/_directions/d-project?p=${next.slug}`}>
          <span><span className="soft">Next project</span><b>{next.name}</b></span>
          <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
        </a>
      </nav>
      <Contact title="Need something like this?" />
    </main>
    <Footer />
  </>
));
