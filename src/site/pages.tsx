import type { ReactElement } from 'react';
import CarePage from './CarePage';
import ContactPage from './ContactPage';
import EventsPage from './EventsPage';
import HomePage from './HomePage';
import MissingPage from './MissingPage';
import PayrollPage from './PayrollPage';
import ServicesPage from './ServicesPage';
import StoryPage, { grounds } from './StoryPage';
import WorkPage from './WorkPage';
import { framed } from './shared/mount';
import { pagePath, projects } from './shared/projects';

/** Every company page by its address, for the build. Each HTML file names its own in `data-page`. */
const pages: Record<string, { page: ReactElement; /** The project's colors, on <html>. */ style?: string }> = {
  '/': { page: <HomePage /> },
  '/work/': { page: <WorkPage /> },
  '/services/': { page: <ServicesPage /> },
  '/services/care/': { page: <CarePage /> },
  '/payroll/': { page: <PayrollPage /> },
  '/events/': { page: <EventsPage /> },
  '/contact/': { page: <ContactPage /> },
  '/404.html': { page: <MissingPage /> },
  ...Object.fromEntries(projects.map((project) => [pagePath(project.slug), { page: <StoryPage project={project} />, style: grounds(project) }])),
};

export const pagePaths = Object.keys(pages);
export const pageStyle = (path: string) => pages[path].style;
export const pageElement = (path: string) => framed(pages[path].page);
