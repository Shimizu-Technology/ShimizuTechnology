import { ArrowUpRight } from 'lucide-react';
import { internalTools, type Project } from '../data';

const legacyAnchors = [
  'business-operations-finance',
  'commerce-payments-ordering',
  'events-sports',
  'ai-education-local-culture',
  'civic-membership-community-systems',
];

function ProjectEntry({ project, archive = false }: { project: Project; archive?: boolean }) {
  const href = archive
    ? undefined
    : project.caseStudyPath ?? project.link;

  return (
    <article id={project.id} className="project-entry">
      <div>
        <h3>{href ? <a className="card-link" href={href}>{project.title} <ArrowUpRight size={14} aria-hidden="true" /></a> : project.title}</h3>
        <p>{project.description}</p>
        {!archive && project.appStoreLink && <a className="marketing-link project-secondary-link" href={project.appStoreLink}>App Store <span className="sr-only">for {project.title}</span></a>}
      </div>
      {project.status && project.status !== 'Live' && <span className="project-status">{project.status}</span>}
    </article>
  );
}

export default function Projects({ more, archive, showTools }: { more: Project[]; archive: Project[]; showTools: boolean }) {
  return (
    <>
      {more.length > 0 && (
        <section className="work-more" aria-labelledby="more-projects">
          {legacyAnchors.map((anchor) => <span key={anchor} id={`portfolio-${anchor}`} className="work-legacy-anchor" />)}
          <h2 id="more-projects" className="marketing-heading">More projects</h2>
          <div className="project-list">
            {more.map((project) => <ProjectEntry key={project.id} project={project} />)}
          </div>
        </section>
      )}
      {archive.length > 0 && (
        <section aria-labelledby="work-archive-title">
          <h2 id="work-archive-title" className="sr-only">Project archive</h2>
          <details className="work-archive" open={archive.some(({ id }) => '#' + id === window.location.hash) || undefined}>
            <summary>Project archive <span>({archive.length})</span></summary>
            <div className="project-list">
              {archive.map((project) => <ProjectEntry key={project.id} project={project} archive />)}
            </div>
          </details>
        </section>
      )}
      {showTools && (
        <section className="work-more" aria-labelledby="work-tools">
          <h2 id="work-tools">Tools we build for ourselves</h2>
          <ul className="project-list" role="list">
            {internalTools.map((tool) => (
              <li key={tool.title} className="project-entry work-tool">
                <div>
                  <h3>{tool.link ? <a className="card-link" href={tool.link}>{tool.title} <ArrowUpRight size={14} aria-hidden="true" /></a> : tool.title}</h3>
                  <p>{tool.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
