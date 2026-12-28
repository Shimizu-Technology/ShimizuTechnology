import { useState } from 'react';
import mount from '../shared/mount';
import Header from '../shared/Header';
import { AIRE_URL, DEMO } from '../shared/facts';
import { ContactB, FooterB, Key } from './Bits';
import flag from '../img/aire-flag.webp';
import flagWide from '../img/aire-flag-wide.webp';
import './b.css';

const guamTime = () => new Intl.DateTimeFormat('en-US', { timeZone: 'Pacific/Guam', hour: 'numeric', minute: '2-digit' }).format(new Date());

function Kiosk() {
  const [pin, setPin] = useState('');
  const [at, setAt] = useState('');
  const press = (digit: string) => {
    if (pin.length >= 6) return;
    const next = pin + digit;
    setPin(next);
    if (next.length === 6) setAt(guamTime());
  };
  const clear = () => { setPin(''); setAt(''); };

  return (
    <section className="kiosk" data-in={at ? true : undefined}>
      <Header home="/_directions/b" />
      <div className="wrap kiosk-in">
        <div className="kiosk-say">
          <h1>AIRE Services</h1>
          <p>Staff at this flight school clock in on a kiosk like this one. Punch any six numbers.</p>
        </div>
        <div className="pad">
          <p className="pin" role="status">
            {at ? <><b>You’re on the clock.</b><span>{at}, Guam time</span></>
              : <><span className="sr">{pin.length} of 6 numbers entered</span>{Array.from({ length: 6 }, (_, i) => <i key={i} data-set={i < pin.length || undefined} aria-hidden="true" />)}</>}
          </p>
          <div className="pad-keys">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => <Key key={d} disabled={Boolean(at)} onClick={() => press(d)}>{d}</Key>)}
            <Key className="key-quiet" onClick={clear}>{at ? 'Again' : 'Clear'}</Key>
            <Key disabled={Boolean(at)} onClick={() => press('0')}>0</Key>
          </div>
        </div>
        <p className="kiosk-link"><a className="lk" href={AIRE_URL}>Visit AIRE’s website</a><span>Site live. Staff tools in use.</span></p>
      </div>
    </section>
  );
}

function Manager() {
  const [done, setDone] = useState<string[]>([]);
  const left = 2 - done.length;
  const fix = (id: string) => setDone([...done, id]);
  return (
    <section className="boss-page" data-clear={left === 0 || undefined} aria-labelledby="boss-title">
      <div className="wrap">
        <h2 id="boss-title">Now you’re the manager.</h2>
        <p className="boss-count" aria-live="polite"><strong>{left}</strong>{left === 0 ? 'left. The week is ready to export for payroll.' : left === 1 ? 'shift still needs a look.' : 'shifts need a look before payroll.'}</p>
        <ul>
          <li data-done={done.includes('juno') || undefined}>
            <p><b>Juno</b> Friday, aircraft maintenance<span>{done.includes('juno') ? 'Clock-out set to 3:45 PM' : 'Never clocked out'}</span></p>
            <Key disabled={done.includes('juno')} onClick={() => fix('juno')}>{done.includes('juno') ? 'Fixed' : 'Set 3:45 PM'}</Key>
          </li>
          <li data-done={done.includes('orrin') || undefined}>
            <p><b>Orrin</b> Friday, flight instruction<span>{done.includes('orrin') ? '7.5 hours approved' : '7.5 hours, typed in by hand'}</span></p>
            <Key disabled={done.includes('orrin')} onClick={() => fix('orrin')}>{done.includes('orrin') ? 'Approved' : 'Approve'}</Key>
          </li>
        </ul>
        <button type="button" className="lk reset" disabled={!done.length} onClick={() => setDone([])}>Start over</button>
        <figure>
          <picture><source media="(min-width: 900px)" srcSet={flagWide} width="1600" height="402" /><img src={flag} width="624" height="446" alt="AIRE’s approvals screen: Juno, shift not finished. Orrin, added by hand." loading="lazy" /></picture>
          <figcaption>The real screen, where managers settle odd shifts. {DEMO}</figcaption>
        </figure>
      </div>
    </section>
  );
}

mount(
  <>
    <a className="skip" href="#main">Skip to content</a>
    <main id="main"><Kiosk /><Manager /><ContactB topic="Business Software" title="Still adding up hours by hand?" /></main>
    <FooterB />
  </>,
);
