const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const app = require('./app');
const { loadState } = require('./utils/cycleManager');

dotenv.config();

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(async () => {
        await loadState(); // Load cycle state from DB
        app.listen(process.env.PORT || 5000, () => {
            console.log('Server running on http://localhost:' + (process.env.PORT || 5000));
        });
    })
    .catch(err => console.error(err));