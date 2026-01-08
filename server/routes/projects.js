const express = require('express');
const router = express.Router();

// In-memory storage
let projects = [];

// Create project
router.post('/', async (req, res) => {
    try {
        const {
            name,
            description,
            creator,
            goalAmount,
            category,
            imageUrl,
            contractAddress
        } = req.body;
        
        const newProject = {
            id: projects.length + 1,
            name,
            description,
            creator,
            goalAmount,
            category,
            imageUrl: imageUrl || `https://picsum.photos/seed/${projects.length}/800/600`,
            contractAddress,
            currentAmount: 0,
            contributors: 0,
            createdAt: new Date(),
            isActive: true
        };
        
        projects.push(newProject);
        res.json({ success: true, project: newProject });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all projects
router.get('/', async (req, res) => {
    try {
        const { category, creator, search } = req.query;
        
        let filtered = projects;
        
        if (category && category !== 'all') {
            filtered = filtered.filter(p => p.category === category);
        }
        
        if (creator) {
            filtered = filtered.filter(p => p.creator.toLowerCase() === creator.toLowerCase());
        }
        
        if (search) {
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(search.toLowerCase()) ||
                p.description.toLowerCase().includes(search.toLowerCase())
            );
        }
        
        res.json(filtered);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get project by ID
router.get('/:id', async (req, res) => {
    try {
        const project = projects.find(p => p.id === parseInt(req.params.id));
        
        if (!project) {
            return res.status(404).json({ error: 'Project not found' });
        }
        
        res.json(project);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update project
router.put('/:id', async (req, res) => {
    try {
        const { currentAmount, contributors, isActive } = req.body;
        const projectIndex = projects.findIndex(p => p.id === parseInt(req.params.id));
        
        if (projectIndex === -1) {
            return res.status(404).json({ error: 'Project not found' });
        }
        
        if (currentAmount !== undefined) {
            projects[projectIndex].currentAmount = currentAmount;
        }
        if (contributors !== undefined) {
            projects[projectIndex].contributors = contributors;
        }
        if (isActive !== undefined) {
            projects[projectIndex].isActive = isActive;
        }
        
        res.json({ success: true, project: projects[projectIndex] });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
