const express = require('express');
const router = express.Router();
const authenticateJWT = require('../middleware/auth');
const permitRoles = require('../middleware/role');
const adminController = require('../controllers/adminController');

// Protect all admin routes
router.use(authenticateJWT, permitRoles('admin'));

// Route to get all designs for admin review
router.get('/designs', adminController.getAllDesigns);

// Route to approve or reject a design submission
router.put('/designs/:id', adminController.moderateDesign);

// Route to get all orders
router.get('/orders', adminController.getAllOrders);

// Route to get top 20 designs
router.get('/top-designs', adminController.getTopDesigns);

// Route to announce winners
router.post('/announce-winners', adminController.announceWinners);

module.exports = router;