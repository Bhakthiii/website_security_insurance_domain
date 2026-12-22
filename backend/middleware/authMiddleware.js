
const jwt = require('jsonwebtoken');

// =====================================
// JWT AUTHENTICATION MIDDLEWARE
// =====================================

const authenticateToken = (req, res, next) => {

    const token = req.cookies?.token;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required. Please login.'
        });
    }

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: 'Invalid or expired authentication token.'
        });

    }
};

module.exports = { authenticateToken };
