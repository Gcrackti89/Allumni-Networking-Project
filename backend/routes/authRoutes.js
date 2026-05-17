const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Register
router.post('/register', async (req, res) => {
    try {
        const { name, email, phone, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: 'Missing required fields' });
        }

        // Check if email already exists
        const [existing] = await db.execute('SELECT id FROM alumni WHERE email = ?', [email]);
        if (existing.length > 0) {
            return res.status(400).json({ success: false, message: 'Email already registered' });
        }

        const [result] = await db.execute(
            'INSERT INTO alumni (name, email, phone, password) VALUES (?, ?, ?, ?)',
            [name, email, phone || '', password]
        );

        res.status(201).json({ 
            success: true, 
            message: 'Registration successful', 
            user: { id: result.insertId, name, email } 
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const [users] = await db.execute('SELECT * FROM alumni WHERE email = ? AND password = ?', [email, password]);
        
        if (users.length === 0) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        res.status(200).json({ 
            success: true, 
            message: 'Login successful', 
            user: users[0] 
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
