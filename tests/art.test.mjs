import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { ART } from '../core/art.js';

const root = new URL('../', import.meta.url);

test('art list matches files in art/ and every image stays within 200KB', () => {
  const listed = Object.entries(ART).flatMap(([e, names]) => names.split(' ').map((n) => `${e}/${n}.webp`));
  const dir = new URL('art/', root);
  const files = fs.existsSync(dir) ? fs.readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.webp')) : [];
  assert.deepEqual(files.sort(), listed.sort());
  for (const f of files) assert.ok(fs.statSync(new URL(f, dir)).size <= 200 * 1024, `art/${f} is too large`);
});
