const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all donations
router.get('/', async (req, res) => {
    try {
        const query = `
            SELECT d.*, a.name as donor_name, a.email as donor_email
            FROM donations d 
            LEFT JOIN alumni a ON d.alumni_id = a.id
            ORDER BY d.donation_date DESC
        `;
        const [donations] = await db.execute(query);
        res.status(200).json({ success: true, data: donations });
    } catch (error) {
        console.error('Error fetching donations:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Get donations by specific user
router.get('/user/:alumni_id', async (req, res) => {
    try {
        const [donations] = await db.execute('SELECT * FROM donations WHERE alumni_id = ? ORDER BY donation_date DESC', [req.params.alumni_id]);
        res.status(200).json({ success: true, data: donations });
    } catch (error) {
        console.error('Error fetching user donations:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Get donation summary for a user
router.get('/summary/:alumni_id', async (req, res) => {
    try {
        const [summary] = await db.execute(
            'SELECT COUNT(*) as total_count, COALESCE(SUM(amount),0) as total_amount FROM donations WHERE alumni_id = ?',
            [req.params.alumni_id]
        );
        const [byCause] = await db.execute(
            'SELECT cause, COUNT(*) as count, SUM(amount) as total FROM donations WHERE alumni_id = ? GROUP BY cause',
            [req.params.alumni_id]
        );
        res.status(200).json({ success: true, data: { ...summary[0], by_cause: byCause } });
    } catch (error) {
        console.error('Error fetching donation summary:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// In-memory store for simulated OTPs (resets on server restart)
const pendingPayments = new Map();

// Initiate simulated payment
router.post('/initiate-payment', async (req, res) => {
    try {
        const { alumni_id, amount, cause, payment_method, details } = req.body;

        if (!alumni_id || !amount) {
            return res.status(400).json({ success: false, message: 'Please provide alumni_id and amount' });
        }

        // Generate a simple transaction ID and simulated OTP
        const transactionId = 'TXN-' + Math.random().toString(36).substr(2, 9).toUpperCase();
        const otp = '123456'; // Simulated OTP for all transactions

        // Store payment info temporarily
        pendingPayments.set(transactionId, { alumni_id, amount, cause, payment_method, details });

        res.status(200).json({
            success: true,
            message: 'OTP sent to your mobile/email (Simulated: 123456)',
            transactionId: transactionId,
            otp: otp // Returning it for easy testing/simulation
        });
    } catch (error) {
        console.error('Error initiating payment:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Verify OTP and complete donation
router.post('/verify-otp', async (req, res) => {
    try {
        const { transactionId, otp } = req.body;

        if (!transactionId || !otp) {
            return res.status(400).json({ success: false, message: 'Transaction ID and OTP are required' });
        }

        const payment = pendingPayments.get(transactionId);

        if (!payment) {
            return res.status(404).json({ success: false, message: 'Transaction not found or expired' });
        }

        if (otp !== '123456') {
            return res.status(400).json({ success: false, message: 'Invalid OTP' });
        }

        const { alumni_id, amount, cause, payment_method } = payment;

        const [result] = await db.execute(
            'INSERT INTO donations (alumni_id, amount, cause, payment_method) VALUES (?, ?, ?, ?)',
            [alumni_id, amount, cause || 'Education Support', payment_method || 'Credit/Debit Card']
        );

        // Remove from pending
        pendingPayments.delete(transactionId);

        res.status(201).json({
            success: true,
            message: 'Donation successful! Thank you for your support.',
            donationId: result.insertId
        });
    } catch (error) {
        console.error('Error verifying OTP:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Legacy direct donation endpoint (fallback)
router.post('/', async (req, res) => {
    try {
        const { alumni_id, amount, cause, payment_method } = req.body;
        if (!alumni_id || !amount) return res.status(400).json({ success: false, message: 'Missing fields' });

        const [result] = await db.execute(
            'INSERT INTO donations (alumni_id, amount, cause, payment_method) VALUES (?, ?, ?, ?)',
            [alumni_id, amount, cause || 'Education Support', payment_method || 'Credit/Debit Card']
        );
        res.status(201).json({ success: true, message: 'Donation recorded', donationId: result.insertId });
    } catch (error) {
        console.error('Error processing donation:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
