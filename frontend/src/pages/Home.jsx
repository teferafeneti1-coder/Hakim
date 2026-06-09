export default function Home({ go }) {
  return (
    <>
      <div className="hero">
        <div className="hero-tag">✦ Ethiopia's First Wellness Super-App</div>
        <h1>Heal. Glow.<br /><em>Thrive.</em></h1>
        <p>Health, beauty &amp; wellbeing — rooted in Ethiopian tradition, powered by AI.</p>
      </div>

      <div className="mod-grid">
        <div className="mod-card c-green" onClick={() => go('advisor')}>
          <div className="mod-icon">🤖</div>
          <div className="mod-name">AI Advisor</div>
          <div className="mod-desc">Health, beauty &amp; wellness chat + specialist connect</div>
        </div>
        <div className="mod-card c-gold" onClick={() => go('scan')}>
          <div className="mod-icon">📸</div>
          <div className="mod-name">Skin Scan</div>
          <div className="mod-desc">Upload photo → AI skin analysis &amp; recommendations</div>
        </div>
        <div className="mod-card c-rose" onClick={() => go('product')}>
          <div className="mod-icon">🔍</div>
          <div className="mod-name">Product Truth</div>
          <div className="mod-desc">Search any product — AI reads ingredients honestly</div>
        </div>
        <div className="mod-card c-purple" onClick={() => go('wellbeing')}>
          <div className="mod-icon">📋</div>
          <div className="mod-name">Wellbeing Report</div>
          <div className="mod-desc">Full nutrition &amp; exercise plan — professional grade</div>
        </div>
        <div className="mod-card c-sky" onClick={() => go('spa')}>
          <div className="mod-icon">🏨</div>
          <div className="mod-name">Spa &amp; Resort</div>
          <div className="mod-desc">Smart Kuriftu booking &amp; personalized packages</div>
        </div>
        <div className="mod-card c-agri" onClick={() => go('agri')}>
          <div className="mod-icon">🌾</div>
          <div className="mod-name">Farmers Health</div>
          <div className="mod-desc">Seasonal health &amp; nutrition tips for agricultural workers</div>
        </div>
      </div>

      {/* SELAM BANNER */}
      <div
        onClick={() => go('selam')}
        style={{ background:'linear-gradient(135deg,var(--rose),#7a1e35)', borderRadius:'var(--radius-lg)', padding:16, cursor:'pointer', marginBottom:10 }}
      >
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <span style={{ fontSize:32 }}>🤱</span>
          <div>
            <p style={{ fontSize:16, fontWeight:600, color:'#fff', marginBottom:2 }}>Selam ሰላም — Pregnancy Companion</p>
            <p style={{ fontSize:12, color:'rgba(255,255,255,0.75)', lineHeight:1.4 }}>Tracker · Calendar · AI advice — in Amharic, for every Ethiopian woman</p>
          </div>
        </div>
      </div>

      {/* EMERGENCY BANNER */}
      <div
        onClick={() => go('emergency')}
        style={{ background:'linear-gradient(135deg,#c41a1a,#7a0a0a)', borderRadius:'var(--radius-lg)', padding:16, cursor:'pointer' }}
      >
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <span style={{ fontSize:32 }}>🚨</span>
          <div>
            <p style={{ fontSize:16, fontWeight:600, color:'#fff', marginBottom:2 }}>Pregnancy Emergency</p>
            <p style={{ fontSize:12, color:'rgba(255,255,255,0.75)', lineHeight:1.4 }}>SOS ambulance dispatch + live tracking map for subscribers</p>
          </div>
        </div>
      </div>
    </>
  );
}
