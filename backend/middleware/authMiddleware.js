/**
 * Authentication Middleware
 * Validates JWT Bearer tokens on protected routes
 */
const { verifyToken } = require('../utils/jwtHelper');

/**
 * Middleware to protect routes using JWT
 * Expects: Authorization: Bearer <token>
 */
const authenticate = (req, res, next) => {
  // Extract token from Authorization header
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Format: "Bearer <token>"

  if (!token) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  // Verify the token
  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(403).json({ message: 'Invalid or expired token.' });
  }

  // Attach decoded user info to request object
  req.user = decoded;
  next();
};

module.exports = { authenticate };