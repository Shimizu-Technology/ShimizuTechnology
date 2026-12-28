import { useEffect, useState } from 'react';
import useInitialHashScroll from '../../hooks/useInitialHashScroll';
import { DEMO_DATA_LABEL } from '../../data/projectPages';
import { otherWork, tools, work } from '../../data/work';
import { resolveWorkFilter, workFilters, type WorkFilter } from '../../lib/workFilter';
import InquiryBand from '../InquiryBand';
import { Key } from '../Key';
import SiteFrame from '../SiteFrame';
import WorkCard from '../WorkCard';

/** Older links to the Work page name these sections. */
const legacyAnchors = [
  'portfolio-business-operations-finance', 'portfolio-commerce-payments-ordering', 'portfolio-events-sports',
  'portfolio-ai-education-local-culture', 'portfolio-civic-membership-community-systems',
];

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

  const shown = work.filter((project) => matches(project, filter));
  const clients = shown.filter(({ page }) => !page.ownProduct && !page.ourSchool);
  const ours = shown.filter(({ page }) => page.ownProduct || page.ourSchool);
  const more = otherWork.filter((project) => matches(project, filter));
  const showTools = filter === 'all' || filter === 'our-products';
  const count = shown.length + more.length + (showTools ? tools.length : 0);

  return (
    <SiteFrame pathname="/work/">
      <section className="lead">
        <div className="wrap">
          <h1>What Guam teams do with our software.</h1>
          <p>They check people in, take orders, clock hours and run payroll. The rest are products we make and run ourselves.</p>
        </div>
      </section>

      <section id="projects" className="work" aria-labelledby="work-title">
        <div className="wrap">
          <h2 id="work-title" className="sr-only">Browse projects</h2>
          <div className="filters" role="group" aria-label="Filter projects by type">
            {workFilters.map(({ id, label }) => (
              <Key key={id} aria-pressed={id === filter} onClick={() => selectFilter(id)}>{label}</Key>
            ))}
          </div>
          <p className="work-count"><span role="status">{count} projects</span> <span>Screens show demo data. {DEMO_DATA_LABEL.split('. ')[1]}</span></p>

          {(clients.length > 0 || more.length > 0) && <h3 className="group-title">For Guam teams</h3>}
          <div className="cards cards-big">
            {clients.map((project) => <WorkCard key={project.id} project={project} anchors heading="h4" />)}
          </div>
          {legacyAnchors.map((anchor) => <span key={anchor} id={anchor} className="anchor" />)}
          {more.length > 0 && (
            <ul className="rows">
              {more.map(({ id, title, description, link }) => (
                <li key={id} id={id}><h4>{link ? <a href={link}>{title}</a> : title}</h4><p>{description}</p></li>
              ))}
            </ul>
          )}

          {ours.length > 0 && <h3 className="group-title">Our own products, and our school</h3>}
          <div className="cards">
            {ours.map((project) => <WorkCard key={project.id} project={project} anchors heading="h4" />)}
          </div>

          {showTools && <>
            <h3 className="group-title">Tools we made for ourselves</h3>
            <ul className="rows">
              {tools.map(({ title, description, link }) => <li key={title}><h4><a href={link}>{title}</a></h4><p>{description}</p></li>)}
            </ul>
          </>}
        </div>
      </section>

      <div id="contact"><InquiryBand title="What are you working on?" topic="general" label="Tell our team about your project" /></div>
    </SiteFrame>
  );
}
