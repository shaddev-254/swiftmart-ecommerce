const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('./db'); // Ensure mongoose is set up in db.js
const authRoutes = require('./routes/authRoutes');
const helmet = require('helmet');  // Optional security middleware

dotenv.config();
const app = express();

app.use(helmet());  // Adds basic security headers
app.use(express.json());  // Middleware to parse JSON request bodies

// Load authentication routes
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// Handle unhandled promise rejections (optional)
process.on('unhandledRejection', (err, promise) => {
    console.log(`Unhandled Rejection: ${err.message}`);
    app.close(() => process.exit(1));
});
