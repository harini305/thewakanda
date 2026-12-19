// "The paddy grows in": the next photo rises behind a front of rice blades that sway in the wind.
// Plain WebGL1, one fragment shader, two textures. No library.

const VS = `attribute vec2 p; varying vec2 v; void main(){ v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;

const FS = `
precision highp float;
varying vec2 v;
uniform sampler2D uA, uB;
uniform vec4 uCa, uCb;      // cover transform per texture: scale.xy, offset.xy
uniform float uZa, uZb;     // slow zoom per texture
uniform float uP, uT;       // progress 0..1, time (s)
uniform float uSeason;      // 0 growing, 1 planting, 2 harvest
uniform float uWind, uTilt, uDens;
uniform vec2 uRes;

float h1(float n){ return fract(sin(n * 127.1) * 43758.5453); }
vec2 cover(vec2 uv, vec4 c, float z){ uv = (uv - .5) / z + .5; return uv * c.xy + c.zw; }

// height of the blade field above the front's base, at x (0..1 screen), for one layer
float blades(float x, float y, float dens, float seed, float amp){
  float aspect = uRes.x / uRes.y;
  float sx = x * dens * aspect;
  float best = 0.;
  for (int k = -1; k <= 1; k++){
    float i = floor(sx) + float(k);
    float r = h1(i + seed);
    float r2 = h1(i * 1.7 + seed + 3.1);
    float tall = amp * (.45 + .55 * r);
    // lean with the wind, sway with time; the higher up the blade, the more it bends
    float rel = clamp(y / max(tall, 1e-3), 0., 1.);
    float bend = (uWind * .55 + .18 * sin(uT * 1.6 + r * 6.283)) * rel * rel * tall * dens * aspect * 1.4;
    float cx = i + .5 + (r2 - .5) * .5 + bend;
    float w = (.42 + .2 * r2) * (1. - rel);          // taper to a point
    float inside = step(abs(sx - cx), w) * step(y, tall) * step(0., y);
    best = max(best, inside);
  }
  return best;
}

void main(){
  vec2 uv = v;
  vec4 a = texture2D(uA, cover(uv, uCa, uZa));
  vec4 b = texture2D(uB, cover(uv, uCb, uZb));
  float e = uP < .5 ? 4. * uP * uP * uP : 1. - pow(-2. * uP + 2., 3.) / 2.;
  float grow = 1. - smoothstep(.72, 1., uP);
  float amp = (uSeason > .5 && uSeason < 1.5 ? .09 : uSeason > 1.5 ? .2 : .16) * grow;
  float base = mix(-.42, 1.32, e) + (uv.x - .5) * uTilt;
  float y = uv.y - base;
  float m = step(y, 0.);
  if (y > 0.) {
    m = max(blades(uv.x, y, uDens, 11.3, amp), blades(uv.x + .013, y, uDens * 1.63, 47.9, amp * .72));
  }
  vec3 col = mix(a.rgb, b.rgb, m);
  // tint the tips near the front, by season
  float tip = m * smoothstep(-.02, amp * .9 + .001, y) * grow;
  vec3 tipCol = uSeason < .5 ? vec3(.56, .72, .27) : uSeason < 1.5 ? vec3(.86, .93, .93) : vec3(.89, .68, .25);
  col = mix(col, tipCol, tip * .38);
  // planting season: a thin water line glints along the base of the front
  if (uSeason > .5 && uSeason < 1.5) col += vec3(.22, .26, .26) * grow * (1. - smoothstep(0., .012, abs(y))) ;
  // a soft shade on the old photo just above the blades, for depth
  float shade = (1. - m) * (1. - smoothstep(0., amp + .06, y)) * step(0., y) * grow;
  col *= 1. - .18 * shade;
  gl_FragColor = vec4(col, 1.);
}`;

export function createPaddy(canvas) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false, preserveDrawingBuffer: false });
  if (!gl) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(pr);
  gl.useProgram(pr);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = {};
  ['uA', 'uB', 'uCa', 'uCb', 'uZa', 'uZb', 'uP', 'uT', 'uSeason', 'uWind', 'uTilt', 'uDens', 'uRes'].forEach((n) => { U[n] = gl.getUniformLocation(pr, n); });
  gl.uniform1i(U.uA, 0);
  gl.uniform1i(U.uB, 1);
  // Bitmaps arrive already flipped (createImageBitmap imageOrientation 'flipY'); WebGL ignores FLIP_Y for ImageBitmap.
  const tex = [gl.createTexture(), gl.createTexture()];
  const size = [[1, 1], [1, 1]];
  const pos = [[.5, .5], [.5, .5]];
  tex.forEach((t) => {
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  });
  // object-fit: cover with object-position, in texture space (texture is flipped: v up)
  const coverOf = (i) => {
    const cw = canvas.width, ch = canvas.height;
    const [iw, ih] = size[i];
    const s = Math.max(cw / iw, ch / ih);
    const sx = cw / (iw * s), sy = ch / (ih * s);
    const [px, py] = pos[i];
    return [sx, sy, (1 - sx) * px, (1 - sy) * (1 - py)];
  };
  return {
    gl,
    set(i, bitmap, p) {
      gl.activeTexture(i ? gl.TEXTURE1 : gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex[i]);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, bitmap);
      size[i] = [bitmap.width, bitmap.height];
      pos[i] = p;
    },
    swap() { // B becomes A
      tex.reverse(); size.reverse(); pos.reverse();
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[0]);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[1]);
    },
    resize() {
      const d = Math.min(devicePixelRatio || 1, 1.5);
      const w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    },
    draw(s) {
      gl.uniform4fv(U.uCa, coverOf(0));
      gl.uniform4fv(U.uCb, coverOf(1));
      gl.uniform1f(U.uZa, s.za); gl.uniform1f(U.uZb, s.zb);
      gl.uniform1f(U.uP, s.p); gl.uniform1f(U.uT, s.t);
      gl.uniform1f(U.uSeason, s.season); gl.uniform1f(U.uWind, s.wind);
      gl.uniform1f(U.uTilt, s.tilt); gl.uniform1f(U.uDens, s.dens);
      gl.uniform2f(U.uRes, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    dispose() { tex.forEach((t) => gl.deleteTexture(t)); gl.deleteBuffer(buf); gl.deleteProgram(pr); },
  };
}

// Four changes that follow the seasons in the resort's own copy, each with its own wind and front.
export const CHANGES = [
  { season: 0, wind: -.6, tilt: .1, dens: 34 },   // growing: tall green blades leaning left
  { season: 1, wind: 0, tilt: 0, dens: 20 },      // planting: short sparse shoots, water line, straight
  { season: 2, wind: .7, tilt: -.12, dens: 44 },   // harvest: dense gold tips leaning right
  { season: 0, wind: -.3, tilt: .26, dens: 30 },  // growing again: the right side rises first
];
