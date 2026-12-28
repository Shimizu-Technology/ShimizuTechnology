import { useEffect, useRef, useState } from 'react';
import { PHONE, TEL } from '../data/contact';
import { contactLink, type ContactTopicSlug } from '../lib/contactTopic';

const links = [
  { href: '/services/', label: 'Services' },
  { href: '/work/', label: 'Work' },
  { href: '/payroll/', label: 'Payroll' },
  { href: '/events/', label: 'Events' },
  { href: '/#about', label: 'About' },
];

export default function Header({ topic = 'general', pathname }: { topic?: ContactTopicSlug; pathname: string }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const desktopRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const talkHref = contactLink(topic);
  const currentState = (href: string) => (pathname === href
    ? 'page' as const
    : pathname.startsWith(href) ? 'location' as const : undefined);

  // Growing past the phone layout closes the menu and keeps the same link focused.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 960px)');
    const closeOnDesktop = () => {
      if (!desktop.matches) return;
      const focused = document.activeElement?.getAttribute('href');
      setOpen(false);
      requestAnimationFrame(() => {
        const items = [...(desktopRef.current?.querySelectorAll('a') ?? [])];
        (items.find((link) => link.getAttribute('href') === focused) ?? items[0])?.focus({ preventScroll: true });
      });
    };
    closeOnDesktop();
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const priorOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menuRef.current?.querySelector('a')?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
      if (event.key !== 'Tab') return;
      const items = [buttonRef.current!, ...(menuRef.current?.querySelectorAll('a') ?? [])];
      const [first, last] = [items[0], items[items.length - 1]];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = priorOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const follow = (href: string) => {
    setOpen(false);
    if (href === '/#about' && pathname === '/') {
      requestAnimationFrame(() => document.getElementById('about-title')?.focus({ preventScroll: true }));
    }
  };

  return (
    <>
      <header className="site-header">
        <nav className="wrap header-bar" aria-label="Main navigation">
          <a href="/" aria-label="Shimizu Technology home" className="brand">
            <img src="/images/shimizu-logo.png" alt="" width="36" height="36" className="company-logo" />
            <span>Shimizu <span>Technology</span></span>
          </a>
          <div ref={desktopRef} className="header-links">
            {links.map(({ href, label }) => <a key={href} href={href} aria-current={currentState(href)}>{label}</a>)}
          </div>
          <a href={talkHref} aria-current={currentState('/contact/')} className="talk" onClick={() => setOpen(false)}>Let’s talk</a>
          <button
            ref={buttonRef} type="button" className="menu-toggle" aria-label="Toggle menu"
            aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </nav>
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="menu" hidden={!open} ref={menuRef}>
          <div className="wrap">
            {links.map(({ href, label }) => <a key={href} href={href} aria-current={currentState(href)} onClick={() => follow(href)}>{label}</a>)}
            <a href={talkHref} onClick={() => follow(talkHref)}>Start a conversation</a>
            <a href={TEL} className="menu-call">Call {PHONE}</a>
          </div>
        </nav>
      </header>
      {open && <button type="button" tabIndex={-1} className="backdrop" onClick={() => { setOpen(false); buttonRef.current?.focus(); }} aria-label="Close menu" />}
    </>
  );
}
