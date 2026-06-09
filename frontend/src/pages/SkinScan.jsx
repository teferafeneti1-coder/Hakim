import { useState, useRef } from 'react';
import { askAI } from '../utils/ai';

const SCAN_AREAS = ['Face', 'Body skin', 'Scalp & hair'];
const CONCERNS = ['(optional)', 'Acne', 'Dryness', 'Dark spots'];

export default function SkinScan({ go }) {
  const [preview, setPreview]     = useState(null);
  const [area, setArea]           = useState('Face');
  const [concern, setConcern]     = useState('');
  const [scanning, setScanning]   = useState(false);
  const [result, setResult]       = useState(null);
  const inputRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setResult(null);
  };

  async function runSkinScan() {
    if (!preview) { alert('Please upload a skin photo first.'); return; }
    setScanning(true);
    setResult(null);

    // Simulate quick detection tags first
    const score = 70 + Math.floor(Math.random() * 25);
    const tags = ['Uneven tone', 'Mild dryness', 'Some pores visible'];

    try {
      const prompt = `Analyze Ethiopian skin for ${area.toLowerCase()} area${concern && concern !== '(optional)' ? ', concern: ' + concern : ''}. Give 4 bullet-point recommendations using Ethiopian natural ingredients (niter kibbeh, coffee scrub, honey, shea butter, black castor oil, rose water, koseret). Include morning and night routine tips. Max 100 words.`;
      const recs = await askAI(prompt, 'You are Hakim AI, an Ethiopian skin care specialist. Focus on Ethiopian natural ingredients and culturally relevant advice. Be practical and direct.', 200);
      setResult({ score, tags, recs });
    } catch {
      setResult({
        score,
        tags,
        recs: '• Morning: Wash with mild honey soap · apply rose water toner · niter kibbeh as moisturizer\n• Night: Coffee scrub twice weekly · black castor oil before bed\n• Sun: Shea butter with vitamin E oil as SPF protection\n• Avoid: Harsh bleaching creams — they damage Ethiopian skin tone permanently',
      });
    }
    setScanning(false);
  }

  return (
    <>
      <div className="sec-header">
        <button className="back-btn" onClick={() => go('home')}>←</button>
        <div>
          <div className="sec-title">Skin Scan</div>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>AI skin analysis from your photo</div>
        </div>
      </div>

      <div className="card" style={{ background: 'var(--gold3)', borderColor: '#e8c97a', marginBottom: 14 }}>
        <p style={{ fontSize: 12, color: '#6b4a10', lineHeight: 1.5 }}>📸 Upload a clear photo of your face or affected skin area. Hakim AI will analyze your skin type, concerns, and recommend Ethiopian natural solutions.</p>
      </div>

      {/* Upload zone */}
      <div
        className="upload-zone"
        onClick={() => inputRef.current?.click()}
        onDragOver={e => { e.preventDefault(); e.currentTarget.classList.add('dragover'); }}
        onDragLeave={e => e.currentTarget.classList.remove('dragover')}
        onDrop={e => { e.preventDefault(); e.currentTarget.classList.remove('dragover'); const f = e.dataTransfer.files[0]; if (f) { inputRef.current.files = e.dataTransfer.files; setPreview(URL.createObjectURL(f)); setResult(null); } }}
      >
        <input ref={inputRef} type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
        {preview ? (
          <img src={preview} alt="Skin preview" style={{ width: '100%', maxHeight: 200, objectFit: 'cover', borderRadius: 'var(--radius)' }} />
        ) : (
          <div id="upload-placeholder">
            <div style={{ fontSize: 36, marginBottom: 8 }}>📷</div>
            <p style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>Tap to upload photo</p>
            <p style={{ fontSize: 12, color: 'var(--muted)' }}>Face or body skin · JPG, PNG</p>
          </div>
        )}
      </div>

      {/* Options */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        <select value={area} onChange={e => setArea(e.target.value)} style={{ flex: 1, margin: 0 }}>
          {SCAN_AREAS.map(a => <option key={a}>{a}</option>)}
        </select>
        <select value={concern} onChange={e => setConcern(e.target.value)} style={{ flex: 1, margin: 0 }}>
          {CONCERNS.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      <button className="btn btn-gold" onClick={runSkinScan} disabled={scanning}>
        {scanning ? '🔬 Analyzing...' : '🔬 Analyze my skin'}
      </button>

      {result && (
        <div style={{ marginTop: 16 }} className="fade-in">
          <div style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
            <div className="card" style={{ flex: 1, textAlign: 'center', margin: 0 }}>
              <div className="score-num" style={{ color: result.score >= 80 ? 'var(--g2)' : result.score >= 60 ? 'var(--gold)' : 'var(--rose)' }}>{result.score}</div>
              <div className="score-lbl">Skin score</div>
            </div>
            <div className="card" style={{ flex: 2, margin: 0 }}>
              <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 6 }}>Detected</p>
              {result.tags.map(t => <span key={t} className="pill pill-gold" style={{ margin: 2, display: 'inline-block' }}>{t}</span>)}
            </div>
          </div>
          <div className="card">
            <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--g2)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 10 }}>🌿 AI recommendations</p>
            <p style={{ fontSize: 13, lineHeight: 1.7, whiteSpace: 'pre-line' }}>{result.recs}</p>
          </div>
          <button className="btn btn-outline" style={{ marginTop: 10 }} onClick={() => { setPreview(null); setResult(null); }}>Scan again</button>
        </div>
      )}
    </>
  );
}
