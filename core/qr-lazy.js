// 純JS標準QRコードエンコーダ（ISO/IEC 18004 / Byte mode UTF-8 / 誤り訂正レベルM / V1〜V16）
// ボタン押下時のみ動的 import() されるため、初期読み込みには一切含まれない。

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

function rsGeneratorPoly(ecLen) {
  let poly = [1];
  for (let i = 0; i < ecLen; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const root = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], root);
    }
    poly = next;
  }
  return poly;
}

function rsComputeEc(data, ecLen) {
  const gen = rsGeneratorPoly(ecLen);
  const rem = new Uint8Array(ecLen);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ rem[0];
    for (let j = 0; j < ecLen - 1; j++) rem[j] = rem[j + 1];
    rem[ecLen - 1] = 0;
    if (factor !== 0) {
      for (let j = 0; j < ecLen; j++) {
        rem[j] ^= gfMul(gen[j + 1], factor);
      }
    }
  }
  return rem;
}

// [ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data, alignmentCenters[]]
const VERSION_TABLE = [
  null,
  [10, 1, 16, 0, 0, []],
  [16, 1, 28, 0, 0, [6, 18]],
  [26, 1, 44, 0, 0, [6, 22]],
  [18, 2, 32, 0, 0, [6, 26]],
  [24, 2, 43, 0, 0, [6, 30]],
  [16, 4, 27, 0, 0, [6, 34]],
  [18, 4, 31, 0, 0, [6, 22, 38]],
  [22, 2, 38, 2, 39, [6, 24, 42]],
  [22, 3, 36, 2, 37, [6, 26, 46]],
  [26, 4, 43, 1, 44, [6, 28, 50]],
  [30, 1, 50, 4, 51, [6, 30, 54]],
  [22, 6, 36, 2, 37, [6, 32, 58]],
  [22, 8, 37, 1, 38, [6, 34, 62]],
  [24, 4, 40, 5, 41, [6, 26, 46, 66]],
  [24, 5, 41, 5, 42, [6, 26, 48, 70]],
  [28, 7, 45, 3, 46, [6, 26, 50, 74]],
  [28, 10, 46, 1, 47, [6, 30, 54, 78]],
  [26, 9, 43, 4, 44, [6, 30, 56, 82]],
  [26, 3, 44, 11, 45, [6, 30, 58, 86]],
  [26, 3, 41, 13, 42, [6, 34, 62, 90]],
  [26, 17, 42, 0, 0, [6, 28, 50, 72, 94]],
  [28, 17, 46, 0, 0, [6, 26, 50, 74, 98]],
  [28, 4, 47, 14, 48, [6, 30, 54, 78, 102]],
  [28, 6, 45, 14, 46, [6, 28, 54, 80, 106]],
  [28, 8, 47, 13, 48, [6, 32, 58, 84, 110]],
  [28, 19, 46, 4, 47, [6, 30, 58, 86, 114]],
  [28, 22, 45, 3, 46, [6, 34, 62, 90, 118]],
  [28, 3, 45, 23, 46, [6, 26, 50, 74, 98, 122]],
];

function chooseVersion(byteLen) {
  for (let v = 1; v < VERSION_TABLE.length; v++) {
    const [, g1, d1, g2, d2] = VERSION_TABLE[v];
    const dataBytes = g1 * d1 + g2 * d2;
    const countBits = v <= 9 ? 8 : 16;
    const capacityBits = dataBytes * 8;
    const requiredBits = 4 + countBits + byteLen * 8;
    if (requiredBits <= capacityBits) return v;
  }
  throw new Error('URLが長すぎてQRコードに変換できませんでした');
}

function buildDataCodewords(bytes, version) {
  const [, g1, d1, g2, d2] = VERSION_TABLE[version];
  const totalData = g1 * d1 + g2 * d2;
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
  };
  pushBits(0b0100, 4); // Byte mode
  pushBits(bytes.length, version <= 9 ? 8 : 16);
  for (const b of bytes) pushBits(b, 8);
  const maxBits = totalData * 8;
  const termLen = Math.min(4, maxBits - bits.length);
  for (let i = 0; i < termLen; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);
  const out = new Uint8Array(totalData);
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
    out[i / 8] = byte;
  }
  const pads = [0xec, 0x11];
  let idx = bits.length / 8;
  for (let p = 0; idx < totalData; idx++, p++) out[idx] = pads[p & 1];
  return out;
}

