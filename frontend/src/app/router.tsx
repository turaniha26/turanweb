// Route list: which address shows which page. TR lives at /, EN at /en/. A new page also needs a line in entry-server.tsx (prerender), NAV in Layout.tsx (menu) and its text files (lib/i18n/locales).
import { matchRoutes, Outlet, type RouteObject } from 'react-router';
import { Container } from '../components/Container';
import Home from '../pages/Home';
import NotFound from '../pages/NotFound';
import { Layout } from './Layout';
import { RouteError } from './RouteError';

// Home is eager (first paint); other pages are split into their own chunks.
const page = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({ Component: (await load()).default });

const pages: RouteObject[] = [
  {
    // Shown inside the page frame when a page cannot be loaded or crashes
    ErrorBoundary: RouteError,
    children: [
      // Home sets its own width: the hero runs from edge to edge
      { index: true, element: <Home /> },
      {
        element: <Container><Outlet /></Container>,
        children: [
          { path: 'projects', lazy: page(() => import('../pages/Projects')) },
          { path: 'projects/:slug', lazy: page(() => import('../pages/ProjectDetail')) },
          { path: 'team', lazy: page(() => import('../pages/Team')) },
          { path: 'history', lazy: page(() => import('../pages/History')) },
          { path: 'sponsors', lazy: page(() => import('../pages/Sponsors')) },
          // Phase 2: member panel routes are added here, only when VITE_ENABLE_PANEL === 'true' (lazy import).
          // The panel's root element must carry data-app="member-panel": scripts/check-dist.ts looks for that text to prove that no panel code is published in phase 1.
          { path: '*', element: <NotFound /> },
        ],
      },
    ],
  },
];

// Shared by the browser (main.tsx) and the build-time prerender (entry-server.tsx)
export const routes: RouteObject[] = [
  { path: '/en', element: <Layout lang="en" />, ErrorBoundary: RouteError, children: pages },
  { path: '/', element: <Layout lang="tr" />, ErrorBoundary: RouteError, children: pages },
];

/** Loads the code of the page at this address before the router is created, so the first render already has it. */
export async function loadPage(location: { pathname: string }) {
  await Promise.all(
    (matchRoutes(routes, location) ?? []).map(async ({ route }) => {
      if (typeof route.lazy === 'function') Object.assign(route, await route.lazy(), { lazy: undefined });
    }),
  );
}
