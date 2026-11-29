import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Expand } from 'lucide-react';
import { getProjectPage, projectSlugs, type ProjectSlug } from '../../data/projectPages';
import { contactLink } from '../../lib/contactTopic';
import ResponsiveScreenshot from '../ResponsiveScreenshot';
import SiteFrame from '../marketing/SiteFrame';

const demoLabel = 'Demo data · all names fictional';

type Screen = ReturnType<typeof getProjectPage>['hero'];

function ScreenFigure({ screen, eager = false }: { screen: Screen; eager?: boolean }) {
  const base = `/images/projects/${screen.id}`;
  const isEmployerStill = screen.id === 'payroll-employer';
  const isEmployeeStill = screen.id === 'payroll-employee';
  const fullSize = isEmployerStill ? '/images/payroll/employer-review.webp'
    : isEmployeeStill ? '/images/payroll/employee-home.webp'
    : `${base}-1120.webp`;

  return (
    <figure className="project-screen" data-screen={screen.id} data-paired-phone={screen.pairedPhone || undefined}>
      <a className="project-screen-link" href={fullSize} aria-label={`Open full image of ${screen.title}`}>
        {isEmployerStill ? (
          <picture>
            <source media="(max-width: 580px)" width="390" height="402" srcSet="/images/payroll/employer-review-phone.webp" />
            <img src={fullSize} alt={screen.alt} width={screen.width} height={screen.height} loading="lazy" />
          </picture>
        ) : isEmployeeStill ? (
          <img src={fullSize} alt={screen.alt} width={screen.width} height={screen.height} loading="lazy" />
        ) : (
          <ResponsiveScreenshot image={screen.demo ? { ...screen, alt: screen.alt + '. ' + demoLabel } : screen} base={base} sizes={eager
            ? '(min-width: 1200px) 1120px, 92vw'
            : screen.pairedPhone ? '(min-width: 790px) 236px, 45vw' : '(min-width: 790px) 50vw, 92vw'} eager={eager} />
        )}
        <span className="project-screen-expand" aria-hidden="true"><Expand size={16} /></span>
      </a>
      <figcaption>
        <strong>{screen.title}.</strong> {screen.caption}
        {screen.demo && <span className="project-screen-demo">{demoLabel}</span>}
      </figcaption>
    </figure>
  );
}

export default function ProjectPage({ slug, workUrl = '/work/' }: { slug: ProjectSlug; workUrl?: string }) {
  const project = getProjectPage(slug);
  const { facts } = project;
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
          <div><dt>Client</dt><dd>{facts.client}</dd></div>
          <div><dt>Type</dt><dd>{facts.type}</dd></div>
          <div><dt>Status</dt><dd>{facts.status}</dd></div>
          <div><dt>Link</dt><dd><a href={facts.link.href}>{facts.link.label} <ArrowUpRight size={15} aria-hidden="true" /></a></dd></div>
        </dl>
      </section>

      <section className="project-section" aria-labelledby="project-outcomes">
        <div className="project-container project-outcomes">
          <div>
            <h2 className="marketing-heading" id="project-outcomes">What we built for them</h2>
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
            {project.screens.map((screen) => <ScreenFigure key={screen.id} screen={screen} />)}
          </div>
          {project.galleryNote && <p className="project-gallery-note">{project.galleryNote}</p>}
        </div>
      </section>

      <section className="project-section project-more" aria-labelledby="project-more">
        <div className="project-container">
          <div className="marketing-section-top">
            <h2 className="marketing-heading" id="project-more">More projects</h2>
            <a href="/work/" className="marketing-link">Browse all work <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="story-grid">
            {projectSlugs.filter((other) => other !== slug).map((other) => {
              const related = getProjectPage(other);
              return (
                <article className="story-card" key={other}>
                  <div className="story-media">
                    <ResponsiveScreenshot image={related.hero} base={`/images/projects/${related.hero.id}`}
                      sizes="(min-width: 1000px) 360px, (min-width: 691px) 46vw, 92vw" />
                  </div>
                  <div className="story-copy">
                    <h3>{related.name}</h3>
                    <p className="story-outcome">{related.facts.type}</p>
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
    </SiteFrame>
  );
}
