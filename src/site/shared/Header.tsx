import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { EMAIL, PHONE, TEL } from './facts';
import { openContact } from './form';

const links = [
  ['/work/', 'Work'], ['/services/', 'Services'], ['/payroll/', 'Payroll'], ['/events/', 'Events'],
] as const;
const all = [...links, ['/#about', 'About']] as const;

interface HeaderProps {
  /** The menu's own page, by its address. */
  at?: string;
  /** What the page opens on: a dark section's data-ground, '' for the plain dark one, or null for white. */
  start?: string | null;
}

export default function Header({ at, start = null }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLAnchorElement>(null);
  // Until the script is here, Menu is a plain link to the same pages in the footer.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const panel = useRef<HTMLElement>(null);
  const bar = useRef<HTMLElement>(null);

  // The header takes the ground of the section under its middle line.
  // A dark section with a color of its own names it in data-ground, and the header follows.
  const [dark, setDark] = useState<string | null>(start);
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('.dark:not(.hd)')];
    if (!sections.length) return;
    let queued = 0;
    const look = () => {
      queued = 0;
      const under = sections.find((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top <= 35 && bottom > 35;
      });
      setDark(under ? under.dataset.ground ?? '' : null);
    };
    const queue = () => { queued ||= requestAnimationFrame(look); };
    // Measured only once the styles are in. Before that the page isn't laid out, and the answer would be wrong.
    if (document.readyState === 'complete') queue();
    else window.addEventListener('load', queue);
    window.addEventListener('scroll', queue, { passive: true });
    return () => { window.removeEventListener('load', queue); window.removeEventListener('scroll', queue); cancelAnimationFrame(queued); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Nothing behind the menu can be reached until it closes.
    const behind = document.querySelectorAll('main, .ft');
    behind.forEach((element) => element.toggleAttribute('inert', true));
    panel.current?.querySelector('a')?.focus();
    const wide = window.matchMedia('(min-width: 960px)');
    const shut = () => setOpen(false);
    // The menu's own links are gone at this width, so the cursor moves to the same ones in the header.
    const widen = () => { shut(); bar.current?.querySelector('a')?.focus(); };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { shut(); button.current?.focus(); }
      if (event.key !== 'Tab') return;
      const items = [button.current!, ...panel.current!.querySelectorAll('a')];
      const [first, last] = [items[0], items[items.length - 1]];
      if (event.shiftKey ? document.activeElement === first : document.activeElement === last) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', widen);
    return () => {
      behind.forEach((element) => element.toggleAttribute('inert', false));
      document.body.style.overflow = before;
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', widen);
    };
  }, [open]);

  return (
    <header className={dark === null ? 'hd' : 'hd dark'} data-ground={dark || undefined}>
      <a className="hd-skip" href="#main">Skip to content</a>
      {open && <div className="hd-dim" onClick={() => setOpen(false)} />}
      <div className="hd-in wrap">
        <a className="hd-brand" href="/" aria-label="Shimizu Technology home">
          <img src="/images/shimizu-logo.png" width="34" height="34" alt="" />
          Shimizu Technology
        </a>
        <nav ref={bar} className="hd-nav" aria-label="Main">
          {all.map(([href, label]) => <a key={label} href={href} aria-current={href === at ? 'page' : undefined}>{label}</a>)}
          <a href="/contact/" aria-current={at === '/contact/' ? 'page' : undefined} onClick={openContact}>Contact</a>
        </nav>
        <a className="hd-call" href={TEL}><span>Call</span><b className="hd-num">{PHONE}</b></a>
        <a ref={button} className="hd-menu" href="#ft-links" aria-label="Menu" draggable={false}
          {...(ready && { role: 'button', 'aria-expanded': open, 'aria-controls': 'hd-panel' })}
          onClick={(event) => { event.preventDefault(); setOpen(!open); }}
          onKeyDown={(event) => { if (event.key === ' ') { event.preventDefault(); setOpen(!open); } }}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8.5h16M4 15.5h16" />}
          </svg>
        </a>
      </div>
      <nav id="hd-panel" className="hd-panel" aria-label="Menu" hidden={!open} ref={panel}>
        <div className="wrap">
          {all.map(([href, label]) => <a key={label} href={href} aria-current={href === at ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
          <a href="/contact/" aria-current={at === '/contact/' ? 'page' : undefined} onClick={(event) => {
            // The page behind can't scroll or take focus until the menu has closed.
            flushSync(() => setOpen(false));
            openContact(event);
          }}>Contact</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={TEL}>Call {PHONE}</a>
        </div>
      </nav>
    </header>
  );
}

const footer = [...links, ['/services/care/', 'Care'], ['/contact/', 'Contact']] as const;

export function Footer({ short = false }: { /** The phone number and email are right above it. */ short?: boolean }) {
  return (
    <footer className="ft dark">
      <div className="wrap">
        <div className="ft-in">
          <p><b>Shimizu Technology</b> Built and supported on Guam.</p>
          {!short && <p><a href={TEL}>{PHONE}</a> <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>}
          <nav id="ft-links" aria-label="Footer">
            {footer.map(([href, label]) => <a key={href} href={href} onClick={href === '/contact/' ? openContact : undefined}>{label}</a>)}
            <a href="/shimizu-technology-overview.pdf" download>Company overview (PDF)</a>
            <a href="https://codeschoolofguam.com">Code School of Guam</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
