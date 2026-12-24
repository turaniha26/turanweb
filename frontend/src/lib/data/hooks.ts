// Data hooks used by pages (useProjects, useTeam, …). They add caching and loading states.
import { useQuery, type QueryClient } from '@tanstack/react-query';
import { data } from './index';

export const useProjects = () => useQuery({ queryKey: ['projects'], queryFn: data.projects });
export const useProject = (slug: string) => useQuery({ queryKey: ['project', slug], queryFn: () => data.project(slug) });
export const useTeam = () => useQuery({ queryKey: ['team'], queryFn: data.team });
export const useHistory = () => useQuery({ queryKey: ['history'], queryFn: data.history });
export const useSponsors = () => useQuery({ queryKey: ['sponsors'], queryFn: data.sponsors });

/** Fills the cache with every list, so prerendered HTML and the first client render already show the content. */
export const prefetchLists = (qc: QueryClient) =>
  Promise.all([
    qc.prefetchQuery({ queryKey: ['projects'], queryFn: data.projects }),
    qc.prefetchQuery({ queryKey: ['team'], queryFn: data.team }),
    qc.prefetchQuery({ queryKey: ['history'], queryFn: data.history }),
    qc.prefetchQuery({ queryKey: ['sponsors'], queryFn: data.sponsors }),
  ]);
