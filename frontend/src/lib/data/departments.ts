// The club's five departments in the order the site shows them. Their names: "departments" in common.json; what each one does: "what" in team.json.
import type { Department } from '@turan/shared';

export const DEPARTMENTS = ['mechanical', 'electronics', 'software', 'design', 'pr'] as const satisfies readonly Department[];
