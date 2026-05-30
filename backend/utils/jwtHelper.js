/**
 * JWT Helper Utility
 * Handles JWT token generation and verification for secure authentication
 */
const jwt = require('jsonwebtoken');

// Secret key for signing tokens (in production, store in .env file)
const SECRET_KEY = 'school_students_jwt_secret_2026';
const TOKEN_EXPIRY = '2h';

/**
 * Generate a signed JWT token
 * @param {Object} payload - Data to encode (user id, email, name)
 * @returns {string} Signed JWT token
 */
const generateToken = (payload) => {
  return jwt.sign(payload, SECRET_KEY, { expiresIn: TOKEN_EXPIRY });
};

/**
 * Verify and decode a JWT token
 * @param {string} token - JWT token string
 * @returns {Object|null} Decoded payload or null if invalid/expired
 */
const verifyToken = (token) => {
  try {
    return jwt.verify(token, SECRET_KEY);
  } catch (error) {
    console.error('[JWT] Verification failed:', error.message);
    return null;
  }
};

module.exports = { generateToken, verifyToken };