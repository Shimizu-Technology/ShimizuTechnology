import { useEffect, useRef, useState } from 'react';
import { golfers } from '../shared/facts';
import { img } from '../shared/images';
import { QR_PATH, QR_SIZE } from '../shared/qr';
import usePressGuard from '../shared/usePressGuard';

const Check = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

const languages = [
  ['en', 'English'], ['ja', '日本語'], ['ko', '한국어'], ['zh', '简体中文'], ['zh-Hant', '繁體中文'], ['tl', 'Tagalog'], ['pt', 'Português'],
] as const;

/** marianasopen.com itself, captured in each of its seven languages. */
function MarianasOpen({ told = false }: { told?: boolean }) {
  const [at, setAt] = useState('en');
  const [touched, setTouched] = useState(false);
  const [rest, setRest] = useState(false);

  // The other six pictures wait until the page has loaded.
  useEffect(() => {
    const load = () => setRest(true);
    if (document.readyState === 'complete') load();
    else window.addEventListener('load', load, { once: true });
    return () => window.removeEventListener('load', load);
  }, []);

  // Reaching its story changes the language once, until the visitor picks their own.
  useEffect(() => { if (!touched && rest) setAt(told ? 'ja' : 'en'); }, [told, touched, rest]);

  return (
    <div className="mo">
      <div className="mo-screen">
        {languages.filter(([code]) => rest || code === 'en').map(([code, name]) => (
          <picture key={code} data-on={at === code || undefined}>
            <source media="(min-width: 900px)" srcSet={img(`lang/w-${code}`)} />
            <img src={img(`lang/m-${code}`)} width="900" height="1080" alt={at === code ? `Marianas Open’s homepage in ${name}` : ''} />
          </picture>
        ))}
      </div>
      <div className="mo-langs" role="group" aria-label="Language">
        {languages.map(([code, name]) => (
          <button key={code} type="button" lang={code} aria-pressed={at === code} onClick={() => { setTouched(true); setAt(code); }}>{name}</button>
        ))}
      </div>
    </div>
  );
}

const jobs = ['Aircraft Maintenance', 'Dispatch\u00a0/\u00a0Operations'];
const two = (value: number) => String(value).padStart(2, '0');

/** AIRE's phone clock-in. */
function TimeClock() {
  const guard = usePressGuard();
  const [job, setJob] = useState(jobs[1]);
  const [start, setStart] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [done, setDone] = useState(false);
  const on = start !== null && !done;

  useEffect(() => {
    if (!on) return;
    const tick = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(tick);
  }, [on]);

  const seconds = start === null ? 0 : Math.max(0, Math.floor((now - start) / 1000));
  const time = `${Math.floor(seconds / 3600)}:${two(Math.floor(seconds / 60) % 60)}:${two(seconds % 60)}`;
  const press = () => guard(() => {
    const at = Date.now();
    setNow(at);
    if (done) { setStart(null); setDone(false); } else if (on) setDone(true); else setStart(at);
  });

  return (
    <div className="aire" data-on={on || undefined}>
      <div className="aire-bar"><b>AIRE OPS</b><span>Staff workspace</span><i aria-hidden="true">MD</i></div>
      <div className="aire-body">
        <div className="aire-card">
          <p className="aire-state">{on ? 'On the clock' : done ? 'Clocked out' : 'Off the clock'}</p>
          <p className="aire-time" role="timer" aria-label={`Worked ${time}`}>{time}</p>
          <div className="aire-jobs" role="group" aria-label="What are you working on?">
            {jobs.map((name) => <button key={name} type="button" aria-pressed={job === name} disabled={start !== null} onClick={() => setJob(name)}>{name}</button>)}
          </div>
        </div>
        <p className="aire-boss" role="status"><span>What the manager sees</span> <b>Maria</b> {done ? `worked ${time}. Ready to review.` : on ? `is on the clock, ${job}.` : 'is off the clock.'}</p>
      </div>
      <div className="aire-foot"><button type="button" onClick={press}>{done ? 'Start over' : on ? 'Clock out' : 'Clock in'}</button></div>
    </div>
  );
}

