const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },

    price: { 
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price cannot be negative'],
        max: [10000, 'Price cannot exceed 10,000'],
        default: 0 
    },

    quantity: {
        type: Number,
        required: [true, 'Quantity is required'],
        min: [0, 'Quantity cannot be negative'],
        max: [1000, 'Quantity cannot exceed 1,000'],
        default: 0
    },

    category: {
        type: String,
        required: [true, 'Category is required'],
        trim: true,
        lowercase: true,
        enum: ['electronics', 'clothing', 'books', 'food', 'other']
    }
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
