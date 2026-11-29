import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Phone } from 'lucide-react';
import { contactLink } from '../../lib/contactTopic';
import { resolveWorkFilter } from '../../lib/workFilter';
import { caseStudies, caseStudyOrder, type CaseStudyData, type CaseStudySlug } from '../../data/caseStudies';
import type { CaseStudyMedia } from '../../data/caseStudyMedia';
import CaseStudyHeader from './CaseStudyHeader';
import CaseStudyFooter from './CaseStudyFooter';

function MediaFigure({ media, eager = false }: { media: CaseStudyMedia; eager?: boolean }) {
  const sizes = eager ? '(min-width: 1240px) 1160px, 92vw' : '(min-width: 960px) 53vw, 92vw';

  return (
    <figure className={media.portrait ? 'cs-figure cs-figure-portrait' : 'cs-figure'}>
      <div className="cs-media-frame">
        <div className={media.dark ? 'cs-media-bar cs-media-bar-dark' : 'cs-media-bar'}>
          <strong>{media.title}</strong>
          {media.label && <span>{media.label}</span>}
        </div>
        <picture>
          {media.mobile && <source media="(max-width: 580px)" srcSet={media.mobile.srcSet ?? media.mobile.src} width={media.mobile.width} height={media.mobile.height} sizes={media.mobile.srcSet ? sizes : undefined} />}
          <img
            src={media.src} srcSet={media.srcSet} sizes={media.srcSet ? sizes : undefined} alt={media.alt}
            width={media.width} height={media.height}
            loading={eager ? 'eager' : 'lazy'} decoding="async"
          />
        </picture>
      </div>
      <figcaption className="cs-media-caption">
        <span>{media.caption}</span>
        {media.zoom && <a href={media.src}>Open full image<span className="sr-only"> of {media.title}</span></a>}
      </figcaption>
    </figure>
  );
}

