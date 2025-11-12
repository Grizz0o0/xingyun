'use strict';
const { Schema, model } = require('mongoose');

const DOCUMENT_NAME = 'Order';
const COLLECTION_NAME = 'Orders';

const orderSchema = new Schema(
    {
        orderCode: { type: String, required: true, unique: true },
        customerId: {
            type: Schema.Types.ObjectId,
            ref: 'Customer',
            required: true,
        },
        createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        totalAmount: { type: Number, default: 0, min: 0 },
        paymentMethod: {
            type: String,
            enum: ['cash', 'bank', 'transfer'],
            default: 'cash',
        },
        status: {
            type: String,
            enum: ['pending', 'paid', 'canceled'],
            default: 'pending',
        },
        note: { type: String, trim: true },
    },
    {
        timestamps: true,
        collection: COLLECTION_NAME,
    }
);

module.exports = model(DOCUMENT_NAME, orderSchema);
