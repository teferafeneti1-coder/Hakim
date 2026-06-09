import { useState } from 'react';

const BASE = import.meta.env.VITE_API_URL || '';

export default function Login({ onLogin }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (mode === 'register') {
      if (!form.name || !form.email || !form.password) { setError('All fields required.'); return; }
      if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
      if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    } else {
      if (!form.email || !form.password) { setError('Email and password required.'); return; }
    }
    setLoading(true);
    try {
      const res = await fetch(`${BASE}${mode === 'login' ? '/api/auth/login' : '/api/auth/register'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mode === 'login'
          ? { email: form.email, password: form.password }
          : { name: form.name, email: form.email, password: form.password }
        ),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.message || 'Something went wrong.'); setLoading(false); return; }
      localStorage.setItem('hakim_token', data.token);
      localStorage.setItem('hakim_user', JSON.stringify(data.user));
      onLogin(data.user);
    } catch {
      setError('Network error. Please check your connection.');
    }
    setLoading(false);
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ background: 'var(--g1)', padding: '40px 20px 32px', textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, background: 'var(--gold)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, margin: '0 auto 12px' }}>🌿</div>
        <div style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 36, color: '#fff', letterSpacing: '0.03em' }}>Hakim</div>
        <div style={{ fontSize: 14, color: 'var(--g4)', marginTop: 2 }}>ሃኪም</div>
        <div style={{ fontSize: 11, color: 'var(--g4)', marginTop: 8, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Ethiopian Wellness Super-App</div>
      </div>

      {/* Form card */}
      <div style={{ flex: 1, padding: '24px 20px', maxWidth: 420, width: '100%', margin: '0 auto' }}>
        <div className="card" style={{ marginBottom: 0 }}>
          {/* Toggle */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, background: 'var(--g5)', borderRadius: 'var(--radius-sm)', padding: 4, marginBottom: 20 }}>
            <button onClick={() => { setMode('login'); setError(''); }}
              style={{ padding: '8px', borderRadius: 6, border: 'none', cursor: 'pointer', fontFamily: 'Outfit,sans-serif', fontSize: 13, fontWeight: 600, transition: 'all 0.2s',
                background: mode === 'login' ? '#fff' : 'transparent',
                color: mode === 'login' ? 'var(--g2)' : 'var(--muted)',
                boxShadow: mode === 'login' ? '0 1px 4px rgba(0,0,0,0.1)' : 'none'
              }}>Sign In</button>
            <button onClick={() => { setMode('register'); setError(''); }}
              style={{ padding: '8px', borderRadius: 6, border: 'none', cursor: 'pointer', fontFamily: 'Outfit,sans-serif', fontSize: 13, fontWeight: 600, transition: 'all 0.2s',
                background: mode === 'register' ? '#fff' : 'transparent',
                color: mode === 'register' ? 'var(--g2)' : 'var(--muted)',
                boxShadow: mode === 'register' ? '0 1px 4px rgba(0,0,0,0.1)' : 'none'
              }}>Create Account</button>
          </div>

          <form onSubmit={submit}>
            {mode === 'register' && (
              <>
                <label className="flabel">Full Name</label>
                <input type="text" placeholder="e.g. Tigist Haile" value={form.name} onChange={e => set('name', e.target.value)} />
              </>
            )}
            <label className="flabel">Email</label>
            <input type="email" placeholder="your@email.com" value={form.email} onChange={e => set('email', e.target.value)} />
            <label className="flabel">Password</label>
            <input type="password" placeholder="••••••••" value={form.password} onChange={e => set('password', e.target.value)} />
            {mode === 'register' && (
              <>
                <label className="flabel">Confirm Password</label>
                <input type="password" placeholder="••••••••" value={form.confirm} onChange={e => set('confirm', e.target.value)} />
              </>
            )}

            {error && (
              <div style={{ background: 'var(--emergency2)', border: '1px solid #f0b3b3', borderRadius: 'var(--radius-sm)', padding: '10px 12px', fontSize: 13, color: 'var(--emergency)', marginBottom: 10 }}>
                ⚠️ {error}
              </div>
            )}

            <button type="submit" className="btn btn-green" disabled={loading} style={{ marginTop: 4 }}>
              {loading ? '⏳ Please wait...' : mode === 'login' ? '🌿 Sign In' : '✨ Create Account'}
            </button>
          </form>

          <p style={{ fontSize: 11, color: 'var(--muted)', textAlign: 'center', marginTop: 16, lineHeight: 1.5 }}>
            Your health data is private and encrypted. 🔒<br />
            By continuing, you agree to Hakim&apos;s wellness guidelines.
          </p>
        </div>
      </div>
    </div>
  );
}
