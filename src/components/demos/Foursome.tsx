import { useState } from 'react';
import { DEMO_DATA_LABEL } from '../../data/projectPages';
import { Key } from '../Key';

/** The unassigned players on the staff screen's demo data. */
const players = ['Sable Birchcombe', 'Hollis Alder', 'Ione Stonecrop', 'Beck Silverby'];

/** The airport tournament's group screen: give each golfer a place, and the hole fills up. */
export default function Foursome() {
  const [group, setGroup] = useState<string[]>([]);
  const full = group.length === players.length;
  return (
    <div className="foursome">
      <div>
        <p className="foursome-title">Still need a group</p>
        <ul>
          {players.map((name) => (
            <li key={name}><Key data-done={group.includes(name) || undefined} aria-disabled={group.includes(name)} aria-label={`${group.includes(name) ? 'Placed' : 'Place'} ${name}`}
              onClick={() => { if (!group.includes(name)) setGroup([...group, name]); }}>{name}</Key></li>
          ))}
        </ul>
      </div>
      <div className="hole" data-full={full || undefined}>
        <p className="foursome-title" role="status">Hole 5A <span>{full ? 'Complete' : `${group.length} of 4 players`}</span></p>
        <ol>{players.map((_, index) => <li key={index} data-set={Boolean(group[index]) || undefined}>{group[index] ?? 'Open spot'}</li>)}</ol>
      </div>
      <p className="demo-foot"><span>{DEMO_DATA_LABEL}</span>
        <button type="button" className="lk" disabled={!group.length} onClick={() => setGroup([])}>Start over</button></p>
    </div>
  );
}
