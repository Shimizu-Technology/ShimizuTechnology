import { renderToString } from 'react-dom/server';
import { previousWorkUrl, workFilterIds } from '../lib/workFilter';
import { pageElement, pagePaths, pageStyle } from './pages';

export { pagePaths, pageStyle, previousWorkUrl, workFilterIds };

export const renderStaticPage = (path: string) => renderToString(pageElement(path));
