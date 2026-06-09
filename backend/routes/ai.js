const Groq = require('groq-sdk');
const express = require('express');
const router = express.Router();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// POST /api/ai/chat  — generic Groq proxy, keeps API key server-side
router.post('/chat', async (req, res) => {
  const { system, message, maxTokens = 300 } = req.body;
  if (!message) return res.status(400).json({ error: 'message required' });
  try {
    const completion = await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      max_tokens: maxTokens,
      messages: [
        ...(system ? [{ role: 'system', content: system }] : []),
        { role: 'user', content: message },
      ],
    });
    res.json({ text: completion.choices[0]?.message?.content || '' });
  } catch (err) {
    console.error('Groq error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
