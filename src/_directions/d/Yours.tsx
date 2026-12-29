import { useRef, useState, type MouseEvent } from 'react';
import { goToForm } from '../shared/Header';

const kinds = [
  { id: 'site', name: 'Website', ask: 'a website', trace: 'M50 15V22Q50 30 58 30H122Q130 30 130 38V48' },
  { id: 'orders', name: 'Orders', ask: 'an ordering tool', trace: 'M150 15V48' },
  { id: 'hours', name: 'Staff hours', ask: 'a time clock', trace: 'M250 15V22Q250 30 242 30H178Q170 30 170 38V48' },
] as const;

const orders = [['Order 14', 'Pickup 11:30', 'Ready'], ['Order 15', 'Pickup 11:45', 'Making'], ['Order 16', 'Pickup 12:00', 'New'], ['Order 17', 'Pickup 12:15', 'New']];
const shifts = [['Kitchen', 'Since 6:00', '3 on'], ['Front counter', 'Since 7:30', '2 on'], ['Delivery', 'Since 8:00', '1 on'], ['Office', 'Since 8:00', '1 on']];
const Rows = ({ rows }: { rows: string[][] }) => <ul>{rows.map(([name, when, state]) => <li key={name}><p><b>{name}</b><span>{when}</span></p><i data-state={state}>{state}</i></li>)}</ul>;

/** The free-demo offer. The visitor's business goes on a phone screen, joined to it by the lines from our logo. */
export default function Yours() {
  const [name, setName] = useState('');
  const [on, setOn] = useState(0);
  const filled = useRef('');
  const business = name.trim() || 'Your business';

  // What they tried goes with them to the form, unless they already wrote something there.
  const ask = (event: MouseEvent) => {
    const box = document.querySelector<HTMLTextAreaElement>('#contact [name="message"]');
    if (box && (!box.value.trim() || box.value === filled.current)) {
      filled.current = `We’d like to talk about a demo of ${kinds[on].ask}${name.trim() && ` for ${name.trim()}`}.`;
      box.value = filled.current;
    }
    goToForm(event);
  };

  return (
    <section id="yours" className="yours" aria-labelledby="yours-title">
      <div className="wrap yours-in">
        <div className="yours-say">
          <h2 id="yours-title">You can try yours first, too.</h2>
          <p>When there’s a clear starting point, we build you a free working demo of the main part. Bigger or unclear projects start with paid planning, and you keep a written plan of what we’d build.</p>
        </div>
        <div className="yours-play">
          <label htmlFor="yours-name">Put your business on it</label>
          <input id="yours-name" value={name} maxLength={80} autoComplete="organization" placeholder="Your business name" onChange={(event) => setName(event.target.value)} />
          <div className="yours-kinds" role="group" aria-label="What to show">
            {kinds.map((kind, index) => <button key={kind.id} type="button" aria-pressed={on === index} onClick={() => setOn(index)}>{kind.name}</button>)}
          </div>
          <svg className="yours-lines" viewBox="0 0 300 48" aria-hidden="true" fill="none">
            {kinds.map(({ id, trace }, index) => (
              <g key={id} data-on={on === index || undefined}><path d={trace} /><path d={trace} pathLength="1" /><circle cx={50 + index * 100} cy="8" r="6" /></g>
            ))}
          </svg>
          <div className="yours-phone" role="img" aria-label={`Sample screen for ${business}: ${kinds[on].name.toLowerCase()}`}>
            <p className="yours-tag">Sample screen</p>
            <p className="yours-bar"><b>{business}</b><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 8.5h16M4 15.5h16" /></svg></p>
            <div className="yours-screen" key={on}>
              {on === 0 && <><p className="yours-big"><span>{business}</span></p><p className="yours-soft">Open today until 6:00</p><p className="yours-do"><b>Call us</b><b>Directions</b></p><ul className="yours-menu"><li><b>What we do</b></li><li><b>Prices</b></li><li><b>Where to find us</b></li></ul></>}
              {on === 1 && <><p className="yours-top">Today’s orders</p><Rows rows={orders} /></>}
              {on === 2 && <><p className="yours-top">On the clock now</p><Rows rows={shifts} /></>}
            </div>
          </div>
        </div>
        <p className="yours-ask"><a className="btn" href="#contact" onClick={ask}>Ask our team for a demo</a></p>
      </div>
    </section>
  );
}
