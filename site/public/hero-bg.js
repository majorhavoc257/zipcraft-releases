'use strict';
// Hero background: colored file tiles stream in from the left, get packed into
// the archive in the middle, and burst back out to the right. A light canvas
// loop that pauses when off screen and stays still for reduced-motion users.
(function () {
  const canvas = document.getElementById('hero-bg');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const darkMq = window.matchMedia('(prefers-color-scheme: dark)');

  const TYPES = [
    ['ZIP', '#2f6fec'], ['7Z', '#7c5cff'], ['RAR', '#d6409f'], ['ISO', '#0891b2'],
    ['PDF', '#e5484d'], ['JPG', '#1f9d55'], ['MP3', '#ea7a0c'], ['DOC', '#2b6cdf'],
    ['TXT', '#64748b'], ['TAR', '#0d9488'], ['MP4', '#e0663f'], ['EXE', '#4f7b9f'],
    ['', '#e3a21a'], ['XLS', '#1f9d55'], ['PNG', '#2aa876'], ['GZ', '#4f5bd5'],
  ];

  let W = 0, H = 0, dpr = 1, cx = 0, cy = 0;
  let tiles = [];
  let pulses = [];
  let running = false, visible = true, last = 0, spawnIn = 0, spawnOut = 0;

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Centre the archive on the app icon at the top of the hero.
    const icon = document.querySelector('.hero-icon');
    const ir = icon ? icon.getBoundingClientRect() : null;
    cx = ir ? ir.left - r.left + ir.width / 2 : W / 2;
    cy = ir ? ir.top - r.top + ir.height / 2 : H * 0.2;
  }

  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = () => TYPES[(Math.random() * TYPES.length) | 0];

  // Incoming tile: starts off the left edge, curves into the centre.
  function spawnIncoming() {
    const [label, color] = pick();
    const sy = rand(-0.1, 1.1) * H;
    tiles.push({ dir: 'in', label, color, t: 0, dur: rand(5, 8), sx: -60, sy, c1x: rand(0.15, 0.3) * W, c1y: sy + rand(-120, 120), size: rand(34, 54), rot: rand(-0.5, 0.5), spin: rand(-0.6, 0.6) });
  }

  // Outgoing tile: leaves the centre and drifts off the right edge.
  function spawnOutgoing(burst) {
    const [label, color] = pick();
    const ey = rand(-0.1, 1.1) * H;
    tiles.push({ dir: 'out', label, color, t: 0, dur: rand(5, 8) * (burst ? 0.85 : 1), ex: W + 60, ey, c1x: rand(0.7, 0.85) * W, c1y: ey + rand(-120, 120), size: rand(34, 54), rot: rand(-0.5, 0.5), spin: rand(-0.6, 0.6) });
  }

  function bez(p0, p1, p2, t) { const u = 1 - t; return u * u * p0 + 2 * u * t * p1 + t * t * p2; }
  const ease = (t) => t * t * (3 - 2 * t);

  function drawTile(x, y, s, rot, color, label, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rot);
    const w = s * 0.8, h = s, fold = s * 0.26;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-w / 2 + 4, -h / 2);
    ctx.lineTo(w / 2 - fold, -h / 2);
    ctx.lineTo(w / 2, -h / 2 + fold);
    ctx.lineTo(w / 2, h / 2 - 4);
    ctx.quadraticCurveTo(w / 2, h / 2, w / 2 - 4, h / 2);
    ctx.lineTo(-w / 2 + 4, h / 2);
    ctx.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - 4);
    ctx.lineTo(-w / 2, -h / 2 + 4);
    ctx.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + 4, -h / 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath();
    ctx.moveTo(w / 2 - fold, -h / 2);
    ctx.lineTo(w / 2 - fold, -h / 2 + fold);
    ctx.lineTo(w / 2, -h / 2 + fold);
    ctx.fill();
    if (label) {
      ctx.fillStyle = '#fff';
      ctx.font = `700 ${Math.round(s * 0.24)}px "Segoe UI", system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, 0, h * 0.14);
    }
    ctx.restore();
  }

  function drawArchive(time) {
    const dark = darkMq.matches;
    const s = 64 + Math.sin(time * 1.6) * 2;
    // soft glow
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 170);
    g.addColorStop(0, dark ? 'rgba(90,141,250,0.30)' : 'rgba(47,111,236,0.18)');
    g.addColorStop(1, 'rgba(47,111,236,0)');
    ctx.fillStyle = g;
    ctx.fillRect(cx - 170, cy - 170, 340, 340);
    // pulses when a file lands
    for (const p of pulses) {
      ctx.strokeStyle = p.color;
      ctx.globalAlpha = (1 - p.t) * 0.45;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, s * 0.6 + p.t * 90, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function frame(now) {
    if (!running) return;
    const dt = Math.min((now - (last || now)) / 1000, 0.05);
    last = now;
    step(dt, now / 1000);
    requestAnimationFrame(frame);
  }

  function step(dt, time) {
    ctx.clearRect(0, 0, W, H);
    const density = Math.max(0.5, Math.min(W / 1200, 1.4));

    spawnIn -= dt; spawnOut -= dt;
    if (spawnIn <= 0) { spawnIncoming(); spawnIn = rand(0.25, 0.5) / density; }
    if (spawnOut <= 0) { spawnOutgoing(false); spawnOut = rand(0.25, 0.5) / density; }

    drawArchive(time);

    const keep = [];
    for (const p of tiles) {
      p.t += dt / p.dur;
      p.rot += p.spin * dt;
      if (p.t >= 1) {
        if (p.dir === 'in') {
          pulses.push({ t: 0, color: p.color });
          if (Math.random() < 0.18) for (let i = 0; i < 4; i++) spawnOutgoing(true); // the occasional burst
        }
        continue;
      }
      keep.push(p);
      let x, y, scale, alpha;
      if (p.dir === 'in') {
        const e = ease(p.t);
        x = bez(p.sx, p.c1x, cx, e); y = bez(p.sy, p.c1y, cy, e);
        scale = 1 - e * 0.75; alpha = Math.min(1, p.t * 5) * (1 - e * 0.6);
      } else {
        const e = ease(p.t);
        x = bez(cx, p.c1x, p.ex, e); y = bez(cy, p.c1y, p.ey, e);
        scale = 0.25 + e * 0.75; alpha = Math.min(1, p.t * 6) * Math.min(1, (1 - p.t) * 4);
      }
      drawTile(x, y, p.size * scale, p.rot, p.color, p.label, alpha);
    }
    tiles = keep;
    pulses = pulses.filter((p) => (p.t += dt * 1.2) < 1);
  }

  // One still frame with tiles already spread out, for reduced motion.
  function drawStill() {
    tiles = []; pulses = [];
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < 26; i++) { i % 2 ? spawnIncoming() : spawnOutgoing(false); tiles[tiles.length - 1].t = rand(0.15, 0.85); }
    step(0, 0);
  }

  function start() {
    if (running || reduce.matches || !visible || document.hidden) return;
    running = true; last = 0;
    requestAnimationFrame(frame);
  }
  function stop() { running = false; }

  function refresh() {
    resize();
    if (reduce.matches) { stop(); drawStill(); } else start();
  }

  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    visible ? start() : stop();
  }).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  window.addEventListener('resize', () => { resize(); if (reduce.matches) drawStill(); });
  reduce.addEventListener('change', refresh);

  refresh();
  // Pre-warm so the first view already has tiles in flight.
  if (!reduce.matches) for (let i = 0; i < 90; i++) step(1 / 15, i / 15);
})();
