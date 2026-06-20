import { useState } from 'react';

const BASE = import.meta.env.VITE_API_URL || '';

export default function Login({ onLogin }) {
  const [mode, setMode]     = useState('login');
  const [form, setForm]     = useState({ name:'', email:'', password:'', confirm:'' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  async function submit(e) {
    e.preventDefault(); setError('');
    if (mode === 'register') {
      if (!form.name || !form.email || !form.password) { setError('All fields are required.'); return; }
      if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
      if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    } else {
      if (!form.email || !form.password) { setError('Email and password required.'); return; }
    }
    setLoading(true);
    try {
      const res = await fetch(`${BASE}${mode === 'login' ? '/api/auth/login' : '/api/auth/register'}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mode === 'login'
          ? { email: form.email, password: form.password }
          : { name: form.name, email: form.email, password: form.password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.message || 'Something went wrong.'); setLoading(false); return; }
      localStorage.setItem('hakim_token', data.token);
      localStorage.setItem('hakim_user', JSON.stringify(data.user));
      onLogin(data.user);
    } catch { setError('Network error. Please check your connection.'); }
    setLoading(false);
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface-2)', display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <div className="login-header">
        <div className="login-logo-mark">H</div>
        <div className="login-wordmark">Hakim Bet</div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 4, letterSpacing: '0.06em' }}>ሃኪም ቤት</div>
        <div className="login-sub">Clinical AI Wellness · Ethiopia</div>
      </div>

      {/* Form */}
      <div style={{ flex: 1, padding: '28px 20px', maxWidth: 420, width: '100%', margin: '0 auto' }}>

        {/* Mode toggle */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          border: '1px solid var(--border)', borderRadius: 'var(--r-md)',
          overflow: 'hidden', marginBottom: 24,
        }}>
          {[['login','Sign In'],['register','Create Account']].map(([m, label]) => (
            <button key={m} onClick={() => { setMode(m); setError(''); }} style={{
              padding: '10px', border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font)', fontSize: 12, fontWeight: 700,
              transition: 'all 0.15s', letterSpacing: '0.02em',
              background: mode === m ? 'var(--accent)' : 'var(--surface)',
              color: mode === m ? '#fff' : 'var(--ink-3)',
            }}>{label}</button>
          ))}
        </div>

        <form onSubmit={submit}>
          {mode === 'register' && (
            <>
              <label className="flabel">Full Name</label>
              <input type="text" placeholder="e.g. Tigist Haile" value={form.name} onChange={e => set('name', e.target.value)} />
            </>
          )}
          <label className="flabel">Email Address</label>
          <input type="email" placeholder="your@email.com" value={form.email} onChange={e => set('email', e.target.value)} />
          <label className="flabel">Password</label>
          <input type="password" placeholder="Min. 6 characters" value={form.password} onChange={e => set('password', e.target.value)} />
          {mode === 'register' && (
            <>
              <label className="flabel">Confirm Password</label>
              <input type="password" placeholder="Repeat password" value={form.confirm} onChange={e => set('confirm', e.target.value)} />
            </>
          )}

          {error && (
            <div style={{
              background: 'var(--danger-2)', border: '1px solid var(--danger-3)',
              borderRadius: 'var(--r)', padding: '10px 12px',
              fontSize: 12, color: 'var(--danger)', marginBottom: 12,
              display: 'flex', alignItems: 'flex-start', gap: 8,
            }}>
              <span>⚠</span> {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: 4 }}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p style={{ fontSize: 11, color: 'var(--ink-4)', textAlign: 'center', marginTop: 20, lineHeight: 1.6 }}>
          Your health data is encrypted and private. 🔒<br />
          By continuing you agree to Hakim Bet's clinical guidelines.
        </p>
      </div>
    </div>
  );
}
