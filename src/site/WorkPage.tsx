import { useEffect, useState } from 'react';
import { resolveWorkFilter, workFilters, type WorkFilter } from '../lib/workFilter';
import Contact from './shared/Contact';
import Header, { Footer } from './shared/Header';
import { alsoBuilt } from './shared/projects';
import Tiles from './Tiles';
import './site.css';
import './inner.css';

const kinds: Record<Exclude<WorkFilter, 'all'>, string[]> = {
  websites: ['aire-services', 'marianas-open', 'code-school-of-guam'],
  'business-software': ['aire-services', 'cornerstone-payroll', 'code-school-of-guam'],
  'events-commerce': ['marianas-open', 'hafaloha-orders', 'hafapass', 'giaa-golf-tournament', 'hafagolf'],
  'our-products': ['hafapass', 'hafagolf', 'hafagpt', 'hafa-recipes', 'tracebuddy', 'hafa-code', 'code-school-of-guam'],
};

/** The old page's five groups. They're one list now, and links to them still lead there. */
const oldGroups = ['business-operations-finance', 'commerce-payments-ordering', 'events-sports', 'ai-education-local-culture', 'civic-membership-community-systems'];

/** Names that older links to this page still use. */
const oldNames: Record<string, string> = { 'golf-for-wishes': 'hafagolf', 'csg-learn': 'code-school-of-guam' };
const wanted = () => { const id = window.location.hash.slice(1); return oldNames[id] ?? id; };

/** An address can name one project. If its own filter would hide it, everything shows. */
function readFilter(): WorkFilter {
  const filter = resolveWorkFilter(new URLSearchParams(window.location.search).get('type'));
  const slug = wanted();
  const hidden = filter !== 'all' && Object.values(kinds).flat().includes(slug) && !kinds[filter].includes(slug);
  return hidden ? 'all' : filter;
}

export default function WorkPage() {
  const [filter, setFilter] = useState<WorkFilter>('all');

  useEffect(() => {
    let frame = 0;
    const restore = () => setFilter(readFilter());
    // After the filter has drawn, so the place it lands on is the final one.
    const land = () => {
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          const slug = wanted();
          if (slug && (slug !== window.location.hash.slice(1) || readFilter() !== 'all')) document.getElementById(slug)?.scrollIntoView();
        });
      });
    };
    restore();
    land();
    window.addEventListener('popstate', restore);
    window.addEventListener('hashchange', land);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('popstate', restore); window.removeEventListener('hashchange', land); };
  }, []);

  function pick(next: WorkFilter) {
    if (next === filter) return;
    const url = new URL(window.location.href);
    if (next === 'all') url.searchParams.delete('type');
    else url.searchParams.set('type', next);
    url.hash = '';
    window.history.pushState(null, '', url);
    setFilter(next);
  }

  const count = filter === 'all' ? 12 : kinds[filter].length;
  return (
    <>
      <Header at="/work/" start="" />
      <main id="main" tabIndex={-1}>
        <section className="open dark" aria-labelledby="top-title">
          <div className="wrap work-in">
            <h1 id="top-title">Twelve projects. <span>Try a demo or compare screens.</span></h1>
            <div id="projects">
              <div className="picks" role="group" aria-label="Show">
                {workFilters.map(({ id, label }) => <button key={id} type="button" aria-pressed={id === filter} onClick={() => pick(id)}>{label}</button>)}
              </div>
              <p className="sr" role="status">{count} projects</p>
              <Tiles slugs={filter === 'all' ? undefined : kinds[filter]} eager={2} />
            </div>
          </div>
        </section>

        <section id="more-projects" className="also" aria-labelledby="also-title">
          {oldGroups.map((group) => <span key={group} id={`portfolio-${group}`} />)}
          <div id="work-tools" className="wrap">
            <h2 id="also-title">Also built</h2>
            <ul>
              {alsoBuilt.map(([id, name, text, href]) => (
                <li key={id} id={id}>
                  <h3>{href ? <a href={href}>{name}</a> : name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Contact topic="general" short prices="/services/#prices" />
      </main>
      <Footer short />
    </>
  );
}
