'use client';
import { useEffect, useRef, useState } from 'react';
import { venues, menuPages } from '../lib/content';
import { onTouch } from '../lib/touch';
import LiveBackground from './LiveBackground';
import { enquire } from './Chrome';

// Menu book (Book Flip): eight pages, two per spread. Leaf j carries page 2j+1 on its front and 2j+2 on its back.
function Page({ p, side, n }) {
  return (
    <div className={`page ${side}`}>
      <p className="pg-title">{p.title}</p>
      <p className="pg-note">{p.note}</p>
      <ul className="pg-items">
        {p.items.map(([name, desc, price]) => (
          <li key={name}><b>{name}</b><em>{price}</em><span>{desc}</span></li>
        ))}
      </ul>
      <div className="pg-foot">
        <span>{n + 1}</span>
        <a className="link" href="#visit" tabIndex={-1} onClick={() => enquire(`${p.title} (${p.note})`)}>Reserve</a>
      </div>
    </div>
  );
}

export default function Dine() {
  const [vi, setVi] = useState(0);
  const [spread, setSpread] = useState(0);
  const [mobile, setMobile] = useState(false);
  const [mp, setMp] = useState(0); // phone: one page at a time
  const [moving, setMoving] = useState(-1);
  const sw = useRef(null);
  const spreads = menuPages.length / 2;

  useEffect(() => {
    const m = matchMedia('(max-width: 899px)');
    const f = () => setMobile(m.matches);
    f(); m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);

  const goSpread = (s) => {
    s = Math.max(0, Math.min(spreads - 1, s));
    if (s === spread) return;
    const leaf = s > spread ? spread : spread - 1;
    setMoving(leaf); setTimeout(() => setMoving(-1), 900);
    setSpread(s);
  };
  const goPage = (p) => setMp(Math.max(0, Math.min(menuPages.length - 1, p)));
  const pick = (i) => {
    setVi(i);
    if (mobile) goPage(venues[i].page); else goSpread(venues[i].page / 2);
  };
  const next = () => (mobile ? goPage(mp + 1) : goSpread(spread + 1));
  const prev = () => (mobile ? goPage(mp - 1) : goSpread(spread - 1));
  const key = (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); next(); } if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); } };
  const touchStart = (e) => { sw.current = e.touches[0].clientX; };
  const touchEnd = (e) => { if (sw.current == null) return; const d = e.changedTouches[0].clientX - sw.current; if (Math.abs(d) > 40) (d < 0 ? next() : prev()); sw.current = null; };
  const edge = (e) => { const r = e.currentTarget.getBoundingClientRect(); if (e.target.closest('a')) return; ((e.clientX - r.left) / r.width > .5 ? next : prev)(); };

  const atStart = mobile ? mp === 0 : spread === 0;
  const atEnd = mobile ? mp === menuPages.length - 1 : spread === spreads - 1;
  const label = mobile ? `Page ${mp + 1} of ${menuPages.length}` : `Pages ${spread * 2 + 1}–${spread * 2 + 2} of ${menuPages.length}`;

  return (
    <section id="dine" className="sec has-live dine dark" aria-labelledby="dine-t">
      <LiveBackground kind="fireflies" mask=".dine-left h2, .venue-info, .book-nav" />
      <div className="dome" aria-hidden="true" />
      <div className="in">
        <div className="dine-left">
          <h2 id="dine-t" className="rv">Dine, sip and unwind</h2>
          <div className="venue-tabs rv" role="tablist" aria-label="Places">
            {venues.map((v, i) => (
              <button key={v.id} type="button" role="tab" className="chip" aria-selected={i === vi} onClick={() => pick(i)} {...onTouch(() => pick(i))}>{v.tab}</button>
            ))}
          </div>
          <div className="venue-photo">
            {venues.map((v, i) => (
              <div key={v.id} className={`layer${i === vi ? ' on' : ''}`}>
                <div className="ph cut" style={{ position: 'absolute', inset: 0 }}><img src={v.src} alt={i === vi ? v.alt : ''} loading="lazy" decoding="async" /></div>
              </div>
            ))}
          </div>
          <div className="venue-info" role="tabpanel">
            {venues.map((v, i) => (
              <div key={v.id} className={i === vi ? 'on' : ''} aria-hidden={i !== vi}>
                <p>{v.text}</p>
                <div className="venue-facts">{v.facts.map(([k, val]) => <div key={k}><b>{k}</b><span>{val}</span></div>)}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="book-col">
          <div className="book" role="region" aria-roledescription="menu book" aria-label={`Menu, ${label}`} tabIndex={0} onKeyDown={key} onTouchStart={touchStart} onTouchEnd={touchEnd} onClick={edge}>
            {mobile ? (
              <div className="book-in">
                {menuPages.map((p, i) => (
                  <div key={p.title} className={`leaf${i < mp ? ' turned' : ''}${moving === i ? ' moving' : ''}`} style={{ zIndex: i < mp ? i : menuPages.length - i }} aria-hidden={i !== mp}>
                    <Page p={p} side="r" n={i} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="book-in">
                <Page p={menuPages[0]} side="l" n={0} />
                <Page p={menuPages[menuPages.length - 1]} side="r" n={menuPages.length - 1} />
                {Array.from({ length: spreads - 1 }, (_, j) => (
                  <div key={j} className={`leaf${j < spread ? ' turned' : ''}${moving === j ? ' moving' : ''}`} style={{ zIndex: j < spread ? 10 + j : 20 - j }}>
                    <Page p={menuPages[2 * j + 1]} side="r front" n={2 * j + 1} />
                    <Page p={menuPages[2 * j + 2]} side="l back" n={2 * j + 2} />
                    <div className="shade" />
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="book-nav">
            <button type="button" className="link" onClick={prev} disabled={atStart}>Previous page</button>
            <span className="book-fine">{label} · prices in thousand rupiah, plus 21% tax and service</span>
            <button type="button" className="link" onClick={next} disabled={atEnd}>Next page</button>
          </div>
        </div>
      </div>
    </section>
  );
}
