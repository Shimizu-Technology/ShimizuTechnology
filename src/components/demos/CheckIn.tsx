import { useState } from 'react';
import { DEMO_DATA_LABEL } from '../../data/projectPages';
import { Key } from '../Key';

/** The fictional golfers in the check-in preview on golf.shimizu-technology.com. */
const golfers = [
  { id: 'abara', name: 'Fenwick Abara', spot: 'Team 4, hole 7', signed: true, here: true },
  { id: 'halvorsen', name: 'Greer Halvorsen', spot: 'Team 9, hole 12', signed: true },
  { id: 'lindqvist', name: 'Avery Lindqvist', spot: 'Team 4, hole 7' },
  { id: 'tarrant', name: 'Milo Tarrant', spot: 'Team 15, hole 2' },
];

const signedAtStart = golfers.filter(({ signed }) => signed).map(({ id }) => id);
const hereAtStart = golfers.filter(({ here }) => here).map(({ id }) => id);

/** HafaGolf's morning check-in. A golfer needs a signed waiver first. */
export default function CheckIn() {
  const [signed, setSigned] = useState(signedAtStart);
  const [here, setHere] = useState(hereAtStart);
  const touched = signed.length > signedAtStart.length || here.length > hereAtStart.length;

  return (
    <div className="checkin">
      <div className="checkin-top">
        <p className="left-count" role="status"><strong>{here.length}</strong> {here.length === golfers.length ? 'of 4 in. Carts can roll.' : 'of 4 golfers checked in'}</p>
        <div className="bar" aria-hidden="true"><i style={{ transform: `scaleX(${here.length / golfers.length})` }} /></div>
      </div>
      <ul>
        {golfers.map(({ id, name, spot }) => {
          const isHere = here.includes(id);
          const ready = signed.includes(id);
          const action = isHere ? 'In' : ready ? 'Check in' : 'Sign waiver';
          return (
            <li key={id}>
              <p><b>{name}</b> <span>{isHere ? spot : ready ? 'Waiver signed' : 'Needs a waiver'}</span></p>
              <Key data-done={isHere || undefined} aria-disabled={isHere} aria-label={`${action}, ${name}`}
                onClick={() => { if (isHere) return; if (ready) setHere([...here, id]); else setSigned([...signed, id]); }}>{action}</Key>
            </li>
          );
        })}
      </ul>
      <p className="demo-foot"><span>{DEMO_DATA_LABEL}</span>
        <button type="button" className="lk" disabled={!touched} onClick={() => { setSigned(signedAtStart); setHere(hereAtStart); }}>Start over</button></p>
    </div>
  );
}
