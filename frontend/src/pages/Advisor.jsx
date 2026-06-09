import { useState, useRef, useEffect } from 'react';
import { askAI } from '../utils/ai';

const QUICK_QUESTIONS = {
  health: [
    { icon: '🌿', text: 'I have dry skin and want to know the best Ethiopian natural moisturizers for my face.' },
    { icon: '🧘', text: 'I feel stressed and anxious. What does Ethiopian tradition suggest for mental wellbeing?' },
    { icon: '🥗', text: 'What foods in Ethiopian cuisine are best for boosting immunity and energy?' },
    { icon: '💊', text: 'Common Ethiopian herbal remedies for headache?' },
  ],
  beauty: [
    { icon: '🌿', text: 'Best Ethiopian oils for hair growth' },
    { icon: '✨', text: 'Natural skin brightening with local ingredients' },
    { icon: '💧', text: 'Dry skin routine — what ingredients to avoid?' },
    { icon: '🌸', text: 'Niter kibbeh vs shea butter — which is better for Ethiopian skin?' },
  ],
  pregnancy: [
    { icon: '🤱', text: 'Foods to avoid in first trimester in Ethiopia' },
    { icon: '🌙', text: 'Why am I so tired at week 12?' },
    { icon: '💪', text: 'Safe exercises during pregnancy' },
    { icon: '🍀', text: 'Traditional Ethiopian food that supports pregnancy' },
  ],
  nutrition: [
    { icon: '💪', text: 'High protein Ethiopian foods for muscle gain' },
    { icon: '🥗', text: 'Fasting meal plan with full nutrition' },
    { icon: '⚖️', text: 'How to lose weight eating injera and wot' },
    { icon: '🩸', text: 'Best foods for anemia — iron-rich Ethiopian meals' },
  ],
};

const SYSTEM_PROMPTS = {
  health:    'You are Hakim AI — an Ethiopian wellness advisor specializing in health. Always reference Ethiopian foods, herbs, and traditions (teff, injera, niter kibbeh, gomen, koseret, etc.). Be warm, personal, and culturally sensitive. Max 120 words.',
  beauty:    'You are Hakim AI — an Ethiopian beauty advisor. Focus on Ethiopian natural beauty ingredients (niter kibbeh, coffee scrub, honey, shea, koseret, etc.). Be warm and direct. Max 120 words.',
  mind:      'You are Hakim AI — an Ethiopian mental wellness advisor. Reference Ethiopian traditions, community values, and natural remedies for stress and mental health. Be warm and supportive. Max 120 words.',
  nutrition: 'You are Hakim AI — an Ethiopian nutrition advisor. Always mention specific Ethiopian foods and their nutritional benefits (teff, misir, gomen, ayib, injera, etc.). Be practical and direct. Max 120 words.',
  pregnancy: 'You are Hakim AI — an Ethiopian pregnancy wellness advisor. Give pregnancy-safe advice. Reference Ethiopian foods, herbs, and cultural practices. Always recommend professional care for serious symptoms. Max 120 words.',
};

const SPECIALISTS = [
  { name: 'Dr. Kidist Haile',    role: 'Dermatologist & Beauty Specialist',   rating: '★★★★★', count: '4.9 · 128 patients', status: 'online',   initials: 'DK', color: 'var(--g5)',    textColor: 'var(--g2)' },
  { name: 'Birtukan Tadesse',    role: 'Nutritionist & Wellness Coach',        rating: '★★★★☆', count: '4.7 · 84 patients',  status: 'in 2hrs',  initials: 'BT', color: 'var(--gold3)', textColor: 'var(--gold)' },
  { name: 'Dr. Tigist Alemu',    role: 'OB-GYN Specialist',                   rating: '★★★★★', count: '4.9 · 212 patients', status: 'online',   initials: 'TA', color: 'var(--rose2)', textColor: 'var(--rose)' },
  { name: 'Dr. Solomon Tadesse', role: 'General Practitioner',                 rating: '★★★★☆', count: '4.8 · 96 patients',  status: 'online',   initials: 'ST', color: 'var(--sky2)',  textColor: 'var(--sky)' },
];

