const express  = require('express');
const supabase  = require('../lib/supabase');
const router    = express.Router();

// POST /api/cycle
router.post('/', async (req, res) => {
  try {
    const { userId, startDate, cycleLength, periodDuration, notes } = req.body;
    const { data, error } = await supabase
      .from('cycles')
      .insert({ user_id: userId, start_date: startDate, cycle_length: cycleLength || 28, period_duration: periodDuration || 5, notes })
      .select().single();
    if (error) throw error;
    res.status(201).json({ cycle: data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/cycle/user/:userId
router.get('/user/:userId', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('cycles').select('*').eq('user_id', req.params.userId).order('start_date', { ascending: false }).limit(12);
    if (error) throw error;
    res.json({ cycles: data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/cycle/:id/log
router.post('/:id/log', async (req, res) => {
  try {
    const { date, flow, symptoms, mood, notes } = req.body;
    const { data, error } = await supabase
      .from('cycle_logs')
      .insert({ cycle_id: req.params.id, log_date: date, flow, symptoms, mood, notes })
      .select().single();
    if (error) throw error;
    res.json({ message: 'Daily log saved.', log: data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
