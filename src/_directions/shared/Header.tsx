import { useEffect, useRef, useState } from 'react';
import { EMAIL, PHONE, TEL } from './facts';

const links = [
  ['/work/', 'Work'], ['/services/', 'Services'], ['/payroll/', 'Payroll'], ['/events/', 'Events'],
] as const;

/** Moves to the form on this page and focuses the first empty field, so a half-written note is never lost. */
export function goToForm(event: React.MouseEvent) {
  const form = document.querySelector<HTMLFormElement>('#contact form');
  if (!form) return;
  event.preventDefault();
  document.getElementById('contact')?.scrollIntoView();
  const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-field]')];
  (fields.find((field) => !field.value.trim()) ?? fields[0])?.focus({ preventScroll: true });
}

export default function Header({ home }: { home: string }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const all = [...links, [`${home}#about`, 'About']] as const;

  // The header takes the ground of the section under its middle line.
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const sections = document.querySelectorAll('.dark:not(.hd)');
    if (!sections.length) return;
    let watcher: IntersectionObserver;
    const watch = () => {
      watcher?.disconnect();
      const under = new Set<Element>();
      watcher = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => { if (isIntersecting) under.add(target); else under.delete(target); });
        setDark(under.size > 0);
      }, { rootMargin: `-34px 0px -${window.innerHeight - 36}px 0px` });
      sections.forEach((section) => watcher.observe(section));
    };
    watch();
    window.addEventListener('resize', watch);
    return () => { watcher.disconnect(); window.removeEventListener('resize', watch); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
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
      document.body.style.overflow = before;
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', shut);
    };
  }, [open]);

  return (
    <header className={dark ? 'hd dark' : 'hd'}>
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
          <a href="#contact" onClick={(event) => { setOpen(false); goToForm(event); }}>Tell us about your project</a>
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
          <p><b>Shimizu Technology</b> Built and supported in Guam.</p>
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
