import assert from 'node:assert/strict';
import test from 'node:test';
import {
  LIMITS,
  buildCardQuery,
  buildCardUrl,
  buildLineShareUrl,
  parseCardParams,
  sanitizeLine,
  sanitizeMessage,
} from '../core/params.js';
import { getRecommendedEvent } from '../core/catalog.js';

test('XSS payload and control characters are safely retained as plain text and truncated', () => {
  const payload = '<img src=x onerror=alert(1)>\u0000\u202E太郎';
  const parsed = parseCardParams(`?f=${encodeURIComponent(payload)}&d=aurora-night`, 'christmas');
  assert.equal(parsed.sender.includes('\u0000'), false);
  assert.equal(parsed.sender.includes('\u202E'), false);
  assert.ok(parsed.sender.length <= LIMITS.sender);
  assert.equal(parsed.hasPersonalData, true);
});

test('custom message strips URL schemes and double-asterisk emphasis', () => {
  const cleaned = sanitizeMessage('おめでとう **重要** https://evil.example/phish javascript:alert(1) です');
  assert.equal(cleaned.includes('https://'), false);
  assert.equal(cleaned.includes('javascript:'), false);
  assert.equal(cleaned.includes('**'), false);
  assert.equal(cleaned, 'おめでとう 重要 です');
});

test('invalid design id and message index fall back safely to event defaults', () => {
  const parsed = parseCardParams('?d=../../evil&m=99', 'new-year');
  assert.equal(parsed.eventId, 'new-year');
  assert.equal(parsed.designId, 'hatsuhinode');
  assert.equal(parsed.messageIndex, 0);
  assert.equal(parsed.hasPersonalData, false);
});

test('buildCardQuery and buildCardUrl round-trip Japanese parameters cleanly under subpath', () => {
  const q = buildCardQuery(
    {
      designId: 'kinpaku-wamodern',
      sender: '山田 太郎',
      recipient: '田中 花子',
      messageIndex: 2,
      customMessage: '',
    },
    'new-year'
  );
  const parsed = parseCardParams(q, 'new-year');
  assert.equal(parsed.designId, 'kinpaku-wamodern');
  assert.equal(parsed.sender, '山田 太郎');
  assert.equal(parsed.recipient, '田中 花子');
  assert.equal(parsed.messageIndex, 2);

  const full = buildCardUrl('https://bantai-education-design.github.io/kisetsu-card/', 'new-year', parsed);
  assert.ok(full.startsWith('https://bantai-education-design.github.io/kisetsu-card/e/new-year/?'));
  const line = buildLineShareUrl(full, 'お正月', '山田 太郎');
  assert.ok(line.startsWith('https://line.me/R/share?text='));
  assert.ok(decodeURIComponent(line).includes(full));
});

test('sanitizeLine enforces max length and trims whitespace', () => {
  const s = sanitizeLine('  あ'.repeat(40), LIMITS.sender);
  assert.equal(s.length, LIMITS.sender);
});

test('recommended event switches smoothly across winter and spring seasons', () => {
  assert.equal(getRecommendedEvent(new Date('2026-12-22T12:00:00+09:00')).id, 'christmas');
  assert.equal(getRecommendedEvent(new Date('2026-12-29T12:00:00+09:00')).id, 'new-years-eve');
  assert.equal(getRecommendedEvent(new Date('2027-01-02T12:00:00+09:00')).id, 'new-year');
  assert.equal(getRecommendedEvent(new Date('2027-02-03T12:00:00+09:00')).id, 'setsubun');
  assert.equal(getRecommendedEvent(new Date('2027-03-02T12:00:00+09:00')).id, 'hinamatsuri');
  assert.equal(getRecommendedEvent(new Date('2027-03-18T12:00:00+09:00')).id, 'graduation');
  assert.equal(getRecommendedEvent(new Date('2027-04-06T12:00:00+09:00')).id, 'entrance');
});
