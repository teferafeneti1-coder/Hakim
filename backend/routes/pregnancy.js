const express = require('express');
const Pregnancy = require('../models/Pregnancy');
const router = express.Router();

// ─── Create / Start Pregnancy Record ─────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { userId, dueDate, lastMenstrualPeriod, notes } = req.body;
    const pregnancy = await Pregnancy.create({ user: userId, dueDate, lastMenstrualPeriod, notes });
    res.status(201).json({ pregnancy });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── Get Pregnancy Record by User ────────────────────────────────────────────
router.get('/user/:userId', async (req, res) => {
  try {
    const pregnancy = await Pregnancy.findOne({ user: req.params.userId, isActive: true })
      .populate('midwife', 'name email phone');
    if (!pregnancy) return res.status(404).json({ message: 'No active pregnancy record found.' });
    res.json({ pregnancy });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── Add Checkup ─────────────────────────────────────────────────────────────
router.post('/:id/checkup', async (req, res) => {
  try {
    const { date, type, notes, provider } = req.body;
    const pregnancy = await Pregnancy.findById(req.params.id);
    if (!pregnancy) return res.status(404).json({ message: 'Pregnancy record not found.' });

    pregnancy.checkups.push({ date, type, notes, provider });
    await pregnancy.save();
    res.json({ checkups: pregnancy.checkups });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── Log Symptom ─────────────────────────────────────────────────────────────
router.post('/:id/symptom', async (req, res) => {
  try {
    const { description, severity } = req.body;
    const pregnancy = await Pregnancy.findById(req.params.id);
    if (!pregnancy) return res.status(404).json({ message: 'Pregnancy record not found.' });

    pregnancy.symptoms.push({ description, severity });
    await pregnancy.save();
    res.json({ symptoms: pregnancy.symptoms });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── Weekly Tips ─────────────────────────────────────────────────────────────
router.get('/tips/:week', (req, res) => {
  const week = parseInt(req.params.week);
  const tips = {
    1: 'Start taking folic acid supplements immediately.',
    4: 'Schedule your first prenatal appointment.',
    8: 'Morning sickness peaks around week 8-10. Try ginger tea.',
    12: 'First trimester is almost over! Risk of miscarriage drops significantly.',
    20: 'You may start feeling baby movements (quickening).',
    28: 'Third trimester begins. Start counting baby kicks.',
    36: 'Baby is almost full-term. Prepare your hospital bag!',
    40: 'Your due date is here! Contact your midwife or hospital.',
  };

  const relevantWeek = Object.keys(tips)
    .map(Number)
    .filter((w) => w <= week)
    .sort((a, b) => b - a)[0];

  res.json({
    week,
    tip: tips[relevantWeek] || 'Continue your regular prenatal care and stay healthy.',
    milestone: week <= 12 ? 'First Trimester' : week <= 26 ? 'Second Trimester' : 'Third Trimester',
  });
});

module.exports = router;
