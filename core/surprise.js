
const CSS = `
.kc-app.is-charging .kc-scene-stage{animation:kc-shake .09s linear infinite,kc-charge .8s ease-in forwards}
.kc-app.is-finale .kc-reveal{transition-delay:1.6s,1.6s}
.kc-app.is-finale .kc-stage-wrap,.kc-app.is-finale .kc-scene-stage{transition-delay:1.6s}
.kc-fx{position:fixed;inset:0;z-index:28;pointer-events:none;overflow:hidden}
.kc-flash{position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,#fff 0%,#fff6d5 35%,rgba(255,240,190,0) 75%);animation:kc-flash .9s ease-out forwards}
.kc-flyer{position:absolute;top:30%;left:0;width:min(78vw,420px);filter:drop-shadow(0 0 14px rgba(255,220,130,.95)) drop-shadow(0 3px 6px rgba(0,0,0,.45));animation:kc-fly 2.8s cubic-bezier(.3,.55,.6,.45) .25s both}
.kc-flyer svg,.kc-flyer img{display:block;width:100%;height:auto}
.kc-banner{position:absolute;left:4%;right:4%;top:12%;text-align:center;font-family:"Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif;font-weight:700;color:#fff;text-shadow:0 0 6px #7a2b10,0 0 18px #c9601e,0 3px 10px rgba(0,0,0,.7);animation:kc-banner-out .5s ease 3.8s forwards}
.kc-banner-to{display:block;font-size:clamp(20px,6vw,30px);animation:kc-pop .6s cubic-bezier(.2,1.6,.4,1) .2s both;overflow-wrap:anywhere}
.kc-banner-title{display:block;margin-top:6px;font-size:clamp(26px,9vw,56px);line-height:1.3;color:#ffe58f}
.kc-banner-title span{display:inline-block;animation:kc-pop .55s cubic-bezier(.2,1.8,.4,1) both}
@keyframes kc-shake{0%,100%{translate:-3px 1px}50%{translate:3px -1px}}
@keyframes kc-charge{from{filter:brightness(1)}to{filter:brightness(1.7) saturate(1.3);scale:1.05}}
@keyframes kc-flash{0%{opacity:0}12%{opacity:.95}100%{opacity:0}}
@keyframes kc-fly{0%{transform:translate(-110%,60px) rotate(-10deg) scale(.6)}35%{transform:translate(calc(50vw - 50%),-20px) rotate(0) scale(1.2)}45%{transform:translate(calc(50vw - 50%),-46px) rotate(-4deg) scale(1.25)}55%{transform:translate(calc(50vw - 50%),-20px) rotate(4deg) scale(1.2)}100%{transform:translate(110vw,-110px) rotate(10deg) scale(.8)}}
@keyframes kc-pop{from{opacity:0;transform:scale(.1) rotate(-14deg)}to{opacity:1;transform:none}}
@keyframes kc-banner-out{to{opacity:0;transform:translateY(-30px)}}
.kc-pillar{position:absolute;width:96px;height:72vh;margin-left:-48px;transform-origin:50% 100%;border-radius:50% 50% 0 0;background:linear-gradient(0deg,#fff,#ffe9a8cc 30%,#ffe9a800);filter:blur(6px);animation:kc-pillar 1.7s both}
@keyframes kc-pillar{0%{scale:.3 0;opacity:0}20%{opacity:1}60%{scale:1;opacity:.9}100%{scale:1.5 1;opacity:0}}
.kc-hint::before{content:"●○○";margin-right:8px;font-size:.78em;letter-spacing:2px;color:var(--kc-accent,#ffe08a)}
.stage-1 .kc-hint::before{content:"●●○"}
.stage-2 .kc-hint::before{content:"●●●"}
.kc-app.stage-2 .kc-hint{top:max(58px,calc(env(safe-area-inset-top) + 50px));bottom:auto;transform:translateX(-50%);animation:kc-tip 3.6s both}
.kc-hint.kc-nudge{animation:kc-nudge .6s 2}
.stage-1 #kc-hotspot-2{animation:kc-hop 1.1s ease-in-out infinite}
.kc-beam{position:absolute;z-index:11;height:4px;margin-top:-2px;transform-origin:0 50%;border-radius:4px;pointer-events:none;background:linear-gradient(90deg,#fff,#ffe08a,#ffe08a00);box-shadow:0 0 12px #ffe08a;animation:kc-beam 1.4s both}
.kc-app.stage-2:not(.is-viewing) .kc-reveal{z-index:29}
.kc-app.is-finale{--kc-d:1.6s}
.stage-2:not(.is-viewing) .kc-reveal>p{animation:kc-in .5s calc(var(--kc-d,0s) + .25s) both}
.stage-2:not(.is-viewing) .kc-reveal>.kc-reveal-message{animation-delay:calc(var(--kc-d,0s) + .6s)}
.stage-2:not(.is-viewing) .kc-reveal>.kc-reveal-from{animation-delay:calc(var(--kc-d,0s) + .95s)}
.is-motion-paused .kc-reveal>p,.is-motion-paused #kc-hotspot-2,.is-motion-paused .kc-hint{animation:none!important}
.is-motion-paused.stage-2 .kc-hint{opacity:0}
@media (prefers-reduced-motion:reduce){.kc-beam,.kc-pillar{display:none}}
@keyframes kc-tip{0%{opacity:0}12%,82%{opacity:1}100%{opacity:0}}
@keyframes kc-nudge{50%{scale:1.25}}
@keyframes kc-hop{30%{translate:0 -9px}60%{translate:0}}
@keyframes kc-beam{0%{scale:0 1}45%{scale:1;opacity:1}100%{opacity:0}}
@keyframes kc-in{from{opacity:0;transform:translateY(10px)}}
`;

const CHARGE_MS = 800;
const FINALE_MS = 4400;
const WAVES = [[0, 0.5, 0.42], [420, 0.2, 0.26], [800, 0.8, 0.22], [1300, 0.5, 0.16], [1900, 0.25, 0.4], [2300, 0.75, 0.36]];

export function createSurprise({ root, eventId, title, recipient, burst, parseSvg, flyerUrl, pop }) {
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

  function finale(at) {
    layer = el('div', 'kc-fx');
    layer.setAttribute('aria-hidden', 'true');
    layer.appendChild(el('div', 'kc-flash'));
    if (at) {
      const pillar = el('div', 'kc-pillar');
      pillar.style.left = `${at.x}px`;
      pillar.style.top = `calc(${at.y}px - 72vh)`;
      layer.appendChild(pillar);
    }

    const flyer = el('div', 'kc-flyer');
    if (flyerUrl) {
      const img = el('img', '');
      img.src = flyerUrl;
      img.alt = '';
      flyer.appendChild(img);
    } else if (flyerSvg && !root.querySelector('.kc-art')) flyer.appendChild(parseSvg(flyerSvg));
    layer.appendChild(flyer);
    if (pop) pop(layer);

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
    }, pop ? pop.ms : FINALE_MS);
  }

  return {
    cancel,
    play(onReveal, at) {
      cancel();
      root.classList.add('is-charging');
      later(() => {
        root.classList.remove('is-charging');
        root.classList.add('is-finale');
        finale(at);
        onReveal();
      }, CHARGE_MS);
    },
  };
}
