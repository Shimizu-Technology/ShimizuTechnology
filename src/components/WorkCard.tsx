import { ArrowRight } from 'lucide-react';
import type { WorkCardData } from '../data/work';

export default function WorkCard({ project, home = false }: { project: WorkCardData; home?: boolean }) {
  const { cardImage } = project;
  const mark = typeof cardImage === 'string' ? undefined : cardImage;
  const image = mark ? undefined : `/images/work/${cardImage}`;
  const href = project.caseStudyPath ?? project.link;

  return (
    <article id={home ? undefined : project.id} className="story-card">
      <div className={mark ? 'story-media story-media-mark' : 'story-media'}>
        {mark ? (
          <img src={mark.src} width={mark.width} height={mark.height} alt={project.alt} loading="lazy" decoding="async" />
        ) : (
          <img
            src={`${image}-560.webp`}
            srcSet={`${image}-560.webp 560w, ${image}-1120.webp 1120w`}
            sizes={home
              ? '(min-width: 1240px) 376px, (min-width: 991px) 31vw, (min-width: 691px) 46vw, 92vw'
              : '(min-width: 1240px) 566px, (min-width: 691px) 46vw, 92vw'}
            alt={project.alt} width={1120} height={700} loading="lazy" decoding="async"
          />
        )}
      </div>
      <div className="story-copy">
        <div className="story-meta">
          <p className="marketing-label">{project.category}</p>
          {project.imageLabel && <p className="story-image-label">{project.imageLabel}</p>}
        </div>
        <h3>{project.title}</h3>
        <p className="story-outcome">{project.outcome}</p>
        {!home && project.statusLabel && <p className="story-status">{project.statusLabel}</p>}
        <a className="marketing-link story-link" href={href}>{project.linkLabel} <ArrowRight size={16} aria-hidden="true" /></a>
      </div>
    </article>
  );
}
