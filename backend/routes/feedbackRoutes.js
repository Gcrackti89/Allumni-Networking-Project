const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all feedbacks
router.get('/', async (req, res) => {
    try {
        const query = `
            SELECT f.*, a.name as author_name, a.course as author_course
            FROM feedbacks f
            LEFT JOIN alumni a ON f.alumni_id = a.id
            ORDER BY f.created_at DESC
        `;
        const [feedbacks] = await db.execute(query);
        res.status(200).json({ success: true, data: feedbacks });
    } catch (error) {
        console.error('Error fetching feedbacks:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Get feedbacks by user
router.get('/user/:alumni_id', async (req, res) => {
    try {
        const [feedbacks] = await db.execute(
            'SELECT * FROM feedbacks WHERE alumni_id = ? ORDER BY created_at DESC',
            [req.params.alumni_id]
        );
        res.status(200).json({ success: true, data: feedbacks });
    } catch (error) {
        console.error('Error fetching user feedbacks:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Get feedback summary
router.get('/summary', async (req, res) => {
    try {
        const [total] = await db.execute('SELECT COUNT(*) as count FROM feedbacks');
        const [avgRating] = await db.execute('SELECT COALESCE(AVG(rating),0) as avg_rating FROM feedbacks');
        const [byCategory] = await db.execute('SELECT category, COUNT(*) as count, AVG(rating) as avg_rating FROM feedbacks GROUP BY category');
        res.status(200).json({
            success: true,
            data: {
                total: total[0].count,
                avg_rating: parseFloat(avgRating[0].avg_rating).toFixed(1),
                by_category: byCategory
            }
        });
    } catch (error) {
        console.error('Error fetching feedback summary:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Submit feedback
router.post('/', async (req, res) => {
    try {
        const { alumni_id, category, rating, subject, message } = req.body;
        if (!subject || !message) {
            return res.status(400).json({ success: false, message: 'Subject and message are required' });
        }
        const [result] = await db.execute(
            'INSERT INTO feedbacks (alumni_id, category, rating, subject, message) VALUES (?, ?, ?, ?, ?)',
            [alumni_id || null, category || 'General', rating || 5, subject, message]
        );
        res.status(201).json({ success: true, message: 'Feedback submitted', feedbackId: result.insertId });
    } catch (error) {
        console.error('Error submitting feedback:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Delete feedback
router.delete('/:id', async (req, res) => {
    try {
        const [result] = await db.execute('DELETE FROM feedbacks WHERE id = ?', [req.params.id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Feedback not found' });
        }
        res.status(200).json({ success: true, message: 'Feedback deleted' });
    } catch (error) {
        console.error('Error deleting feedback:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
