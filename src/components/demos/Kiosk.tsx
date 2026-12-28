import { useState } from 'react';
import { Key } from '../Key';

const guamTime = () => new Intl.DateTimeFormat('en-US', { timeZone: 'Pacific/Guam', hour: 'numeric', minute: '2-digit' }).format(new Date());

/** AIRE's shared kiosk. Any six numbers work here. */
export default function Kiosk() {
  const [pin, setPin] = useState('');
  const [at, setAt] = useState('');
  const press = (digit: string) => {
    if (at) return;
    const next = pin + digit;
    setPin(next);
    if (next.length === 6) setAt(guamTime());
  };

  return (
    <div className="kiosk" data-in={at ? true : undefined}>
      <p className="pin" role="status">
        {at ? <><b>You’re on the clock.</b> <span>{at}, Guam time</span></>
          : <><span className="sr-only">{pin.length} of 6 numbers entered</span>{Array.from({ length: 6 }, (_, i) => <i key={i} data-set={i < pin.length || undefined} aria-hidden="true" />)}</>}
      </p>
      <div className="pad" role="group" aria-label="Staff number">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => <Key key={digit} aria-disabled={Boolean(at)} onClick={() => press(digit)}>{digit}</Key>)}
        <Key className="key-quiet" onClick={() => { setPin(''); setAt(''); }}>{at ? 'Again' : 'Clear'}</Key>
        <Key aria-disabled={Boolean(at)} onClick={() => press('0')}>0</Key>
      </div>
    </div>
  );
}
