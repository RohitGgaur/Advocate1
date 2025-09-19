const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Import routes
const auth_routes = require('./routes/auth_routes');
const blog_routes = require('./routes/blog_routes');
const admin_routes = require('./routes/admin_routes');
const contact_routes = require('./routes/contact_routes');
const review_routes = require('./routes/review_routes');

const app = express();
dotenv.config();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
mongoose.connect('mongodb+srv://gaur0423:Rohit12345@cluster0.8duo2.mongodb.net/Advocate', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => {
    console.log('✅ Connected to MongoDB successfully');
    console.log('📊 Database: Advocate');
}).catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1); // Exit if database connection fails
});

// Routes
app.use('/api/auth', auth_routes);
app.use('/api/blogs', blog_routes);
app.use('/api/admin', admin_routes);
app.use('/api/contact', contact_routes);
app.use('/api/reviews', review_routes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString()
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