function interleaveBlocks(data, version) {
  const [ecLen, g1, d1, g2, d2] = VERSION_TABLE[version];
  const dataBlocks = [];
  const ecBlocks = [];
  let offset = 0;
  for (let i = 0; i < g1; i++) {
    const b = data.subarray(offset, offset + d1);
    dataBlocks.push(b);
    ecBlocks.push(rsComputeEc(b, ecLen));
    offset += d1;
  }
  for (let i = 0; i < g2; i++) {
    const b = data.subarray(offset, offset + d2);
    dataBlocks.push(b);
    ecBlocks.push(rsComputeEc(b, ecLen));
    offset += d2;
  }
  const result = [];
  const maxDataLen = Math.max(d1, d2);
  for (let i = 0; i < maxDataLen; i++) {
    for (const b of dataBlocks) if (i < b.length) result.push(b[i]);
  }
  for (let i = 0; i < ecLen; i++) {
    for (const b of ecBlocks) result.push(b[i]);
  }
  return Uint8Array.from(result);
}

function bchRemainder(val, poly, deg) {
  let r = val << deg;
  for (let i = deg + 5; i >= deg; i--) {
    if ((r >>> i) & 1) r ^= poly << (i - deg);
  }
  return r;
}

function formatBits(mask) {
  // EC Level M = 00
  const data = (0b00 << 3) | mask;
  const rem = bchRemainder(data, 0x537, 10);
  return ((data << 10) | rem) ^ 0x5412;
}

function versionBits(version) {
  let r = version << 12;
  for (let i = 17; i >= 12; i--) {
    if ((r >>> i) & 1) r ^= 0x1f25 << (i - 12);
  }
  return (version << 12) | r;
}

function maskCondition(mask, r, c) {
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

function createBaseMatrix(version) {
  const size = 17 + version * 4;
  const modules = Array.from({ length: size }, () => new Uint8Array(size));
  const reserved = Array.from({ length: size }, () => new Uint8Array(size));

  const setFn = (r, c, dark) => {
    if (r < 0 || c < 0 || r >= size || c >= size) return;
    modules[r][c] = dark ? 1 : 0;
    reserved[r][c] = 1;
  };

  const placeFinder = (tr, tc) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = tr + dr;
        const c = tc + dc;
        if (r < 0 || c < 0 || r >= size || c >= size) continue;
        const onOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 && (dr === 0 || dr === 6 || dc === 0 || dc === 6);
        const onCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        setFn(r, c, onOuter || onCore);
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    setFn(6, i, i % 2 === 0);
    setFn(i, 6, i % 2 === 0);
  }

  // Alignment patterns (may overlap timing patterns, skip only the 3 finder corners)
  const centers = VERSION_TABLE[version][5];
  for (const cr of centers) {
    for (const cc of centers) {
      const inTopLeft = cr <= 8 && cc <= 8;
      const inTopRight = cr <= 8 && cc >= size - 9;
      const inBottomLeft = cr >= size - 9 && cc <= 8;
      if (inTopLeft || inTopRight || inBottomLeft) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
          setFn(cr + dr, cc + dc, dark);
        }
      }
    }
  }

  // Format area reservations + dark module
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      reserved[8][i] = 1;
      reserved[i][8] = 1;
    }
  }
  for (let i = 0; i < 8; i++) reserved[8][size - 1 - i] = 1;
  for (let i = 0; i < 7; i++) reserved[size - 1 - i][8] = 1;
  setFn(size - 8, 8, true);

  // Version info blocks (V >= 7)
  if (version >= 7) {
    const vb = versionBits(version);
    for (let i = 0; i < 18; i++) {
      const bit = (vb >>> i) & 1;
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      setFn(a, b, bit);
      setFn(b, a, bit);
    }
  }

  return { size, modules, reserved };
}

