// First, so its styles come before the page's own.
import mount from './shared/mount';
import { previousWorkUrl, workFilterIds } from '../lib/workFilter';
import { projects, pagePath } from './shared/projects';
import StoryPage, { grounds } from './StoryPage';

const root = document.documentElement;
const project = projects.find(({ slug }) => pagePath(slug) === root.dataset.page)!;

// The build has already written the colors. The dev server starts without them.
if (!root.style.length) root.style.cssText = grounds(project);
mount(<StoryPage project={project} workUrl={previousWorkUrl(document.referrer, window.location.origin, workFilterIds)} />);
