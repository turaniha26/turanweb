// Route list: which URL shows which page. Add a line here when you add a page. TR lives at /, EN at /en.
import type { RouteObject } from 'react-router';
import Home from '../pages/Home';
import NotFound from '../pages/NotFound';
import { Layout } from './Layout';

// Home is eager (first paint); other pages are split into their own chunks.
const page = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({ Component: (await load()).default });

const pages: RouteObject[] = [
  { index: true, element: <Home /> },
  { path: 'projects', lazy: page(() => import('../pages/Projects')) },
  { path: 'projects/:slug', lazy: page(() => import('../pages/ProjectDetail')) },
  { path: 'team', lazy: page(() => import('../pages/Team')) },
  { path: 'history', lazy: page(() => import('../pages/History')) },
  { path: 'sponsors', lazy: page(() => import('../pages/Sponsors')) },
  // Phase 2: member panel routes are added here only when VITE_ENABLE_PANEL === 'true' (lazy import).
  { path: '*', element: <NotFound /> },
];

// Shared by the browser router (App.tsx) and the build-time prerender (entry-server.tsx)
export const routes: RouteObject[] = [
  { path: '/en', element: <Layout lang="en" />, children: pages },
  { path: '/', element: <Layout lang="tr" />, children: pages },
];
