import { useState } from 'react';
import { Key } from '../Key';

const clock = (hour: number) => `${hour}:00 PM`;

/** What "your staff can update it" means: change today's hours on one side, and customers see it on the other. */
export default function StoreHours() {
  const [closes, setCloses] = useState(6);
  const [closed, setClosed] = useState(false);
  return (
    <div className="hours">
      <div className="hours-staff">
        <p className="hours-label">Your staff changes this</p>
        <div className="stepper" role="group" aria-label="Closing time today">
          <Key aria-label="Close an hour earlier" aria-disabled={closed || closes === 1} onClick={() => { if (!closed) setCloses(Math.max(1, closes - 1)); }}>−</Key>
          <p><strong>{clock(closes)}</strong></p>
          <Key aria-label="Close an hour later" aria-disabled={closed || closes === 11} onClick={() => { if (!closed) setCloses(Math.min(11, closes + 1)); }}>+</Key>
        </div>
        <Key aria-pressed={closed} onClick={() => setClosed(!closed)}>Closed for the holiday</Key>
      </div>
      <div className="hours-public" data-closed={closed || undefined}>
        <p className="hours-label">Customers see this</p>
        <p className="hours-sign" role="status"><strong>{closed ? 'Closed' : 'Open'}</strong> <span>{closed ? 'today for the holiday' : `today until ${clock(closes)}`}</span></p>
      </div>
      <p className="demo-foot"><span>A made-up store.</span>
        <button type="button" className="lk" disabled={closes === 6 && !closed} onClick={() => { setCloses(6); setClosed(false); }}>Start over</button></p>
    </div>
  );
}
