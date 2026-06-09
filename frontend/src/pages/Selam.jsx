import { useState, useRef } from 'react';
import { askAI } from '../utils/ai';

const BASE = import.meta.env.VITE_API_URL || '';

const PHASES = [
  { name:'Menstrual Phase',   range:[1,5],  cls:'menstrual',  icon:'🩸', desc:'Your body sheds the uterine lining. Rest and eat iron-rich foods — gomen, misir, teff. Avoid cold foods per Ethiopian tradition. Use heat for cramps.', tip:'🌿 Drink warm koseret tea to ease cramps. Rest is healing.' },
  { name:'Follicular Phase',  range:[6,13], cls:'follicular',  icon:'🌱', desc:'Estrogen rises. Energy increases. Your body prepares a new egg. Good time for new projects.', tip:'🌾 This is the best time to start new healthy habits — your energy supports it.' },
  { name:'Ovulation Phase',   range:[14,16],cls:'ovulation',   icon:'🥚', desc:'Peak fertility. You may feel your most confident and energetic. Cervical mucus is clear and stretchy.', tip:'💧 Stay hydrated. If trying to conceive, this is your window.' },
  { name:'Luteal Phase',      range:[17,28],cls:'luteal',      icon:'🌙', desc:'Progesterone rises. You may experience PMS symptoms — mood changes, bloating, fatigue. Be gentle with yourself.', tip:'🧘 Practice self-care. Eat magnesium-rich foods (sesame, pumpkin seeds). Limit caffeine.' },
];

const WEEK_DATA = {
  1:  { title:'Week 1–4 — The beginning',       trimester:1, baby:'Fertilization and implantation. Baby is a tiny cluster of cells.', nutrition:'Folic acid critical — eat misir, gomen, and teff daily.', beauty:'Start using niter kibbeh on your belly. Avoid retinol.', mind:'Start prenatal vitamins if planning.' },
  8:  { title:'Week 8 — Tiny heartbeat',         trimester:1, baby:'About the size of a raspberry. Heart is beating!', nutrition:'Combat nausea with ginger tea, small frequent meals.', beauty:'Switch to gentle, fragrance-free products.', mind:'Morning sickness is very common. Rest and ask for help.' },
  12: { title:'Week 12 — End of first trimester', trimester:1, baby:'About 6cm long. All major organs formed. Miscarriage risk drops.', nutrition:'Eat small frequent meals. Continue folic acid.', beauty:'Safe to use mild moisturizers.', mind:'Many women share their news now.' },
  20: { title:'Week 20 — Halfway there! 🎉',     trimester:2, baby:'About the size of a banana (~25cm). Can hear your voice.', nutrition:'Increase iron with misir wot, gomen, and teff.', beauty:'Massage niter kibbeh or shea butter on belly daily.', mind:'You may feel kicks soon! Share this joy.' },
  28: { title:'Week 28 — Third trimester begins', trimester:3, baby:'About the size of an eggplant. Eyes are opening and closing.', nutrition:'Increase calcium — ayib, milk, and leafy greens every day.', beauty:'Stay hydrated. Coconut oil for itchy belly.', mind:'Start preparing for birth. Visit your nearest health facility.' },
  36: { title:'Week 36 — Almost ready!',          trimester:3, baby:'Baby is getting into position.', nutrition:'Eat light, frequent meals. Drink plenty of water.', beauty:'Perineal massage with olive oil helps prepare for birth.', mind:'Pack your hospital bag. Know your nearest maternity number.' },
  40: { title:'Week 40 — Your due date',          trimester:3, baby:'Fully formed and ready. Average size 3–4kg.', nutrition:'Eat dates (timri) — they help with labor. Stay hydrated.', beauty:'Rest as much as possible. Light walks can start labor.', mind:'Any time now. Stay calm. Ethiopian mothers are resilient.' },
};

