'use strict';

const asyncHandler = require('../helpers/asyncHandler');
const {
    AuthFailureError,
    NotFoundError,
    ForbiddenError,
} = require('../core/error.response');
const { findByUserId } = require('../services/refreshToken.service');
const { verifyToken, handleJwtError } = require('../utils/auth.utils');

const HEADER = {
    API_KEY: 'x-api-key',
    CLIENT_ID: 'x-client-id',
    AUTHORIZATION: 'authorization',
    REFRESHTOKEN: 'x-rtoken-id',
};

const authentication = asyncHandler(async (req, res, next) => {
    /**
     * 1. Check userId missing ?
     * 2. Get accessToken
     * 3. Verify token
     * 4. Check userId in db ?
     * 5. Check keyStore with this userId?
     * 6. OK all => return next()
     */

    // 1
    const userId = req.headers[HEADER.CLIENT_ID];
    if (!userId) throw new AuthFailureError('Missing or invalid client ID');

    // 2
    const keyStore = await findByUserId(userId);
    if (!keyStore) throw new NotFoundError('KeyStore not found for this user');
    // 3
    const accessToken = req.headers[HEADER.AUTHORIZATION];
    if (!accessToken)
        throw new AuthFailureError('Missing or invalid authorization token');

    try {
        // 4
        const decodeUser = await verifyToken(
            accessToken,
            process.env.JWT_SECRET_ACCESS_TOKEN
        );
        if (userId !== decodeUser.userId)
            throw new AuthFailureError('Token user ID mismatch');
        req.keyStore = keyStore;
        req.user = decodeUser;
        return next();
    } catch (error) {
        console.error(`Authentication error: ${error.message}`);
        handleJwtError(error);
    }
});

const authenticationV2 = asyncHandler(async (req, res, next) => {
    /**
     * 1. Check userId missing ?
     * 2. Get accessToken
     * 3. Verify token
     * 4. Check userId in db ?
     * 5. Check keyStore with this userId?
     * 6. OK all => return next()
     */

    // 1
    const userId = req.headers[HEADER.CLIENT_ID];
    if (!userId) throw new AuthFailureError('Missing or invalid client ID');
    console.log(userId);
    // 2
    const keyStore = await findByUserId(userId);
    if (!keyStore) throw new NotFoundError('KeyStore not found for this user');

    // 3
    if (req.headers[HEADER.REFRESHTOKEN]) {
        try {
            const refreshToken = req.headers[HEADER.REFRESHTOKEN];
            const decodeUser = await verifyToken(
                refreshToken,
                process.env.JWT_SECRET_REFRESH_TOKEN
            );

            if (userId !== decodeUser.userId)
                throw new AuthFailureError('Token user ID mismatch');
            req.keyStore = keyStore;
            req.user = decodeUser;
            req.refreshToken = refreshToken;
            return next();
        } catch (error) {
            console.error(`Authentication error: ${error.message}`);
            handleJwtError(error);
        }
    }
});

const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        const userRole = req.user?.role;
        if (!userRole || !allowedRoles.includes(userRole)) {
            throw new ForbiddenError(
                'Bạn không có quyền truy cập tài nguyên này'
            );
        }
        next();
    };
};

module.exports = {
    authentication,
    authenticationV2,
    authorizeRoles,
};
