const express = require('express');
const router = express.Router();

// ─── Seasonal Crop Calendar ───────────────────────────────────────────────────
router.get('/calendar', (req, res) => {
  const { region, month } = req.query;
  const m = parseInt(month) || new Date().getMonth() + 1;

  const calendar = {
    highland: {
      sow: m >= 3 && m <= 5 ? ['Teff', 'Wheat', 'Barley'] : m >= 9 && m <= 11 ? ['Potato', 'Cabbage'] : [],
      harvest: m >= 10 && m <= 12 ? ['Teff', 'Wheat'] : m >= 6 && m <= 8 ? ['Potato'] : [],
    },
    lowland: {
      sow: m >= 6 && m <= 8 ? ['Sorghum', 'Maize', 'Cotton'] : [],
      harvest: m >= 11 && m <= 1 ? ['Sorghum', 'Maize'] : [],
    },
    midland: {
      sow: m >= 4 && m <= 6 ? ['Coffee', 'Maize', 'Beans'] : [],
      harvest: m >= 10 && m <= 12 ? ['Coffee', 'Maize'] : [],
    },
  };

  const regionData = calendar[region] || calendar['midland'];
  res.json({
    region: region || 'midland',
    month: m,
    sowingCrops: regionData.sow,
    harvestCrops: regionData.harvest,
    tip: regionData.sow.length
      ? `Good time to sow ${regionData.sow.join(', ')}.`
      : 'Focus on soil preparation and maintenance this month.',
  });
});

// ─── Crop Advisory ───────────────────────────────────────────────────────────
router.post('/advisory', (req, res) => {
  const { crop, issue, region } = req.body;
  const advisories = {
    teff: {
      drought: 'Teff is drought-tolerant but ensure moisture during seedling stage.',
      pest: 'Watch for striga weed. Use certified seeds and crop rotation.',
      disease: 'Teff smut: use fungicide-treated seeds.',
    },
    maize: {
      drought: 'Apply mulch to retain soil moisture. Consider drought-tolerant varieties.',
      pest: 'Fall armyworm alert: apply neem-based pesticide early morning.',
      disease: 'Maize streak virus: remove infected plants, control aphids.',
    },
    coffee: {
      drought: 'Shade trees help retain moisture around coffee plants.',
      pest: 'Coffee berry borer: use pheromone traps and manual picking.',
      disease: 'Coffee leaf rust: apply copper-based fungicide.',
    },
  };

  const cropKey = crop?.toLowerCase();
  const issueKey = issue?.toLowerCase();
  const advice = advisories[cropKey]?.[issueKey] || 'Consult your local agricultural extension office for specific guidance.';

  res.json({ crop, issue, region, advice, disclaimer: 'Verify with local agronomists.' });
});

// ─── Market Prices ───────────────────────────────────────────────────────────
router.get('/prices', (req, res) => {
  // Placeholder data — integrate with real market API
  res.json({
    updatedAt: new Date(),
    currency: 'ETB',
    prices: [
      { crop: 'Teff', unit: 'quintal', price: 5800, trend: 'up' },
      { crop: 'Wheat', unit: 'quintal', price: 4200, trend: 'stable' },
      { crop: 'Maize', unit: 'quintal', price: 3100, trend: 'down' },
      { crop: 'Coffee', unit: 'kg', price: 185, trend: 'up' },
      { crop: 'Barley', unit: 'quintal', price: 3800, trend: 'stable' },
    ],
  });
});

module.exports = router;
