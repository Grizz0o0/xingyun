'use strict';

const UserService = require('../services/user.service');
const { OK, CREATED } = require('../core/success.response');

class UserController {
    // [GET] /users
    getAllUsers = async (req, res, next) => {
        console.log(1234);
        const users = await UserService.getAllUsers();
        new OK({
            message: 'Lấy danh sách người dùng thành công!',
            metadata: users,
        }).send(res);
    };

    // [GET] /users/:id
    getUserById = async (req, res, next) => {
        const user = await UserService.getUserById(req.params.id);
        new OK({
            message: 'Lấy thông tin người dùng thành công!',
            metadata: user,
        }).send(res);
    };

    // [PATCH] /users/:id
    updateUser = async (req, res, next) => {
        console.log(123);
        console.log(`req.params.id: ${req.params.id}`);
        console.log(`req.body: ${req.body}`);
        const updatedUser = await UserService.updateUser(
            req.params.id,
            req.body
        );
        new OK({
            message: 'Cập nhật người dùng thành công!',
            metadata: updatedUser,
        }).send(res);
    };

    // [PATCH] /users/admin/:id
    adminUpdateUser = async (req, res, next) => {
        const updatedUser = await UserService.adminUpdateUser(
            req.params.id,
            req.body,
            req.user // user hiện tại (admin)
        );
        new OK({
            message: 'Admin cập nhật người dùng thành công!',
            metadata: updatedUser,
        }).send(res);
    };

    // [DELETE] /users/:id
    deleteUser = async (req, res, next) => {
        await UserService.deleteUser(req.params.id);
        new OK({
            message: 'Xóa người dùng thành công!',
        }).send(res);
    };

    // [PATCH] /users/:id/change-password
    changePassword = async (req, res, next) => {
        console.log(`req.params.id: ${req.params.id}`);
        console.log(`req.body: ${req.body}`);
        const result = await UserService.changePassword(
            req.params.id,
            req.body
        );
        new OK({
            message: 'Đổi mật khẩu thành công!',
            metadata: result,
        }).send(res);
    };
}

module.exports = new UserController();
