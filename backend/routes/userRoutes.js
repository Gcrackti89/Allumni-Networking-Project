const express = require('express');
const router = express.Router();
const db = require('../config/db');
const multer = require('multer');
const path = require('path');

// Multer storage config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../uploads'));
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
    fileFilter: (req, file, cb) => {
        const allowed = /jpeg|jpg|png|gif|webp/;
        const ext = allowed.test(path.extname(file.originalname).toLowerCase());
        const mime = allowed.test(file.mimetype);
        if (ext && mime) cb(null, true);
        else cb(new Error('Only image files are allowed'));
    }
});

// Get all alumni (Networking)
router.get('/', async (req, res) => {
    try {
        const [alumni] = await db.execute('SELECT id, name, email, course, skills, university, profile_pic, created_at FROM alumni');
        res.status(200).json({ success: true, data: alumni });
    } catch (error) {
        console.error('Error fetching alumni:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Get single alumni profile
router.get('/:id', async (req, res) => {
    try {
        const [alumni] = await db.execute('SELECT id, name, email, course, skills, university, profile_pic, created_at FROM alumni WHERE id = ?', [req.params.id]);
        
        if (alumni.length === 0) {
            return res.status(404).json({ success: false, message: 'Alumni not found' });
        }
        
        res.status(200).json({ success: true, data: alumni[0] });
    } catch (error) {
        console.error('Error fetching alumni profile:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Add new alumni with optional profile picture
router.post('/', upload.single('profile_pic'), async (req, res) => {
    try {
        const { name, email, password, course, department, skills, university } = req.body;
        if (!name || !email) {
            return res.status(400).json({ success: false, message: 'Name and email are required' });
        }
        const [existing] = await db.execute('SELECT id FROM alumni WHERE email = ?', [email]);
        if (existing.length > 0) {
            return res.status(400).json({ success: false, message: 'Email already exists' });
        }
        const pwd = password || '123456';
        const uni = university || 'Lovely Professional University';
        const dept = department || course || '';
        const profilePic = req.file ? '/uploads/' + req.file.filename : null;
        const [result] = await db.execute(
            'INSERT INTO alumni (name, email, password, course, skills, university, profile_pic) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [name, email, pwd, dept, skills || '', uni, profilePic]
        );
        res.status(201).json({ success: true, message: 'Alumni added successfully', alumniId: result.insertId });
    } catch (error) {
        console.error('Error adding alumni:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Delete alumni
router.delete('/:id', async (req, res) => {
    try {
        const [alumni] = await db.execute('SELECT id FROM alumni WHERE id = ?', [req.params.id]);
        if (alumni.length === 0) {
            return res.status(404).json({ success: false, message: 'Alumni not found' });
        }
        await db.execute('DELETE FROM alumni WHERE id = ?', [req.params.id]);
        res.status(200).json({ success: true, message: 'Alumni deleted successfully' });
    } catch (error) {
        console.error('Error deleting alumni:', error);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;

