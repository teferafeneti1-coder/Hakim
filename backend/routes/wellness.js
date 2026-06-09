const express = require('express');
const router = express.Router();

/**
 * GET /api/wellness/tips
 * Returns personalized wellness tips based on query params (skinType, isPregnant, etc.)
 */
router.get('/tips', (req, res) => {
  const { skinType, isPregnant, age } = req.query;

  const tips = [
    { id: 1, category: 'hydration', title: 'Drink 8 glasses of water daily', icon: '💧' },
    { id: 2, category: 'sleep', title: 'Aim for 7-9 hours of quality sleep', icon: '🌙' },
    { id: 3, category: 'nutrition', title: 'Include iron-rich foods in your diet', icon: '🥗' },
    { id: 4, category: 'mental', title: 'Practice 10 minutes of mindfulness daily', icon: '🧘' },
    { id: 5, category: 'exercise', title: 'Take a 30-minute walk outdoors', icon: '🚶‍♀️' },
  ];

  if (isPregnant === 'true') {
    tips.push(
      { id: 6, category: 'pregnancy', title: 'Take folic acid supplements daily', icon: '💊' },
      { id: 7, category: 'pregnancy', title: 'Avoid raw fish and unpasteurized dairy', icon: '🐟' }
    );
  }

  if (skinType === 'oily') {
    tips.push({ id: 8, category: 'skin', title: 'Use a gentle foaming cleanser twice daily', icon: '✨' });
  }

  res.json({ tips });
});

/**
 * POST /api/wellness/report
 * Generate wellbeing report from submitted data
 */
router.post('/report', (req, res) => {
  const { sleep, stress, exercise, nutrition, hydration } = req.body;

  const scores = { sleep, stress: 10 - stress, exercise, nutrition, hydration };
  const average = Object.values(scores).reduce((a, b) => a + Number(b), 0) / 5;
  const grade = average >= 8 ? 'Excellent' : average >= 6 ? 'Good' : average >= 4 ? 'Fair' : 'Needs Attention';

  res.json({
    overallScore: Math.round(average * 10),
    grade,
    breakdown: scores,
    recommendations: [
      stress > 7 ? 'Consider stress-management techniques like yoga or journaling.' : null,
      sleep < 6 ? 'Try establishing a consistent sleep schedule.' : null,
      hydration < 6 ? 'Increase your daily water intake.' : null,
    ].filter(Boolean),
  });
});

/**
 * GET /api/wellness/advisor
 * AI-style wellness advisor responses
 */
router.get('/advisor', (req, res) => {
  const { question } = req.query;
  // Placeholder response – replace with actual AI integration
  res.json({
    question,
    answer:
      'I recommend consulting a healthcare professional for personalized advice. In the meantime, ensure you stay hydrated, maintain a balanced diet, and get adequate rest.',
    disclaimer: 'This is not medical advice. Always consult a certified healthcare provider.',
  });
});

module.exports = router;
