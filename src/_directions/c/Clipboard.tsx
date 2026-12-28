import { useState } from 'react';
import { DEMO, golfers } from '../shared/facts';
import { PenLoop, PenTick } from './Bits';

// React 18 has no typed `inert`; an empty string sets the attribute.
const inert = (off: boolean) => (off ? { inert: '' } : {}) as Record<string, string>;

/** Tick names on paper, flip the page, and the same list is running as software. */
export default function Clipboard() {
  const [here, setHere] = useState<string[]>(['abara']);
  const [flipped, setFlipped] = useState(false);
  const toggle = (id: string) => setHere(here.includes(id) ? here.filter((other) => other !== id) : [...here, id]);

  return (
    <div className="cb" data-flipped={flipped || undefined}>
      <div className="cb-board">
        <svg className="cb-clip" viewBox="0 0 200 74" aria-hidden="true">
          <path d="M66 40V22a34 22 0 0 1 68 0v18" fill="none" stroke="#8d949c" strokeWidth="11" />
          <path d="M14 74V52a14 14 0 0 1 14-14H172a14 14 0 0 1 14 14V74Z" fill="#c3c9cf" />
          <path d="M14 66H186V74H14Z" fill="#8d949c" /><circle cx="100" cy="20" r="6" fill="#8d949c" />
        </svg>
        <div className="cb-screen" {...inert(!flipped)}>
          <p className="cs-top">Check-in <span>{here.length} of {golfers.length}</span></p>
          <div className="cs-bar" aria-hidden="true"><i style={{ transform: `scaleX(${here.length / golfers.length})` }} /></div>
          <ul>
            {golfers.map(({ id, name, spot, signed }) => (
              <li key={id}>
                <p><b>{name}</b><span>{spot}</span>{!signed && <em>Needs a waiver</em>}</p>
                <button type="button" aria-pressed={here.includes(id)} aria-label={`Check in ${name}`} onClick={() => toggle(id)}>{here.includes(id) ? 'In' : 'Check in'}</button>
              </li>
            ))}
          </ul>
          <p className="cs-note">{DEMO} From HafaGolf, our tournament software.</p>
        </div>
        <div className="cb-paper" {...inert(flipped)}>
          <p className="form-title">Golf sign-in sheet</p>
          <p className="form-line">Tick your name when you arrive</p>
          <ul>
            {golfers.map(({ id, name, signed }) => (
              <li key={id}>
                <button type="button" aria-pressed={here.includes(id)} onClick={() => toggle(id)}>
                  <i aria-hidden="true">{here.includes(id) && <PenTick />}</i><span>{name}</span>
                  {!signed && <small>waiver?<PenLoop /></small>}
                </button>
              </li>
            ))}
            <li aria-hidden="true" className="cb-blank"><i /></li>
          </ul>
        </div>
      </div>
      <div className="cb-keys"><button type="button" className="btn cb-flip" onClick={() => setFlipped(!flipped)}>{flipped ? 'Back to paper' : 'Tick a name, then flip the page'}</button>
        {flipped && <button type="button" className="btn cb-reset" onClick={() => { setHere(['abara']); setFlipped(false); }}>Start over</button>}</div>
      <p className="sr" role="status">{flipped ? 'The same list, now running as software.' : ''}</p>
    </div>
  );
}
