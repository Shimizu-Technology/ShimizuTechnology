import { getProjectPage, projectScreenAlt, type ProjectSlug } from '../data/projectPages';
import ResponsiveScreenshot from './ResponsiveScreenshot';

export default function ProjectCardMedia({ slug, sizes }: { slug: ProjectSlug; sizes: string }) {
  if (slug === 'tracebuddy') {
    return (
      <div className="story-media story-media-mark">
        <img src="/images/tracebuddy-icon.webp" width={512} height={512}
          alt="TraceBuddy app icon: a smiling crayon drawing a star" loading="lazy" decoding="async" />
      </div>
    );
  }

  const { hero } = getProjectPage(slug);
  const alt = projectScreenAlt(hero);

  return (
    <div className="story-media" data-image={hero.id}>
      <ResponsiveScreenshot image={{ ...hero, alt }} base={`/images/projects/${hero.id}`} sizes={sizes} />
    </div>
  );
}
