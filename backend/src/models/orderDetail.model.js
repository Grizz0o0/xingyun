'use strict';
const { Schema, model } = require('mongoose');

const DOCUMENT_NAME = 'OrderDetail';
const COLLECTION_NAME = 'OrderDetails';

const orderDetailSchema = new Schema(
    {
        orderId: { type: Schema.Types.ObjectId, ref: 'Order', required: true },
        productId: {
            type: Schema.Types.ObjectId,
            ref: 'Product',
            required: true,
        },
        quantity: { type: Number, required: true, min: 1 },
        price: { type: Number, required: true, min: 0 },
        totalPrice: { type: Number, required: true, min: 0 },
        note: { type: String, trim: true, default: '' },
        status: {
            type: String,
            enum: ['pending', 'delivered', 'cancelled'],
            default: 'pending',
        },
    },
    {
        timestamps: true,
        collection: COLLECTION_NAME,
    }
);

// Auto-calculated totalPrice
orderDetailSchema.pre('save', function (next) {
    if (this.isModified('quantity') || this.isModified('price')) {
        this.totalPrice = this.quantity * this.price;
    }
    next();
});

module.exports = model(DOCUMENT_NAME, orderDetailSchema);
