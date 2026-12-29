import { useState } from 'react';
import { img } from '../shared/images';

const sides = [
  { id: 'employer', name: 'The employer', src: 'p/pay-employer', alt: 'The employer’s portal: a pay period ready for review, with nine employees and the totals hidden' },
  { id: 'employee', name: 'The employee', src: 'p/pay-employee', alt: 'The employee’s app: latest pay, with the amount hidden until they tap Show amounts' },
] as const;

/** Cornerstone Payroll from both sides of a payday. A phone switches between them; a wide screen shows both. */
export default function Payday() {
  const [at, setAt] = useState<string>('employer');
  return (
    <div className="two">
      <div className="two-tabs" role="group" aria-label="Whose screen">
        {sides.map(({ id, name }) => <button key={id} type="button" aria-pressed={at === id} onClick={() => setAt(id)}>{name}</button>)}
      </div>
      <div className="two-screens">
        {sides.map(({ id, name, src, alt }) => (
          <div key={id} data-on={at === id || undefined}>
            <p aria-hidden="true">{name}</p>
            <span className="two-pic"><img src={img(src)} width="1170" height="1395" alt={alt} /></span>
          </div>
        ))}
      </div>
    </div>
  );
}
