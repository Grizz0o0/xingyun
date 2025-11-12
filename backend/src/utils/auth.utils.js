const { sign, verify } = require('jsonwebtoken');
const { AuthFailureError } = require('../core/error.response');

const createAccessToken = async ({ payload, secretKey }) => {
    try {
        return await sign(payload, secretKey, {
            algorithm: 'HS256',
            expiresIn: '2days',
        });
    } catch (error) {
        console.error('Error creating access token:', error);
        return null;
    }
};

const createRefreshToken = async ({ payload, secretKey }) => {
    try {
        return await sign(payload, secretKey, {
            algorithm: 'HS256',
            expiresIn: '7days',
        });
    } catch (error) {
        console.error('Error creating refresh token:', error);
        return null;
    }
};

const createForgotPasswordToken = async ({ payload, secretKey }) => {
    try {
        return await sign(payload, secretKey, {
            algorithm: 'HS256',
            expiresIn: '15m',
        });
    } catch (error) {
        console.error('Error creating forgot password token:', error);
        return null;
    }
};

const createVerifyEmailToken = async ({ payload, secretKey }) => {
    try {
        return await sign(payload, secretKey, {
            algorithm: 'HS256',
            expiresIn: '1h',
        });
    } catch (error) {
        console.error('Error creating verify email token:', error);
        return null;
    }
};

const verifyToken = (token, key) => {
    return verify(token, key);
};

const handleJwtError = (error) => {
    if (error.name === 'TokenExpiredError') {
        throw new AuthFailureError('Token has expired');
    } else if (error.name === 'JsonWebTokenError') {
        throw new AuthFailureError('Invalid token');
    } else {
        throw error; // Các lỗi khác
    }
};

module.exports = {
    createAccessToken,
    createRefreshToken,
    createForgotPasswordToken,
    createVerifyEmailToken,
    verifyToken,
    handleJwtError,
};
