// Fails when a photo, logo or the hero video is too heavy for a phone connection. The limits are the ones in README.md.
import { existsSync, readdirSync, statSync } from 'node:fs';

const root = new URL('../frontend/public/', import.meta.url);
const files = (dir: string) => (existsSync(new URL(dir, root)) ? readdirSync(new URL(dir, root)) : []).filter((f) => !f.startsWith('.')).map((f) => ({ name: dir + f, kb: statSync(new URL(dir + f, root)).size / 1024 }));

const problems: string[] = [];
const hero = files('media/hero/').reduce((sum, f) => sum + f.kb, 0);
if (hero > 2048) problems.push(`media/hero/: toplam ${(hero / 1024).toFixed(2)} MB, en fazla 2 MB olabilir`);

// Largest size of one file, in KB
const EACH = { 'images/projects/': 400, 'images/history/': 400, 'images/club/': 400, 'images/team/': 150, 'images/sponsors/': 150, 'og/': 300 };
let checked = 0;
for (const [dir, limit] of Object.entries(EACH)) {
  for (const f of files(dir)) {
    checked++;
    if (f.kb > limit) problems.push(`${f.name}: ${Math.round(f.kb)} KB, en fazla ${limit} KB olabilir`);
  }
}

if (problems.length) {
  console.error(`FAIL media budget\n${problems.map((p) => `  ${p}`).join('\n')}`);
  process.exit(1);
}
console.log(`ok   media budget: hero ${(hero / 1024).toFixed(2)} / 2 MB, ${checked} images`);
