export default {
  id: 'cute-oni-otafuku',
  eventId: 'setsubun',
  name: 'かわいい鬼とおたふく',
  styleLabel: 'ほっこり・かわいい',
  isLight: true,
  palette: {
    bg: 'radial-gradient(ellipse at 50% 24%, #fff8ec 0%, #f9e4c5 58%, #efd0a3 100%)',
    bgSolid: '#f9e4c5',
    accent: '#b83c2a',
    cardBg: 'rgba(255, 251, 244, 0.94)',
    cardBorder: 'rgba(184, 60, 42, 0.34)',
    cardText: '#2b201c',
    subText: '#665248',
    btnBg: '#c0442e',
    btnText: '#ffffff',
    ringColor: '#c98827',
  },
  particles: {
    ambient: 'petal',
    ambientColor: '#f5b26b',
    accentColor: '#e07a6e',
    burstColors: ['#e05a47', '#f4c05f', '#6495c4', '#fff3d6'],
    count: 34,
  },
  prompts: {
    step1: '仲良しの鬼さんをタップ',
    step2: 'おたふく面をタップ',
    senderTagPrefix: '送り主：',
    introLead: 'さんから楽しい節分カードが届きました',
    introGeneric: '鬼さんとおたふくさんをタップして、福を呼び込みましょう',
    revealTitle: '笑顔あふれる一年に！',
    revealFromPrefix: '元気をこめて、',
  },
  hotspots: [
    { x: 50, y: 31, w: 46, h: 19, label: '赤鬼と青鬼をタップする' },
    { x: 50, y: 66, w: 34, h: 20, label: 'おたふく面をタップして福をひらく' },
  ],
  stageTag: { x: 50, y: 84.2, maxW: 128, color: '#5c2618', showAtStage: 0 },
  css: `
    .co-oni { transform-origin: 0 0; transition: transform 0.65s cubic-bezier(0.22,1,0.36,1); }
    .co-ota { transform-origin: 0 0; transition: transform 0.7s cubic-bezier(0.22,1,0.36,1); }
    .co-blush { opacity: 0.45; transition: opacity 0.6s ease; }
    .stage-1 .co-oni, .stage-2 .co-oni { transform: translateY(-12px) scale(1.05); }
    .stage-1 .co-blush, .stage-2 .co-blush { opacity: 0.92; }
    .stage-2 .co-ota { transform: scale(1.1); }
  `,
  svg: `<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="にこやかな赤鬼青鬼とおたふく面のイラスト">
  <rect width="400" height="620" fill="#fbf0d9"/>
  <g fill="#f0c98a" opacity="0.45">
    <circle cx="72" cy="92" r="22"/><circle cx="332" cy="112" r="18"/><circle cx="328" cy="340" r="14"/><circle cx="68" cy="356" r="16"/>
  </g>
  <g transform="translate(132,194)">
    <g class="co-oni">
      <polygon points="-24,-34 -16,-60 -2,-36" fill="#f5d06c"/>
      <polygon points="24,-34 16,-60 2,-36" fill="#f5d06c"/>
      <circle cx="0" cy="0" r="46" fill="#df5747" stroke="#9e2f24" stroke-width="2"/>
      <path d="M-38 -18 Q-20 -46 0 -30 Q20 -46 38 -18" fill="#4f2d21"/>
      <circle cx="-14" cy="0" r="5" fill="#231c1a"/><circle cx="14" cy="0" r="5" fill="#231c1a"/>
      <circle class="co-blush" cx="-24" cy="10" r="7" fill="#ff9f94"/><circle class="co-blush" cx="24" cy="10" r="7" fill="#ff9f94"/>
      <path d="M-14 18 Q0 28 14 18" fill="none" stroke="#231c1a" stroke-width="3" stroke-linecap="round"/>
    </g>
  </g>
  <g transform="translate(268,194)">
    <g class="co-oni">
      <polygon points="0,-36 -10,-62 10,-36" fill="#f5d06c"/>
      <circle cx="0" cy="0" r="46" fill="#4e80ad" stroke="#2c5173" stroke-width="2"/>
      <path d="M-38 -18 Q-20 -46 0 -30 Q20 -46 38 -18" fill="#2a3540"/>
      <circle cx="-14" cy="0" r="5" fill="#1e242b"/><circle cx="14" cy="0" r="5" fill="#1e242b"/>
      <circle class="co-blush" cx="-24" cy="10" r="7" fill="#9bc2eb"/><circle class="co-blush" cx="24" cy="10" r="7" fill="#9bc2eb"/>
      <path d="M-14 18 Q0 28 14 18" fill="none" stroke="#1e242b" stroke-width="3" stroke-linecap="round"/>
    </g>
  </g>
  <g transform="translate(200,292)">
    <rect x="-118" y="-36" width="236" height="44" rx="8" fill="#d9ab66" stroke="#8a5d29" stroke-width="2.5"/>
    <g fill="#f4d898" stroke="#8a5d29" stroke-width="1.3">
      <circle cx="-78" cy="-38" r="8"/><circle cx="-40" cy="-42" r="8"/><circle cx="0" cy="-40" r="8.5"/><circle cx="44" cy="-42" r="8"/><circle cx="80" cy="-38" r="8"/>
    </g>
  </g>
  <g transform="translate(200,410)">
    <g class="co-ota">
      <ellipse cx="0" cy="0" rx="68" ry="62" fill="#fffaf0" stroke="#c89e78" stroke-width="2.5"/>
      <path d="M-66 -4 C-66 -54 -22 -64 0 -58 C22 -64 66 -54 66 -4 Q32 -36 0 -22 Q-32 -36 -66 -4 Z" fill="#262123"/>
      <circle cx="-26" cy="-22" r="4" fill="#c84436"/><circle cx="26" cy="-22" r="4" fill="#c84436"/>
      <path d="M-34 2 Q-22 -8 -10 2 M10 2 Q22 -8 34 2" fill="none" stroke="#262123" stroke-width="3.5" stroke-linecap="round"/>
      <circle class="co-blush" cx="-36" cy="20" r="14" fill="#f29b9b"/>
      <circle class="co-blush" cx="36" cy="20" r="14" fill="#f29b9b"/>
      <path d="M-12 24 Q0 34 12 24" fill="none" stroke="#c84436" stroke-width="3" stroke-linecap="round"/>
    </g>
  </g>
  <rect class="kc-plate" x="122" y="508" width="156" height="28" rx="5" fill="#fffaf2" stroke="#c98827" stroke-width="1.5"/>
</svg>`,
};
