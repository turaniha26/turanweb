// Chooses where data comes from: bundled JSON (phase 1) or the API (phase 2), via VITE_DATA_MODE.
import { staticAdapter } from './static';
import type { DataSource } from './types';

// The API adapter (and Zod) is only loaded in API mode, so static builds stay small.
const apiAdapter = (): Promise<DataSource> => import('./api').then((m) => m.apiAdapter);
const lazy = <K extends keyof DataSource>(key: K) =>
  ((...args: unknown[]) => apiAdapter().then((a) => (a[key] as (...x: unknown[]) => unknown)(...args))) as DataSource[K];

export const data: DataSource =
  import.meta.env.VITE_DATA_MODE === 'api'
    ? { projects: lazy('projects'), project: lazy('project'), team: lazy('team'), history: lazy('history'), sponsors: lazy('sponsors'), meta: lazy('meta') }
    : staticAdapter;
export type { DataSource };
