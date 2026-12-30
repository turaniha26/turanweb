// Build-time only: renders one address to HTML for scripts/prerender.ts (never shipped to the browser).
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import { localizedPath } from './app/paths';
import { routes } from './app/router';
import { data } from './lib/data';
import { prefetchLists } from './lib/data/hooks';
import { defaultLanguage, languages } from './lib/i18n';
import { rendered, type PageMeta } from './lib/seo/useDocumentMeta';

/** Every public page: its address in each language, and the source file whose CSS and JS it needs (Home is in the main bundle). */
export async function pages(): Promise<{ url: string; source?: string }[]> {
  const list = [
    { path: '', source: undefined },
    { path: 'projects', source: 'src/pages/Projects.tsx' },
    ...(await data.projects()).map((p) => ({ path: `projects/${p.slug}`, source: 'src/pages/ProjectDetail.tsx' })),
    { path: 'team', source: 'src/pages/Team.tsx' },
    { path: 'history', source: 'src/pages/History.tsx' },
    { path: 'sponsors', source: 'src/pages/Sponsors.tsx' },
  ];
  return languages.flatMap((lang) => list.map(({ path, source }) => ({ url: localizedPath(lang, path), source })));
}

export async function render(url: string): Promise<{ html: string; meta: PageMeta }> {
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(`https://prerender.local${url}`));
  if (context instanceof Response) throw new Error(`Prerender of ${url} returned a redirect/response`);
  const queryClient = new QueryClient();
  await prefetchLists(queryClient);
  rendered.meta = undefined;
  const html = renderToString(
    <QueryClientProvider client={queryClient}>
      <StaticRouterProvider router={createStaticRouter(handler.dataRoutes, context)} context={context} hydrate={false} />
    </QueryClientProvider>,
  );
  if (context.errors) throw new Error(`Prerender of ${url} failed`, { cause: Object.values(context.errors)[0] });
  if (!rendered.meta) throw new Error(`${url} does not call useDocumentMeta()`);
  return { html, meta: rendered.meta };
}

/** An address that no route knows: its page is published as 404.html. */
export const NOT_FOUND = localizedPath(defaultLanguage, '404');
