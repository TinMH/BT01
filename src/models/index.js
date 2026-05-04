import mongoose from 'mongoose';

// Define User schema
const UserSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    address: String,
    phoneNumber: String,
    gender: Boolean,
    roleId: String,
}, { timestamps: true });

const User = mongoose.model('User', UserSchema);

const db = {
    User: User,
    mongoose: mongoose
};

export default db;
