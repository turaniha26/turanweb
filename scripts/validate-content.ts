// Validates content/*/index.json against the shared Zod schemas. Run: npm run validate:content
import { readFileSync } from 'node:fs';
import { z } from 'zod';
import { historyEvent, project, sponsor, teamMember } from '../packages/shared/src/index.ts';

const sets = { projects: project, team: teamMember, history: historyEvent, sponsors: sponsor };
let failed = false;

for (const [name, schema] of Object.entries(sets)) {
  const file = `content/${name}/index.json`;
  const result = z.array(schema).safeParse(JSON.parse(readFileSync(file, 'utf8')));
  if (result.success) {
    console.log(`ok   ${file} (${result.data.length})`);
  } else {
    failed = true;
    console.error(`FAIL ${file}\n${z.prettifyError(result.error)}`);
  }
}
process.exit(failed ? 1 : 0);
