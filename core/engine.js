import { getReadyEvent } from './catalog.js';
import {
  LIMITS,
  buildCardUrl,
  buildLineShareUrl,
  parseCardParams,
  sanitizeLine,
} from './params.js';
import { initGA4, trackEvent } from './ga4.js';
import { createSurprise } from './surprise.js';
import { ART } from './art.js';

const MOTION_KEY = 'kisetsu.motion.v1';

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (typeof text === 'string') el.textContent = text;
  return el;
}

function parseTrustedSvg(svgMarkup) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgMarkup, 'image/svg+xml');
  const root = doc.documentElement;
  if (!root || root.nodeName.toLowerCase() !== 'svg') {
    throw new Error('SVGテーマを読み込めませんでした');
  }
  return document.importNode(root, true);
}

function createParticleLayer(canvas, spec, isPausedFn) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return { burst() {}, refresh() {}, destroy() {} };

  const count = Math.min(48, Math.max(12, spec.count || 36));
  const ambient = [];
  const bursts = [];
  let width = 1;
  let height = 1;
  let rafId = null;
  let lastTs = 0;

  const rand = (a, b) => a + Math.random() * (b - a);

  function seedParticle(randomY) {
    const type = spec.ambient || 'snow';
    const isRising = type === 'ember' || type === 'lantern';
    return {
      x: rand(0, width),
      y: randomY ? rand(0, height) : (isRising ? height + 16 : -16),
      r: type === 'gold' ? rand(1.4, 3.8) : type === 'petal' ? rand(3.5, 6.2) : rand(1.5, 3.6),
      vy: isRising ? -rand(16, 40) : rand(18, 48),
      vx: rand(-14, 14),
      phase: rand(0, Math.PI * 2),
      alpha: rand(0.35, 0.9),
      color: Math.random() > 0.72 ? (spec.accentColor || '#ffe08a') : (spec.ambientColor || '#ffffff'),
    };
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (ambient.length === 0) {
      for (let i = 0; i < count; i++) ambient.push(seedParticle(true));
    }
  }

  function burst(nx = 0.5, ny = 0.42) {
    if (isPausedFn()) return;
    const ox = width * nx;
    const oy = height * ny;
    const colors = spec.burstColors || ['#ffe08a', '#fff6d1', '#f7b267'];
    const add = Math.min(72 - bursts.length, 32);
    for (let i = 0; i < add; i++) {
      const ang = rand(0, Math.PI * 2);
      const spd = rand(40, 190);
      bursts.push({
        x: ox,
        y: oy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 45,
        life: 1,
        decay: rand(0.45, 0.95),
        r: rand(2.2, 5.2),
        rot: rand(0, Math.PI * 2),
        vrot: rand(-4, 4),
        color: colors[i % colors.length],
      });
    }
    ensureLoop();
  }

  function drawStar(x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * i) / 4;
      const rad = i % 2 === 0 ? r : r * 0.36;
      const px = x + Math.cos(a) * rad;
      const py = y + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  function renderFrame(dt) {
    ctx.clearRect(0, 0, width, height);
    const type = spec.ambient || 'snow';
    const isRising = type === 'ember' || type === 'lantern';

    for (let i = 0; i < ambient.length; i++) {
      const p = ambient[i];
      p.phase += dt * 1.4;
      p.x += (p.vx + Math.sin(p.phase) * 14) * dt;
      p.y += p.vy * dt;
      if ((!isRising && p.y > height + 18) || (isRising && p.y < -18) || p.x < -20 || p.x > width + 20) {
        ambient[i] = seedParticle(false);
        continue;
      }
      ctx.globalAlpha = p.alpha * (0.65 + 0.35 * Math.sin(p.phase * 1.6));
      ctx.fillStyle = p.color;
      if (type === 'petal') {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.phase);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (type === 'gold') {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.phase * 0.9);
        ctx.fillRect(-p.r, -p.r * 0.55, p.r * 2, p.r * 1.1);
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.vy += 110 * dt;
      b.rot += b.vrot * dt;
      b.life -= b.decay * dt;
      if (b.life <= 0) {
        bursts.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, b.life);
      ctx.fillStyle = b.color;
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      drawStar(0, 0, b.r * (0.7 + b.life * 0.6));
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  function step(ts) {
    rafId = null;
    if (isPausedFn() || document.hidden) return;
    if (!lastTs) lastTs = ts;
    const elapsed = ts - lastTs;
    if (elapsed >= 32) {
      const dt = Math.min(0.08, elapsed / 1000);
      lastTs = ts;
      renderFrame(dt);
    }
    rafId = requestAnimationFrame(step);
  }

  function ensureLoop() {
    if (rafId !== null || isPausedFn() || document.hidden) return;
    lastTs = 0;
    rafId = requestAnimationFrame(step);
  }

  function refresh() {
    if (isPausedFn() || document.hidden) {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (isPausedFn()) {
        ctx.clearRect(0, 0, width, height);
      }
      return;
    }
    ensureLoop();
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', refresh);
  ensureLoop();

  return {
    burst,
    refresh,
    destroy() {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', refresh);
    },
  };
}

function applyThemeVars(app, theme) {
  const pal = theme.palette || {};
  const map = {
    '--kc-bg': pal.bg,
    '--kc-bg-solid': pal.bgSolid || '#0b1e3b',
    '--kc-accent': pal.accent,
    '--kc-card-bg': pal.cardBg,
    '--kc-card-border': pal.cardBorder,
    '--kc-card-text': pal.cardText,
    '--kc-sub-text': pal.subText,
    '--kc-btn-bg': pal.btnBg,
    '--kc-btn-text': pal.btnText,
    '--kc-ring': pal.ringColor || pal.accent,
  };
  for (const [k, v] of Object.entries(map)) {
    if (v) app.style.setProperty(k, v);
  }
  if (theme.isLight) app.classList.add('is-light');
}

function injectThemeStyle(cssText) {
  if (!cssText) return;
  let style = document.getElementById('kc-theme-style');
  if (!style) {
    style = document.createElement('style');
    style.id = 'kc-theme-style';
    document.head.appendChild(style);
  }
  style.textContent = cssText;
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand('copy');
  ta.remove();
  return ok;
}

export async function bootCardViewer(eventId) {
  const root = document.getElementById('kc-app');
  if (!root) return;

  const event = getReadyEvent(eventId);
  const state = parseCardParams(window.location.search, event.id);

  initGA4({ hasPersonalData: state.hasPersonalData });

  let theme;
  try {
    const mod = await import(`../themes/${event.id}/${state.designId}.js`);
    theme = mod.default;
  } catch (err) {
    const fallbackId = event.designs[0].id;
    const mod = await import(`../themes/${event.id}/${fallbackId}.js`);
    theme = mod.default;
  }

  injectThemeStyle(theme.css || '');
  applyThemeVars(root, theme);
  root.classList.toggle('no-sender', !state.sender);
  document.title = `${event.title}カード | 季節のデジタルカード`;

  const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduceMq.matches;
  try {
    const stored = localStorage.getItem(MOTION_KEY);
    if (stored === 'paused') paused = true;
    else if (stored === 'play') paused = false;
  } catch (e) {}

  let stage = 0;
  let revealTracked = false;

  const canvas = createEl('canvas', 'kc-particles');
  canvas.setAttribute('aria-hidden', 'true');
  root.appendChild(canvas);

  const topBar = createEl('div', 'kc-top-bar');
  const studioUrl = new URL('../../', window.location.href).href;
  const backLink = createEl('a', 'kc-chip', 'カードを作る');
  backLink.href = studioUrl;

  const motionBtn = createEl('button', 'kc-chip', paused ? '動きを再生' : '動きを止める');
  motionBtn.type = 'button';
  motionBtn.id = 'kc-motion-toggle';
  motionBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
  topBar.append(backLink, motionBtn);
  root.appendChild(topBar);

  const intro = createEl('div', 'kc-intro');
  intro.id = 'kc-intro';
  if (state.sender) {
    const senderSpan = createEl('span', 'kc-intro-sender', state.sender);
    intro.append(senderSpan, document.createTextNode(theme.prompts.introLead));
  } else {
    intro.textContent = theme.prompts.introGeneric;
  }
  root.appendChild(intro);

  const stageWrap = createEl('div', 'kc-stage-wrap');
  const sceneStage = createEl('div', 'kc-scene-stage');
  const artNames = (ART[event.id] || '').split(' ');
  const artUrl = (name) => new URL(`../art/${event.id}/${name}.webp`, import.meta.url).href;
  let scene = null;
  if (artNames.includes(state.designId)) {
    scene = await import('./scene.js');
    if (theme.artPrompts) [theme.prompts.step1, theme.prompts.step2] = theme.artPrompts;
    theme = { ...theme, hotspots: theme.artHotspots || theme.hotspots, stageTag: null };
    const img = createEl('img', 'kc-art');
    img.alt = `${event.title}のイラスト`;
    img.src = artUrl(state.designId);
    const live = scene.buildLiveScene(img, theme.artScene || [], artUrl);
    img.onerror = () => live.replaceWith(parseTrustedSvg(theme.svg));
    sceneStage.appendChild(live);
  } else {
    sceneStage.appendChild(parseTrustedSvg(theme.svg));
  }

  let stageTagEl = null;
  if (theme.stageTag && state.sender) {
    stageTagEl = createEl('span', 'kc-stage-tag', `${theme.prompts.senderTagPrefix || '送り主：'}${state.sender}`);
    stageTagEl.style.left = `${theme.stageTag.x}%`;
    stageTagEl.style.top = `${theme.stageTag.y}%`;
    stageTagEl.style.maxWidth = `${theme.stageTag.maxW || 130}px`;
    if (theme.stageTag.color) stageTagEl.style.color = theme.stageTag.color;
    sceneStage.appendChild(stageTagEl);
  }

  const hs1 = createEl('button', 'kc-hotspot');
  hs1.type = 'button';
  hs1.id = 'kc-hotspot-1';
  hs1.style.left = `${theme.hotspots[0].x}%`;
  hs1.style.top = `${theme.hotspots[0].y}%`;
  hs1.style.width = `${theme.hotspots[0].w}%`;
  hs1.style.height = `${theme.hotspots[0].h}%`;
  hs1.setAttribute('aria-label', theme.hotspots[0].label);

  const hs2 = createEl('button', 'kc-hotspot');
  hs2.type = 'button';
  hs2.id = 'kc-hotspot-2';
  hs2.style.left = `${theme.hotspots[1].x}%`;
  hs2.style.top = `${theme.hotspots[1].y}%`;
  hs2.style.width = `${theme.hotspots[1].w}%`;
  hs2.style.height = `${theme.hotspots[1].h}%`;
  hs2.setAttribute('aria-label', theme.hotspots[1].label);
  hs2.hidden = true;

  sceneStage.append(hs1, hs2);
  stageWrap.appendChild(sceneStage);
  root.appendChild(stageWrap);

  const hint = createEl('div', 'kc-hint', theme.prompts.step1);
  hint.id = 'kc-hint';
  hint.setAttribute('role', 'status');
  hint.setAttribute('aria-live', 'polite');
  root.appendChild(hint);

  const reveal = createEl('section', 'kc-reveal');
  reveal.id = 'kc-reveal';
  reveal.setAttribute('aria-label', 'カードメッセージ');
  reveal.setAttribute('aria-hidden', 'true');

  const revealTitle = createEl('h1', 'kc-reveal-title', theme.prompts.revealTitle);
  reveal.appendChild(revealTitle);

  if (state.recipient) {
    reveal.appendChild(createEl('p', 'kc-reveal-to', `${state.recipient}さんへ`));
  }

  const revealMsg = createEl('p', 'kc-reveal-message', state.displayMessage);
  revealMsg.id = 'kc-reveal-message';
  reveal.appendChild(revealMsg);

  if (state.sender) {
    const fromEl = createEl('p', 'kc-reveal-from', `${theme.prompts.revealFromPrefix}${state.sender}`);
    fromEl.id = 'kc-reveal-from';
    reveal.appendChild(fromEl);
  }

  const relay = createEl('details', 'kc-relay');
  const relaySummary = createEl('summary', 'kc-relay-summary', '自分の名前で作って送る');
  const relayBody = createEl('div', 'kc-relay-body');

  const nameLabel = createEl('label', 'kc-label', 'あなたのお名前（最大24文字）');
  nameLabel.setAttribute('for', 'kc-relay-name');
  const nameInput = createEl('input', 'kc-input');
  nameInput.id = 'kc-relay-name';
  nameInput.type = 'text';
  nameInput.maxLength = LIMITS.sender;
  nameInput.placeholder = '例：山田 太郎';
  nameInput.autocomplete = 'name';

  const shareRow = createEl('div', 'kc-share-row');
  const lineBtn = createEl('a', 'kc-btn kc-btn-line', 'LINEで送る');
  lineBtn.target = '_blank';
  lineBtn.rel = 'noopener noreferrer';
  const copyBtn = createEl('button', 'kc-btn kc-btn-ghost', 'URLをコピー');
  copyBtn.type = 'button';
  const qrBtn = createEl('button', 'kc-btn kc-btn-ghost', 'QRコード');
  qrBtn.type = 'button';

  const shareStatus = createEl('p', 'kc-copy-status', '');
  shareStatus.setAttribute('role', 'status');
  shareStatus.setAttribute('aria-live', 'polite');

  const qrBox = createEl('div', 'kc-qr-box');
  qrBox.hidden = true;
  const qrCanvas = document.createElement('canvas');
  const qrSave = createEl('a', 'kc-btn kc-btn-ghost-light', '画像を保存');
  qrSave.download = `kisetsu-${event.id}-${state.designId}.png`;
  qrBox.append(qrCanvas, qrSave);

  shareRow.append(lineBtn, copyBtn, qrBtn);
  if (typeof navigator.share === 'function') {
    const nativeBtn = createEl('button', 'kc-btn kc-btn-ghost', '端末で共有');
    nativeBtn.type = 'button';
    nativeBtn.addEventListener('click', async () => {
      const url = getRelayUrl();
      try {
        await navigator.share({ title: `${event.title}カード`, text: `${event.title}のデジタルカード`, url });
        trackEvent('kisetsu_card_share', { event_id: event.id, design_id: state.designId, share_method: 'native' });
      } catch (e) {}
    });
    shareRow.appendChild(nativeBtn);
  }

  const getRelayUrl = () => {
    const sender = sanitizeLine(nameInput.value, LIMITS.sender);
    return buildCardUrl(studioUrl, event.id, {
      designId: state.designId,
      sender,
      recipient: '',
      messageIndex: state.messageIndex,
      customMessage: '',
    });
  };

  const syncRelayLinks = () => {
    const url = getRelayUrl();
    const sender = sanitizeLine(nameInput.value, LIMITS.sender);
    lineBtn.href = buildLineShareUrl(url, event.title, sender);
  };

  nameInput.addEventListener('input', () => {
    syncRelayLinks();
    qrBox.hidden = true;
    shareStatus.textContent = '';
  });

  lineBtn.addEventListener('click', () => {
    syncRelayLinks();
    trackEvent('kisetsu_card_share', { event_id: event.id, design_id: state.designId, share_method: 'line' });
  });

  copyBtn.addEventListener('click', async () => {
    const url = getRelayUrl();
    const ok = await copyText(url);
    shareStatus.textContent = ok ? '共有URLをコピーしました。' : 'コピーできませんでした。';
    trackEvent('kisetsu_card_share', { event_id: event.id, design_id: state.designId, share_method: 'copy' });
  });

  qrBtn.addEventListener('click', async () => {
    const url = getRelayUrl();
    const { renderQrCanvas } = await import('./qr-lazy.js');
    renderQrCanvas(qrCanvas, url, { scale: 5, margin: 4 });
    qrSave.href = qrCanvas.toDataURL('image/png');
    qrBox.hidden = false;
    shareStatus.textContent = 'QRコードを作成しました。';
    trackEvent('kisetsu_card_share', { event_id: event.id, design_id: state.designId, share_method: 'qr' });
  });

  syncRelayLinks();
  relayBody.append(nameLabel, nameInput, shareRow, shareStatus, qrBox);
  relay.append(relaySummary, relayBody);

  const actions = createEl('div', 'kc-reveal-actions');
  const replayBtn = createEl('button', 'kc-btn kc-btn-ghost', 'もう一度見る');
  replayBtn.type = 'button';
  const moreLink = createEl('a', 'kc-btn kc-btn-ghost', 'ほかの行事・デザイン');
  moreLink.href = studioUrl;
  actions.append(replayBtn, moreLink);

  const disclaimer = createEl(
    'p',
    'kc-disclaimer',
    '入力されたお名前・メッセージを表示しています（サーバー保存なし）'
  );

  reveal.append(actions, relay, disclaimer);
  root.appendChild(reveal);
  if (scene) scene.setupViewing(root, reveal, actions);
  if (window.ResizeObserver) {
    new ResizeObserver(() => root.style.setProperty('--kc-reveal-h', `${reveal.offsetHeight}px`)).observe(reveal);
  }

  const particles = createParticleLayer(canvas, theme.particles || {}, () => paused);

  function syncMotionUi() {
    root.classList.toggle('is-motion-paused', paused);
    motionBtn.textContent = paused ? '動きを再生' : '動きを止める';
    motionBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    particles.refresh();
  }

  const surprise = createSurprise({
    root,
    eventId: event.id,
    title: theme.prompts.revealTitle,
    recipient: state.recipient,
    burst: particles.burst,
    parseSvg: parseTrustedSvg,
    flyerUrl: artNames.includes('flyer') ? artUrl('flyer') : '',
    pop: scene && scene.createPop(state.designId, theme.artExtras, artUrl),
  });

  function setStage(next) {
    stage = next;
    root.classList.remove('is-viewing');
    root.classList.remove('stage-0', 'stage-1', 'stage-2');
    root.classList.add(`stage-${stage}`);
    hs1.hidden = stage !== 0;
    hs2.hidden = stage !== 1;
    reveal.setAttribute('aria-hidden', stage === 2 ? 'false' : 'true');
    // 絵を全部見せてから、ボタンを押した人にメッセージを出す
    if (scene && stage === 2 && !paused) root.classList.add('is-viewing');
    if (stageTagEl) {
      const showAt = theme.stageTag.showAtStage ?? 1;
      stageTagEl.classList.toggle('is-visible', stage >= showAt);
    }
    hint.classList.remove('kc-nudge');
    if (stage === 0) {
      hint.textContent = `①${theme.prompts.step1}してね`;
      relay.open = false;
      qrBox.hidden = true;
    } else if (stage === 1) {
      hint.textContent = `②${theme.prompts.step2}してね`;
      particles.burst(theme.hotspots[0].x / 100, theme.hotspots[0].y / 100);
    } else if (stage === 2) {
      hint.textContent = '③メッセージが届きました';
      if (!revealTracked) {
        revealTracked = true;
        trackEvent('kisetsu_card_reveal', {
          event_id: event.id,
          design_id: state.designId,
          has_custom_message: Boolean(state.customMessage),
        });
      }
    }
  }

  function beam() {
    if (paused) return;
    const [a, b] = theme.hotspots;
    const w = sceneStage.offsetWidth / 100;
    const h = sceneStage.offsetHeight / 100;
    const line = createEl('i', 'kc-beam');
    line.style.cssText = `left:${a.x}%;top:${a.y}%;width:${Math.hypot((b.x - a.x) * w, (b.y - a.y) * h)}px;rotate:${Math.atan2((b.y - a.y) * h, (b.x - a.x) * w)}rad`;
    sceneStage.appendChild(line);
    setTimeout(() => line.remove(), 1500);
  }

  const nudged = [];
  sceneStage.addEventListener('click', (ev) => {
    if (stage > 1 || nudged[stage] || ev.target.closest('.kc-hotspot')) return;
    nudged[stage] = true;
    hint.classList.add('kc-nudge');
  });

  let readTimer = 0;
  hs1.addEventListener('click', () => {
    beam();
    setStage(1);
    hs2.focus({ preventScroll: true });
  });

  hs2.addEventListener('click', () => {
    if (paused) {
      setStage(2);
      return;
    }
    const r = hs2.getBoundingClientRect();
    hs2.hidden = true;
    hint.textContent = 'おや…？';
    surprise.play(() => {
      setStage(2);
      if (scene) readTimer = setTimeout(() => root.classList.remove('is-viewing', 'is-finale'), 2400);
    }, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
  });

  replayBtn.addEventListener('click', () => {
    clearTimeout(readTimer);
    surprise.cancel();
    setStage(0);
    hs1.focus({ preventScroll: true });
  });

  motionBtn.addEventListener('click', () => {
    paused = !paused;
    try {
      localStorage.setItem(MOTION_KEY, paused ? 'paused' : 'play');
    } catch (e) {}
    syncMotionUi();
    if (paused) stopSurprise();
  });

  if (reduceMq.addEventListener) {
    reduceMq.addEventListener('change', (ev) => {
      if (ev.matches) {
        paused = true;
        syncMotionUi();
        stopSurprise();
      }
    });
  }

  function stopSurprise() {
    const charging = root.classList.contains('is-charging');
    surprise.cancel();
    if (charging) setStage(2);
  }

  syncMotionUi();
  setStage(0);

  trackEvent('kisetsu_card_open', {
    event_id: event.id,
    design_id: state.designId,
    has_custom_message: Boolean(state.customMessage),
  });
}
