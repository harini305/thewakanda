import { getGL, program, loseContext, boxes } from './gl';

// Dine & unwind: "Fireflies over the paddies". Warm points of light drift and blink at three depths over the
// dark bamboo section, near ones larger and brighter. The view leans with the pointer (near ones move more),
// fireflies drift away from the pointer, and a tap lifts the nearest ones into a bright rising swarm.
const VS = `
attribute vec4 a;
uniform vec2 res;
varying float al;
void main(){
  vec2 c = a.xy / res * 2.0 - 1.0;
  gl_Position = vec4(c.x, -c.y, 0.0, 1.0);
  gl_PointSize = a.z;
  al = a.w;
}`;
const FS = `
precision mediump float;
varying float al;
void main(){
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float core = smoothstep(0.26, 0.0, r);
  float halo = exp(-r * r * 3.2) * 0.75;
  float a = (core + halo) * al;
  if (a < 0.004) discard;
  vec3 c = mix(vec3(0.89, 0.80, 0.36), vec3(1.0, 0.98, 0.82), core);
  gl_FragColor = vec4(c * a, a);
}`;

const rand = (a, b) => a + Math.random() * (b - a);

export function create(canvas, { mobile, mask }) {
  const gl = getGL(canvas);
  if (!gl) throw new Error('no webgl');
  const prog = program(gl, VS, FS);
  const N = mobile ? 90 : 190;
  const flies = Array.from({ length: N }, () => ({
    x: Math.random(), y: rand(0.08, 1), z: Math.pow(Math.random(), 0.8),
    vx: 0, vy: 0, ph: rand(0, 6.3), sp: rand(0.5, 1.4), wan: rand(0, 6.3), glow: 0,
  })).sort((a, b) => b.z - a.z);
  const data = new Float32Array(N * 4);
  const buf = gl.createBuffer();
  let W = 1, H = 1, DPR = 1, lastT = 0, lastM = -9, masks = [];

  const inMask = (px, py) => masks.some(([x, y, w, h]) => px > x - 16 && px < x + w + 16 && py > y - 16 && py < y + h + 16);

  return {
    maxDpr: 1.5,
    resize(w, h, dpr) {
      W = w; H = h; DPR = dpr;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      masks = boxes(canvas, mask);
    },
    frame(t, inp) {
      const dt = lastT ? Math.min(0.05, t - lastT) : 0.016;
      lastT = t;
      if (t - lastM > 1.5) { masks = boxes(canvas, mask); lastM = t; }
      const px = inp.x * W, py = inp.y * H, R = Math.min(W, H) * 0.2;
      for (let i = 0; i < N; i++) {
        const f = flies[i];
        // wander: a slowly turning heading, slower for far flies
        f.wan += (Math.sin(t * 0.3 + f.ph) * 0.9) * dt;
        const s = 0.012 * (1.2 - f.z * 0.6);
        f.vx += (Math.cos(f.wan) * s - f.vx) * dt * 1.5;
        f.vy += (Math.sin(f.wan) * s * 0.7 - 0.002 - f.vy) * dt * 1.5;
        // the pointer gently parts them (stronger for near flies)
        if (inp.on > 0.05) {
          const sx = f.x * W, sy = f.y * H, dx = sx - px, dy = sy - py, d = Math.hypot(dx, dy);
          if (d < R && d > 0.1) {
            const k = (1 - d / R) * inp.on * (1.3 - f.z) * (0.08 + inp.speed * 0.12);
            f.vx += (dx / d) * k * dt * 6; f.vy += (dy / d) * k * dt * 6 * (W / H);
          }
        }
        f.x += f.vx * dt * 6; f.y += f.vy * dt * 6;
        if (f.x < -0.05) f.x = 1.05; else if (f.x > 1.05) f.x = -0.05;
        if (f.y < -0.06) { f.y = 1.04; f.x = Math.random(); f.vy = 0; } else if (f.y > 1.06) f.y = -0.04;
        f.glow *= Math.exp(-dt * 0.9);
        // project with depth: lean shifts near flies more
        const sx = (f.x + inp.lx * (1 - f.z) * 0.035) * W;
        const sy = (f.y + inp.ly * (1 - f.z) * 0.03) * H;
        const blink = 0.25 + 0.75 * Math.pow(Math.max(0, Math.sin(t * f.sp + f.ph)), 2.5);
        let al = blink * (1 - f.z * 0.6) * 0.9 + f.glow;
        if (inMask(sx, sy)) al *= 0.3;
        data[i * 4] = sx * DPR; data[i * 4 + 1] = sy * DPR;
        data[i * 4 + 2] = (mobile ? 0.8 : 1) * (9 + (1 - f.z) * 28 + f.glow * 14) * DPR;
        data[i * 4 + 3] = Math.min(1, al);
      }
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      gl.useProgram(prog.p);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
      const loc = gl.getAttribLocation(prog.p, 'a');
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0);
      gl.uniform2f(prog.u.res, W * DPR, H * DPR);
      gl.drawArrays(gl.POINTS, 0, N);
    },
    // a tap lifts the nearest fireflies: they brighten and rise in a loose swarm
    tap(x, y) {
      const near = flies.map((f) => [Math.hypot((f.x - x) * W, (f.y - y) * H), f]).sort((a, b) => a[0] - b[0]).slice(0, mobile ? 14 : 26);
      near.forEach(([, f], i) => {
        f.x = x + rand(-0.03, 0.03); f.y = y + rand(-0.03, 0.03);
        f.vx = rand(-0.02, 0.02); f.vy = -rand(0.02, 0.05); f.wan = -Math.PI / 2 + rand(-0.8, 0.8);
        f.glow = 0.9 + (i % 3) * 0.1;
      });
    },
    destroy() { gl.deleteBuffer(buf); gl.deleteProgram(prog.p); loseContext(gl); },
  };
}
