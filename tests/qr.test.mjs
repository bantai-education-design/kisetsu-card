import assert from 'node:assert/strict';
import test from 'node:test';
import { encodeMatrix } from '../core/qr-lazy.js';

// GF(256) syndrome & structural verification matching ISO/IEC 18004
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function gfMul(a, b) {
  return a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

const ALIGNMENT = [
  null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34],
  [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54],
  [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74],
  [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90],
  [6, 28, 50, 72, 94], [6, 26, 50, 74, 98], [6, 30, 54, 78, 102], [6, 28, 54, 80, 106],
  [6, 32, 58, 84, 110], [6, 30, 58, 86, 114], [6, 34, 62, 90, 118], [6, 26, 50, 74, 98, 122],
];
const RS_SPEC = [
  null,
  [10, 1, 16, 0, 0], [16, 1, 28, 0, 0], [26, 1, 44, 0, 0], [18, 2, 32, 0, 0],
  [24, 2, 43, 0, 0], [16, 4, 27, 0, 0], [18, 4, 31, 0, 0], [22, 2, 38, 2, 39],
  [22, 3, 36, 2, 37], [26, 4, 43, 1, 44], [30, 1, 50, 4, 51], [22, 6, 36, 2, 37],
  [22, 8, 37, 1, 38], [24, 4, 40, 5, 41], [24, 5, 41, 5, 42], [28, 7, 45, 3, 46],
  [28, 10, 46, 1, 47], [26, 9, 43, 4, 44], [26, 3, 44, 11, 45], [26, 3, 41, 13, 42],
  [26, 17, 42, 0, 0], [28, 17, 46, 0, 0], [28, 4, 47, 14, 48], [28, 6, 45, 14, 46],
  [28, 8, 47, 13, 48], [28, 19, 46, 4, 47], [28, 22, 45, 3, 46], [28, 3, 45, 23, 46],
];

function maskBit(mask, r, c) {
  switch (mask) {
    case 0: return (r + c) % 2 === 0;
    case 1: return r % 2 === 0;
    case 2: return c % 3 === 0;
    case 3: return (r + c) % 3 === 0;
    case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    default: return false;
  }
}

function buildReserved(version) {
  const size = 17 + version * 4;
  const res = Array.from({ length: size }, () => new Uint8Array(size));
  const markFinder = (tr, tc) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = tr + dr, c = tc + dc;
        if (r >= 0 && c >= 0 && r < size && c < size) res[r][c] = 1;
      }
    }
  };
  markFinder(0, 0);
  markFinder(0, size - 7);
  markFinder(size - 7, 0);
  for (let i = 8; i < size - 8; i++) { res[6][i] = 1; res[i][6] = 1; }
  for (const cr of ALIGNMENT[version]) {
    for (const cc of ALIGNMENT[version]) {
      const inFinder = (cr <= 8 && cc <= 8) || (cr <= 8 && cc >= size - 9) || (cr >= size - 9 && cc <= 8);
      if (inFinder) continue;
      for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) res[cr + dr][cc + dc] = 1;
    }
  }
  for (let i = 0; i <= 8; i++) { if (i !== 6) { res[8][i] = 1; res[i][8] = 1; } }
  for (let i = 0; i < 8; i++) res[8][size - 1 - i] = 1;
  for (let i = 0; i < 7; i++) res[size - 1 - i][8] = 1;
  res[size - 8][8] = 1;
  if (version >= 7) {
    for (let i = 0; i < 18; i++) {
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      res[a][b] = 1;
      res[b][a] = 1;
    }
  }
  return res;
}

function bchFormatCheck(val) {
  let r = val ^ 0x5412;
  for (let i = 14; i >= 10; i--) {
    if ((r >>> i) & 1) r ^= 0x537 << (i - 10);
  }
  return r;
}

function bchVersionCheck(val) {
  let r = val;
  for (let i = 17; i >= 12; i--) {
    if ((r >>> i) & 1) r ^= 0x1f25 << (i - 12);
  }
  return r;
}

