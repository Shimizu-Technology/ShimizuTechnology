import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Expand } from 'lucide-react';
import { DEMO_DATA_LABEL, getProjectPage, projectScreenAlt, projectSlugs, type ProjectSlug } from '../../data/projectPages';
import { contactLink } from '../../lib/contactTopic';
import ProjectCardMedia from '../ProjectCardMedia';
import ResponsiveScreenshot from '../ResponsiveScreenshot';
import SiteFrame from '../marketing/SiteFrame';

type Screen = ReturnType<typeof getProjectPage>['hero'];

function ScreenFigure({ screen, eager = false }: { screen: Screen; eager?: boolean }) {
  const base = `/images/projects/${screen.id}`;
  const alt = projectScreenAlt(screen);
  const sizes = eager || screen.layout === 'wide' || screen.id === 'marianas-calendar'
    ? '(min-width: 1200px) 1120px, 92vw'
    : screen.pairedPhone || screen.layout === 'phone' ? '(min-width: 540px) 236px, 45vw' : '(min-width: 790px) 50vw, 92vw';
  const isEmployerStill = screen.id === 'payroll-employer';
  const isEmployeeStill = screen.id === 'payroll-employee';
  const fullSize = isEmployerStill ? '/images/payroll/employer-review.webp'
    : isEmployeeStill ? '/images/payroll/employee-home.webp'
    : `${base}-1120.webp`;

  return (
    <figure className="project-screen" data-screen={screen.id} data-paired-phone={screen.pairedPhone || undefined} data-layout={screen.layout}>
      <a className="project-screen-link" href={fullSize} aria-label={`Open full image of ${screen.title}`}>
        {isEmployerStill ? (
          <picture>
            <source media="(max-width: 580px)" width="390" height="402" srcSet="/images/payroll/employer-review-phone.webp" />
            <img src={fullSize} alt={alt} width={screen.width} height={screen.height} loading="lazy" />
          </picture>
        ) : isEmployeeStill ? (
          <img src={fullSize} alt={alt} width={screen.width} height={screen.height} loading="lazy" />
        ) : (
          <ResponsiveScreenshot image={{ ...screen, alt }} base={base} sizes={sizes} eager={eager} />
        )}
        <span className="project-screen-expand" aria-hidden="true"><Expand size={16} /></span>
      </a>
      <figcaption>
        <strong>{screen.title}.</strong> {screen.caption}
        {screen.demo && <span className="project-screen-demo">{DEMO_DATA_LABEL}</span>}
      </figcaption>
    </figure>
  );
}

export default function ProjectPage({ slug, workUrl = '/work/' }: { slug: ProjectSlug; workUrl?: string }) {
  const project = getProjectPage(slug);
  const { facts } = project;
  const relatedSlugs = recommendedProjects[slug] ?? projectSlugs.filter((other) => other !== slug).slice(0, 3);
  return (
    <SiteFrame topic={project.topic} pathname={`/work/${slug}/`}>
      <section className="project-hero" aria-labelledby="project-title">
        <div className="project-container">
          <nav aria-label="Breadcrumb">
            <a className="marketing-link" href={workUrl} id="project-back"><ArrowLeft size={16} aria-hidden="true" /> All work</a>
          </nav>
          <div className="project-lead">
            <p className="marketing-label">{project.category}</p>
            <h1 id="project-title">{project.name}</h1>
            <p className="marketing-lede">{project.description}</p>
          </div>
          <ScreenFigure screen={project.hero} eager />
        </div>
      </section>

      <section className="project-facts" aria-label="Project facts">
        <dl className="project-container">
          <div><dt>{project.ourSchool ? 'School' : project.ownProduct ? 'Owner' : 'Client'}</dt><dd>{facts.client}</dd></div>
          <div><dt>Type</dt><dd>{facts.type}</dd></div>
          <div><dt>Status</dt><dd>{facts.status}</dd></div>
          {facts.link && <div><dt>Link</dt><dd><a href={facts.link.href}>{facts.link.label} <ArrowUpRight size={15} aria-hidden="true" /></a></dd></div>}
        </dl>
      </section>

      <section className="project-section" aria-labelledby="project-outcomes">
        <div className="project-container project-outcomes">
          <div>
            <h2 className="marketing-heading" id="project-outcomes">{project.ownProduct || project.ourSchool ? 'What we built' : 'What we built for them'}</h2>
            {project.quote && (
              <figure className="project-quote">
                <blockquote>“{project.quote.words}”</blockquote>
                <figcaption>{project.quote.attribution}</figcaption>
              </figure>
            )}
          </div>
          <ul role="list">
            {project.outcomes.map((outcome) => <li key={outcome}><Check size={19} aria-hidden="true" />{outcome}</li>)}
          </ul>
        </div>
      </section>

      <section className="project-section project-gallery" aria-labelledby="project-gallery">
        <div className="project-container">
          <h2 className="marketing-heading" id="project-gallery">Project screens</h2>
          <div className={`project-screens project-screens-${slug}`}>
            {project.screens.map((screen) => Array.isArray(screen) ? (
              <div className="project-phone-row" key={screen[0].id}>
                {screen.map((phone) => <ScreenFigure key={phone.id} screen={phone} />)}
              </div>
            ) : <ScreenFigure key={screen.id} screen={screen} />)}
          </div>
        </div>
      </section>

      <section className="project-section project-contact" aria-labelledby="project-contact">
        <div className="project-container">
          <div>
            <h2 className="marketing-heading" id="project-contact">Building something similar?</h2>
            <p>{project.contactNote ?? 'Tell us what you have in mind on a free 20-minute call.'}</p>
          </div>
          <a className="button-primary" href={contactLink(project.topic)}>
            Tell our team about your project <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="project-section project-more" aria-labelledby="project-more">
        <div className="project-container">
          <div className="marketing-section-top">
            <h2 className="marketing-heading" id="project-more">More projects</h2>
            <a href="/work/" className="marketing-link">Browse all work <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="story-grid">
            {relatedSlugs.map((other) => {
              const related = getProjectPage(other);
              return (
                <article className="story-card" key={other}>
                  <ProjectCardMedia slug={other} sizes="(min-width: 1000px) 360px, 46vw" />
                  <div className="story-copy">
                    <h3>{related.name}</h3>
                    <p className="story-outcome">{related.facts.type}</p>
                    {related.hero.demo && <p className="story-demo">{DEMO_DATA_LABEL}</p>}
                    <a className="marketing-link story-link" href={`/work/${other}/`}>
                      See the project<span className="sr-only"> for {related.name}</span><ArrowRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}

const recommendedProjects: Partial<Record<ProjectSlug, [ProjectSlug, ProjectSlug, ProjectSlug]>> = {
  hafagolf: ['giaa-golf-tournament', 'marianas-open', 'hafapass'],
  'giaa-golf-tournament': ['hafagolf', 'marianas-open', 'hafapass'],
  hafapass: ['hafagolf', 'hafaloha-orders', 'giaa-golf-tournament'],
  'hafa-code': ['code-school-of-guam', 'hafagpt', 'tracebuddy'],
  hafagpt: ['code-school-of-guam', 'hafa-code', 'hafa-recipes'],
  'hafa-recipes': ['tracebuddy', 'hafagpt', 'hafa-code'],
  tracebuddy: ['hafa-recipes', 'hafa-code', 'hafagpt'],
  'code-school-of-guam': ['hafa-code', 'hafagpt', 'aire-services'],
};
