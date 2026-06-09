// Uses VITE_API_URL env var in production (Vercel), falls back to /api proxy in dev
const BASE = import.meta.env.VITE_API_URL || '';

export async function askAI(message, system = '', maxTokens = 300) {
  const res = await fetch(`${BASE}/api/ai/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, system, maxTokens }),
  });
  if (!res.ok) throw new Error('AI request failed');
  const data = await res.json();
  return data.text || '';
}

export async function authFetch(path, options = {}) {
  const token = localStorage.getItem('hakim_token');
  return fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
}
