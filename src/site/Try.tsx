import { useState, type ReactNode } from 'react';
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
  /** Another project the result belongs to. */
  also?: [href: string, label: string];
}

/**
 * One panel, and a button for each project in it. What shows depends only on what was pressed, never on scrolling.
 * All five buttons are always in view: a row that glides sideways loses taps in Safari.
 */
export default function Try({ stops, children }: { stops: Stop[]; children: ReactNode }) {
  const [on, setOn] = useState(stops[0].id);
  // Its pictures are fetched the first time it's asked for.
  const [seen, setSeen] = useState([stops[0].id]);
  const pick = (id: string) => {
    setOn(id);
    setSeen((ids) => (ids.includes(id) ? ids : [...ids, id]));
  };

  return (
    <section id="try" className="try" aria-labelledby="try-title">
      <div className="wrap">
        <div className="try-say">{children}</div>
        <div className="try-tabs" role="group" aria-label="Projects to try">
          {stops.map(({ id, name }) => <button key={id} type="button" aria-pressed={on === id} onClick={() => pick(id)}>{name}</button>)}
        </div>
        <div className="try-in">
          {/* All five lie in one grid cell, so the panel is as tall as the tallest and switching moves nothing. */}
          {stops.map(({ id, name, size, text, hint, link, result, note, also }) => (
            <article key={id} className="try-one" data-size={size} data-show={id} data-off={on !== id || undefined} aria-label={name}>
              <div className="try-words"><h3>{name}</h3><p>{text}</p><p className="try-hint">{hint}</p></div>
              <div className="try-show">
                <div className="try-demo">{piece(id, seen.includes(id), on === id)}</div>
                {note && <p className="note">{note}</p>}
              </div>
              <div className="try-more">
                {result && <p className="result"><b>{result[0]}</b> <span>{result[1]}</span></p>}
                <p className="row">
                  <a className="more-link" href={link}>See the project<span className="sr"> for {name}</span></a>
                  {also && <a className="more-link" href={also[0]}>{also[1]}</a>}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
