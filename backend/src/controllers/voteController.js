const Vote = require('../models/Vote');
const Design = require('../models/Design');
const { getState } = require('../utils/cycleManager');

// Cast a vote for a design
exports.castVote = async (req, res) => {
    const { designId } = req.body;
    const userId = req.user.id;

    try {
        // Check if the user has already voted for this design
        const existingVote = await Vote.findOne({ userId, designId });
        if (existingVote) {
            return res.status(400).json({ message: 'You have already voted for this design.' });
        }

        // Create a new vote
        const vote = new Vote({ userId, designId });
        await vote.save();

        return res.status(201).json({ message: 'Vote cast successfully.' });
    } catch (error) {
        return res.status(500).json({ message: 'Server error', error });
    }
};

// Get total votes for a design
exports.getVotesForDesign = async (req, res) => {
    const { designId } = req.params;

    try {
        const totalVotes = await Vote.countDocuments({ designId });
        return res.status(200).json({ totalVotes });
    } catch (error) {
        return res.status(500).json({ message: 'Server error', error });
    }
};

// Get all votes by a user
exports.getUserVotes = async (req, res) => {
    const userId = req.user.id;

    try {
        const votes = await Vote.find({ userId }).populate('designId');
        return res.status(200).json(votes);
    } catch (error) {
        return res.status(500).json({ message: 'Server error', error });
    }
};

exports.submitVote = async (req, res) => {
    const state = getState();
    if (state.currentPhase !== 'voting') {
        return res.status(403).json({ message: 'Voting is not open right now.' });
    }

    const { designId } = req.body;
    const userId = req.user.id;

    try {
        // Prevent multiple votes for the same design by the same user
        const existingVote = await Vote.findOne({ userId, designId });
        if (existingVote) {
            return res.status(400).json({ message: 'You have already voted for this design.' });
        }

        const vote = new Vote({ userId, designId });
        await vote.save();

        return res.status(201).json({ message: 'Vote cast successfully.' });
    } catch (error) {
        return res.status(500).json({ message: 'Server error', error });
    }
};