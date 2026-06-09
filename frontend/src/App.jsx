import { useState, useEffect } from 'react';
import './index.css';

// Pages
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

const NAV_ITEMS = [
  { id: 'home',      icon: '🏠', label: 'Home' },
  { id: 'selam',     icon: '🤱', label: 'Selam' },
  { id: 'agri',      icon: '🌾', label: 'Farmers' },
  { id: 'advisor',   icon: '🤖', label: 'AI Chat' },
  { id: 'emergency', icon: '🚨', label: 'Emergency' },
];

export default function App() {
  const [splashDone, setSplashDone]   = useState(false);
  const [screen, setScreen]           = useState('home');
  const [lang, setLang]               = useState('en');
  const [user, setUser]               = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  // Check persisted auth on mount
  useEffect(() => {
    const token = localStorage.getItem('hakim_token');
    const savedUser = localStorage.getItem('hakim_user');
    if (token && savedUser) {
      try { setUser(JSON.parse(savedUser)); } catch { /* ignore parse errors */ }
    }
    setAuthChecked(true);
  }, []);

  // Splash timer
  useEffect(() => {
    const t = setTimeout(() => setSplashDone(true), 2200);
    return () => clearTimeout(t);
  }, []);

  const go = (id) => { setScreen(id); window.scrollTo(0, 0); };

  function handleLogin(userData) {
    setUser(userData);
  }

  function handleLogout() {
    localStorage.removeItem('hakim_token');
    localStorage.removeItem('hakim_user');
    setUser(null);
    setScreen('home');
  }

  const pages = {
    home: Home, advisor: Advisor, scan: SkinScan, product: ProductTruth,
    beauty: BeautyProfile, wellbeing: WellbeingReport, spa: Spa,
    selam: Selam, agri: Agriculture, emergency: Emergency,
  };
  const ActivePage = pages[screen] || Home;

  // Don't render until we've checked localStorage
  if (!authChecked) return null;

  // Show login screen if not authenticated
  if (!user) {
    return (
      <>
        <div className={`splash${splashDone ? ' hide' : ''}`}>
          <div className="splash-logo">Hakim</div>
          <div className="splash-am">ሃኪም</div>
          <div className="splash-tagline">Ethiopian Wellness Super-App</div>
          <div className="splash-bar"><div className="splash-fill" /></div>
        </div>
        {splashDone && <Login onLogin={handleLogin} />}
      </>
    );
  }

  return (
    <>
      {/* SPLASH */}
      <div className={`splash${splashDone ? ' hide' : ''}`}>
        <div className="splash-logo">Hakim</div>
        <div className="splash-am">ሃኪም</div>
        <div className="splash-tagline">Ethiopian Wellness Super-App</div>
        <div className="splash-bar"><div className="splash-fill" /></div>
      </div>

      {/* APP */}
      <div className="app">
        {/* TOPBAR */}
        <div className="topbar">
          <div className="tlogo" onClick={() => go('home')} style={{ cursor: 'pointer' }}>
            <div className="tlogo-mark">🌿</div>
            <div>
              <span className="tlogo-name">Hakim</span>
              <span className="tlogo-sub">ሃኪም · Wellness Super-App</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div className="lang-toggle">
              <button className={`ltbtn${lang === 'en' ? ' on' : ''}`} onClick={() => setLang('en')}>EN</button>
              <button className={`ltbtn${lang === 'am' ? ' on' : ''}`} onClick={() => setLang('am')}>አማ</button>
            </div>
            <button
              onClick={handleLogout}
              style={{ padding: '4px 10px', fontSize: 11, borderRadius: 10, border: '1px solid rgba(255,255,255,0.2)', background: 'transparent', color: 'var(--g4)', cursor: 'pointer', fontFamily: 'Outfit,sans-serif' }}
            >
              Sign out
            </button>
          </div>
        </div>

        {/* ACTIVE SCREEN */}
        <div className="screen on">
          <ActivePage go={go} lang={lang} user={user} />
        </div>

        {/* BOTTOM NAV */}
        <div className="bnav">
          {NAV_ITEMS.map(item => (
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
