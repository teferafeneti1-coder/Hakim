const express = require('express');
const router = express.Router();

// ─── Get All Spa Services ─────────────────────────────────────────────────────
router.get('/services', (req, res) => {
  res.json({
    services: [
      {
        id: 1,
        name: 'Deep Tissue Massage',
        duration: 60,
        price: 850,
        currency: 'ETB',
        description: 'Relieves chronic muscle tension and stress.',
        category: 'massage',
        image: '/assets/massage.jpg',
      },
      {
        id: 2,
        name: 'Hydrating Facial',
        duration: 45,
        price: 650,
        currency: 'ETB',
        description: 'Restore glow with a moisturizing vitamin C facial.',
        category: 'facial',
        image: '/assets/facial.jpg',
      },
      {
        id: 3,
        name: 'Prenatal Massage',
        duration: 60,
        price: 900,
        currency: 'ETB',
        description: 'Safe, gentle massage tailored for expectant mothers.',
        category: 'massage',
        forPregnant: true,
        image: '/assets/prenatal.jpg',
      },
      {
        id: 4,
        name: 'Herbal Body Wrap',
        duration: 90,
        price: 1200,
        currency: 'ETB',
        description: 'Detoxifying wrap using traditional Ethiopian herbs.',
        category: 'body',
        image: '/assets/wrap.jpg',
      },
      {
        id: 5,
        name: 'Manicure & Pedicure',
        duration: 75,
        price: 500,
        currency: 'ETB',
        description: 'Luxury nail care with cuticle treatment.',
        category: 'nail',
        image: '/assets/nails.jpg',
      },
    ],
  });
});

// ─── Book Appointment ─────────────────────────────────────────────────────────
router.post('/book', (req, res) => {
  const { userId, serviceId, date, time, notes } = req.body;
  if (!userId || !serviceId || !date || !time)
    return res.status(400).json({ message: 'userId, serviceId, date, and time are required.' });

  // TODO: Store in DB
  res.status(201).json({
    message: 'Appointment booked successfully!',
    booking: {
      id: `BK-${Date.now()}`,
      userId,
      serviceId,
      date,
      time,
      status: 'confirmed',
      notes,
    },
  });
});

// ─── Get Available Slots ──────────────────────────────────────────────────────
router.get('/slots', (req, res) => {
  const { date, serviceId } = req.query;
  // TODO: Check against existing bookings in DB
  const slots = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];
  res.json({ date, serviceId, availableSlots: slots });
});

module.exports = router;
