import { useState } from 'react';
import { img } from './shared/images';

const sides = [
  { id: 'employer', name: 'The employer', when: 'A payroll to review', src: 'p/pay-employer', alt: 'The employer’s portal: a sample payroll for nine people, ready for review. Pay before taxes is $11,142.73 and the total cost is $11,995.13' },
  { id: 'employee', name: 'The employee', when: 'Their latest pay', src: 'p/pay-employee', alt: 'The employee’s app: a sample paycheck of $940.08 take-home pay for 72 hours, with a View pay stub button' },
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
            <span className="two-pic"><img src={img(src)} width="1170" height="1000" alt={alt} /></span>
          </div>
        ))}
      </div>
    </div>
  );
}
