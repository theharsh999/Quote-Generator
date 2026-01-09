const express = require('express');
const router = express.Router();
const Quote = require('../models/Quotes');
const { authMiddleware } = require('../middlewares/authMiddleware');

// GET all quotes (with optional category filter)
router.get('/', async (req, res) => {
    try {
        const { category } = req.query;
        const quotes = await Quote.find(category ? { category } : {});
        res.json(quotes);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// POST new quote (protected)
router.post('/', authMiddleware, async (req, res) => {
    try {
        const { text, author, category } = req.body;
        const quote = new Quote({ text, author, category });
        await quote.save();
        res.status(201).json(quote);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// DELETE quote (protected)
router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        await Quote.findByIdAndDelete(req.params.id);
        res.json({ message: 'Quote deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// PUT update quote (protected)
router.put('/:id', authMiddleware, async (req, res) => {
    try {
        const { text, author, category } = req.body;
        const quote = await Quote.findByIdAndUpdate(
            req.params.id,
            { text, author, category },
            { new: true }
        );
        res.json(quote);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;