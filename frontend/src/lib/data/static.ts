// Phase 1 data source: the content/*.json files, bundled into the site at build time.
// They are validated in CI (`npm run validate:content`), so the browser does not download Zod; the defaults of the schemas are repeated here.
import type { HistoryEvent, HistoryEventInput, Project, ProjectInput, Sponsor, SponsorInput, TeamMember, TeamMemberInput } from '@turan/shared';
import historyJson from '../../../../content/history/index.json';
import projectsJson from '../../../../content/projects/index.json';
import sponsorsJson from '../../../../content/sponsors/index.json';
import teamJson from '../../../../content/team/index.json';
import type { DataSource } from './types';

const bySort = (a: { sort: number }, b: { sort: number }) => a.sort - b.sort;

const projects: Project[] = (projectsJson as ProjectInput[])
  .map((p) => ({ specs: [], tags: [], links: {}, featured: false, sort: 0, published: true, ...p }))
  .filter((p) => p.published)
  .sort(bySort);
const team: TeamMember[] = (teamJson as TeamMemberInput[]).map((m) => ({ links: {}, lead: false, sort: 0, active: true, ...m })).sort(bySort);
const history: HistoryEvent[] = (historyJson as HistoryEventInput[]).map((e) => ({ sort: 0, ...e })).sort((a, b) => a.date.localeCompare(b.date) || bySort(a, b));
const sponsors: Sponsor[] = (sponsorsJson as SponsorInput[]).map((s) => ({ logoGround: 'light' as const, sort: 0, ...s })).sort(bySort);

export const staticAdapter: DataSource = {
  projects: async () => projects,
  project: async (slug) => projects.find((p) => p.slug === slug) ?? null,
  team: async () => team,
  history: async () => history,
  sponsors: async () => sponsors,
};
