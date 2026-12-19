'use client';
import { useRef, useState } from 'react';
import { offers, wedding } from '../lib/content';
import { onTouch } from '../lib/touch';
import LiveBackground from './LiveBackground';
import { enquire } from './Chrome';

function Card({ o, onMore }) {
  const [on, setOn] = useState(false);
  const shown = o.benefits.slice(0, 5);
  const rest = o.benefits.length - shown.length;
  return (
    <article className={`flip${on ? ' on' : ''}`} onClick={(e) => { if (!e.target.closest('a,button') && matchMedia('(hover: none)').matches) setOn(!on); }}>
      <div className="flip-in">
        <div className="flip-face flip-front">
          <div className="ph"><img src={o.src} alt={o.alt} loading="lazy" decoding="async" draggable="false" /></div>
          <div className="cap"><h3>{o.name}</h3><p className="rule">{o.rule}</p></div>
        </div>
        <div className="flip-face flip-back">
          <h3>{o.name}</h3>
          <ul>{shown.map((b) => <li key={b}>{b}</li>)}</ul>
          {rest > 0 && <button type="button" className="more" onClick={() => onMore(o)}>And {rest} more</button>}
          <a className="btn" href="#visit" onClick={() => enquire(`${o.name} package`)}>Reserve this package</a>
        </div>
      </div>
      <button type="button" className="sr flip-key" aria-expanded={on} onClick={() => setOn(!on)}>Show details of {o.name}</button>
    </article>
  );
}

export default function Celebrate() {
  const [tab, setTab] = useState('packages');
  const [grp, setGrp] = useState(0);
  const [more, setMore] = useState(null);
  const rail = useRef(null), dlg = useRef(null), drag = useRef(null);
  const [atEnd, setAtEnd] = useState(false);

  const openMore = (o) => { setMore(o); requestAnimationFrame(() => dlg.current?.showModal()); };
  const down = (e) => {
    if (e.pointerType !== 'mouse') return;
    drag.current = { x: e.clientX, s: rail.current.scrollLeft, moved: false };
  };
  const move = (e) => {
    const d = drag.current; if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) { d.moved = true; rail.current.classList.add('drag'); rail.current.setPointerCapture(e.pointerId); }
    if (d.moved) rail.current.scrollLeft = d.s - dx;
  };
  const up = () => {
    const d = drag.current; drag.current = null;
    if (!d?.moved) return;
    const r = rail.current; r.classList.remove('drag');
    const w = r.firstElementChild.getBoundingClientRect().width + 18;
    r.scrollTo({ left: Math.round(r.scrollLeft / w) * w, behavior: 'smooth' });
  };
  const page = () => {
    const r = rail.current;
    r.scrollTo({ left: atEnd ? 0 : r.scrollWidth, behavior: 'smooth' });
  };
  const scrolled = () => { const r = rail.current; setAtEnd(r.scrollLeft + r.clientWidth >= r.scrollWidth - 4); };
  const pickTab = (t) => setTab(t);

  return (
    <section id="celebrate" className="sec has-live celebrate" aria-labelledby="cel-t">
      <LiveBackground kind="leaves" mask=".cel-head h2, .cel-head p, .rail-nav" />
      <div className="in">
        <div className="cel-head">
          <div>
            <h2 id="cel-t" className="rv">Celebrate in the paddies</h2>
            <p className="rv">{tab === 'packages' ? 'Seven ways to stay, from a sunrise on Mount Batur to a vintage VW tour.' : 'The Semara Ratih wedding, in the timeless beauty of the rice fields.'}</p>
          </div>
          <div className="cel-tabs rv" role="tablist" aria-label="Celebrate">
            <button type="button" role="tab" className="chip" aria-selected={tab === 'packages'} onClick={() => pickTab('packages')} {...onTouch(() => pickTab('packages'))}>Packages</button>
            <button type="button" role="tab" className="chip" aria-selected={tab === 'wedding'} onClick={() => pickTab('wedding')} {...onTouch(() => pickTab('wedding'))}>Semara Ratih wedding</button>
          </div>
        </div>
        <div className="cel-body">
          <div className={`cel-panel${tab === 'packages' ? ' on' : ''}`} role="tabpanel" aria-hidden={tab !== 'packages'}>
            <div className="rail" ref={rail} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onScroll={scrolled}>
              {offers.map((o) => <Card key={o.id} o={o} onMore={openMore} />)}
            </div>
            <div className="rail-nav">
              <span>Touch a card to turn it over. Drag for more.</span>
              <button type="button" className="link" onClick={page}>{atEnd ? 'Back to the first packages' : 'More packages'}</button>
            </div>
          </div>
          <div className={`cel-panel${tab === 'wedding' ? ' on' : ''}`} role="tabpanel" aria-hidden={tab !== 'wedding'}>
            <div className="wed">
              <div className="wed-photos">
                {wedding.photos.map((p) => <div key={p.src} className="ph cut zoom"><img src={p.src} alt={p.alt} loading="lazy" decoding="async" /></div>)}
              </div>
              <div className="wed-text">
                <p>{wedding.text}</p>
                <div className="wed-groups" role="group" aria-label="What the package includes">
                  {wedding.groups.map(([g], i) => (
                    <button key={g} type="button" className="chip" aria-pressed={i === grp} onClick={() => setGrp(i)} {...onTouch(() => setGrp(i))}>{g}</button>
                  ))}
                </div>
                <div className="wed-lists">
                  {wedding.groups.map(([g, items], i) => <ul key={g} className={i === grp ? 'on' : ''} aria-hidden={i !== grp}>{items.map((x) => <li key={x}>{x}</li>)}</ul>)}
                </div>
                <a className="btn" href="#visit" tabIndex={tab === 'wedding' ? 0 : -1} onClick={() => enquire('Semara Ratih wedding')}>Ask about a date</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <dialog ref={dlg} className="sheet-d" aria-labelledby="more-t" onClick={(e) => { if (e.target === dlg.current) dlg.current.close(); }}>
        {more && <>
          <div className="dh"><h3 id="more-t">{more.name}</h3><button type="button" className="link x" onClick={() => dlg.current.close()}>Close</button></div>
          <ul>{more.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
        </>}
      </dialog>
    </section>
  );
}
