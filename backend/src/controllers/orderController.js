const Order = require('../models/Order');
const { getState } = require('../utils/cycleManager');

// Create a new order
exports.createOrder = async (req, res) => {
    try {
        const { designId, size, customerDetails } = req.body;
        const newOrder = new Order({
            designId,
            size,
            customerDetails,
        });
        await newOrder.save();
        res.status(201).json({ message: 'Order created successfully', order: newOrder });
    } catch (error) {
        res.status(500).json({ message: 'Error creating order', error: error.message });
    }
};

// Get all orders
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate('designId');
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error: error.message });
    }
};

// Get orders by user
exports.getOrdersByUser = async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user.id }).populate('designId');
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching user orders', error: error.message });
    }
};

// Update order status (mocked for now)
exports.updateOrderStatus = async (req, res) => {
    try {
        const { orderId, status } = req.body;
        const updatedOrder = await Order.findByIdAndUpdate(orderId, { status }, { new: true });
        res.status(200).json({ message: 'Order status updated', order: updatedOrder });
    } catch (error) {
        res.status(500).json({ message: 'Error updating order status', error: error.message });
    }
};

exports.placeOrder = async (req, res) => {
    const state = getState();
    if (state.currentPhase !== 'shopping') {
        return res.status(403).json({ message: 'Shopping window is not open right now.' });
    }

    try {
        const { designId, size, customerDetails } = req.body;
        const userId = req.user.id;
        const newOrder = new Order({
            designId,
            size,
            customerDetails,
            userId,
        });
        await newOrder.save();
        res.status(201).json({ message: 'Order placed successfully', order: newOrder });
    } catch (error) {
        res.status(500).json({ message: 'Error placing order', error: error.message });
    }
};