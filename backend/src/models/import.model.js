'use strict';
const { Schema, model } = require('mongoose');

const DOCUMENT_NAME = 'Import';
const COLLECTION_NAME = 'Imports';

const importSchema = new Schema(
    {
        supplierId: {
            type: Schema.Types.ObjectId,
            ref: 'Supplier',
            required: true,
        },
        products: [
            {
                productId: {
                    type: Schema.Types.ObjectId,
                    ref: 'Product',
                    required: true,
                },
                quantity: { type: Number, required: true },
                price: { type: Number, required: true }, // giá nhập từng mặt hàng
            },
        ],
        totalAmount: { type: Number }, // có thể tính tự động từ mảng products
        createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        note: { type: String },
    },
    {
        timestamps: true,
        collection: COLLECTION_NAME,
    }
);

module.exports = model(DOCUMENT_NAME, importSchema);
