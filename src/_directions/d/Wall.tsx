import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { img } from '../shared/images';
import { altFor, bySlug } from '../shared/projects';

interface Screen { slug: string; kind: string; /** Shown on phones, where none of the projects to try further down is repeated. */ phone?: boolean; /** Another screen of the same app that says more. */ picture?: string }
const screens: Screen[] = [
  { slug: 'aire-services', kind: 'Website', phone: true },
  { slug: 'cornerstone-payroll', kind: 'Payroll', phone: true },
  { slug: 'hafapass', kind: 'Event tickets' },
  { slug: 'marianas-open', kind: 'Tournament site' },
  { slug: 'code-school-of-guam', kind: 'School site', phone: true },
  { slug: 'hafa-recipes', kind: 'iPhone app', phone: true, picture: 'recipes-wall' },
  { slug: 'tracebuddy', kind: 'Drawing app', phone: true },
  { slug: 'hafagolf', kind: 'Golf events' },
  { slug: 'hafagpt', kind: 'Language app' },
  { slug: 'hafa-code', kind: 'Coding app' },
];

/**
 * Real phone screens, each with its name. On a phone they're a row to swipe; on a wide screen, two rows of five.
 * Nothing here follows the scroll. As the first screen (`hero`) they move into place once.
 */
export default function Wall({ page, children, hero = false, title }: { page: (slug: string) => string; children: ReactNode; hero?: boolean; title: string }) {
  const [wait, setWait] = useState(false);
  const grid = useRef<HTMLUListElement>(null);

  // The move starts once the first pictures can be drawn, or after a second without them.
  useLayoutEffect(() => {
    const [visit] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    if (!hero || window.scrollY > 40 || visit?.type === 'back_forward' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setWait(true);
    const go = () => setWait(false);
    const late = window.setTimeout(go, 1000);
    Promise.all([...grid.current!.querySelectorAll('img')].slice(0, 2).map((image) => image.decode())).then(go, go);
    return () => window.clearTimeout(late);
  }, [hero]);

  return (
    <section id="work" className="wall dark" data-hero={hero || undefined} data-wait={wait || undefined} aria-labelledby={title}>
      <div className="wrap wall-say">{children}</div>
      <ul className="wall-grid" ref={grid}>
        {screens.map(({ slug, kind, phone, picture }, index) => {
          const { name, line, tileAlt, demo } = bySlug(slug);
          return (
            <li key={slug} data-phone={phone}>
              <a href={page(slug)} data-tile={slug} aria-label={`${name}, ${kind.toLowerCase()}. ${picture ? '' : altFor({ alt: tileAlt, demo })}`.trim()}>
                <span className="wall-name" aria-hidden="true"><b>{name}</b> <i>{kind}</i></span>
                {/* The ones a phone doesn't show are only named to a wide screen, so a phone never fetches them. */}
                <picture>
                  {!phone && <source media="(min-width: 900px)" srcSet={img(`tile/${slug}`)} />}
                  <img src={phone ? img(`tile/${picture ?? slug}`) : undefined} width="780" height="1400" alt="" loading={hero && index < 2 ? 'eager' : 'lazy'} />
                </picture>
                <span className="wall-line" aria-hidden="true">{line}</span>
              </a>
            </li>
          );
        })}
        <li className="wall-all" data-phone><a href="/work/">See all work</a></li>
      </ul>
      <p className="wrap wall-end"><a className="more-link" href="/work/">See all work</a></p>
    </section>
  );
}
