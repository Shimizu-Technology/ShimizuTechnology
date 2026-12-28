import { useEffect, useRef, useState } from 'react';

const links = [
  ['/services/', 'Services'], ['/work/', 'Work'], ['/payroll/', 'Payroll'], ['/events/', 'Events'], ['#about', 'About'],
] as const;

/** Moves to the form on this page and focuses the first empty field, so a half-written note is never lost. */
export function goToForm(event: React.MouseEvent) {
  const form = document.querySelector<HTMLFormElement>('#contact form');
  if (!form) return;
  event.preventDefault();
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('contact')?.scrollIntoView({ behavior: calm ? 'instant' : 'smooth' });
  const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-field]')];
  (fields.find((field) => !field.value.trim()) ?? fields[0])?.focus({ preventScroll: true });
}

export default function Header({ home }: { home: string }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector('a')?.focus();
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);

  return (
    <header className="hd">
      <div className="hd-in wrap">
        <a className="hd-brand" href={home}>
          <img src="/images/shimizu-logo.png" width="36" height="36" alt="" />
          <span>Shimizu Technology</span>
        </a>
        <nav className="hd-nav" aria-label="Main">
          {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="hd-talk" href="#contact" onClick={goToForm}>Let’s talk</a>
        <button ref={button} className="hd-menu" type="button" aria-expanded={open} aria-controls="hd-panel"
          aria-label="Menu" onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </div>
      <nav id="hd-panel" className="hd-panel wrap" aria-label="Menu" hidden={!open} ref={panel}>
        {links.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
    </header>
  );
}
