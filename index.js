const express = require('express');
// Import all services to ensure they are initialized
require('./services/auth-service');
const authRoutes = require('./routes/auth-routes');

const app = express();

// Bind all handlers
authRoutes(app);

// Dynamically set the port for deployment environments like Heroku
const PORT = process.env.PORT || 5000;

app.listen(PORT);