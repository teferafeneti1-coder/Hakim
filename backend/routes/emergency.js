const express  = require('express');
const supabase  = require('../lib/supabase');
const router    = express.Router();

// POST /api/emergency — trigger SOS
router.post('/', async (req, res) => {
  try {
    const { userId, type, lat, lng, address, description } = req.body;
    if (!lat || !lng) return res.status(400).json({ message: 'Location required.' });

    const { data, error } = await supabase
      .from('emergency_requests')
      .insert({ user_id: userId || null, type: type || 'pregnancy', lat, lng, address, description })
      .select('id, status').single();

    if (error) throw error;
    res.status(201).json({ message: 'Emergency request sent. Help is on the way.', requestId: data.id, status: data.status });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/emergency/:id
router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('emergency_requests').select('*').eq('id', req.params.id).maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ message: 'Not found.' });
    res.json({ request: data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/emergency/nearby
router.get('/nearby', (req, res) => {
  res.json({ facilities: [
    { name: "St. Paul's Hospital", type: 'hospital', distance: '2.3 km', phone: '111' },
    { name: 'Black Lion Hospital',  type: 'hospital', distance: '4.1 km', phone: '011-551-5509' },
  ]});
});

module.exports = router;
