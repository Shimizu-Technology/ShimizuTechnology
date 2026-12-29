import type { CSSProperties } from 'react';
import Contact from './shared/Contact';
import Header, { Footer } from './shared/Header';
import { img } from './shared/images';
import sizes from './img/p/sizes.json';
import { after, pagePath, type Project } from './shared/projects';
import askFor from './ask';
import { colors } from './colors';
import { stories, type Part, type Screen, type Story } from './stories';
import './site.css';
import './project.css';

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
);

const size = (src: string) => (sizes as unknown as Record<string, [number, number]>)[src];

/**
 * Each picture has its own shape, cut where the screen itself has a break. The frame holds that space, so nothing moves
 * when the picture comes, or if it never does.
 */
function Frame({ screen, close }: { screen: Screen; /** Shows the phone's part at every width. */ close: boolean }) {
  const { src, alt, under } = screen;
  const small = `${src}-m`;
  const [phone, wide] = [size(small), size(close ? small : src)];
  return (
    <div className="px-frame" style={{ '--under': under, '--phone': phone.join('/'), '--wide': wide.join('/') } as CSSProperties} data-slim={phone[1] > phone[0] * 1.9 || undefined}>
      {/* Few and small, so every picture is fetched at once and is there before the reader is. */}
      <picture>
        {!close && <source media="(max-width: 699px)" srcSet={img(small)} width={phone[0]} height={phone[1]} />}
        <img src={img(close ? small : src)} width={wide[0]} height={wide[1]} alt={alt} decoding="async" />
      </picture>
    </div>
  );
}

function Section({ part, id, project, story }: { part: Part; id: string; project: Project; story: Story }) {
  if (part.kind === 'why') {
    const [label, name] = story.who ?? ['For', project.who];
    // A row that says how it stands today says more than the one word, so only one of them shows.
    const said = part.rows.some(([term]) => term === 'Now');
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
            {!said && <div><dt>Status</dt><dd>{project.status}</dd></div>}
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
  const { kind, ground, title, text, screens, flip } = part;
  return (
    <section className={`px-sec ${ground === 'light' ? 'px-light' : 'dark'}`} data-ground={ground === 'color' ? 'color' : undefined} aria-labelledby={id}>
      <div className="wrap px-scene" data-kind={kind} data-flip={flip}>
        <div className="px-words"><h2 id={id}>{title}</h2><p>{text}</p></div>
        <div className="px-screens">
          {screens.map((screen) => (
            <figure key={screen.src}>
              <Frame screen={screen} close={kind === 'close' || !size(screen.src)} />
              {screen.says && <figcaption>{screen.says}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/** The page's grounds, for <html>, since iPhone Safari paints the strip under its toolbar with the body's color. */
export function grounds(project: Project) {
  const [own, next] = [colors[project.slug], colors[after(project).slug]];
  // A button in the ground's own color would vanish, so there it takes the ground's ink.
  const same = own.mark === own.top;
  const names = {
    top: own.top, 'top-ink': own.topInk, 'top-mark': same ? own.topInk : own.mark, 'on-top-mark': same ? own.top : own.onMark,
    color: own.color ?? own.top, 'color-ink': own.colorInk ?? own.topInk,
    dark: own.dark, light: own.light, mark: own.mark, 'on-mark': own.onMark, next: next.top, 'next-ink': next.topInk,
  };
  return Object.entries(names).map(([name, value]) => `--px-${name}:${value}`).join(';');
}

/** One project, told in its own colors and its own order. */
export default function StoryPage({ project, workUrl = '/work/' }: { project: Project; /** Back to the list as they left it. */ workUrl?: string }) {
  const story = stories[project.slug];
  const next = after(project);
  const wish = `We’d like something like ${project.name}.`;
  return (
    <>
      <Header start="top" />
      <main id="main" tabIndex={-1}>
        <section className="px-top dark" data-ground="top" aria-labelledby="px-name">
          <div className="wrap">
            <nav className="px-back" aria-label="Breadcrumb"><a id="project-back" className="more-link" href={workUrl}>Our work</a></nav>
            <div className="px-open">
              <div className="px-say">
                <h1 id="px-name">{project.name}</h1>
                {story.big
                  ? <p className="px-big" data-long={story.big.length > 4 || undefined}><strong>{story.about && <small>{story.about} </small>}{story.big}</strong> <span>{story.say}</span></p>
                  : <p className="px-line">{story.say}</p>}
              </div>
              <div className="px-try">
                <p className="px-hint">{story.hint}</p>
                <div className="px-star">{story.star}</div>
                {story.note && <p className="note">{story.note}</p>}
              </div>
              <div className="px-act">
                {project.link && <a className="btn" href={project.link.href}>{project.link.label}</a>}
                <a className={project.link ? 'more-link' : 'btn'} href="#contact" onClick={(event) => askFor(event, wish)}>Ask about a similar project</a>
              </div>
            </div>
          </div>
        </section>

        {story.parts.map((part, index) => <Section key={part.title} part={part} id={`px-part-${index}`} project={project} story={story} />)}

        <nav className="px-next dark" data-ground="next" aria-label="Next project">
          <a className="wrap" href={pagePath(next.slug)}>
            <span className="px-next-say">
              <span>Next project</span>
              <b>{next.name}</b>
              <span className="px-next-line">{next.line}</span>
              <Arrow />
            </span>
            <span className="px-next-pic"><img src={img(colors[next.slug].tile ?? `tile/${next.slug}`)} width="780" height="1520" alt={next.tileAlt} decoding="async" /></span>
          </a>
        </nav>
        <Contact title="Need something like this?" short topic={project.topic} start={wish} prices="/services/#prices" />
      </main>
      <Footer short />
    </>
  );
}
