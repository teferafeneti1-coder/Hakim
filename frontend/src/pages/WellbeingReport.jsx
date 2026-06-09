import { useState } from 'react';
import { askAI } from '../utils/ai';

const ACT_MULT = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725 };

const ETHIOPIAN_MEALS = [
  { time: 'Breakfast',  meal: 'Teff injera + scrambled eggs + gomen' },
  { time: 'Snack',      meal: 'Roasted chickpeas (kolo) + fruit' },
  { time: 'Lunch',      meal: 'Misir wot + injera + salad' },
  { time: 'Dinner',     meal: 'Tibs + vegetables + small injera' },
];

export default function WellbeingReport({ go }) {
  const [age, setAge]           = useState('');
  const [gender, setGender]     = useState('female');
  const [weight, setWeight]     = useState('');
  const [height, setHeight]     = useState('');
  const [activity, setActivity] = useState('sedentary');
  const [goal, setGoal]         = useState('weight_loss');
  const [result, setResult]     = useState(null);
  const [aiTip, setAiTip]       = useState('');
  const [loading, setLoading]   = useState(false);

  async function generateReport() {
    if (!age || !weight || !height) { alert('Please fill in age, weight, and height.'); return; }
    const a = +age, w = +weight, h = +height;
    const bmi = (w / (h / 100) ** 2).toFixed(1);
    const bmr = gender === 'male'
      ? 88.4 + 13.4 * w + 4.8 * h - 5.7 * a
      : 447.6 + 9.2 * w + 3.1 * h - 4.3 * a;
    const tdee = Math.round(bmr * (ACT_MULT[activity] || 1.4));
    const targetCals = { weight_loss: tdee - 500, weight_gain: tdee + 500, muscle_gain: tdee + 300, maintain: tdee }[goal];

    const bmiLabel = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese';

    setResult({ bmi, bmiLabel, tdee, targetCals, protein: Math.round(w * 1.8), carbs: Math.round(targetCals * 0.45 / 4), fats: Math.round(targetCals * 0.3 / 9), water: (w * 0.033).toFixed(1) });
    setAiTip('');
    setLoading(true);

    try {
      const tip = await askAI(
        `Short wellness tip for: ${age}yr ${gender}, ${weight}kg, ${height}cm, goal: ${goal.replace('_', ' ')}. Mention 1 Ethiopian food and 1 exercise. Max 50 words. Be encouraging.`,
        'You are Hakim AI, an Ethiopian wellness advisor. Be warm, practical, and mention Ethiopian foods.',
        120
      );
      setAiTip(tip);
    } catch {
      setAiTip('Stay consistent with your goals. Teff injera and misir wot give you all the nutrients you need. Walk 30 minutes daily — small steps lead to big results!');
    }
    setLoading(false);
  }

  const goalLabel = goal.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase());

  return (
    <>
      <div className="sec-header">
        <button className="back-btn" onClick={() => go('home')}>←</button>
        <div>
          <div className="sec-title">Wellbeing Report</div>
          <div style={{ fontSize: 11, color: 'var(--muted)' }}>Full nutrition &amp; exercise plan</div>
        </div>
      </div>

      {!result ? (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <div>
              <label className="flabel">Age</label>
              <input type="number" placeholder="25" value={age} onChange={e => setAge(e.target.value)} style={{ margin: 0 }} />
            </div>
            <div>
              <label className="flabel">Gender</label>
              <select value={gender} onChange={e => setGender(e.target.value)} style={{ margin: 0 }}>
                <option value="female">Female</option>
                <option value="male">Male</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 10 }}>
            <div>
              <label className="flabel">Weight (kg)</label>
              <input type="number" placeholder="65" value={weight} onChange={e => setWeight(e.target.value)} style={{ margin: 0 }} />
            </div>
            <div>
              <label className="flabel">Height (cm)</label>
              <input type="number" placeholder="165" value={height} onChange={e => setHeight(e.target.value)} style={{ margin: 0 }} />
            </div>
          </div>
          <div style={{ marginTop: 10 }}>
            <label className="flabel">Activity level</label>
            <select value={activity} onChange={e => setActivity(e.target.value)}>
              <option value="sedentary">Sedentary</option>
              <option value="light">Lightly active</option>
              <option value="moderate">Moderately active</option>
              <option value="active">Very active</option>
            </select>
            <label className="flabel">Main goal</label>
            <select value={goal} onChange={e => setGoal(e.target.value)}>
              <option value="weight_loss">Lose weight</option>
              <option value="weight_gain">Gain weight</option>
              <option value="muscle_gain">Build muscle</option>
              <option value="maintain">Maintain health</option>
            </select>
          </div>
          <button className="btn btn-purple" onClick={generateReport}>📋 Generate my plan</button>
        </>
      ) : (
        <>
          {/* Stats */}
          <div className="report-section">
            <h4>{goalLabel} Plan</h4>
            {[
              ['BMI', `${result.bmi} (${result.bmiLabel})`],
              ['Daily calorie need', `${result.tdee} kcal`],
              ['Target calories', `${result.targetCals} kcal/day`],
            ].map(([k, v]) => (
              <div key={k} className="report-row"><span>{k}</span><span>{v}</span></div>
            ))}
          </div>

          {/* Nutrition */}
          <div className="report-section">
            <h4>Nutrition</h4>
            {[
              ['Protein', `${result.protein}g/day`],
              ['Carbohydrates', `${result.carbs}g/day`],
              ['Healthy fats', `${result.fats}g/day`],
              ['Water', `${result.water}L/day`],
            ].map(([k, v]) => (
              <div key={k} className="report-row"><span>{k}</span><span>{v}</span></div>
            ))}
          </div>

          {/* Exercise */}
          <div className="report-section">
            <h4>Exercise</h4>
            <p style={{ fontSize: 12, lineHeight: 1.7 }}>
              Mon: 45min walk/jog · Tue: Bodyweight exercises 30min · Wed: Rest · Thu: Walk + core 40min · Fri: Active sport/dance · Sat: Long walk 60min · Sun: Rest &amp; stretching
            </p>
          </div>

          {/* Ethiopian meal plan */}
          <div className="report-section">
            <h4>Ethiopian meal plan</h4>
            {ETHIOPIAN_MEALS.map(m => (
              <div key={m.time} className="report-row"><span>{m.time}</span><span style={{ textAlign: 'right', fontSize: 11, maxWidth: '60%' }}>{m.meal}</span></div>
            ))}
          </div>

          {/* AI tip */}
          <div className="card" style={{ marginTop: 10 }}>
            <p style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--g2)', marginBottom: 6 }}>✦ Personal tip from Hakim AI</p>
            {loading
              ? <div className="dots"><span /><span /><span /></div>
              : <p style={{ fontSize: 13, lineHeight: 1.6 }}>{aiTip}</p>
            }
          </div>

          <button className="btn btn-outline" style={{ marginTop: 10 }} onClick={() => setResult(null)}>Recalculate</button>
        </>
      )}
    </>
  );
}
