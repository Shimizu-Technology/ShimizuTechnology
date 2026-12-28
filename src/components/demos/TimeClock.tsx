import { useEffect, useState } from 'react';
import { DEMO_DATA_LABEL } from '../../data/projectPages';
import { Key } from '../Key';

const jobs = ['Dispatch / Operations', 'Aircraft Maintenance'];
const two = (value: number) => String(value).padStart(2, '0');

/** AIRE's phone clock-in, with what the manager sees underneath. */
export default function TimeClock() {
  const [job, setJob] = useState(jobs[0]);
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

  function press() {
    const at = Date.now();
    if (done) { setStart(null); setDone(false); }
    else if (on) { setNow(at); setDone(true); }
    else { setNow(at); setStart(at); }
  }

  return (
    <div className="clock-tool" data-on={on || undefined}>
      <p className="digits" role="timer" aria-label={start === null ? 'Not clocked in' : `Worked ${time}`}>{[...time].map((character, index) => <i key={index} aria-hidden="true">{character}</i>)}</p>
      <div className="picks" role="group" aria-label="What are you working on?">
        {jobs.map((name) => (
          <button key={name} type="button" aria-pressed={job === name} disabled={start !== null} onClick={() => setJob(name)}>{name}</button>
        ))}
      </div>
      <Key onClick={press}>{done ? 'Start over' : on ? 'Clock out' : 'Clock in'}</Key>
      <p className="boss-sees" role="status">
        <small>What the manager sees</small>{' '}
        <span><i aria-hidden="true" /><b>Maria</b> {done ? `worked ${time}, ${job}. Ready to approve.` : on ? `is on the clock, ${job}` : 'is off the clock'}</span>
      </p>
      <p className="demo-note">{DEMO_DATA_LABEL}</p>
    </div>
  );
}
