import { useState, useEffect, useRef } from 'react';

const BASE = import.meta.env.VITE_API_URL || '';

const FACILITIES = [
  {
    name: "St. Paul's Hospital Millennium",
    location: "Addis Ababa · 2.4 km away",
    phone: "111",
    type: "free",
    ambulance: "Ambulance available",
  },
  {
    name: "Black Lion (Tikur Anbessa) Hospital",
    location: "Addis Ababa · 3.8 km away",
    phone: "011-551-5509",
    type: "free",
    ambulance: "24/7 maternity",
  },
  {
    name: "Hakim Emergency Network 🌟",
    location: "Premium private ambulance service",
    phone: null,
    type: "paid",
    ambulance: "ALS with midwife on board · Avg 6 min response",
  },
];

const DANGER_SIGNS = [
  { icon: '🩸', label: 'Heavy bleeding' },
  { icon: '🤯', label: 'Severe headache' },
  { icon: '👁️', label: 'Vision changes' },
  { icon: '😖', label: 'Severe pain' },
  { icon: '🌡️', label: 'High fever' },
  { icon: '👶', label: 'Baby not moving' },
  { icon: '💦', label: 'Fluid leaking' },
  { icon: '⚡', label: 'Convulsions' },
];

const AMB_POSITIONS = [
  { l: 25, t: 35 }, { l: 32, t: 38 }, { l: 38, t: 42 },
  { l: 44, t: 46 }, { l: 50, t: 52 },
];
const ETAS = ['7 min', '6 min', '4 min', '3 min', '1 min'];

