const express = require('express');
const router = express.Router();

// In-memory storage
let contributions = [];

// Add contribution
router.post('/', async (req, res) => {
    try {
        const {
            projectId,
            contributor,
            amount,
            txHash
        } = req.body;
        
        const newContribution = {
            id: contributions.length + 1,
            projectId,
            contributor,
            amount,
            txHash,
            timestamp: new Date()
        };
        
        contributions.push(newContribution);
        res.json({ success: true, contribution: newContribution });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get contributions by project
router.get('/project/:projectId', async (req, res) => {
    try {
        const projectContributions = contributions.filter(
            c => c.projectId === parseInt(req.params.projectId)
        );
        
        res.json(projectContributions);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get contributions by user
router.get('/user/:address', async (req, res) => {
    try {
        const userContributions = contributions.filter(
            c => c.contributor.toLowerCase() === req.params.address.toLowerCase()
        );
        
        res.json(userContributions);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all contributions
router.get('/', async (req, res) => {
    try {
        res.json(contributions);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
