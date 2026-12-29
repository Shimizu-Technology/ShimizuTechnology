import { useEffect, useRef, useState, type ReactNode } from 'react';
import { img } from '../shared/images';
import { altFor, bySlug } from '../shared/projects';
import { page } from './links';

/** Reading order on a phone is four across; on a wide screen, six. The first one opens the page. */
const order = [
  'aire-services', 'cornerstone-payroll', 'marianas-open', 'hafa-recipes',
  'tracebuddy', 'hafagolf', 'code-school-of-guam', 'hafaloha-orders',
  'hafagpt', 'hafapass', 'hafa-code', 'giaa-golf-tournament',
].map(bySlug);

const moves = '(prefers-reduced-motion: no-preference) and (min-height: 600px)';
const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * The page opens close up on one real screen. Scrolling steps back until all twelve are in view.
 * The grid is laid out at its largest and only ever scaled down, so it stays sharp and nothing is laid out again.
 */
export default function Wall({ children }: { children: ReactNode }) {
  const [live, setLive] = useState(() => window.matchMedia(moves).matches);
  const [over, setOver] = useState<string | null>(null);
  const section = useRef<HTMLElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const say = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLUListElement>(null);
  const tell = useRef<HTMLDivElement>(null);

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
    let run = 1;

    const draw = () => {
      queued = 0;
      const raw = clamp(-box.getBoundingClientRect().top / run);
      // Slows into the finished wall.
      const p = clamp(raw / .86);
      const eased = p < .5 ? 2 * p * p * .9 + p * .1 : 1 - (2 * (1 - p) * (1 - p) * .9 + (1 - p) * .1);
      const scale = to.scale ** eased;
      const along = (1 - scale) / (1 - to.scale);
      list.style.transform = `translate3d(${from.x + (to.x - from.x) * along}px, ${from.y + (to.y - from.y) * along}px, 0) scale(${scale})`;
      const gone = clamp(raw / .2);
      words.style.opacity = String(1 - gone);
      words.style.transform = `translate3d(0, ${-60 * gone}px, 0)`;
      words.style.pointerEvents = gone > .6 ? 'none' : '';
      foot.style.opacity = String(clamp((raw - .78) / .14));
      list.style.willChange = raw > 0 && raw < 1 ? 'transform' : '';
    };
    const measure = () => {
      const [width, height] = [frame.clientWidth, frame.clientHeight];
      const wide = width >= 900;
      const top = wide ? 72 : 64;
      const edge = wide ? 40 : 16;
      const room = height - top - foot.offsetHeight - (wide ? 28 : 24);
      const scale = Math.min((width - edge * 2) / list.offsetWidth, room / list.offsetHeight);
      from = wide ? { x: Math.round(width * .52), y: top + 28 } : { x: 20, y: Math.round(words.offsetTop + words.offsetHeight + 30) };
      to = { scale, x: (width - list.offsetWidth * scale) / 2, y: top + (wide ? 12 : 8) + Math.max(0, (room - list.offsetHeight * scale) / 2) };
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

  // Someone moving by keyboard sees the whole wall as soon as they reach it, and the words when they go back.
  const jump = (to: 'start' | 'end') => (event: React.FocusEvent) => {
    if (!live || !event.target.matches(':focus-visible')) return;
    const box = section.current!;
    const top = box.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: to === 'start' ? top : top + box.offsetHeight - window.innerHeight, behavior: 'instant' });
  };
  const named = over ? bySlug(over) : null;

  return (
    <section className="wall" ref={section} data-live={live || undefined} aria-label="Twelve things we’ve built">
      <div className="wall-view" ref={view}>
        <div className="wall-say" ref={say} onFocus={jump('start')}><div className="wrap">{children}</div></div>
        <ul className="wall-grid" ref={grid} onFocus={jump('end')}>
          {order.map(({ slug, name, tileAlt, demo }, index) => (
            <li key={slug}>
              <a href={page(slug)} data-tile={slug} aria-label={`${name}. ${altFor({ alt: tileAlt, demo })}`}
                onPointerEnter={(event) => { if (event.pointerType === 'mouse') setOver(slug); }} onPointerLeave={() => setOver(null)}
                onFocus={() => setOver(slug)} onBlur={() => setOver(null)}>
                <img src={img(`tile/${slug}`)} width="780" height="1520" alt="" {...{ fetchpriority: index ? 'low' : 'high' }} />
              </a>
            </li>
          ))}
        </ul>
        <div className="wall-tell" ref={tell}>
          <p>{named ? <><b>{named.name}</b> <span>{named.line}</span></> : <><b>Twelve things we’ve built.</b> <span>Open any one.</span></>}</p>
          <p className="note">The people named on these screens are made up.</p>
        </div>
      </div>
    </section>
  );
}
