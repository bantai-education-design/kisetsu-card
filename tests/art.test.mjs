import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { ART } from '../core/art.js';

const root = new URL('../', import.meta.url);

test('art list and theme extras match files in art/ and every image stays within 200KB', async () => {
  const listed = new Set();
  for (const [event, names] of Object.entries(ART)) {
    for (const id of names.split(' ')) {
      listed.add(`${event}/${id}.webp`);
      if (id === 'flyer') continue;
      const theme = (await import(`../themes/${event}/${id}.js`)).default;
      for (const x of theme.artExtras || []) listed.add(`${event}/${id}-${x}.webp`);
      for (const [type, , , , name] of theme.artScene || []) {
        if (type === 'sprite' || type === 'drift') listed.add(`${event}/${name}.webp`);
      }
    }
  }
  const dir = new URL('art/', root);
  const files = fs.readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.webp'));
  assert.deepEqual(files.sort(), [...listed].sort());
  for (const f of files) assert.ok(fs.statSync(new URL(f, dir)).size <= 200 * 1024, `art/${f} is too large`);
});
