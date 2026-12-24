// Build-time only: renders one URL to HTML for scripts/prerender.ts (never shipped to the browser).
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import i18n from './lib/i18n';
import { routes } from './app/router';
import { prefetchLists } from './lib/data/hooks';

export async function render(url: string, lang: 'tr' | 'en'): Promise<string> {
  await i18n.changeLanguage(lang);
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(`https://prerender.local${url}`));
  if (context instanceof Response) throw new Error(`Prerender of ${url} returned a redirect/response`);
  const router = createStaticRouter(handler.dataRoutes, context);
  const queryClient = new QueryClient();
  await prefetchLists(queryClient);
  return renderToString(
    <QueryClientProvider client={queryClient}>
      <StaticRouterProvider router={router} context={context} />
    </QueryClientProvider>,
  );
}
