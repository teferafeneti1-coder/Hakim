require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const morgan  = require('morgan');

const authRoutes        = require('./routes/auth');
const wellnessRoutes    = require('./routes/wellness');
const pregnancyRoutes   = require('./routes/pregnancy');
const cycleRoutes       = require('./routes/cycle');
const agricultureRoutes = require('./routes/agriculture');
const emergencyRoutes   = require('./routes/emergency');
const spaRoutes         = require('./routes/spa');
const aiRoutes          = require('./routes/ai');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.use('/api/auth',        authRoutes);
app.use('/api/wellness',    wellnessRoutes);
app.use('/api/pregnancy',   pregnancyRoutes);
app.use('/api/cycle',       cycleRoutes);
app.use('/api/agriculture', agricultureRoutes);
app.use('/api/emergency',   emergencyRoutes);
app.use('/api/spa',         spaRoutes);
app.use('/api/ai',          aiRoutes);

app.get('/api/health', (req, res) =>
  res.json({ status: 'OK', db: 'Supabase PostgreSQL', timestamp: new Date() })
);

app.use((req, res) =>
  res.status(404).json({ message: `Route ${req.originalUrl} not found.` })
);
app.use((err, req, res, next) => {
  console.error('[Error]', err.stack);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error.' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀  Hakim API running on http://localhost:${PORT}`);
  console.log(`🗄️   Database: Supabase PostgreSQL`);
});

module.exports = app;
