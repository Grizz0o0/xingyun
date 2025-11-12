'use strict';

const AccessService = require('../services/access.service');
const { OK, CREATED, SuccessResponse } = require('../core/success.response');

class AccessController {
    // [POST] /login
    login = async (req, res, next) => {
        new SuccessResponse({
            message: 'Đăng nhập thành công!',
            metadata: await AccessService.login(req.body),
        }).send(res);
    };

    // [POST] /signup
    signUp = async (req, res, next) => {
        new CREATED({
            message: 'Đăng ký thành công!',
            metadata: await AccessService.signUp(req.body),
        }).send(res);
    };

    // [POST] /logout
    logout = async (req, res, next) => {
        await AccessService.logout(req.keyStore);
        new SuccessResponse({
            message: 'Đăng xuất thành công!',
        }).send(res);
    };

    // [POST] /refresh-token
    handlerRefreshToken = async (req, res, next) => {
        await AccessService.handlerRefreshToken(req.refreshToken);
        new SuccessResponse({
            message: 'Làm mới token thành công!',
        }).send(res);
    };
}

module.exports = new AccessController();
