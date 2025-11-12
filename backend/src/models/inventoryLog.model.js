'use strict';
const { Schema, model } = require('mongoose');

const DOCUMENT_NAME = 'InventoryLog';
const COLLECTION_NAME = 'InventoryLogs';

const inventoryLogSchema = new Schema(
    {
        productId: {
            type: Schema.Types.ObjectId,
            ref: 'Product',
            required: true,
        },
        type: { type: String, enum: ['import', 'export'], required: true },
        quantity: { type: Number, required: true },
        referenceId: { type: Schema.Types.ObjectId },
        refType: {
            type: String,
            enum: ['Order', 'Import', 'Manual'],
            required: true,
        },
        createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
        note: String,
    },
    {
        timestamps: true,
        collection: COLLECTION_NAME,
    }
);

inventoryLogSchema.index({ refType: 1, referenceId: 1 });

module.exports = model(DOCUMENT_NAME, inventoryLogSchema);
