'use strict';
const { Schema, model } = require('mongoose');

const DOCUMENT_NAME = 'Supplier';
const COLLECTION_NAME = 'Suppliers';

const supplierSchema = new Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, required: true },
        address: { type: String, required: true },
        contactPerson: { type: String, default: '' },
    },
    {
        timestamps: true,
        collection: COLLECTION_NAME,
    }
);

module.exports = model(DOCUMENT_NAME, supplierSchema);
