const mongoose = require('mongoose');

const cycleStateSchema = new mongoose.Schema({
    currentPhase: { type: String, enum: ['submission', 'voting', 'shopping'], required: true },
    currentWeek: { type: Number, required: true },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('CycleState', cycleStateSchema);