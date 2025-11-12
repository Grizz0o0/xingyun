'use strict';

const refreshTokenModel = require('../models/refreshToken.model');
const { convertToObjectIdMongodb } = require('../utils/mongoose.utils');
const {
    BadRequestError,
    ForbiddenError,
    NotFoundError,
} = require('../core/error.response');

class RefreshTokenService {
    static async upsertRefreshToken({ userId, refreshToken, expiresAt }) {
        if (!userId) throw new BadRequestError('Missing userId');

        try {
            const filter = { userId: convertToObjectIdMongodb(userId) };
            const update = {
                $set: {
                    refreshTokenUsed: [],
                    refreshToken,
                    expiresAt,
                },
            };
            const option = {
                upsert: true,
                new: true,
                setDefaultsOnInsert: true,
            };

            const tokenDoc = await refreshTokenModel.findOneAndUpdate(
                filter,
                update,
                option
            );

            return tokenDoc?.refreshToken || null;
        } catch (error) {
            console.error('[upsertRefreshToken] Error:', error);
            throw new BadRequestError('Failed to create/update refresh token');
        }
    }

    static async findByUserId(userId) {
        const foundUser = await refreshTokenModel.findOne({
            userId: convertToObjectIdMongodb(userId),
        });
        if (!foundUser)
            throw new NotFoundError('Refresh token not found for user');
        return foundUser;
    }

    static async findByRefreshTokenUsed(refreshToken) {
        return await refreshTokenModel.findOne({
            refreshTokenUsed: { $in: [refreshToken] },
        });
    }

    static async findByRefreshToken(refreshToken) {
        return await refreshTokenModel.findOne({ refreshToken });
    }

    static async deleteByUserId(userId) {
        return await refreshTokenModel.findOneAndDelete({
            userId: convertToObjectIdMongodb(userId),
        });
    }

    static async updateRefreshToken({
        userId,
        refreshToken,
        newRefreshToken,
        newExpiresAt,
    }) {
        const filter = { userId: convertToObjectIdMongodb(userId) };
        const update = {
            $set: {
                refreshToken: newRefreshToken,
                expiresAt: newExpiresAt,
            },
            $addToSet: { refreshTokenUsed: refreshToken },
        };
        const option = { new: true };

        return await refreshTokenModel.findOneAndUpdate(filter, update, option);
    }
}

module.exports = RefreshTokenService;
