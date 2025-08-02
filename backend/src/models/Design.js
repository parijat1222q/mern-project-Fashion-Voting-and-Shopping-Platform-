const mongoose = require('mongoose');

const designSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    imageUrl: {
        type: String,
        required: true,
    },
    designerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    tags: {
        type: [String],
        default: [],
    },
    uploadTime: {
        type: Date,
        default: Date.now,
    },
    approved: {
        type: Boolean,
        default: false,
    },
});

module.exports = mongoose.model('Design', designSchema);