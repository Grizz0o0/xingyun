'use strict';

const { findByKey } = require('../services/apikey.service');
const { ForbiddenError } = require('../core/error.response');

const HEADER = {
    API_KEY: 'x-api-key',
    AUTHORIZATION: 'authorization',
};

const apiKey = async (req, res, next) => {
    try {
        const key = req.headers[HEADER.API_KEY]?.toString();
        if (!key) throw new ForbiddenError('API Key missing');

        const apiKeyRecord = await findByKey(key);
        if (!apiKeyRecord) throw new ForbiddenError('API Key invalid');

        req.apiKeyRecord = apiKeyRecord;
        return next();
    } catch (err) {
        console.error('API Key Middleware Error:', err);
        return res.status(err.statusCode || 403).json({
            status: 'error',
            code: err.statusCode || 403,
            message: err.message || 'Forbidden',
        });
    }
};

module.exports = { apiKey };
