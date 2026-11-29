import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import NotFoundPage from './components/marketing/NotFoundPage';
import ProjectPage from './components/project-pages/ProjectPage';
import { projectSlugs } from './data/projectPages';
import { previousWorkUrl, workFilterIds } from './lib/workFilter';
import './index.css';
import './marketing.css';
import './project-pages.css';

const slug = projectSlugs.find((id) => id === document.documentElement.dataset.project);
const workUrl = previousWorkUrl(document.referrer, window.location.origin, workFilterIds);

const root = document.getElementById('root')!;
const page = (
  <StrictMode>{slug ? <ProjectPage slug={slug} workUrl={workUrl} /> : <NotFoundPage />}</StrictMode>
);

// The production build renders this same tree so visitors can read and follow links immediately.
if (root.querySelector('.marketing-site')) hydrateRoot(root, page);
else createRoot(root).render(page);