function decodeAndVerify(text) {
  const { version, mask, size, modules } = encodeMatrix(text);
  assert.equal(size, 17 + version * 4);
  assert.equal(modules[size - 8][8], 1, 'dark module must be set');

  // Verify format info copies match and pass BCH(15,5)
  const coords1 = [
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
    [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
  ];
  let f1 = 0, f2 = 0;
  for (let i = 0; i < 15; i++) {
    f1 = (f1 << 1) | modules[coords1[i][0]][coords1[i][1]];
    const bit2 = i < 7 ? modules[size - 1 - i][8] : modules[8][size - 15 + i];
    f2 = (f2 << 1) | bit2;
  }
  assert.equal(f1, f2, 'format info copies must match');
  assert.equal(bchFormatCheck(f1), 0, 'format info BCH syndrome must be 0');
  const unmasked = f1 ^ 0x5412;
  assert.equal((unmasked >>> 13) & 0b11, 0b00, 'EC level must be M');
  assert.equal((unmasked >>> 10) & 0b111, mask, 'mask bits must match');

  if (version >= 7) {
    let v1 = 0, v2 = 0;
    for (let i = 17; i >= 0; i--) {
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      v1 = (v1 << 1) | modules[a][b];
      v2 = (v2 << 1) | modules[b][a];
    }
    assert.equal(v1, v2, 'version info copies must match');
    assert.equal(bchVersionCheck(v1), 0, 'version info BCH syndrome must be 0');
    assert.equal(v1 >>> 12, version, 'version info payload must match');
  }

  // Read interleaved codewords back
  const res = buildReserved(version);
  const bits = [];
  let upward = true;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      const r = upward ? size - 1 - vert : vert;
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        if (res[r][c]) continue;
        let bit = modules[r][c];
        if (maskBit(mask, r, c)) bit ^= 1;
        bits.push(bit);
      }
    }
    upward = !upward;
  }

  const [ecLen, g1, d1, g2, d2] = RS_SPEC[version];
  const totalData = g1 * d1 + g2 * d2;
  const totalBlocks = g1 + g2;
  const totalBytes = totalData + totalBlocks * ecLen;
  assert.ok(bits.length >= totalBytes * 8, `V${version} capacity mismatch: ${bits.length} < ${totalBytes * 8}`);
  const remBits = bits.length - totalBytes * 8;
  assert.ok(remBits >= 0 && remBits <= 7, `V${version} unexpected remainder bits: ${remBits}`);

  const cw = new Uint8Array(totalBytes);
  for (let i = 0; i < totalBytes; i++) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i * 8 + j];
    cw[i] = b;
  }

  // Deinterleave data and EC blocks
  const blockDataLens = [
    ...Array(g1).fill(d1),
    ...Array(g2).fill(d2),
  ];
  const dataBlocks = blockDataLens.map((len) => new Uint8Array(len));
  const ecBlocks = blockDataLens.map(() => new Uint8Array(ecLen));
  let ptr = 0;
  const maxD = Math.max(d1, d2);
  for (let i = 0; i < maxD; i++) {
    for (let b = 0; b < totalBlocks; b++) {
      if (i < blockDataLens[b]) dataBlocks[b][i] = cw[ptr++];
    }
  }
  for (let i = 0; i < ecLen; i++) {
    for (let b = 0; b < totalBlocks; b++) ecBlocks[b][i] = cw[ptr++];
  }

  // Check GF(256) Reed-Solomon syndromes = 0 for every root alpha^0 .. alpha^(ecLen-1)
  for (let b = 0; b < totalBlocks; b++) {
    const fullBlock = Uint8Array.from([...dataBlocks[b], ...ecBlocks[b]]);
    for (let s = 0; s < ecLen; s++) {
      let syn = 0;
      const root = GF_EXP[s];
      for (const byte of fullBlock) {
        syn = gfMul(syn, root) ^ byte;
      }
      assert.equal(syn, 0, `V${version} block ${b} syndrome ${s} non-zero`);
    }
  }

  // Decode Byte-mode UTF-8 payload
  const stream = [];
  for (const b of dataBlocks) for (const byte of b) {
    for (let i = 7; i >= 0; i--) stream.push((byte >>> i) & 1);
  }
  let pos = 0;
  const read = (n) => {
    let v = 0;
    for (let i = 0; i < n; i++) v = (v << 1) | stream[pos++];
    return v;
  };
  assert.equal(read(4), 0b0100, 'mode must be Byte');
  const len = read(version <= 9 ? 8 : 16);
  const out = new Uint8Array(len);
  for (let i = 0; i < len; i++) out[i] = read(8);
  const decoded = new TextDecoder().decode(out);
  assert.equal(decoded, text, 'round-trip UTF-8 decode must match input');
}

test('QR encodes and round-trip verifies short URLs, Japanese URLs, and long URLs (V1..V16)', () => {
  const samples = [
    'https://bantai-education-design.github.io/kisetsu-card/',
    'https://bantai-education-design.github.io/kisetsu-card/e/christmas/?f=' + encodeURIComponent('山田太郎'),
    'https://bantai-education-design.github.io/kisetsu-card/e/new-year/?d=kinpaku-wamodern&f=' +
      encodeURIComponent('山田 太郎') +
      '&t=' + encodeURIComponent('田中 花子') +
      '&c=' + encodeURIComponent('新しい一年が、笑顔と健康に満ちた実り豊かな年になりますように。今年もよろしくお願いいたします！'),
    'a'.repeat(390),
  ];
  for (const s of samples) decodeAndVerify(s);
});

test('QR module layout matches exact ISO capacities across versions 1..28', () => {
  for (let v = 1; v <= 28; v++) {
    const [, g1, d1, g2, d2] = RS_SPEC[v];
    const dataBytes = g1 * d1 + g2 * d2;
    const headerBytes = v <= 9 ? 2 : 3;
    const maxBytes = dataBytes - headerBytes;
    decodeAndVerify('x'.repeat(maxBytes));
  }
});
