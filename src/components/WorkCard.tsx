import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { WorkCardData } from '../data/work';
import ResponsiveScreenshot from './ResponsiveScreenshot';

export default function WorkCard({ project, home = false }: { project: WorkCardData; home?: boolean }) {
  const { cardImage } = project;
  const image = typeof cardImage === 'string'
    ? { id: cardImage, width: 1120, height: 700, alt: project.alt ?? '' }
    : 'id' in cardImage ? cardImage : undefined;
  const Icon = project.projectPath ? ArrowRight : ArrowUpRight;

  return (
    <article id={home ? undefined : project.id} className="story-card">
      {image ? (
        <div className="story-media">
          <ResponsiveScreenshot
            image={image}
            base={`/images/${typeof cardImage === 'string' ? 'work' : 'projects'}/${image.id}`}
            sizes={home
              ? '(min-width: 1240px) 376px, (min-width: 991px) 31vw, (min-width: 691px) 46vw, 92vw'
              : '(min-width: 1240px) 566px, (min-width: 691px) 46vw, 92vw'}
          />
        </div>
      ) : typeof cardImage === 'object' && 'src' in cardImage && (
        <div className="story-media story-media-mark">
          <img src={cardImage.src} width={cardImage.width} height={cardImage.height}
            alt={project.alt} loading="lazy" decoding="async" />
        </div>
      )}
      <div className="story-copy">
        <p className="marketing-label">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="story-outcome">{project.outcome}</p>
        {!home && project.statusLabel && <p className="story-status">{project.statusLabel}</p>}
        <a className="marketing-link story-link" href={project.projectPath ?? project.link}>
          {project.linkLabel}{project.projectPath && <span className="sr-only"> for {project.title}</span>} <Icon size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