/** HafaGolf's morning check-in, with the golfers from its own preview. */
function GolfCheckIn() {
  const [signed, setSigned] = useState(() => golfers.filter((golfer) => golfer.signed).map(({ id }) => id));
  const [here, setHere] = useState(['abara']);
  return (
    <div className="golf">
      <div className="golf-bar">
        <b><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M5 21V4h13l-3 4.5 3 4.5H5" /></svg>HafaGolf</b>
        <span>Morning check-in</span>
      </div>
      <div className="golf-count">
        <p role="status"><strong>{here.length}</strong> of {golfers.length} checked in</p>
        <button type="button" disabled={here.length === 1 && signed.length === 2} onClick={() => { setSigned(['abara', 'halvorsen']); setHere(['abara']); }}>Start over</button>
        <div className="golf-meter" aria-hidden="true"><i style={{ transform: `scaleX(${here.length / golfers.length})` }} /></div>
      </div>
      <ul>
        {golfers.map(({ id, name, spot }) => {
          const ok = signed.includes(id);
          const inside = here.includes(id);
          return (
            <li key={id}>
              <p><b>{name}</b><span>{spot}</span></p>
              <span className="golf-waiver" data-ok={ok || undefined}>{ok ? <><Check size={16} />Waiver signed</> : 'No waiver yet'}</span>
              <button type="button" data-done={inside || undefined} aria-disabled={inside} aria-label={`${inside ? 'Checked in' : ok ? 'Check in' : 'Sign waiver'}, ${name}`}
                onClick={() => { if (inside) return; if (ok) setHere([...here, id]); else setSigned([...signed, id]); }}>
                {inside ? <><Check size={16} />Checked in</> : ok ? 'Check in' : 'Sign waiver'}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

type Scan = 'ready' | 'scanning' | 'in' | 'twice';

/** HåfaPass's door scanner. A ticket gets in once. */
function DoorScanner() {
  const guard = usePressGuard(700);
  const [scan, setScan] = useState<Scan>('ready');
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const press = () => guard(() => {
    if (scan === 'ready') {
      setScan('scanning');
      timer.current = window.setTimeout(() => setScan('in'), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 640);
    } else if (scan === 'in') setScan('twice');
    else if (scan === 'twice') setScan('ready');
  });
  return (
    <div className="pass" data-scan={scan}>
      <div className="pass-bar"><i aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16v3.5a1.5 1.5 0 000 3V17H4v-3.5a1.5 1.5 0 000-3z" /></svg></i><b>HåfaPass</b><span>Check-in</span></div>
      <div className="pass-view">
        <div className="pass-ticket">
          <svg viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`} aria-hidden="true" shapeRendering="crispEdges"><path d={QR_PATH} /></svg>
          <p><b>Night Tide Live</b><span>General Admission</span></p>
        </div>
        <svg className="pass-corners" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round"><path d="M2 16V6a4 4 0 014-4h10M84 2h10a4 4 0 014 4v10M98 84v10a4 4 0 01-4 4H84M16 98H6a4 4 0 01-4-4V84" /></svg>
        <i className="pass-line" aria-hidden="true" />
        <div className="pass-in" aria-hidden="true" />
        <div className="pass-no" aria-hidden="true" />
        <div className="pass-says" role="status">
          {scan === 'in' && <><i><Check size={40} /></i><strong>Admitted</strong><b>General Admission</b><span>Rowan Fairgrove</span></>}
          {scan === 'twice' && <><i><svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M7 7l10 10M17 7L7 17" /></svg></i><strong>Already admitted</strong><span>This ticket was used once.</span></>}
        </div>
      </div>
      <div className="pass-foot"><button type="button" onClick={press}>{scan === 'in' ? 'Scan it again' : scan === 'twice' ? 'Start over' : 'Scan the ticket'}</button></div>
    </div>
  );
}

type Order = 'browse' | 'cart' | 'sent' | 'ready';

/** Hafaloha's concert ordering: the guest's side, and the pickup queue. */
function ConcertOrder() {
  const guard = usePressGuard(500);
  const [order, setOrder] = useState<Order>('browse');
  const sent = order === 'sent' || order === 'ready';
  return (
    <div className="food" data-order={order}>
      <div className="food-guest">
        <div className="food-bar"><img src="/images/clients/hafaloha-white.webp" width="320" height="102" alt="Hafaloha" /><span>{order === 'cart' ? '1 in cart' : ''}</span></div>
        <img className="food-pic" src={img('musubi')} width="1180" height="560" alt="Three kinds of Hafaloha musubi" />
        <div className="food-item">
          <p><b>Musubi Spam</b><span className="food-about">Grab one of our four delicious musubi options to satisfy your cravings while you keep the party going!</span><span>$5.00</span></p>
          <button type="button" aria-disabled={sent} onClick={() => { if (!sent) guard(() => setOrder(order === 'browse' ? 'cart' : 'sent')); }}>
            {order === 'browse' ? 'Add to cart' : order === 'cart' ? 'Place the order' : order === 'sent' ? 'Order sent' : 'Ready for pickup'}
          </button>
        </div>
      </div>
      <div className="food-crew">
        <p className="food-title">Pickup queue</p>
        <div className="food-line" role="status">
          {sent ? <p><b>Rowan</b><span>1 Musubi Spam</span></p> : <p className="food-none">No orders yet.</p>}
        </div>
        <button type="button" data-done={order === 'ready' || undefined} disabled={!sent} onClick={() => guard(() => setOrder(order === 'ready' ? 'browse' : 'ready'))}>
          {order === 'ready' ? 'Start over' : 'Mark it ready'}
        </button>
        <p className="food-tell">{order === 'ready' ? 'Rowan’s phone says it’s ready.' : 'The crew works from one list.'}</p>
      </div>
    </div>
  );
}

/** The piece for a project, if it has one. */
export function piece(slug: string, told = false) {
  switch (slug) {
    case 'marianas-open': return <MarianasOpen told={told} />;
    case 'aire-services': return <TimeClock />;
    case 'hafagolf': return <GolfCheckIn />;
    case 'hafapass': return <DoorScanner />;
    case 'hafaloha-orders': return <ConcertOrder />;
    default: return null;
  }
}
