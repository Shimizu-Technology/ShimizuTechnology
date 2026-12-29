import type { CSSProperties } from 'react';
import Contact from '../shared/Contact';
import Header, { Footer } from '../shared/Header';
import { img } from '../shared/images';
import { altFor, type Project } from '../shared/projects';
import { colors, type Scene, type Story } from './stories';
import './project.css';

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
);

function SceneSection({ scene, id }: { scene: Scene; id: string }) {
  const { title, text, ground, size, src, width, height, alt, under } = scene;
  // Few and small, so every picture is fetched at once and is there before the reader is.
  const image = <img src={img(src)} width={width} height={height} alt={alt} decoding="async" />;
  return (
    <section className={`px-sec ${ground === 'dark' ? 'dark' : 'px-light'}`} aria-labelledby={id}>
      <div className="wrap px-scene" data-size={size}>
        <div className="px-words"><h2 id={id}>{title}</h2><p>{text}</p></div>
        <div className="px-frame" data-size={size} style={{ '--under': under } as CSSProperties}>
          {size === 'phone' ? image : <picture><source media="(max-width: 699px)" srcSet={img(`${src}-m`)} width="1200" height="1281" />{image}</picture>}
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
  const names = {
    top: own.top, 'top-ink': own.topInk, dark: own.dark, light: own.light, mark: own.mark, 'on-mark': own.onMark,
    next: next.top, 'next-ink': next.topInk,
  };
  Object.entries(names).forEach(([name, value]) => root.style.setProperty(`--px-${name}`, value));
}

/** One project, told in its own colors. The opening is its ground, then dark and light take turns. */
export default function StoryPage({ project, story, next }: { project: Project; story: Story; next: Project }) {
  return (
    <>
      <Header home="/_directions/d" />
      <main id="main" tabIndex={-1}>
        <section className="px-top dark" data-ground="top" aria-labelledby="px-name">
          <div className="wrap">
            <p className="px-back"><a className="more-link" href="/_directions/d">Our work</a></p>
            <div className="px-open">
              <div className="px-say">
                <h1 id="px-name">{project.name}</h1>
                {story.big
                  ? <p className="px-big"><strong>{story.big}</strong> <span>{story.say}</span></p>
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

        <section className="px-sec px-light" aria-labelledby="px-why">
          <div className="wrap">
            <div className="px-why">
              <h2 id="px-why">{story.title}</h2>
              <dl>{story.rows.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
            </div>
            <dl className="px-facts" aria-label="Project facts">
              {project.who !== project.name && <div><dt>For</dt><dd>{project.who}</dd></div>}
              <div><dt>What it is</dt><dd>{project.kind}</dd></div>
              <div><dt>Status</dt><dd>{project.status}</dd></div>
            </dl>
          </div>
        </section>

        {story.scenes.map((scene, index) => <SceneSection key={scene.src} scene={scene} id={`px-scene-${index}`} />)}
        {story.list && (
          <section className="px-sec px-light" aria-labelledby="px-list">
            <div className="wrap px-list">
              <h2 id="px-list">{story.list.title}</h2>
              <div>
                <ul>{story.list.items.map(([name, text]) => <li key={name}><b>{name}</b><span>{text}</span></li>)}</ul>
                {story.list.quote && (
                  <figure><blockquote>“{story.list.quote[0]}”</blockquote><figcaption>{story.list.quote[1]}</figcaption></figure>
                )}
              </div>
            </div>
          </section>
        )}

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
