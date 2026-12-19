'use client';
import { useEffect, useRef, useState } from 'react';
import { contact, awards } from '../lib/content';

export default function Visit() {
  const [about, setAbout] = useState('A room at thewakanda Ubud');
  const [sent, setSent] = useState('');
  const form = useRef(null), aboutRef = useRef(null);

  useEffect(() => {
    const on = (e) => { setAbout(e.detail); setSent(''); aboutRef.current?.classList.remove('flash'); requestAnimationFrame(() => aboutRef.current?.classList.add('flash')); };
    addEventListener('wk:enquire', on);
    return () => removeEventListener('wk:enquire', on);
  }, []);

  const compose = () => {
    const f = new FormData(form.current);
    const lines = [`Hello thewakanda Ubud, I would like to ask about: ${f.get('about')}`];
    if (f.get('name')) lines.push(`Name: ${f.get('name')}`);
    if (f.get('guests')) lines.push(`Guests: ${f.get('guests')}`);
    if (f.get('in') || f.get('out')) lines.push(`Dates: ${f.get('in') || '?'} to ${f.get('out') || '?'}`);
    if (f.get('msg')) lines.push(f.get('msg'));
    return lines.join('\n');
  };
  const viaWa = (e) => {
    e.preventDefault();
    if (!form.current.reportValidity()) return;
    window.open(`${contact.waLink}?text=${encodeURIComponent(compose())}`, '_blank', 'noopener');
    setSent('WhatsApp opened in a new tab with your message ready to send.');
  };
  const viaMail = () => {
    if (!form.current.reportValidity()) return;
    location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Enquiry: ' + about)}&body=${encodeURIComponent(compose())}`;
    setSent('Your email app opened with the message ready to send.');
  };

  return (
    <section id="visit" className="sec visit" aria-labelledby="visit-t">
      <div className="in">
        <div className="visit-left">
          <h2 id="visit-t" className="rv">Plan your stay</h2>
          <p className="rv">Book direct with the resort for the best available rate. We answer every question, from the rooms to your wedding date.</p>
          <dl className="contact-list">
            <dt>Address</dt><dd><a href={contact.map} target="_blank" rel="noopener">{contact.address}</a></dd>
            <dt>Resort</dt><dd><a href={`tel:${contact.tel}`}>{contact.phone}</a></dd>
            <dt>WhatsApp</dt><dd><a href={contact.waLink} target="_blank" rel="noopener">{contact.wa}</a></dd>
            <dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
          </dl>
          <div className="map">
            <iframe title="Map of thewakanda Ubud in Sumampan, Kemenuh" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=thewakanda%20Ubud%20A%20Pramana%20Experience%2C%20Sumampan%2C%20Kemenuh&z=14&output=embed" />
          </div>
          <div className="awards" aria-label="Awards">
            {awards.map((a) => <img key={a.src} src={a.src} alt={a.alt} loading="lazy" />)}
          </div>
        </div>
        <div className="enquiry">
          <h3>Send us an enquiry</h3>
          <form ref={form} onSubmit={viaWa} noValidate={false}>
            <label className="wide">About
              <textarea ref={aboutRef} name="about" rows={2} value={about} onChange={(e) => setAbout(e.target.value)} required />
            </label>
            <label>Your name<input name="name" autoComplete="name" required /></label>
            <label>Guests<input name="guests" type="number" min="1" max="20" inputMode="numeric" defaultValue="2" /></label>
            <label>Check in<input name="in" type="date" /></label>
            <label>Check out<input name="out" type="date" /></label>
            <label className="wide">Message<textarea name="msg" rows={2} placeholder="Anything we should prepare?" /></label>
            <div className="send">
              <button type="submit" className="btn">Send by WhatsApp</button>
              <button type="button" className="link" onClick={viaMail}>Send by email</button>
              <span className="note" role="status">{sent}</span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
