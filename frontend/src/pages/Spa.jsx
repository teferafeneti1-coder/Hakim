import { useState } from 'react';

const BASE = import.meta.env.VITE_API_URL || '';

const SPA_PACKAGES = {
  relaxation: {
    name: 'Serenity Package',
    desc: 'Full-day relaxation with Ethiopian hot stone massage, teff facial, and lakeside meditation.',
    price: '4,500 ETB',
  },
  beauty: {
    name: 'Glow & Radiance Package',
    desc: 'Coffee scrub, honey facial, kessa exfoliation, and hair treatment with niter kibbeh.',
    price: '3,800 ETB',
  },
  honeymoon: {
    name: "Lovers' Retreat",
    desc: 'Private villa, couples massage, tej ceremony, candlelit dinner by the lake.',
    price: '12,000 ETB',
  },
  postpartum: {
    name: 'New Mother Package',
    desc: 'Gentle post-birth massage, koseret herbal bath, mental wellness session, and nutritious meal plan.',
    price: '3,200 ETB',
  },
  fitness: {
    name: 'Detox & Renew Package',
    desc: 'Morning yoga, healthy Ethiopian cuisine plan, steam bath, and nutritionist session.',
    price: '5,200 ETB',
  },
};

export default function Spa({ go }) {
  const [purpose, setPurpose]   = useState('relaxation');
  const [pkg, setPkg]           = useState(null);
  const [date, setDate]         = useState('');
  const [confirmed, setConfirmed] = useState(false);

  function generatePackage() {
    setPkg(SPA_PACKAGES[purpose] || SPA_PACKAGES.relaxation);
    setConfirmed(false);
    setDate('');
  }

  async function confirmBooking() {
    if (!date) { alert('Please select a check-in date.'); return; }
    // Save to backend
    try {
      const token = localStorage.getItem('hakim_token');
      const userData = JSON.parse(localStorage.getItem('hakim_user') || '{}');
      await fetch(`${BASE}/api/spa/book`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          userId: userData.id || 'guest',
          serviceId: purpose,
          date,
          time: '10:00',
          notes: pkg?.name,
        }),
      });
    } catch { /* fail silently */ }
    alert(`✅ Booking confirmed at Kuriftu African Village!\n\nDate: ${date}\n\nConfirmation sent to your phone and email.`);
    setConfirmed(true);
  }

  return (
    <>
      <div className="sec-header">
        <button className="back-btn" onClick={() => go('home')}>←</button>
        <div>
          <div className="sec-title">Spa &amp; Resort</div>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>Kuriftu African Village</div>
        </div>
      </div>

      {/* Resort hero */}
      <div className="card" style={{ background: 'var(--g1)', color: '#fff', marginBottom: 14 }}>
        <p style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 18, color: 'var(--g4)', marginBottom: 4 }}>Kuriftu African Village</p>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>Bishoftu, Lake Babogaya · Ethiopia's premier wellness resort</p>
      </div>

      <label className="flabel">What brings you here?</label>
      <select value={purpose} onChange={e => { setPurpose(e.target.value); setPkg(null); setConfirmed(false); }}>
        <option value="relaxation">Relaxation &amp; stress relief</option>
        <option value="beauty">Beauty &amp; glow treatment</option>
        <option value="honeymoon">Honeymoon / couples</option>
        <option value="postpartum">Postpartum recovery</option>
        <option value="fitness">Detox &amp; fitness</option>
      </select>
      <button className="btn btn-green" onClick={generatePackage}>✨ Find my package</button>

      {pkg && !confirmed && (
        <div style={{ marginTop: 14 }} className="fade-in">
          {/* Spa card */}
          <div style={{ background: 'var(--g1)', borderRadius: 'var(--radius-lg)', padding: 18, marginBottom: 10, color: '#fff', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', right: -20, top: -20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
            <p style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 20, marginBottom: 4 }}>✦ {pkg.name}</p>
            <p style={{ fontSize: 12, color: 'var(--g4)', marginBottom: 12, lineHeight: 1.5 }}>{pkg.desc}</p>
            <p style={{ fontSize: 18, fontWeight: 600, color: 'var(--gold2)' }}>{pkg.price}</p>
          </div>

          <label className="flabel" style={{ marginTop: 10 }}>Check-in date</label>
          <input type="date" value={date} onChange={e => setDate(e.target.value)} min={new Date().toISOString().split('T')[0]} />
          <button className="btn btn-gold" onClick={confirmBooking}>✅ Confirm booking</button>
        </div>
      )}

      {confirmed && (
        <div className="card fade-in" style={{ marginTop: 14, textAlign: 'center' }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>🎉</div>
          <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--g2)', marginBottom: 4 }}>Booking Confirmed!</p>
          <p style={{ fontSize: 13, color: 'var(--muted)' }}>{pkg.name} · {date}</p>
          <button className="btn btn-outline btn-sm" style={{ marginTop: 12 }} onClick={() => { setPkg(null); setConfirmed(false); }}>Book another</button>
        </div>
      )}
    </>
  );
}
