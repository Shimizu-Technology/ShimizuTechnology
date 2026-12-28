import { renderToString } from 'react-dom/server';
import { previousWorkUrl, workFilterIds } from './lib/workFilter';
import { pagePaths, renderPage } from './pages';

export { pagePaths, previousWorkUrl, workFilterIds };

export const renderStaticPage = (path: string) => renderToString(renderPage(path));
