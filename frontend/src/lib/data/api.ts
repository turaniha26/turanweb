// Phase 2 data source: fetches from the backend /api and checks each answer with the shared schemas.
import { historyEvent, meta, project, sponsor, teamMember } from '@turan/shared';
import { z } from 'zod';
import type { DataSource } from './types';

// Phase 2. Same origin by default; nginx proxies /api.
const base = import.meta.env.VITE_API_URL ?? '';

async function get<T>(path: string, schema: z.ZodType<T>): Promise<T> {
  const res = await fetch(`${base}/api${path}`, { credentials: 'include' });
  if (!res.ok) throw new Error(`GET /api${path} failed: ${res.status}`);
  return schema.parse(await res.json());
}

export const apiAdapter: DataSource = {
  projects: () => get('/projects', z.array(project)),
  project: async (slug) => {
    const res = await fetch(`${base}/api/projects/${encodeURIComponent(slug)}`);
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`GET project failed: ${res.status}`);
    return project.parse(await res.json());
  },
  team: () => get('/team', z.array(teamMember)),
  history: () => get('/history', z.array(historyEvent)),
  sponsors: () => get('/sponsors', z.array(sponsor)),
  meta: () => get('/meta', meta),
};
