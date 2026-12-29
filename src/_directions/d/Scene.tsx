import { useEffect, useRef, useState, type ReactNode } from 'react';
import { DEMO } from '../shared/facts';
import { piece } from './pieces';

export interface Stop {
  id: string;
  name: string;
  /** How wide the frame is for this one, on a large screen. */
  size: 'wide' | 'phone';
  title: string;
  text: ReactNode;
  hint: string;
  link: string;
}

/** Tall enough to hold the frame and a few lines under it. Shorter screens get each piece beside its own words. */
const tallEnough = '(min-height: 640px)';

/** One frame that stays put while the page scrolls, and holds one real product after another. */
export default function Scene({ stops, children }: { stops: Stop[]; children: ReactNode }) {
  const [at, setAt] = useState(-1);
  const [tall, setTall] = useState(() => window.matchMedia(tallEnough).matches);
  const steps = useRef<HTMLDivElement>(null);
  const shown = Math.max(0, at);

  useEffect(() => {
    const query = window.matchMedia(tallEnough);
    const change = () => setTall(query.matches);
    query.addEventListener('change', change);
    return () => query.removeEventListener('change', change);
  }, []);

  // A step takes the frame when its top crosses this line.
  useEffect(() => {
    if (!tall) return;
    let watcher: IntersectionObserver;
    const watch = () => {
      watcher?.disconnect();
      const line = window.innerWidth < 900 ? 80 : 58;
      const above = new Map<Element, boolean>();
      watcher = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => above.set(target, isIntersecting));
        setAt([...above.values()].filter(Boolean).length - 1);
      }, { rootMargin: `1000000px 0px -${100 - line}% 0px` });
      [...steps.current!.children].forEach((step) => watcher.observe(step));
    };
    watch();
    window.addEventListener('resize', watch);
    return () => { watcher.disconnect(); window.removeEventListener('resize', watch); };
  }, [tall]);

  return (
    <section className="scene" data-tall={tall || undefined} aria-label="Things we’ve built, to try">
      <div className="wrap scene-in">
        <div className="scene-hero">{children}</div>
        {tall && (
          <div className="stage">
            <div className="stage-in" data-size={stops[shown].size}>
              <div className="frame">
                <div className="frame-shade" />
                <div className="frame-shade frame-shade-phone" />
                <div className="frame-a"><div className="frame-b"><div className="frame-c">
                  {stops.map(({ id, name, size }, index) => (
                    <div key={id} className="piece" data-size={size} role="group" aria-label={`${name}, to try`} data-place={index < shown ? 'past' : index > shown ? 'next' : undefined}
                      ref={(element) => { element?.toggleAttribute('inert', index !== shown); }}>
                      <div className="piece-in">{piece(id, at >= 0)}</div>
                    </div>
                  ))}
                </div></div></div>
              </div>
              <nav className="stops" aria-label="Projects in the frame">
                {stops.map(({ id, name }, index) => <a key={id} href={`#${id}`} aria-current={index === shown || undefined}><span>{name}</span></a>)}
              </nav>
            </div>
          </div>
        )}
        <div className="steps" ref={steps}>
          {stops.map(({ id, name, size, title, text, hint, link }) => (
            <article className="step" id={id} key={id}>
              {!tall && <div className="frame-alone" data-size={size}>{piece(id, false)}</div>}
              <div className="step-in">
                <p className="step-name">{name}</p>
                <h2>{title}</h2>
                <p className="step-text">{text}</p>
                <p className="step-hint">{hint}</p>
                <p className="row step-more"><a className="more-link" href={link}>See the project<span className="sr"> for {name}</span></a>{id !== 'marianas-open' && <span className="note">{DEMO}</span>}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
