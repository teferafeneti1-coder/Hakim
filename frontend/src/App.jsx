import { useState, useEffect } from 'react';
import './index.css';

import Login from './pages/Login';
import Home from './pages/Home';
import Advisor from './pages/Advisor';
import SkinScan from './pages/SkinScan';
import ProductTruth from './pages/ProductTruth';
import BeautyProfile from './pages/BeautyProfile';
import WellbeingReport from './pages/WellbeingReport';
import Spa from './pages/Spa';
import Selam from './pages/Selam';
import Agriculture from './pages/Agriculture';
import Emergency from './pages/Emergency';

const NAV = [
  { id: 'home',      icon: '⌂',  label: 'Home' },
  { id: 'selam',     icon: '◎',  label: 'Selam' },
  { id: 'agri',      icon: '◈',  label: 'Farmers' },
  { id: 'advisor',   icon: '⬡',  label: 'AI Chat' },
  { id: 'emergency', icon: '◉',  label: 'SOS' },
];

const PAGES = {
  home: Home, advisor: Advisor, scan: SkinScan, product: ProductTruth,
  beauty: BeautyProfile, wellbeing: WellbeingReport, spa: Spa,
  selam: Selam, agri: Agriculture, emergency: Emergency,
};

export default function App() {
  const [splashDone, setSplashDone]   = useState(false);
  const [screen, setScreen]           = useState('home');
  const [lang, setLang]               = useState('en');
  const [user, setUser]               = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('hakim_token');
    const saved = localStorage.getItem('hakim_user');
    if (token && saved) { try { setUser(JSON.parse(saved)); } catch {} }
    setAuthChecked(true);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setSplashDone(true), 2000);
    return () => clearTimeout(t);
  }, []);

  const go = (id) => { setScreen(id); window.scrollTo(0, 0); };

  function handleLogout() {
    localStorage.removeItem('hakim_token');
    localStorage.removeItem('hakim_user');
    setUser(null); setScreen('home');
  }

  const ActivePage = PAGES[screen] || Home;

  if (!authChecked) return null;

  /* ── Splash ───────────────────────────────────────── */
  const Splash = (
    <div className={`splash${splashDone ? ' hide' : ''}`}>
      <div className="splash-logo">Hakim Bet</div>
      <div className="splash-am">ሃኪም ቤት</div>
      <div className="splash-tagline">Clinical AI Wellness · Ethiopia</div>
      <div className="splash-bar"><div className="splash-fill" /></div>
    </div>
  );

  if (!user) return <>{Splash}{splashDone && <Login onLogin={setUser} />}</>;

  return (
    <>
      {Splash}
      <div className="app">

        {/* ── Topbar ──────────────────────────────────── */}
        <div className="topbar">
          <div className="tlogo" onClick={() => go('home')}>
            <div className="tlogo-mark">H</div>
            <div>
              <span className="tlogo-name">Hakim Bet</span>
              <span className="tlogo-sub">ሃኪም ቤት · Clinical AI</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div className="lang-toggle">
              <button className={`ltbtn${lang === 'en' ? ' on' : ''}`} onClick={() => setLang('en')}>EN</button>
              <button className={`ltbtn${lang === 'am' ? ' on' : ''}`} onClick={() => setLang('am')}>አማ</button>
            </div>
            {/* User chip */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '4px 10px', borderRadius: 'var(--r)',
              border: '1px solid var(--border)', cursor: 'pointer',
              background: 'var(--surface-2)',
            }} onClick={handleLogout} title="Sign out">
              <div style={{
                width: 20, height: 20, borderRadius: 'var(--r-sm)',
                background: 'var(--accent)', color: '#fff',
                fontSize: 10, fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {(user.name || 'U')[0].toUpperCase()}
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink-2)' }}>
                {(user.name || 'User').split(' ')[0]}
              </span>
            </div>
          </div>
        </div>

        {/* ── Active Screen ──────────────────────────── */}
        <div className="screen on">
          <ActivePage go={go} lang={lang} user={user} />
        </div>

        {/* ── Bottom Nav ─────────────────────────────── */}
        <div className="bnav">
          {NAV.map(item => (
            <button
              key={item.id}
              className={`bnav-btn${screen === item.id ? ' on' : ''}`}
              onClick={() => go(item.id)}
            >
              <div className="bnav-icon">{item.icon}</div>
              {item.label}
            </button>
          ))}
        </div>

      </div>
    </>
  );
}
