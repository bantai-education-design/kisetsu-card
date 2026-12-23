// 驚きの山場。利用者の文字列は textContent のみで描画する。

const CSS = `
.kc-app.is-charging .kc-scene-stage{animation:kc-shake .09s linear infinite,kc-charge .8s ease-in forwards}
.kc-app.is-finale .kc-reveal{transition-delay:3.6s,3.6s}
.kc-app.is-finale .kc-stage-wrap,.kc-app.is-finale .kc-scene-stage{transition-delay:3.6s}
.kc-fx{position:fixed;inset:0;z-index:28;pointer-events:none;overflow:hidden}
.kc-flash{position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,#fff 0%,#fff6d5 35%,rgba(255,240,190,0) 75%);animation:kc-flash .9s ease-out forwards}
.kc-flyer{position:absolute;top:30%;left:0;width:min(62vw,340px);filter:drop-shadow(0 0 14px rgba(255,220,130,.95)) drop-shadow(0 3px 6px rgba(0,0,0,.45));animation:kc-fly 2.8s cubic-bezier(.3,.55,.6,.45) .25s both}
.kc-flyer svg,.kc-flyer img{display:block;width:100%;height:auto}
.kc-banner{position:absolute;left:4%;right:4%;top:12%;text-align:center;font-family:"Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif;font-weight:700;color:#fff;text-shadow:0 0 6px #7a2b10,0 0 18px #c9601e,0 3px 10px rgba(0,0,0,.7);animation:kc-banner-out .5s ease 2.5s forwards}
.kc-banner-to{display:block;font-size:clamp(20px,6vw,30px);animation:kc-pop .6s cubic-bezier(.2,1.6,.4,1) .2s both;overflow-wrap:anywhere}
.kc-banner-title{display:block;margin-top:6px;font-size:clamp(26px,9vw,56px);line-height:1.3;color:#ffe58f}
.kc-banner-title span{display:inline-block;animation:kc-pop .55s cubic-bezier(.2,1.8,.4,1) both}
@keyframes kc-shake{0%,100%{translate:-3px 1px}50%{translate:3px -1px}}
@keyframes kc-charge{from{filter:brightness(1)}to{filter:brightness(1.7) saturate(1.3);scale:1.05}}
@keyframes kc-flash{0%{opacity:0}12%{opacity:.95}100%{opacity:0}}
@keyframes kc-fly{0%{transform:translate(-110%,60px) rotate(-10deg) scale(.6)}50%{transform:translate(calc(50vw - 50%),-20px) rotate(0) scale(1.15)}100%{transform:translate(110vw,-110px) rotate(10deg) scale(.8)}}
@keyframes kc-pop{from{opacity:0;transform:scale(.1) rotate(-14deg)}to{opacity:1;transform:none}}
@keyframes kc-banner-out{to{opacity:0;transform:translateY(-30px)}}
`;

const CHARGE_MS = 800;
const FINALE_MS = 4400;
// [遅延ms, 横位置, 縦位置]
const WAVES = [[0, 0.5, 0.42], [420, 0.2, 0.26], [800, 0.8, 0.22], [1300, 0.5, 0.16], [1900, 0.25, 0.4], [2300, 0.75, 0.36]];

export function createSurprise({ root, eventId, title, recipient, burst, parseSvg, flyerUrl }) {
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);
  let flyerSvg = '';
  if (flyerUrl) new Image().src = flyerUrl;
  else import(`../themes/${eventId}/flyer.js`).then((m) => { flyerSvg = m.default; }).catch(() => {});
  let timers = [];
  let layer = null;
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  function cancel() {
    timers.forEach(clearTimeout);
    timers = [];
    if (layer) layer.remove();
    layer = null;
    root.classList.remove('is-charging', 'is-finale');
  }

  function finale() {
    layer = el('div', 'kc-fx');
    layer.setAttribute('aria-hidden', 'true');
    layer.appendChild(el('div', 'kc-flash'));

    const flyer = el('div', 'kc-flyer');
    if (flyerUrl) {
      const img = el('img', '');
      img.src = flyerUrl;
      img.alt = '';
      flyer.appendChild(img);
    } else if (flyerSvg && !root.querySelector('.kc-art')) flyer.appendChild(parseSvg(flyerSvg));
    layer.appendChild(flyer);

    const banner = el('div', 'kc-banner');
    if (recipient) banner.appendChild(el('span', 'kc-banner-to', `${recipient}さんへ`));
    const head = el('span', 'kc-banner-title');
    Array.from(title).forEach((ch, i) => {
      const span = el('span', '', ch);
      span.style.animationDelay = `${0.45 + i * 0.09}s`;
      head.appendChild(span);
    });
    banner.appendChild(head);
    layer.appendChild(banner);
    root.appendChild(layer);

    for (const [ms, x, y] of WAVES) later(() => burst(x, y), ms);
    later(() => {
      if (layer) layer.remove();
      layer = null;
      root.classList.remove('is-finale');
    }, FINALE_MS);
  }

  return {
    cancel,
    // ためを作ってから onReveal を呼ぶ
    play(onReveal) {
      cancel();
      root.classList.add('is-charging');
      later(() => {
        root.classList.remove('is-charging');
        root.classList.add('is-finale');
        finale();
        onReveal();
      }, CHARGE_MS);
    },
  };
}
