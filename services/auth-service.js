const passport = require('passport');
const keys = require('../config/keys');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const mongoose = require('mongoose');

const User = mongoose.model('users');

passport.serializeUser((user, done) => {
    // passport.js uses .id refering to the MongoDB _id. This is different from the Google profile id.
    // Because user may sign in with different providers in the future.
    done(null, user.id)
})

passport.deserializeUser((id, done) => {
    User.findById(id).then(user => {
        done(null, user);
    });
});

passport.use(
    new GoogleStrategy({
        clientID: keys.googleClientID,
        clientSecret: keys.googleClientSecret,
        callbackURL: '/auth/google/callback',
        // The request may travel trought a proxy like Heroku or Render or any other cloud platform
        // And this tells passport to trust that proxy
        // got error from Google OAutt callback with Error 400: redirect_uri_mismatch due to 
        // reconstrucuting the URL incorrectly with http instead of https 
        proxy: true
        },
        (accessToken, refreshToken, profile, done) => {
            User.findOne({ googleId: profile.id }).then((existingUser) => {
                if (!existingUser) { 
                    // If does not exist yet, then it's a sign up
                    new User({ 
                        googleId: profile.id,
                        name: profile.displayName
                    }).save().then(user => done(null, user));
                    console.log('New user created:', profile.displayName);
                } else {
                    // We have a record with the given profile ID and it's a sign in
                    done(null, existingUser);
                    console.log('Existing user signed in:', existingUser.name);
                }
            })

        }
    )
);
