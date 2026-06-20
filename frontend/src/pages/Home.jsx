import { useState } from 'react';

const FEATURES = [
  {
    num: '01', name: 'AI Advisor',
    title: 'Clinical AI Wellness Advisor',
    desc: 'Evidence-based health, beauty, and nutrition guidance rooted in Ethiopian tradition. Ask in Amharic or English.',
    stat: '4 Topics', statLbl: 'Health · Beauty · Mind · Nutrition',
    screen: 'advisor', icon: '⬡',
  },
  {
    num: '02', name: 'Skin Scan',
    title: 'AI Dermatological Analysis',
    desc: 'Upload a photo for instant AI-powered skin assessment. Detects skin type, concerns, and recommends natural Ethiopian remedies.',
    stat: '82 / 100', statLbl: 'Average skin health score',
    screen: 'scan', icon: '◈',
  },
  {
    num: '03', name: 'Product Truth',
    title: 'Ingredient Transparency Engine',
    desc: 'Search any beauty or hair product. Our AI reads the full ingredient list and gives you an honest clinical assessment.',
    stat: '200+', statLbl: 'Products analyzed',
    screen: 'product', icon: '◉',
  },
  {
    num: '04', name: 'Wellbeing Report',
    title: 'Precision Nutrition & Fitness Plan',
    desc: 'Enter your biometrics and goals. Receive a professional-grade report with Ethiopian meal plans and exercise schedules.',
    stat: 'BMI · TDEE', statLbl: 'Calculated with clinical accuracy',
    screen: 'wellbeing', icon: '◐',
  },
  {
    num: '05', name: 'Spa & Resort',
    title: 'Kuriftu Wellness Booking',
    desc: 'Personalized spa packages at Ethiopia\'s premier resort — Kuriftu African Village, Bishoftu, Lake Babogaya.',
    stat: '5 Packages', statLbl: 'From 3,200 to 12,000 ETB',
    screen: 'spa', icon: '◇',
  },
  {
    num: '06', name: 'Farmers Health',
    title: 'Seasonal Agricultural Health',
    desc: 'Health, nutrition and safety guidance for Ethiopian farm workers — calibrated to Kiremt, Belg and Bega seasons.',
    stat: '4 Seasons', statLbl: 'Kiremt · Belg · Bega · Harvest',
    screen: 'agri', icon: '◆',
  },
];

export default function Home({ go }) {
  const [active, setActive] = useState(0);
  const feat = FEATURES[active];

  return (
    <>
      {/* ── Hero ─────────────────────────────────────── */}
      <div className="hero">
        <div className="hero-tag">Ethiopia's First Clinical Wellness Platform</div>
        <h1>Heal. Diagnose.<br /><em>Thrive.</em></h1>
        <p>AI-powered health intelligence rooted in Ethiopian tradition — for every body, every season.</p>
      </div>

      {/* ── Section label ─────────────────────────────── */}
      <div style={{ padding: '20px 20px 12px', background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
        <p className="label-xs">Clinical Modules — Select to explore</p>
      </div>

      {/* ── Feature Directory ─────────────────────────── */}
      <div className="feat-dir">
        <div className="feat-dir-inner">

          {/* Left: list */}
          <div className="feat-list">
            {FEATURES.map((f, i) => (
              <div
                key={f.num}
                className={`feat-item${active === i ? ' active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="feat-item-num">{f.num}</span>
                <span className="feat-item-name">{f.name}</span>
                <span className="feat-item-arrow">›</span>
              </div>
            ))}
          </div>

          {/* Right: preview */}
          <div className="feat-preview">
            <div>
              <p className="feat-preview-label">Module {feat.num} of 06</p>
              <p className="feat-preview-title">{feat.title}</p>
              <p className="feat-preview-desc">{feat.desc}</p>
              <button className="feat-preview-btn" onClick={() => go(feat.screen)}>
                Open {feat.name} →
              </button>
            </div>
            <div className="feat-preview-stat">
              <div className="feat-preview-stat-val">{feat.stat}</div>
              <div className="feat-preview-stat-lbl">{feat.statLbl}</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Selam & Emergency banners ──────────────────── */}
      <div className="banner-grid" style={{ marginTop: 0 }}>
        <div className="banner-item" onClick={() => go('selam')}>
          <div className="banner-item-left">
            <div className="banner-item-icon rose">🤱</div>
            <div>
              <div className="banner-item-title">Selam ሰላም — Pregnancy Companion</div>
              <div className="banner-item-desc">Tracker · Calendar · AI advice · Week-by-week guide</div>
            </div>
          </div>
          <span className="banner-item-chevron">›</span>
        </div>
        <div className="banner-item" onClick={() => go('emergency')} style={{ borderBottom: 'none' }}>
          <div className="banner-item-left">
            <div className="banner-item-icon danger">🚨</div>
            <div>
              <div className="banner-item-title" style={{ color: 'var(--danger)' }}>Pregnancy Emergency SOS</div>
              <div className="banner-item-desc">Ambulance dispatch · Live tracking · 907 hotline</div>
            </div>
          </div>
          <span className="banner-item-chevron" style={{ color: 'var(--danger)' }}>›</span>
        </div>
      </div>

      {/* ── Footer note ────────────────────────────────── */}
      <div style={{ padding: '20px', borderTop: '1px solid var(--border)', background: 'var(--surface)' }}>
        <p style={{ fontSize: 10, color: 'var(--ink-4)', lineHeight: 1.6, letterSpacing: '0.02em' }}>
          HAKIM BET AI · ሃኪም ቤት · Clinical wellness platform for Ethiopia.<br />
          All AI responses are informational and do not constitute medical advice.
        </p>
      </div>
    </>
  );
}
