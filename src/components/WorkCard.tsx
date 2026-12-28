import type { WorkProject } from '../data/work';

export default function WorkCard({ project, anchors = false, heading: Heading = 'h3' }: { project: WorkProject; anchors?: boolean; heading?: 'h3' | 'h4' }) {
  const { id, title, outcome, page, past, anchorAlias } = project;
  return (
    <article id={anchors ? id : undefined} className="card">
      {anchors && anchorAlias && <span className="anchor" id={anchorAlias} />}
      <img src={`/images/work/${id}.webp`} width="780" height="585" alt={page.cardAlt} loading="lazy" decoding="async" />
      <div>
        <Heading><a href={`/work/${id}/`}><span className="sr-only">See the project for </span>{title}</a></Heading>
        <p>{outcome}</p>
        {past && <p className="card-status">Past event</p>}
      </div>
    </article>
  );
}
