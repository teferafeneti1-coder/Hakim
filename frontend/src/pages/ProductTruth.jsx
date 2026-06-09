import { useState } from 'react';
import { askAI } from '../utils/ai';

const SKIN_TYPES = [
  { value: '',                label: 'Your skin/hair type (optional)' },
  { value: 'oily skin',      label: 'Oily skin' },
  { value: 'dry skin',       label: 'Dry skin' },
  { value: 'sensitive skin', label: 'Sensitive skin' },
  { value: 'coily/4C hair',  label: 'Coily/4C hair' },
  { value: 'damaged/relaxed hair', label: 'Damaged/relaxed hair' },
];

const ETHIOPIAN_ALTERNATIVES = [
  { name: 'Niter kibbeh', desc: 'Spiced Ethiopian butter, excellent moisturizer' },
  { name: 'Coffee scrub', desc: 'Natural exfoliant, brightens skin' },
  { name: 'Koseret oil',  desc: 'Antimicrobial, good for scalp' },
  { name: 'Raw honey',    desc: 'Humectant, antibacterial cleanser' },
];

export default function ProductTruth({ go }) {
  const [query, setQuery]       = useState('');
  const [skinType, setSkinType] = useState('');
  const [loading, setLoading]   = useState(false);
  const [result, setResult]     = useState(null);

  async function analyzeProduct() {
    if (!query.trim()) { alert('Please enter a product name.'); return; }
    setLoading(true);
    setResult(null);
    try {
      const prompt = `Analyze the beauty/hair product "${query.trim()}"${skinType ? ' for ' + skinType : ''}. Give exactly 3 bullet points:\n1) What it claims to do\n2) Key ingredient concerns (mention any harmful or potentially harmful ingredients honestly)\n3) Honest verdict — is it worth it?\nBe direct and honest. No marketing language. Max 80 words.`;
      const text = await askAI(prompt, 'You are Hakim AI, an honest Ethiopian product safety advisor. You read ingredient lists honestly, expose harmful chemicals, and suggest Ethiopian natural alternatives. No marketing speak — only facts.', 200);
      setResult({ name: query.trim(), text });
    } catch {
      setResult({ name: query.trim(), text: 'Unable to analyze. Please check your connection and try again.' });
    }
    setLoading(false);
  }

  return (
    <>
      <div className="sec-header">
        <button className="back-btn" onClick={() => go('home')}>←</button>
        <div>
          <div className="sec-title">Product Truth</div>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>AI reads ingredients — no marketing, just facts</div>
        </div>
      </div>

      <div className="card" style={{ background: 'var(--rose2)', borderColor: '#f0b3b3', marginBottom: 14 }}>
        <p style={{ fontSize: 12, color: '#7a1e35', lineHeight: 1.5 }}>🔍 Search any beauty or hair product. Hakim AI reads the ingredient list and tells you honestly if it's good for your skin/hair type.</p>
      </div>

      <input
        id="prod-search"
        placeholder="e.g. Africhick hair cream, Dark & Lovely, Amara..."
        value={query}
        onChange={e => setQuery(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && analyzeProduct()}
      />
      <select value={skinType} onChange={e => setSkinType(e.target.value)} style={{ marginBottom: 10 }}>
        {SKIN_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
      </select>
      <button className="btn btn-rose" onClick={analyzeProduct} disabled={loading}>
        {loading ? '🔬 Analyzing...' : '🔬 Analyze this product'}
      </button>

      {result && (
        <div style={{ marginTop: 16 }} className="fade-in">
          <div className="card" style={{ marginBottom: 10 }}>
            <p style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>{result.name}</p>
            <p style={{ fontSize: 13, lineHeight: 1.7, whiteSpace: 'pre-line' }}>{result.text}</p>
          </div>
          <div className="card">
            <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--g2)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 10 }}>🌿 Ethiopian natural alternatives</p>
            {ETHIOPIAN_ALTERNATIVES.map(a => (
              <div key={a.name} style={{ fontSize: 12, lineHeight: 1.7 }}>
                🌿 <strong>{a.name}</strong> — {a.desc}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
