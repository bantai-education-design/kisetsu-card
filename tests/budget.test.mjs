import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { READY_EVENTS } from '../core/catalog.js';
import { ART } from '../core/art.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MAX_VIEWER_BYTES = 80 * 1024;
const MAX_OG_BYTES = 65 * 1024;

function sizeOf(rel) {
  return fs.statSync(path.join(ROOT, rel)).size;
}

test('viewer initial payload stays well under 80KB budget for every ready theme', () => {
  const sharedBytes =
    sizeOf('core/base.css') +
    sizeOf('core/catalog.js') +
    sizeOf('core/params.js') +
    sizeOf('core/ga4.js') +
    sizeOf('core/engine.js') +
    sizeOf('core/surprise.js') +
    sizeOf('core/art.js');

  for (const ev of READY_EVENTS) {
    const htmlBytes = sizeOf(`e/${ev.id}/index.html`);
    for (const d of ev.designs) {
      const themeBytes = sizeOf(`themes/${ev.id}/${d.id}.js`);
      const sceneBytes = (ART[ev.id] || '').split(' ').includes(d.id) ? sizeOf('core/scene.js') : 0;
      const total = htmlBytes + sharedBytes + sceneBytes + themeBytes + sizeOf(`themes/${ev.id}/flyer.js`);
      assert.ok(
        total <= MAX_VIEWER_BYTES,
        `${ev.id}/${d.id} raw total ${total} bytes exceeds ${MAX_VIEWER_BYTES}`
      );
    }
  }
});

test('all OGP images exist and stay within 65KB', () => {
  const names = [
    'studio.jpg',
    'christmas.jpg',
    'new-years-eve.jpg',
    'new-year.jpg',
    'setsubun.jpg',
    'hinamatsuri.jpg',
    'graduation.jpg',
    'entrance.jpg',
    'winter-greeting.jpg',
    'kodomonohi.jpg',
    'tanabata.jpg',
    'summer.jpg',
    'autumn-moon.jpg',
    'halloween.jpg',
    'autumn-thanks.jpg',
  ];
  for (const name of names) {
    const s = sizeOf(`og/${name}`);
    assert.ok(s > 5000 && s <= MAX_OG_BYTES, `og/${name} size ${s} out of range`);
  }
});

test('no unsafe innerHTML/outerHTML/document.write and no double-asterisk emphasis in source/docs', () => {
  const scanDirs = ['core', 'themes', 'e', 'docs'];
  const files = ['index.html', 'README.md', 'AGENTS.md'];
  for (const d of scanDirs) {
    const full = path.join(ROOT, d);
    const walk = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(p);
        else if (/\.(html|js|mjs|css|md)$/.test(entry.name)) {
          files.push(path.relative(ROOT, p));
        }
      }
    };
    walk(full);
  }

  for (const rel of files) {
    const text = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    if (/\.(html|js|mjs)$/.test(rel)) {
      assert.equal(/\.innerHTML\s*=/.test(text), false, `${rel} uses innerHTML`);
      assert.equal(/\.outerHTML\s*=/.test(text), false, `${rel} uses outerHTML`);
      assert.equal(/document\.write\s*\(/.test(text), false, `${rel} uses document.write`);
    }
    if (rel !== 'core/params.js') {
      assert.equal(text.includes('**'), false, `${rel} contains forbidden double-asterisk`);
    }
  }
});

test('SVG themes contain zero ASCII English letters in visible text nodes and no transform conflicts', () => {
  for (const ev of READY_EVENTS) {
    for (const d of ev.designs) {
      const text = fs.readFileSync(path.join(ROOT, `themes/${ev.id}/${d.id}.js`), 'utf8');
      const svgMatch = text.match(/<svg[\s\S]*?<\/svg>/);
      assert.ok(svgMatch, `${ev.id}/${d.id} missing SVG`);
      const textNodes = [...svgMatch[0].matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map((m) => m[1]);
      for (const content of textNodes) {
        assert.equal(/[A-Za-z]/.test(content), false, `${ev.id}/${d.id} SVG text has ASCII letters: ${content}`);
      }
      // Guard against combining SVG transform attribute and class attribute on the same element
      const conflicts = [...svgMatch[0].matchAll(/<[a-z]+\b[^>]*\bclass="([^"]+)"[^>]*\btransform="[^"]+"|<[a-z]+\b[^>]*\btransform="[^"]+"[^>]*\bclass="([^"]+)"/g)];
      for (const m of conflicts) {
        const cls = (m[1] || m[2] || '').trim();
        const cssTransform = new RegExp(`\\.${cls}\\s*\\{[^}]*\\btransform\\s*:`);
        assert.equal(cssTransform.test(text), false, `${ev.id}/${d.id} SVG transform conflicts with CSS transform on .${cls}`);
      }
    }
  }
});

test('GA4 module keeps self-exclusion before gtag config and omits query strings', () => {
  const ga = fs.readFileSync(path.join(ROOT, 'core/ga4.js'), 'utf8');
  const adminIdx = ga.indexOf("localStorage.getItem('bantai_admin')");
  const configIdx = ga.indexOf("gtag('config', MEASUREMENT_ID");
  assert.ok(adminIdx > 0 && configIdx > adminIdx, 'bantai_admin check must precede gtag config');
  assert.ok(ga.includes('page_location: window.location.origin + window.location.pathname'), 'page_location must drop query string');
});
