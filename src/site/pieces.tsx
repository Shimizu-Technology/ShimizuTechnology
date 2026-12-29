import { useEffect, useRef, useState } from 'react';
import { golfers } from './shared/facts';
import { img } from './shared/images';
import { QR_PATH, QR_SIZE } from './shared/qr';
import usePress from './usePress';

const Check = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

/** False keeps a demo's space without fetching its pictures. */
interface Load { load: boolean }

const languages = [
  ['en', 'English'], ['ja', '日本語'], ['ko', '한국어'], ['zh', '简体中文'], ['zh-Hant', '繁體中文'], ['tl', 'Tagalog'], ['pt', 'Português'],
] as const;

/** marianasopen.com itself, captured in each of its seven languages. A picture is fetched when its language is picked. */
function MarianasOpen({ load }: Load) {
  const [at, setAt] = useState('en');
  const [asked, setAsked] = useState(['en']);
  // The last picture stays until the next one can be drawn.
  const [shown, setShown] = useState('en');
  const pick = (code: string) => {
    setAt(code);
    if (asked.includes(code)) setShown(code);
    else setAsked([...asked, code]);
  };

  return (
    <div className="mo">
      <div className="mo-screen">
        {load && languages.filter(([code]) => asked.includes(code)).map(([code, name]) => (
          <picture key={code}>
            <source media="(min-width: 600px)" srcSet={img(`lang/w-${code}`)} width="1500" height="1175" />
            <img src={img(`lang/m-${code}`)} width="900" height="1140" data-on={shown === code || undefined}
              alt={shown === code ? `Marianas Open’s homepage in ${name}` : ''} onLoad={() => { if (at === code) setShown(code); }} />
          </picture>
        ))}
      </div>
      <div className="mo-langs" role="group" aria-label="Language">
        {languages.map(([code, name]) => (
          <button key={code} type="button" lang={code} aria-pressed={at === code} onClick={() => pick(code)}>{name}</button>
        ))}
      </div>
    </div>
  );
}

const jobs = ['Aircraft Maintenance', 'Dispatch\u00a0/ Operations'];
const short = (job: string) => (job === jobs[0] ? 'Maintenance' : 'Dispatch');
const two = (value: number) => String(value).padStart(2, '0');

/** AIRE's phone clock-in. Its time counts from the press, so the clock can rest while nobody sees it. */
function TimeClock({ shown }: { shown: boolean }) {
  const [job, setJob] = useState(jobs[1]);
  const [start, setStart] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [done, setDone] = useState(false);
  const on = start !== null && !done;
  const once = usePress();

  useEffect(() => {
    if (!on || !shown) return;
    let tick = 0;
    const look = () => setNow(Date.now());
    const run = () => {
      window.clearInterval(tick);
      if (document.hidden) return;
      look();
      tick = window.setInterval(look, 250);
    };
    run();
    document.addEventListener('visibilitychange', run);
    return () => { window.clearInterval(tick); document.removeEventListener('visibilitychange', run); };
  }, [on, shown]);

  const seconds = start === null ? 0 : Math.max(0, Math.floor((now - start) / 1000));
  const time = `${Math.floor(seconds / 3600)}:${two(Math.floor(seconds / 60) % 60)}:${two(seconds % 60)}`;
  const does = done ? 'Start over' : on ? 'Clock out' : 'Clock in';
  const press = () => {
    const at = Date.now();
    setNow(at);
    if (done) { setStart(null); setDone(false); } else if (on) setDone(true); else setStart(at);
  };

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
        <div className="aire-boss">
          <p>What the manager sees</p>
          <p role="status" data-on={on || undefined}><b>Maria</b> <span>{done ? `${time}, ready to review` : on ? `On the clock, ${short(job)}` : 'Off the clock'}</span></p>
          <p data-on><b>Ellis</b> <span>On the clock, Maintenance</span></p>
        </div>
      </div>
      <div className="aire-foot"><button type="button" {...once(press, does)}>{does}</button></div>
    </div>
  );
}

