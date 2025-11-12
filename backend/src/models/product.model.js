'use strict';
const { Schema, model } = require('mongoose');

const DOCUMENT_NAME = 'Product';
const COLLECTION_NAME = 'Products';

const productSchema = new Schema(
    {
        name: { type: String, required: true },
        sku: { type: String, unique: true },
        categoryId: { type: Schema.Types.ObjectId, ref: 'Category' },
        supplierId: { type: Schema.Types.ObjectId, ref: 'Supplier' },
        price: { type: Number, required: true },
        costPrice: { type: Number },
        stock: { type: Number, default: 0 },
        unit: { type: String, default: 'pcs' },
        description: { type: String, default: '' },
        image: { type: String, default: '' },
        isActive: { type: Boolean, default: true },
    },
    {
        timestamps: true,
        collection: COLLECTION_NAME,
    }
);

module.exports = model(DOCUMENT_NAME, productSchema);
