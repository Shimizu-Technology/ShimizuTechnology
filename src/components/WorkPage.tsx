import { useEffect, useState } from 'react';
import Projects from './Projects';
import WorkCard from './WorkCard';
import SiteFrame from './marketing/SiteFrame';
import InquiryBand from './marketing/InquiryBand';
import useInitialHashScroll from '../hooks/useInitialHashScroll';
import { otherWork, tools, work } from '../data/work';
import { resolveWorkFilter, workFilters, type WorkFilter } from '../lib/workFilter';

const matches = ({ categories }: { categories: readonly WorkFilter[] }, filter: WorkFilter) => filter === 'all' || categories.includes(filter);

/** An address can name one project. If its own filter would hide it, show everything. */
function readFilter(): WorkFilter {
  const { search, hash } = window.location;
  const filter = resolveWorkFilter(new URLSearchParams(search).get('type'));
  const anchored = otherWork.find(({ id }) => '#' + id === hash)
    ?? work.find(({ id, anchorAlias }) => '#' + id === hash || (anchorAlias && '#' + anchorAlias === hash));
  return anchored && !matches(anchored, filter) ? 'all' : filter;
}

export default function WorkPage() {
  const [filter, setFilter] = useState<WorkFilter>('all');

  useEffect(() => {
    const restoreFilter = () => setFilter(readFilter());
    restoreFilter();
    window.addEventListener('popstate', restoreFilter);
    return () => window.removeEventListener('popstate', restoreFilter);
  }, []);

  useInitialHashScroll();

  function selectFilter(next: WorkFilter) {
    if (next === filter) return;
    const url = new URL(window.location.href);
    if (next === 'all') url.searchParams.delete('type');
    else url.searchParams.set('type', next);
    url.hash = '';
    window.history.pushState(null, '', url);
    setFilter(next);
  }

  const gallery = work.filter((project) => matches(project, filter));
  const more = otherWork.filter((project) => matches(project, filter));
  const showTools = filter === 'all' || filter === 'our-products';
  const count = gallery.length + more.length + (showTools ? tools.length : 0);

  return (
    <SiteFrame pathname="/work/">
      <section className="work-intro">
        <div className="site-container">
          <p className="marketing-label">Portfolio</p>
          <h1 className="hero-title">What Guam teams do with our software.</h1>
          <p className="section-intro">Explore the websites, business software, and event tools we build for Guam teams, along with our own products.</p>
        </div>
      </section>

      <section id="projects" className="site-section work-gallery" aria-labelledby="work-gallery-title">
        <div className="site-container">
          <h2 id="work-gallery-title" className="sr-only">Browse projects</h2>
          <div className="work-controls">
            <div className="work-filters" role="group" aria-label="Filter projects by type">
              {workFilters.map(({ id, label }) => (
                <button key={id} type="button" aria-pressed={id === filter} onClick={() => selectFilter(id)}>{label}</button>
              ))}
            </div>
            <p className="work-count" role="status">{count} {count === 1 ? 'project' : 'projects'}</p>
          </div>
          <div className="story-grid work-grid">
            {gallery.map((project) => <WorkCard key={project.id} project={project} />)}
          </div>
          <Projects more={more} showTools={showTools} />
        </div>
      </section>

      <div id="contact" className="scroll-mt-20"><InquiryBand title="What are you working on?" topic="general" label="Tell our team about your project" /></div>
    </SiteFrame>
  );
}
