// Data hooks used by pages (useProjects, useTeam, …). They add caching and loading states.
import { queryOptions, useQuery, type QueryClient } from '@tanstack/react-query';
import { data } from './index';

const lists = {
  projects: queryOptions({ queryKey: ['projects'], queryFn: data.projects }),
  team: queryOptions({ queryKey: ['team'], queryFn: data.team }),
  history: queryOptions({ queryKey: ['history'], queryFn: data.history }),
  sponsors: queryOptions({ queryKey: ['sponsors'], queryFn: data.sponsors }),
};
const projectBySlug = (slug: string) => queryOptions({ queryKey: ['project', slug], queryFn: () => data.project(slug) });

export const useProjects = () => useQuery(lists.projects);
export const useProject = (slug: string) => useQuery(projectBySlug(slug));
export const useTeam = () => useQuery(lists.team);
export const useHistory = () => useQuery(lists.history);
export const useSponsors = () => useQuery(lists.sponsors);

/** Fills the cache with every list and project, so prerendered HTML and the first client render already show the content. */
export async function prefetchLists(qc: QueryClient) {
  await Promise.all([qc.prefetchQuery(lists.projects), qc.prefetchQuery(lists.team), qc.prefetchQuery(lists.history), qc.prefetchQuery(lists.sponsors)]);
  for (const p of qc.getQueryData(lists.projects.queryKey) ?? []) qc.setQueryData(projectBySlug(p.slug).queryKey, p);
}
