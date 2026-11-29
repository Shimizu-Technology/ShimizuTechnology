import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import HomeSite from './components/HomeSite.tsx';
import HomeSiteErrorBoundary from './components/HomeSiteErrorBoundary.tsx';
import './index.css';

// Netlify serves product routes from their dedicated HTML entries.
// This fallback keeps them working where that rewrite is unavailable, such as vite preview.
const HafaRemoteSite = lazy(() => import('./components/HafaRemoteSite.tsx'));

const HafaAppSite = lazy(() => import('./components/HafaAppSite.tsx'));
const LittleIslandSite = lazy(() => import('./components/LittleIslandSite.tsx'));
const isHafaAppRoute = ['/hafa-workouts', '/hafa-baby'].some((base) => window.location.pathname === base || window.location.pathname.startsWith(base + '/'));
const isLittleIslandRoute = window.location.pathname === '/little-island'
  || window.location.pathname.startsWith('/little-island/');

const isHafaRemoteRoute = window.location.pathname === '/hafa-remote'
  || window.location.pathname.startsWith('/hafa-remote/');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isHafaAppRoute ? (
      <Suspense fallback={null}><HafaAppSite pathname={window.location.pathname} /></Suspense>
    ) : isLittleIslandRoute ? (
      <Suspense fallback={null}><LittleIslandSite pathname={window.location.pathname} /></Suspense>
    ) : isHafaRemoteRoute ? (
      <Suspense fallback={null}>
        <HafaRemoteSite pathname={window.location.pathname} />
      </Suspense>
    ) : (
      <HomeSiteErrorBoundary>
        <HomeSite />
      </HomeSiteErrorBoundary>
    )}
  </StrictMode>
);
