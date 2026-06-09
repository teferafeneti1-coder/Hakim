import { useState } from 'react';
import Calendar from '../components/Calendar';

const MOODS = ['😊','😢','😤','😰','😌','⚡','😴'];
const MOOD_LABELS = ['Happy','Sad','Irritable','Anxious','Calm','Energetic','Fatigued'];
const FLOWS = ['Spotting','Light','Medium','Heavy'];
const SYMPTOMS_LIST = ['Cramps','Bloating','Headache','Breast Tenderness','Fatigue','Acne','Back Pain'];

export default function CycleTracker() {
  const [tab, setTab] = useState('log');
  const [log, setLog] = useState({ mood: '', flow: '', pain: 5, symptoms: [] });
  const [cycleStart, setCycleStart] = useState('');
  const [cycleLength, setCycleLength] = useState(28);
  const [prediction, setPrediction] = useState(null);
  const [markedDates, setMarkedDates] = useState([]);

  const toggleSym = (s) => setLog((l) => ({
    ...l,
    symptoms: l.symptoms.includes(s) ? l.symptoms.filter((x) => x !== s) : [...l.symptoms, s],
  }));

  const saveLog = () => alert('Daily log saved! (Connect to backend to persist.)');

  const predict = () => {
    if (!cycleStart) return;
    const start = new Date(cycleStart);
    const msDay = 86400000;
    const nextStart = new Date(start.getTime() + cycleLength * msDay);
    const ov = new Date(start.getTime() + (cycleLength - 14) * msDay);
    const fertileStart = new Date(ov.getTime() - 5 * msDay);
    const fertileEnd = new Date(ov.getTime() + msDay);

    setPrediction({ nextStart, ov, fertileStart, fertileEnd });

    // Build calendar marks
    const marks = [];
    for (let d = 0; d < 5; d++) marks.push({ date: new Date(start.getTime() + d * msDay), type: 'period' });
    for (let d = 0; d < 7; d++) marks.push({ date: new Date(fertileStart.getTime() + d * msDay), type: 'fertile' });
    marks.push({ date: ov, type: 'ovulation' });
    setMarkedDates(marks);
  };

  const fmt = (d) => d?.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

  return (
    <main className="page">
      <div className="page-hero">
        <div className="container">
          <h1>Cycle <span className="text-gradient">Tracker</span> 🌙</h1>
          <p>Log your cycle, predict your fertile window and understand your body.</p>
        </div>
      </div>

      <div className="container section" style={{ maxWidth: 760 }}>
        {/* Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', background: 'var(--color-surface)', padding: '0.35rem', borderRadius: '99px', width: 'fit-content' }}>
          {['log', 'predict', 'calendar'].map((t) => (
            <button key={t} id={`cycle-tab-${t}`} onClick={() => setTab(t)}
              className="btn"
              style={{ borderRadius: '99px', padding: '0.4rem 1.1rem', border: 'none', background: tab === t ? 'var(--grad-primary)' : 'transparent', color: 'var(--color-text)', fontSize: '0.85rem', textTransform: 'capitalize' }}>
              {t === 'log' ? '📝 Log' : t === 'predict' ? '🔮 Predict' : '📅 Calendar'}
            </button>
          ))}
        </div>

        {/* Daily Log */}
        {tab === 'log' && (
          <div className="card animate-fade-up" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Mood */}
            <div>
              <h3 style={{ marginBottom: '0.75rem' }}>How are you feeling?</h3>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {MOODS.map((m, i) => (
                  <button key={m} id={`mood-${MOOD_LABELS[i]}`} onClick={() => setLog({ ...log, mood: MOOD_LABELS[i] })}
                    style={{ fontSize: '1.8rem', background: log.mood === MOOD_LABELS[i] ? 'rgba(192,132,252,0.2)' : 'transparent', border: log.mood === MOOD_LABELS[i] ? '2px solid var(--color-primary)' : '1px solid var(--color-border)', borderRadius: '12px', padding: '0.5rem', cursor: 'pointer', transition: 'all 0.15s' }}
                    title={MOOD_LABELS[i]}>
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Flow */}
            <div>
              <h3 style={{ marginBottom: '0.75rem' }}>Flow Intensity</h3>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {FLOWS.map((f) => (
                  <button key={f} id={`flow-${f}`} onClick={() => setLog({ ...log, flow: f })}
                    className="btn"
                    style={{ border: log.flow === f ? '2px solid var(--color-secondary)' : '1px solid var(--color-border)', background: log.flow === f ? 'rgba(251,113,133,0.15)' : 'transparent', color: 'var(--color-text)', borderRadius: '99px', padding: '0.35rem 1rem', fontSize: '0.85rem' }}>
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Pain */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <h3>Pain Level</h3>
                <span style={{ color: log.pain > 7 ? 'var(--color-secondary)' : 'var(--color-primary)', fontWeight: 700 }}>{log.pain}/10</span>
              </div>
              <input id="cycle-pain" type="range" min="0" max="10" value={log.pain} onChange={(e) => setLog({ ...log, pain: +e.target.value })} style={{ width: '100%', accentColor: 'var(--color-primary)' }}/>
            </div>

            {/* Symptoms */}
            <div>
              <h3 style={{ marginBottom: '0.75rem' }}>Symptoms</h3>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {SYMPTOMS_LIST.map((s) => (
                  <button key={s} id={`sym-${s}`} onClick={() => toggleSym(s)}
                    className="btn"
                    style={{ border: log.symptoms.includes(s) ? '2px solid var(--color-teal)' : '1px solid var(--color-border)', background: log.symptoms.includes(s) ? 'rgba(45,212,191,0.15)' : 'transparent', color: 'var(--color-text)', borderRadius: '99px', padding: '0.3rem 0.8rem', fontSize: '0.82rem' }}>
                    {log.symptoms.includes(s) ? '✓ ' : ''}{s}
                  </button>
                ))}
              </div>
            </div>

            <button id="cycle-save-log" className="btn btn-primary" onClick={saveLog}>Save Today's Log</button>
          </div>
        )}

        {/* Predict */}
        {tab === 'predict' && (
          <div className="card animate-fade-up" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.25rem' }}>🔮 Predict Your Cycle</h3>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label>First Day of Last Period</label>
              <input id="cycle-start" type="date" className="input" value={cycleStart} onChange={(e) => setCycleStart(e.target.value)}/>
            </div>
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label>Average Cycle Length (days)</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <input id="cycle-length" type="range" min="21" max="40" value={cycleLength} onChange={(e) => setCycleLength(+e.target.value)} style={{ flex: 1, accentColor: 'var(--color-primary)' }}/>
                <span style={{ minWidth: 40, fontWeight: 700, color: 'var(--color-primary)' }}>{cycleLength}d</span>
              </div>
            </div>
            <button id="cycle-predict-btn" className="btn btn-primary" onClick={predict} style={{ width: '100%' }}>Predict</button>

            {prediction && (
              <div className="animate-fade-up" style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  { label: '🩸 Next Period', value: fmt(prediction.nextStart), color: 'var(--color-secondary)' },
                  { label: '🌱 Fertile Window', value: `${fmt(prediction.fertileStart)} – ${fmt(prediction.fertileEnd)}`, color: 'var(--color-accent)' },
                  { label: '🥚 Ovulation Day', value: fmt(prediction.ov), color: 'var(--color-gold)' },
                ].map(({ label, value, color }) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.9rem 1.1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}>
                    <span className="text-muted">{label}</span>
                    <span style={{ fontWeight: 700, color }}>{value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Calendar */}
        {tab === 'calendar' && (
          <div className="animate-fade-up">
            <Calendar markedDates={markedDates} onDayClick={(d) => console.log('Selected:', d)}/>
            {markedDates.length === 0 && (
              <p className="text-muted" style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem' }}>
                Use the Predict tab first to see your cycle on the calendar.
              </p>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
