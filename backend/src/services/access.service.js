'use strict';

const userModel = require('../models/user.model');
const {
    getInfoData,
    getSelectData,
    omitInfoData,
} = require('../utils/object.utils');
const {
    createAccessToken,
    createRefreshToken,
    createForgotPasswordToken,
    createVerifyEmailToken,
    verifyToken,
} = require('../utils/auth.utils');
const {
    filterObject,
    getInvalidFields,
    isEqualByFields,
    removeEmptyFields,
    removeFields,
} = require('../utils/filter.utils');
const { hashPassword, comparePassword } = require('../utils/password.utils');
const {
    BadRequestError,
    AuthFailureError,
    UnauthorizedError,
    ForbiddenError,
    NotFoundError,
} = require('../core/error.response');
const { RoleUser } = require('../constants/users.constants');
const RefreshTokenService = require('./refreshToken.service');

class AccessService {
    static findById = async (userId) => {
        const foundUser = await userModel
            .findById(userId)
            .select('_id name email rules');
        if (!foundUser)
            throw new ForbiddenError('Something wrong happen !! Pls relogin');
        return foundUser;
    };

    static handlerRefreshToken = async (refreshToken) => {
        // Kiểm tra refreshToken hết hạn chưa. Nếu hết hạn thì buộc logout
        const foundToken = await RefreshTokenService.findByRefreshTokenUsed(
            refreshToken
        );

        if (foundToken) {
            const { userId, email, role } = await verifyToken(
                refreshToken,
                process.env.JWT_SECRET_REFRESH_TOKEN
            );

            await RefreshTokenService.deleteByUserId(userId.toString());
            throw new BadRequestError('Something wrong happen !! pls relogin');
        }

        // RefreshToken chưa hết hạn
        const holderToken = await RefreshTokenService.findByRefreshToken(
            refreshToken
        );
        if (!holderToken) throw new UnauthorizedError('User not registered');
        const { userId, email, role } = await verifyToken(
            refreshToken,
            process.env.JWT_SECRET_REFRESH_TOKEN
        );

        const [accessToken, newRefreshToken] = await Promise.all([
            createAccessToken({
                payload: { userId, email, role },
                secretKey: process.env.JWT_SECRET_ACCESS_TOKEN,
            }),
            createRefreshToken({
                payload: { userId, email, role },
                secretKey: process.env.JWT_SECRET_REFRESH_TOKEN,
            }),
        ]);

        if (!accessToken || !newRefreshToken)
            throw new BadRequestError('Error creating tokens');

        const decodeRefreshToken = await verifyToken(
            newRefreshToken,
            process.env.JWT_SECRET_REFRESH_TOKEN
        );

        const newTokens = await RefreshTokenService.updateRefreshToken({
            userId: holderToken.userId,
            refreshToken,
            newRefreshToken,
            newExpiresAt: new Date(decodeRefreshToken.exp * 1000),
        });

        return {
            user: { _id: userId, email, role },
            tokens: {
                accessToken,
                ...getInfoData({
                    fields: ['refreshToken', 'refreshTokenUsed'],
                    object: newTokens,
                }),
            },
        };
    };

    static logout = async (keyStore) => {
        const delKey = await RefreshTokenService.deleteByUserId(
            keyStore.userId
        );

        return delKey;
    };

    static login = async ({ email, password, refreshToken = null }) => {
        try {
            const foundUser = await userModel.findOne({ email });
            if (!foundUser) throw new BadRequestError('User not registered !');

            const match = await comparePassword(password, foundUser.password);
            if (!match) throw new AuthFailureError('Authentication error !');

            const [accessToken, refreshToken] = await Promise.all([
                createAccessToken({
                    payload: {
                        userId: foundUser._id.toString(),
                        email: foundUser.email,
                        role: foundUser.role,
                    },
                    secretKey: process.env.JWT_SECRET_ACCESS_TOKEN,
                }),
                createRefreshToken({
                    payload: {
                        userId: foundUser._id.toString(),
                        email: foundUser.email,
                        role: foundUser.role,
                    },
                    secretKey: process.env.JWT_SECRET_REFRESH_TOKEN,
                }),
            ]);
            if (!accessToken || !refreshToken)
                throw new BadRequestError('Error creating tokens');

            // Lưu refresh token
            const decodeRefreshToken = await verifyToken(
                refreshToken,
                process.env.JWT_SECRET_REFRESH_TOKEN
            );
            await RefreshTokenService.upsertRefreshToken({
                userId: foundUser._id,
                refreshToken,
                expiresAt: new Date(decodeRefreshToken.exp * 1000),
            });

            return {
                user: getInfoData({
                    fields: ['_id', 'name', 'email'],
                    object: foundUser,
                }),
                tokens: { accessToken, refreshToken },
            };
        } catch (error) {
            if (
                error instanceof BadRequestError ||
                error instanceof NotFoundError
            ) {
                throw error;
            }
            console.error('Login error:', error);
            throw new BadRequestError('Login failed. Please try again later.');
        }
    };

    static signUp = async ({ username, email, password }) => {
        // Kiểm tra email đã tồn tại chưa ?
        const holderUser = await userModel.findOne({ email }).lean();
        if (holderUser)
            throw new BadRequestError('Error: User already registered !');

        // Kiểm tra username đã tồn tại chưa ?
        const existingUsername = await userModel.findOne({ username }).lean();
        if (existingUsername)
            throw new BadRequestError('Error: Username already registered !');

        try {
            const passwordHash = await hashPassword(password);
            console.log(`passwordHash ::: ${passwordHash}`);

            const newUser = await userModel.create({
                username,
                email,
                password: passwordHash,
                rules: [RoleUser.STAFF],
            });
            if (!newUser) throw NotFoundError('User not registered !');

            // Tạo token
            const [accessToken, refreshToken] = await Promise.all([
                createAccessToken({
                    payload: {
                        userId: newUser._id.toString(),
                        email: newUser.email,
                        role: newUser.role,
                    },
                    secretKey: process.env.JWT_SECRET_ACCESS_TOKEN,
                }),
                createRefreshToken({
                    payload: {
                        userId: newUser._id.toString(),
                        email: newUser.email,
                        role: newUser.role,
                    },
                    secretKey: process.env.JWT_SECRET_REFRESH_TOKEN,
                }),
            ]);
            if (!accessToken || !refreshToken)
                throw new BadRequestError('Error creating tokens');

            console.log(refreshToken);
            console.log(process.env.JWT_SECRET_REFRESH_TOKEN);
            // Lưu refresh token
            const decodeRefreshToken = await verifyToken(
                refreshToken,
                process.env.JWT_SECRET_REFRESH_TOKEN
            );
            await RefreshTokenService.upsertRefreshToken({
                userId: newUser._id,
                refreshToken,
                expiresAt: new Date(decodeRefreshToken.exp * 1000),
            });

            return {
                user: getInfoData({
                    fields: ['_id', 'username', 'email'],
                    object: newUser,
                }),
                tokens: { accessToken, refreshToken },
            };
        } catch (error) {
            if (
                error instanceof BadRequestError ||
                error instanceof NotFoundError
            ) {
                throw error;
            }
            console.error('Registration error:', error);
            throw new BadRequestError(
                'Registration failed. Please try again later.'
            );
        }
    };
}

module.exports = AccessService;
