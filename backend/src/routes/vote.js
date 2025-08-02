const express = require('express');
const router = express.Router();
const authenticateJWT = require('../middleware/auth');
const permitRoles = require('../middleware/role');
const voteController = require('../controllers/voteController');

// Only customers can vote
router.post('/submit', authenticateJWT, permitRoles('customer'), voteController.submitVote);

// Anyone can see top designs
router.get('/top', voteController.getTopDesigns);

module.exports = router;