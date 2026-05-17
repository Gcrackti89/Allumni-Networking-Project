const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all jobs
router.get('/', async (req, res) => {
    try {
        const query = `
            SELECT j.*, a.name as posted_by_name 
            FROM jobs j 
            LEFT JOIN alumni a ON j.posted_by = a.id
            ORDER BY j.created_at DESC
        `;
        const [jobs] = await db.execute(query);
        res.status(200).json({ success: true, data: jobs });
    } catch (error) {
        console.error('Error fetching jobs:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Post a new job
router.post('/', async (req, res) => {
    try {
        const { title, company, description, posted_by } = req.body;

        if (!title || !company || !posted_by) {
            return res.status(400).json({ success: false, message: 'Please provide title, company and posted_by' });
        }

        const [result] = await db.execute(
            'INSERT INTO jobs (title, company, description, posted_by) VALUES (?, ?, ?, ?)',
            [title, company, description, posted_by]
        );

        res.status(201).json({
            success: true,
            message: 'Job posted successfully',
            jobId: result.insertId
        });
    } catch (error) {
        console.error('Error posting job:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;
