const mongoose = require('mongoose');

const swapRequestSchema = new mongoose.Schema({
    requesterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    requesterItemId: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true },

    targetItemId: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true },
    targetOwnerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

    status: { type: String, enum: ['pending', 'accepted', 'rejected', 'cancelled', 'completed'], default: 'pending' },

    message: String,

    timestamps: {
        requestedAt: { type: Date, default: Date.now },
        respondedAt: Date,
        completedAt: Date
    }
});

module.exports = mongoose.model('SwapRequest', swapRequestSchema);
