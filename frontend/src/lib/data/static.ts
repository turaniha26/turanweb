import { historyEvent, project, sponsor, teamMember } from '@turan/shared';
import { z } from 'zod';
import historyJson from '../../../../content/history/index.json';
import projectsJson from '../../../../content/projects/index.json';
import sponsorsJson from '../../../../content/sponsors/index.json';
import teamJson from '../../../../content/team/index.json';
import type { DataSource } from './types';

const bySort = <T extends { sort: number }>(a: T, b: T) => a.sort - b.sort;

const projects = z.array(project).parse(projectsJson).filter((p) => p.published).sort(bySort);
const team = z.array(teamMember).parse(teamJson).filter((m) => m.active).sort(bySort);
const history = z.array(historyEvent).parse(historyJson).sort((a, b) => a.date.localeCompare(b.date));
const sponsors = z.array(sponsor).parse(sponsorsJson).sort(bySort);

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
