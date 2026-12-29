import { StrictMode, type ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { projects } from '../shared/projects';
import HomePage from './HomePage';
import StoryPage, { grounds } from './StoryPage';

const draw = (page: ReactNode) => renderToString(<StrictMode>{page}</StrictMode>);

/** Every page of the preview as finished HTML, for scripts/preview.mjs. */
export const pages = () => [
  { file: 'd.html', from: 'd.html', content: draw(<HomePage />) },
  ...projects.map((project) => ({
    file: `d/${project.slug}.html`, from: 'd-project.html', title: `${project.name} | Shimizu Technology`, style: grounds(project),
    content: draw(<StoryPage project={project} />),
  })),
];
