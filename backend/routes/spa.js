const express  = require('express');
const supabase  = require('../lib/supabase');
const router    = express.Router();

const PACKAGES = {
  relaxation: { name: 'Serenity Package',      price: '4,500 ETB' },
  beauty:     { name: 'Glow & Radiance Package', price: '3,800 ETB' },
  honeymoon:  { name: "Lovers' Retreat",         price: '12,000 ETB' },
  postpartum: { name: 'New Mother Package',      price: '3,200 ETB' },
  fitness:    { name: 'Detox & Renew Package',   price: '5,200 ETB' },
};

// GET /api/spa/services
router.get('/services', (req, res) => res.json({ packages: PACKAGES }));

// POST /api/spa/book
router.post('/book', async (req, res) => {
  try {
    const { userId, serviceId, date, time, notes } = req.body;
    if (!serviceId || !date) return res.status(400).json({ message: 'serviceId and date required.' });

    const pkg = PACKAGES[serviceId] || {};
    const { data, error } = await supabase
      .from('spa_bookings')
      .insert({ user_id: userId || null, package_id: serviceId, package_name: pkg.name, checkin_date: date, checkin_time: time || '10:00', notes })
      .select().single();

    if (error) throw error;
    res.status(201).json({ message: 'Booking confirmed!', booking: { id: data.id, ...data } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/spa/slots
router.get('/slots', (req, res) => {
  res.json({ availableSlots: ['09:00','10:00','11:00','13:00','14:00','15:00','16:00'] });
});

module.exports = router;
