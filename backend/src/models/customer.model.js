'use strict';
const { Schema, model } = require('mongoose');

const DOCUMENT_NAME = 'Customer';
const COLLECTION_NAME = 'Customers';

const customerSchema = new Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, required: true },
        address: { type: String, required: true },
        companyName: { type: String },
        taxCode: { type: String },
        customerType: {
            type: String,
            enum: ['personal', 'business'],
            default: 'personal',
        },
        createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
        active: { type: Boolean, default: true },
    },
    {
        timestamps: true,
        collection: COLLECTION_NAME,
    }
);

module.exports = model(DOCUMENT_NAME, customerSchema);
