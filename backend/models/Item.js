const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, enum: ['Men', 'Women', 'Kids', 'Unisex'], required: true },
    type: { type: String, enum: ['Shirt', 'Jeans', 'Dress', 'Jacket', 'Other'], required: true },
    size: { type: String, required: true },
    condition: { type: String, enum: ['New', 'Like New', 'Good', 'Fair'], required: true },
    tags: [String],
    images: [{
        url: String,
        isPrimary: Boolean
    }],
    pointsRequired: { type: Number, default: 0 },

    uploaderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    uploaderName: { type: String, required: true }, // Denormalized for easier display

    availability: { type: String, enum: ['available', 'reserved', 'swapped', 'redeemed'], default: 'available' },

    moderation: {
        status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
        reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        reviewedAt: Date,
        rejectionReason: String
    }
}, { timestamps: true });

module.exports = mongoose.model('Item', itemSchema);
