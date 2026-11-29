import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import LittleIslandSite from './components/LittleIslandSite.tsx';
import './index.css';

// Dedicated product entry: no company site or product analytics.
createRoot(document.getElementById('root')!).render(
  <StrictMode><LittleIslandSite pathname={window.location.pathname} /></StrictMode>,
);