function FactsStrip({ study }: { study: CaseStudyData }) {
  const { facts, liveLink } = study;

  return (
    <section className="cs-dark-band cs-facts" aria-labelledby="project-facts">
      <div className="site-container">
        <h2 id="project-facts" className="font-mono-label cs-eyebrow">Project facts</h2>
        <dl className="cs-facts-grid">
          <div><dt>Client</dt><dd>{facts.client}</dd></div>
          <div><dt>Sector</dt><dd>{facts.sector}</dd></div>
          <div><dt>Delivered</dt><dd>{facts.delivered}</dd></div>
          <div><dt>Status</dt><dd>{facts.status}</dd></div>
          {liveLink && (
            <div>
              <dt>Link</dt>
              <dd><a href={liveLink.url}>{liveLink.label} <ArrowUpRight size={14} aria-hidden="true" /></a></dd>
            </div>
          )}
        </dl>
        <ul className="cs-proof-grid" aria-label="Project highlights" role="list">
          {study.proofItems.map((item) => (
            <li key={item.label} className="cs-proof-item">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PointList({ points }: { points: string[] }) {
  return (
    <ul className="cs-point-list" role="list">
      {points.map((point) => (
        <li key={point} className="cs-point-item">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-detail)]" aria-hidden="true" />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionTitle({ id, label, title }: { id: string; label: string; title: string }) {
  return (
    <div>
      <p className="font-mono-label cs-eyebrow">{label}</p>
      <h2 id={id} className="cs-section-heading">{title}</h2>
    </div>
  );
}

function previousWorkUrl() {
  if (typeof document === 'undefined' || !document.referrer) return '/work/';
  try {
    const { origin, pathname, searchParams } = new URL(document.referrer);
    if (origin !== window.location.origin || pathname.replace(/(?:\/index\.html)?\/?$/, '') !== '/work') return '/work/';
    const filter = resolveWorkFilter(searchParams.get('type'));
    return filter === 'all' ? '/work/' : '/work/?type=' + filter;
  } catch {
    return '/work/';
  }
}

export function CaseStudyContent({ study }: { study: CaseStudyData }) {
  const contactHref = contactLink(study.contactTopic);
  const workHref = previousWorkUrl();
  const related = caseStudyOrder.filter((slug) => slug !== study.slug).map((slug) => caseStudies[slug]);
  const illustrated = study.whatWeBuilt.capabilities.filter((capability) => capability.media);
  const supporting = study.whatWeBuilt.capabilities.filter((capability) => !capability.media);

  return (
    <main id="main-content" tabIndex={-1}>
      <section className="cs-hero">
        <div className="site-container">
          <nav className="cs-breadcrumb" aria-label="Breadcrumb">
            <a href={workHref}><ArrowLeft size={16} aria-hidden="true" /> All work</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{study.title}</span>
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {study.brand && (
              <img src={study.brand.src} alt={study.brand.alt} width={study.brand.width} height={study.brand.height} />
            )}
            <p className="font-mono-label section-label">{study.category}</p>
          </div>
          <h1 className="cs-hero-title">{study.headline}</h1>
          <p className="cs-hero-summary">{study.summary}</p>
          <div className="mt-6">
            <a href={contactHref} className="cs-btn cs-btn-primary">{study.cta.primaryLabel} <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          {study.hero && <div className="cs-hero-media"><MediaFigure media={study.hero} eager /></div>}
        </div>
      </section>

      <FactsStrip study={study} />

      <section className="cs-section cs-section-white" aria-labelledby="challenge-heading">
        <div className="site-container cs-editorial-grid">
          <SectionTitle id="challenge-heading" label="The challenge" title={study.challenge.heading} />
          <div>
            <p className="cs-lead">{study.challenge.lead}</p>
            <PointList points={study.challenge.points} />
          </div>
        </div>
      </section>

      <section className="cs-section cs-section-soft" aria-labelledby="built-heading">
        <div className="site-container">
          <div className="cs-editorial-grid">
            <SectionTitle id="built-heading" label="What we built" title={study.whatWeBuilt.heading} />
            <p className="cs-lead">{study.whatWeBuilt.lead}</p>
          </div>
          <div className="cs-deliverables">
            {illustrated.map(({ title, detail, media }) => (
              <article key={title} className="cs-deliverable">
                <div><h3>{title}</h3><p>{detail}</p></div>
                {media && <MediaFigure media={media} />}
              </article>
            ))}
          </div>
          <div className="cs-capability-grid">
            {supporting.map(({ title, detail }) => (
              <article key={title} className="cs-capability-card"><h3>{title}</h3><p>{detail}</p></article>
            ))}
          </div>
          <p className="cs-built-with"><strong>Built with</strong> {study.builtWith}</p>
        </div>
      </section>

      {study.gallery && study.gallery.length > 0 && (
        <section className="cs-section cs-section-white" aria-labelledby="gallery-heading">
          <div className="site-container">
            <h2 id="gallery-heading" className="cs-section-heading">Project gallery</h2>
            <div className="cs-gallery">
              {study.gallery.map((media) => <MediaFigure key={media.src} media={media} />)}
            </div>
          </div>
        </section>
      )}

      <section className="cs-section cs-section-white" aria-labelledby="result-heading">
        <div className="site-container cs-editorial-grid">
          <SectionTitle id="result-heading" label="The result" title={study.result.heading} />
          <div>
            <p className="cs-lead">{study.result.lead}</p>
            <PointList points={study.result.outcomes} />
            {study.result.boundaryNote && <p className="cs-built-with">{study.result.boundaryNote}</p>}
            {study.quote && (
              <figure className="cs-quote">
                <blockquote>“{study.quote.text}”</blockquote>
                <figcaption><strong>{study.quote.attribution}</strong> · {study.quote.context}</figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      <section className="cs-section cs-section-soft" aria-labelledby="who-heading">
        <div className="site-container">
          <div className="cs-editorial-grid">
            <SectionTitle id="who-heading" label="Who this is for" title={study.whoThisIsFor.heading} />
            <p className="cs-lead">{study.whoThisIsFor.lead}</p>
          </div>
          <div className="cs-audience-grid">
            {study.whoThisIsFor.audiences.map(({ title, detail }) => (
              <article key={title} className="cs-audience-card">
                <h3 className="text-lg font-extrabold text-[var(--text-primary)]">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-section cs-section-white cs-related-section" aria-labelledby="more-work-heading">
        <div className="site-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="more-work-heading" className="cs-section-heading">More case studies</h2>
            <a href={workHref} className="cs-btn cs-btn-secondary">View full portfolio <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="cs-related-grid">
            {related.map((other) => (
              <a key={other.slug} href={other.path} className="cs-related-card">
                <div>
                  <span className="font-mono-label text-xs text-[var(--accent-detail)]">{other.subtitle}</span>
                  <h3 className="mt-2 text-xl font-extrabold text-[var(--text-primary)]">{other.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{other.headline}</p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent-detail)]">Read case study <ArrowRight size={16} aria-hidden="true" /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-section cs-dark-band" aria-labelledby="case-cta-heading">
        <div className="site-container cs-editorial-grid">
          <div>
            <SectionTitle id="case-cta-heading" label={study.cta.kicker} title={study.cta.heading} />
            <p className="cs-lead mt-4">{study.cta.body}</p>
          </div>
          <div className="cs-next-step">
            <a href={contactHref} className="cs-btn cs-btn-on-dark">{study.cta.primaryLabel} <ArrowRight size={16} aria-hidden="true" /></a>
            {study.contactEmail ? (
              <a href="mailto:hello@shimizu-technology.com" className="cs-btn cs-btn-outline-dark">hello@shimizu-technology.com</a>
            ) : (
              <a href="tel:+16714830219" className="cs-btn cs-btn-outline-dark"><Phone size={16} aria-hidden="true" /> Call (671) 483-0219</a>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default function CaseStudyPage({ slug }: { slug: CaseStudySlug }) {
  const study = caseStudies[slug];
  const contactHref = contactLink(study.contactTopic);

  return (
    <div className="cs-page">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <CaseStudyHeader contactHref={contactHref} />
      <CaseStudyContent study={study} />
      <CaseStudyFooter contactHref={contactHref} />
    </div>
  );
}
