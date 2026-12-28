import { ArrowRight } from 'lucide-react';
import { DEMO_DATA_LABEL } from '../data/projectPages';
import type { WorkProject } from '../data/work';
import ProjectCardMedia from './ProjectCardMedia';

export default function WorkCard({ project, home = false }: { project: WorkProject; home?: boolean }) {
  return (
    <article id={home ? undefined : project.id} className="story-card">
      {!home && project.anchorAlias && <span className="work-legacy-anchor" id={project.anchorAlias} />}
      <ProjectCardMedia slug={project.id} sizes={home
        ? '(min-width: 1240px) 376px, (min-width: 991px) 31vw, (min-width: 691px) 46vw, 92vw'
        : '(min-width: 1240px) 566px, (min-width: 691px) 46vw, 92vw'} />
      <div className="story-copy">
        <p className="marketing-label">{project.page.category}</p>
        <h3>{project.title}</h3>
        <p className="story-outcome">{project.outcome}</p>
        {!home && project.past && <p className="story-status">Past event</p>}
        {project.page.hero.demo && <p className="story-demo">{DEMO_DATA_LABEL}</p>}
        <a className="marketing-link story-link" href={`/work/${project.id}/`}>
          See the project<span className="sr-only"> for {project.title}</span> <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
