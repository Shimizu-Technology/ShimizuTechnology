import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { internalTools, type Project } from '../data';

const legacyAnchors = [
  'business-operations-finance',
  'commerce-payments-ordering',
  'events-sports',
  'ai-education-local-culture',
  'civic-membership-community-systems',
];

function ProjectEntry({ project }: { project: Project }) {
  const href = project.projectPath ?? project.link;

  return (
    <article id={project.id} className="project-entry">
      <div>
        <h3>{href ? <a className="card-link" href={href}>{project.title} {project.projectPath ? <ArrowRight size={14} aria-hidden="true" /> : <ArrowUpRight size={14} aria-hidden="true" />}</a> : project.title}</h3>
        <p>{project.description}</p>
        {project.appStoreLink && <a className="marketing-link project-secondary-link" href={project.appStoreLink}>App Store <span className="sr-only">for {project.title}</span></a>}
      </div>
      {project.status && project.status !== 'Live' && <span className="project-status">{project.status}</span>}
    </article>
  );
}

export default function Projects({ more, showTools }: { more: Project[]; showTools: boolean }) {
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
