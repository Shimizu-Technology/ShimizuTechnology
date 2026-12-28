import type { ReactNode } from 'react';
import { DEMO_DATA_LABEL, getProjectPage, type ProjectSlug, type Screen } from '../../data/projectPages';
import { work } from '../../data/work';
import Approvals from '../demos/Approvals';
import CheckIn from '../demos/CheckIn';
import Foursome from '../demos/Foursome';
import Kiosk from '../demos/Kiosk';
import Languages from '../demos/Languages';
import Phrases from '../demos/Phrases';
import RecipeScale from '../demos/RecipeScale';
import Scanner from '../demos/Scanner';
import InquiryBand from '../InquiryBand';
import SiteFrame from '../SiteFrame';
import WorkCard from '../WorkCard';

/** The piece of each project a visitor can try. HåfaPass has its own full-width scanner. */
const live: Partial<Record<ProjectSlug, ReactNode>> = {
  'marianas-open': <Languages start={0} />,
  'aire-services': <Kiosk />,
  'giaa-golf-tournament': <Foursome />,
  hafagolf: <CheckIn />,
  hafagpt: <Phrases />,
  'hafa-recipes': <RecipeScale />,
};

function Picture({ screen, eager = false }: { screen: Screen; eager?: boolean }) {
  const { file, width, height, title, caption, alt, demo } = screen;
  return (
    <figure>
      <img src={`/images/work/${file}.webp`.replace('/work/../', '/')} width={width} height={height} loading={eager ? 'eager' : 'lazy'} decoding="async" alt={demo ? `${alt}. ${DEMO_DATA_LABEL}` : alt} />
      <figcaption><b>{title}</b> {caption}</figcaption>
    </figure>
  );
}

export default function ProjectPage({ slug, workUrl = '/work/' }: { slug: ProjectSlug; workUrl?: string }) {
  const project = getProjectPage(slug);
  const { facts, picture, quote, screens } = project;
  const ours = project.ownProduct || project.ourSchool;

  const intro = (
    <>
      <nav aria-label="Breadcrumb"><a className="lk" href={workUrl} id="project-back">All work</a></nav>
      <h1 id="project-title">{project.name}</h1>
      {slug === 'hafaloha-orders' && <p className="huge"><strong>850+</strong> VIP orders at one concert, 100% fulfilled</p>}
      <p>{project.description}</p>
      {project.tryIt && <p className="try-it">{project.tryIt}</p>}
    </>
  );

  return (
    <SiteFrame topic={project.topic} pathname={`/work/${slug}/`} ground={project.ground}>
      {slug === 'hafapass' ? <Scanner link={<a className="lk" href={facts.link!.href}>{facts.link!.label}</a>}>{intro}</Scanner> : (
        <section className="lead lead-split lead-project" aria-labelledby="project-title">
          <div className="wrap">
            <div>{intro}</div>
            {live[slug]}
            {picture && <Picture screen={picture} eager />}
            {slug === 'hafaloha-orders' && <img className="bleed" src="/images/work/musubi.webp" width="1180" height="560" alt="Three kinds of Hafaloha musubi from the ordering page" />}
          </div>
        </section>
      )}

      <section className="facts" aria-label="Project facts">
        <dl className="wrap">
          <div><dt>{project.ourSchool ? 'School' : project.ownProduct ? 'Owner' : 'Client'}</dt><dd>{facts.client}</dd></div>
          <div><dt>Type</dt><dd>{facts.type}</dd></div>
          <div><dt>Status</dt><dd>{facts.status}</dd></div>
          {facts.link && <div><dt>Link</dt><dd><a href={facts.link.href}>{facts.link.label}</a></dd></div>}
        </dl>
      </section>

      {slug === 'aire-services' && (
        <section className="boss" aria-labelledby="boss-title">
          <div className="wrap">
            <h2 id="boss-title">Now you’re the manager.</h2>
            <Approvals />
          </div>
        </section>
      )}

      <section className="outcomes" aria-labelledby="outcomes-title">
        <div className="wrap">
          <div>
            <h2 id="outcomes-title">{ours ? 'What it does' : 'What changed for them'}</h2>
            {quote && <figure><blockquote>“{quote.words}”</blockquote><figcaption>{quote.attribution}</figcaption></figure>}
          </div>
          <ul>{project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>
        </div>
      </section>

      <section className="screens" aria-labelledby="screens-title">
        <div className="wrap">
          <h2 id="screens-title">The real screens</h2>
          <div className="shots" data-count={screens.length}>{screens.map((screen) => <Picture key={screen.file} screen={screen} />)}</div>
          {screens.some(({ demo }) => demo) && <p className="demo-note">{DEMO_DATA_LABEL}</p>}
        </div>
      </section>

      <InquiryBand title="Building something similar?" topic={project.topic} label="Tell our team about your project">
        {project.contactNote ?? 'Tell us what you have in mind on a free 20-minute call.'}
      </InquiryBand>

      <section className="more" aria-labelledby="more-title">
        <div className="wrap">
          <h2 id="more-title">More projects</h2>
          <div className="cards">{project.related.map((id) => <WorkCard key={id} project={work.find((other) => other.id === id)!} />)}</div>
          <a className="lk" href="/work/">Browse all work</a>
        </div>
      </section>
    </SiteFrame>
  );
}
