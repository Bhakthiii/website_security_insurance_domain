
const express = require('express');
const router = express.Router();

const rateLimit = require('express-rate-limit');

const {
    register,
    login,
    getProfile,
    logout
} = require('../controllers/authController');

const {
    authenticateToken
} = require('../middleware/authMiddleware');

// =====================================
// LOGIN RATE LIMITER
// =====================================

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 5,                 // Maximum 5 requests
    standardHeaders: 'draft-8',
    legacyHeaders: false,

    message: {
        success: false,
        message: 'Too many login attempts. Please try again after 15 minutes.'
    }
});

// =====================================
// CUSTOMER REGISTRATION
// =====================================

router.post('/register', register);

// =====================================
// CUSTOMER LOGIN
// =====================================

router.post('/login', loginLimiter, login);

// =====================================
// CUSTOMER PROFILE
// =====================================

router.get('/me', authenticateToken, getProfile);

// =====================================
// CUSTOMER LOGOUT
// =====================================

router.post('/logout', logout);

// =====================================
// AUTHENTICATION TEST ROUTE
// =====================================

router.get('/test', (req, res) => {
    res.status(200).send(
        'SecureSure Auth Routes are Working!'
    );
});

// =====================================
// EXPORT ROUTER
// =====================================

module.exports = router;
