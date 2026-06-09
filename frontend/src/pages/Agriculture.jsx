import { useState, useRef, useEffect } from 'react';
import { askAI } from '../utils/ai';

const AGRI_SYSTEM = `You are Hakim's Farmers Health Advisor for Ethiopia. You specialize in health advice for Ethiopian agricultural workers. Always give practical, culturally relevant advice. Reference Ethiopian context, seasons (Kiremt, Bega, Belg), and traditional remedies when appropriate. Be warm, direct, and simple. Speak as if to a rural Ethiopian farmer. Max 120 words per response.`;

const QUICK_QUESTIONS = [
  { icon: '💪', text: 'My back hurts after plowing the field for 3 days. What should I do?' },
  { icon: '🐍', text: 'I think I got bitten by a snake while working. What do I do?' },
  { icon: '🥗', text: 'What foods can I eat during planting season to keep my energy up?' },
  { icon: '🤒', text: 'I have fever and chills after working in the rain. What is it?' },
];

const HEALTH_TIPS = [
  { title: '🌡️ Heat & Sun Protection (ሙቀት)', body: 'Drink at least 3–4 liters of water daily during fieldwork. Wear a wide-brimmed hat. Take shade breaks every 2 hours. Signs of heat stroke: dizziness, confusion, no sweating — seek shade and drink water immediately.' },
  { title: '💪 Back & Joint Health', body: 'Bend your knees when lifting heavy loads, not your back. Alternate sides when carrying. Stretch your lower back and legs each morning before fieldwork. Pain that does not go away needs a health worker visit.' },
  { title: '🦟 Malaria Prevention (Kiremt season)', body: 'Sleep under an insecticide-treated bed net every night. Wear long sleeves at dusk. If you have fever, chills, and headache after working in fields — visit the nearest health post within 24 hours.' },
  { title: '🌿 Traditional farmer remedies', body: 'Koseret tea for stomach pain. Rue (tena adam) for headaches. Ginger root for nausea from pesticide smell. Garlic for infections. Always also visit a health worker for serious symptoms.' },
];

const NUTRITION_TIPS = [
  { title: '🥗 Energy foods for fieldwork', body: 'Teff injera provides long-lasting energy. Shiro wot (chickpea stew) is high in protein. Ater (split peas) are iron-rich. Enset (false banana) is great for sustained energy. Start your day with at least 2–3 injera with a protein-rich wot.', highlight: true },
  { title: '💊 Common deficiencies in farm workers', body: 'Iron deficiency (anemia) is very common — eat gomen, misir, and teff daily. Vitamin A — eat carrots, sweet potato, mango during harvest. Iodine — use iodized salt always. Zinc — pumpkin seeds, sesame (sesame is widely available).' },
  { title: '🤱 Pregnant farm workers — special care', body: 'Avoid heavy lifting and chemical pesticides during pregnancy. Increase protein intake (eggs, ayib, legumes). Take iron + folic acid tablets from your health post. Rest when possible; fieldwork during late pregnancy needs careful management.' },
  { title: '💧 Hydration plan for harvest days', body: 'Morning (before work): 2 glasses water. Every hour in field: 1 glass. Lunch break: 2 glasses + tella/suwa (local beer) only after work — alcohol dehydrates during fieldwork. Evening: 2 glasses.' },
];

const SAFETY_TIPS = [
  { title: '⚠️ Pesticide safety (ፀረ-ተባይ)', body: 'Always wear gloves and a mask when applying pesticides. Do NOT eat, drink, or smoke during application. Wash hands and face immediately after. Do not apply when wind is strong. Keep children away from sprayed fields for 24–48 hours.' },
  { title: '🐍 Snake & insect bites', body: 'Wear closed shoes and thick socks when working. If bitten by a snake: stay calm, immobilize the bitten limb, do NOT cut or suck the wound — go to the nearest health center immediately. Keep the bitten area below heart level.' },
  { title: '🔪 Injury prevention', body: 'Keep tools sharp (dull tools cause more accidents from slipping). Wear protective footwear. If cut: clean with clean water, apply pressure, and visit a health post for stitches if deep.' },
  { title: '🌊 Flood season safety', body: 'Do not cross flooded rivers or streams. Be aware of waterborne diseases after floods — only drink boiled or treated water. Report unusual illness clusters (many people sick at once) to your kebele health worker.' },
];

const CALENDAR = [
  { period: 'Tir–Yekatit (Jan–Feb)', icon: '☀️', tasks: '🌾 Harvest season. Dust and chaff can irritate lungs — cover nose and mouth. High physical load — rest, eat well. Eye irritation from dust: rinse with clean water.' },
  { period: 'Megabit–Miazia (Mar–Apr)', icon: '🌱', tasks: '🌱 Planting prep. Back strain risk from land preparation. Ensure good nutrition before planting. Water sources may be low — prioritize hydration.' },
  { period: 'Ginbot–Sene (May–Jun)', icon: '🌦️', tasks: '🌦️ Short rains (Belg). Malaria risk rising. Ensure bed nets are intact. Diarrhea from contaminated water — boil all water. Skin infections from rain exposure.' },
  { period: 'Hamle–Nehase (Jul–Aug)', icon: '🌧️', tasks: '🌧️ Kiremt (main rains). Peak malaria season — use treated nets daily. Flooding risk. Respiratory infections from cold and wet. Heavy weeding work — protect back.' },
  { period: 'Meskerem–Tikimt (Sep–Oct)', icon: '🌸', tasks: '🌸 Harvest begins. Allergy season from pollen. Snake activity increases. Tick bites possible during harvest — check skin daily. Celebrate harvest — share food with community.' },
  { period: 'Hidar–Tahsas (Nov–Dec)', icon: '❄️', tasks: '❄️ Dry cold season. Pneumonia and respiratory infections. Skin cracking from dryness — use shea butter or niter kibbeh. Adequate warm food and clothing critical.' },
];

