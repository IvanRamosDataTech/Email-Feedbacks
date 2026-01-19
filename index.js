const express = require('express');

// Load Schemas to register them with Mongoose
require('./models/User');

// Import all services to ensure they are initialized
require('./services/auth-service');

const keys = require('./config/keys');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth-routes');


mongoose.connect(keys.mongoURI);
const app = express();

// Bind all handlers
authRoutes(app);


// Dynamically set the port for deployment environments like Heroku
const PORT = process.env.PORT || 5000;

app.listen(PORT);