const mongoose = require('mongoose');

const featuredItemSchema = new mongoose.Schema({
    itemId: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true },
    priority: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    addedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('FeaturedItem', featuredItemSchema);
