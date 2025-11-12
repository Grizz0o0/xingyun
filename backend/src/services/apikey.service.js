'use strict';

const apikeyModel = require('../models/apikey.model');
const crypto = require('crypto');

// Tạo mới 1 API key
const createApiKey = async () => {
    const key = crypto.randomBytes(64).toString('hex');
    const newKey = await apikeyModel.create({
        key,
        permissions: ['0000'],
    });
    return newKey;
};

// Tìm API key hợp lệ theo key
const findByKey = async (key) => {
    const objKey = await apikeyModel.findOne({ key, status: true });
    return objKey;
};

module.exports = {
    createApiKey,
    findByKey,
};
