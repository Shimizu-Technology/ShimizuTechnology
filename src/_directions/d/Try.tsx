import { useRef, useState, type ReactNode } from 'react';
import { piece } from './pieces';

export interface Stop {
  id: string;
  name: string;
  /** How wide the demo is on a large screen. */
  size: 'wide' | 'phone';
  text: ReactNode;
  hint: string;
  /** A real result, kept apart from the demo and its made-up names. */
  result?: [figure: string, what: string];
  /** What in the demo isn't current or real. */
  note?: string;
  link: string;
}

/** One panel, and a button for each project in it. What shows depends only on what was pressed, never on scrolling. */
export default function Try({ stops, children, after }: { stops: Stop[]; children: ReactNode; after: ReactNode }) {
  const [on, setOn] = useState(stops[0].id);
  // A demo is built the first time it's asked for, then keeps its state.
  const [seen, setSeen] = useState([stops[0].id]);
  const row = useRef<HTMLDivElement>(null);
  const pick = (id: string, button: HTMLElement) => {
    setOn(id);
    setSeen((ids) => (ids.includes(id) ? ids : [...ids, id]));
    const middle = button.offsetLeft - (row.current!.clientWidth - button.offsetWidth) / 2;
    row.current!.scrollTo({ left: middle, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };

  return (
    <section id="try" className="try" aria-labelledby="try-title">
      <div className="wrap">
        <div className="try-say">{children}</div>
        <div className="try-tabs" role="group" aria-label="Projects to try" ref={row}>
          {stops.map(({ id, name }) => <button key={id} type="button" aria-pressed={on === id} onClick={(event) => pick(id, event.currentTarget)}>{name}</button>)}
        </div>
        <div className="try-in">
          {stops.filter(({ id }) => seen.includes(id)).map(({ id, name, size, text, hint, link, result, note }) => (
            <article key={id} className="try-one" data-size={size} data-show={id} hidden={on !== id} aria-label={name}>
              <div className="try-words"><h3>{name}</h3><p>{text}</p><p className="try-hint">{hint}</p></div>
              <div className="try-show">
                <div className="try-demo">{piece(id)}</div>
                {note && <p className="note">{note}</p>}
              </div>
              <div className="try-more">
                {result && <p className="result"><b>{result[0]}</b> <span>{result[1]}</span></p>}
                <a className="more-link" href={link}>See the project<span className="sr"> for {name}</span></a>
              </div>
            </article>
          ))}
        </div>
        {after}
      </div>
    </section>
  );
}
