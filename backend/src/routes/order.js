const express = require('express');
const router = express.Router();
const authenticateJWT = require('../middleware/auth');
const permitRoles = require('../middleware/role');
const orderController = require('../controllers/orderController');

// Only customers can place orders
router.post('/', authenticateJWT, permitRoles('customer'), orderController.placeOrder);

// Customers can view their orders
router.get('/my-orders', authenticateJWT, permitRoles('customer'), orderController.getOrdersByUser);

// Admin can view all orders
router.get('/all', authenticateJWT, permitRoles('admin'), orderController.getAllOrders);

module.exports = router;