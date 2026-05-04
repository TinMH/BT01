const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email: { 
        type: String, 
        required: false
    },
    password: { type: String },
    firstName: { type: String },
    lastName: { type: String },
    address: { type: String },
    phoneNumber: { type: String },
    gender: { type: Boolean },
    image: { type: String },
    roleId: { type: String }, 
    positionId: { type: String },
}, {
    timestamps: true 
});

const User = mongoose.model('User', userSchema);
module.exports = User;