'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { rooms } from '../lib/content';
import { onTouch } from '../lib/touch';
import { enquire } from './Chrome';

// "Turn the octagon": a top-down plan of the octagonal room. Drag it round, tap a side or use the arrow keys;
// the side that comes to the notch at the bottom opens its real photo.
const rad = (d) => (d * Math.PI) / 180;
const pt = (a, r) => [Math.cos(rad(a)) * r, Math.sin(rad(a)) * r];
const FACET = 'polygon(38% 100%, 62% 100%, 58% 86%, 42% 86%)';
const FULL = 'polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)';

export default function Stay() {
  const [ri, setRi] = useState(0);
  const [side, setSide] = useState(rooms[0].sides[0].at);
  // only rooms that have been opened load their photos (the first room on page load)
  const [seen, setSeen] = useState(() => new Set([0]));
  const room = rooms[ri];
  const svg = useRef(null), grp = useRef(null), labels = useRef([]);
  const st = useRef({ rot: 0, tw: null, drag: null });
  const photo = useRef(null);
  const dlg = useRef(null);
  const reduce = useRef(false);
  const R = room.id === 'royal' ? 84 : 76;

  const render = () => {
    const r = st.current.rot;
    grp.current?.setAttribute('transform', `rotate(${r})`);
    labels.current.forEach((g) => { if (g) g.setAttribute('transform', `rotate(${-r} ${g.dataset.x} ${g.dataset.y})`); });
  };
  const nearest = (k) => { const base = -45 * k; const r = st.current.rot; return base + 360 * Math.round((r - base) / 360); };
  const turnTo = (k, opts = {}) => {
    const s = st.current;
    s.tw?.kill();
    const target = opts.target ?? nearest(k);
    if (reduce.current) { s.rot = target; render(); }
    else s.tw = gsap.to(s, { rot: target, duration: opts.dur ?? .75, ease: opts.ease ?? 'back.out(1.5)', onUpdate: render });
    setSide(k);
  };

  useEffect(() => { reduce.current = matchMedia('(prefers-reduced-motion: reduce)').matches; render(); }, []);
  useEffect(() => { render(); }, [ri]);

  // the photo of the facing side opens from the facet at the bottom
  useEffect(() => {
    const el = photo.current?.querySelector('.layer.on');
    if (!el || reduce.current) return;
    const a = el.animate([{ clipPath: FACET, opacity: 1 }, { clipPath: FULL, opacity: 1 }], { duration: 720, easing: 'cubic-bezier(.65,0,.25,1)' });
    return () => a.cancel();
  }, [side, ri]);

  const pickRoom = (i) => {
    if (i === ri) return;
    setRi(i);
    setSeen((v) => (v.has(i) ? v : new Set(v).add(i)));
    const first = rooms[i].sides[0].at;
    const s = st.current;
    turnTo(first, { target: nearest(first) - 360, dur: 1.1, ease: 'power3.inOut' });
    s.drag = null;
  };
  const features = room.sides.map((x) => x.at);
  const isFeature = (k) => features.includes(k);
  const snap = () => {
    const r = st.current.rot;
    let best = features[0], d = Infinity;
    features.forEach((k) => { const t = nearest(k); if (Math.abs(t - r) < d) { d = Math.abs(t - r); best = k; } });
    turnTo(best);
  };

  const angleAt = (e) => {
    const b = svg.current.getBoundingClientRect();
    return (Math.atan2(e.clientY - (b.top + b.height / 2), e.clientX - (b.left + b.width / 2)) * 180) / Math.PI;
  };
  const down = (e) => {
    const s = st.current; s.tw?.kill();
    s.drag = { a: angleAt(e), r: s.rot, moved: 0, side: e.target.closest('[data-side]')?.dataset.side };
    svg.current.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    const s = st.current; if (!s.drag) return;
    let d = angleAt(e) - s.drag.a; if (d > 180) d -= 360; if (d < -180) d += 360;
    s.drag.moved = Math.max(s.drag.moved, Math.abs(d));
    s.rot = s.drag.r + d; render();
  };
  const up = () => {
    const s = st.current; const d = s.drag; s.drag = null; if (!d) return;
    if (d.moved < 4 && d.side != null) {
      const k = Number(d.side);
      if (isFeature(k)) return turnTo(k);
      // a plain wall: turn to the nearest feature in that direction
      const dist = (a) => Math.min(Math.abs(a - k), 8 - Math.abs(a - k));
      return turnTo([...features].sort((a, b) => dist(a) - dist(b))[0]);
    }
    snap();
  };
  const key = (e) => {
    const i = features.indexOf(side);
    let n = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = features[(i + 1) % features.length];
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = features[(i - 1 + features.length) % features.length];
    if (e.key === 'Home') n = features[0];
    if (e.key === 'End') n = features[features.length - 1];
    if (n != null) { e.preventDefault(); turnTo(n); }
  };

  const active = room.sides.find((x) => x.at === side) || room.sides[0];
  const verts = Array.from({ length: 8 }, (_, j) => pt(90 + 45 * j - 22.5, R));
  const poolSide = room.sides.find((x) => /pool/i.test(x.label));

  return (
    <section id="stay" className="sec stay" aria-labelledby="stay-t">
      <div className="in">
        <div className="stay-left">
          <h2 id="stay-t" className="rv">Rooms with eight sides</h2>
          <div className="room-tabs rv" role="tablist" aria-label="Rooms">
            {rooms.map((r, i) => (
              <button key={r.id} type="button" role="tab" className="chip" aria-selected={i === ri} aria-controls={`room-${r.id}`} onClick={() => pickRoom(i)} {...onTouch(() => pickRoom(i))}>{r.name.replace('One Bedroom ', '')}</button>
            ))}
          </div>
          <div className="plan-wrap">
            <svg ref={svg} className="plan" viewBox="-106 -104 212 222" role="slider" tabIndex={0}
              aria-label={`${room.name} plan. Turn it to face a side of the room`} aria-valuemin={0} aria-valuemax={features.length - 1}
              aria-valuenow={features.indexOf(side)} aria-valuetext={active.label}
              onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key}>
              <g ref={grp}>
                {poolSide && (() => {
                  const [x, y] = pt(90 + 45 * poolSide.at, R + 6);
                  return <rect x={x - 26} y={y - 12} width="52" height="24" rx="10" fill="#A9CFCB" transform={`rotate(${45 * poolSide.at} ${x} ${y})`} />;
                })()}
                <polygon points={verts.map((v) => v.join(',')).join(' ')} fill="#F5F3EC" />
                {[.36, .68].map((f) => <polygon key={f} points={verts.map(([x, y]) => `${x * f},${y * f}`).join(' ')} fill="none" stroke="#C9C4B0" strokeWidth="1" />)}
                {Array.from({ length: 16 }, (_, j) => { const [x, y] = pt(90 + 22.5 * j - 22.5, R * .93); return <line key={j} x1="0" y1="0" x2={x} y2={y} stroke="#C9C4B0" strokeWidth={j % 2 ? .7 : 1.2} />; })}
                <circle r="5" fill="#6E7B34" />
                {Array.from({ length: 8 }, (_, k) => {
                  const a = verts[k], b = verts[(k + 1) % 8];
                  const f = isFeature(k);
                  return (
                    <g key={k} className="side" data-side={k}>
                      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="transparent" strokeWidth="26" />
                      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={k === side ? '#E3A63E' : f ? '#6E7B34' : '#B9B4A0'} strokeWidth={f ? 7 : 4} strokeLinecap="round" style={{ transition: 'stroke .3s' }} />
                    </g>
                  );
                })}
                {room.sides.map((x, j) => {
                  const [lx, ly] = pt(90 + 45 * x.at, R * .55);
                  return (
                    <g key={room.id + x.at} ref={(g) => { labels.current[j] = g; }} data-x={lx} data-y={ly} data-side={x.at} className="side">
                      <rect x={lx - 5} y={ly - 5} width="10" height="10" transform={`rotate(45 ${lx} ${ly})`} fill={x.at === side ? '#E3A63E' : '#3E431C'} />
                      <text x={lx} y={ly + 18} textAnchor="middle" fontSize="9.5" fontFamily="Barlow, Arial, sans-serif" fontWeight="600" fill="#3E431C">{x.label}</text>
                    </g>
                  );
                })}
              </g>
              <path d={`M0 ${R + 14} l9 14 h-18 z`} fill="#E3A63E" />
            </svg>
            <p className="plan-hint" aria-hidden="true">Drag the room round, or tap a side</p>
          </div>
        </div>
        <div className="stay-right">
          <div className="stay-photo" ref={photo}>
            {rooms.flatMap((r, i) => r.sides.map((x) => (
              <div key={r.id + x.at} className={`layer${i === ri && x.at === side ? ' on' : ''}`} style={{ position: 'absolute', inset: 0 }}>
                <div className="ph cut">{seen.has(i) && <img src={`/img/${x.src}.webp`} alt={i === ri && x.at === side ? x.alt : ''} loading="lazy" decoding="async" />}</div>
              </div>
            )))}
            <span className="label">{active.label}</span>
          </div>
          <div className="room-panels">
            {rooms.map((r, i) => (
              <div key={r.id} id={`room-${r.id}`} role="tabpanel" className={`room-panel${i === ri ? ' on' : ''}`} aria-hidden={i !== ri}>
                <div className="room-head"><h3>{r.name}</h3>{r.size && <span>{r.size}</span>}</div>
                <p>{r.text}</p>
                <ul className="keys">{r.key.map((k) => <li key={k}>{k}</li>)}</ul>
                <div className="room-actions">
                  <a className="btn" href="#visit" tabIndex={i === ri ? 0 : -1} onClick={() => enquire(r.name)}>Reserve this room</a>
                  <button type="button" className="link" tabIndex={i === ri ? 0 : -1} onClick={() => dlg.current?.showModal()}>All inclusions</button>
                  <span className="rate">Ask for today’s rate</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <dialog ref={dlg} className="sheet-d" aria-labelledby="incl-t" onClick={(e) => { if (e.target === dlg.current) dlg.current.close(); }}>
        <div className="dh"><h3 id="incl-t">{room.name}: included</h3><button type="button" className="link x" onClick={() => dlg.current.close()}>Close</button></div>
        <ul>{room.incl.map((x) => <li key={x}>{x}</li>)}</ul>
      </dialog>
    </section>
  );
}
