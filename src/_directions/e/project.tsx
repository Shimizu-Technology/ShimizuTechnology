import Contact from '../shared/Contact';
import Header, { Footer } from '../shared/Header';
import { DEMO } from '../shared/facts';
import { img } from '../shared/images';
import mount from '../shared/mount';
import Picture from '../shared/Picture';
import { altFor, bySlug, projects } from '../shared/projects';
import { page } from './links';
import './e.css';

const project = bySlug(new URLSearchParams(window.location.search).get('p') ?? '') ?? bySlug('marianas-open');
const next = projects[(projects.indexOf(project) + 1) % projects.length];
document.title = `${project.name} | Shimizu Technology`;

mount(
  <>
    <Header home="/_directions/e" />
    <main className="pj">
      <div className="wrap pj-in">
        <img className="phone pj-shot" src={img(`tile/${project.slug}`)} width="780" height="1520" alt={altFor({ alt: project.tileAlt, demo: project.demo })} />
        <div className="pj-say">
          <h1>{project.name}</h1>
          <p className="lede">{project.about}</p>
          <dl>
            {project.who !== project.name && <div><dt>For</dt><dd>{project.who}</dd></div>}
            <div><dt>Type</dt><dd>{project.kind}</dd></div>
            <div><dt>Status</dt><dd>{project.status}</dd></div>
          </dl>
          {project.link && <p className="row"><a className="btn" href={project.link.href}>{project.link.label}</a></p>}
          {project.demo && <p className="note">{DEMO}</p>}
        </div>
      </div>

      {project.slug === 'marianas-open' && (
        <figure className="wrap pj-pic pj-langs">
          <div>
            {[['ja', 'Japanese'], ['ko', 'Korean'], ['pt', 'Portuguese']].map(([code, name]) => (
              <img key={code} src={img(`lang/m-${code}`)} width="900" height="1080" loading="lazy" alt={`Marianas Open’s homepage in ${name}`} />
            ))}
          </div>
          <figcaption>The same homepage in Japanese, Korean and Portuguese. It’s in English, Tagalog, and simplified and traditional Chinese too.</figcaption>
        </figure>
      )}

      {project.shots.map((shot) => (
        <figure key={shot.src} className="wrap pj-pic" data-tall={shot.height > shot.width || undefined}>
          <Picture shot={shot} />
          <figcaption>{shot.caption}{shot.demo && <span className="note"> {DEMO}</span>}</figcaption>
        </figure>
      ))}

      <section className="did" aria-labelledby="did-title">
        <div className="wrap">
          <h2 id="did-title">What it does</h2>
          <ul>{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </div>
      </section>

      <nav className="next" aria-label="Next project">
        <a className="wrap" href={page(next.slug)}>
          <span><span className="soft">Next project</span><b>{next.name}</b></span>
          <img src={img(`tile/${next.slug}`)} width="780" height="1520" alt="" loading="lazy" />
        </a>
      </nav>
      <Contact title="Need something like this?" />
    </main>
    <Footer />
  </>,
);
