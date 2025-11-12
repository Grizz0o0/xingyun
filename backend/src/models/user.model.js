'use strict';
const { Schema, model } = require('mongoose');

const DOCUMENT_NAME = 'User';
const COLLECTION_NAME = 'Users';

const userSchema = new Schema(
    {
        username: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        role: {
            type: String,
            enum: ['ADMIN', 'MANAGER', 'STAFF'],
            default: 'STAFF',
        },
        email: { type: String },
        phone: { type: String },
        isActive: { type: Boolean, default: true },
    },
    {
        timestamps: true,
        collection: COLLECTION_NAME,
    }
);

module.exports = model(DOCUMENT_NAME, userSchema);
