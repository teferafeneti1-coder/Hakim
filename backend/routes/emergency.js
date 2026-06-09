const express = require('express');
const EmergencyRequest = require('../models/EmergencyRequest');
const router = express.Router();

// ─── Trigger Emergency ────────────────────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { userId, type, lat, lng, address, description } = req.body;
    if (!lat || !lng) return res.status(400).json({ message: 'Location coordinates required.' });

    const request = await EmergencyRequest.create({
      user: userId,
      type: type || 'general',
      location: { lat, lng, address },
      description,
    });

    // TODO: Notify nearby midwives via WebSocket / push notification
    res.status(201).json({
      message: 'Emergency request sent. Help is on the way.',
      requestId: request._id,
      status: request.status,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── Get Emergency Status ─────────────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const request = await EmergencyRequest.findById(req.params.id)
      .populate('user', 'name phone')
      .populate('responders.responder', 'name phone');
    if (!request) return res.status(404).json({ message: 'Emergency request not found.' });
    res.json({ request });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── Get Nearby Facilities ────────────────────────────────────────────────────
router.get('/nearby', (req, res) => {
  const { lat, lng } = req.query;
  // Placeholder — integrate Google Maps / OpenStreetMap API
  res.json({
    lat: parseFloat(lat),
    lng: parseFloat(lng),
    facilities: [
      { name: 'St. Paul Hospital', type: 'hospital', distance: '2.3 km', phone: '+251111234567' },
      { name: 'Black Lion Hospital', type: 'hospital', distance: '4.1 km', phone: '+251111234568' },
      { name: 'Addis Midwifery Clinic', type: 'clinic', distance: '1.2 km', phone: '+251911234569' },
    ],
  });
});

// ─── Update Emergency Status (for responders) ─────────────────────────────────
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const request = await EmergencyRequest.findByIdAndUpdate(
      req.params.id,
      { status, ...(status === 'resolved' ? { resolvedAt: new Date() } : {}) },
      { new: true }
    );
    if (!request) return res.status(404).json({ message: 'Request not found.' });
    res.json({ request });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
