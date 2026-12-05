import { createBrowserRouter, type RouteObject } from 'react-router';
import History from '../pages/History';
import Home from '../pages/Home';
import NotFound from '../pages/NotFound';
import ProjectDetail from '../pages/ProjectDetail';
import Projects from '../pages/Projects';
import Sponsors from '../pages/Sponsors';
import Team from '../pages/Team';
import { Layout } from './Layout';

const pages: RouteObject[] = [
  { index: true, element: <Home /> },
  { path: 'projects', element: <Projects /> },
  { path: 'projects/:slug', element: <ProjectDetail /> },
  { path: 'team', element: <Team /> },
  { path: 'history', element: <History /> },
  { path: 'sponsors', element: <Sponsors /> },
  // Phase 2: member panel routes are added here only when VITE_ENABLE_PANEL === 'true' (lazy import).
  { path: '*', element: <NotFound /> },
];

export const router = createBrowserRouter([
  { path: '/en', element: <Layout lang="en" />, children: pages },
  { path: '/', element: <Layout lang="tr" />, children: pages },
]);
