import { StrictMode, type ReactElement } from 'react';
import App from './App';
import Contact from './components/Contact';
import HomeSiteErrorBoundary from './components/HomeSiteErrorBoundary';
import WorkPage from './components/WorkPage';
import CarePage from './components/marketing/CarePage';
import EventsPage from './components/marketing/EventsPage';
import NotFoundPage from './components/marketing/NotFoundPage';
import PayrollPage from './components/marketing/PayrollPage';
import ServicesPage from './components/marketing/ServicesPage';
import SiteFrame from './components/marketing/SiteFrame';
import ProjectPage from './components/project-pages/ProjectPage';
import { projectSlugs } from './data/projectPages';

/** Every company page by its address. Each HTML entry names its own in `data-page`. */
const pages: Record<string, (workUrl?: string) => ReactElement> = {
  '/': () => <App />,
  '/work/': () => <WorkPage />,
  '/services/': () => <ServicesPage />,
  '/services/care/': () => <CarePage />,
  '/payroll/': () => <PayrollPage />,
  '/events/': () => <EventsPage />,
  '/contact/': () => <SiteFrame pathname="/contact/"><Contact standalone /></SiteFrame>,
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
