// Validates content/*/index.json before anything is built: valid JSON, the shared Zod schemas, misspelled field names, duplicate ids, missing image files and missing translations. Run: npm run validate:content
import { existsSync, readFileSync } from 'node:fs';
import { z } from 'zod';
import { historyEvent, project, sponsor, teamMember } from '../packages/shared/src/index.ts';

// Error messages in Turkish: the content editors read them
z.config(z.locales.tr());

const root = new URL('../', import.meta.url);
const sets = { projects: project, team: teamMember, history: historyEvent, sponsors: sponsor };
let failed = false;

/** Problems a schema cannot see, as "[2].coverImage: …" lines. */
function extraProblems(items: Record<string, unknown>[]) {
  const problems: string[] = [];
  const seen = new Set<unknown>();
  items.forEach((item, i) => {
    const id = item.slug ?? item.id;
    if (seen.has(id)) problems.push(`[${i}]: "${id}" iki kez kullanılmış (slug / id benzersiz olmalı)`);
    seen.add(id);
    for (const [key, value] of Object.entries(item)) {
      if (typeof value === 'string' && value.startsWith('/') && !existsSync(new URL(`frontend/public${value}`, root))) problems.push(`[${i}].${key}: dosya yok: frontend/public${value} (büyük/küçük harf ve uzantı aynı olmalı)`);
      const pair = key.replace(/(Tr|En)$/, (l) => (l === 'Tr' ? 'En' : 'Tr'));
      if (pair !== key && !(pair in item)) problems.push(`[${i}]: "${key}" var ama "${pair}" yok (her metin iki dilde yazılır)`);
    }
  });
  return problems;
}

for (const [name, schema] of Object.entries(sets)) {
  const file = `content/${name}/index.json`;
  const problems: string[] = [];
  let count = 0;
  try {
    // strict(): a misspelled optional field ("coverimage") is an error instead of being ignored
    const result = z.array(schema.strict()).safeParse(JSON.parse(readFileSync(new URL(file, root), 'utf8')));
    if (result.success) {
      count = result.data.length;
      problems.push(...extraProblems(result.data));
    } else problems.push(z.prettifyError(result.error).replace(/Geçersiz değer: beklenen .+, alınan undefined/g, 'Bu alan eksik'));
  } catch (e) {
    problems.push(`JSON okunamadı, bir virgül, tırnak ya da parantez eksik veya fazla olabilir: ${(e as Error).message}`);
  }
  if (problems.length) {
    failed = true;
    console.error(`FAIL ${file}\n${problems.map((p) => `  ${p.replaceAll('\n', '\n  ')}`).join('\n')}`);
  } else console.log(`ok   ${file} (${count})`);
}
process.exit(failed ? 1 : 0);
