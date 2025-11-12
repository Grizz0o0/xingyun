'use strict';
const { hashPassword, comparePassword } = require('../utils/password.utils');
const userModel = require('../models/user.model');
const { BadRequestError, NotFoundError } = require('../core/error.response');
const { getInfoData } = require('../utils/object.utils');
const {
    RoleUser,
    AdminUpdateFields,
    SafeFields,
    SafeFieldsUpdate,
} = require('../constants/users.constants');
const {
    filterObject,
    getInvalidFields,
    removeEmptyFields,
} = require('../utils/filter.utils');

class UserService {
    // Lấy tất cả user (ẩn password)
    static async getAllUsers() {
        return await userModel.find().select(SafeFields.join(' ')).lean();
    }

    // Lấy chi tiết user theo ID
    static async getUserById(userId) {
        const user = await userModel
            .findById(userId)
            .select(SafeFields.join(' '))
            .lean();
        if (!user) throw new NotFoundError('User not found');
        return user;
    }

    // User tự update thông tin cá nhân
    static async updateUser(userId, payload) {
        // Lọc field hợp lệ và loại bỏ field rỗng
        const cleanedPayload = removeEmptyFields(payload);
        const filteredPayload = filterObject(cleanedPayload, SafeFieldsUpdate);

        // Check nếu payload không hợp lệ
        if (Object.keys(filteredPayload).length === 0) {
            const invalid = getInvalidFields(payload, SafeFieldsUpdate);
            if (invalid.length > 0)
                throw new BadRequestError(
                    `Invalid fields: ${invalid.join(', ')}`
                );
            throw new BadRequestError('No valid fields to update');
        }

        const updated = await userModel.findByIdAndUpdate(
            userId,
            filteredPayload,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!updated) throw new NotFoundError('User not found');

        return getInfoData({
            fields: SafeFields,
            object: updated,
        });
    }

    // Admin update user (thay đổi role, trạng thái,...)
    static async adminUpdateUser(userId, payload, currentUser) {
        if (currentUser.role !== RoleUser.ADMIN)
            throw new BadRequestError('Permission denied');

        const cleanedPayload = removeEmptyFields(payload);
        const filteredPayload = filterObject(cleanedPayload, AdminUpdateFields);

        if (Object.keys(filteredPayload).length === 0)
            throw new BadRequestError('No valid fields to update');

        const updated = await userModel.findByIdAndUpdate(
            userId,
            filteredPayload,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!updated) throw new NotFoundError('User not found');

        return getInfoData({
            fields: SafeFields,
            object: updated,
        });
    }

    // Xóa user
    static async deleteUser(userId) {
        const deleted = await userModel.findByIdAndDelete(userId);
        if (!deleted) throw new NotFoundError('User not found');
        return Boolean(deleted);
    }

    // Đổi mật khẩu
    static async changePassword(userId, payload) {
        const { password, newPassword, confirmNewPassword } = payload;

        const foundUser = await userModel.findById(userId);
        if (!foundUser) throw new NotFoundError('User not found');

        if (newPassword !== confirmNewPassword)
            throw new BadRequestError('Confirm password not match');

        const match = await comparePassword(password, foundUser.password);
        if (!match) throw new BadRequestError('Password not match');

        // Không cho đổi trùng mật khẩu cũ
        if (await comparePassword(newPassword, foundUser.password))
            throw new BadRequestError(
                'New password must be different from old password'
            );

        const passwordHash = await hashPassword(newPassword);
        foundUser.password = passwordHash;
        await foundUser.save();

        return getInfoData({
            fields: SafeFields,
            object: foundUser,
        });
    }
}

module.exports = UserService;
