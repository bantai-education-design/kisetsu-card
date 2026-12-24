// Playwright E2E・XSS・減速設定・GA4監視・転送量計測・スクリーンショット撮影
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { READY_EVENTS } from '../core/catalog.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SHOT_DIR = process.env.SHOT_DIR || '';
if (SHOT_DIR) fs.mkdirSync(SHOT_DIR, { recursive: true });

const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
      let rel = decodeURIComponent(reqUrl.pathname);
      if (rel.endsWith('/')) rel += 'index.html';
      const filePath = path.join(ROOT, rel.replace(/^\/+/, ''));
      if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end('Not Found');
        return;
      }
      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, origin: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function run() {
  const { server, origin } = await startServer();
  const launchOpts = { headless: true };
  if (fs.existsSync('/usr/bin/google-chrome')) {
    launchOpts.executablePath = '/usr/bin/google-chrome';
  }
  const browser = await chromium.launch(launchOpts);
  const errors = [];
  const summary = { viewerBytes: {}, checksPassed: 0 };

  try {
    // 1. スタジオ画面（1440 / 390 / 320）＋入力＋QR生成＋URLコピー検証
    const ctx = await browser.newContext({
      viewport: { width: 1440, height: 960 },
      locale: 'ja-JP',
      permissions: ['clipboard-read', 'clipboard-write'],
    });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(`studio pageerror: ${e.message}`));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(`studio console: ${m.text()}`); });
    await page.route('**/*', (r) => {
      const u = new URL(r.request().url());
      return u.origin === origin ? r.continue() : r.abort();
    });

    await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true, 'studio 1440 overflow');
    await page.fill('#sender-input', '山田 太郎');
    await page.fill('#recipient-input', '田中 花子');
    await page.fill('#custom-message-input', 'いつもありがとうございます。よいお年をお迎えください。');
    await page.waitForTimeout(450);

    const generatedUrl = await page.locator('#share-url-box').innerText();
    assert.ok(generatedUrl.includes('f=') && generatedUrl.includes('t=') && generatedUrl.includes('c='), `unexpected share url: ${generatedUrl}`);

    await page.click('#copy-url-btn');
    await page.waitForFunction(() => document.getElementById('copy-status').textContent.includes('コピーしました'));

    await page.click('#qr-open-btn');
    await page.locator('#qr-dialog[open]').waitFor();
    const qrWidth = await page.locator('#qr-canvas').evaluate((c) => c.width);
    assert.ok(qrWidth >= 150, `QR canvas too small: ${qrWidth}`);
    if (SHOT_DIR) await page.screenshot({ path: path.join(SHOT_DIR, 'studio-1440-qr.png') });
    await page.click('#qr-close-btn');
    if (SHOT_DIR) await page.screenshot({ path: path.join(SHOT_DIR, 'studio-1440.png'), fullPage: true });
    await page.click('.event-tab[data-event-id="graduation"]');
    await page.waitForTimeout(300);
    if (SHOT_DIR) await page.screenshot({ path: path.join(SHOT_DIR, 'studio-grad-1440.png'), fullPage: true });
    summary.checksPassed++;

    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 844 });
      await page.waitForTimeout(200);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true, `studio ${width} overflow`);
      if (SHOT_DIR && width === 390) await page.screenshot({ path: path.join(SHOT_DIR, 'studio-390.png'), fullPage: true });
      summary.checksPassed++;
    }
    await ctx.close();

    // 2. 全9デザイン（3行事×3デザイン）の2タップ完走・転送量・リレー作成・XSS・キーボード検証
    for (const ev of READY_EVENTS) {
      for (const d of ev.designs) {
        const vCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'ja-JP' });
        const vPage = await vCtx.newPage();
        let bytes = 0;
        vPage.on('pageerror', (e) => errors.push(`${ev.id}/${d.id} pageerror: ${e.message}`));
        vPage.on('console', (m) => { if (m.type() === 'error') errors.push(`${ev.id}/${d.id} console: ${m.text()}`); });
        vPage.on('response', async (resp) => {
          try {
            if (new URL(resp.url()).origin === origin && !resp.url().includes('/art/')) {
              const buf = await resp.body();
              bytes += buf.length;
            }
          } catch (e) {}
        });
        await vPage.route('**/*', (r) => {
          const u = new URL(r.request().url());
          return u.origin === origin ? r.continue() : r.abort();
        });

        const url = `${origin}/e/${ev.id}/?d=${encodeURIComponent(d.id)}&f=${encodeURIComponent('山田太郎')}&t=${encodeURIComponent('佐藤花子')}`;
        await vPage.goto(url, { waitUntil: 'networkidle' });
        await vPage.locator('#kc-hotspot-1').waitFor({ state: 'visible' });

        // noindex meta dynamically attached for personalized URL
        const robots = await vPage.locator('meta[name="robots"]').getAttribute('content');
        assert.equal(robots, 'noindex, nofollow', `${ev.id}/${d.id} missing noindex on personalized URL`);

        // Check horizontal overflow and strict 400:620 stage aspect ratio
        assert.equal(await vPage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true, `${ev.id}/${d.id} 390 overflow`);
        const stageRatio = await vPage.locator('.kc-scene-stage').evaluate((el) => {
          const r = el.getBoundingClientRect();
          return r.width / r.height;
        });
        assert.ok(Math.abs(stageRatio - 400 / 620) < 0.02, `${ev.id}/${d.id} stage aspect ratio drifted: ${stageRatio}`);

        if (SHOT_DIR) {
          await vPage.waitForTimeout(300);
          await vPage.screenshot({ path: path.join(SHOT_DIR, `${ev.id}-${d.id}-s0.png`) });
        }

        // Hotspot 1 via keyboard Enter for first design, click for others
        if (d.id === ev.designs[0].id) {
          await vPage.locator('#kc-hotspot-1').focus();
          await vPage.keyboard.press('Enter');
        } else {
          await vPage.locator('#kc-hotspot-1').click();
        }
        await vPage.locator('#kc-hotspot-2').waitFor({ state: 'visible' });
        await vPage.waitForTimeout(600);
        if (SHOT_DIR && d.id === ev.designs[0].id) {
          await vPage.screenshot({ path: path.join(SHOT_DIR, `${ev.id}-${d.id}-s1.png`) });
        }

        await vPage.locator('#kc-hotspot-2').click();
        await vPage.locator('.kc-app.stage-2').waitFor();
        await vPage.waitForTimeout(750);

        if (await vPage.locator('.kw-ume').count()) {
          const umePos = await vPage.evaluate(() => {
            const s = document.querySelector('.kc-scene-stage').getBoundingClientRect();
            const u = document.querySelector('.kw-ume').getBoundingClientRect();
            return { ok: u.x > s.x + s.width * 0.3 && u.y > s.y + s.height * 0.5, s, u };
          });
          assert.equal(umePos.ok, true, `kinpaku-wamodern .kw-ume escaped center: ${JSON.stringify(umePos)}`);
        }

        assert.equal(await vPage.locator('#kc-reveal').isVisible(), false, `${ev.id}/${d.id} message covers art`);
        // 飛び出す絵のあと、メッセージは自動で出る
        await vPage.locator('#kc-reveal').waitFor({ state: 'visible', timeout: 8000 });
        const fromText = await vPage.locator('#kc-reveal-from').innerText();
        assert.ok(fromText.includes('山田太郎'), `${ev.id}/${d.id} sender name missing in reveal`);

        if (SHOT_DIR) {
          await vPage.screenshot({ path: path.join(SHOT_DIR, `${ev.id}-${d.id}-s2.png`) });
        }

        // Relay UI check
        await vPage.locator('.kc-relay-summary').click();
        await vPage.fill('#kc-relay-name', '鈴木次郎');
        const lineHref = await vPage.locator('.kc-btn-line').getAttribute('href');
        assert.ok(lineHref && lineHref.startsWith('https://line.me/R/share?text='), 'relay LINE link missing');

        assert.ok(bytes <= 80 * 1024, `${ev.id}/${d.id} transferred ${bytes} bytes (> 80KB)`);
        summary.viewerBytes[`${ev.id}/${d.id}`] = bytes;
        summary.checksPassed++;
        await vCtx.close();
      }
    }

    // 3. 幅320pxおよび1440pxでの受信ビューア確認（アスペクト比検証付き）
    for (const vp of [{ width: 320, height: 640 }, { width: 1440, height: 900 }]) {
      const wCtx = await browser.newContext({ viewport: vp, locale: 'ja-JP' });
      const wPage = await wCtx.newPage();
      wPage.on('pageerror', (e) => errors.push(`vp${vp.width} pageerror: ${e.message}`));
      await wPage.route('**/*', (r) => new URL(r.request().url()).origin === origin ? r.continue() : r.abort());
      await wPage.goto(`${origin}/e/christmas/?d=aurora-night&f=${encodeURIComponent('高橋愛')}`, { waitUntil: 'networkidle' });
      const ratio = await wPage.locator('.kc-scene-stage').evaluate((el) => {
        const r = el.getBoundingClientRect();
        return r.width / r.height;
      });
      assert.ok(Math.abs(ratio - 400 / 620) < 0.02, `viewer ${vp.width} aspect ratio drifted: ${ratio}`);
      await wPage.locator('#kc-hotspot-1').click();
      await wPage.locator('#kc-hotspot-2').click();
      await wPage.waitForTimeout(750);
      assert.equal(await wPage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true, `viewer ${vp.width} overflow`);
      if (SHOT_DIR) await wPage.screenshot({ path: path.join(SHOT_DIR, `viewer-aurora-${vp.width}.png`) });
      summary.checksPassed++;
      await wCtx.close();
    }

    // 4. XSS検証・prefers-reduced-motion検証・GA4本人除外＆PII非送信検証
    const sCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    const sPage = await sCtx.newPage();
    sPage.on('pageerror', (e) => errors.push(`security pageerror: ${e.message}`));
    await sPage.route('**/*', (r) => new URL(r.request().url()).origin === origin ? r.continue() : r.abort());
    const xssPayload = '<img src=x onerror="window.__xss=1">';
    await sPage.goto(`${origin}/e/christmas/?f=${encodeURIComponent(xssPayload)}`, { waitUntil: 'networkidle' });
    assert.equal(await sPage.evaluate(() => Boolean(window.__xss)), false, 'XSS executed!');
    assert.equal(await sPage.locator('.kc-app').evaluate((el) => el.classList.contains('is-motion-paused')), true, 'reduced-motion must pause initially');
    assert.equal(await sPage.locator('#kc-motion-toggle').innerText(), '動きを再生');
    await sPage.click('#kc-motion-toggle');
    assert.equal(await sPage.locator('#kc-motion-toggle').innerText(), '動きを止める');
    await sPage.click('#kc-hotspot-1');
    await sPage.click('#kc-hotspot-2');
    await sPage.waitForTimeout(400);
    assert.equal(await sPage.locator('#kc-reveal-from').evaluate((el) => el.querySelector('img')), null, 'XSS img element injected');
    assert.ok((await sPage.locator('#kc-reveal-from').innerText()).includes('<img'));
    summary.checksPassed++;
    await sCtx.close();

    // 5. GA4非ローカル模擬テスト（PII非送信 + bantai_admin除外）
    const gaRequests = [];
    const gCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const gPage = await gCtx.newPage();
    await gPage.route('**/*', async (route) => {
      const u = new URL(route.request().url());
      if (u.hostname === 'www.googletagmanager.com') {
        gaRequests.push(route.request().url());
        return route.fulfill({ status: 200, contentType: 'application/javascript', body: '' });
      }
      if (u.hostname === 'bantai-education-design.github.io' && u.pathname.startsWith('/kisetsu-card/')) {
        let rel = u.pathname.replace('/kisetsu-card/', '');
        if (rel === '' || rel.endsWith('/')) rel += 'index.html';
        const fp = path.join(ROOT, rel);
        if (fs.existsSync(fp)) {
          return route.fulfill({ status: 200, contentType: MIME[path.extname(fp)] || 'application/octet-stream', body: fs.readFileSync(fp) });
        }
      }
      return route.abort();
    });

    // Normal non-local visit: dataLayer must strip query string / PII
    await gPage.goto('https://bantai-education-design.github.io/kisetsu-card/e/new-year/?f=' + encodeURIComponent('秘密太郎') + '&c=' + encodeURIComponent('個人メッセージ'), { waitUntil: 'domcontentloaded' });
    await gPage.waitForSelector('#kc-hotspot-1');
    const dlText = await gPage.evaluate(() => JSON.stringify(window.dataLayer));
    assert.equal(dlText.includes('秘密太郎'), false, 'PII sender leaked to GA4 dataLayer');
    assert.equal(dlText.includes('個人メッセージ'), false, 'PII message leaked to GA4 dataLayer');
    assert.equal(dlText.includes('?f='), false, 'Query string leaked to GA4 dataLayer');
    assert.ok(gaRequests.length >= 1, 'Expected GA4 script load on normal non-local visit');

    // Admin exclusion visit: must block gtag.js and preserve ?f= while stripping bantai_admin
    gaRequests.length = 0;
    await gPage.goto('https://bantai-education-design.github.io/kisetsu-card/e/new-year/?bantai_admin=true&f=' + encodeURIComponent('管理者'), { waitUntil: 'domcontentloaded' });
    await gPage.waitForSelector('#kc-hotspot-1');
    assert.equal(gaRequests.length, 0, 'bantai_admin=true must suppress gtag.js loading');
    assert.equal(await gPage.evaluate(() => window['ga-disable-G-KPGJ0R2KXR']), true, 'ga-disable flag must be set');
    assert.equal(gPage.url().includes('bantai_admin'), false, 'bantai_admin param should be removed from address bar');
    assert.ok(gPage.url().includes('f='), 'card params should be preserved when stripping bantai_admin');
    summary.checksPassed++;
    await gCtx.close();

    assert.deepEqual(errors, [], `Browser errors detected:\n${errors.join('\n')}`);
    console.log(JSON.stringify(summary, null, 2));
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
