const mongoose = require('mongoose');

const pointRedemptionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    itemId: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true }, // Assuming redemption is for an Item

    pointsUsed: { type: Number, required: true },

    status: { type: String, enum: ['pending', 'approved', 'completed', 'cancelled'], default: 'pending' },

    requestedAt: { type: Date, default: Date.now },
    completedAt: Date
});

module.exports = mongoose.model('PointRedemption', pointRedemptionSchema);
