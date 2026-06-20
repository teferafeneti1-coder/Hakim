const express  = require('express');
const supabase  = require('../lib/supabase');
const router    = express.Router();

// POST /api/pregnancy
router.post('/', async (req, res) => {
  try {
    const { userId, dueDate, lastMenstrualPeriod, trackingType, notes } = req.body;
    const { data, error } = await supabase
      .from('pregnancies')
      .insert({ user_id: userId, due_date: dueDate || null, last_menstrual_period: lastMenstrualPeriod || null, tracking_type: trackingType || 'pregnancy', notes })
      .select().single();
    if (error) throw error;
    res.status(201).json({ pregnancy: data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/pregnancy/user/:userId
router.get('/user/:userId', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('pregnancies').select('*').eq('user_id', req.params.userId).eq('is_active', true).maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ message: 'No active pregnancy record found.' });
    res.json({ pregnancy: data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/pregnancy/:id/checkup
router.post('/:id/checkup', async (req, res) => {
  try {
    const { date, type, notes, provider } = req.body;
    const { data, error } = await supabase
      .from('pregnancy_checkups')
      .insert({ pregnancy_id: req.params.id, date, type, notes, provider })
      .select().single();
    if (error) throw error;
    res.json({ checkup: data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/pregnancy/tips/:week
router.get('/tips/:week', (req, res) => {
  const week = parseInt(req.params.week);
  const tips = {
    1: 'Start taking folic acid supplements immediately.',
    8: 'Morning sickness peaks around week 8–10. Try ginger tea.',
    12: 'First trimester almost over! Risk of miscarriage drops significantly.',
    20: 'You may start feeling baby movements (quickening).',
    28: 'Third trimester begins. Start counting baby kicks.',
    36: 'Baby is almost full-term. Prepare your hospital bag.',
    40: 'Your due date is here! Contact your midwife or hospital.',
  };
  const key = Object.keys(tips).map(Number).filter(w => w <= week).sort((a,b) => b-a)[0];
  res.json({ week, tip: tips[key] || 'Continue regular prenatal care.', milestone: week <= 12 ? 'First Trimester' : week <= 26 ? 'Second Trimester' : 'Third Trimester' });
});

module.exports = router;
