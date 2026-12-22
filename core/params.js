// URLパラメータ解析・サニタイズ・共有URL生成（純粋関数・XSS防止）
import { getReadyEvent, resolveDesignId } from './catalog.js';

export const LIMITS = {
  sender: 24,
  recipient: 20,
  customMessage: 80,
};

// 制御文字・双方向オーバーライド文字を除去し、連続空白を整える
const UNSAFE_CHARS_RE = /[\u0000-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069]/g;
const URL_SCHEME_RE = /(?:https?:\/\/|javascript:|data:|vbscript:)\S*/gi;

export function sanitizeLine(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value
    .replace(UNSAFE_CHARS_RE, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function sanitizeMessage(value, maxLength = LIMITS.customMessage) {
  if (typeof value !== 'string') return '';
  return value
    .replace(UNSAFE_CHARS_RE, '')
    .replace(URL_SCHEME_RE, '')
    .replace(/\*\*/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function parseCardParams(search, eventId) {
  const event = getReadyEvent(eventId);
  const sp = search instanceof URLSearchParams ? search : new URLSearchParams(search || '');
  const designId = resolveDesignId(event, sp.get('d') || '');
  const sender = sanitizeLine(sp.get('f') || '', LIMITS.sender);
  const recipient = sanitizeLine(sp.get('t') || '', LIMITS.recipient);
  const rawIdx = Number.parseInt(sp.get('m') || '', 10);
  const messageIndex = Number.isInteger(rawIdx) && rawIdx >= 0 && rawIdx < event.messages.length
    ? rawIdx
    : (event.defaultMessage || 0);
  const customMessage = sanitizeMessage(sp.get('c') || '', LIMITS.customMessage);
  const hasPersonalData = Boolean(sender || recipient || customMessage);

  return {
    eventId: event.id,
    designId,
    sender,
    recipient,
    messageIndex,
    customMessage,
    displayMessage: customMessage || event.messages[messageIndex] || '',
    hasPersonalData,
  };
}

export function buildCardQuery({ designId, sender, recipient, messageIndex, customMessage }, eventId) {
  const event = getReadyEvent(eventId);
  const sp = new URLSearchParams();
  const safeDesign = resolveDesignId(event, designId);
  const safeSender = sanitizeLine(sender || '', LIMITS.sender);
  const safeRecipient = sanitizeLine(recipient || '', LIMITS.recipient);
  const safeCustom = sanitizeMessage(customMessage || '', LIMITS.customMessage);

  if (safeDesign && safeDesign !== event.designs[0].id) {
    sp.set('d', safeDesign);
  }
  if (safeSender) sp.set('f', safeSender);
  if (safeRecipient) sp.set('t', safeRecipient);
  if (!safeCustom && Number.isInteger(messageIndex) && messageIndex > 0 && messageIndex < event.messages.length) {
    sp.set('m', String(messageIndex));
  }
  if (safeCustom) sp.set('c', safeCustom);

  const q = sp.toString();
  return q ? `?${q}` : '';
}

export function buildCardUrl(baseUrl, eventId, state) {
  const event = getReadyEvent(eventId);
  const query = buildCardQuery(state, event.id);
  const target = new URL(`e/${event.id}/${query}`, baseUrl);
  return target.href;
}

export function buildLineShareUrl(cardUrl, eventTitle, senderName) {
  const safeSender = sanitizeLine(senderName || '', LIMITS.sender);
  const text = safeSender
    ? `${safeSender}さんから${eventTitle}のデジタルカードが届きました。開いてみてください。`
    : `${eventTitle}のデジタルカードをお届けします。開いてみてください。`;
  const payload = `${text}\n${cardUrl}`;
  return `https://line.me/R/share?text=${encodeURIComponent(payload)}`;
}

export function hasNonEmptyQueryValue(search, keys) {
  const sp = search instanceof URLSearchParams ? search : new URLSearchParams(search || '');
  return keys.some((k) => Boolean((sp.get(k) || '').trim()));
}
