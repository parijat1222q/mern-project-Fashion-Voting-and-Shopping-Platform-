const Design = require('../models/Design');
const { getState } = require('../utils/cycleManager');

// Submit a new design
exports.submitDesign = async (req, res) => {
    const state = getState();
    if (state.currentPhase !== 'submission') {
        return res.status(403).json({ message: 'Design submission is not open right now.' });
    }

    const { title, description } = req.body;
    const designerId = req.user.id; // Assuming user ID is stored in req.user after authentication

    try {
        const newDesign = new Design({
            title,
            description,
            imageUrl: req.file.path, // Assuming file upload middleware is used
            designerId, 
            createdAt: Date.now(),
        });

        await newDesign.save();
        res.status(201).json({ message: 'Design submitted successfully', design: newDesign });
    } catch (error) {
        res.status(500).json({ message: 'Error submitting design', error });
    }
};

// Approve a design submission
exports.approveDesign = async (req, res) => {
    const { designId } = req.params;

    try {
        const design = await Design.findByIdAndUpdate(designId, { approved: true }, { new: true });
        if (!design) {
            return res.status(404).json({ message: 'Design not found' });
        }
        res.status(200).json({ message: 'Design approved', design });
    } catch (error) {
        res.status(500).json({ message: 'Error approving design', error });
    }
};

// Get all designs (for admin)
exports.getAllDesigns = async (req, res) => {
    try {
        const designs = await Design.find().populate('designerId', 'username'); // Populate designer info
        res.status(200).json(designs);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching designs', error });
    }
};

// Get designs by designer ID
exports.getDesignsByDesigner = async (req, res) => {
    const designerId = req.user.id;

    try {
        const designs = await Design.find({ designerId });
        res.status(200).json(designs);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching designs', error });
    }
};