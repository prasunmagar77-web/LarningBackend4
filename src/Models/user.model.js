const mongoose = require('mongoose');

const UserSchema = mongoose.Schema({
    image: String,
    description: String,
    title: String
});

const user = mongoose.model('user',UserSchema);

module.exports = user;