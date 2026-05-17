const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all success stories
router.get('/', async (req, res) => {
    try {
        const query = `
            SELECT s.*, a.name as author_name, a.course as author_course
            FROM success_stories s
            LEFT JOIN alumni a ON s.alumni_id = a.id
            ORDER BY s.created_at DESC
        `;
        const [stories] = await db.execute(query);
        res.status(200).json({ success: true, data: stories });
    } catch (error) {
        console.error('Error fetching stories:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Create new story
router.post('/', async (req, res) => {
    try {
        const { alumni_id, title, content, achievement } = req.body;
        if (!title || !content) {
            return res.status(400).json({ success: false, message: 'Title and content are required' });
        }
        const [result] = await db.execute(
            'INSERT INTO success_stories (alumni_id, title, content, achievement) VALUES (?, ?, ?, ?)',
            [alumni_id || null, title, content, achievement || '']
        );
        res.status(201).json({ success: true, message: 'Story submitted', storyId: result.insertId });
    } catch (error) {
        console.error('Error creating story:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Delete story
router.delete('/:id', async (req, res) => {
    try {
        const [result] = await db.execute('DELETE FROM success_stories WHERE id = ?', [req.params.id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Story not found' });
        }
        res.status(200).json({ success: true, message: 'Story deleted' });
    } catch (error) {
        console.error('Error deleting story:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
