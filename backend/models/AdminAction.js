const mongoose = require('mongoose');

const adminActionSchema = new mongoose.Schema({
    adminId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    actionType: { type: String, enum: ['approve_item', 'reject_item', 'remove_item', 'suspend_user'], required: true },

    targetType: { type: String, enum: ['item', 'user'], required: true },
    targetId: { type: mongoose.Schema.Types.ObjectId, required: true }, // Generic reference ID

    reason: String,

    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AdminAction', adminActionSchema);
