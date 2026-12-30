// Chooses where data comes from: bundled JSON (phase 1) or the API (phase 2), via VITE_DATA_MODE.
import { staticAdapter } from './static';
import type { DataSource } from './types';

// The API adapter (and Zod) is only loaded in API mode, so static builds stay small.
const api = async (): Promise<DataSource> => (await import('./api')).apiAdapter;

export const data: DataSource =
  import.meta.env.VITE_DATA_MODE === 'api'
    ? {
        projects: async () => (await api()).projects(),
        project: async (slug) => (await api()).project(slug),
        team: async () => (await api()).team(),
        history: async () => (await api()).history(),
        sponsors: async () => (await api()).sponsors(),
      }
    : staticAdapter;
