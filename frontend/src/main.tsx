// Entry point: the first code the browser runs. Hydrates the prerendered HTML (or renders from scratch) and loads the global CSS.
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App, prepareHydration } from './app/App';
import './styles/global.css';

const el = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Pages built by scripts/prerender.ts arrive with HTML inside #root: hydrate them. The 404 shell is empty: render.
if (el.hasChildNodes()) void prepareHydration().then(() => hydrateRoot(el, app));
else createRoot(el).render(app);
