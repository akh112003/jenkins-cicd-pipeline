const express = require('express');

const app = express();

const PORT = process.env.PORT || 3000;

// Homepage
app.get('/', (req, res) => {
    res.send('Welcome to Jenkins CI/CD Pipeline Project! - Auto Build Test');
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        message: 'Application is running successfully'
    });
});

// Start server when executed directly
if (require.main === module) {
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server running on port ${PORT}`);
    });
}

// Export app for automated testing
module.exports = app;
