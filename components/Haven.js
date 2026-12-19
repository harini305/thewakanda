'use client';
import { useState } from 'react';
import { haven } from '../lib/content';
import { onTouch } from '../lib/touch';
import LiveBackground from './LiveBackground';

export default function Haven() {
  const [on, setOn] = useState('gate');
  const main = haven.views.find((v) => v.id === on);
  const others = haven.views.filter((v) => v.id !== on);
  return (
    <section id="haven" className="sec has-live haven" aria-labelledby="haven-t">
      <LiveBackground kind="terraces" mask=".haven-text" />
      <div className="in">
        <div className="haven-text">
          <h2 id="haven-t" className="rv">Through the hexagonal gateway</h2>
          <p className="sub rv">A tropical oasis in Sumampan village</p>
          <p className="lead rv">Step through the hexagonal gateway, built to balance your natural energy, and the paddies open on every side. Local craftsmen raised the octagonal rooms from the finest local materials, stone and bamboo. The rural Sumampan village and its waterfall are close by, Ubud is a short shuttle ride away, and from the terraces you watch the fields turn from water to green to harvest gold.</p>
          <dl className="facts rv">
            <div><dt>Ubud shuttle</dt><dd>4 times a day</dd></div>
            <div><dt>Sumampan</dt><dd>7 am – 11 pm</dd></div>
            <div><dt>Madu Spa</dt><dd>9 am – 9 pm</dd></div>
          </dl>
          <a className="link rv" href="#stay">See the octagonal rooms</a>
        </div>
        <div className="haven-vis">
          <div className="haven-main" data-gate>
            {haven.views.map((v) => (
              <div key={v.id} className={`layer${v.id === on ? ' on' : ''}`}>
                <div className="ph cut zoom"><img src={v.src} alt={v.id === on ? v.alt : ''} style={{ objectPosition: v.pos }} loading="lazy" decoding="async" /></div>
              </div>
            ))}
          </div>
          {others.map((v) => (
            <button key={v.id} type="button" className="haven-side ph zoom" onClick={() => setOn(v.id)} aria-label={`Show ${v.label.toLowerCase()}`} {...onTouch(() => setOn(v.id))}>
              <img src={v.src} alt="" style={{ objectPosition: v.pos }} loading="lazy" decoding="async" />
            </button>
          ))}
          <div className="haven-views" role="group" aria-label="Views of the resort">
            {haven.views.map((v) => (
              <button key={v.id} type="button" className="chip" aria-pressed={v.id === on} onClick={() => setOn(v.id)} {...onTouch(() => setOn(v.id))}>{v.label}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
