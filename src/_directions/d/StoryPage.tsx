import type { CSSProperties } from 'react';
import Contact from '../shared/Contact';
import { DEMO } from '../shared/facts';
import Header, { Footer } from '../shared/Header';
import { img } from '../shared/images';
import { altFor, type Project } from '../shared/projects';
import { colors, type Part, type Screen, type Story } from './stories';
import './project.css';

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
);

/** The frame holds the space, so nothing moves when its picture comes, or if it never does. */
function Frame({ screen, tall, demo }: { screen: Screen; tall: boolean; demo?: boolean }) {
  const { src, alt, under } = screen;
  return (
    <div className="px-frame" data-tall={tall || undefined} style={{ '--under': under } as CSSProperties}>
      {/* Few and small, so every picture is fetched at once and is there before the reader is. */}
      <picture>
        <source media="(max-width: 699px)" srcSet={img(`${src}-m`)} width="1200" height="1281" />
        <img src={img(src)} width={tall ? 1120 : 2000} height={tall ? 2074 : 1250} alt={altFor({ alt, demo })} decoding="async" />
      </picture>
    </div>
  );
}

function Section({ part, id, project, story }: { part: Part; id: string; project: Project; story: Story }) {
  if (part.kind === 'why') {
    const [label, name] = story.who ?? ['For', project.who];
    return (
      <section className={`px-sec ${part.ground === 'dark' ? 'dark' : 'px-light'}`} aria-labelledby={id}>
        <div className="wrap">
          <div className="px-why">
            <h2 id={id}>{part.title}</h2>
            <dl>{part.rows.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
          </div>
          <dl className="px-facts" aria-label="Project facts">
            {name !== project.name && <div><dt>{label}</dt><dd>{name}</dd></div>}
            <div><dt>What it is</dt><dd>{project.kind}</dd></div>
            <div><dt>Status</dt><dd>{project.status}</dd></div>
          </dl>
        </div>
      </section>
    );
  }
  if (part.kind === 'list' || part.kind === 'names') {
    return (
      <section className="px-sec px-light" aria-labelledby={id}>
        <div className="wrap px-list">
          <h2 id={id}>{part.title}</h2>
          {part.kind === 'names' ? <ul className="px-names">{part.items.map((name) => <li key={name}>{name}</li>)}</ul> : (
            <div>
              <ul>{part.items.map(([name, text]) => <li key={name}><b>{name}</b><span>{text}</span></li>)}</ul>
              {part.quote && <figure><blockquote>“{part.quote[0]}”</blockquote><figcaption>{part.quote[1]}</figcaption></figure>}
            </div>
          )}
        </div>
      </section>
    );
  }
  const { kind, ground, title, text, screens, demo } = part;
  return (
    <section className={`px-sec ${ground === 'light' ? 'px-light' : 'dark'}`} data-ground={ground === 'color' ? 'color' : undefined} aria-labelledby={id}>
      <div className="wrap px-scene" data-kind={kind}>
        <div className="px-words"><h2 id={id}>{title}</h2><div><p>{text}</p>{demo && <p className="note">{DEMO}</p>}</div></div>
        <div className="px-screens">
          {screens.map((screen, index) => (
            <figure key={screen.src}>
              <Frame screen={screen} tall={kind === 'pair' || (kind === 'duo' && index === 0)} demo={demo} />
              {screen.says && <figcaption>{screen.says}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The page's grounds live on <html>, since iPhone Safari paints the strip under its toolbar with the body's color. */
export function paint(slug: string, after: string) {
  const [own, next] = [colors[slug], colors[after]];
  const root = document.documentElement;
  root.classList.add('px-page');
  // A button in the ground's own color would vanish, so there it takes the ground's ink.
  const same = own.mark === own.top;
  const names = {
    top: own.top, 'top-ink': own.topInk, 'top-mark': same ? own.topInk : own.mark, 'on-top-mark': same ? own.top : own.onMark,
    color: own.color ?? own.top, 'color-ink': own.colorInk ?? own.topInk,
    dark: own.dark, light: own.light, mark: own.mark, 'on-mark': own.onMark, next: next.top, 'next-ink': next.topInk,
  };
  Object.entries(names).forEach(([name, value]) => root.style.setProperty(`--px-${name}`, value));
}

/** One project, told in its own colors and its own order. */
export default function StoryPage({ project, story, next }: { project: Project; story: Story; next: Project }) {
  return (
    <>
      <Header home="/_directions/d" start="top" />
      <main id="main" tabIndex={-1}>
        <section className="px-top dark" data-ground="top" aria-labelledby="px-name">
          <div className="wrap">
            <p className="px-back"><a className="more-link" href="/_directions/d">Our work</a></p>
            <div className="px-open">
              <div className="px-say">
                <h1 id="px-name">{project.name}</h1>
                {story.big
                  ? <p className="px-big" data-long={story.big.length > 4 || undefined}><strong>{story.big}</strong> <span>{story.say}</span></p>
                  : <p className="px-line">{story.say}</p>}
              </div>
              <div className="px-star">{story.star}</div>
              <div className="px-act">
                <p className="note">{story.hint}</p>
                {project.link && <a className="btn" href={project.link.href}>{project.link.label}</a>}
              </div>
            </div>
          </div>
        </section>

        {story.parts.map((part, index) => <Section key={part.title} part={part} id={`px-part-${index}`} project={project} story={story} />)}

        <nav className="px-next dark" data-ground="next" aria-label="Next project">
          <a className="wrap" href={`/_directions/d-project?p=${next.slug}`}>
            <span className="px-next-say">
              <span>Next project</span>
              <b>{next.name}</b>
              <span className="px-next-line">{next.line}</span>
              <Arrow />
            </span>
            <span className="px-next-pic"><img src={img(colors[next.slug].tile ?? `tile/${next.slug}`)} width="780" height="1520" alt={altFor({ alt: next.tileAlt, demo: next.demo })} decoding="async" /></span>
          </a>
        </nav>
        <Contact title="Need something like this?" dark short />
      </main>
      <Footer dark short />
    </>
  );
}
