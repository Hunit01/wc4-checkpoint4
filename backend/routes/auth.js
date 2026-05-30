/**
 * Authentication Routes
 * POST /api/auth/register  - Register new student
 * POST /api/auth/login     - Login and get JWT
 * GET  /api/auth/profile   - Protected: get logged-in user profile
 */
const express = require('express');
const bcrypt = require('bcryptjs');
const router = express.Router();
const { generateToken } = require('../utils/jwtHelper');
const { findUserByEmail, createUser } = require('../models/userModel');
const { authenticate } = require('../middleware/authMiddleware');

// ── POST /api/auth/register ───────────────────────────────────────────────────
router.post('/register', async (req, res) => {
  try {
    const { name, email, contactNumber, gender, password, confirmPassword } = req.body;

    // Validate all required fields are present
    if (!name || !email || !contactNumber || !gender || !password || !confirmPassword) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    // Check password match
    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match.' });
    }

    // Enforce minimum password length
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format.' });
    }

    // Check for duplicate email
    const existingUser = findUserByEmail(email.toLowerCase().trim());
    if (existingUser) {
      return res.status(409).json({ message: 'A student with this email already exists.' });
    }

    // Hash the password before storing
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new student record
    const newUser = {
      id: `STU-${Date.now()}`,
      name: name.trim(),
      email: email.toLowerCase().trim(),
      contactNumber: contactNumber.trim(),
      gender,
      password: hashedPassword,
      createdAt: new Date().toISOString(),
    };

    createUser(newUser);

    res.status(201).json({
      message: 'Student registered successfully! Please login.',
      userId: newUser.id,
    });
  } catch (error) {
    console.error('[Register] Error:', error);
    res.status(500).json({ message: 'Internal server error.', error: error.message });
  }
});

// ── POST /api/auth/login ──────────────────────────────────────────────────────
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate inputs
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    // Find student by email
    const user = findUserByEmail(email.toLowerCase().trim());
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    // Compare submitted password with stored hash
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    // Generate JWT token on successful authentication
    const token = generateToken({
      id: user.id,
      email: user.email,
      name: user.name,
    });

    res.status(200).json({
      message: 'Login successful!',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        gender: user.gender,
        contactNumber: user.contactNumber,
      },
    });
  } catch (error) {
    console.error('[Login] Error:', error);
    res.status(500).json({ message: 'Internal server error.', error: error.message });
  }
});

// ── GET /api/auth/profile (Protected) ────────────────────────────────────────
router.get('/profile', authenticate, (req, res) => {
  res.status(200).json({
    message: 'Profile fetched successfully.',
    user: req.user,
  });
});

module.exports = router;