'use client';
import { useEffect, useState } from 'react';
import { activities, week, shuttle } from '../lib/content';
import { onTouch } from '../lib/touch';

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
// Week shown Monday first
const ORDER = [1, 2, 3, 4, 5, 6, 0];

export default function Days() {
  const [day, setDay] = useState(1);
  const [row, setRow] = useState(0);
  useEffect(() => {
    // today in Bali (Asia/Makassar, UTC+8)
    const d = new Date(Date.now() + (8 * 60 + new Date().getTimezoneOffset()) * 60000).getDay();
    setDay(d);
  }, []);
  const rows = week[day][1];
  const cur = activities[rows[Math.min(row, rows.length - 1)][1]];
  const pickDay = (d) => { setDay(d); setRow(0); };
  const all = Object.entries(activities);

  return (
    <section id="days" className="sec days" aria-labelledby="days-t">
      <div className="in">
        <div className="days-left">
          <h2 id="days-t" className="rv">A day at thewakanda</h2>
          <div className="weekdays rv" role="tablist" aria-label="Day of the week">
            {ORDER.map((d) => (
              <button key={d} type="button" role="tab" className="chip" aria-selected={d === day} aria-label={DAY_NAMES[d]} onClick={() => pickDay(d)} {...onTouch(() => pickDay(d))}>{week[d][0]}</button>
            ))}
          </div>
          <ul className="hours" role="tabpanel" aria-label={`${DAY_NAMES[day]} at thewakanda`}>
            {rows.map(([t, id], i) => (
              <li key={day + t + id}>
                <button type="button" aria-pressed={i === row} onClick={() => setRow(i)} onFocus={() => setRow(i)} {...onTouch(() => setRow(i), 90)}>
                  <time>{t === 'Any' ? 'Any day' : t === 'Night' ? 'Evening' : t}</time>
                  <span className="nm">{activities[id].name}</span>
                  <span className="tg">{activities[id].tag}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="shuttle">
            <b>To Ubud</b><span>{shuttle.to.join(', ')}</span>
            <b>Back</b><span>{shuttle.back.join(', ')} from {shuttle.stop}</span>
          </div>
        </div>
        <div className="days-right">
          <div className="days-photo">
            {all.map(([id, a]) => (
              <div key={id} className={`layer${a === cur ? ' on' : ''}`}>
                <div className="ph cut" style={{ position: 'absolute', inset: 0 }}><img src={a.src} alt={a === cur ? a.alt : ''} loading="lazy" decoding="async" /></div>
              </div>
            ))}
          </div>
          <div className="days-note" aria-live="polite">
            {all.map(([id, a]) => (
              <div key={id} className={a === cur ? 'on' : ''} aria-hidden={a !== cur}>
                <h3>{a.name}</h3>
                <p>{a.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
