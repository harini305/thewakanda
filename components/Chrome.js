'use client';
import { useEffect, useState } from 'react';
import { contact } from '../lib/content';

const NAV = [['stay', 'Stay'], ['dine', 'Dine'], ['days', 'Days'], ['celebrate', 'Celebrate'], ['visit', 'Visit']];

// Any element can ask for the enquiry form with a topic: the Visit section listens for this event.
export const enquire = (topic) => window.dispatchEvent(new CustomEvent('wk:enquire', { detail: topic }));

export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = document.documentElement;
    let raf = 0;
    const read = () => {
      raf = 0;
      const hero = document.getElementById('home');
      const visit = document.getElementById('visit');
      const hdr = parseFloat(getComputedStyle(h).getPropertyValue('--hdr')) || 88;
      h.dataset.solid = String(hero.getBoundingClientRect().bottom <= hdr + 1);
      h.dataset.hide = String(visit.getBoundingClientRect().top <= hdr - 1);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const k = (e) => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [open]);
  return (
    <>
      <header className="hdr">
        <a className="logo" href="#home" aria-label="thewakanda Ubud, back to the top">
          <img className="lw" src="/img/logo-white.png" alt="" width="400" height="359" />
          <img className="lc" src="/img/logo.png" alt="thewakanda Ubud, A Pramana Experience" width="136" height="122" />
        </a>
        <nav className="hdr-nav" aria-label="Main">
          {NAV.map(([id, l]) => <a key={id} href={`#${id}`} data-nav={id}>{l}</a>)}
        </nav>
        <a className="btn" href="#visit" onClick={() => enquire('A room at thewakanda Ubud')}>Reserve</a>
        <button className="menu" aria-expanded={open} aria-controls="sheet" aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /></button>
      </header>
      <nav id="sheet" className={`sheet${open ? ' open' : ''}`} aria-label="Mobile">
        {NAV.map(([id, l]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>{l}</a>)}
      </nav>
    </>
  );
}

export function Footer() {
  return (
    <footer className="ftr" id="footer">
      <div className="ftr-in">
        <a className="ftr-logo" href="#home" aria-label="thewakanda Ubud, back to the top"><img src="/img/logo-white.png" alt="thewakanda Ubud" width="400" height="359" /></a>
        <p>{contact.address}<br />A member of A Pramana Experience</p>
        <p><a href={`tel:${contact.tel}`}>{contact.phone}</a><br /><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
        <p className="ftr-links">
          <a href="#visit" onClick={() => enquire('Becoming a member of A Pramana Experience')}>Become a member</a>
          <a href={contact.ig} target="_blank" rel="noopener">Instagram</a>
          <a href={contact.fb} target="_blank" rel="noopener">Facebook</a>
          <a href={contact.yt} target="_blank" rel="noopener">YouTube</a>
        </p>
        <p className="ftr-copy">© {new Date().getFullYear()} thewakanda Ubud</p>
      </div>
    </footer>
  );
}

export function WhatsApp() {
  return (
    <a className="wa" href={contact.waLink} target="_blank" rel="noopener" aria-label="Chat with thewakanda Ubud on WhatsApp">
      <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.9-1.7l-.4-.2-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.8-3.9-1.8-6 0-5.9 4.9-10.6 10.9-10.6S26.9 9.9 26.9 15.8 22 26.4 16 26.4zm6-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 .8.3 1.5.5 2 .7.8.3 1.6.2 2.2.1.7-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z" /></svg>
    </a>
  );
}
