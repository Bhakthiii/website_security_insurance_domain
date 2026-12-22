
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const db = require('./config/db');

const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = 5000;

// =====================================
// SECURITY CONFIGURATION
// =====================================

// Hide Express technology information
app.disable('x-powered-by');

// Enable Helmet Security Headers
app.use(helmet());

// =====================================
// CORS CONFIGURATION
// =====================================

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

// =====================================
// BODY PARSING MIDDLEWARE
// =====================================

app.use(express.json());
app.use(cookieParser());

// =====================================
// AUTHENTICATION ROUTES
// =====================================

app.use('/api/auth', authRoutes);

// =====================================
// AUTH TEST ROUTE
// =====================================

app.get('/api/auth/me-test', (req, res) => {
    res.json({
        success: true,
        message: 'Auth route is reaching server.js'
    });
});

// =====================================
// HOME ROUTE
// =====================================

app.get('/', (req, res) => {
    res.send('SecureSure Insurance Backend is Running!');
});

// =====================================
// HEALTH CHECK API
// =====================================

app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'SecureSure Backend is working!',
        status: 'Server Online'
    });
});

// =====================================
// MYSQL DATABASE TEST
// =====================================

app.get('/api/db-test', async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT DATABASE() AS database_name'
        );

        res.status(200).json({
            success: true,
            message: 'MySQL Database Connected Successfully!',
            database: rows[0].database_name
        });

    } catch (error) {
        console.error(
            'Database Connection Error:',
            error.message
        );

        res.status(500).json({
            success: false,
            message: 'Database Connection Failed'
        });
    }
});

// =====================================
// START SERVER
// =====================================

app.listen(PORT, () => {
    console.log(
        `SecureSure Insurance Backend running at http://localhost:${PORT}`
    );
});
