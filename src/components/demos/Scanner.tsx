import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Key } from '../Key';
import Ticket from './Ticket';

type Scan = 'ready' | 'scanning' | 'in' | 'twice';

const actions: Record<Scan, string> = {
  ready: 'Scan the ticket', scanning: 'Scan the ticket', in: 'Scan it again', twice: 'Start over',
};

/** HåfaPass's door scanner: a ticket gets in once, and the second scan is refused. */
export default function Scanner({ children, link }: { children: ReactNode; link: ReactNode }) {
  const [scan, setScan] = useState<Scan>('ready');
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function press() {
    if (scan === 'ready') {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setScan('scanning');
      timer.current = window.setTimeout(() => setScan('in'), calm ? 0 : 620);
    } else if (scan === 'in') setScan('twice');
    else if (scan === 'twice') setScan('ready');
  }

  return (
    <section className="scan" data-scan={scan}>
      <div className="wrap scan-in">
        <div className="scan-say">{children}</div>
        <Ticket scanning={scan === 'scanning'} />
        <div className="flood flood-in" aria-hidden="true" />
        <div className="flood flood-no" aria-hidden="true" />
        <div className="verdict" role="status">
          {scan === 'in' && <>
            <strong>Admitted</strong> <b>General Admission</b> <span>Rowan Fairgrove</span>
            <p>That’s HåfaPass, our ticketing. Now try the same ticket again.</p>
          </>}
          {scan === 'twice' && <>
            <strong>Already admitted</strong>
            <p>One ticket, one person. Your door crew doesn’t have to argue about it.</p>
          </>}
        </div>
        <div className="scan-act"><Key onClick={press}>{actions[scan]}</Key>{link}</div>
      </div>
    </section>
  );
}
