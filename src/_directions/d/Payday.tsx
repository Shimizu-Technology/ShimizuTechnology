import { useState } from 'react';
import { img } from '../shared/images';

const sides = [
  { id: 'employer', name: 'The employer', when: 'Next payroll: Nov 27', src: 'p/pay-employer', alt: 'The employer’s portal: a pay period ready for review, to be paid November 27, with nine employees and the totals hidden' },
  { id: 'employee', name: 'The employee', when: 'Last paycheck: Nov 13', src: 'p/pay-employee', alt: 'The employee’s app: paid November 13, with the amount hidden until they tap Show amounts' },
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
        {sides.map(({ id, name, when, src, alt }) => (
          <div key={id} data-on={at === id || undefined}>
            <p><b aria-hidden="true">{name}</b><span>{when}</span></p>
            <span className="two-pic"><img src={img(src)} width="1170" height="1395" alt={alt} /></span>
          </div>
        ))}
      </div>
    </div>
  );
}
