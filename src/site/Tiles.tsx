import type { CSSProperties } from 'react';
import { colors } from './colors';
import { DEMO } from './shared/facts';
import { img } from './shared/images';
import { bySlug, pagePath } from './shared/projects';

interface Tile {
  slug: string;
  kind: string;
  /** The phone screen. */
  pic?: string;
  /** Its desktop screen, on a tile that's two wide. */
  wide?: string;
  /** Which part of the wide one shows. */
  from?: string;
  /** Its picture has made-up people in it. */
  demo?: boolean;
}

/** Every project's screen on its own color. The order keeps like colors apart, two to a row and three to a row. */
const tiles: Tile[] = [
  { slug: 'aire-services', kind: 'Website and time clock', wide: 'p/aire-site' },
  { slug: 'marianas-open', kind: 'Tournament site', pic: 'tile/marianas-open' },
  { slug: 'hafaloha-orders', kind: 'Event orders, 2025', pic: 'p/hafaloha-tile' },
  { slug: 'cornerstone-payroll', kind: 'Guam payroll', pic: 'tile/cornerstone-payroll-wall' },
  { slug: 'hafapass', kind: 'Tickets and check-in' },
  { slug: 'giaa-golf-tournament', kind: 'Golf event, 2026', pic: 'p/giaa-tile', demo: true },
  { slug: 'hafagolf', kind: 'Golf tournaments', wide: 'golf-wide', from: '0 0' },
  { slug: 'hafagpt', kind: 'Chamorro learning' },
  { slug: 'hafa-recipes', kind: 'iPhone app' },
  { slug: 'tracebuddy', kind: 'Drawing app' },
  { slug: 'hafa-code', kind: 'Coding in a browser' },
  { slug: 'code-school-of-guam', kind: 'School and lessons', wide: 'p/csg-home' },
];

/** Projects as colored tiles. The ones with a desktop screen go wide where that fills a row, three to a row or two. */
export default function Tiles({ slugs, eager = 0 }: { slugs?: string[]; /** How many are in the first view. */ eager?: number }) {
  const shown = slugs ? tiles.filter(({ slug }) => slugs.includes(slug)) : tiles;
  const able = shown.filter(({ wide }) => wide).map(({ slug }) => slug);
  const spare = shown.length % 3 ? 3 - (shown.length % 3) : slugs ? 0 : 3;
  const twoWide = able.slice(able.length - spare);
  const rowWide = shown.length % 2 ? able[able.length - 1] : undefined;
  return (
    <ul className="tiles">
      {shown.map(({ slug, kind, pic = `tile/${slug}`, wide, from, demo }, index) => {
        const { name, line } = bySlug(slug);
        const { top, topInk } = colors[slug];
        const big = wide && twoWide.includes(slug);
        const row = wide && slug === rowWide;
        return (
          <li key={slug} id={slug} data-wide={big ? true : undefined} data-row={row ? true : undefined} style={{ '--tile': top, '--tile-ink': topInk, '--from': from } as CSSProperties}>
            <a href={pagePath(slug)} data-tile={slug} aria-label={`${name}, ${kind}. ${line}${demo ? ` ${DEMO}` : ''}`}>
              <b aria-hidden="true">{name}</b>
              <span aria-hidden="true">{kind}</span>
              <picture>
                {big && <source media="(min-width: 900px)" srcSet={img(wide)} />}
                {row && <source media="(max-width: 899px)" srcSet={img(wide)} />}
                <img src={img(pic)} width="780" height="1400" alt="" loading={index < eager ? 'eager' : 'lazy'} />
                {demo && <small aria-hidden="true">{DEMO}</small>}
              </picture>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
