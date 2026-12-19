import { boxes } from './gl';

// Celebrate: "Bamboo and rice leaves". Slender leaves drift down at three depths and turn over in 3D (they go
// edge-on, then show their paler underside). The pointer is a breeze that pushes them away and along its own
// motion; a tap throws a handful up into the air. Faded behind the heading copy.
const COLORS = [
  ['#6E7B34', '#9AA563'], // leaf green / underside
  ['#8B9B45', '#B6C27C'],
  ['#3E431C', '#6C7240'],
  ['#C9A54A', '#DCC27E'], // a dried, harvest-gold leaf
];
const rand = (a, b) => a + Math.random() * (b - a);

export function create(canvas, { mobile, mask }) {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('no canvas');
  const N = mobile ? 20 : 40;
  const make = (y) => {
    const z = Math.random();
    const bamboo = Math.random() < 0.55;
    return {
      x: Math.random(), y: y ?? Math.random(), z, bamboo,
      len: (bamboo ? rand(46, 64) : rand(60, 86)) * (1.25 - z * 0.7),
      wid: bamboo ? rand(0.16, 0.2) : rand(0.07, 0.09),
      rot: rand(0, 6.3), spin: rand(-0.5, 0.5), flip: rand(0, 6.3), fs: rand(0.8, 2.0) * (Math.random() < 0.5 ? -1 : 1),
      ph: rand(0, 6.3), vx: 0, vy: 0, c: COLORS[Math.random() < 0.12 ? 3 : Math.floor(Math.random() * 3)],
    };
  };
  const leaves = Array.from({ length: N }, () => make()).sort((a, b) => b.z - a.z);
  let W = 1, H = 1, DPR = 1, lastT = 0, lastM = -9, masks = [];
  const inMask = (px, py) => masks.some(([x, y, w, h]) => px > x - 20 && px < x + w + 20 && py > y - 20 && py < y + h + 20);

  const draw = (l, sx, sy, alpha) => {
    const c = Math.cos(l.flip);
    const back = c < 0;
    const L = l.len, Wd = L * l.wid;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(l.rot);
    ctx.scale(Math.max(0.06, Math.abs(c)), 1);
    ctx.globalAlpha = alpha * (0.55 + 0.45 * Math.abs(c));
    ctx.beginPath();
    ctx.moveTo(0, -L / 2);
    ctx.bezierCurveTo(Wd, -L * 0.2, Wd * 0.8, L * 0.25, 0, L / 2);
    ctx.bezierCurveTo(-Wd * 0.8, L * 0.25, -Wd, -L * 0.2, 0, -L / 2);
    ctx.fillStyle = back ? l.c[1] : l.c[0];
    ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, -L / 2 + 2); ctx.lineTo(0, L / 2 - 2);
    ctx.strokeStyle = back ? l.c[0] : l.c[1]; ctx.globalAlpha *= 0.55; ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  };

  return {
    maxDpr: 1.5,
    resize(w, h, dpr) {
      W = w; H = h; DPR = dpr;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      masks = boxes(canvas, mask);
    },
    frame(t, inp) {
      const dt = lastT ? Math.min(0.05, t - lastT) : 0.016;
      lastT = t;
      if (t - lastM > 1.5) { masks = boxes(canvas, mask); lastM = t; }
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const px = inp.x * W, py = inp.y * H, R = 170;
      for (const l of leaves) {
        const near = 1.2 - l.z * 0.7;
        // falling with a sway; leaves fall slower when they lie flat (wide to the air)
        const flat = Math.abs(Math.cos(l.flip));
        const fall = (14 + 22 * (1 - flat)) * near;
        let fx = Math.sin(t * 0.6 + l.ph) * 14 * near - 6;
        if (inp.on > 0.05) {
          const dx = l.x * W - px, dy = l.y * H - py, d = Math.hypot(dx, dy);
          if (d < R && d > 0.1) {
            const k = (1 - d / R) * inp.on * near;
            l.vx += ((dx / d) * 260 + inp.vx * 0.35) * k * dt;
            l.vy += ((dy / d) * 200 + inp.vy * 0.35) * k * dt;
            l.spin += (Math.random() - 0.5) * k * dt * 6;
          }
        }
        l.vx *= Math.exp(-dt * 1.4); l.vy *= Math.exp(-dt * 1.4);
        l.spin *= Math.exp(-dt * 0.4);
        l.x += ((fx + l.vx) * dt) / W;
        l.y += ((fall + l.vy) * dt) / H;
        l.rot += (l.spin + Math.sin(t * 0.8 + l.ph) * 0.25) * dt;
        l.flip += l.fs * dt * (0.6 + Math.min(1, Math.hypot(l.vx, l.vy) / 120));
        if (l.y > 1.08) Object.assign(l, make(-0.08), { z: l.z, len: l.len });
        if (l.x < -0.08) l.x = 1.08; else if (l.x > 1.08) l.x = -0.08;
        const sx = l.x * W + inp.lx * (1 - l.z) * 26;
        const sy = l.y * H + inp.ly * (1 - l.z) * 18;
        let a = 0.95 - l.z * 0.5;
        if (inMask(sx, sy)) a *= 0.3;
        draw(l, sx, sy, a);
      }
    },
    // a tap throws a handful of leaves up from the point
    tap(x, y) {
      const n = mobile ? 6 : 10;
      for (let i = 0; i < n; i++) {
        const l = leaves[Math.floor(Math.random() * leaves.length)];
        l.x = x + rand(-0.01, 0.01); l.y = y + rand(-0.01, 0.01);
        l.vx = rand(-160, 160); l.vy = rand(-320, -180); l.spin = rand(-4, 4);
      }
    },
    destroy() { ctx.clearRect(0, 0, canvas.width, canvas.height); },
  };
}
