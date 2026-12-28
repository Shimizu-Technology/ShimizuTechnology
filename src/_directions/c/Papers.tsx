import { PenLoop } from './Bits';

/** Drawn paper. None of it belonged to a client. */
export function TimeCard() {
  const rows = [['Mon', '8:15', '2:45'], ['Tue', '8:15', '3:15'], ['Wed', '8:12', '3:45'], ['Thu', '8:15', ''], ['Fri', '', '']];
  return (
    <div className="paper card" aria-hidden="true">
      <p className="form-title">Time card</p>
      <div className="card-head"><span>Day</span><span>In</span><span>Out</span></div>
      {rows.map(([day, a, b], index) => (
        <div className="card-row" key={day}><span>{day}</span><b style={{ rotate: `${index % 2 ? 2 : -3}deg` }}>{a}</b>
          {day === 'Thu' ? <em>ask her<PenLoop /></em> : <b style={{ rotate: `${index % 2 ? -4 : 1}deg` }}>{b}</b>}</div>
      ))}
    </div>
  );
}

export function OrderPad() {
  return (
    <div className="paper pad" aria-hidden="true">
      <p className="form-title">Order <span>No. 671</span></p>
      {['3 spam musubi', '1 fiesta plate', '2 musubi', 'name??', ''].map((line, index) => <p className="hand" key={index}>{line}</p>)}
    </div>
  );
}

export function Flyer({ src }: { src: string }) {
  return (
    <div className="paper flyer">
      <img src={src} width="528" height="470" alt="Copa de Marianas poster: jiu-jitsu competitors inside the outline of Guam" loading="lazy" />
      <div className="tabs" aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <span key={i} data-gone={i === 1 || undefined}>marianasopen.com</span>)}</div>
    </div>
  );
}
