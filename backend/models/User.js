const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    points: { type: Number, default: 0 },
    profile: {
        avatar: String,
        bio: String,
        location: String
    },
    stats: {
        itemsUploaded: { type: Number, default: 0 },
        successfulSwaps: { type: Number, default: 0 },
        redeemedItems: { type: Number, default: 0 }
    },
    status: { type: String, enum: ['active', 'suspended'], default: 'active' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
