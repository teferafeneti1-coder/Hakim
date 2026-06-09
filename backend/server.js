require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');

// ─── Route Imports ────────────────────────────────────────────────────────────
const authRoutes = require('./routes/auth');
const wellnessRoutes = require('./routes/wellness');
const pregnancyRoutes = require('./routes/pregnancy');
const cycleRoutes = require('./routes/cycle');
const agricultureRoutes = require('./routes/agriculture');
const emergencyRoutes = require('./routes/emergency');
const spaRoutes = require('./routes/spa');
const aiRoutes   = require('./routes/ai');

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/wellness', wellnessRoutes);
app.use('/api/pregnancy', pregnancyRoutes);
app.use('/api/cycle', cycleRoutes);
app.use('/api/agriculture', agricultureRoutes);
app.use('/api/emergency', emergencyRoutes);
app.use('/api/spa', spaRoutes);
app.use('/api/ai', aiRoutes);

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date(), version: '1.0.0' });
});

// ─── 404 Handler ─────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found.` });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('[Error]', err.stack);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error.' });
});

// ─── Connect to MongoDB & Start Server ───────────────────────────────────────
const PORT = process.env.PORT || 5000;

// Start HTTP server immediately so frontend can connect
const server = app.listen(PORT, () => {
  console.log(`🚀  Hakim API running on http://localhost:${PORT}`);
});

mongoose
  .connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 10000,
    socketTimeoutMS: 45000,
  })
  .then(() => {
    console.log('✅  MongoDB connected');
  })
  .catch((err) => {
    console.error('⚠️  MongoDB connection failed:', err.message);
    console.error('    Please whitelist your IP in MongoDB Atlas → Network Access → Add IP Address → Allow Access from Anywhere (0.0.0.0/0)');
    // Keep server running — AI chat and static features still work
  });

module.exports = app;
