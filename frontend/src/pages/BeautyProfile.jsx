import { useState } from 'react';
import { askAI } from '../utils/ai';

export default function BeautyProfile({ go }) {
  const [skinType, setSkinType]   = useState('oily');
  const [concern, setConcern]     = useState('acne');
  const [pregnant, setPregnant]   = useState('no');
  const [loading, setLoading]     = useState(false);
  const [result, setResult]       = useState(null);

  async function generateRoutine() {
    setLoading(true);
    setResult(null);
    try {
      const prompt = `Create a brief Ethiopian beauty routine for: ${skinType} skin, main concern: ${concern}, ${pregnant === 'yes' ? 'PREGNANT — only safe ingredients' : pregnant === 'postpartum' ? 'postpartum' : 'not pregnant'}. Give a MORNING routine and a NIGHT routine using Ethiopian ingredients (niter kibbeh, coffee scrub, honey, shea butter, koseret oil, black castor oil, rose water, etc.). Format clearly with "MORNING:" and "NIGHT:" labels. Max 100 words total.`;
      const text = await askAI(prompt, 'You are Hakim AI, an Ethiopian beauty advisor. Focus on Ethiopian natural ingredients. Be practical and culturally relevant. For pregnant users, only suggest safe ingredients.', 250);

      // Split into morning/night
      const lowerText = text.toLowerCase();
      const nightIdx = lowerText.search(/night[:\s]/);
      let morning = text, night = '';
      if (nightIdx > -1) {
        morning = text.slice(0, nightIdx).replace(/morning[:\s]*/i, '').trim();
        night   = text.slice(nightIdx).replace(/night[:\s]*/i, '').trim();
      }
      setResult({ morning, night });
    } catch {
      setResult({
        morning: 'Wash with mild honey soap · Apply rose water toner · Niter kibbeh as moisturizer · Shea butter SPF protection',
        night:   'Coffee scrub twice weekly · Black castor oil before bed · Apply niter kibbeh or shea butter as night moisturizer',
      });
    }
    setLoading(false);
  }

  return (
    <>
      <div className="sec-header">
        <button className="back-btn" onClick={() => go('home')}>←</button>
        <div>
          <div className="sec-title">Beauty Profile</div>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>AI-generated Ethiopian beauty routine</div>
        </div>
      </div>

      {!result ? (
        <>
          <label className="flabel">Skin type</label>
          <select value={skinType} onChange={e => setSkinType(e.target.value)}>
            <option value="oily">Oily</option>
            <option value="dry">Dry</option>
            <option value="combination">Combination</option>
            <option value="sensitive">Sensitive</option>
          </select>

          <label className="flabel">Main skin concern</label>
          <select value={concern} onChange={e => setConcern(e.target.value)}>
            <option value="acne">Acne</option>
            <option value="pigmentation">Dark spots</option>
            <option value="glow">Glow</option>
            <option value="aging">Anti-aging</option>
          </select>

          <label className="flabel">Are you pregnant?</label>
          <select value={pregnant} onChange={e => setPregnant(e.target.value)}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
            <option value="postpartum">Postpartum</option>
          </select>

          <button className="btn btn-green" onClick={generateRoutine} disabled={loading}>
            {loading ? '✨ Generating...' : '✨ Generate my routine'}
          </button>
        </>
      ) : (
        <>
          <button className="btn btn-outline btn-sm" style={{ marginBottom: 12 }} onClick={() => setResult(null)}>
            Edit profile
          </button>

          <div className="card" style={{ marginBottom: 10 }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--g2)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 8 }}>☀️ Morning routine</p>
            <p style={{ fontSize: 13, lineHeight: 1.7, whiteSpace: 'pre-line' }}>{result.morning}</p>
          </div>

          <div className="card">
            <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--purple)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 8 }}>🌙 Night routine</p>
            <p style={{ fontSize: 13, lineHeight: 1.7, whiteSpace: 'pre-line' }}>
              {result.night || 'Apply niter kibbeh or shea butter as night moisturizer. Use coffee scrub twice weekly.'}
            </p>
          </div>
        </>
      )}
    </>
  );
}
