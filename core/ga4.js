// GA4計測・本人除外（bantai_admin）・個人情報非送信ラッパー
// クエリ文字列（名前・宛名・自由文）は page_location およびイベントパラメータに一切含めない。

export const MEASUREMENT_ID = 'G-KPGJ0R2KXR';

const ALLOWED_EVENTS = new Set([
  'kisetsu_card_open',
  'kisetsu_card_reveal',
  'kisetsu_card_create',
  'kisetsu_card_share',
]);

const ALLOWED_PARAM_KEYS = new Set([
  'event_id',
  'design_id',
  'share_method',
  'has_custom_message',
]);

let initialized = false;

export function applyRobotsPolicy(hasPersonalData) {
  if (!hasPersonalData || typeof document === 'undefined') return;
  let meta = document.querySelector('meta[name="robots"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'robots';
    document.head.appendChild(meta);
  }
  meta.content = 'noindex, nofollow';
}

export function initGA4({ hasPersonalData = false } = {}) {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  applyRobotsPolicy(hasPersonalData);

  // bantai_admin 本人除外判定を gtag('config') より前に実行する
  try {
    const url = new URL(window.location.href);
    const adminParam = url.searchParams.get('bantai_admin');
    if (adminParam === 'true') {
      localStorage.setItem('bantai_admin', 'true');
    } else if (adminParam === 'clear') {
      localStorage.removeItem('bantai_admin');
    }
    if (adminParam !== null) {
      url.searchParams.delete('bantai_admin');
      const cleanSearch = url.searchParams.toString();
      window.history.replaceState(null, '', url.pathname + (cleanSearch ? '?' + cleanSearch : '') + url.hash);
    }
  } catch (e) {}

  const isLocal =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1' ||
    window.location.protocol === 'file:';

  let isExcluded = false;
  try {
    isExcluded = localStorage.getItem('bantai_admin') === 'true';
  } catch (e) {}

  if (isLocal || isExcluded) {
    window[`ga-disable-${MEASUREMENT_ID}`] = true;
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;
  gtag('js', new Date());
  // クエリ文字列を除外したパスのみを送信する
  gtag('config', MEASUREMENT_ID, {
    page_location: window.location.origin + window.location.pathname,
    page_title: document.title,
  });

  if (!isLocal && !isExcluded) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
    document.head.appendChild(script);
  }
}

export function trackEvent(name, rawParams = {}) {
  if (!ALLOWED_EVENTS.has(name) || typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  if (window[`ga-disable-${MEASUREMENT_ID}`]) return;

  const safeParams = {};
  for (const [k, v] of Object.entries(rawParams)) {
    if (!ALLOWED_PARAM_KEYS.has(k)) continue;
    if (typeof v === 'boolean') {
      safeParams[k] = v;
    } else if (typeof v === 'string' && /^[a-z0-9_-]{1,32}$/.test(v)) {
      safeParams[k] = v;
    }
  }
  window.gtag('event', name, safeParams);
}
