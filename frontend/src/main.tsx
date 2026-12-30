// Entry point: the first code the browser runs. Brings the prerendered HTML to life (hydration) and loads the global CSS.
import { QueryClient } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { App } from './app/App';
import { loadPage, routes } from './app/router';
import { prefetchLists } from './lib/data/hooks';
import './lib/i18n';
import { reloadOnce } from './lib/reloadOnce';
import './styles/global.css';

async function start(root: HTMLElement) {
  // 404.html is one file for every unknown address (scripts/prerender.ts marks it), so it is rendered again for the real address.
  const fallback = 'fallback' in root.dataset;
  // One address per page: /team, /team/index.html and //team/ become /team/, the form that every link and the prerendered HTML use.
  const { pathname, search, hash } = window.location;
  const address = pathname.replace(/\/index\.html$|$/, '/').replace(/\/+/g, '/');
  // The first page of a visit also gets its own name in the history. React Router calls it "default" every time, and would then open a newly typed address at the scroll position of the page before.
  const state = window.history.state ?? { key: Math.random().toString(36).slice(2) };
  window.history.replaceState(state, '', fallback ? undefined : address + search + hash);

  // Load this page's code and data first, so the first render is the same as the HTML from the build (no flash, no hydration mismatch).
  const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000 } } });
  try {
    await Promise.all([prefetchLists(queryClient), loadPage(window.location)]);
  } catch (e) {
    // Even if the reload does not help, the prerendered page stays readable and its links work.
    console.error(e);
    reloadOnce();
    return;
  }
  const app = (
    <StrictMode>
      <App router={createBrowserRouter(routes)} queryClient={queryClient} />
    </StrictMode>
  );
  if (root.hasChildNodes() && !fallback) hydrateRoot(root, app);
  else createRoot(root).render(app);
}

void start(document.getElementById('root')!);
