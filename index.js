const express = require('express');
const cookieSession = require('cookie-session');
const passport = require('passport');
// Load Schemas to register them with Mongoose
require('./models/User');

// Import all services to ensure they are initialized
require('./services/auth-service');

const keys = require('./config/keys');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth-routes');

mongoose.connect(keys.mongoURI);
const app = express();
app.use(
    cookieSession({
        maxAge: 30 * 24 * 60 * 60 * 1000, //30 days in milliseconds
        keys: [keys.cookieKey]
    })
);
app.use(passport.initialize());
app.use(passport.session());

// Bind all handlers
authRoutes(app);


// Dynamically set the port for deployment environments like Heroku
const PORT = process.env.PORT || 5000;

app.listen(PORT);