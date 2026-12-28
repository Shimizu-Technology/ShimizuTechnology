import { StrictMode, type ReactElement } from 'react';
import Contact from './components/Contact';
import HomeSiteErrorBoundary from './components/HomeSiteErrorBoundary';
import WorkPage from './components/pages/WorkPage';
import CarePage from './components/pages/CarePage';
import EventsPage from './components/pages/EventsPage';
import HomePage from './components/pages/HomePage';
import NotFoundPage from './components/pages/NotFoundPage';
import PayrollPage from './components/pages/PayrollPage';
import ServicesPage from './components/pages/ServicesPage';
import SiteFrame from './components/SiteFrame';
import ProjectPage from './components/pages/ProjectPage';
import { projectSlugs } from './data/projectPages';

/** Every company page by its address. Each HTML entry names its own in `data-page`. */
const pages: Record<string, (workUrl?: string) => ReactElement> = {
  '/': () => <HomePage />,
  '/work/': () => <WorkPage />,
  '/services/': () => <ServicesPage />,
  '/services/care/': () => <CarePage />,
  '/payroll/': () => <PayrollPage />,
  '/events/': () => <EventsPage />,
  '/contact/': () => <SiteFrame pathname="/contact/" ground="key"><Contact standalone /></SiteFrame>,
  '/404.html': () => <NotFoundPage />,
  ...Object.fromEntries(projectSlugs.map((slug) => [
    `/work/${slug}/`, (workUrl?: string) => <ProjectPage slug={slug} workUrl={workUrl} />,
  ])),
};

export const pagePaths = Object.keys(pages);

/** The build and the browser both render this, so the browser can take over the finished HTML. */
export function renderPage(path: string, workUrl?: string) {
  const page = pages[path];
  if (!page) throw new Error(`Unknown page: ${path}`);
  return <StrictMode><HomeSiteErrorBoundary>{page(workUrl)}</HomeSiteErrorBoundary></StrictMode>;
}