const CHECKUPS = {
  8:'First prenatal visit — blood tests, urine, blood pressure, ultrasound',
  12:'Nuchal translucency scan — genetic screening',
  16:'Routine checkup — fundal height, blood pressure, urine',
  20:"Anomaly scan — detailed ultrasound of baby's organs",
  24:'Glucose tolerance test — check for gestational diabetes',
  28:'Blood tests — anemia, Rh factor, blood pressure',
  32:'Growth scan — baby size and position',
  36:'Group B strep test — weekly checkups begin',
  38:'Weekly checkups — cervix check, baby position',
  40:'Weekly checkups — discuss induction if overdue',
};

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export default function Selam({ go }) {
  const [tab, setTab]       = useState('tracker');
  const [profile, setProfile] = useState(null);
  const [form, setForm]     = useState({ type:'pregnancy', name:'', lmp:'', dueDate:'', periodStart:'', cycleLen:28, periodDur:5 });
  const [week, setWeek]     = useState(20);
  const [calYear, setCalYear] = useState(new Date().getFullYear());
  const [calMonth, setCalMonth] = useState(new Date().getMonth());
  const [calEvent, setCalEvent] = useState(null);
  const [symptoms, setSymptoms] = useState([]);
  const [flow, setFlow]     = useState('');
  const today = new Date();

  // ── Save profile ─────────────────────────────────────────
  async function saveProfile() {
    const p = { ...form };
    setProfile(p);
    if (p.lmp) {
      const days = Math.floor((today - new Date(p.lmp)) / 86400000);
      setWeek(Math.max(1, Math.min(42, Math.floor(days / 7))));
    }
    // Save to backend
    try {
      const token = localStorage.getItem('hakim_token');
      const userData = JSON.parse(localStorage.getItem('hakim_user') || '{}');
      if (userData.id && p.lmp) {
        await fetch(`${BASE}/api/pregnancy`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({
            userId: userData.id,
            lastMenstrualPeriod: p.lmp,
            dueDate: p.dueDate || null,
            notes: `Tracking type: ${p.type}`,
          }),
        });
      }
    } catch { /* fail silently */ }
  }

  // ── Log symptoms ──────────────────────────────────────────
  async function logSymptoms() {
    const today_ = new Date().toLocaleDateString('en-ET');
    alert(`✅ Logged for ${today_}:\n${flow ? 'Flow: ' + flow : 'No period today'}${symptoms.length ? '\nSymptoms: ' + symptoms.join(', ') : ''}\n\nAdded to your calendar. 🗓️`);
    setSymptoms([]);
    setFlow('');
    try {
      const token = localStorage.getItem('hakim_token');
      const userData = JSON.parse(localStorage.getItem('hakim_user') || '{}');
      if (userData.id) {
        await fetch(`${BASE}/api/cycle`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({
            userId: userData.id,
            startDate: new Date(),
            cycleLength: cycleLen,
            notes: `Flow: ${flow || 'none'}. Symptoms: ${symptoms.join(', ')}`,
          }),
        });
      }
    } catch { /* fail silently */ }
  }

  // ── Phase helpers ─────────────────────────────────────────
  function getDayOfCycle() {
    if (!profile?.periodStart) return 8;
    const diff = Math.floor((today - new Date(profile.periodStart)) / 86400000);
    return (diff % (profile.cycleLen || 28)) + 1;
  }
  const dayOfCycle = getDayOfCycle();
  const cycleLen   = profile?.cycleLen || 28;
  const currentPhase = PHASES.find(p => dayOfCycle >= p.range[0] && dayOfCycle <= p.range[1]) || PHASES[3];

  // ── Week data ─────────────────────────────────────────────
  function getWeekData(w) {
    const key = Object.keys(WEEK_DATA).reverse().find(k => w >= parseInt(k)) || '1';
    return WEEK_DATA[key];
  }
  const wd = getWeekData(week);
  const pct = Math.round((week / 40) * 100);

  // ── Calendar ──────────────────────────────────────────────
  function calDays() {
    const firstDay = new Date(calYear, calMonth, 1).getDay();
    const total    = new Date(calYear, calMonth + 1, 0).getDate();
    const pDays    = new Set(), fDays = new Set(), oDays = new Set(), due = new Set();
    const base     = profile?.periodStart || profile?.lmp;
    if (base) {
      const bd = new Date(base);
      const cl = profile?.cycleLen || 28;
      const pd = profile?.periodDur || 5;
      for (let c = -1; c <= 3; c++) {
        const cs = new Date(bd.getTime() + c * cl * 86400000);
        for (let d = 0; d < pd; d++) {
          const dt = new Date(cs.getTime() + d * 86400000);
          if (dt.getFullYear() === calYear && dt.getMonth() === calMonth) pDays.add(dt.getDate());
        }
        const ov = new Date(cs.getTime() + (cl - 14) * 86400000);
        if (ov.getFullYear() === calYear && ov.getMonth() === calMonth) oDays.add(ov.getDate());
        for (let f = -2; f <= 2; f++) {
          const fd = new Date(ov.getTime() + f * 86400000);
          if (fd.getFullYear() === calYear && fd.getMonth() === calMonth) fDays.add(fd.getDate());
        }
      }
      if (profile?.lmp) {
        const dd = new Date(new Date(profile.lmp).getTime() + 280 * 86400000);
        if (dd.getFullYear() === calYear && dd.getMonth() === calMonth) due.add(dd.getDate());
      }
    }
    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push({ empty: true });
    for (let d = 1; d <= total; d++) {
      const isTod = d === today.getDate() && calMonth === today.getMonth() && calYear === today.getFullYear();
      cells.push({ d, isTod, isDue: due.has(d), isOv: oDays.has(d), isFert: fDays.has(d), isPer: pDays.has(d) });
    }
    return cells;
  }

  function calCls(c) {
    if (c.isTod) return 'cal-day today';
    if (c.isDue) return 'cal-day due-date';
    if (c.isOv)  return 'cal-day ovulation';
    if (c.isFert)return 'cal-day fertile';
    if (c.isPer) return 'cal-day period';
    return 'cal-day';
  }

  function onDayClick(c) {
    if (c.empty) return;
    if (c.isTod)  setCalEvent({ title:`${MONTHS_SHORT[calMonth]} ${c.d} — Today 📍`, desc:'Your current day. Log your symptoms in the Period tracker tab.' });
    else if (c.isDue)  setCalEvent({ title:`${MONTHS_SHORT[calMonth]} ${c.d} — Due Date 🎉`, desc:'Your baby is expected around this date. Have your hospital bag ready.' });
    else if (c.isOv)   setCalEvent({ title:`${MONTHS_SHORT[calMonth]} ${c.d} — Ovulation 🥚`, desc:'Your most fertile day. Highest chance of conception.' });
    else if (c.isFert) setCalEvent({ title:`${MONTHS_SHORT[calMonth]} ${c.d} — Fertile Window 🌸`, desc:'You are in your fertile window. Great time if trying to conceive.' });
    else if (c.isPer)  setCalEvent({ title:`${MONTHS_SHORT[calMonth]} ${c.d} — Period 🩸`, desc:'Menstrual period expected. Rest well and eat iron-rich foods.' });
    else setCalEvent(null);
  }

  function calNav(dir) {
    let m = calMonth + dir, y = calYear;
    if (m > 11) { m = 0; y++; }
    if (m < 0)  { m = 11; y--; }
    setCalMonth(m); setCalYear(y);
  }

  // ── Symptom toggle ────────────────────────────────────────
  function toggleSymptom(s) {
    setSymptoms(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  }

  // ── Status text ───────────────────────────────────────────
  function statusText() {
    if (!profile) return '';
    if (profile.lmp) {
      const days = Math.floor((today - new Date(profile.lmp)) / 86400000);
      const w = Math.max(1, Math.min(42, Math.floor(days / 7)));
      const dd = new Date(new Date(profile.lmp).getTime() + 280 * 86400000);
      return `🤱 ${profile.name}'s pregnancy — Week ${w} of 40\nDue date: ${dd.toLocaleDateString('en-ET',{month:'long',day:'numeric',year:'numeric'})}`;
    }
    if (profile.periodStart) {
      const next = new Date(new Date(profile.periodStart).getTime() + cycleLen * 86400000 * Math.ceil((today - new Date(profile.periodStart)) / (cycleLen * 86400000)));
      return `🌸 ${profile.name}'s cycle — Day ${dayOfCycle} of ${cycleLen}\nNext period: ~${next.toLocaleDateString('en-ET',{month:'short',day:'numeric'})}`;
    }
    return '';
  }

  const cycleTipsMap = {
    menstrual: '• Drink warm koseret tea for cramps\n• Eat gomen and misir for iron\n• Rest and avoid cold bathing\n• Apply niter kibbeh to lower abdomen for warmth',
    follicular:'• Eat eggs and ayib for protein\n• Good time for exercise\n• Teff injera gives sustained energy\n• Start health goals now — energy is high',
    ovulation: '• Dates and honey support fertility\n• Avoid smoking and alcohol completely\n• Folic acid and iron are critical\n• Track discharge changes',
    luteal:    '• Reduce salt (causes bloating)\n• Eat sesame and pumpkin seeds (magnesium)\n• Limit coffee — worsens cramps\n• Warm eucalyptus baths for mood relief',
  };

  return (
    <>
      <div className="sec-header">
        <button className="back-btn" onClick={() => go('home')}>←</button>
        <div>
          <div className="sec-title">Selam ሰላም</div>
          <div style={{ fontSize:11, color:'var(--muted)' }}>Pregnancy &amp; Women's Health Companion</div>
        </div>
      </div>

      {/* TAB BAR */}
      <div className="tab-bar">
        {[['tracker','📅 Tracker'],['pregnancy','🤱 Pregnancy'],['period','🌸 Period'],['calendar','🗓️ Calendar']].map(([id,label]) => (
          <button key={id} className={`tab-btn${tab===id?' on':''}`} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {/* ── TRACKER TAB ─────────────────────────────────────── */}
      {tab === 'tracker' && (
        <>
          <div className="selam-hero">
            <p style={{ fontSize:10, textTransform:'uppercase', letterSpacing:'.1em', color:'rgba(255,255,255,0.6)', marginBottom:6 }}>✦ Your Hakim Companion</p>
            <p style={{ fontFamily:'Cormorant Garamond,serif', fontSize:22, color:'#fff', marginBottom:4 }}>Track your journey</p>
            <p style={{ fontSize:12, color:'rgba(255,255,255,0.7)', lineHeight:1.5 }}>Set up your profile to get personalized advice, reminders, and the full calendar.</p>
          </div>

          {!profile ? (
            <>
              <label className="flabel">What are you tracking?</label>
              <select value={form.type} onChange={e => setForm({...form, type:e.target.value})}>
                <option value="pregnancy">I am pregnant</option>
                <option value="period">Menstruation cycle</option>
                <option value="both">Both / trying to conceive</option>
              </select>

              {form.type !== 'period' && (
                <>
                  <label className="flabel">Your last period date (LMP)</label>
                  <input type="date" value={form.lmp} onChange={e => setForm({...form, lmp:e.target.value})} />
                  <label className="flabel">Expected due date (if known)</label>
                  <input type="date" value={form.dueDate} onChange={e => setForm({...form, dueDate:e.target.value})} />
                </>
              )}
              {form.type !== 'pregnancy' && (
                <>
                  <label className="flabel">First day of last period</label>
                  <input type="date" value={form.periodStart} onChange={e => setForm({...form, periodStart:e.target.value})} />
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
                    <div><label className="flabel">Cycle length</label><input type="number" placeholder="28" style={{ margin:0 }} value={form.cycleLen} onChange={e => setForm({...form, cycleLen:+e.target.value})} /></div>
                    <div><label className="flabel">Period duration</label><input type="number" placeholder="5" style={{ margin:0 }} value={form.periodDur} onChange={e => setForm({...form, periodDur:+e.target.value})} /></div>
                  </div>
                </>
              )}
              <label className="flabel">Your name</label>
              <input type="text" placeholder="e.g. Tigist" value={form.name} onChange={e => setForm({...form, name:e.target.value})} />
              <button className="btn btn-rose" onClick={saveProfile}>✨ Set up my tracker</button>
            </>
          ) : (
            <>
              <div className="card" style={{ background:'var(--rose2)', borderColor:'#f0b3b3' }}>
                {statusText().split('\n').map((l,i) => <p key={i} style={{ fontSize:i===0?13:12, fontWeight:i===0?600:400, color:'var(--rose)' }}>{l}</p>)}
              </div>
              <div className="card">
                <p style={{ fontSize:11, fontWeight:600, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'.05em', marginBottom:10 }}>Quick actions</p>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
                  <button className="btn btn-rose btn-sm" style={{ width:'100%', padding:10 }} onClick={() => setTab('period')}>🌸 Log period</button>
                  <button className="btn btn-green btn-sm" style={{ width:'100%', padding:10 }} onClick={() => setTab('pregnancy')}>🤱 Pregnancy info</button>
                  <button className="btn btn-outline btn-sm" style={{ width:'100%', padding:10 }} onClick={() => setTab('calendar')}>🗓️ Calendar</button>
                  <button className="btn btn-emergency btn-sm" style={{ width:'100%', padding:10, borderRadius:'var(--radius-sm)' }} onClick={() => go('emergency')}>🚨 Emergency</button>
                </div>
              </div>
              <div className="danger-card">
                <h4 style={{ fontSize:13, fontWeight:600, color:'#A32D2D', marginBottom:6 }}>⚠️ Danger signs — seek help immediately</h4>
                <p style={{ fontSize:12, color:'#A32D2D', lineHeight:1.6 }}>Heavy bleeding • Severe headache • Vision changes • Severe abdominal pain • Fever above 38°C • Baby not moving • Convulsions</p>
                <button className="btn btn-emergency btn-sm" style={{ marginTop:10, width:'100%', padding:10, borderRadius:'var(--radius-sm)' }} onClick={() => go('emergency')}>🚨 Call Emergency Now</button>
              </div>
              <button className="btn btn-outline btn-sm" style={{ marginTop:8 }} onClick={() => setProfile(null)}>Edit profile</button>
            </>
          )}
        </>
      )}

      {/* ── PREGNANCY TAB ────────────────────────────────────── */}
      {tab === 'pregnancy' && (
        <>
          <div style={{ textAlign:'center', padding:'16px 0' }}>
            <div className="preg-ring-outer" style={{ background:`conic-gradient(var(--rose) ${pct}%, var(--rose2) ${pct}%)` }}>
              <div className="preg-ring-inner">
                <div className="preg-week-num">{week}</div>
                <div className="preg-week-lbl">weeks</div>
              </div>
            </div>
            <p style={{ fontSize:13, fontWeight:600 }}>{wd.title}</p>
            <p style={{ fontSize:11, color:'var(--muted)' }}>Trimester {wd.trimester}</p>
          </div>
          <div style={{ marginBottom:14 }}>
            <input type="range" min={1} max={42} value={week} style={{ width:'100%', accentColor:'var(--rose)', marginBottom:0 }} onChange={e => setWeek(+e.target.value)} />
            <div style={{ display:'flex', justifyContent:'space-between', fontSize:10, color:'var(--muted)', marginTop:2 }}>
              <span>Week 1</span><span style={{ color:'var(--rose)', fontWeight:600 }}>Week {week}</span><span>Week 42</span>
            </div>
          </div>
          <div className="card">
            <p style={{ fontSize:10, textTransform:'uppercase', color:'var(--rose)', fontWeight:600, letterSpacing:'.06em', marginBottom:10 }}>Week {week} of 40</p>
            {[['👶','Baby development',wd.baby],['🥗','Ethiopian nutrition focus',wd.nutrition],['✨','Beauty & body care',wd.beauty],['🧘','Emotional wellbeing',wd.mind]].map(([icon,title,text]) => (
              <div key={title} className="week-row">
                <div className="week-icon">{icon}</div>
                <div className="week-info"><p>{title}</p><p>{text}</p></div>
              </div>
            ))}
          </div>
          <div className="card" style={{ marginTop:10 }}>
            <p style={{ fontSize:11, fontWeight:600, color:'var(--g2)', textTransform:'uppercase', letterSpacing:'.05em', marginBottom:8 }}>Prenatal checkup schedule</p>
            {Object.entries(CHECKUPS).filter(([w]) => +w >= week).slice(0,4).map(([w,desc]) => (
              <div key={w} style={{ display:'flex', gap:10, alignItems:'flex-start', padding:'8px 0', borderBottom:'1px solid var(--border)' }}>
                <div style={{ background:'var(--rose)', color:'#fff', borderRadius:8, padding:'4px 8px', fontSize:11, fontWeight:600, whiteSpace:'nowrap' }}>Wk {w}</div>
                <p style={{ fontSize:12, color:'var(--muted)', lineHeight:1.4 }}>{desc}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ── PERIOD TAB ──────────────────────────────────────── */}
      {tab === 'period' && (
        <>
          <div style={{ background:'linear-gradient(135deg,var(--rose),#c060a0)', borderRadius:'var(--radius-lg)', padding:16, marginBottom:14, color:'#fff' }}>
            <p style={{ fontSize:10, textTransform:'uppercase', letterSpacing:'.1em', opacity:0.7, marginBottom:4 }}>Current Phase</p>
            <p style={{ fontFamily:'Cormorant Garamond,serif', fontSize:24 }}>{currentPhase.icon} {currentPhase.name}</p>
            <p style={{ fontSize:12, opacity:0.8, marginTop:4 }}>Day {dayOfCycle} of your cycle · Next period in {cycleLen - dayOfCycle} days</p>
          </div>
          <div className="card" style={{ marginBottom:14 }}>
            <p style={{ fontSize:12, fontWeight:600, marginBottom:8 }}>Cycle progress</p>
            <div className="cycle-bar"><div className="cycle-bar-fill" style={{ width:`${(dayOfCycle/cycleLen)*100}%`, background:'linear-gradient(90deg,var(--rose),#c060a0)' }} /></div>
            <div style={{ display:'flex', justifyContent:'space-between', fontSize:10, color:'var(--muted)' }}>
              <span>Day 1</span><span>Day {dayOfCycle}</span><span>Day {cycleLen}</span>
            </div>
          </div>
          <p style={{ fontSize:12, fontWeight:600, marginBottom:8 }}>📍 Today's cycle phase</p>
          <div className={`cycle-phase ${currentPhase.cls}`}>
            <div className="phase-title">{currentPhase.icon} {currentPhase.name}</div>
            <div className="phase-desc">{currentPhase.desc}</div>
          </div>
          <div className="cycle-phase" style={{ borderColor:'var(--g2)', background:'var(--g5)', borderLeft:'4px solid var(--g2)' }}>
            <div className="phase-title" style={{ fontSize:12 }}>🌿 Ethiopian wellness tip</div>
            <div className="phase-desc">{currentPhase.tip}</div>
          </div>
          <div className="card" style={{ marginTop:12 }}>
            <p style={{ fontSize:12, fontWeight:600, marginBottom:10 }}>Log today's symptoms</p>
            <div className="symptom-grid">
              {['😣 Cramps','😔 Mood low','🤯 Headache','😩 Fatigue','🤢 Nausea','💧 Bloating','😊 Energetic','🔥 Hot flash','🌸 Spotting'].map(s => (
                <button key={s} className={`symptom-btn${symptoms.includes(s)?' active':''}`} onClick={() => toggleSymptom(s)}>{s}</button>
              ))}
            </div>
            <label className="flabel" style={{ marginTop:4 }}>Flow intensity</label>
            <select value={flow} onChange={e => setFlow(e.target.value)}>
              <option value="">No period today</option>
              <option value="light">Light</option>
              <option value="medium">Medium</option>
              <option value="heavy">Heavy</option>
            </select>
            <button className="btn btn-rose" onClick={logSymptoms}>💾 Save today&apos;s log</button>
          </div>
          <div className="card" style={{ marginTop:10 }}>
            <p style={{ fontSize:12, fontWeight:600, color:'var(--g2)', marginBottom:8 }}>🌿 Ethiopian cycle care tips</p>
            <div style={{ fontSize:12, lineHeight:1.8, color:'var(--text)', whiteSpace:'pre-line' }}>{cycleTipsMap[currentPhase.cls]}</div>
          </div>
        </>
      )}

      {/* ── CALENDAR TAB ────────────────────────────────────── */}
      {tab === 'calendar' && (
        <>
          <div className="card" style={{ marginBottom:14 }}>
            <div className="cal-header">
              <button className="cal-nav" onClick={() => calNav(-1)}>‹</button>
              <div className="cal-month-lbl">{MONTHS[calMonth]} {calYear}</div>
              <button className="cal-nav" onClick={() => calNav(1)}>›</button>
            </div>
            <div className="cal-grid">
              {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => <div key={d} className="cal-dow">{d}</div>)}
            </div>
            <div className="cal-grid">
              {calDays().map((c,i) => (
                <div key={i} className={c.empty ? 'cal-day empty' : calCls(c)} onClick={() => onDayClick(c)}>
                  {c.empty ? '' : c.d}
                </div>
              ))}
            </div>
            <div className="cal-legend">
              {[['var(--rose2)','Period'],['var(--g4)','Ovulation'],['var(--g5)','Fertile'],['var(--gold3)','Due date'],['var(--g2)','Today']].map(([bg,lbl]) => (
                <div key={lbl} className="cal-legend-item"><div className="cal-legend-dot" style={{ background:bg }} />{lbl}</div>
              ))}
            </div>
          </div>
          {calEvent && (
            <div className="card fade-in">
              <p style={{ fontSize:13, fontWeight:600 }}>{calEvent.title}</p>
              <p style={{ fontSize:12, color:'var(--muted)', marginTop:4 }}>{calEvent.desc}</p>
            </div>
          )}
          <div className="card">
            <p style={{ fontSize:12, fontWeight:600, marginBottom:10 }}>📌 Upcoming appointments</p>
            {[{date:'Jun 15',label:'Prenatal checkup (Week 22)',icon:'🏥'},{date:'Jun 20',label:'Blood pressure check',icon:'💉'},{date:'Jul 10',label:'Ultrasound scan (Week 26)',icon:'🔬'}].map(a => (
              <div key={a.date} style={{ display:'flex', gap:10, alignItems:'center', padding:'8px 0', borderBottom:'1px solid var(--border)' }}>
                <span style={{ fontSize:18 }}>{a.icon}</span>
                <div><p style={{ fontSize:13, fontWeight:500 }}>{a.label}</p><p style={{ fontSize:11, color:'var(--muted)' }}>{a.date}</p></div>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}
