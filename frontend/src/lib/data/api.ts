// Phase 2 data source: fetches from the backend /api and checks each answer with the shared schemas.
import { historyEvent, project, sponsor, teamMember } from '@turan/shared';
import { z } from 'zod';
import type { DataSource } from './types';

// Same origin by default; nginx proxies /api.
const base = import.meta.env.VITE_API_URL ?? '';

/** Returns null for 404. */
async function get<T>(path: string, schema: z.ZodType<T>): Promise<T | null> {
  const res = await fetch(`${base}/api${path}`, { credentials: 'include' });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GET /api${path} failed: ${res.status}`);
  return schema.parse(await res.json());
}

async function list<T>(path: string, schema: z.ZodType<T>): Promise<T[]> {
  const items = await get(path, z.array(schema));
  if (!items) throw new Error(`GET /api${path} failed: 404`);
  return items;
}

export const apiAdapter: DataSource = {
  projects: () => list('/projects', project),
  project: (slug) => get(`/projects/${encodeURIComponent(slug)}`, project),
  team: () => list('/team', teamMember),
  history: () => list('/history', historyEvent),
  sponsors: () => list('/sponsors', sponsor),
};
