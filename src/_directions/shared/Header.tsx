import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { EMAIL, PHONE, TEL } from './facts';

const links = [
  ['/work/', 'Work'], ['/services/', 'Services'], ['/payroll/', 'Payroll'], ['/events/', 'Events'],
] as const;

/**
 * Moves to the form on this page. With a mouse or keyboard the cursor goes to the first empty field. On a touch screen
 * that would open the keyboard over the phone number, so only the reading position moves.
 */
export function goToForm(event: React.MouseEvent) {
  const form = document.querySelector<HTMLFormElement>('#contact form');
  if (!form) return;
  event.preventDefault();
  document.getElementById('contact')?.scrollIntoView();
  if (window.matchMedia('(pointer: coarse)').matches) { document.getElementById('ct-title')?.focus({ preventScroll: true }); return; }
  const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-field]')];
  (fields.find((field) => !field.value.trim()) ?? fields[0])?.focus({ preventScroll: true });
}

export default function Header({ home, start = null }: { home: string; /** What the page opens on: a dark section's data-ground, '' for the plain dark one, or null for white. */ start?: string | null }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const all = [...links, [`${home}#about`, 'About']] as const;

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
    wide.addEventListener('change', shut);
    return () => {
      behind.forEach((element) => element.toggleAttribute('inert', false));
      document.body.style.overflow = before;
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', shut);
    };
  }, [open]);

  return (
    <header className={dark === null ? 'hd' : 'hd dark'} data-ground={dark || undefined}>
      <a className="hd-skip" href="#main">Skip to content</a>
      {open && <div className="hd-dim" onClick={() => setOpen(false)} />}
      <div className="hd-in wrap">
        <a className="hd-brand" href={home}>
          <img src="/images/shimizu-logo.png" width="34" height="34" alt="" />
          Shimizu Technology
        </a>
        <nav className="hd-nav" aria-label="Main">
          {all.map(([href, label]) => <a key={label} href={href}>{label}</a>)}
          <a href="#contact" onClick={goToForm}>Contact</a>
        </nav>
        <a className="hd-call" href={TEL}><span>Call</span><b className="hd-num">{PHONE}</b></a>
        <button ref={button} className="hd-menu" type="button" aria-expanded={open} aria-controls="hd-panel" aria-label="Menu" onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8.5h16M4 15.5h16" />}
          </svg>
        </button>
      </div>
      <nav id="hd-panel" className="hd-panel" aria-label="Menu" hidden={!open} ref={panel}>
        <div className="wrap">
          {all.map(([href, label]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a href="#contact" onClick={(event) => { flushSync(() => setOpen(false)); goToForm(event); }}>Tell us about your project</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={TEL}>Call {PHONE}</a>
        </div>
      </nav>
    </header>
  );
}

export function Footer({ dark = false, short = false }: { dark?: boolean; /** The phone number and email are right above it. */ short?: boolean }) {
  return (
    <footer className={dark ? 'ft dark' : 'ft'}>
      <div className="wrap">
        <div className="ft-in">
          <p><b>Shimizu Technology</b> Built and supported on Guam.</p>
          {!short && <p><a href={TEL}>{PHONE}</a> <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>}
          <nav aria-label="Footer">
            {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
            <a href="/services/care/">Care</a>
            <a href="/shimizu-technology-overview.pdf">Company overview (PDF)</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
