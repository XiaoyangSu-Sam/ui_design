/* Offline gesture studies. All geometry is in the local track's CSS pixels. */
(() => {
  'use strict';
  const mounts = new WeakMap();
  const titles = ['湖畔晨光', '山间午后', '暮色营地'];
  const hints = {
    free: '拖到任意位置', threshold: '先轻挪，再拖远', gain: '拖两格，走一格', snap: '拖到左侧或右侧', spring: '拉开后松手',
    swipe: '左右滑动换张', reorder: '上下拖动排序', rubber: '试着拖出虚线', inertia: '快速拖动后松手'
  };
  const clamp = (n, max) => Math.max(0, Math.min(max, n));
  const wrap = n => (n + titles.length) % titles.length;
  const ease = t => 1 - (1 - t) ** 3;
  const spring = t => 1 - Math.exp(-6 * t) * (Math.cos(12 * t) + .5 * Math.sin(12 * t));
  const css = `
  .glab { --ink:#193e35; --paper:#fffdf5; --rust:#b74b24;
    position:relative; isolation:isolate; display:grid; grid-template-rows:minmax(0,1fr) 54px;
    width:100%; height:100%; overflow:hidden; border-radius:inherit; color:var(--ink); background:#f4efe2;
    font:14px/1.35 system-ui,"PingFang SC","Microsoft YaHei",sans-serif;
    text-align:left; user-select:none; -webkit-user-select:none; -webkit-tap-highlight-color:transparent }
  .glab, .glab * { box-sizing:border-box }
  .glab .gl-track { position:relative; min-width:0; overflow:hidden;
    background-image:linear-gradient(#6c65470c 1px,transparent 1px),linear-gradient(90deg,#6c65470c 1px,transparent 1px);
    background-size:24px 24px; background-position:center }
  .glab .gl-guide { position:absolute; inset:12px; pointer-events:none; border-radius:10px }
  .glab[data-gesture="snap"] .gl-guide { border-inline:3px solid #be582c80 }
  .glab[data-gesture="rubber"] .gl-guide { border:1.5px dashed #a35531b3 }
  .glab[data-gesture="spring"] .gl-guide { inset:50% auto auto 50%; transform:translate(-50%,-50%);
    background:#fffaf344; border:1.5px dashed #857b5f99 }
  .glab .gl-card, .glab .gl-row { position:absolute; top:0; left:0; padding:8px; cursor:grab;
    border:1px solid #3b392321; border-radius:7px; background:var(--paper);
    box-shadow:0 1px 2px #3b30151a,0 6px 12px #593e1717; touch-action:none; outline-offset:2px }
  .glab .gl-card { width:clamp(136px,50%,184px); height:min(72%,166px);
    display:grid; grid-template-rows:minmax(0,1fr) 36px; padding-bottom:1px; z-index:2 }
  .glab [data-held] { cursor:grabbing; box-shadow:0 3px 4px #3b30151c,0 8px 20px #593e1733; z-index:3 }
  .glab[data-gesture="swipe"] .gl-card { touch-action:pan-y }
  .glab .gl-back { pointer-events:none; z-index:1; transform-origin:center }
  .glab .gl-photo { position:relative; overflow:hidden; background:
    radial-gradient(circle at 74% 23%,#c2552c 0 9%,transparent 9.4%),
    linear-gradient(#efd9ae 65%,#91b8ab 65%); border-radius:3px; pointer-events:none }
  .glab .gl-photo::before, .glab .gl-photo::after { content:""; position:absolute; inset:0; background:#758b76;
    clip-path:polygon(0 53%,27% 16%,64% 54%,90% 30%,100% 40%,100% 65%,0 65%) }
  .glab .gl-photo::after { background:#305449;
    clip-path:polygon(0 46%,15% 54%,25% 46%,48% 65%,74% 56%,100% 42%,100% 79%,62% 75%,87% 70%,0 68%,0 84%,28% 87%,60% 100%,0 100%) }
  .glab .gl-photo img { display:block; position:absolute; inset:0; width:100%; height:100%;
    z-index:1; object-fit:cover; max-width:none; max-height:none; pointer-events:none }
  .glab [data-place="1"] img { transform:scale(1.4); transform-origin:15% 25%; filter:saturate(1.18) sepia(.22) }
  .glab [data-place="2"] img { transform:scale(1.28); transform-origin:90% 75%; filter:brightness(.8) sepia(.41) }
  .glab .gl-n { color:var(--rust); font:700 12px/1.2 ui-monospace,monospace; letter-spacing:.02em }
  .glab .gl-caption { display:flex; align-items:center; gap:8px; padding-inline:2px }
  .glab .gl-title { font:700 14px/1.3 "Songti SC",SimSun,serif; color:var(--ink); white-space:nowrap }
  .glab .gl-grip { flex:none; width:12px; height:18px; margin-left:auto; background:radial-gradient(circle,#928671 1.2px,transparent 1.4px) 0 0/6px 6px }
  .glab .gl-foot { display:flex; gap:6px; align-items:center; padding:5px 10px 5px 14px;
    background:#fffdf5de; border-top:1px solid #5845271f }
  .glab .gl-note { flex:1; font-size:13px; font-weight:600; white-space:nowrap }
  .glab .gl-status { display:block; margin-top:2px; font-size:11.5px; font-weight:500;
    color:#665e4e; font-variant-numeric:tabular-nums }
  .glab button.gl-btn { all:unset; box-sizing:border-box; flex:none; display:grid; place-items:center;
    color:var(--ink); width:40px; height:40px; background:var(--paper); cursor:pointer;
    border:1px solid #594e383b; border-radius:50%; touch-action:manipulation }
  .glab button.gl-btn svg { width:18px; height:18px; pointer-events:none }
  .glab button.gl-btn[aria-disabled="true"] { opacity:.32; cursor:default }
  .glab button.gl-btn:not([aria-disabled="true"]):active { background:var(--ink); color:white }
  .glab button.gl-btn:focus-visible, .glab .gl-card:focus-visible, .glab .gl-row:focus-visible {
    outline:2px solid var(--ink); outline-offset:2px }
  .glab .gl-row { display:flex; align-items:center; gap:7px; height:60px; width:min(94%,360px);
    left:50%; padding:6px 7px; transition:transform .18s ease-out }
  .glab .gl-row[data-held], .glab[data-reduced] .gl-row, .glab .gl-track:not([data-ready]) .gl-row { transition:none }
  .glab .gl-row .gl-title { flex:1 }
  .glab .gl-row .gl-grip { margin:0 }
  .glab .gl-row .gl-photo { height:44px; width:clamp(32px,18%,56px) }
  .glab .gl-row button.gl-btn { width:36px; height:36px; border-color:transparent; background:#eeeadd }
  .glab button.gl-reset { width:auto; height:36px; border-radius:18px; padding-inline:12px; font-size:13px }
  @media (hover:hover) {
    .glab button.gl-btn:not([aria-disabled="true"]):hover { border-color:currentColor }
  }`;

  window.mountGesture = function mountGesture(stage, mode, options = {}) {
    if (!Object.hasOwn(hints, mode)) throw new RangeError('Unknown gesture mode');
    mounts.get(stage)?.();
    const reduced = options.reduced ?? window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const events = new AbortController();
    const on = (el, type, fn) => el.addEventListener(type, fn, { signal:events.signal });
    const root = document.createElement('div');
    root.className = 'glab';
    root.dataset.gesture = mode;
    root.toggleAttribute('data-reduced', reduced);
    if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(options.accent)) root.style.setProperty('--ink', options.accent);
    root.innerHTML = `<style>${css}</style><div class="gl-track"><div class="gl-guide"></div></div>
      <div class="gl-foot"><div class="gl-note">${hints[mode]}<span class="gl-status" role="status" aria-atomic="true"></span></div></div>`;
    const track = root.querySelector('.gl-track');
    const guide = root.querySelector('.gl-guide');
    const foot = root.querySelector('.gl-foot');
    const status = root.querySelector('.gl-status');
    const report = text => { if (status.textContent !== text) status.textContent = text; };
    stage.append(root);

    function picture(el) {
      if (!/^(?:\.\/)?art\/[\w.-]+\.svg$/i.test(options.art)) return;
      const img = new Image();
      img.alt = '';
      img.draggable = false;
      img.onerror = () => img.remove();
      img.src = options.art;
      el.querySelector('.gl-photo').append(img);
    }
    function arrow(parent, label, step, action) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gl-btn';
      btn.dataset.step = step;
      btn.setAttribute('aria-label', label);
      btn.title = label;
      const rotation = (step < 0 ? 180 : 0) + (mode === 'reorder' ? 90 : 0);
      btn.innerHTML = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"
        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path transform="rotate(${rotation} 10 10)" d="M3 10h14m-6-6 6 6-6 6"/></svg>`;
      on(btn, 'click', () => { if (!drag && btn.getAttribute('aria-disabled') !== 'true') action(step); });
      parent.append(btn);
    }

    let drag = null, frame = 0;
    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    function animate(ms, tick, done) {
      stop();
      const start = performance.now();
      function draw(now) {
        const t = reduced ? 1 : clamp((now - start) / ms, 1);
        tick(t);
        if (t < 1) frame = requestAnimationFrame(draw);
        else { frame = 0; done?.(); }
      }
      draw(start);
    }
    function draggable(el, start, move, end, key) {
      on(el, 'pointerdown', e => {
        if (drag || !e.isPrimary || e.button !== 0 || e.target.closest('button')) return;
        stop();
        el.setPointerCapture(e.pointerId);
        el.setAttribute('data-held', '');
        drag = { id:e.pointerId, el, x:e.clientX, y:e.clientY, end, ...start() };
      });
      on(el, 'pointermove', e => {
        if (drag?.el !== el || drag.id !== e.pointerId) return;
        const rect = track.getBoundingClientRect();
        move(drag, (e.clientX - drag.x) * track.clientWidth / rect.width,
          (e.clientY - drag.y) * track.clientHeight / rect.height, e.timeStamp);
      });
      on(el, 'pointerup', e => finish(false, e));
      on(el, 'pointercancel', e => finish(true, e));
      on(el, 'lostpointercapture', e => finish(true, e));
      on(el, 'keydown', e => {
        if (drag || e.altKey || e.ctrlKey || e.metaKey) return;
        const dx = Number(e.key === 'ArrowRight') - Number(e.key === 'ArrowLeft');
        const dy = Number(e.key === 'ArrowDown') - Number(e.key === 'ArrowUp');
        if (!key(dx, dy)) return;
        e.preventDefault();
        e.stopPropagation();
      });
    }
    function finish(cancelled, e) {
      if (!drag || (e && drag.id !== e.pointerId)) return;
      const d = drag;
      drag = null;
      if (d.el.hasPointerCapture(d.id)) d.el.releasePointerCapture(d.id);
      d.el.removeAttribute('data-held');
      d.end(d, cancelled, e?.timeStamp);
    }

    function listDemo() {
      let top, stride, order = [0, 1, 2];
      track.setAttribute('role', 'list');
      track.setAttribute('aria-label', '行程顺序');
      const translate = y => `translate(-50%, ${y}px)`;
      const rows = titles.map((title, i) => {
        const row = document.createElement('div');
        row.className = 'gl-row';
        row.tabIndex = 0;
        row.dataset.place = i;
        row.setAttribute('role', 'listitem');
        row.setAttribute('aria-label', title + '，按上下方向键调整顺序');
        row.innerHTML = `<span class="gl-grip"></span><div class="gl-photo"></div><span class="gl-title">${title}</span>`;
        picture(row);
        function step(by) {
          const target = clamp(order.indexOf(i) + by, order.length - 1);
          rearrange(i, target);
          commit(i);
        }
        arrow(row, '上移' + title, -1, step);
        arrow(row, '下移' + title, 1, step);
        draggable(row, () => ({ index:order.indexOf(i) }), (d, dx, dy) => {
          const offset = clamp(d.index * stride + dy, (rows.length - 1) * stride);
          row.style.transform = translate(top + offset);
          rearrange(i, Math.round(offset / stride));
        }, (d, cancelled) => {
          if (cancelled) rearrange(i, d.index);
          commit(i);
        }, (dx, dy) => { if (dy) step(dy); return dy; });
        track.append(row);
        return row;
      });
      function render() {
        order.forEach((i, pos) => {
          if (drag?.el !== rows[i]) rows[i].style.transform = translate(top + pos * stride);
          rows[i].querySelector('[data-step="-1"]').setAttribute('aria-disabled', pos === 0);
          rows[i].querySelector('[data-step="1"]').setAttribute('aria-disabled', pos === rows.length - 1);
        });
      }
      function rearrange(i, to) {
        if (order.indexOf(i) === to) return;
        order.splice(order.indexOf(i), 1);
        order.splice(to, 0, i);
        render();
      }
      function commit(i) {
        const focused = document.activeElement;
        const restore = track.contains(focused);
        order.forEach((id, index) => {
          const target = track.children[index + 1];
          if (target !== rows[id]) track.insertBefore(rows[id], target);
        });
        if (restore && document.activeElement !== focused) focused.focus({ preventScroll:true });
        render();
        report(i == null ? '共 3 站' : `${titles[i]} · 第 ${order.indexOf(i) + 1} 站`);
      }
      const reset = document.createElement('button');
      reset.type = 'button';
      reset.className = 'gl-btn gl-reset';
      reset.textContent = '恢复顺序';
      on(reset, 'click', () => { if (!drag) { order = [0, 1, 2]; commit(); } });
      foot.append(reset);
      report('共 3 站');
      return () => {
        const height = rows[0].offsetHeight;
        stride = height + 9;
        top = Math.round((track.clientHeight - height - 2 * stride) / 2);
        render();
        if (!track.hasAttribute('data-ready')) {
          rows[0].getBoundingClientRect();
          track.setAttribute('data-ready', '');
        }
      };
    }

    function cardDemo() {
      const swipe = mode === 'swipe';
      const card = document.createElement('div');
      card.className = 'gl-card';
      card.setAttribute('role', 'group');
      card.tabIndex = 0;
      card.innerHTML = '<div class="gl-photo"></div><div class="gl-caption"><span class="gl-n"></span><span class="gl-title"></span><span class="gl-grip"></span></div>';
      const back = swipe ? card.cloneNode(true) : null;
      if (back) {
        back.removeAttribute('tabindex');
        back.setAttribute('aria-hidden', 'true');
        back.classList.add('gl-back');
        picture(back);
        track.append(back);
      }
      picture(card);
      track.append(card);
      function place(el, index) {
        if (el.dataset.place === String(index)) return;
        el.dataset.place = index;
        el.querySelector('.gl-n').textContent = '0' + (index + 1);
        el.querySelector('.gl-title').textContent = titles[index];
        if (el === card) el.setAttribute('aria-label', titles[index] + (swipe ? '，按左右方向键换张' : '，按方向键移动'));
      }
      let index = 0, turning = 0, x, y, w, h, padX, padY;
      const pos = (a, b) => `translate(${a + 12}px,${b + 12}px)`;
      function draw(a, b) {
        x = clamp(a, w);
        y = clamp(b, h);
        card.style.transform = pos(x, y);
      }
      function rest() {
        if (swipe) {
          turning = 0;
          draw(w / 2, h / 2);
          card.style.opacity = '1';
          back.style.transform = pos(x, y) + ' rotate(-5deg)';
          place(card, index);
          place(back, wrap(index + 1));
          report(`${index + 1} / ${titles.length} · ${titles[index]}`);
        } else if (mode === 'threshold') report('起拖距离 12 px');
        else if (mode === 'gain') report('位移比例 1/2');
        else if (mode === 'free') report(`横 ${Math.round(x / w * 100)}% · 纵 ${Math.round(y / h * 100)}%`);
        else if (mode === 'snap') report(x < w / 2 ? '已贴左侧' : '已贴右侧');
        else if (mode === 'spring') report('已归位');
        else if (mode === 'rubber') report(x === padX || x === w - padX || y === padY || y === h - padY ? '停在边界' : '虚线范围内');
        else report('已停稳');
      }
      function travel(a, b, ms, curve) {
        const ax = x, ay = y;
        animate(ms, t => {
          const s = t === 1 ? 1 : curve(t);
          draw(ax + (a - ax) * s, ay + (b - ay) * s);
        }, rest);
      }
      function showNext(delta) {
        place(back, wrap(index + (delta > 0 ? -1 : 1)));
        const k = clamp(Math.abs(delta) / Math.min(78, w / 2), 1);
        draw(w / 2 + delta, h / 2);
        back.style.transform = pos(w / 2, y) + ` rotate(${-5 * (1 - k)}deg)`;
        card.style.opacity = String(1 - .45 * k);
      }
      function turn(step) {
        if (turning) {
          index = wrap(index + turning);
          rest();
        }
        turning = step;
        const delta = x - w / 2;
        const end = -step * Math.min(w / 2, 115);
        animate(210, t => {
          const s = ease(t);
          showNext(delta + (end - delta) * s);
          if (step) card.style.opacity *= 1 - s;
        }, () => { index = wrap(index + step); rest(); });
      }
      function resist(n, max, pad) {
        const limit = pad + clamp(n - pad, max - 2 * pad);
        const extra = n - limit;
        return limit + extra / (1 + Math.abs(extra) / pad);
      }
      function settle(vx = 0, vy = 0) {
        if (mode === 'snap') travel(x < w / 2 ? 0 : w, y, 200, ease);
        else if (mode === 'spring') travel(w / 2, h / 2, 610, spring);
        else if (mode === 'rubber') travel(padX + clamp(x - padX, w - 2 * padX),
          padY + clamp(y - padY, h - 2 * padY), 300, ease);
        else if (mode === 'inertia' && Math.hypot(vx, vy) > .04) {
          report('滑行中');
          travel(x + vx * 165, y + vy * 165, 790, t => (1 - Math.exp(-4.8 * t)) / (1 - Math.exp(-4.8)));
        } else rest();
      }
      function step(dx, dy = 0) {
        if (swipe) { turn(dx); return; }
        if (mode === 'snap') { travel(dx ? (dx < 0 ? 0 : w) : x, clamp(y + dy * 26, h), 200, ease); return; }
        if (mode === 'spring' || mode === 'rubber') {
          const limit = mode === 'spring' ? .38 : .47;
          const ax = x, ay = y;
          const mx = dx ? (.5 + limit * dx) * w - ax : 0;
          const my = dy ? (.5 + limit * dy) * h - ay : 0;
          animate(150, t => draw(ax + mx * ease(t), ay + my * ease(t)), () => settle());
          if (reduced && mode === 'spring') report(`向${dx ? (dx < 0 ? '左' : '右') : (dy < 0 ? '上' : '下')}拉开后已归位`);
        } else if (mode === 'inertia') settle(dx * .82, dy * .46);
        else {
          const factor = mode === 'gain' ? .5 : 1;
          draw(x + dx * 36 * factor, y + dy * 24 * factor);
          rest();
          if (mode === 'threshold') report('按键直接移动');
        }
      }
      draggable(card, () => {
        if (swipe) rest();
        return { ax:x, ay:y, startX:x, startY:y, samples:[{ x, y, t:performance.now() }] };
      }, (d, dx, dy, t) => {
        if (swipe) { showNext(dx); return; }
        if (mode === 'threshold') {
          const length = Math.hypot(dx, dy);
          if (!d.past && length <= 12) { report('尚未起拖'); return; }
          if (!d.past) {
            d.past = true;
            d.ax -= 12 * dx / length;
            d.ay -= 12 * dy / length;
            report('已起拖');
          }
        }
        if (mode === 'gain') draw(d.ax + dx / 2, d.ay + dy / 2);
        else if (mode === 'rubber') draw(resist(d.ax + dx, w, padX), resist(d.ay + dy, h, padY));
        else draw(d.ax + dx, d.ay + dy);
        if (mode === 'inertia') {
          d.samples.push({ x, y, t });
          while (d.samples.length > 2 && t - d.samples[0].t > 90) d.samples.shift();
        }
      }, (d, cancelled, t) => {
        if (swipe) {
          const delta = w / 2 - x;
          turn(!cancelled && Math.abs(delta) > Math.min(40, w * .28) ? Math.sign(delta) : 0);
          return;
        }
        if (cancelled) draw(d.startX, d.startY);
        const first = d.samples[0];
        const dt = Math.max(16, t - first.t);
        if (mode === 'inertia' && !cancelled && t - d.samples.at(-1).t < 75) {
          const speed = Math.max(dt, Math.hypot(x - first.x, y - first.y) / 2);
          settle((x - first.x) / speed, (y - first.y) / speed);
        } else settle();
      }, (dx, dy) => {
        if (!dx && (swipe || !dy)) return false;
        step(dx, dy);
        return true;
      });
      arrow(foot, swipe ? '上一张' : '向左移动', -1, step);
      arrow(foot, swipe ? '下一张' : '向右移动', 1, step);
      place(card, index);
      return () => {
        const rx = w ? x / w : (mode === 'snap' ? 0 : .5);
        const ry = h ? y / h : .5;
        w = Math.max(1, track.clientWidth - card.offsetWidth - 24);
        h = Math.max(1, track.clientHeight - card.offsetHeight - 24);
        padX = Math.min(w * .32, 58);
        padY = Math.min(h * .32, 29);
        if (mode === 'rubber') guide.style.inset = `${12 + padY}px ${12 + padX}px`;
        if (mode === 'spring') {
          guide.style.width = card.offsetWidth + 'px';
          guide.style.height = card.offsetHeight + 'px';
        }
        if (mode === 'snap') draw(Math.round(rx) * w, ry * h);
        else if (mode === 'spring') draw(w / 2, h / 2);
        else if (mode === 'rubber') draw(padX + clamp(rx * w - padX, w - 2 * padX),
          padY + clamp(ry * h - padY, h - 2 * padY));
        else draw(rx * w, ry * h);
        rest();
      };
    }

    const layout = mode === 'reorder' ? listDemo() : cardDemo();
    let width, height;
    function resize() {
      if (width === track.clientWidth && height === track.clientHeight) return;
      width = track.clientWidth;
      height = track.clientHeight;
      finish(true);
      stop();
      if (width && height) layout();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(track);
    resize();
    function cleanup() {
      if (mounts.get(stage) !== cleanup) return;
      observer.disconnect();
      events.abort();
      stop();
      root.remove();
      mounts.delete(stage);
    }
    mounts.set(stage, cleanup);
    return cleanup;
  };
})();