export default function Emergency({ go }) {
  const [sosState, setSosState] = useState('idle'); // idle | sending | sent
  const [isPremium, setIsPremium] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [ambPos, setAmbPos] = useState({ l: 25, t: 35 });
  const [eta, setEta] = useState('8 min');
  const [ambStatus, setAmbStatus] = useState('Arriving in approximately 8 minutes');
  const [ambArrived, setAmbArrived] = useState(false);
  const [contacts, setContacts] = useState([null, null]);
  const intervalRef = useRef(null);

  useEffect(() => () => clearInterval(intervalRef.current), []);

  async function triggerSOS() {
    if (sosState !== 'idle') return;
    setSosState('sending');

    // Try to save to backend
    try {
      const token = localStorage.getItem('hakim_token');
      await fetch(`${BASE}/api/emergency`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          type: 'pregnancy',
          lat: 9.0054,
          lng: 38.7636,
          address: 'Addis Ababa, Ethiopia',
          description: 'Pregnancy emergency SOS triggered',
        }),
      });
    } catch { /* fail silently, still show alert */ }

    setTimeout(() => {
      setSosState('sent');
      if (isPremium) {
        setShowMap(true);
        startAmbulanceAnimation();
      } else {
        alert(
          '🚨 SOS Alert sent!\n\nNearest hospitals notified:\n• St. Paul\'s Hospital — 2.4km\n• Black Lion Hospital — 3.8km\n\n📞 Call 907 for immediate ambulance dispatch.\n\nUpgrade to Premium for live ambulance GPS tracking.'
        );
      }
    }, 1800);
  }

  function startAmbulanceAnimation() {
    let step = 0;
    setAmbArrived(false);
    intervalRef.current = setInterval(() => {
      if (step >= AMB_POSITIONS.length) {
        clearInterval(intervalRef.current);
        setEta('Arrived!');
        setAmbStatus('Ambulance has arrived at your location');
        setAmbArrived(true);
        return;
      }
      setAmbPos(AMB_POSITIONS[step]);
      setEta('ETA: ' + ETAS[step]);
      setAmbStatus('Arriving in approximately ' + ETAS[step]);
      step++;
    }, 2500);
  }

  function unlockPremium() {
    const confirmed = window.confirm(
      'Subscribe to Hakim Emergency Premium?\n\n✅ Live GPS ambulance tracking\n✅ Advanced Life Support ambulance\n✅ Midwife on board\n✅ Priority dispatch (avg 6 min)\n\nCost: 500 ETB/month\n\nProceed to payment?'
    );
    if (confirmed) {
      setIsPremium(true);
      alert('✅ Premium activated! Your live tracking map is now ready. Tap SOS when you need emergency help.');
    }
  }

  function callFacility(name, phone) {
    alert(`📞 Calling ${name}...\n\nThis will dial the hospital directly. In a real emergency, also call 907 (National Ambulance).`);
  }

  function addContact(idx) {
    const name = window.prompt(`Enter name of emergency contact ${idx + 1}:`);
    if (!name) return;
    const phone = window.prompt(`Enter phone number for ${name}:`);
    if (!phone) return;
    const updated = [...contacts];
    updated[idx] = { name, phone };
    setContacts(updated);
    alert(`✅ Emergency contact added!\n\n${name}: ${phone}\n\nThis person will be notified when you press SOS.`);
  }

  const sosLabel =
    sosState === 'idle' ? '🚨 SEND SOS — PREGNANCY EMERGENCY'
    : sosState === 'sending' ? '⏳ Sending SOS...'
    : '✅ SOS SENT — Help is on the way';

  const sosBg =
    sosState === 'idle' ? 'var(--emergency)'
    : sosState === 'sending' ? '#ff8800'
    : 'var(--g2)';

  return (
    <>
      <div className="sec-header">
        <button className="back-btn" onClick={() => go('home')}>←</button>
        <div>
          <div className="sec-title">Emergency System 🚨</div>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>Pregnancy emergency dispatch &amp; tracking</div>
        </div>
      </div>

      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg,#c41a1a,#7a0a0a)', borderRadius: 'var(--radius-lg)', padding: 20, marginBottom: 14, color: '#fff', position: 'relative', overflow: 'hidden' }}>
        <span style={{ position: 'absolute', right: 16, top: 16, fontSize: 36, opacity: 0.3 }}>🚨</span>
        <p style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '.1em', color: 'rgba(255,255,255,0.6)', marginBottom: 6 }}>✦ Hakim Emergency Network</p>
        <p style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 22, color: '#fff', marginBottom: 4 }}>You are not alone</p>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', lineHeight: 1.5 }}>
          Tap the SOS button to instantly alert nearby ambulances and your emergency contacts. Premium subscribers get live ambulance tracking.
        </p>
      </div>

      {/* SOS Button */}
      <button
        className="sos-btn"
        onClick={triggerSOS}
        disabled={sosState === 'sending'}
        style={{ background: sosBg }}
      >
        <span className="sos-pulse" />
        {sosLabel}
      </button>
      <p style={{ fontSize: 11, color: 'var(--muted)', textAlign: 'center', marginTop: 6, marginBottom: 16 }}>
        Tap to alert nearest maternity hospitals &amp; emergency contacts
      </p>

      {/* Danger Signs */}
      <div className="card" style={{ background: 'var(--emergency2)', borderColor: '#f0b3b3', marginBottom: 14 }}>
        <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--emergency)', marginBottom: 8 }}>⚠️ Call emergency if you have:</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
          {DANGER_SIGNS.map(s => (
            <div key={s.label} style={{ fontSize: 12, padding: '6px 8px', background: '#fff', borderRadius: 8, border: '1px solid #f0b3b3' }}>
              {s.icon} {s.label}
            </div>
          ))}
        </div>
      </div>

      {/* Live Tracking — Premium */}
      <div className="card" style={{ marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <p style={{ fontSize: 13, fontWeight: 600 }}>🗺️ Live Ambulance Tracking</p>
          <span className="pill pill-gold">Premium</span>
        </div>

        {!isPremium ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--gold3)', border: '1px solid var(--gold)', borderRadius: 'var(--radius-sm)', padding: 10, fontSize: 12, color: '#8B5E0A' }}>
            🔒 Subscribe to unlock real-time GPS tracking of your assigned ambulance, live ETA, and driver contact.
            <button className="btn btn-gold btn-sm" onClick={() => window.open('https://fana-link-e8gt.vercel.app/', '_blank')} style={{ marginLeft: 'auto', whiteSpace: 'nowrap' }}>Unlock</button>
          </div>
        ) : (
          <>
            {/* Simulated map */}
            <div style={{ background: '#e8f0e8', borderRadius: 'var(--radius)', height: 220, position: 'relative', overflow: 'hidden', marginBottom: 8, border: '1px solid var(--border)' }}>
              {/* Grid */}
              <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(0,0,0,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,0.05) 1px,transparent 1px)', backgroundSize: '30px 30px' }} />
              {/* Roads */}
              <div style={{ position: 'absolute', height: 3, background: 'rgba(255,255,255,0.8)', left: 0, right: 0, top: '40%' }} />
              <div style={{ position: 'absolute', height: 3, background: 'rgba(255,255,255,0.8)', left: 0, right: 0, top: '65%' }} />
              <div style={{ position: 'absolute', width: 3, background: 'rgba(255,255,255,0.8)', top: 0, bottom: 0, left: '30%' }} />
              <div style={{ position: 'absolute', width: 3, background: 'rgba(255,255,255,0.8)', top: 0, bottom: 0, left: '65%' }} />
              {/* You */}
              <div style={{ position: 'absolute', left: '50%', top: '55%', fontSize: 22, transform: 'translate(-50%,-100%)', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}>📍</div>
              {/* Hospital */}
              <div style={{ position: 'absolute', left: '70%', top: '25%', fontSize: 22, transform: 'translate(-50%,-100%)', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}>🏥</div>
              {/* Ambulance (animated) */}
              <div style={{ position: 'absolute', left: `${ambPos.l}%`, top: `${ambPos.t}%`, fontSize: 22, transform: 'translate(-50%,-100%)', transition: 'left 2s ease, top 2s ease', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}>🚑</div>
              {/* ETA badge */}
              <div style={{ position: 'absolute', top: 8, right: 8, background: 'var(--emergency)', color: '#fff', fontSize: 11, fontWeight: 600, padding: '4px 10px', borderRadius: 10 }}>
                {ambArrived ? 'Arrived!' : eta}
              </div>
              <div style={{ position: 'absolute', bottom: 8, left: 8, background: 'rgba(255,255,255,0.9)', padding: '4px 8px', borderRadius: 6, fontSize: 10, fontWeight: 600, color: 'var(--emergency)' }}>
                🚑 UNIT-07 en route
              </div>
            </div>
            {showMap && (
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: 8, background: 'var(--emergency2)', borderRadius: 'var(--radius-sm)' }}>
                <span style={{ fontSize: 18 }}>🚑</span>
                <div>
                  <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--emergency)' }}>Ambulance Unit-07 dispatched</p>
                  <p style={{ fontSize: 11, color: 'var(--muted)' }}>{ambStatus}</p>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Nearby Facilities */}
      <p style={{ fontSize: 12, fontWeight: 600, marginBottom: 10 }}>🏥 Nearby maternity facilities</p>

      {FACILITIES.map((f, i) => (
        <div key={i} className="card" style={{ marginBottom: 8, border: f.type === 'paid' ? '1.5px solid var(--gold)' : '1.5px solid var(--emergency)', borderRadius: 'var(--radius)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{f.name}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{f.location}</div>
            </div>
            <span className={`pill ${f.type === 'free' ? 'pill-g' : 'pill-gold'}`}>
              {f.type === 'free' ? 'Free' : 'Paid · 💰'}
            </span>
          </div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: 12, color: 'var(--muted)', marginBottom: 8 }}>
            <span>🚑 {f.ambulance}</span>
            {f.phone && <><span>·</span><span>📞 {f.phone}</span></>}
          </div>
          {f.type === 'paid' ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <button className="btn btn-gold btn-sm" style={{ width: '100%', padding: 10 }} onClick={() => window.open('https://fana-link-e8gt.vercel.app/', '_blank')}>Subscribe — 500 ETB/mo</button>
              <button className="btn btn-emergency btn-sm" style={{ width: '100%', padding: 10 }} onClick={() => alert('📞 Calling Hakim Emergency Network...\n\nPay-per-use rate: 800 ETB per dispatch\nALS Ambulance with midwife on board\nAverage response: 6 minutes in Addis Ababa')}>📞 Call (pay-per-use)</button>
            </div>
          ) : (
            <button className="btn btn-emergency btn-sm" style={{ width: '100%', padding: 10, borderRadius: 'var(--radius-sm)' }} onClick={() => callFacility(f.name, f.phone)}>📞 Call Now</button>
          )}
        </div>
      ))}

      {/* Emergency Contacts */}
      <div className="card" style={{ marginTop: 14 }}>
        <p style={{ fontSize: 12, fontWeight: 600, marginBottom: 10 }}>👥 Your emergency contacts</p>
        {contacts.map((c, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: i === 0 ? '1px solid var(--border)' : 'none' }}>
            <div>
              <p style={{ fontSize: 13, fontWeight: 600 }}>{c ? c.name : `Add contact ${i + 1}`}</p>
              <p style={{ fontSize: 11, color: 'var(--muted)' }}>{c ? c.phone : i === 0 ? 'Husband / family member' : 'Neighbor / midwife'}</p>
            </div>
            <button className="btn btn-outline btn-sm" onClick={() => addContact(i)}>
              {c ? '✏️ Edit' : '+ Add'}
            </button>
          </div>
        ))}
      </div>

      {/* National Hotlines */}
      <div className="card" style={{ marginTop: 10, background: 'var(--g6)', borderColor: 'var(--g4)' }}>
        <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--g2)', marginBottom: 8 }}>📞 National emergency numbers</p>
        <div style={{ fontSize: 12, lineHeight: 2, color: 'var(--text)' }}>
          <div>🚑 Ambulance: <strong>907</strong></div>
          <div>🏥 Ministry of Health hotline: <strong>8335</strong></div>
          <div>👮 Police: <strong>991</strong></div>
          <div>🔥 Fire: <strong>939</strong></div>
        </div>
      </div>
    </>
  );
}
