const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const designRoutes = require('./routes/design');
const orderRoutes = require('./routes/order');
const voteRoutes = require('./routes/vote');
const adminRoutes = require('./routes/admin');
const cycleManager = require('./utils/cycleManager');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/admin', adminRoutes);
app.use('/api/design', designRoutes);
app.use('/api/vote', voteRoutes);
app.use('/api/order', orderRoutes);
app.use('/api/auth', authRoutes);

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('MongoDB connected');
    // Start the cycle manager
    cycleManager.start();
})
.catch(err => console.error('MongoDB connection error:', err));

module.exports = app;