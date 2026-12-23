// 挿絵を動かす層と、絵がメッセージに隠れないための表示制御

const CSS = `
.kc-live,.kc-live>*{position:absolute;inset:0;pointer-events:none}
.kc-live{overflow:hidden}
.stage-2 .kc-live{animation:kc-camera 16s ease-in-out 1s infinite alternate}
.kc-live>.kc-piece{background-size:100% 100%}
.stage-1 .kc-breathe,.stage-2 .kc-breathe{animation:kc-breathe 3.2s ease-in-out infinite}
.kc-fire{animation:kc-fire .9s ease-in-out infinite alternate}
.kc-live>.kc-glow,.kc-live>.kc-star,.kc-live>.kc-spark,.kc-live>.kc-sprite{inset:auto;translate:-50% -50%;border-radius:50%}
.kc-glow{aspect-ratio:1;background:radial-gradient(closest-side,rgba(255,196,90,.75),rgba(255,150,40,0));mix-blend-mode:screen;animation:kc-flicker 1.3s ease-in-out infinite alternate}
.kc-star{aspect-ratio:1;background:radial-gradient(closest-side,#fff 8%,rgba(255,230,150,0) 45%),conic-gradient(#0000 0 42deg,#ffe9a8cc 45deg,#0000 48deg 132deg,#ffe9a8cc 135deg,#0000 138deg 222deg,#ffe9a8cc 225deg,#0000 228deg 312deg,#ffe9a8cc 315deg,#0000 318deg);-webkit-mask-image:radial-gradient(closest-side,#000,#0000);mask-image:radial-gradient(closest-side,#000,#0000);mix-blend-mode:screen;animation:kc-twinkle 2.4s ease-in-out infinite}
.kc-live>.kc-snow{background-image:radial-gradient(circle,#fff 1.6px,#0000 2.6px),radial-gradient(circle,#ffffffcc 1px,#0000 2px);background-size:67px 89px,43px 61px;animation:kc-snow 7s linear infinite}
.kc-spark{width:4px;height:4px;background:#ffd27a;box-shadow:0 0 6px 2px #ff9a3c;animation:kc-rise 2.6s linear infinite}
.kc-live>.kc-sprite{translate:none;border-radius:0}
.stage-1 .kc-sprite{animation:kc-bob 2.4s ease-in-out infinite}
.stage-2 .kc-sprite{animation:kc-sleigh 9s ease-in-out .6s infinite}
@keyframes kc-camera{to{transform:scale(1.09) translateY(1.5%)}}
@keyframes kc-breathe{50%{transform:scale(1.025,1.05)}}
@keyframes kc-fire{to{transform:scale(1.04,1.14) skewX(2deg);filter:brightness(1.3)}}
@keyframes kc-flicker{0%{opacity:.35;scale:.85}60%{opacity:.95;scale:1.08}100%{opacity:.55}}
@keyframes kc-twinkle{0%,100%{opacity:.15;scale:.55;rotate:0deg}50%{opacity:1;scale:1.15;rotate:25deg}}
@keyframes kc-snow{to{background-position:67px 623px,-43px 427px}}
@keyframes kc-rise{from{transform:none;opacity:1}to{transform:translate(14px,-90px);opacity:0}}
@keyframes kc-bob{50%{transform:translate(3%,-12%)}}
@keyframes kc-sleigh{0%{transform:none}35%{transform:translate(230%,-130%) scale(1.3);opacity:1}36%{opacity:0;transform:translate(230%,-130%)}37%{opacity:0;transform:translate(-190%,230%) scale(2)}38%{opacity:1}72%{transform:translate(45%,120%) scale(2.1)}100%{transform:none}}
.kc-pop-out{position:absolute;left:50%;top:50%;width:min(104vw,74dvh);translate:-50% -50%;filter:drop-shadow(0 0 22px #ffe9a8) drop-shadow(0 18px 18px #000a);animation:kc-leap 4.6s cubic-bezier(.3,.7,.4,1) both}
.kc-ring{position:absolute;left:50%;top:78%;width:40px;height:40px;margin:-20px;border:6px solid #ffe9a8;border-radius:50%;animation:kc-ring .9s ease-out both}
.kc-fx .kc-banner{top:auto;bottom:5%;z-index:1;animation-delay:4.4s}
.kc-app.kc-app.is-finale .kc-reveal{transition-delay:7.5s,7.5s;pointer-events:none}
.kc-app.kc-app.is-finale .kc-stage-wrap,.kc-app.kc-app.is-finale .kc-scene-stage{transition-delay:7.5s}
.kc-app.is-finale .kc-scene-stage{animation:kc-quake .5s linear .25s 2}
@keyframes kc-leap{0%{transform:translateY(34dvh) scale(.04) rotate(-35deg)}11%{transform:translateY(-9dvh) scale(1.3) rotate(9deg)}17%{transform:translateY(2dvh) scale(.9) rotate(-6deg)}23%{transform:scale(1.08) rotate(3deg)}36%{transform:translateY(-3dvh) scale(1) rotate(-5deg)}49%{transform:scale(1.07) rotate(5deg)}62%{transform:translateY(-3dvh) scale(1) rotate(-4deg)}76%{transform:scale(1.02);opacity:1}84%{transform:translateY(3dvh) scale(.82);opacity:1}100%{transform:translateY(8dvh) scale(3.4) rotate(6deg);opacity:0}}
@keyframes kc-ring{to{transform:scale(22);opacity:0;border-width:1px}}
@keyframes kc-quake{0%,100%{translate:0}20%{translate:-9px 5px}40%{translate:8px -6px}60%{translate:-6px -3px}80%{translate:5px 4px}}
.is-motion-paused .kc-live,.is-motion-paused .kc-live *{animation:none!important}
.is-motion-paused .kc-spark,.is-motion-paused .kc-snow{display:none}
`;