function TipCard({ title, body, highlight }) {
  return (
    <div style={{ background: highlight ? 'var(--agri2)' : 'var(--agri2)', border: `1px solid ${highlight ? '#c0d890' : '#c0d890'}`, borderRadius: 'var(--radius)', padding: 12, marginBottom: 8 }}>
      <h4 style={{ fontSize: 13, fontWeight: 600, color: 'var(--agri)', marginBottom: 4 }}>{title}</h4>
      <p style={{ fontSize: 12, color: '#4a6a10', lineHeight: 1.5 }}>{body}</p>
    </div>
  );
}

export default function Agriculture({ go }) {
  const [tab, setTab] = useState('health');
  const [msgs, setMsgs] = useState([{
    role: 'ai',
    text: 'Selam! I\'m here to answer your health questions as an Ethiopian farmer. Ask me about injuries, seasonal illnesses, nutrition, pesticide safety, or anything else related to your work and health.',
  }]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => { chatRef.current?.scrollTo(0, chatRef.current.scrollHeight); }, [msgs, typing]);

  async function agriChat(preset) {
    const msg = preset || input.trim();
    if (!msg) return;
    if (!preset) setInput('');
    setMsgs(prev => [...prev, { role: 'user', text: msg }]);
    setTyping(true);
    try {
      const reply = await askAI(msg, AGRI_SYSTEM, 200);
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
          <div className="sec-title">Farmers Health ሰብሳቢ</div>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>Seasonal health for Ethiopian agricultural workers</div>
        </div>
      </div>

      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg,var(--agri),#3a5010)', borderRadius: 'var(--radius-lg)', padding: 18, marginBottom: 14, color: '#fff' }}>
        <span style={{ display: 'inline-block', fontSize: 10, fontWeight: 600, padding: '3px 8px', borderRadius: 8, background: 'var(--agri)', color: '#fff', marginBottom: 8 }}>🌧️ Kiremt (Rainy Season)</span>
        <p style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 22, color: '#fff', margin: '8px 0 4px' }}>Stay Strong in the Field</p>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', lineHeight: 1.5 }}>Health, nutrition, and safety advice tailored for Ethiopian farmers and agricultural workers — in every season.</p>
      </div>

      {/* Tabs */}
      <div className="tab-bar">
        {[['health','💪 Health Tips'],['nutrition','🥗 Nutrition'],['safety','⛑️ Safety'],['calendar','📅 Farm Calendar'],['chat','🤖 AI Advisor']].map(([id, label]) => (
          <button key={id} className={`tab-btn${tab === id ? ' on' : ''}`} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {/* Health Tips */}
      {tab === 'health' && HEALTH_TIPS.map(t => <TipCard key={t.title} {...t} />)}

      {/* Nutrition */}
      {tab === 'nutrition' && NUTRITION_TIPS.map(t => <TipCard key={t.title} {...t} />)}

      {/* Safety */}
      {tab === 'safety' && SAFETY_TIPS.map(t => <TipCard key={t.title} {...t} />)}

      {/* Farm Calendar */}
      {tab === 'calendar' && (
        <>
          <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 12 }}>Ethiopian farming calendar — health priorities each season</p>
          {CALENDAR.map(c => (
            <div key={c.period} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 12, marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontWeight: 600 }}>{c.period}</span>
                <span style={{ fontSize: 20 }}>{c.icon}</span>
              </div>
              <p style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{c.tasks}</p>
            </div>
          ))}
        </>
      )}

      {/* AI Chat */}
      {tab === 'chat' && (
        <>
          <div ref={chatRef} className="chat-wrap" style={{ maxHeight: 340, overflowY: 'auto', minHeight: 180 }}>
            {msgs.map((m, i) => (
              <div key={i} className={`msg ${m.role === 'ai' ? 'msg-ai' : 'msg-user'}`}>
                {m.role === 'ai' && <div className="aihd">🌾 Hakim Farmers Advisor</div>}
                <div style={{ whiteSpace: 'pre-wrap' }}>{m.text}</div>
              </div>
            ))}
            {typing && (
              <div className="msg msg-typing">
                <div className="aihd">🌾 Hakim Farmers Advisor</div>
                <div className="dots"><span /><span /><span /></div>
              </div>
            )}
          </div>

          <div className="quick-wrap">
            {QUICK_QUESTIONS.map(q => (
              <button key={q.text} className="qbtn" onClick={() => agriChat(q.text)}>
                <span>{q.icon}</span>{q.text}
              </button>
            ))}
          </div>

          <div className="chat-input-row">
            <input
              className="chat-input"
              id="agri-input"
              placeholder="Ask anything about your health..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && agriChat()}
            />
            <button className="send-btn" onClick={() => agriChat()} style={{ background: 'var(--agri)' }}>➤</button>
          </div>
        </>
      )}
    </>
  );
}
