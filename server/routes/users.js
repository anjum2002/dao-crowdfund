const express = require('express');
const router = express.Router();

// In-memory storage (replace with database in production)
let users = [];

// Register user
router.post('/register', async (req, res) => {
    try {
        const { address, username, email, profileImage } = req.body;
        
        // Check if user exists
        const existingUser = users.find(u => u.address === address);
        if (existingUser) {
            return res.status(400).json({ error: 'User already registered' });
        }
        
        const newUser = {
            address,
            username,
            email,
            profileImage: profileImage || `https://api.dicebear.com/7.x/avataaars/svg?seed=${address}`,
            totalContributed: 0,
            projectsCreated: 0,
            projectsBacked: 0,
            registeredAt: new Date()
        };
        
        users.push(newUser);
        res.json({ success: true, user: newUser });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get user by address
router.get('/:address', async (req, res) => {
    try {
        const user = users.find(u => u.address === req.params.address);
        
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update user
router.put('/:address', async (req, res) => {
    try {
        const { username, email, profileImage } = req.body;
        const userIndex = users.findIndex(u => u.address === req.params.address);
        
        if (userIndex === -1) {
            return res.status(404).json({ error: 'User not found' });
        }
        
        users[userIndex] = {
            ...users[userIndex],
            username: username || users[userIndex].username,
            email: email || users[userIndex].email,
            profileImage: profileImage || users[userIndex].profileImage
        };
        
        res.json({ success: true, user: users[userIndex] });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all users
router.get('/', async (req, res) => {
    try {
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
