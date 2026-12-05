// Fails when the hero media exceeds 2 MB (docs/system/ARCHITECTURE.md § 7).
import { readdirSync, statSync } from 'node:fs';

const dir = new URL('../frontend/public/media/hero/', import.meta.url);
const LIMIT = 2 * 1024 * 1024;
const total = readdirSync(dir).filter((f) => !f.startsWith('.')).reduce((sum, f) => sum + statSync(new URL(f, dir)).size, 0);
const mb = (total / 1024 / 1024).toFixed(2);
if (total > LIMIT) {
  console.error(`FAIL hero media ${mb} MB > 2 MB`);
  process.exit(1);
}
console.log(`ok   hero media ${mb} MB / 2 MB`);
