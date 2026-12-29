import './d.css';
import mount from '../shared/mount';
import { fromAddress, projects } from '../shared/projects';
import StoryPage, { paint } from './StoryPage';
import { stories } from './stories';

const project = fromAddress('aire-services');
const next = projects[(projects.indexOf(project) + 1) % projects.length];

document.title = `${project.name} | Shimizu Technology`;
paint(project.slug, next.slug);
mount(<StoryPage project={project} story={stories[project.slug]} next={next} />);