const node = (tag, className) => {
  const el = document.createElement(tag);
  el.className = className;
  return el;
};

// 贈り物の中から大きく飛び出す絵。驚きの演出の層に足す
export function createPop(url) {
  const img = new Image();
  img.src = url;
  img.alt = '';
  img.className = 'kc-pop-out';
  return (layer) => {
    layer.append(node('div', 'kc-ring'), img);
  };
}

// parts: [種類, 横%, 縦%, 幅%, 高さ%, 遅れ秒]
export function buildLiveScene(img, parts, artUrl) {
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);
  const live = node('div', 'kc-live');
  live.appendChild(img);
  for (const [type, x, y, w, h, delay = 0] of parts) {
    const el = node(type === 'sprite' ? 'img' : 'div', `kc-${type}`);
    const s = el.style;
    if (type === 'breathe' || type === 'fire') {
      // 絵の一部をふちをぼかして重ね、下を支点に動かす
      el.classList.add('kc-piece');
      s.backgroundImage = `url("${img.src}")`;
      const mask = `radial-gradient(ellipse ${w}% ${h}% at ${x}% ${y}%, #000 62%, #0000 100%)`;
      s.webkitMaskImage = mask;
      s.maskImage = mask;
      s.transformOrigin = `${x}% ${y + h * 0.8}%`;
    } else if (type === 'snow') {
      s.clipPath = `inset(${y}% ${100 - x - w}% ${100 - y - h}% ${x}%)`;
    } else {
      s.left = `${x}%`;
      s.top = `${y}%`;
      if (w) s.width = `${w}%`;
      if (type === 'sprite') {
        el.alt = '';
        el.src = artUrl(h);
      }
    }
    if (delay) s.animationDelay = `${delay}s`;
    live.appendChild(el);
  }
  return live;
}

// 絵だけを大きく見る切り替え
export function setupViewing(root, reveal, actions) {
  const view = node('button', 'kc-btn kc-btn-ghost');
  view.type = 'button';
  view.textContent = '絵を大きく見る';
  const back = node('button', 'kc-chip kc-back');
  back.type = 'button';
  back.textContent = 'メッセージを表示';
  view.addEventListener('click', () => {
    root.classList.add('is-viewing');
    back.focus({ preventScroll: true });
  });
  back.addEventListener('click', () => {
    root.classList.remove('is-viewing');
    view.focus({ preventScroll: true });
  });
  actions.prepend(view);
  root.appendChild(back);
}
