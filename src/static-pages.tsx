import { renderToString } from 'react-dom/server';
import NotFoundPage from './components/marketing/NotFoundPage';
import ProjectPage from './components/project-pages/ProjectPage';
import { projectSlugs, type ProjectSlug } from './data/projectPages';
import { previousWorkUrl, workFilterIds } from './lib/workFilter';

export { projectSlugs, previousWorkUrl, workFilterIds };

export function renderStaticPage(slug?: ProjectSlug) {
  return renderToString(slug ? <ProjectPage slug={slug} /> : <NotFoundPage />);
}
