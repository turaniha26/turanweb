// Content is validated against the shared Zod schemas in CI (`npm run validate:content`),
// so the browser bundle does not ship Zod for static mode.
import type { HistoryEvent, Project, Sponsor, TeamMember } from '@turan/shared';
import historyJson from '../../../../content/history/index.json';
import projectsJson from '../../../../content/projects/index.json';
import sponsorsJson from '../../../../content/sponsors/index.json';
import teamJson from '../../../../content/team/index.json';
import type { DataSource } from './types';

const bySort = <T extends { sort?: number }>(a: T, b: T) => (a.sort ?? 0) - (b.sort ?? 0);

const projects = (projectsJson as Project[]).filter((p) => p.published !== false).sort(bySort);
const team = (teamJson as TeamMember[]).filter((m) => m.active !== false).sort(bySort);
const history = (historyJson as HistoryEvent[]).sort((a, b) => a.date.localeCompare(b.date));
const sponsors = (sponsorsJson as Sponsor[]).sort(bySort);

export const staticAdapter: DataSource = {
  projects: async () => projects,
  project: async (slug) => projects.find((p) => p.slug === slug) ?? null,
  team: async () => team,
  history: async () => history,
  sponsors: async () => sponsors,
  meta: async () => ({
    lastUpdated: new Date(__BUILD_TIME__).toISOString(),
    counts: { projects: projects.length, team: team.length, history: history.length, sponsors: sponsors.length },
  }),
};
