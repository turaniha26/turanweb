// App shell: wraps the whole site in its providers (data cache, translations, router). Rarely edited.
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createBrowserRouter, matchRoutes, RouterProvider } from 'react-router';
import i18n from '../lib/i18n';
import { routes } from './router';
import { prefetchLists } from '../lib/data/hooks';

const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000 } } });
// Created on first render, after prepareHydration(): the router copies the route objects when it is made,
// so lazy pages must already be resolved in `routes` by then.
let router: ReturnType<typeof createBrowserRouter> | undefined;

/**
 * Before hydrating prerendered HTML: switch to the page's language and load the lazy page module it uses,
 * so the first client render matches the HTML from the build (no flash, no hydration mismatch).
 */
export async function prepareHydration() {
  await i18n.changeLanguage(window.location.pathname === '/en' || window.location.pathname.startsWith('/en/') ? 'en' : 'tr');
  await prefetchLists(queryClient);
  const matches = matchRoutes(routes, window.location) ?? [];
  await Promise.all(
    matches.map(async (m) => {
      const lazy = m.route.lazy;
      if (typeof lazy !== 'function') return;
      Object.assign(m.route, await lazy(), { lazy: undefined });
    }),
  );
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={(router ??= createBrowserRouter(routes))} />
    </QueryClientProvider>
  );
}
