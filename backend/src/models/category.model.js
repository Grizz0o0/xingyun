'use strict';
const { Schema, model } = require('mongoose');

const DOCUMENT_NAME = 'Category';
const COLLECTION_NAME = 'Categories';

const categorySchema = new Schema(
    {
        name: { type: String, required: true, unique: true },
        description: { type: String, default: '' },
    },
    {
        timestamps: true,
        collection: COLLECTION_NAME,
    }
);

module.exports = model(DOCUMENT_NAME, categorySchema);
