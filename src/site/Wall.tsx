import { useEffect, useRef, useState, type ReactNode } from 'react';
import centerOnFocus from './shared/center';
import { img } from './shared/images';
import { altFor, bySlug, pagePath } from './shared/projects';

interface Screen { slug: string; kind: string; /** Shown on phones, where none of the projects to try further down is repeated. */ phone?: boolean }
const screens: Screen[] = [
  { slug: 'aire-services', kind: 'Website', phone: true },
  { slug: 'cornerstone-payroll', kind: 'Payroll', phone: true },
  { slug: 'hafapass', kind: 'Event tickets' },
  { slug: 'marianas-open', kind: 'Tournament site' },
  { slug: 'code-school-of-guam', kind: 'School', phone: true },
  { slug: 'hafa-recipes', kind: 'iPhone app', phone: true },
  { slug: 'tracebuddy', kind: 'Drawing app', phone: true },
  { slug: 'hafagolf', kind: 'Golf events' },
  { slug: 'hafagpt', kind: 'Language app' },
  { slug: 'hafa-code', kind: 'Coding app' },
];

/**
 * Real phone screens, each with its name. On a phone they're a row to swipe; on a wide screen, two rows of five.
 * Nothing here follows the scroll. They move into place once.
 * Names, kinds, pictures and captions each share one grid row, so every picture starts and ends level whatever the words are.
 */
export default function Wall({ children, title }: { children: ReactNode; title: string }) {
  const row = useRef<HTMLUListElement>(null);
  // On a phone the tiles past the first three load at the first touch, scroll or key, or once one is in view.
  // Without the script, the browser fetches them by itself.
  const [all, setAll] = useState(false);
  useEffect(() => {
    if (all) return;
    const show = () => setAll(true);
    const signs = ['pointerdown', 'scroll', 'wheel', 'keydown'];
    signs.forEach((sign) => window.addEventListener(sign, show, { passive: true, capture: true }));
    const seen = new IntersectionObserver((tiles) => { if (tiles.some((tile) => tile.isIntersecting)) show(); });
    row.current?.querySelectorAll('[data-later]').forEach((tile) => seen.observe(tile));
    return () => { signs.forEach((sign) => window.removeEventListener(sign, show, { capture: true })); seen.disconnect(); };
  }, [all]);
  return (
    <section id="work" className="wall dark" aria-labelledby={title}>
      <div className="wrap wall-say">{children}<p className="wall-try"><a className="more-link" href="#try">Try five projects&nbsp;↓</a></p></div>
      <ul id="projects" ref={row} className="wall-grid" onFocus={centerOnFocus}>
        {screens.map(({ slug, kind, phone }, index) => {
          const { name, line, tileAlt, demo } = bySlug(slug);
          const later = phone && index > 4;
          return (
            <li key={slug} data-phone={phone} data-later={later || undefined}>
              {/* The alt text of the recipes is for another of its screens. */}
              <a href={pagePath(slug)} data-tile={slug} aria-label={`${name}, ${kind.toLowerCase()}. ${slug === 'hafa-recipes' ? '' : altFor({ alt: tileAlt, demo })}`.trim()}>
                <b className="wall-name" aria-hidden="true">{name}</b>
                <span className="wall-kind" aria-hidden="true">{kind}</span>
                {/* The ones a phone doesn't show are only named to a wide screen, so a phone never fetches them. */}
                <picture>
                  {!phone && <source media="(min-width: 900px)" srcSet={img(`tile/${slug}-wall`)} />}
                  <img src={phone ? img(`tile/${slug}-wall`) : undefined} width="780" height="1400" alt="" loading={index < 2 || all ? 'eager' : 'lazy'} />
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
