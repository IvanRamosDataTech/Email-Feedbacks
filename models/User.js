const mongoose = require('mongoose');
const { Schema } = mongoose; 

const userSchema = new Schema({
    //OAuth's only purpose is to allow someone to sign in. After that, we use our own internal id system.
    googleId: String,
    name: String
});

mongoose.model('users', userSchema);