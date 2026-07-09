const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const db = require('../db');
const { JWT_SECRET, authenticateToken } = require('../middleware/auth');

// 1.1 User Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Validations
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: [
        { field: 'email', message: 'Email and password are required.' }
      ]
    });
  }

  // Email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: [
        { field: 'email', message: 'Email format must be valid.' }
      ]
    });
  }

  // Look up user
  const user = db.find('users', u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  }

  // Compare passwords
  const passwordMatch = bcrypt.compareSync(password, user.password);
  if (!passwordMatch) {
    return res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  }

  // Generate tokens
  const payload = {
    userId: user.userId,
    role: user.role,
    organizationId: user.organizationId,
    name: user.name
  };

  const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });
  const refreshToken = jwt.sign({ userId: user.userId }, JWT_SECRET, { expiresIn: '7d' });

  return res.status(200).json({
    success: true,
    message: 'Login successful',
    data: {
      accessToken,
      refreshToken,
      expiresIn: 3600,
      user: {
        userId: user.userId,
        role: user.role,
        organizationId: user.organizationId,
        name: user.name
      }
    }
  });
});

// 1.2 Refresh Token
router.post('/refresh-token', (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(400).json({
      success: false,
      message: 'Refresh token is required.'
    });
  }

  try {
    const decoded = jwt.verify(refreshToken, JWT_SECRET);
    const user = db.find('users', u => u.userId === decoded.userId);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid user session.'
      });
    }

    const payload = {
      userId: user.userId,
      role: user.role,
      organizationId: user.organizationId,
      name: user.name
    };
    const newAccessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

    return res.status(200).json({
      success: true,
      message: 'Token refreshed',
      data: {
        accessToken: newAccessToken,
        expiresIn: 3600
      }
    });
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired refresh token.'
    });
  }
});

// 1.3 Logout
router.post('/logout', authenticateToken, (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Session invalidated successfully.'
  });
});

module.exports = router;
