import { useState } from 'react';
import { Key } from '../Key';

const shifts = [
  { id: 'juno', name: 'Juno', job: 'Friday, aircraft maintenance', problem: 'Never clocked out', fixed: 'Clock-out set to 3:45 PM', action: 'Set 3:45 PM', done: 'Fixed' },
  { id: 'orrin', name: 'Orrin', job: 'Friday, flight instruction', problem: '7.5 hours, typed in by hand', fixed: '7.5 hours approved', action: 'Approve', done: 'Approved' },
];

/** AIRE's approvals list: the odd shifts a manager settles before payroll. */
export default function Approvals() {
  const [done, setDone] = useState<string[]>([]);
  const left = shifts.length - done.length;
  return (
    <div className="approvals" data-clear={left === 0 || undefined}>
      <p className="left-count" role="status">
        <strong>{left}</strong> {left === 0 ? 'left. The week is ready to export for payroll.' : left === 1 ? 'shift still needs a look.' : 'shifts need a look before payroll.'}
      </p>
      <ul>
        {shifts.map(({ id, name, job, problem, fixed, action, done: said }) => {
          const settled = done.includes(id);
          return (
            <li key={id}>
              <p><b>{name}</b> {job}<span>{settled ? fixed : problem}</span></p>
              <Key data-done={settled || undefined} aria-disabled={settled} aria-label={`${settled ? said : action}, ${name}`}
                onClick={() => { if (!settled) setDone([...done, id]); }}>{settled ? said : action}</Key>
            </li>
          );
        })}
      </ul>
      <button type="button" className="lk" disabled={!done.length} onClick={() => setDone([])}>Start over</button>
    </div>
  );
}
