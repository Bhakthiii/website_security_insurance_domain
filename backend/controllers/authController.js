
const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// =====================================
// CUSTOMER REGISTRATION
// =====================================

const register = async (req, res) => {
    let connection;

    try {
        const { fullName, email, phone, password } = req.body;

        if (!fullName || !email || !phone || !password) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required.'
            });
        }

        if (fullName.trim().length < 3) {
            return res.status(400).json({
                success: false,
                message: 'Name must contain at least 3 characters.'
            });
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.trim())) {
            return res.status(400).json({
                success: false,
                message: 'Please enter a valid email address.'
            });
        }

        if (!/^\d{10}$/.test(phone)) {
            return res.status(400).json({
                success: false,
                message: 'Phone number must contain exactly 10 digits.'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'Password must contain at least 8 characters.'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const passwordHash = await bcrypt.hash(password, 12);

        connection = await db.getConnection();
        await connection.beginTransaction();

        const [existingUsers] = await connection.execute(
            'SELECT user_id FROM users WHERE email = ?',
            [normalizedEmail]
        );

        if (existingUsers.length > 0) {
            await connection.rollback();

            return res.status(409).json({
                success: false,
                message: 'Email already registered.'
            });
        }

        const [customerResult] = await connection.execute(
            `INSERT INTO customers
            (full_name, email, phone)
            VALUES (?, ?, ?)`,
            [fullName.trim(), normalizedEmail, phone]
        );

        await connection.execute(
            `INSERT INTO users
            (customer_id, email, password_hash, role)
            VALUES (?, ?, ?, ?)`,
            [
                customerResult.insertId,
                normalizedEmail,
                passwordHash,
                'CUSTOMER'
            ]
        );

        await connection.commit();

        return res.status(201).json({
            success: true,
            message: 'Customer registered successfully!',
            customerId: customerResult.insertId
        });

    } catch (error) {
        if (connection) {
            await connection.rollback();
        }

        console.error('Registration Error:', error.message);

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                success: false,
                message: 'Email already registered.'
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Registration failed. Please try again.'
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
};


// =====================================
// CUSTOMER LOGIN
// =====================================

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required.'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const [users] = await db.execute(
            `SELECT
                user_id,
                customer_id,
                email,
                password_hash,
                role
             FROM users
             WHERE email = ?`,
            [normalizedEmail]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        const user = users[0];

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        if (!process.env.JWT_SECRET) {
            throw new Error('JWT_SECRET is not configured.');
        }

        const token = jwt.sign(
            {
                userId: user.user_id,
                customerId: user.customer_id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1h'
            }
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 60 * 60 * 1000,
            path: '/'
        });

        return res.status(200).json({
            success: true,
            message: 'Login successful!',
            user: {
                userId: user.user_id,
                customerId: user.customer_id,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error('Login Error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Login failed. Please try again.'
        });
    }
};


// =====================================
// GET LOGGED-IN CUSTOMER PROFILE
// =====================================

const getProfile = async (req, res) => {
    try {
        const customerId = req.user.customerId;

        if (!customerId) {
            return res.status(403).json({
                success: false,
                message: 'Customer account required.'
            });
        }

        const [customers] = await db.execute(
            `SELECT
                customer_id AS customerId,
                full_name AS fullName,
                email,
                phone
             FROM customers
             WHERE customer_id = ?`,
            [customerId]
        );

        if (customers.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Customer profile not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Customer profile fetched successfully!',
            customer: customers[0]
        });

    } catch (error) {
        console.error('Profile Error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Unable to fetch customer profile.'
        });
    }
};


// =====================================
// CUSTOMER LOGOUT
// =====================================

const logout = (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/'
    });

    return res.status(200).json({
        success: true,
        message: 'Logout successful!'
    });
};


// =====================================
// EXPORT CONTROLLERS
// =====================================

module.exports = {
    register,
    login,
    getProfile,
    logout
};
