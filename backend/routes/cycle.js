const express = require('express');
const Cycle = require('../models/Cycle');
const router = express.Router();

// ─── Log New Cycle ────────────────────────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { userId, startDate, cycleLength, notes } = req.body;
    const cycle = await Cycle.create({ user: userId, startDate, cycleLength, notes });
    res.status(201).json({ cycle });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── Get All Cycles for User ──────────────────────────────────────────────────
router.get('/user/:userId', async (req, res) => {
  try {
    const cycles = await Cycle.find({ user: req.params.userId }).sort({ startDate: -1 }).limit(12);
    res.json({ cycles });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── Log Daily Symptom ────────────────────────────────────────────────────────
router.post('/:id/log', async (req, res) => {
  try {
    const { date, mood, flow, pain, notes, symptoms } = req.body;
    const cycle = await Cycle.findById(req.params.id);
    if (!cycle) return res.status(404).json({ message: 'Cycle not found.' });

    cycle.symptoms.push({ date, mood, flow, pain, notes, symptoms });
    await cycle.save();
    res.json({ message: 'Daily log added.', cycle });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── Predict Next Cycle ───────────────────────────────────────────────────────
router.get('/predict/:userId', async (req, res) => {
  try {
    const cycles = await Cycle.find({ user: req.params.userId }).sort({ startDate: -1 }).limit(6);
    if (!cycles.length) return res.status(404).json({ message: 'No cycle data found.' });

    // Average cycle length from history
    const avgLength =
      cycles.length > 1
        ? Math.round(
            cycles.slice(0, -1).reduce((sum, c, i) => {
              const diff =
                (cycles[i].startDate - cycles[i + 1].startDate) / (1000 * 60 * 60 * 24);
              return sum + diff;
            }, 0) /
              (cycles.length - 1)
          )
        : cycles[0].cycleLength || 28;

    const lastStart = cycles[0].startDate;
    const nextStart = new Date(lastStart.getTime() + avgLength * 24 * 60 * 60 * 1000);
    const ovulation = new Date(nextStart.getTime() + (avgLength - 14) * 24 * 60 * 60 * 1000);

    res.json({
      predictedNextPeriod: nextStart,
      predictedOvulation: ovulation,
      fertileWindowStart: new Date(ovulation.getTime() - 5 * 24 * 60 * 60 * 1000),
      fertileWindowEnd: new Date(ovulation.getTime() + 24 * 60 * 60 * 1000),
      averageCycleLength: avgLength,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