export default function Advisor({ go }) {
  const [tab, setTab]     = useState('health');
  const [isPregnant, setIsPregnant] = useState(null);
  const [msgs, setMsgs]   = useState([{ role: 'ai', text: 'Selam! 🌿 I am your personal wellness advisor. Ask me anything about your health, beauty, or wellbeing — in Amharic or English. I can also connect you to a specialist near you.' }]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [quickVisible, setQuickVisible] = useState(true);
  const chatRef = useRef(null);

  useEffect(() => { chatRef.current?.scrollTo(0, chatRef.current.scrollHeight); }, [msgs, typing]);

  async function sendMessage(text) {
    if (!text?.trim()) return;
    const question = text.trim();
    setInput('');
    setQuickVisible(false);
    setMsgs(prev => [...prev, { role: 'user', text: question }]);
    setTyping(true);
    try {
      const baseSystem = SYSTEM_PROMPTS[tab] || SYSTEM_PROMPTS.health;
      const system = isPregnant
        ? baseSystem + ' This user is pregnant — always give pregnancy-safe advice and mention when something requires a doctor visit.'
        : baseSystem;
      const reply = await askAI(question, system, 250);
      setMsgs(prev => [...prev, { role: 'ai', text: reply }]);
    } catch {
      setMsgs(prev => [...prev, { role: 'ai', text: 'Selam! Please check your connection and try again.' }]);
    }
    setTyping(false);
  }

  return (
    <>
      <div className="sec-header">
        <button className="back-btn" onClick={() => go('home')}>←</button>
        <div>
          <div className="sec-title">AI Advisor</div>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>Health · Beauty · Wellness · Specialists</div>
        </div>
      </div>

      {/* Pregnancy check */}
      {isPregnant === null && (
        <div className="card" style={{ background: 'var(--rose2)', borderColor: '#f0b3b3', marginBottom: 12 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--rose)', marginBottom: 8 }}>🤰 Are you currently pregnant?</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-rose btn-sm" onClick={() => setIsPregnant(true)}>Yes, I am</button>
            <button className="btn btn-outline btn-sm" style={{ borderColor: 'var(--rose)', color: 'var(--rose)' }} onClick={() => setIsPregnant(false)}>No</button>
          </div>
        </div>
      )}

      {/* Topic pills */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
        {[['health','🌿 Health'],['beauty','✨ Beauty'],['mind','🧘 Mind'],['nutrition','🥗 Nutrition']].map(([id, label]) => (
          <button key={id} onClick={() => { setTab(id); setQuickVisible(true); }}
            style={{ display: 'inline-block', fontSize: 11, fontWeight: 500, padding: '4px 12px', borderRadius: 10, cursor: 'pointer', border: 'none', fontFamily: 'inherit',
              background: tab === id ? 'var(--g2)' : 'var(--g5)',
              color: tab === id ? '#fff' : 'var(--g2)',
            }}>
            {label}
          </button>
        ))}
      </div>

      {/* Chat area */}
      <div ref={chatRef} className="chat-wrap" style={{ maxHeight: 340, overflowY: 'auto' }}>
        {msgs.map((m, i) => (
          <div key={i} className={`msg ${m.role === 'ai' ? 'msg-ai' : 'msg-user'}`}>
            {m.role === 'ai' && <div className="aihd">🌿 Hakim AI</div>}
            <div style={{ whiteSpace: 'pre-wrap' }}>{m.text}</div>
          </div>
        ))}
        {typing && (
          <div className="msg msg-typing">
            <div className="aihd">🌿 Hakim AI</div>
            <div className="dots"><span /><span /><span /></div>
          </div>
        )}
      </div>

      {/* Quick buttons */}
      {quickVisible && (QUICK_QUESTIONS[tab] || []).length > 0 && (
        <div className="quick-wrap">
          {(QUICK_QUESTIONS[tab] || []).map(q => (
            <button key={q.text} className="qbtn" onClick={() => sendMessage(q.text)}>
              <span>{q.icon}</span>{q.text}
            </button>
          ))}
        </div>
      )}

      {/* Input row */}
      <div className="chat-input-row">
        <input
          className="chat-input"
          placeholder="Ask anything..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
        />
        <button className="send-btn" onClick={() => sendMessage(input)}>➤</button>
      </div>

      {/* Specialists */}
      <div style={{ marginTop: 20 }}>
        <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 10 }}>Or connect to a specialist</p>
        {SPECIALISTS.map(s => (
          <div key={s.name} className="card card-sm" style={{ marginBottom: 10 }}>
            <div className="spec-card">
              <div className="spec-avatar" style={{ background: s.color, color: s.textColor }}>{s.initials}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                  <p style={{ fontSize: 13, fontWeight: 600 }}>{s.name}</p>
                  <span className="pill pill-g" style={{ fontSize: 10 }}>{s.status}</span>
                </div>
                <p style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 3 }}>{s.role}</p>
                <div style={{ display: 'flex', gap: 6, fontSize: 11 }}>
                  <span className="stars">{s.rating}</span>
                  <span style={{ color: 'var(--muted)' }}>·</span>
                  <span style={{ color: 'var(--muted)' }}>{s.count}</span>
                </div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginTop: 10 }}>
              <button className="btn btn-outline btn-sm" onClick={() => alert(`Booking ${s.name}...`)}>💬 Chat</button>
              <button className="btn btn-green btn-sm" onClick={() => alert(`Calling ${s.name}...`)}>📞 Book call</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
