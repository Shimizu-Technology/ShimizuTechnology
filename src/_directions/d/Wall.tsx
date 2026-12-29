import { useEffect, useRef, useState, type ReactNode } from 'react';
import { img } from '../shared/images';
import { altFor, bySlug } from '../shared/projects';

/** Three across on a phone, four on a tablet, six on a computer. The first two open the wall. */
const order = [
  'aire-services', 'cornerstone-payroll', 'hafa-recipes', 'marianas-open',
  'hafagolf', 'code-school-of-guam', 'tracebuddy', 'hafapass',
  'hafaloha-orders', 'hafagpt', 'hafa-code', 'giaa-golf-tournament',
].map(bySlug);

const moves = '(prefers-reduced-motion: no-preference) and (min-height: 600px)';
const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Real phone screens, close up. They drift in with the page, then step back until all twelve are there.
 * The grid is laid out at its largest and only ever scaled down, so it stays sharp and nothing is laid out again.
 * On a phone the finished wall is taller than the screen, so the last part of the scroll walks down it.
 */
export default function Wall({ page, children }: { page: (slug: string) => string; children: ReactNode }) {
  const [live, setLive] = useState(() => window.matchMedia(moves).matches);
  const [over, setOver] = useState<string | null>(null);
  const section = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const say = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLUListElement>(null);
  const tell = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const query = window.matchMedia(moves);
    const change = () => setLive(query.matches);
    query.addEventListener('change', change);
    return () => query.removeEventListener('change', change);
  }, []);

  useEffect(() => {
    if (!live) return;
    const [box, frame, words, list, foot] = [section.current!, view.current!, say.current!, grid.current!, tell.current!];
    let queued = 0;
    let from = { x: 0, y: 0 };
    let to = { x: 0, y: 0, scale: 1 };
    let [height, run, walk, drift] = [1, 1, 0, 0];

    const draw = () => {
      queued = 0;
      const top = box.getBoundingClientRect().top;
      const gone = Math.max(0, -top);
      const zoom = run - walk;
      const p = clamp(gone / (zoom * .94));
      // Leaves gently and slows into the finished wall.
      const eased = p < .5 ? 1.8 * p * p + p * .1 : 1 - (1.8 * (1 - p) * (1 - p) + (1 - p) * .1);
      const scale = to.scale ** eased;
      const along = (1 - scale) / (1 - to.scale);
      const x = from.x + (to.x - from.x) * along + drift * clamp(top / height);
      const y = from.y + (to.y - from.y) * along - Math.min(walk, Math.max(0, gone - zoom));
      list.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      const leave = clamp(gone / (zoom * .24));
      words.style.opacity = String(1 - leave);
      words.style.transform = `translate3d(0, ${-60 * leave}px, 0)`;
      words.style.pointerEvents = leave > .6 ? 'none' : '';
      foot.style.opacity = String(clamp((p - .84) / .16));
      list.style.willChange = top < height && gone < run ? 'transform' : '';
    };
    const measure = () => {
      const width = frame.clientWidth;
      height = frame.clientHeight;
      const wide = width >= 900;
      const top = wide ? 72 : 64;
      const edge = wide ? 40 : 16;
      const fit = (width - edge * 2) / list.offsetWidth;
      // Names keep one readable size however small the wall is drawn.
      if (!wide) list.style.setProperty('--name', `${(15.5 / fit).toFixed(1)}px`);
      const room = height - top - (wide ? foot.offsetHeight + 28 : 16);
      const scale = wide ? Math.min(fit, room / list.offsetHeight) : fit;
      const tall = list.offsetHeight * scale;
      walk = Math.max(0, tall - room);
      from = wide ? { x: Math.round(width * .52), y: top + 28 } : { x: 20, y: Math.round(words.offsetTop + words.offsetHeight + 26) };
      to = { scale, x: (width - list.offsetWidth * scale) / 2, y: top + (wide ? 12 : 8) + Math.max(0, (room - tall) / 2) };
      drift = wide ? 220 : 110;
      run = box.offsetHeight - height;
      draw();
    };
    const queue = () => { queued ||= requestAnimationFrame(draw); };

    measure();
    const sizes = new ResizeObserver(measure);
    [frame, words, list].forEach((element) => sizes.observe(element));
    window.addEventListener('scroll', queue, { passive: true });
    return () => {
      sizes.disconnect();
      window.removeEventListener('scroll', queue);
      cancelAnimationFrame(queued);
      [words, list, foot].forEach((element) => element.removeAttribute('style'));
    };
  }, [live]);

  // Someone moving by keyboard sees the finished wall as soon as they reach it.
  const onFocus = (event: React.FocusEvent<HTMLElement>) => {
    if (!live || !event.target.matches(':focus-visible')) return;
    const box = section.current!;
    const top = box.getBoundingClientRect().top + window.scrollY;
    const run = box.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + run, behavior: 'instant' });
    requestAnimationFrame(() => {
      const above = 90 - event.target.getBoundingClientRect().top;
      if (above > 0) window.scrollBy({ top: -above, behavior: 'instant' });
    });
  };
  const named = over ? bySlug(over) : null;

  return (
    <section id="work" className="dark" aria-labelledby="work-title">
      <div className="wall" ref={section} data-live={live || undefined}>
        <div className="wall-view" ref={view}>
          <div className="wall-say" ref={say}><div className="wrap">{children}</div></div>
          <ul className="wall-grid" ref={grid} onFocus={onFocus}>
            {order.map(({ slug, name, tileAlt, demo }) => (
              <li key={slug}>
                <a href={page(slug)} data-tile={slug} aria-label={`${name}. ${altFor({ alt: tileAlt, demo })}`}
                  onPointerEnter={(event) => { if (event.pointerType === 'mouse') setOver(slug); }} onPointerLeave={() => setOver(null)}
                  onFocus={() => setOver(slug)} onBlur={() => setOver(null)}>
                  <img src={img(`tile/${slug}`)} width="780" height="1520" alt="" loading="lazy" />
                  <b aria-hidden="true">{name}</b>
                </a>
              </li>
            ))}
          </ul>
          <p className="wall-tell" ref={tell}>{named ? <><b>{named.name}</b> <span>{named.line}</span></> : <><b>Twelve of our projects.</b> <span>Open any one.</span></>}</p>
        </div>
      </div>
      <div className="wrap wall-end">
        <p className="note">The people named on these screens are made up.</p>
        <a className="more-link" href="/work/">All 17 projects</a>
      </div>
    </section>
  );
}