function writeFormat(modules, size, mask) {
  const fb = formatBits(mask);
  const topLeftCoords = [
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
    [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
  ];
  for (let i = 0; i < 15; i++) {
    const bit = (fb >>> (14 - i)) & 1;
    const [r, c] = topLeftCoords[i];
    modules[r][c] = bit;
    if (i < 7) {
      modules[size - 1 - i][8] = bit;
    } else {
      modules[8][size - 15 + i] = bit;
    }
  }
}

function placeData(modules, reserved, size, codewords, mask) {
  let bitIdx = 0;
  const totalBits = codewords.length * 8;
  let upward = true;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      const r = upward ? size - 1 - vert : vert;
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        if (reserved[r][c]) continue;
        let bit = 0;
        if (bitIdx < totalBits) {
          bit = (codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
          bitIdx++;
        }
        if (maskCondition(mask, r, c)) bit ^= 1;
        modules[r][c] = bit;
      }
    }
    upward = !upward;
  }
}

function penaltyScore(modules, size) {
  let score = 0;
  // N1: 5+ consecutive same color in rows and cols
  const countLine = (get) => {
    let p = 0;
    for (let i = 0; i < size; i++) {
      let run = 1;
      let prev = get(i, 0);
      for (let j = 1; j < size; j++) {
        const cur = get(i, j);
        if (cur === prev) {
          run++;
        } else {
          if (run >= 5) p += 3 + (run - 5);
          prev = cur;
          run = 1;
        }
      }
      if (run >= 5) p += 3 + (run - 5);
    }
    return p;
  };
  score += countLine((r, c) => modules[r][c]);
  score += countLine((c, r) => modules[r][c]);

  // N2: 2x2 blocks
  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const v = modules[r][c];
      if (v === modules[r][c + 1] && v === modules[r + 1][c] && v === modules[r + 1][c + 1]) {
        score += 3;
      }
    }
  }

  // N3: finder-like pattern
  const checkPattern = (get) => {
    let p = 0;
    for (let i = 0; i < size; i++) {
      for (let j = 0; j <= size - 11; j++) {
        const matchA =
          get(i, j) === 1 && get(i, j + 1) === 0 && get(i, j + 2) === 1 &&
          get(i, j + 3) === 1 && get(i, j + 4) === 1 && get(i, j + 5) === 0 &&
          get(i, j + 6) === 1 && get(i, j + 7) === 0 && get(i, j + 8) === 0 &&
          get(i, j + 9) === 0 && get(i, j + 10) === 0;
        const matchB =
          get(i, j) === 0 && get(i, j + 1) === 0 && get(i, j + 2) === 0 &&
          get(i, j + 3) === 0 && get(i, j + 4) === 1 && get(i, j + 5) === 0 &&
          get(i, j + 6) === 1 && get(i, j + 7) === 1 && get(i, j + 8) === 1 &&
          get(i, j + 9) === 0 && get(i, j + 10) === 1;
        if (matchA || matchB) p += 40;
      }
    }
    return p;
  };
  score += checkPattern((r, c) => modules[r][c]);
  score += checkPattern((c, r) => modules[r][c]);

  // N4: dark ratio
  let dark = 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) dark += modules[r][c];
  }
  const pct = (dark * 100) / (size * size);
  score += Math.floor(Math.abs(pct - 50) / 5) * 10;
  return score;
}

export function encodeMatrix(text) {
  const bytes = new TextEncoder().encode(String(text || ''));
  const version = chooseVersion(bytes.length);
  const data = buildDataCodewords(bytes, version);
  const codewords = interleaveBlocks(data, version);
  const base = createBaseMatrix(version);

  let bestMask = 0;
  let bestScore = Infinity;
  let bestModules = null;

  for (let mask = 0; mask < 8; mask++) {
    const candidate = base.modules.map((row) => row.slice());
    placeData(candidate, base.reserved, base.size, codewords, mask);
    writeFormat(candidate, base.size, mask);
    const s = penaltyScore(candidate, base.size);
    if (s < bestScore) {
      bestScore = s;
      bestMask = mask;
      bestModules = candidate;
    }
  }

  return {
    version,
    mask: bestMask,
    size: base.size,
    modules: bestModules,
  };
}

export function renderQrCanvas(canvas, text, { scale = 6, margin = 4, dark = '#102b43', light = '#ffffff' } = {}) {
  const { size, modules } = encodeMatrix(text);
  const px = (size + margin * 2) * scale;
  canvas.width = px;
  canvas.height = px;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, px, px);
  ctx.fillStyle = dark;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (modules[r][c]) {
        ctx.fillRect((c + margin) * scale, (r + margin) * scale, scale, scale);
      }
    }
  }
  return { size, px };
}
