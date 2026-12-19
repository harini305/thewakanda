'use client';
import { useEffect, useRef, useState } from 'react';
import { heroSlides } from '../lib/content';
import { createPaddy, CHANGES } from '../lib/paddy';
import { enquire } from './Chrome';

const HOLD = 6500, DUR = 2200;
const pct = (s) => s.split(' ').map((v) => parseFloat(v) / 100);

export default function Hero() {
  const root = useRef(null);
  const canvas = useRef(null);
  const fall = useRef(null);
  const [idx, setIdx] = useState(0);
  const api = useRef({});

  useEffect(() => {
    const el = root.current, cv = canvas.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let gl = null;
    try { if (!reduce) gl = createPaddy(cv); } catch { gl = null; }
    const st = { cur: 0, busy: false, visible: true, timer: 0, raf: 0, t0: performance.now(), startA: performance.now(), startB: 0, p: 0, change: CHANGES[0], k: 0, dead: false };
    const bitmaps = [];
    const width = () => ((cv.clientWidth || innerWidth) * Math.min(devicePixelRatio || 1, 1.5) > 1300 ? '' : '-1280');
    const load = (i) => bitmaps[i] || (bitmaps[i] = i === 0
      // the first photo is already in the page: make the texture from that <img> instead of fetching it again
      ? (async () => { const im = el.querySelector('.hero-first'); await im.decode(); return createImageBitmap(im, { imageOrientation: 'flipY' }); })()
      : fetch(`${heroSlides[i].src}${width()}.webp`).then((r) => r.blob()).then((b) => createImageBitmap(b, { imageOrientation: 'flipY' })));

    const zoom = (start, now) => 1 + .03 * Math.min(1, Math.max(0, (now - start) / 9000));
    const frame = (now) => {
      st.raf = 0;
      if (st.dead || !gl) return;
      gl.resize();
      gl.draw({ za: zoom(st.startA, now), zb: zoom(st.startB, now), p: st.p, t: (now - st.t0) / 1000, season: st.change.season, wind: st.change.wind, tilt: st.change.tilt, dens: st.change.dens });
      if (st.visible || st.busy) st.raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!st.raf && gl) st.raf = requestAnimationFrame(frame); };
    const schedule = () => { clearTimeout(st.timer); if (!reduce && st.visible && !document.hidden) st.timer = setTimeout(() => go(), HOLD); };

    const go = async (tap) => {
      if (st.busy) return;
      st.busy = true; clearTimeout(st.timer);
      const n = (st.cur + 1) % heroSlides.length;
      if (gl) {
        const bm = await load(n);
        if (st.dead) return;
        gl.set(1, bm, pct(heroSlides[n].pos));
        const base = CHANGES[st.k++ % CHANGES.length];
        st.change = tap ? { ...base, wind: tap.x < .5 ? .6 : -.6, tilt: tap.x < .5 ? -.24 : .24 } : base;
        st.startB = performance.now();
        const t0 = performance.now();
        await new Promise((done) => {
          const step = (now) => {
            if (st.dead) return done();
            st.p = Math.min(1, (now - t0) / DUR);
            if (st.p < 1) requestAnimationFrame(step); else done();
          };
          requestAnimationFrame(step);
          kick();
        });
        if (st.dead) return;
        gl.swap(); st.startA = st.startB; st.p = 0;
      } else {
        // No WebGL or reduced motion: the next photo rises behind a still blade edge, or simply fades.
        const f = fall.current;
        f.src = `${heroSlides[n].src}${width()}.webp`; f.alt = heroSlides[n].alt; f.style.objectPosition = heroSlides[n].pos;
        await f.decode().catch(() => {});
        await f.animate(reduce ? [{ opacity: 0 }, { opacity: 1 }] : [{ clipPath: blades(0) }, { clipPath: blades(1) }], { duration: reduce ? 600 : 1800, easing: 'ease-in-out', fill: 'forwards' }).finished;
        const img = el.querySelector('.hero-first');
        img.srcset = ''; img.src = f.src; img.alt = f.alt; img.style.objectPosition = f.style.objectPosition;
        f.getAnimations().forEach((a) => a.cancel());
      }
      st.cur = n; setIdx(n); st.busy = false;
      schedule();
    };
    api.current.go = go;

    const io = new IntersectionObserver(([e]) => { st.visible = e.intersectionRatio >= .6; if (st.visible) { kick(); schedule(); } else clearTimeout(st.timer); }, { threshold: [0, .6] });
    io.observe(el);
    const vis = () => { if (document.hidden) clearTimeout(st.timer); else { kick(); schedule(); } };
    document.addEventListener('visibilitychange', vis);
    const rs = () => kick();
    addEventListener('resize', rs);

    if (gl) {
      // only the first photo now (the same file the <img> already fetched, so it comes from the cache);
      // the other slides are fetched once the page has finished loading
      const warm = () => { if (!st.dead) heroSlides.forEach((_, i) => i > 0 && load(i)); };
      load(0).then((a) => {
        if (st.dead) return;
        gl.set(0, a, pct(heroSlides[0].pos));
        gl.resize(); kick();
        requestAnimationFrame(() => cv.classList.add('on'));
        if (document.readyState === 'complete') setTimeout(warm, 1200);
        else addEventListener('load', () => setTimeout(warm, 1200), { once: true });
        schedule();
      }).catch(() => { gl = null; schedule(); });
    } else schedule();

    return () => {
      st.dead = true; clearTimeout(st.timer); cancelAnimationFrame(st.raf); io.disconnect();
      document.removeEventListener('visibilitychange', vis); removeEventListener('resize', rs);
      gl?.dispose();
    };
  }, []);

  const tap = (e) => {
    if (e.target.closest('a,button')) return;
    const r = root.current.getBoundingClientRect();
    api.current.go?.({ x: (e.clientX - r.left) / r.width });
  };
  const s0 = heroSlides[0];

  return (
    <section id="home" className="hero" ref={root} onClick={tap} aria-label="thewakanda Ubud">
      <div className="hero-media">
        <img className="hero-first" src={`${s0.src}.webp`} srcSet={`${s0.src}-1280.webp 1280w, ${s0.src}.webp 1920w`} sizes="100vw" alt={s0.alt} style={{ objectPosition: s0.pos }} fetchPriority="high" />
        <img ref={fall} className="hero-fall" alt="" style={{ clipPath: 'inset(100% 0 0 0)' }} />
        <canvas ref={canvas} aria-hidden="true" />
        <div className="gate-frame" aria-hidden="true" />
      </div>
      <div className="hero-shade" />
      <div className="hero-copy">
        <h1>A haven inside</h1>
        <p>Private pool villas and suites among the rice fields of Sumampan, a short ride from Ubud.</p>
        <div className="hero-cta">
          <a className="btn" href="#visit" onClick={() => enquire('A room at thewakanda Ubud')}>Reserve your stay</a>
          <a className="link" href="#stay">See the rooms</a>
        </div>
      </div>
      <p className="hero-tip" data-slide={idx}><i />Tap the photo to let the paddy grow</p>
    </section>
  );
}

// A row of blade tips for the no-WebGL fallback: p = 0 hidden below, 1 fully shown.
function blades(p) {
  const base = 120 - 150 * p;
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const x = i * 2.5;
    const tip = i % 2 ? 0 : 6 + ((i * 37) % 5) * 2;
    pts.push(`${x}% ${Math.max(-10, base - tip)}%`);
  }
  return `polygon(0% 110%, ${pts.join(', ')}, 100% 110%)`;
}
