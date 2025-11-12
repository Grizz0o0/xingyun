const mongoose = require('mongoose');

const { Schema, model, Types } = mongoose;

const DOCUMENT_NAME = 'RefreshToken';
const COLLECTION_NAME = 'RefreshTokens';

const refreshTokenSchema = new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        refreshToken: {
            type: String,
            default: null,
        },
        refreshTokenUsed: {
            type: [String],
            default: [],
        },
        expiresAt: {
            type: Date,
            default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
        createdAt: {
            type: Date,
            default: () => new Date(),
        },
        updatedAt: {
            type: Date,
            default: () => new Date(),
        },
    },
    {
        timestamps: true,
        collection: COLLECTION_NAME,
    }
);

module.exports = model(DOCUMENT_NAME, refreshTokenSchema);
