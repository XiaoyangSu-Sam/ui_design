/* Rotary control study. The illumination stays fixed while the grip rotates. */
(() => {
  'use strict';
  const mounts = new WeakMap();
  const css = `
    .ud-dial {
      width:100%; height:100%; display:grid; grid-template-rows:minmax(0,1fr) auto auto;
      position:relative; isolation:isolate; overflow:hidden; border-radius:inherit;
      background:radial-gradient(ellipse at 38% -30%,#484c4e,#282b2d 67%,#1e2022);
      box-shadow:inset 0 1px 1px #ffffff28; color:#f2f2ef;
      font:14px/1.4 "Segoe UI","PingFang SC","Microsoft YaHei",system-ui,sans-serif;
      user-select:none; -webkit-user-select:none; -webkit-tap-highlight-color:transparent;
    }
    .ud-dial::after {
      content:""; position:absolute; inset:0; pointer-events:none; opacity:.063;
      background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.94' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Cpath filter='url(%23n)' d='M0 0h160v160H0z'/%3E%3C/svg%3E");
    }
    .ud-dial .ud-well {container-type:size; display:grid; place-items:center; min-height:0}
    .ud-dial .ud-wheel {
      width:min(100cqw,109cqh); aspect-ratio:1; position:absolute; top:0;
      cursor:grab; touch-action:none; border-radius:50%; font-size:min(1cqw,1.09cqh);
      font-variant-numeric:tabular-nums; outline:none;
    }
    .ud-dial .ud-wheel[data-held] {cursor:grabbing}
    .ud-dial .ud-wheel * {pointer-events:none}
    .ud-dial .ud-scale {width:100%; height:100%; overflow:visible}
    .ud-dial .ud-scale text {
      fill:#edece6; font:600 14px "Segoe UI",Arial,sans-serif; text-anchor:middle;
      text-shadow:0 1px 1px #111;
    }
    .ud-dial .ud-ticks {stroke:#b4b7b7; stroke-width:1.3}
    .ud-dial .ud-major {stroke:#fffdf5; stroke-width:2}
    .ud-dial .ud-wheel[data-stepped] .ud-ticks {opacity:.22}
    .ud-dial .ud-wheel[data-stepped] .ud-major {stroke:#ff9957; stroke-width:3}
    .ud-dial .ud-seat, .ud-dial .ud-grip, .ud-dial .ud-ribs,
    .ud-dial .ud-rim, .ud-dial .ud-face, .ud-dial .ud-pin {
      position:absolute; border-radius:50%;
    }
    .ud-dial .ud-seat {
      inset:17%; background:linear-gradient(145deg,#0d0f10,#181a1b 60%,#373a3c);
      box-shadow:0 .4em .4em #ffffff24,inset 0 .6em 1.5em #000,0 0 0 .35em #0c0d0e;
    }
    .ud-dial .ud-wheel:focus-visible .ud-seat {outline:2px solid #ffae76; outline-offset:2px}
    .ud-dial .ud-grip {
      inset:4%; background:conic-gradient(from 15deg,#636669,#262729 21%,#0f1012 42%,#232628 62%,#686c70 78%,#979a9d 87%,#636669);
      box-shadow:.9em 2.3em 2.3em #060606ab,0 .9em .9em #020303ba,0 0 0 .35em #070808;
    }
    .ud-dial .ud-ribs {
      inset:0; transform:rotate(var(--angle));
      background:repeating-conic-gradient(#0009 0deg,#000c .55deg,#fff7 1.05deg,#aaa2 1.7deg,#0007 3deg);
    }
    .ud-dial .ud-rim {
      inset:4.1%; background:conic-gradient(from -25deg,#d3d6d7,#6d7377 14%,#373a3d 26%,#9a9da0 31%,#393c3d 45%,#16181b 59%,#8b8e90 75%,#56585b 81%,#d3d6d7);
      box-shadow:0 .45em .7em #000b,0 0 0 .35em #101214;
    }
    .ud-dial .ud-face {
      inset:2%; display:flex; justify-content:center; align-items:center;
      background:radial-gradient(ellipse at 25% 0%,#626568,#45484b 42%,#303336 85%,#292d30);
      box-shadow:inset 0 .4em .5em #ffffff17,inset 0 -.5em .9em #1011145e,0 0 0 .25em #131517ba;
    }
    .ud-dial .ud-readout {
      font:500 10.8em/1 "Segoe UI",Arial,sans-serif; letter-spacing:-.035em;
      text-shadow:0 1px 2px #070909; color:#fbf9f4; font-variant-numeric:tabular-nums;
    }
    .ud-dial .ud-pin {inset:0; transform:rotate(var(--angle))}
    .ud-dial .ud-pin::before {
      content:""; position:absolute; top:2%; left:48.35%; width:3.3%; height:20%;
      border-radius:.6em; background:#ff994f;
      box-shadow:0 0 0 .42em #1a1613,0 0 2em .22em #ff5804a6,inset 0 0 .45em #ff5800;
    }
    .ud-dial .ud-help {color:#d3d6d6; text-align:center; font-size:13px; line-height:20px; pointer-events:none}
    .ud-dial .ud-controls {display:flex; align-items:center; justify-content:center; gap:14px; padding:7px 0 12px}
    .ud-dial .ud-modes {display:flex; border-radius:10px; padding:3px; background:#141617; box-shadow:0 1px 1px #fff3,inset 0 1px 2px #000c}
    .ud-dial button {
      font:inherit; color:#dadcde; background:transparent; width:66px; height:36px; cursor:pointer;
      padding:0; border:none; border-radius:7px; touch-action:manipulation;
    }
    .ud-dial button[aria-pressed=true], .ud-dial button.ud-adjust {
      background:linear-gradient(#505458,#3f4245); box-shadow:inset 0 1px .5px #fff4,0 1px 3px #0009;
      color:#fff; font-weight:600;
    }
    .ud-dial button[aria-pressed=true]::before {
      content:""; display:inline-block; width:5px; height:5px; margin:0 5px 3px 0;
      border-radius:50%; background:#ff9249; box-shadow:0 0 5px #ff6512;
    }
    .ud-dial button.ud-adjust {font:400 23px/1 Arial,sans-serif; width:42px; height:42px; border-radius:50%}
    .ud-dial button:focus-visible {outline:2px solid #ffae76; outline-offset:3px}
    .ud-dial button[aria-disabled=true] {opacity:.45; cursor:default}
    .ud-dial button:not([aria-disabled=true]):hover {color:#ffbf95}
    .ud-dial button:not([aria-disabled=true]):active {background:#262729; box-shadow:inset 0 1px 4px #0009}
    .ud-dial:not([data-reduced]) .ud-wheel:not([data-held]) :is(.ud-ribs,.ud-pin) {transition:transform 90ms ease-out}
  `;

  function scale() {
    let minor = '', major = '', labels = '';
    for (let i = 0; i <= 50; i++) {
      const angle = i * 5.4 - 135;
      const rad = angle * Math.PI / 180;
      if (i % 5) minor += `<path transform="rotate(${angle})" d="M0 -108v7"/>`;
      else {
        major += `<path transform="rotate(${angle})" d="M0 -115v14"/>`;
        labels += `<text x="${131 * Math.sin(rad)}" y="${5 - 131 * Math.cos(rad)}">${2 * i}</text>`;
      }
    }
    return `<svg aria-hidden="true" class="ud-scale" viewBox="-150 -150 300 300">
      <g class="ud-ticks">${minor}</g><g class="ud-major">${major}</g>${labels}</svg>`;
  }

  window.mountDial = function mountDial(stage, options = {}) {
    mounts.get(stage)?.();
    const root = document.createElement('div');
    root.className = 'ud-dial';
    root.dataset.gesture = 'dial';
    root.toggleAttribute('data-reduced', options.reduced ?? matchMedia('(prefers-reduced-motion: reduce)').matches);
    root.innerHTML = `<style>${css}</style>
      <div class="ud-well">
        <div class="ud-wheel" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100">
          ${scale()}
          <div class="ud-seat" aria-hidden="true"><div class="ud-grip"><div class="ud-ribs"></div>
            <div class="ud-rim"><div class="ud-face"><span class="ud-readout"></span><div class="ud-pin"></div></div></div>
          </div></div>
        </div>
      </div>
      <div class="ud-help">沿圆周拖动，或轻点刻度、按方向键</div>
      <div class="ud-controls">
        <button type="button" class="ud-adjust" aria-label="减小">−</button>
        <div class="ud-modes" role="group" aria-label="转动方式">
          <button type="button" data-mode="continuous">连续</button>
          <button type="button" data-mode="stepped">分档</button>
        </div>
        <button type="button" class="ud-adjust" aria-label="增大">+</button>
      </div>`;
    const wheel = root.querySelector('.ud-wheel');
    const readout = root.querySelector('.ud-readout');
    const [minus, plus] = root.querySelectorAll('.ud-adjust');
    const [smooth, steps] = root.querySelectorAll('[data-mode]');
    const events = new AbortController();
    const on = (el, type, fn) => el.addEventListener(type, fn, {signal:events.signal});
    let value = 68, stepped = false, drag = null;
    const clamp = n => Math.max(0, Math.min(100, n));
    function set(n) {
      value = stepped ? Math.round(clamp(n) / 10) * 10 : Math.round(clamp(n) * 10) / 10;
      wheel.style.setProperty('--angle', `${value * 2.7 - 135}deg`);
      wheel.setAttribute('aria-valuenow', value);
      readout.textContent = String(value);
      minus.setAttribute('aria-disabled', value === 0);
      plus.setAttribute('aria-disabled', value === 100);
    }
    function mode(snap) {
      if (drag) return;
      stepped = snap;
      smooth.setAttribute('aria-pressed', !snap);
      steps.setAttribute('aria-pressed', snap);
      wheel.toggleAttribute('data-stepped', snap);
      wheel.setAttribute('aria-label', snap ? '分档旋钮，每档 10' : '连续旋钮');
      set(value);
    }
    on(smooth, 'click', () => mode(false));
    on(steps, 'click', () => mode(true));
    on(minus, 'click', () => { if (!drag) set(value - (stepped ? 10 : 1)); });
    on(plus, 'click', () => { if (!drag) set(value + (stepped ? 10 : 1)); });
    on(wheel, 'keydown', e => {
      if (drag || e.ctrlKey || e.metaKey || e.altKey) return;
      const step = stepped ? 10 : 1;
      const keys = {Home:0, End:100, PageUp:value + 10, PageDown:value - 10,
        ArrowLeft:value - step, ArrowDown:value - step, ArrowRight:value + step, ArrowUp:value + step};
      if (Object.hasOwn(keys, e.key)) { e.preventDefault(); set(keys[e.key]); }
    });

    // The scale seeks directly. Grabbing the grip preserves the initial finger offset.
    function point(e) {
      const r = wheel.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      return {angle:Math.atan2(x, -y) * 180 / Math.PI, radius:Math.hypot(x, y) / r.width};
    }
    on(wheel, 'pointerdown', e => {
      if (drag || !e.isPrimary || e.button !== 0) return;
      const p = point(e);
      if (p.radius > .33 && Math.abs(p.angle) > 150) return;
      wheel.focus({preventScroll:true});
      wheel.setPointerCapture(e.pointerId);
      wheel.toggleAttribute('data-held', true);
      if (p.radius > .33) set(50 + p.angle / 2.7);
      drag = {id:e.pointerId, raw:value, angle:p.angle, center:p.radius < .1, x:e.clientX, y:e.clientY};
    });
    on(wheel, 'pointermove', e => {
      if (drag?.id !== e.pointerId) return;
      let delta;
      if (drag.center) {
        delta = (e.clientX - drag.x - e.clientY + drag.y) * 100 / wheel.clientWidth;
        drag.x = e.clientX;
        drag.y = e.clientY;
      } else {
        const p = point(e);
        if (p.radius < .08) { drag.angle = null; return; }
        delta = ((p.angle - (drag.angle ?? p.angle) + 540) % 360 - 180) / 2.7;
        drag.angle = p.angle;
      }
      drag.raw = clamp(drag.raw + delta);
      set(drag.raw);
    });
    function release(e) {
      if (!drag || (e.pointerId != null && e.pointerId !== drag.id)) return;
      const {id} = drag;
      drag = null;
      wheel.removeAttribute('data-held');
      if (wheel.hasPointerCapture(id)) wheel.releasePointerCapture(id);
    }
    for (const type of ['pointerup','pointercancel','lostpointercapture']) on(wheel, type, release);
    on(window, 'blur', release);
    mode(false);
    stage.append(root);
    function unmount() {
      events.abort();
      release({});
      root.remove();
      if (mounts.get(stage) === unmount) mounts.delete(stage);
    }
    mounts.set(stage, unmount);
    return unmount;
  };
})();
