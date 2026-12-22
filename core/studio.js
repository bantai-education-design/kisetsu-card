// 作成スタジオ制御（今月のおすすめ自動優先・即時プレビュー・共有・QR遅延生成）
import {
  EVENTS,
  READY_EVENTS,
  getRecommendedEvent,
  getReadyEvent,
} from './catalog.js';
import {
  LIMITS,
  buildCardUrl,
  buildLineShareUrl,
  sanitizeLine,
  sanitizeMessage,
} from './params.js';
import { initGA4, trackEvent } from './ga4.js';

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (typeof text === 'string') el.textContent = text;
  return el;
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

function initStudio() {
  initGA4({ hasPersonalData: false });

  const recommended = getRecommendedEvent();
  const state = {
    eventId: recommended.id,
    designId: recommended.designs[0].id,
    sender: '',
    recipient: '',
    messageIndex: 0,
    customMessage: '',
  };

  const baseUrl = new URL('./', document.baseURI).href;

  const readyContainer = document.getElementById('ready-events');
  const designContainer = document.getElementById('design-options');
  const messageSelect = document.getElementById('message-select');
  const senderInput = document.getElementById('sender-input');
  const recipientInput = document.getElementById('recipient-input');
  const customInput = document.getElementById('custom-message-input');
  const senderCount = document.getElementById('sender-count');
  const recipientCount = document.getElementById('recipient-count');
  const customCount = document.getElementById('custom-count');
  const previewFrame = document.getElementById('preview-frame');
  const previewLabel = document.getElementById('preview-label');
  const openFullLink = document.getElementById('open-full-link');
  const shareUrlBox = document.getElementById('share-url-box');
  const lineShareBtn = document.getElementById('line-share-btn');
  const copyBtn = document.getElementById('copy-url-btn');
  const nativeShareBtn = document.getElementById('native-share-btn');
  const qrOpenBtn = document.getElementById('qr-open-btn');
  const copyStatus = document.getElementById('copy-status');
  const calendarGrid = document.getElementById('calendar-grid');
  const qrDialog = document.getElementById('qr-dialog');
  const qrCanvas = document.getElementById('qr-canvas');
  const qrSaveLink = document.getElementById('qr-save-link');
  const qrCloseBtn = document.getElementById('qr-close-btn');

  if (typeof navigator.share === 'function' && nativeShareBtn) {
    nativeShareBtn.hidden = false;
  }

  let previewTimer = null;

  function currentEvent() {
    return getReadyEvent(state.eventId);
  }

  function currentUrl() {
    return buildCardUrl(baseUrl, state.eventId, state);
  }

  function syncOutputs({ immediate = false } = {}) {
    const ev = currentEvent();
    const design = ev.designs.find((d) => d.id === state.designId) || ev.designs[0];
    const url = currentUrl();
    const safeSender = sanitizeLine(state.sender, LIMITS.sender);

    shareUrlBox.textContent = url;
    openFullLink.href = url;
    lineShareBtn.href = buildLineShareUrl(url, ev.title, safeSender);
    previewLabel.textContent = `${ev.title}／${design.name}`;

    senderCount.textContent = `${senderInput.value.length}/${LIMITS.sender}`;
    recipientCount.textContent = `${recipientInput.value.length}/${LIMITS.recipient}`;
    customCount.textContent = `${customInput.value.length}/${LIMITS.customMessage}`;

    const applyPreview = () => {
      if (previewFrame.src !== url) {
        previewFrame.src = url;
      }
    };

    clearTimeout(previewTimer);
    if (immediate) applyPreview();
    else previewTimer = setTimeout(applyPreview, 240);
  }

  function renderReadyEvents() {
    readyContainer.textContent = '';
    for (const ev of READY_EVENTS) {
      const btn = createEl('button', 'event-tab');
      btn.type = 'button';
      btn.dataset.eventId = ev.id;
      btn.setAttribute('aria-pressed', ev.id === state.eventId ? 'true' : 'false');

      const top = createEl('div', 'event-tab-top');
      top.appendChild(createEl('span', 'event-month', ev.seasonLabel));
      if (ev.id === recommended.id) {
        top.appendChild(createEl('span', 'event-badge', '今の季節のおすすめ'));
      }
      btn.append(
        top,
        createEl('span', 'event-title', ev.title),
        createEl('span', 'event-sub', ev.subtitle)
      );
      btn.addEventListener('click', () => selectEvent(ev.id));
      readyContainer.appendChild(btn);
    }
  }

  function renderDesigns() {
    const ev = currentEvent();
    designContainer.textContent = '';
    for (const d of ev.designs) {
      const btn = createEl('button', 'design-card');
      btn.type = 'button';
      btn.dataset.designId = d.id;
      btn.setAttribute('aria-pressed', d.id === state.designId ? 'true' : 'false');

      const swatch = createEl('div', 'swatch');
      for (const hex of d.swatch) {
        const seg = document.createElement('span');
        seg.style.background = hex;
        swatch.appendChild(seg);
      }

      btn.append(
        swatch,
        createEl('span', 'design-name', d.name),
        createEl('span', 'design-style', d.style)
      );
      btn.addEventListener('click', () => {
        state.designId = d.id;
        renderDesigns();
        syncOutputs({ immediate: true });
      });
      designContainer.appendChild(btn);
    }
  }

  function renderMessages() {
    const ev = currentEvent();
    messageSelect.textContent = '';
    ev.messages.forEach((msg, idx) => {
      const opt = document.createElement('option');
      opt.value = String(idx);
      opt.textContent = msg;
      opt.selected = idx === state.messageIndex;
      messageSelect.appendChild(opt);
    });
  }

  function renderCalendar() {
    calendarGrid.textContent = '';
    for (const ev of EVENTS) {
      const isReady = ev.status === 'ready';
      const card = createEl(isReady ? 'button' : 'div', `cal-card ${isReady ? 'is-ready' : 'is-planned'}`);
      if (isReady) {
        card.type = 'button';
        card.addEventListener('click', () => {
          selectEvent(ev.id);
          document.getElementById('studio-editor').scrollIntoView({ behavior: 'smooth' });
        });
      }
      const top = createEl('div', 'cal-top');
      top.append(
        createEl('span', 'event-month', ev.seasonLabel),
        createEl('span', 'cal-status', isReady ? '作成できます' : '順次追加予定')
      );
      const names = isReady
        ? ev.designs.map((d) => d.name).join('／')
        : (ev.plannedDesigns || []).join('／');
      card.append(
        top,
        createEl('span', 'cal-title', ev.title),
        createEl('p', 'cal-designs', names)
      );
      calendarGrid.appendChild(card);
    }
  }

  function selectEvent(eventId) {
    const ev = getReadyEvent(eventId);
    state.eventId = ev.id;
    state.designId = ev.designs[0].id;
    state.messageIndex = ev.defaultMessage || 0;
    copyStatus.textContent = '';
    renderReadyEvents();
    renderDesigns();
    renderMessages();
    syncOutputs({ immediate: true });
    trackEvent('kisetsu_card_create', {
      event_id: ev.id,
      design_id: state.designId,
      has_custom_message: Boolean(state.customMessage),
    });
  }

  senderInput.addEventListener('input', () => {
    state.sender = sanitizeLine(senderInput.value, LIMITS.sender);
    copyStatus.textContent = '';
    syncOutputs();
  });

  recipientInput.addEventListener('input', () => {
    state.recipient = sanitizeLine(recipientInput.value, LIMITS.recipient);
    copyStatus.textContent = '';
    syncOutputs();
  });

  messageSelect.addEventListener('change', () => {
    state.messageIndex = Number.parseInt(messageSelect.value, 10) || 0;
    copyStatus.textContent = '';
    syncOutputs({ immediate: true });
  });

  customInput.addEventListener('input', () => {
    state.customMessage = sanitizeMessage(customInput.value, LIMITS.customMessage);
    copyStatus.textContent = '';
    syncOutputs();
  });

  copyBtn.addEventListener('click', async () => {
    const ok = await copyText(currentUrl());
    copyStatus.textContent = ok ? '共有URLをコピーしました。LINEやメールに貼り付けて送れます。' : 'URLを選択してコピーしてください。';
    trackEvent('kisetsu_card_share', {
      event_id: state.eventId,
      design_id: state.designId,
      share_method: 'copy',
      has_custom_message: Boolean(state.customMessage),
    });
  });

  lineShareBtn.addEventListener('click', () => {
    trackEvent('kisetsu_card_share', {
      event_id: state.eventId,
      design_id: state.designId,
      share_method: 'line',
      has_custom_message: Boolean(state.customMessage),
    });
  });

  if (nativeShareBtn) {
    nativeShareBtn.addEventListener('click', async () => {
      const ev = currentEvent();
      try {
        await navigator.share({
          title: `${ev.title}カード`,
          text: `${ev.title}のデジタルカード`,
          url: currentUrl(),
        });
        trackEvent('kisetsu_card_share', {
          event_id: state.eventId,
          design_id: state.designId,
          share_method: 'native',
          has_custom_message: Boolean(state.customMessage),
        });
      } catch (e) {}
    });
  }

  qrOpenBtn.addEventListener('click', async () => {
    const url = currentUrl();
    const { renderQrCanvas } = await import('./qr-lazy.js');
    renderQrCanvas(qrCanvas, url, { scale: 6, margin: 4 });
    qrSaveLink.href = qrCanvas.toDataURL('image/png');
    qrSaveLink.download = `kisetsu-${state.eventId}-${state.designId}.png`;
    if (typeof qrDialog.showModal === 'function') qrDialog.showModal();
    else qrDialog.setAttribute('open', '');
    trackEvent('kisetsu_card_share', {
      event_id: state.eventId,
      design_id: state.designId,
      share_method: 'qr',
      has_custom_message: Boolean(state.customMessage),
    });
  });

  qrCloseBtn.addEventListener('click', () => {
    if (typeof qrDialog.close === 'function') qrDialog.close();
    else qrDialog.removeAttribute('open');
  });

  renderReadyEvents();
  renderDesigns();
  renderMessages();
  renderCalendar();
  syncOutputs({ immediate: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initStudio);
} else {
  initStudio();
}
