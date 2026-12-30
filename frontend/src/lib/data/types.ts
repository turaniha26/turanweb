// The DataSource contract: the list of data functions every data source must provide.
import type { HistoryEvent, Project, Sponsor, TeamMember } from '@turan/shared';

/** One interface, two adapters (static JSON / API). Components never know which. */
export interface DataSource {
  projects(): Promise<Project[]>;
  project(slug: string): Promise<Project | null>;
  /** Active members and alumni (active: false). */
  team(): Promise<TeamMember[]>;
  history(): Promise<HistoryEvent[]>;
  sponsors(): Promise<Sponsor[]>;
}
