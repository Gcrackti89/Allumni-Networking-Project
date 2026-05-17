const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all events
router.get('/', async (req, res) => {
    try {
        const [events] = await db.execute('SELECT * FROM events ORDER BY event_date DESC');
        res.status(200).json({ success: true, data: events });
    } catch (error) {
        console.error('Error fetching events:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Create new event
router.post('/', async (req, res) => {
    try {
        const { title, description, event_date, location, event_type, created_by } = req.body;
        if (!title || !event_date) {
            return res.status(400).json({ success: false, message: 'Title and event_date are required' });
        }
        const [result] = await db.execute(
            'INSERT INTO events (title, description, event_date, location, event_type, created_by) VALUES (?, ?, ?, ?, ?, ?)',
            [title, description || '', event_date, location || 'LPU Campus', event_type || 'Reunion', created_by || null]
        );
        res.status(201).json({ success: true, message: 'Event created', eventId: result.insertId });
    } catch (error) {
        console.error('Error creating event:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
