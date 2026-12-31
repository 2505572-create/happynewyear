/* Recap scrapbook. Add <script src="recap.js"></script> and <button data-recap>Recap</button> */
(() => {
// ===== YOUR CONTENT =====
const CONFIG = {
  title: '2026 💕✨',
  cover: '',            // image URL; empty = sunset gradient
  pages: [              // one entry = one two-page spread, up to 12 photos each
    {
      title: 'sunlit',
      note: 'warm little beginnings ♥',
      photos: [
        'images/WhatsApp Image 2026-12-31 at 11.08.10 PM.jpeg',
        'images/WhatsApp Image 2026-12-31 at 11.08.11 PM.jpeg',
        'images/WhatsApp Image 2026-12-31 at 11.08.12 PM.jpeg',
        'images/WhatsApp Image 2026-12-31 at 11.08.16 PM.jpeg'
      ]
    },
    {
      title: 'daydream',
      note: 'soft skies & slow mornings',
      photos: [
        'images/WhatsApp Image 2026-12-31 at 11.08.17 PM.jpeg',
        'images/WhatsApp Image 2026-12-31 at 11.08.33 PM (2).jpeg',
        'images/WhatsApp Image 2026-12-31 at 11.08.34 PM.jpeg',
        'images/WhatsApp Image 2026-12-31 at 11.08.34 PM (1).jpeg'
      ]
    },
    {
      title: 'golden',
      note: 'the kind of joy that stays',
      photos: [
        'images/WhatsApp Image 2026-12-31 at 11.08.35 PM.jpeg',
        'images/WhatsApp Image 2026-12-31 at 11.08.35 PM (1).jpeg',
        'images/WhatsApp Image 2026-12-31 at 11.08.36 PM.jpeg',
        'images/WhatsApp Image 2026-12-31 at 11.08.36 PM (1).jpeg'
      ]
    },
    {
      title: 'bloom',
      note: 'growing quietly, together',
      photos: [
        'images/WhatsApp Image 2026-12-31 at 11.08.37 PM.jpeg',
        'images/WhatsApp Image 2026-12-31 at 11.08.37 PM (1).jpeg',
        'images/WhatsApp Image 2026-12-31 at 11.08.38 PM.jpeg',
        'images/WhatsApp Image 2026-12-31 at 11.08.38 PM (1).jpeg'
      ]
    },
    {
      title: 'starlight',
      note: 'late nights & laughter',
      photos: [
        'images/WhatsApp Image 2026-12-31 at 11.08.39 PM.jpeg',
        'images/WhatsApp Image 2026-12-31 at 11.08.39 PM (1).jpeg',
        'images/WhatsApp Image 2026-12-31 at 11.16.53 PM.jpeg'
      ]
    },
    {
      title: 'honey',
      note: 'sweetest little moments',
      photos: [
        'images/WhatsApp Image 2026-12-31 at 11.20.05 PM.jpeg',
        'images/WhatsApp Image 2026-12-31 at 11.20.07 PM.jpeg',
        'images/WhatsApp Image 2026-12-31 at 11.20.07 PM (1).jpeg'
      ]
    },
    {
      title: 'forever',
      note: 'here’s to 2027 ✨',
      photos: [
        'images/WhatsApp Image 2026-12-31 at 11.20.07 PM (2).jpeg',
        'images/WhatsApp Image 2026-12-31 at 11.24.52 PM.jpeg',
        'images/WhatsApp Image 2026-12-31 at 11.26.20 PM.jpeg'
      ]
    }
  ]
};

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const L = [[25,140,215,190,-3],[230,165,240,185,2],[35,320,175,235,1],[205,340,205,200,-2],[55,545,230,145,3],[290,515,180,180,-2]];
const icon = d => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const font = document.createElement('link');
font.rel = 'stylesheet';
font.href = 'https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap';
document.head.append(font);

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
.stage{position:fixed;inset:0;z-index:2147483000;background:radial-gradient(circle at 82% 78%,rgba(247,208,186,.72),transparent 52%),radial-gradient(circle at 18% 18%,rgba(176,170,214,.85),transparent 55%),linear-gradient(135deg,#9f9bc4 0%,#bfa9cb 48%,#e6c2ba 100%);transition:background .8s;font-family:system-ui,sans-serif;color:#fff;user-select:none;overflow:hidden}
.stage::before{content:'';position:absolute;inset:-20%;pointer-events:none;background:linear-gradient(122deg,transparent 24%,rgba(255,244,232,.18) 34%,transparent 44%,rgba(255,244,232,.14) 54%,transparent 65%);filter:blur(12px)}
.stage.open{background:#2e3862}
.stage.open::before{opacity:.15}
header{position:absolute;top:max(8%,56px);width:100%;text-align:center}
h1{font-size:26px}header p{font-size:13px;margin-top:4px;opacity:.85}
.scene{position:absolute;inset:0;display:grid;place-items:center;perspective:1600px;touch-action:none;cursor:pointer}
.book{position:relative;width:calc(var(--w)*2);height:calc(var(--w)*1.44);transform-style:preserve-3d;will-change:transform}
.half,.leaf,.edge{position:absolute;top:0;width:var(--w);height:100%}
.lp{left:0;transform-origin:right center}.rp{left:var(--w);transform-origin:left center}
.leaf{left:var(--w);transform-origin:left center;transform-style:preserve-3d;will-change:transform}
.face{position:absolute;inset:0;overflow:hidden;background:#f7f4ec;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 8px 24px #0003}
.r{border-radius:0 18px 18px 0}.l{border-radius:18px 0 0 18px}
.r::after,.l::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#0002,#0000 14%)}
.l::after{transform:scaleX(-1)}
.back{transform:rotateY(180deg)}
.cover{background:radial-gradient(circle at 22% 18%,rgba(255,243,190,.85) 0 1.5px,transparent 2.5px),radial-gradient(circle at 76% 32%,rgba(255,243,190,.85) 0 1.5px,transparent 2.5px),radial-gradient(circle at 68% 78%,rgba(255,243,190,.85) 0 1.8px,transparent 2.8px),radial-gradient(circle at 28% 82%,rgba(255,243,190,.75) 0 1.4px,transparent 2.4px),linear-gradient(#4f7fc4,#f6c56b 62%,#33405f 74%,#171c2c) center/cover}
.cover::before{content:'';position:absolute;left:0;top:0;bottom:0;width:11%;background:#f4f1e8;border-right:1.5px dashed rgba(160,145,120,.45);box-shadow:inset -3px 0 6px rgba(0,0,0,.08)}
.cover::after{content:'⚙';position:absolute;inset:12px 12px auto auto;width:28px;height:28px;border-radius:50%;background:rgba(247,201,72,.28);border:1px solid rgba(255,243,190,.55);color:#fff8e1;text-align:center;line-height:26px;font-size:14px}
.x{position:absolute;top:14px;right:14px;background:rgba(255,255,255,.28);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#fff;border:1px solid rgba(255,255,255,.45)}
.sheet{position:absolute;top:0;left:0;width:1000px;height:720px;transform-origin:0 0;color:#222;font-family:'Patrick Hand',cursive;background:#f7f4ec linear-gradient(#0000000b 1px,#0000 1px) 0 0/32px 32px}
.sheet h2{position:absolute;left:40px;top:35px;font-size:54px;font-weight:400;color:#c92a55;text-transform:uppercase}
.sheet .note{position:absolute;left:60px;top:100px;font-size:30px}
.ph{position:absolute;object-fit:cover;border:7px solid #fff;border-radius:4px;box-shadow:0 6px 18px #0003}
.bar{position:absolute;bottom:max(9%,24px);width:100%;display:flex;gap:12px;justify-content:center}
button{width:42px;height:42px;border:0;border-radius:50%;background:#fff;color:#2e3862;cursor:pointer;display:grid;place-items:center;font-size:20px}
button:focus-visible{outline:3px solid #ffb3cd}
svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.top{position:absolute;top:14px;left:14px;display:flex;gap:8px}.x{position:absolute;top:14px;right:14px}
.stage:not(.open) .top{display:none}
.full{position:absolute;inset:0;background:#f7f4ec;overflow:auto;animation:zoom .3s ease-out}
.full>div{position:relative;height:100%;margin:auto;overflow:hidden}
.full button{position:fixed;top:14px;left:14px;box-shadow:0 2px 8px #0003}
.grid{position:absolute;inset:70px 0 0;background:#2e3862;overflow:auto;display:flex;flex-wrap:wrap;gap:14px;justify-content:center;align-content:start;padding:14px}
.thumb{position:relative;width:250px;height:180px;overflow:hidden;border-radius:12px;cursor:pointer}
[hidden]{display:none}
@keyframes zoom{from{transform:scale(.6);opacity:0}}`;

function openRecap(cfg = CONFIG) {
  if (document.getElementById('recap-host')) return;
  const host = document.createElement('div');
  host.id = 'recap-host';
  document.body.append(host);
  const root = host.attachShadow({ mode: 'open' });
  const n = cfg.pages.length;
  const D = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.01 : 1;
  const oldOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';

  root.innerHTML = `<style>${CSS}</style><div class="stage" role="dialog" aria-label="Recap">
  <header><h1>${esc(cfg.title)}</h1><p>✓ ${n} pages</p></header>
  <div class="scene" tabindex="0"><div class="book"></div></div>
  <div class="top"><button data-a="shut" aria-label="Close book">${icon('M12 6C9 4 5 4 3 5v14c2-1 6-1 9 1 3-2 7-2 9-1V5c-2-1-6-1-9 1v14')}</button>
  <button data-a="grid" aria-label="All pages">${icon('M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z')}</button></div>
  <button class="x" data-a="exit" aria-label="Exit recap">✕</button></div>`;

  const $ = s => root.querySelector(s);
  const stage = $('.stage'), scene = $('.scene'), book = $('.book');
  let i = 0, W = 0, isOpen = false, busy = false, start = null, drag = null;

  const L4 = [[45,165,345,245,-3],[545,65,375,280,2],[105,435,340,240,2],[565,375,365,285,-2]];
  const L3 = [[50,175,365,265,-3],[105,455,335,230,2],[555,140,380,455,2]];
  const sheet = (k, scale, left = 0) => {
    const p = cfg.pages[k];
    const photos = p.photos?.length ? p.photos.slice(0, 12) : Array(11).fill('');
    const slots = photos.length === 4 ? L4 : photos.length === 3 ? L3 : null;
    const pics = photos.map((src, j) => {
      const [x, y, w, h, r] = slots
        ? slots[j]
        : (() => { const right = j % 2, s = L[j >> 1]; return [s[0] + right * 500, s[1] - right * 70, s[2], s[3], s[4]]; })();
      const css = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${r}deg)`;
      const isVideo = /\.(mp4|webm|mov|m4v)$/i.test(src);
      return src
        ? (isVideo
            ? `<video class="ph" src="${esc(src)}" style="${css}" controls playsinline preload="metadata"></video>`
            : `<img class="ph" draggable="false" alt="" src="${esc(src)}" style="${css}">`)
        : `<div class="ph" style="${css};background:linear-gradient(160deg,hsl(${k*53+j*31} 55% 75%),hsl(${k*53+j*31+60} 40% 45%))"></div>`;
    }).join('');
    return `<div class="sheet" style="left:${left}px;transform:scale(${scale})"><h2>${esc(p.title)}</h2><p class="note">${esc(p.note)}</p>${pics}</div>`;
  };
  const face = (k, side, extra = '') => `<div class="face ${side ? 'r' : 'l'} ${extra}">${sheet(k, W / 500, -side * W)}</div>`;
  const cover = () => `<div class="face r cover" ${cfg.cover ? `style="background-image:url('${esc(cfg.cover)}')"` : ''}></div>`;
  const half = (k, side) => `<div class="half ${side ? 'rp' : 'lp'}" style="transform:rotateY(${side ? -6 : 6}deg)">${face(k, side)}</div>`;
  const edges = (side) => {
    let out = '';
    const count = Math.min(5, side ? n - 1 - i : i);
    for (let e = count; e > 0; e--)
      out += `<div class="edge ${side ? 'rp' : 'lp'}" style="transform:translateZ(${-3*e}px) rotateY(${side ? -6 : 6}deg) translateX(${(side ? 1 : -1) * e * W * .05}px) scaleY(${1 - e * .035})">${face(side ? i + e : i - e, side)}</div>`;
    return out;
  };
  const T = p => `translateZ(2px) rotateY(${-6 - 168 * p}deg)`;
  const run = (el, frames, ms, delay = 0) =>
    el.animate(frames, { duration: ms * D, delay: delay * D, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }).finished;

  function size() {
    W = Math.min(innerWidth * .44, innerHeight * .44, 430);
    stage.style.setProperty('--w', W + 'px');
  }
  function rest() {
    book.getAnimations().forEach(a => a.cancel());
    book.style.transform = isOpen ? '' : `translateX(${-W / 2}px)`;
    book.innerHTML = isOpen ? edges(0) + edges(1) + half(i, 0) + half(i, 1)
      : `<div class="leaf">${cover()}</div>`;
  }
  // Leaf sits between spread a and spread a+1
  function prepare(a) {
    book.innerHTML = half(a, 0) + half(a + 1, 1) +
      `<div class="leaf">${face(a, 1)}${face(a + 1, 0, 'back')}</div>`;
  }
  async function flip(dir, ms) {
    if (i + dir < 0 || i + dir >= n) return;
    prepare(dir > 0 ? i : i - 1);
    await run(book.querySelector('.leaf'), [{ transform: T(dir > 0 ? 0 : 1) }, { transform: T(dir > 0 ? 1 : 0) }], ms);
    i += dir;
    rest();
  }
  async function openBook() {
    busy = true; isOpen = true; i = 0;
    stage.classList.add('open');
    const leaf = (front, back) => `<div class="leaf">${front}${back}</div>`;
    let html = half(0, 1) + leaf(cover(), face(0, 0, 'back'));
    for (let k = 1; k <= 6; k++)
      html += leaf(face(k % n, 1), face(k === 6 ? 0 : (k + 1) % n, 0, 'back'));
    book.innerHTML = html;
    const x = -W / 2;
    const jobs = [run(book, [
      { transform: `translateX(${x}px) rotateY(0deg)` },
      { transform: `translateX(${x / 2}px) rotateY(-28deg)`, offset: .45 },
      { transform: 'translateX(0) rotateY(0deg)' }], 1200)];
    book.querySelectorAll('.leaf').forEach((el, k) => jobs.push(run(el, [
      { transform: `translateZ(${k ? 2 - k * .2 : 3}px) rotateY(0deg)` },
      { transform: `translateZ(${2 + k * .4}px) rotateY(-174deg)` }], 700, k * 80)));
    await Promise.all(jobs);
    rest(); busy = false;
  }
  async function shutBook() {
    if (!isOpen || busy) return;
    busy = true; isOpen = false;
    stage.classList.remove('open');
    book.innerHTML = half(i, 1) + `<div class="leaf">${cover()}${face(i, 0, 'back')}</div>`;
    await Promise.all([
      run(book, [{ transform: 'translateX(0)' }, { transform: `translateX(${-W / 2}px)` }], 700),
      run(book.querySelector('.leaf'), [{ transform: T(1) }, { transform: 'translateZ(2px) rotateY(0deg)' }], 700)]);
    rest(); busy = false;
  }
  function showFull() {
    const el = document.createElement('div');
    const s = innerHeight / 720;
    el.className = 'full';
    el.innerHTML = `<div style="width:${1000 * s}px">${sheet(i, s)}</div><button aria-label="Back to book">✕</button>`;
    el.querySelector('button').onclick = () => el.remove();
    stage.append(el);
  }
  function showGrid() {
    if ($('.grid')) return $('.grid').remove();
    const el = document.createElement('div');
    el.className = 'grid';
    el.innerHTML = cfg.pages.map((_, k) => `<div class="thumb" data-k="${k}">${sheet(k, .25)}</div>`).join('');
    el.onclick = e => {
      const t = e.target.closest('.thumb');
      if (t) { i = +t.dataset.k; el.remove(); rest(); }
    };
    stage.append(el);
  }
  function exit() {
    removeEventListener('resize', onResize);
    removeEventListener('keydown', onKey);
    document.body.style.overflow = oldOverflow;
    host.remove();
  }

  scene.onpointerdown = e => {
    if (busy) return;
    start = { x: e.clientX, t: performance.now() };
    scene.setPointerCapture(e.pointerId);
  };
  scene.onpointermove = e => {
    if (!start || !isOpen) return;
    const dx = e.clientX - start.x;
    if (!drag) {
      const dir = dx < 0 ? 1 : -1;
      if (Math.abs(dx) < 8 || i + dir < 0 || i + dir >= n) return;
      prepare(dir > 0 ? i : i - 1);
      drag = { dir, amount: 0 };
    }
    drag.amount = Math.max(0, Math.min(1, -dx * drag.dir / (W * 1.6)));
    drag.p = drag.dir > 0 ? drag.amount : 1 - drag.amount;
    book.querySelector('.leaf').style.transform = T(drag.p);
  };
  scene.onpointerup = scene.onpointercancel = async e => {
    if (!start) return;
    const dx = e.clientX - start.x, speed = Math.abs(dx) / (performance.now() - start.t);
    const d = drag;
    start = drag = null;
    if (!d) {
      if (Math.abs(dx) < 8 && e.type === 'pointerup') isOpen ? showFull() : openBook();
      return;
    }
    busy = true;
    const go = e.type === 'pointerup' && (d.amount > .3 || speed > .5);
    const end = (d.dir > 0) === go ? 1 : 0;
    await run(book.querySelector('.leaf'), [{ transform: T(d.p) }, { transform: T(end) }], 480);
    if (go) i += d.dir;
    rest();
    if (go && speed > 1.8) for (let k = 0; k < 3; k++) await flip(d.dir, 220); // hard flick riffles
    busy = false;
  };
  root.addEventListener('click', e => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (!a) return;
    if (a === 'exit') exit();
    else if (a === 'shut') { $('.grid')?.remove(); shutBook(); }
    else if (a === 'grid') showGrid();
    else {
      if (a === 'share') navigator.share?.({ title: cfg.title, url: location.href }).catch(() => {});
      dispatchEvent(new CustomEvent('recap:action', { detail: a })); // hook your own logic here
    }
  });
  const onResize = () => { size(); if (!busy) rest(); };
  const onKey = async e => {
    if (e.key === 'Escape') return $('.full') ? $('.full').remove() : exit();
    const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (dir && isOpen && !busy) { busy = true; await flip(dir, 750); busy = false; }
    if (e.key === 'Enter' && !isOpen && !busy && root.activeElement === scene) openBook();
  };
  addEventListener('resize', onResize);
  addEventListener('keydown', onKey);
  size(); rest(); scene.focus();
}

window.Recap = { open: openRecap, config: CONFIG };
document.addEventListener('click', e => {
  if (e.target.closest?.('[data-recap]')) {
    if (window.audio && !window.audio.muted) {
      document.getElementById('audio-toggle')?.click();
    }
    if (window.audio) window.audio.muted = true;
    window.audio?.ctx?.suspend?.();
    document.querySelectorAll('audio').forEach(a => { a.pause(); a.muted = true; });
    openRecap();
  }
});
})();