/** HafaGolf's morning check-in, with the golfers from its own preview. */
function GolfCheckIn() {
  const [signed, setSigned] = useState(() => golfers.filter((golfer) => golfer.signed).map(({ id }) => id));
  const [here, setHere] = useState(['abara']);
  const once = usePress();
  const list = useRef<HTMLUListElement>(null);
  // The button goes away with the press, so the keyboard moves on to the first golfer left to check in.
  const again = () => {
    setSigned(['abara', 'halvorsen']);
    setHere(['abara']);
    list.current?.querySelectorAll('button')[1].focus({ preventScroll: true });
  };
  return (
    <div className="golf">
      <div className="golf-bar">
        <b><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M5 21V4h13l-3 4.5 3 4.5H5" /></svg>HafaGolf</b>
        <span>Morning check-in</span>
      </div>
      <div className="golf-count">
        <p role="status"><strong>{here.length}</strong> of {golfers.length} checked in</p>
        <button type="button" disabled={here.length === 1 && signed.length === 2} onClick={again}>Start over</button>
        <div className="golf-meter" aria-hidden="true"><i style={{ transform: `scaleX(${here.length / golfers.length})` }} /></div>
      </div>
      <ul ref={list}>
        {golfers.map(({ id, name, spot }) => {
          const ok = signed.includes(id);
          const inside = here.includes(id);
          return (
            <li key={id}>
              <p><b>{name}</b><span>{spot}</span></p>
              <span className="golf-waiver" data-ok={ok || undefined}>{ok ? <><Check size={16} />Waiver signed</> : 'No waiver yet'}</span>
              <button type="button" data-done={inside || undefined} aria-disabled={inside} aria-label={`${inside ? 'Checked in' : ok ? 'Check in' : 'Sign waiver'}, ${name}`}
                {...once(() => { if (inside) return; if (ok) setHere([...here, id]); else setSigned([...signed, id]); }, `${id} ${ok} ${inside}`)}>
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

/** HåfaPass's door scanner, and the organizer's count. A ticket gets in once and counts once. */
function DoorScanner() {
  const [scan, setScan] = useState<Scan>('ready');
  const timer = useRef<number>();
  const once = usePress();
  const inside = scan === 'in' || scan === 'twice' ? 5 : 4;
  useEffect(() => () => window.clearTimeout(timer.current), []);
  // A press during the scan does nothing; any other press answers at once.
  const press = () => {
    if (scan === 'ready') {
      setScan('scanning');
      timer.current = window.setTimeout(() => setScan('in'), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 640);
    } else if (scan === 'in') setScan('twice');
    else if (scan === 'twice') setScan('ready');
  };
  return (
    <div className="pass" data-scan={scan}>
      <div className="pass-bar"><i aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16v3.5a1.5 1.5 0 000 3V17H4v-3.5a1.5 1.5 0 000-3z" /></svg></i><b>HåfaPass</b><span>Check-in</span></div>
      <div className="pass-view">
        {/* The marks belong to the box, and the box grows from the ticket, so the ticket is always inside them. */}
        <div className="pass-box">
          <div className="pass-ticket">
            <svg viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`} aria-hidden="true" shapeRendering="crispEdges"><path d={QR_PATH} /></svg>
            <p><b>Night Tide Live</b><span>General Admission</span></p>
          </div>
          <i /><i /><i /><i />
          <div className="pass-line" aria-hidden="true" />
        </div>
        <div className="pass-in" aria-hidden="true" />
        <div className="pass-no" aria-hidden="true" />
        <div className="pass-says" role="status">
          {scan === 'in' && <><i><Check size={40} /></i><strong>Admitted</strong><b>General Admission</b><span>Rowan Fairgrove</span></>}
          {scan === 'twice' && <><i><svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M7 7l10 10M17 7L7 17" /></svg></i><strong>Already admitted</strong><span>So it isn’t counted again.</span></>}
        </div>
      </div>
      <p className="pass-count" role="status"><span>What the organizer sees</span> <b><i key={inside}>{inside}</i> checked in</b></p>
      <div className="pass-foot"><button type="button" {...once(press, scan)}>{scan === 'in' ? 'Scan it again' : scan === 'twice' ? 'Start over' : 'Scan the ticket'}</button></div>
    </div>
  );
}

export type Order = 'browse' | 'cart' | 'sent' | 'ready';
interface Side { order: Order; setOrder: (order: Order) => void }

/** Hafaloha's concert ordering, the guest's side. */
export function OrderGuest({ order, setOrder, load = true }: Side & Partial<Load>) {
  const once = usePress();
  const sent = order === 'sent' || order === 'ready';
  return (
    <div className="food-guest">
      <div className="food-bar"><img src="/images/clients/hafaloha-white.webp" width="320" height="102" alt="Hafaloha" /><span>{order === 'cart' ? '1 in cart' : ''}</span></div>
      <div className="food-pic">{load && <img src={img('musubi-spam')} width="865" height="590" alt="Hafaloha musubi, Spam on rice wrapped in seaweed" />}</div>
      <div className="food-item">
        <p><b>Musubi Spam</b><span>$5.00</span></p>
        <button type="button" aria-disabled={sent} {...once(() => { if (!sent) setOrder(order === 'browse' ? 'cart' : 'sent'); }, order)}>
          {order === 'browse' ? 'Add to cart' : order === 'cart' ? 'Place the order' : order === 'sent' ? 'Order sent' : 'Ready for pickup'}
        </button>
      </div>
    </div>
  );
}

/** The pickup queue the crew works from. */
export function OrderCrew({ order, setOrder }: Side) {
  const once = usePress();
  const sent = order === 'sent' || order === 'ready';
  return (
    <div className="food-crew">
      <p className="food-title">Pickup queue</p>
      <div className="food-line" role="status">
        {sent ? <p className="food-new"><b>Rowan</b><span>1 Musubi Spam</span></p> : <p className="food-none">No orders yet.</p>}
      </div>
      <button type="button" data-done={order === 'ready' || undefined} aria-disabled={!sent} {...once(() => { if (sent) setOrder(order === 'ready' ? 'browse' : 'ready'); }, order)}>
        {order === 'ready' ? 'Start over' : 'Mark it ready'}
      </button>
      <p className="food-tell">{order === 'ready' ? 'Rowan’s phone says it’s ready.' : 'The crew works from one list.'}</p>
    </div>
  );
}

function ConcertOrder({ load }: Load) {
  const [order, setOrder] = useState<Order>('browse');
  return <div className="food" data-order={order}><OrderGuest order={order} setOrder={setOrder} load={load} /><OrderCrew order={order} setOrder={setOrder} /></div>;
}

/** The piece for a project, if it has one. */
export function piece(slug: string, load = true, shown = true) {
  switch (slug) {
    case 'marianas-open': return <MarianasOpen load={load} />;
    case 'aire-services': return <TimeClock shown={shown} />;
    case 'hafagolf': return <GolfCheckIn />;
    case 'hafapass': return <DoorScanner />;
    case 'hafaloha-orders': return <ConcertOrder load={load} />;
    default: return null;
  }
}
