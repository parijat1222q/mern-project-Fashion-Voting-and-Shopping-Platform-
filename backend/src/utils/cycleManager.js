const cron = require('node-cron');
const moment = require('moment');
const CycleState = require('../models/CycleState');

let state = {
    currentPhase: 'submission',
    currentWeek: 1
};

// Load state from DB on startup
async function loadState() {
    let dbState = await CycleState.findOne();
    if (!dbState) {
        dbState = await CycleState.create(state);
    }
    state = {
        currentPhase: dbState.currentPhase,
        currentWeek: dbState.currentWeek
    };
}

// Save state to DB
async function saveState() {
    await CycleState.findOneAndUpdate({}, state, { upsert: true });
}

// Example: Advance cycle (call this in your cron job)
async function advanceCycle() {
    if (state.currentPhase === 'submission') {
        state.currentPhase = 'voting';
    } else if (state.currentPhase === 'voting') {
        state.currentPhase = 'shopping';
    } else {
        state.currentPhase = 'submission';
        state.currentWeek += 1;
    }
    await saveState();
}

// Schedule the cycle advancement (e.g., every Monday at midnight)
cron.schedule('0 0 * * 1', async () => {
    await advanceCycle();
});

// Export state and functions
module.exports = {
    getState: () => state,
    advanceCycle,
    loadState
};