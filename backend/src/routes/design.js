const express = require('express');
const router = express.Router();
const authenticateJWT = require('../middleware/auth');
const permitRoles = require('../middleware/role');
const designController = require('../controllers/designController');

// Only designers can submit
router.post('/submit', authenticateJWT, permitRoles('designer'), designController.submitDesign);

// Anyone can view designs
router.get('/', designController.getAllDesigns);

// Get designs by the logged-in designer
router.get('/my-designs', authenticateJWT, permitRoles('designer'), designController.getDesignsByDesigner);

module.exports = router;