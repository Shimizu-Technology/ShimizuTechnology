import mount from '../shared/mount';
import { bySlug } from '../shared/projects';
import StoryPage, { grounds } from './StoryPage';

// The dev server answers all twelve addresses with one empty page. In the built preview each has its own, already filled in.
const slug = window.location.pathname.split('/').pop() || '';
const project = bySlug(slug) ?? bySlug('aire-services');
const root = document.documentElement;

if (!root.classList.contains('px-page')) {
  document.title = `${project.name} | Shimizu Technology`;
  root.className = 'px-page';
  root.style.cssText = grounds(project);
}
mount(<StoryPage project={project} />);
