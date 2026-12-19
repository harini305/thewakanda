import { getGL, program, buffer, loseContext, impulses, boxes } from './gl';

// Haven: "Flooded terraces". Looking down a hillside of rice terraces in perspective: curved dykes step away
// to the top of the section, the flooded paddies between them hold a pale sky reflection. The terraces sway
// with the lean, the water lifts round the pointer, a tap sends a ripple across the steps. Faded behind the copy.
const VS = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }';
const FS = `
precision mediump float;
uniform vec2 res; uniform float dpr; uniform float t; uniform vec2 ptr; uniform float pon; uniform float spd;
uniform vec2 lean; uniform vec4 imp[5]; uniform vec4 box[3];
float WX;
float field(vec2 p){
  vec2 uv = p / res;
  float hz = -0.34 + lean.y * 0.04;
  float z = 1.0 / (uv.y - hz);
  float x = (uv.x - 0.5 - lean.x * 0.05 / z) * z * (res.x / res.y);
  WX = x;
  float f = z * 4.3 + 0.6 * sin(x * 0.85 + z * 0.6) + 0.28 * sin(x * 2.2 - z * 1.4 + 1.7);
  f += 0.035 * sin(x * 6.0 + t * 1.2 + z * 2.0);
  vec2 q = (p - ptr * res) / res.y;
  f += pon * (0.55 + spd * 0.5) * exp(-dot(q, q) * 22.0);
  for (int i = 0; i < 5; i++) {
    vec4 m = imp[i];
    float age = t - m.z;
    if (age < 0.0 || age > 4.5) continue;
    float d = length((p - m.xy * res) / res.y);
    float front = age * 0.42;
    f += 0.5 * sin(d * 30.0 - age * 10.0) * exp(-age * 0.9) * exp(-abs(d - front) * 7.0);
  }
  return f;
}
float inBox(vec2 p, vec4 b){
  if (b.z <= 0.0) return 0.0;
  vec2 c = b.xy + b.zw * 0.5;
  vec2 d = abs(p - c) - b.zw * 0.5;
  return 1.0 - smoothstep(-12.0, 28.0, max(d.x, d.y));
}
void main(){
  vec2 p = vec2(gl_FragCoord.x, res.y * dpr - gl_FragCoord.y) / dpr;
  float f = field(p);
  float wx = WX;
  float g = length(vec2(field(p + vec2(1.0, 0.0)) - f, field(p + vec2(0.0, 1.0)) - f)) + 1e-4;
  float spacing = 1.0 / g;
  float uvy = p.y / res.y;
  float s = fract(f);
  float band = mod(floor(f), 2.0);
  // the dyke: a crisp line, with a soft shadow on the downhill side so each terrace reads as a step
  float w = abs(fract(f + 0.5) - 0.5) / g;
  float lw = mix(0.8, 2.2, uvy);
  float dyke = 1.0 - smoothstep(lw * 0.5, lw * 0.5 + 1.0, w);
  float shadow = (1.0 - smoothstep(0.0, 0.16, s)) * 0.5;
  float moire = smoothstep(3.0, 9.0, spacing);
  // flooded paddies hold a sky reflection that shimmers along the terrace; planted ones are young green
  float shimmer = 0.5 + 0.5 * sin(wx * 9.0 + floor(f) * 1.7 + t * 0.8);
  float glint = smoothstep(0.55, 0.95, s) * pow(shimmer, 6.0) * (1.0 - band);
  vec3 water = vec3(0.84, 0.90, 0.88);
  vec3 rice = vec3(0.76, 0.81, 0.52);
  vec3 fill = mix(water, rice, band);
  vec3 dykeC = vec3(0.36, 0.40, 0.16);
  float fog = mix(0.25, 1.0, smoothstep(0.0, 0.85, uvy));
  float mask = 1.0 - 0.8 * max(max(inBox(p, box[0]), inBox(p, box[1])), inBox(p, box[2]));
  float aFill = (0.30 + 0.06 * s) * moire;
  vec3 col = fill * aFill;
  float a = aFill;
  float aSh = shadow * moire;
  col = col * (1.0 - aSh) + dykeC * 0.8 * aSh; a = a + aSh * (1.0 - a);
  float aG = glint * 0.7 * moire;
  col = col * (1.0 - aG) + vec3(1.0) * aG; a = a + aG * (1.0 - a);
  float aL = dyke * 0.75 * moire;
  col = col * (1.0 - aL) + dykeC * aL; a = a + aL * (1.0 - a);
  float k = fog * mask;
  gl_FragColor = vec4(col * k, a * k);
}`;

export function create(canvas, { mobile, mask }) {
  const gl = getGL(canvas);
  if (!gl) throw new Error('no webgl');
  const prog = program(gl, VS, FS);
  const buf = buffer(gl, new Float32Array([-1, -1, 3, -1, -1, 3]));
  const imp = impulses(5);
  const boxData = new Float32Array(12);
  let W = 1, H = 1, DPR = 1, last = 0, now = 0, lastTap = -9;
  const measure = () => { boxData.fill(0); boxes(canvas, mask).slice(0, 3).forEach((b, i) => boxData.set(b, i * 4)); };

  // a slow ripple of its own now and then, so the water is never still
  const auto = () => { if (now - lastTap > 7) { imp.push(0.15 + Math.random() * 0.7, 0.35 + Math.random() * 0.55, now, 1); lastTap = now; } };

  return {
    maxDpr: mobile ? 1 : 1.25,
    resize(w, h, dpr) {
      W = w; H = h; DPR = dpr;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      measure();
    },
    frame(time, inp) {
      now = time;
      if (time - last > 1.5) { measure(); last = time; auto(); }
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog.p);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      const loc = gl.getAttribLocation(prog.p, 'p');
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const u = prog.u;
      gl.uniform2f(u.res, W, H); gl.uniform1f(u.dpr, DPR); gl.uniform1f(u.t, time);
      gl.uniform2f(u.ptr, inp.x, inp.y); gl.uniform1f(u.pon, inp.on); gl.uniform1f(u.spd, inp.speed);
      gl.uniform2f(u.lean, inp.lx, inp.ly);
      gl.uniform4fv(u.imp, imp.data); gl.uniform4fv(u.box, boxData);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    tap(x, y) { imp.push(x, y, now, 1); lastTap = now; },
    destroy() { gl.deleteBuffer(buf); gl.deleteProgram(prog.p); loseContext(gl); },
  };
}
