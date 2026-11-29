import type React from 'react';
import { ArrowRight, ArrowUpRight, LockKeyhole, Wrench } from 'lucide-react';
import {
  projectGroups,
  internalTools,
  portfolioCounts,
  matchesPortfolioFilter,
  type PortfolioFilter,
  type Project,
  type ProjectStatus,
} from '../data';
import { contactLink } from '../lib/contactTopic';

// Every badge keeps at least 4.5:1 contrast for its small text.
const statusStyles: Record<ProjectStatus, string> = {
  Live: 'bg-emerald-700 text-white',
  'Live pilot': 'bg-teal-700 text-white',
  'Live demo': 'bg-cyan-700 text-white',
  Seasonal: 'bg-[var(--action-primary)] text-white',
  Prototype: 'bg-violet-700 text-white',
  'In development': 'bg-amber-500 text-slate-950',
  'Private deployment': 'bg-indigo-800 text-white',
  'Private pilot': 'bg-indigo-800 text-white',
  Paused: 'bg-slate-600 text-white',
};

function StatusBadge({ status, size = 'md' }: { status: ProjectStatus; size?: 'sm' | 'md' }) {
  return (
    <span className={`font-mono-label inline-block shrink-0 whitespace-nowrap rounded-sm ${size === 'sm' ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1 text-xs'} ${statusStyles[status]}`}>
      {status}
    </span>
  );
}

function PortfolioProjectCard({ project }: { project: Project }) {
  const isPayroll = project.title === 'Cornerstone Payroll';
  const canVisit = Boolean(project.link) && project.status !== 'Paused';
  const isExternal = Boolean(project.link?.startsWith('http'));
  const appStoreLink = project.status !== 'Paused' ? project.appStoreLink : undefined;

  return (
    <article id={project.title === 'AIRE Services' ? 'aire-services' : undefined} className={`portfolio-card group relative rounded-xl border border-slate-200 bg-white p-5 ${canVisit ? 'is-linked' : ''}`}>
      <div className="flex items-start gap-4">
        <div className={`flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg ${project.image ? `border p-2 ${project.logoTileClass || 'border-slate-200 bg-white'}` : `bg-linear-to-br ${project.gradientBg || 'from-slate-700 to-slate-950'} text-white [&_svg]:h-7 [&_svg]:w-7`}`}>
          {project.image ? <img src={project.image} alt="" loading="lazy" decoding="async" width="56" height="56" className="h-full w-full object-contain" /> : project.icon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h4 className="min-w-0 text-base font-bold leading-tight text-slate-950">
              {canVisit && project.link ? (
                <a
                  href={project.link}
                  {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="card-link"
                >
                  {project.title}
                  {isExternal && <span className="sr-only">{isPayroll ? ' sign-in (opens in a new tab)' : ' (opens in a new tab)'}</span>}
                </a>
              ) : project.title}
            </h4>
            {project.status && <StatusBadge status={project.status} size="sm" />}
          </div>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-detail)]">{project.subtitle}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-slate-600">{project.description}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3">
        <div className="flex min-w-0 flex-1 flex-wrap gap-x-2.5 gap-y-1 text-[11px] font-semibold text-slate-600">{project.tags.slice(0, 4).map((tag) => <span key={tag}>{tag}</span>)}</div>
        {project.caseStudyPath && (
          <a
            href={project.caseStudyPath}
            className="text-link relative z-10 inline-flex min-h-11 shrink-0 items-center gap-1 text-xs font-bold text-[var(--accent-detail)]"
          >
            Case study <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only"> for {project.title}</span>
          </a>
        )}
        {isPayroll && (
          <a
            href={contactLink('payroll')}
            className="text-link relative z-10 inline-flex min-h-11 shrink-0 items-center text-xs font-bold text-[var(--accent-detail)]"
          >
            Talk about payroll
          </a>
        )}
        {appStoreLink && (
          <a href={appStoreLink} target="_blank" rel="noopener noreferrer" className="text-link relative z-10 inline-flex min-h-11 shrink-0 items-center gap-1 text-xs font-bold text-[var(--accent-detail)]">
            App Store <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /><span className="sr-only"> for {project.title} (opens in a new tab)</span>
          </a>
        )}
        {canVisit && (isExternal ? <ArrowUpRight className="card-arrow h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" /> : <ArrowRight className="card-arrow h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />)}
        {!project.link && project.status === 'Private deployment' && <LockKeyhole className="h-4 w-4 shrink-0 text-slate-500" aria-label="Private deployment" />}
      </div>
    </article>
  );
}

export default function Projects({
  statusFilter = 'all',
  onResetFilter,
}: {
  statusFilter?: PortfolioFilter;
  onResetFilter?: () => void;
}) {
  const visibleGroups = projectGroups
    .map((group) => ({
      ...group,
      projects: group.projects.filter((project) => matchesPortfolioFilter(project.status, statusFilter)),
    }))
    .filter((group) => group.projects.length > 0);

  const visibleCount = visibleGroups.reduce((sum, group) => sum + group.projects.length, 0);

  return (
    <section id="projects" className="site-section bg-white">
      <div className="site-container">
        <h2 className="marketing-heading mb-4">Project archive</h2>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600" aria-live="polite">
          <p>
            Showing <strong className="text-slate-950">{visibleCount}</strong> of {portfolioCounts.total} projects
          </p>
          {statusFilter !== 'all' && onResetFilter && (
            <button
              type="button"
              onClick={onResetFilter}
              className="text-link inline-flex min-h-11 items-center font-bold text-[var(--accent-detail)] underline underline-offset-4"
            >
              Show all {portfolioCounts.total} projects
            </button>
          )}
        </div>
        <div className="space-y-12">
          {visibleGroups.map((group) => {
            const id = `portfolio-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
            return (
              <section key={group.title} aria-labelledby={id}>
                <div className="grid gap-3 border-b border-slate-300 pb-4 md:grid-cols-[0.8fr_1.2fr] md:items-end">
                  <div className="flex items-center gap-3"><h3 id={id} className="text-xl font-bold text-slate-950">{group.title}</h3><span className="font-mono-label rounded-sm bg-slate-100 px-2 py-1 text-xs text-slate-600">{group.projects.length}</span></div>
                  <p className="text-sm leading-relaxed text-slate-600 md:text-right">{group.description}</p>
                </div>
                <div className="mt-5 grid gap-4 md:grid-cols-2">{group.projects.map((project) => <PortfolioProjectCard key={project.title} project={project} />)}</div>
              </section>
            );
          })}
        </div>

        <div className="mt-12 border-t border-slate-200 pt-10">
          <div className="flex items-center gap-3"><Wrench className="h-5 w-5 text-[var(--accent-detail)]" aria-hidden="true" /><h2 className="text-xl font-bold text-slate-950">Tools we build for ourselves</h2></div>
          <ul className="tools-grid mt-6" style={{ '--tool-columns': Math.min(internalTools.length, 4) } as React.CSSProperties}>
            {internalTools.map((tool) => (
              <li key={tool.title} className="tool-cell relative">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-slate-900">
                    {tool.link ? (
                      <a href={tool.link} {...(tool.link.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="card-link">
                        {tool.title}{tool.link.startsWith('http') && <span className="sr-only"> (opens in a new tab)</span>}
                      </a>
                    ) : tool.title}
                  </h3>
                  {tool.link && (tool.link.startsWith('http') ? <ArrowUpRight className="card-arrow h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" /> : <ArrowRight className="card-arrow h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />)}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{tool.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
