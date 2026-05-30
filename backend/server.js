/**
 * Entry Point - School Students Registration Backend
 * Author: [Your Name] | Student ID: [Your ID]
 */
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');

// Initialize Express application
const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware Configuration ──────────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ── Route Configuration ───────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ message: 'School Registration API is running', status: 'OK' });
});

// ── Start Server ──────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});