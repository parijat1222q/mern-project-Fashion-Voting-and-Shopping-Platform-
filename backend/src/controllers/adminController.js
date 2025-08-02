const Design = require('../models/Design');
const Order = require('../models/Order');
const Vote = require('../models/Vote');

// Get all designs for admin review
exports.getAllDesigns = async (req, res) => {
    try {
        const designs = await Design.find().populate('designerId', 'username');
        res.status(200).json(designs);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching designs', error });
    }
};

// Approve or reject a design submission
exports.moderateDesign = async (req, res) => {
    const { designId, approved } = req.body;
    try {
        const design = await Design.findByIdAndUpdate(designId, { approved }, { new: true });
        res.status(200).json(design);
    } catch (error) {
        res.status(500).json({ message: 'Error moderating design', error });
    }
};

// Get all orders for admin review
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate('designId', 'title')
            .populate('userId', 'username');
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error });
    }
};

// Announce top 20 designs based on votes
exports.getTopDesigns = async (req, res) => {
    try {
        const topDesigns = await Vote.aggregate([
            { $group: { _id: "$designId", totalVotes: { $sum: 1 } } },
            { $sort: { totalVotes: -1 } },
            { $limit: 20 },
            {
                $lookup: {
                    from: "designs",
                    localField: "_id",
                    foreignField: "_id",
                    as: "design"
                }
            },
            { $unwind: "$design" }
        ]);
        res.status(200).json(topDesigns);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching top designs', error });
    }
};